# MediSense AI 🏥🤖

MediSense AI is a premium, professional medical assistant platform that leverages cutting-edge Vision and Language AI to provide clinical insights, prescription digitization, and symptom assessments.

## ✨ Premium Features

### 🖥️ High-End Web Interface
- **Modern Medical UI**: A sophisticated design system with soft palettes, glassmorphism, and professional typography.
- **Smart Result Formatting**: AI responses are automatically parsed into clean, structured clinical reports with headers and priority indicators.
- **Global Dark Mode**: Full-screen theme support with silky-smooth transitions.
- **Micro-Animations**: Elegant slide-up effects and medical-themed feedback loops.
- **Responsive Layout**: Advanced desktop sidebar and mobile-optimized bottom dock.

### 📱 WhatsApp AI Assistant
- **Direct Integration**: Submit clinical photos or symptoms directly from your phone via Twilio.
- **Smart Photo Auto-Detection**: The AI automatically identifies if you've sent a **Prescription** or a **Skin Issue** and provides the correct specialized analysis.
- **Pharmacovigilance**: Prescription scans are cross-referenced with **OpenFDA** databases for safety and usage data.

### 🔍 Core AI Capabilities
- **Prescription Scanner**: OCR digitization and safety cross-referencing.
- **Symptom Assessment**: Detailed clinical advice and urgency indexing (Low to Emergency).
- **Skin Analyzer**: Visual analysis of skin conditions with descriptive observations and priority scoring.

## 🛠️ Technology Stack
- **Frontend**: React, Vite, Tailwind CSS 4.0, Lucide Icons
- **Backend**: FastAPI, Uvicorn, Pydantic, Twilio SDK
- **AI Models**: Groq Vision (LLaVA/Llama 3.2 Vision), Groq LLM (Llama 3.3 70B)
- **Data**: OpenFDA API integration
- **Storage**: Redis (for WhatsApp conversation memory)

## 🚀 Quick Start

### 1. Backend Setup
```powershell
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn main:app --port 8080 --reload
```

### 2. Frontend Setup
```powershell
cd frontend
npm install
npm run dev
```

### 3. WhatsApp Setup
Follow the [WhatsApp Setup Guide](.gemini/antigravity/brain/8dfb5197-5155-4462-ae05-e89f8ec42f31/setup_whatsapp.md) to connect Twilio and ngrok.

---
**Disclaimer**: MediSense AI is an informational tool only. Always consult a qualified medical professional for diagnosis and treatment.
