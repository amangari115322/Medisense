from pydantic import BaseModel
from typing import List

class SymptomRequest(BaseModel):
    symptoms: str

class FDADrugInfo(BaseModel):
    purpose: str
    warnings: str
    side_effects: str
    dosage_info: str

class MedicineDetails(BaseModel):
    name: str
    dosage: str
    fda_info: FDADrugInfo

class PrescriptionAnalysisResponse(BaseModel):
    extracted_text: str
    medicines: List[MedicineDetails]
    disclaimer: str

class SymptomCheckResponse(BaseModel):
    severity: str
    conditions: List[str]
    recommendation: str
    advice: str
    disclaimer: str

class SkinAnalysisResponse(BaseModel):
    condition: str
    observation: str
    urgency_score: int
    doctor_recommendation: str
    disclaimer: str
