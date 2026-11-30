# 🎯 InterviewAce AI

> **AI-Powered Mock Interview Assistant**  
> Academic Project for **BCA 303: Prompt Engineering**

---

## 📖 Overview

**InterviewAce AI** is an intelligent, beginner-friendly mock interview web application designed to help students prepare for technical and HR job interviews. It combines prompt engineering techniques with the **Google Gemini API** (`@google/generative-ai`) to:
1. Generate role-specific interview questions calibrated to **Easy**, **Medium**, and **Hard** difficulty levels.
2. Adapt questions dynamically based on the student's previous answers and performance.
3. Rigorously evaluate answers across **4 prompt dimensions**:
   - *Technical Correctness*
   - *Conceptual Understanding*
   - *Clarity & Communication*
   - *Completeness*
4. Provide structured, constructive feedback including strengths, areas of improvement, and benchmark model answers.
5. Generate a comprehensive final scorecard with actionable study recommendations.

---

## 🛠️ Tech Stack

- **Frontend:** React 18 + Vite
- **Styling:** Tailwind CSS (v3)
- **Icons:** Lucide React
- **HTTP Client:** Axios
- **Backend:** Node.js + Express
- **AI Engine:** Google Gemini API (`@google/generative-ai` with `gemini-1.5-flash`)

---

## 📂 Project Structure

```text
AI-Powered-Mock-Interview-Assistant/
├── .gitignore                   # Protects node_modules and .env secrets
├── README.md                    # Project documentation & instructions
│
├── docs/
│   └── PROMPT_ENGINEERING.md    # Detailed BCA 303 prompt engineering documentation
│
├── backend/                     # Node.js + Express backend
│   ├── .env.example             # Template for backend environment variables
│   ├── .env                     # Local environment secrets (Ignored by Git)
│   ├── package.json             # Backend dependencies & npm scripts
│   ├── scripts/
│   │   ├── comparePrompts.js    # Side-by-side V1, V2, V3 comparison test suite
│   │   ├── runSystemReview.js   # Automated end-to-end system verification
│   │   └── testSchemaAndRubrics.js # Schema validation & scoring tests
│   └── src/
│       ├── config/
│       │   └── gemini.js        # Gemini client initialization & model setup
│       ├── controllers/
│       │   └── interviewController.js # Request validation, route handlers & health
│       ├── prompts/
│       │   └── evaluationPrompts.js   # Documented V1, V2, and V3 evaluation prompts
│       ├── routes/
│       │   └── interviewRoutes.js     # API route definitions
│       ├── services/
│       │   ├── geminiService.js # Safe API execution & JSON sanitization
│       │   └── promptService.js # Isolated prompt templates (Uses V3 in production)
│       └── server.js            # Express application entry point
│
└── frontend/                    # React + Vite frontend
    ├── .env.example             # Template for frontend environment variables
    ├── .env                     # Local frontend environment variables
    ├── index.html               # HTML entry point
    ├── package.json             # Frontend dependencies & npm scripts
    ├── postcss.config.js        # PostCSS configuration for Tailwind
    ├── tailwind.config.js       # Tailwind CSS configuration
    ├── vite.config.js           # Vite configuration
    └── src/
        ├── components/
        │   ├── Navbar.jsx       # SaaS top navigation & live Gemini status badge
        │   ├── LandingPage.jsx  # Hero section, supported roles & roadmap
        │   ├── InterviewSetup.jsx # Role, difficulty & 5-question selector
        │   ├── InterviewPage.jsx # Progress tracker, question prompt & answer input
        │   ├── FeedbackSection.jsx # V3 prompt evaluation display (score / 10)
        │   ├── FinalReport.jsx  # Final performance report & session review
        │   └── PromptComparisonModal.jsx # Interactive V1 vs V2 vs V3 Prompt Lab
        ├── data/
        │   └── mockData.js      # Reference questions & benchmark rubrics
        ├── services/
        │   └── api.js           # Axios API client
        ├── App.jsx              # Main UI controller & navigation state machine
        ├── index.css            # Tailwind directives & animations
        └── main.jsx             # React DOM mount point
```

---

## ⚙️ Environment Variables Setup

### 1. Backend (`backend/.env`)
Create a `.env` file inside the `backend/` directory:

```env
# Server Port
PORT=5000

# Google Gemini API Key (Get yours free from https://aistudio.google.com/)
GEMINI_API_KEY=your_gemini_api_key_here

# Supported Model (defaults to gemini-1.5-flash)
GEMINI_MODEL=gemini-1.5-flash
```

> **Security Guardrail:** The `backend/.env` file is strictly ignored by Git (`.gitignore`). The Gemini API key is kept on the server and is **never** bundled or exposed to the client browser.

### 2. Frontend (`frontend/.env`)
Create a `.env` file inside the `frontend/` directory:

```env
# URL pointing to the Express backend
VITE_API_BASE_URL=http://localhost:5000
```

---

## 📡 API Endpoints

All endpoints receive and return `application/json`.

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Health-check endpoint reporting server uptime and Gemini status |
| `POST` | `/api/interview/question` | Generates an adaptive interview question based on role, difficulty, and previous performance |
| `POST` | `/api/interview/evaluate` | Evaluates student's answer using **V3 Optimized Prompt** across 4 criteria |
| `POST` | `/api/interview/report` | Generates a final performance report synthesizing all completed questions |
| `POST` | `/api/interview/compare-prompts` | Runs the same question/answer through V1, V2, and V3 for side-by-side comparison |

---

## 🧠 Prompt Engineering (BCA 303)

The project includes three documented prompt iterations for answer evaluation:
- **Version 1 (Basic Prompt):** Direct, zero-shot evaluation without role or difficulty calibration.
- **Version 2 (Detailed Prompt):** Adds job role, difficulty level, and criteria definitions.
- **Version 3 (Optimized Prompt - Production):** State-of-the-art prompt incorporating persona framing, rigid rubric score anchors (0.0 to 10.0), anti-hallucination guardrails, and deterministic JSON formatting.

Detailed documentation is available in [docs/PROMPT_ENGINEERING.md](docs/PROMPT_ENGINEERING.md).

---

## 🚀 Run Commands

### 1️⃣ Start the Backend Server
```powershell
cd backend
npm run dev
```
- Server runs on **[http://localhost:5000](http://localhost:5000)**
- Health check: **[http://localhost:5000/api/health](http://localhost:5000/api/health)**

### 2️⃣ Start the Frontend Web App
In a second terminal window:
```powershell
cd frontend
npm run dev
```
- App runs on **[http://localhost:5173](http://localhost:5173)**

---

## 🧪 Automated Testing & Review Commands

From the `backend/` directory:

```powershell
# 1. Run the System Review & Validation Test Suite
npm run system-review

# 2. Run the Side-by-Side Prompt Engineering Comparison Suite (V1 vs V2 vs V3)
npm run compare-prompts

# 3. Test Schema Normalization & Scoring Bounds (0-10)
node scripts/testSchemaAndRubrics.js
```

---

## ✨ Features Checklist

- [x] Responsive SaaS UI with white and light blue gradient background and navy text.
- [x] 5 industry roles: Frontend Developer, Backend Developer, Full Stack Developer, Python Developer, and Data Analyst.
- [x] 3 difficulty levels: Easy, Medium, and Hard.
- [x] Client-side and server-side validation rejecting empty answers.
- [x] Loading spinners and disabled button guards during AI requests.
- [x] Friendly error notifications with retry actions.
- [x] Real-time live Gemini connection indicator in the navigation bar.
- [x] Interactive Prompt Lab to compare V1, V2, and V3 side-by-side.
- [x] Final performance scorecard with score totals, averages, strengths, weak areas, and study recommendations.
