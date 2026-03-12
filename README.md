# VidyaMitra — AI-Powered Career Guidance Platform

> **Vidya** (विद्या) = Knowledge | **Mitra** (मित्र) = Friend
> *Your intelligent career companion — from campus to career.*

---

## Overview

VidyaMitra is an AI-driven career guidance platform that empowers students and professionals to evaluate their resumes, identify skill gaps, and accelerate employability through personalized, data-driven insights. The platform combines GPT-4, real-time APIs, and an adaptive learning engine to deliver end-to-end career development support.

### Core Capabilities

| Module | Description |
|---|---|
| Resume Parser | AI extracts skills, experience, and qualifications from uploaded resumes |
| Skill Evaluator | Compares user profile against target job role requirements |
| Training Planner | Generates personalized, week-by-week upskilling roadmaps |
| Quiz Engine | Domain-specific assessments with adaptive difficulty |
| Mock Interview | AI-driven interview simulation with voice support |
| Job Recommendations | Matches users to relevant roles based on skill profile |
| Progress Tracker | Visualizes growth across all modules over time |

---

## Technology Stack

### Backend
- **Runtime**: Python 3.10+
- **Framework**: FastAPI
- **ASGI Server**: Uvicorn
- **AI/ML**: OpenAI GPT-4, LangChain
- **Database**: Supabase (PostgreSQL)
- **Auth**: JWT via python-jose

### Frontend
- **Runtime**: Node.js 18+
- **Framework**: React.js 18 (Vite)
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Routing**: React Router v6

### External Integrations
| API | Purpose | Key Variable |
|---|---|---|
| OpenAI GPT-4 | Resume analysis, interview simulation, career feedback | `OPENAI_API_KEY` |
| YouTube Data API v3 | Curated tutorial and lecture recommendations | `YOUTUBE_API_KEY` |
| Google API | Additional search and content services | `GOOGLE_API_KEY` |
| Supabase | Cloud database, auth, real-time sync | `SUPABASE_URL`, `SUPABASE_KEY` |
| Pexels API | Visual learning assets and infographics | `PEXELS_API_KEY` |
| NewsAPI | Live industry and market news | `NEWS_API_KEY` |
| ExchangeRate API | Live currency and financial data | `EXCHANGE_API_KEY` |

---

## Project Structure

```
VidyaMitra/
├── README.md
├── docs/
│   ├── PRD.md                  # Product Requirements Document
│   ├── TDD.md                  # Technical Design Document
│   ├── EPIC_TASKS.md           # Epics, Stories, and Tasks
│   ├── API_SPEC.md             # REST API Specification
│   ├── DATABASE_SCHEMA.md      # Supabase schema reference
│   ├── TESTING_PLAN.md         # Test strategy and cases
│   └── DEPLOYMENT_GUIDE.md     # Local and production deployment
├── backend/
│   ├── app/
│   │   ├── main.py             # FastAPI entry point, CORS, router registration
│   │   ├── config.py           # Settings loaded from .env
│   │   ├── database.py         # Supabase client initialisation
│   │   ├── models/             # Pydantic request/response schemas
│   │   ├── routers/            # One router per feature domain
│   │   ├── services/           # Business logic and external API clients
│   │   └── utils/              # Shared helpers (auth, file handling)
│   ├── schema.sql              # Supabase PostgreSQL schema
│   ├── requirements.txt
│   └── .env.example
└── web/                        # React frontend (Vite)
    ├── src/
    │   ├── components/         # Reusable UI components
    │   ├── pages/              # Route-level page components
    │   ├── services/           # Axios API call wrappers
    │   ├── hooks/              # Custom React hooks
    │   └── context/            # Global state (AuthContext, etc.)
    ├── package.json
    └── .env.example
```

---

## Quick Start

### Prerequisites

| Tool | Minimum Version | Download |
|---|---|---|
| Python | 3.10+ | https://www.python.org/downloads/ |
| Node.js | 18+ | https://nodejs.org/en/download |
| VS Code | Latest | https://code.visualstudio.com/download |

### 1 — Clone and Navigate

```bash
git clone <repo-url> VidyaMitra
cd VidyaMitra
```

### 2 — Backend Setup

```bash
cd backend
python -m venv .venv
# Windows
.venv\Scripts\Activate
# macOS / Linux
source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
# Edit .env and fill in all API keys
```

### 3 — Frontend Setup

```bash
cd ../web
npm install
cp .env.example .env
# Edit .env and fill in VITE_API_BASE_URL
```

### 4 — Launch Servers (separate terminals)

**Terminal 1 — Backend**
```bash
cd backend
.venv\Scripts\Activate        # Windows
uvicorn app.main:app --reload
```

**Terminal 2 — Frontend**
```bash
cd web
npm run dev
```

### 5 — Verify

| Service | URL |
|---|---|
| Backend API (Swagger) | http://127.0.0.1:8000/docs |
| Frontend Interface | http://localhost:5173 |

---

## Documentation Index

| Document | Purpose |
|---|---|
| [PRD](docs/PRD.md) | Business goals, user personas, functional requirements |
| [TDD](docs/TDD.md) | Architecture, component design, data flow |
| [API Spec](docs/API_SPEC.md) | All REST endpoints with request/response schemas |
| [Database Schema](docs/DATABASE_SCHEMA.md) | Supabase tables, columns, relationships |
| [Epic & Tasks](docs/EPIC_TASKS.md) | Full backlog with stories, acceptance criteria, estimates |
| [Testing Plan](docs/TESTING_PLAN.md) | Unit, integration, E2E, and UAT strategy |
| [Deployment Guide](docs/DEPLOYMENT_GUIDE.md) | Local setup and production deployment steps |

---

## License

MIT License — see `LICENSE` for details.
