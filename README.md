# StudySpark AI 

An Apple-inspired, startup-grade AI learning application that transforms raw notes and topics into interactive 3D flashcards and multiple-choice quizzes with live analytics, response timing, and audio feedback. Built with React 19, Vite, Tailwind CSS v4, Express, and Google Gemini API.

> **Structured AI Output:** Unlike basic chatbots, StudySpark AI leverages Google Gemini's native `responseSchema` to guarantee strict JSON output that powers interactive React components.

---

##  Key Features

###  3D Flashcards Learning Module
- **Liquid Glass 3D Flip Animation:** Smooth 180° card flip transition.
- **Active Recall Tracking:** Mark cards as **Known** or **Review Later**.
- **Keyboard Navigation:** Use `←` `→` keys to navigate, `Space` / `Enter` to flip, `K` for Known, `R` for Review.
- **Deck Controls:** Shuffle cards, restart session, and track completion progress.
- **Session Celebration:** Confetti burst and stats summary upon finishing a deck.

###  Quiz & Analytics Module
- **Live Timer & Response Analytics:** Tracks total time (`MM:SS`) and average response time per question.
- **Interactive Quiz Options:** Apple glass pill buttons with option letters (A, B, C, D), hover scale, and glow effects.
- **Immediate Explanations:** Slide-down AI explanations after every answer.
- **Interactive Review Drawer:** Review all questions, selected options, correct answers, and explanations.
- **Report Download:** Export complete quiz performance summary as a text report (`.txt`).
- **Targeted Practice:** Retry only incorrect questions with one click.

###  Apple HIG & iOS 26 Design System
- **Liquid Glassmorphism:** Deep navy backgrounds (`#050816`), frosted glass containers (`backdrop-filter: blur(20px)`), and subtle ambient glows.
- **Floating Animated Orbs:** 60 FPS organic ambient gradient movement.
- **Web Audio API Sound Engine:** Zero-dependency audio synthesis for soft Apple-style chimes on clicks, flips, and completion.
- **AI Workspace Loading Screen:** Pulsating AI core with rotating educational study tips.

---

##  System Architecture

```
┌──────────────────────────────────────────┐       POST /api/generate-*        ┌──────────────────────────────────────────┐
│             React Frontend               │ ─────────────────────────────────▶│             Express Backend              │
│    (Vite + React 19 + Tailwind v4)       │                                   │          (Node.js + Express)             │
│                                          │◀────────── Validated JSON ────────│  ┌────────────────────────────────────┐  │
│  ┌──────────────────┐ ┌───────────────┐  │                                   │  │ Gemini API (@google/genai)        │  │
│  │ StudyContext     │ │ Web Audio API │  │                                   │  │ model: gemini-flash-latest        │  │
│  └──────────────────┘ └───────────────┘  │                                   │  │ responseSchema: Structured JSON    │  │
│  ┌────────────────────────────────────┐  │                                   │  └────────────────────────────────────┘  │
│  │ Apple Glass Component Library      │  │                                   │                                          │
│  └────────────────────────────────────┘  │                                   └──────────────────────────────────────────┘
└──────────────────────────────────────────┘
```

---

## Tech Stack

| Layer | Technology | Description |
|---|---|---|
| **Frontend Framework** | React 19, Vite 8 | Ultra-fast client build and hot module reloading |
| **Styling & Theme** | Tailwind CSS v4, Vanilla CSS | Apple HIG liquid glass tokens and blur effects |
| **Animations** | Motion (Framer Motion 12) | 60 FPS page transitions, scale press, and 3D card flips |
| **Audio Engine** | Web Audio API | Built-in sound synthesis for UI feedback |
| **Icons** | Lucide React | Clean vector icon system |
| **Backend API** | Node.js, Express.js | CORS-secured middleware API layer |
| **AI Integration** | Google Gemini API (`@google/genai`) | `gemini-flash-latest` model with structured schema |

---

##  Folder Structure

```
studyspark-ai/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── flashcard/       # FlashcardItem, FlashcardControls, FlashcardViewer, FlashcardCompletion
│   │   │   ├── quiz/            # QuizQuestion, QuizResults, QuizViewer, QuizReviewModal
│   │   │   └── ui/              # GlassCard, GlassButton, Navbar, AnimatedBackground, Confetti, SkeletonLoader, SettingsModal, FeatureCard, ProgressBar, LoadingSpinner, ErrorDisplay
│   │   ├── context/             # StudyContext state management
│   │   ├── hooks/               # useApi, useFlashcards, useQuiz
│   │   ├── pages/               # HomePage, FlashcardPage, QuizPage
│   │   ├── services/            # API client layer (fetch wrapper)
│   │   └── utils/               # soundEngine, client-side validators
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── backend/
│   ├── controllers/             # Request handlers
│   ├── middleware/              # Error handler, request input validation
│   ├── prompts/                 # AI prompt templates
│   ├── routes/                  # Express route definitions
│   ├── services/                # Gemini service, schema validators
│   ├── utils/                   # JSON schemas
│   ├── .env                     # Server environment variables
│   ├── server.js                # Server entry point
│   └── package.json
│
├── .env.example
├── .gitignore
└── README.md
```

---

##  Quick Start Guide

### Prerequisites
- Node.js (v18 or higher)
- A Google Gemini API Key (obtain free at [aistudio.google.com/apikey](https://aistudio.google.com/apikey))

### 1. Setup Backend
```bash
cd backend
cp .env.example .env    # or edit .env directly
```
Add your Gemini key to `backend/.env`:
```env
GEMINI_API_KEY=AIzaSyYourActualKeyHere
PORT=3001
FRONTEND_URL=http://localhost:5173
```
Install dependencies and run dev server:
```bash
npm install
npm run dev
```

### 2. Setup Frontend
In a new terminal window:
```bash
cd frontend
npm install
npm run dev
```

Open your browser at **`http://localhost:5173`**.

---

##  API Endpoints

### `POST /api/generate-flashcards`
Generates a set of study flashcards from notes or topic.

**Request Body:**
```json
{
  "topic": "React Hooks",
  "difficulty": "medium",
  "count": 10
}
```

### `POST /api/generate-quiz`
Generates a multiple-choice quiz with explanations.

---
## Application Preview
<img width="2560" height="1344" alt="Screenshot 2026-07-27 184832" src="https://github.com/user-attachments/assets/bf29438b-1b45-4c62-a5ed-7edff0ea4a1d" />
<img width="2560" height="1314" alt="Screenshot 2026-07-27 185051" src="https://github.com/user-attachments/assets/7860733f-b846-456b-b251-148016f20f02" />
<img width="2560" height="1299" alt="Screenshot 2026-07-27 185135" src="https://github.com/user-attachments/assets/87a637ef-6942-4bd0-b7a4-2145847911ce" />
<img width="2560" height="1318" alt="Screenshot 2026-07-27 185247" src="https://github.com/user-attachments/assets/4e02e940-6a67-422e-8412-504c7e95805f" />
<img width="2560" height="1336" alt="Screenshot 2026-07-27 185427" src="https://github.com/user-attachments/assets/8bd79f29-e001-4b0a-8a8a-7d1e61c8906e" />
<img width="2560" height="1307" alt="Screenshot 2026-07-27 190947" src="https://github.com/user-attachments/assets/ebfaddc4-db3d-48f5-b225-efd1c216a16f" />

---

##  Production Deployment

### Frontend (Vercel)
1. Build: `cd frontend && npm run build`
2. Deploy the `dist/` directory.

### Backend (Render)
1. Deploy `backend/` directory.
2. Set environment variable `GEMINI_API_KEY` on your hosting provider.

---

##  License
ISC License. Built for portfolio & showcase purposes.
