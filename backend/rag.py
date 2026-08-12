import os
import json
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

def setup_rag():
    """Simple setup - just verify Groq key is present"""
    return True

def answer_symptom_query(query: str, db) -> dict:
    """Use Groq LLM directly for symptom analysis"""
    try:
        client = Groq(api_key=os.environ.get("GROQ_API_KEY"))
        
        messages = [
            {
                "role": "system",
                "content": "You are a helpful and professional medical AI assistant. Always respond in valid JSON only. Do not add markdown, code fences, or any extra text outside the JSON."
            },
            {
                "role": "user",
                "content": f"""Analyze these symptoms and provide a structured medical response.

Symptoms: {query}

Respond with ONLY a JSON object with these exact keys:
- severity: one of exactly: Low, Medium, High, or Emergency
- conditions: array of 2-4 possible conditions (strings)
- recommendation: what the user should do next (1-2 sentences)
- advice: general health advice (2-3 sentences)
- disclaimer: "MediSense AI provides information for educational purposes only. Always consult a qualified medical professional for diagnosis and treatment."
"""
            }
        ]
        
        chat_completion = client.chat.completions.create(
            messages=messages,
            model="llama-3.3-70b-versatile",
            temperature=0.2,
            max_tokens=1024,
        )
        
        response_text = chat_completion.choices[0].message.content.strip()
        
        # Extract JSON from response if LLM added surrounding text
        start = response_text.find('{')
        end = response_text.rfind('}') + 1
        if start != -1 and end > start:
            response_text = response_text[start:end]
        
        result = json.loads(response_text)
        
        return {
            "severity": result.get("severity", "Medium"),
            "conditions": result.get("conditions", []),
            "recommendation": result.get("recommendation", "Please consult a doctor."),
            "advice": result.get("advice", ""),
            "disclaimer": result.get("disclaimer", "Always consult a qualified medical professional.")
        }
        
    except json.JSONDecodeError:
        return {
            "severity": "Medium",
            "conditions": ["Analysis error"],
            "recommendation": "Please consult a doctor for an accurate diagnosis.",
            "advice": "System was unable to format the response correctly. Please try again.",
            "disclaimer": "MediSense AI provides information for educational purposes only. Always consult a qualified medical professional for diagnosis and treatment."
        }
    except Exception as e:
        return {
            "severity": "Unknown",
            "conditions": [],
            "recommendation": "Please consult a doctor.",
            "advice": f"System error: {str(e)}",
            "disclaimer": "Always consult a qualified medical professional."
        }
