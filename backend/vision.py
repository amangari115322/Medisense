import os
import base64
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

def analyze_image(image_path: str, question: str) -> str:
    """Analyze image using Groq Vision model with failover logic (2026 Updated)"""
    # Updated model list for March 2026 availability
    vision_models = [
        "llama-3.2-11b-vision",          # Production Llama 3.2
        "llama-3.2-90b-vision",          # Production Llama 3.2
        "llama-3.2-11b-vision-preview",  # Legacy (User confirmed decommissioned)
        "meta-llama/llama-4-scout-17b-16e-instruct", # Llama 4 Suite
        "llava-v1.5-7b-4096-preview",    # Very old legacy fallback
    ]
    
    last_error = ""
    
    try:
        client = Groq(api_key=os.environ.get("GROQ_API_KEY"))
        
        with open(image_path, "rb") as image_file:
            base64_image = base64.b64encode(image_file.read()).decode('utf-8')
            
        messages = [
            {
                "role": "user",
                "content": [
                    {"type": "text", "text": question},
                    {
                        "type": "image_url",
                        "image_url": {
                            "url": f"data:image/jpeg;base64,{base64_image}",
                        },
                    },
                ],
            }
        ]
        
        for model in vision_models:
            try:
                print(f"DEBUG: Attempting analysis with model: {model}")
                chat_completion = client.chat.completions.create(
                    messages=messages,
                    model=model,
                    temperature=0.2,
                    max_tokens=1024,
                )
                print(f"DEBUG: Success with model: {model}")
                return chat_completion.choices[0].message.content
            except Exception as e:
                print(f"DEBUG: Model {model} failed: {str(e)}")
                last_error = str(e)
                continue
                
        return f"Error: All vision models failed. Last error: {last_error}"
        
    except Exception as e:
        print(f"DEBUG CRITICAL ERROR: {str(e)}")
        return f"Error analyzing image: {str(e)}"
