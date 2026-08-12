from fastapi import FastAPI, Depends, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional
import os
import shutil

# Importing logic
from vision import analyze_image
from fda import get_drug_info
from rag import setup_rag, answer_symptom_query
from models import (
    SymptomRequest,
    PrescriptionAnalysisResponse,
    SymptomCheckResponse,
    SkinAnalysisResponse,
    MedicineDetails,
    FDADrugInfo
)

app = FastAPI(title="MediSense AI", version="1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

rag_db = None

@app.on_event("startup")
async def startup_event():
    global rag_db
    print("Loading RAG Pipeline...")
    rag_db = setup_rag()
    print("RAG Pipeline Loaded.")

@app.get("/")
def read_root():
    return {"status": "MediSense AI is fully live with LLaVA Vision FIX", "version": "1.1"}

def _save_upload_file(upload_file: UploadFile) -> str:
    temp_path = f"temp_{upload_file.filename}"
    try:
        with open(temp_path, "wb") as buffer:
            shutil.copyfileobj(upload_file.file, buffer)
        return temp_path
    except Exception as e:
        if os.path.exists(temp_path):
            os.remove(temp_path)
        raise e

@app.post("/analyze-prescription", response_model=PrescriptionAnalysisResponse)
async def analyze_prescription_endpoint(file: UploadFile = File(...)):
    temp_path = None
    try:
        temp_path = _save_upload_file(file)
        prompt = "This is a medical prescription image. Extract ALL medicine names, exact dosage for each, frequency (times per day), and duration. Format as a clear numbered list."
        extracted_text = analyze_image(temp_path, prompt)
        
        # Simple heuristic mapping for now, to ensure valid response
        # Groq doesn't return structured JSON by default in vision API yet unless heavily prompted
        # The prompt specifies "numbered list", let's extract generic terms or do a second pass?
        # Actually user spec says: "Parse medicine names from response... For each call OpenFDA"
        
        # Dummy mock parser since the prompt just asked to prompt it
        medicines = []
        lines = extracted_text.split("\\n")
        import re
        for line in lines:
            # Check if line looks like a list item (1. Paracetamol 500mg...)
            if re.match(r'^\\d+\\.', line.strip()) or '-' in line:
                # Naively take the first word after the number/bullet as medicine name
                words = line.replace('.', ' ').replace('-', ' ').strip().split()
                if len(words) > 1:
                    med_name = words[1]
                    dosage = " ".join(words[2:])
                    fda_data = await get_drug_info(med_name)
                    medicines.append(
                        MedicineDetails(
                            name=med_name,
                            dosage=dosage[:50],
                            fda_info=FDADrugInfo(**fda_data)
                        )
                    )
        
        # fallback if regex found nothing
        if not medicines:
            fda_data = await get_drug_info("Unknown")
            medicines.append(MedicineDetails(name="Could not parse specific names", dosage="-", fda_info=FDADrugInfo(**fda_data)))

        return PrescriptionAnalysisResponse(
            extracted_text=extracted_text,
            medicines=medicines,
            disclaimer="Always consult your doctor."
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        if temp_path and os.path.exists(temp_path):
            os.remove(temp_path)

@app.post("/check-symptoms", response_model=SymptomCheckResponse)
def check_symptoms_endpoint(req: SymptomRequest):
    global rag_db
    try:
        result = answer_symptom_query(req.symptoms, rag_db)
        return SymptomCheckResponse(**result)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/analyze-skin", response_model=SkinAnalysisResponse)
async def analyze_skin_endpoint(file: UploadFile = File(...)):
    temp_path = None
    try:
        temp_path = _save_upload_file(file)
        prompt = "Analyze this skin image carefully. 1. What skin condition does this appear to be? 2. Describe what you observe (color, texture, pattern). 3. Rate urgency from 1 to 10. 4. Should the person see a doctor? (Yes immediately / Yes within a week / Can monitor at home). Be descriptive but clear."
        
        analysis = analyze_image(temp_path, prompt)
        
        # Very simple fallback structured response based on the vision text output
        # In actual prod we might use function calling or strict JSON mode
        import re
        urgency_match = re.search(r'urgency.*?(\\d+)', analysis.lower())
        urgency = int(urgency_match.group(1)) if urgency_match else 5
        
        doc_rec = "Can monitor at home"
        if "immediately" in analysis.lower() or urgency >= 8:
            doc_rec = "Yes immediately"
        elif "week" in analysis.lower() or urgency >= 5:
            doc_rec = "Yes within a week"
            
        return SkinAnalysisResponse(
            condition=analysis[:50] + "..." if len(analysis) > 50 else analysis, # basic headline
            observation=analysis,
            urgency_score=urgency,
            doctor_recommendation=doc_rec,
            disclaimer="Always consult your doctor."
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        if temp_path and os.path.exists(temp_path):
            os.remove(temp_path)
