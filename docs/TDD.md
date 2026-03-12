# Technical Design Document (TDD)
## VidyaMitra — AI-Powered Career Guidance Platform

**Document Version**: 1.0
**Last Updated**: 2026-03-08
**Status**: Baseline

---

## Table of Contents

1. [System Architecture](#1-system-architecture)
2. [Backend Design](#2-backend-design)
3. [Frontend Design](#3-frontend-design)
4. [Data Flow Diagrams](#4-data-flow-diagrams)
5. [External API Integration Design](#5-external-api-integration-design)
6. [Authentication and Security Design](#6-authentication-and-security-design)
7. [Database Design Overview](#7-database-design-overview)
8. [Error Handling Strategy](#8-error-handling-strategy)
9. [Environment Configuration](#9-environment-configuration)
10. [Key Technology Decisions](#10-key-technology-decisions)

---

## 1. System Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT BROWSER                          │
│                    React.js (Vite) — Port 5173                  │
│   Pages: Login | Dashboard | Resume | Skills | Training |       │
│          Quiz | Interview | Jobs | Progress                     │
└──────────────────────────┬──────────────────────────────────────┘
                           │  HTTP/REST (Axios)
                           │  Bearer JWT in Authorization header
┌──────────────────────────▼──────────────────────────────────────┐
│                    FASTAPI BACKEND — Port 8000                   │
│                                                                 │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────────┐   │
│  │  /auth   │ │ /resume  │ │/evaluate │ │    /plan         │   │
│  └──────────┘ └──────────┘ └──────────┘ └──────────────────┘   │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────────┐   │
│  │  /quiz   │ │/interview│ │  /jobs   │ │   /progress      │   │
│  └──────────┘ └──────────┘ └──────────┘ └──────────────────┘   │
│                                                                 │
│           Services Layer (Business + API Logic)                 │
└──┬──────────────┬──────────────┬───────────────────────────┬───┘
   │              │              │                           │
   ▼              ▼              ▼                           ▼
OpenAI       Supabase      YouTube /              Pexels /
GPT-4         (DB +         Google /              NewsAPI /
              Auth)          Pexels              ExchangeAPI
```

### Deployment Topology (Local Development)

| Component | Process | Port |
|---|---|---|
| FastAPI Backend | `uvicorn app.main:app --reload` | 8000 |
| React Frontend | `npm run dev` | 5173 |
| Supabase | Hosted (cloud) | N/A |

---

## 2. Backend Design

### 2.1 Entry Point — `app/main.py`

Responsibilities:
- Instantiate the `FastAPI` application with title, description, and version metadata.
- Register `CORSMiddleware` allowing requests from `http://localhost:5173` (and production URL).
- Include all feature routers with their URL prefixes and OpenAPI tags.
- Expose a root health-check endpoint at `GET /`.

```python
# Routers registered in main.py
app.include_router(auth_router,      prefix="/auth",      tags=["Authentication"])
app.include_router(resume_router,    prefix="/resume",    tags=["Resume"])
app.include_router(evaluate_router,  prefix="/evaluate",  tags=["Skill Evaluation"])
app.include_router(plan_router,      prefix="/plan",      tags=["Training Plan"])
app.include_router(quiz_router,      prefix="/quiz",      tags=["Quiz"])
app.include_router(interview_router, prefix="/interview", tags=["Mock Interview"])
app.include_router(jobs_router,      prefix="/jobs",      tags=["Job Recommendations"])
app.include_router(progress_router,  prefix="/progress",  tags=["Progress"])
```

### 2.2 Configuration — `app/config.py`

Uses `pydantic.BaseSettings` to load all environment variables from `.env` at startup. Any missing required variable causes an immediate startup failure with a clear error message.

```python
class Settings(BaseSettings):
    openai_api_key: str
    supabase_url: str
    supabase_key: str
    youtube_api_key: str
    google_api_key: str
    pexels_api_key: str
    news_api_key: str
    exchange_api_key: str
    secret_key: str          # JWT signing secret
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 1440

    class Config:
        env_file = ".env"
```

### 2.3 Router Architecture

Each router file (`app/routers/<feature>.py`) follows this pattern:

```
router = APIRouter()

@router.post("/endpoint")
async def handler(
    payload: RequestModel,
    current_user: User = Depends(get_current_user),
    db: SupabaseClient = Depends(get_db)
):
    result = await feature_service.process(payload, current_user)
    return ResponseModel(**result)
```

### 2.4 Services Layer

Each service file (`app/services/<name>_service.py`) encapsulates all business logic and external API calls for one domain. Routers are kept thin — they handle HTTP concerns only.

| Service File | Responsibility |
|---|---|
| `openai_service.py` | GPT-4 calls for resume analysis, interview Q&A, quiz generation |
| `youtube_service.py` | YouTube Data API v3 searches for learning resources |
| `supabase_service.py` | All CRUD operations against Supabase tables |
| `pexels_service.py` | Pexels image search for visual content |
| `news_service.py` | NewsAPI headlines + ExchangeRate API fetches |

### 2.5 Models (Pydantic Schemas)

All request and response bodies are validated with Pydantic models defined in `app/models/`. A strict typing approach is used — no raw dicts on API boundaries.

```
models/
├── auth.py          # RegisterRequest, LoginRequest, TokenResponse
├── resume.py        # ResumeUploadResponse, ParsedResume
├── skill.py         # EvaluationRequest, SkillGapResponse
├── plan.py          # PlanRequest, TrainingPlan, PlanTopic
├── quiz.py          # QuizRequest, Question, QuizResult
├── interview.py     # InterviewSession, InterviewAnswer, Feedback
├── jobs.py          # JobRole, JobRecommendation
└── progress.py      # ProgressSummary, ActivityRecord
```

---

## 3. Frontend Design

### 3.1 Application Shell

```
web/src/
├── main.jsx              # React entry point, mounts <App />
├── App.jsx               # Route definitions via React Router v6
├── index.css             # Tailwind base directives
├── context/
│   └── AuthContext.jsx   # JWT token storage, login/logout state
├── hooks/
│   └── useAuth.js        # Consumes AuthContext
├── services/
│   ├── api.js            # Axios instance with base URL + interceptors
│   ├── authService.js
│   ├── resumeService.js
│   ├── evaluateService.js
│   ├── planService.js
│   ├── quizService.js
│   ├── interviewService.js
│   ├── jobsService.js
│   └── progressService.js
├── components/
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   ├── ProgressCard.jsx
│   ├── SkillChart.jsx
│   ├── VideoCard.jsx
│   ├── NewsWidget.jsx
│   └── LoadingSpinner.jsx
└── pages/
    ├── LoginPage.jsx
    ├── RegisterPage.jsx
    ├── DashboardPage.jsx
    ├── ResumePage.jsx
    ├── JobRolePage.jsx
    ├── EvaluatePage.jsx
    ├── TrainingPage.jsx
    ├── QuizPage.jsx
    ├── InterviewPage.jsx
    └── ProgressPage.jsx
```

### 3.2 Routing Table

| Path | Component | Auth Required |
|---|---|---|
| `/` | Redirect to `/login` | No |
| `/login` | `LoginPage` | No |
| `/register` | `RegisterPage` | No |
| `/dashboard` | `DashboardPage` | Yes |
| `/resume` | `ResumePage` | Yes |
| `/job-role` | `JobRolePage` | Yes |
| `/evaluate` | `EvaluatePage` | Yes |
| `/training` | `TrainingPage` | Yes |
| `/quiz` | `QuizPage` | Yes |
| `/interview` | `InterviewPage` | Yes |
| `/progress` | `ProgressPage` | Yes |

### 3.3 State Management Strategy

- **Authentication state** is held in `AuthContext` (React Context API). The JWT token is persisted in `localStorage`.
- **Page-level state** is managed with `useState` and `useEffect` hooks local to each page component.
- **Cross-page data** (parsed resume, selected job role, eligibility results) is passed via `localStorage` keys to avoid prop drilling across routes.
- No global state library (Redux/Zustand) is required for v1.0 given the data flow complexity.

### 3.4 API Communication Pattern

All HTTP requests use a central Axios instance in `services/api.js`:

```javascript
// services/api.js
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
```

Each domain service file wraps the Axios calls in named functions that are imported directly by page components.

---

## 4. Data Flow Diagrams

### Resume Parse Flow

```
User selects PDF file
        │
        ▼
ResumePage.jsx
  └── FileInput → validate type + size
        │
        ▼
resumeService.uploadResume(file)
  └── POST /resume/parse  [multipart/form-data]
        │
        ▼
backend: resume_router.parse_resume()
  └── openai_service.extract_resume(text)
        │  GPT-4 structured extraction prompt
        ▼
  └── supabase_service.save_resume(user_id, parsed_data)
        │
        ▼
Return ParsedResume JSON
        │
        ▼
Frontend stores in localStorage["resumeData"]
        │
        ▼
Display structured resume breakdown to user
```

### Training Plan Generation Flow

```
TrainingPage mounts
  └── reads localStorage["jobRole"] + localStorage["skillGaps"]
        │
        ▼
planService.generatePlan(jobRole, skillGaps)
  └── POST /plan/generate
        │
        ▼
plan_router.generate()
  └── openai_service.create_training_plan(...)
  └── youtube_service.search_videos(topic) [for each week]
  └── supabase_service.save_plan(user_id, plan)
        │
        ▼
Return TrainingPlan with per-topic YouTube links
        │
        ▼
Frontend renders week-by-week plan with embedded videos
```

---

## 5. External API Integration Design

### 5.1 OpenAI GPT-4

- **Client**: `openai` Python SDK (`openai.ChatCompletion.acreate`)
- **Model**: `gpt-4` (configurable via env)
- **Pattern**: All prompts use system + user message format. Responses are parsed as JSON using function calling or `response_format={"type": "json_object"}`.
- **Error handling**: Catch `openai.RateLimitError`, `openai.APIError`; return `503` to client.

### 5.2 YouTube Data API v3

- **Endpoint**: `GET https://www.googleapis.com/youtube/v3/search`
- **Key Params**: `part=snippet`, `type=video`, `maxResults=5`, `q=<topic>`
- **Quota**: 100 units per search call; 10,000 units/day on free tier.
- **Caching**: Results cached in Supabase per topic string to avoid redundant quota usage.

### 5.3 Supabase

- **Client**: `supabase-py` v2
- **Auth**: Supabase anon key used server-side for data operations; JWT auth managed independently by FastAPI.
- **Tables**: `users`, `resumes`, `skill_evaluations`, `training_plans`, `quiz_results`, `interview_sessions`, `progress_records`

### 5.4 Pexels API

- **Endpoint**: `GET https://api.pexels.com/v1/search`
- **Auth**: `Authorization: <PEXELS_API_KEY>` header
- **Usage**: Fetch 3–5 images per training topic for dashboard enrichment.

### 5.5 NewsAPI

- **Endpoint**: `GET https://newsapi.org/v2/top-headlines`
- **Params**: `category=business&technology`, `q=<career_domain>`, `pageSize=5`

### 5.6 ExchangeRate API

- **Endpoint**: `GET https://v6.exchangerate-api.com/v6/<key>/latest/USD`
- **Usage**: Display relevant currency trends for finance-domain users.

---

## 6. Authentication and Security Design

### JWT Token Flow

```
POST /auth/login
  └── verify password hash
  └── create JWT: {"sub": user_id, "exp": now + 24h}
  └── return {"access_token": token, "token_type": "bearer"}

Protected Request
  └── Authorization: Bearer <token>
  └── FastAPI Depends(get_current_user)
        └── decode JWT → user_id
        └── fetch user from Supabase
        └── inject User into route handler
```

### Password Security

- Hashing: `passlib.context.CryptContext(schemes=["bcrypt"])`
- Passwords never logged or returned in any API response.

### CORS Policy

```python
CORSMiddleware(
    allow_origins=["http://localhost:5173"],  # extend for production domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### File Upload Security

- Allowed content types: `application/pdf`, `application/vnd.openxmlformats-officedocument.wordprocessingml.document`
- Max file size: 5 MB enforced before passing to parser.
- Files are not stored on disk; content is extracted in-memory and discarded.

---

## 7. Database Design Overview

See `docs/DATABASE_SCHEMA.md` for full table definitions. Summary:

| Table | Primary Key | Key Relationships |
|---|---|---|
| `users` | `id` (UUID) | Referenced by all other tables |
| `resumes` | `id` (UUID) | `user_id → users.id` |
| `skill_evaluations` | `id` (UUID) | `user_id → users.id` |
| `training_plans` | `id` (UUID) | `user_id → users.id`, `evaluation_id → skill_evaluations.id` |
| `quiz_results` | `id` (UUID) | `user_id → users.id` |
| `interview_sessions` | `id` (UUID) | `user_id → users.id` |
| `progress_records` | `id` (UUID) | `user_id → users.id` |

---

## 8. Error Handling Strategy

### Backend

| Scenario | HTTP Status | Response Body |
|---|---|---|
| Validation error (Pydantic) | 422 | FastAPI default `{"detail": [...]}` |
| Unauthenticated request | 401 | `{"detail": "Not authenticated"}` |
| Resource not found | 404 | `{"detail": "<resource> not found"}` |
| OpenAI API failure | 503 | `{"detail": "AI service temporarily unavailable"}` |
| Unhandled server error | 500 | `{"detail": "Internal server error"}` |

A global exception handler is registered in `main.py` to ensure consistent error formatting.

### Frontend

- All Axios calls are wrapped in `try/catch`. Errors set a component-level `error` state string.
- A shared `ErrorBanner` component renders the error string with a dismiss button.
- Loading states are managed with a boolean `isLoading` state; a `LoadingSpinner` component is shown during pending calls.

---

## 9. Environment Configuration

### Backend `.env` Variables

| Variable | Description |
|---|---|
| `OPENAI_API_KEY` | OpenAI platform API key |
| `SUPABASE_URL` | Supabase project REST URL |
| `SUPABASE_KEY` | Supabase anon/service key |
| `YOUTUBE_API_KEY` | YouTube Data API v3 key |
| `GOOGLE_API_KEY` | Google Cloud API key |
| `PEXELS_API_KEY` | Pexels API key |
| `NEWS_API_KEY` | NewsAPI.org key |
| `EXCHANGE_API_KEY` | ExchangeRate-API key |
| `SECRET_KEY` | Random 32-byte string for JWT signing |
| `ALGORITHM` | `HS256` (default) |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | `1440` (default = 24h) |

### Frontend `.env` Variables

| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | Backend base URL (e.g. `http://127.0.0.1:8000`) |

---

## 10. Key Technology Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Backend framework | FastAPI | Async-native, auto-generates OpenAPI docs, excellent type-safety with Pydantic |
| Frontend build tool | Vite | Faster HMR than CRA, modern ESM output, first-class React support |
| Database | Supabase | Managed PostgreSQL with built-in real-time, auth, and REST API; no infra to manage |
| AI model | GPT-4 | Best-in-class reasoning for resume analysis, interview simulation, and plan generation |
| Auth strategy | Custom JWT (FastAPI) | Full control over token lifecycle; avoids Supabase auth complexity for a standalone backend |
| State management | React Context + localStorage | Sufficient for v1.0 complexity; avoids Redux overhead |
| CSS framework | Tailwind CSS | Utility-first approach enables rapid UI development without custom CSS files |
| HTTP client | Axios | Interceptors enable clean JWT injection; better error handling than native fetch |
