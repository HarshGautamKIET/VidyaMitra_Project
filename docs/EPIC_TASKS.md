# Epic & Task Breakdown
## VidyaMitra — AI-Powered Career Guidance Platform

**Document Version**: 1.0
**Last Updated**: 2026-03-08

---

## Summary Table

| Epic | Title | Stories | Est. Effort |
|---|---|---|---|
| Epic 1 | Environment Setup and Project Initialization | 5 stories | 4h |
| Epic 2 | Backend API Development (FastAPI) | 9 stories | 10h |
| Epic 3 | AI and External API Integration | 5 stories | 8h |
| Epic 4 | React.js Frontend Development | 8 stories | 14h |
| Epic 5 | Testing and Deployment | 4 stories | 6h |

---

## Epic 1: Environment Setup and Project Initialization

**Goal**: Establish a fully isolated, reproducible development environment for both backend and frontend, with all dependencies installed and servers verified as operational.

---

### Story 1.1 — Virtual Environment Setup

**As a** developer,
**I want to** create and activate a Python virtual environment,
**so that** project dependencies are isolated from the global Python installation.

#### Tasks

| # | Task | Detail |
|---|---|---|
| 1.1.1 | Open terminal in the `backend/` directory | Use VS Code integrated terminal (`Ctrl+~`) or Command Prompt |
| 1.1.2 | Create virtual environment | `python -m venv .venv` |
| 1.1.3 | Activate virtual environment | Windows: `.venv\Scripts\Activate` / macOS-Linux: `source .venv/bin/activate` |
| 1.1.4 | Verify activation | Terminal prompt should display `(.venv)` prefix |

**Acceptance Criteria**

- [ ] `.venv/` folder exists inside `backend/`
- [ ] Shell prompt shows `(.venv)` after activation
- [ ] `pip list` shows only base packages (pip, setuptools)

---

### Story 1.2 — Project Folder Structure

**As a** developer,
**I want to** set up a well-organized directory layout,
**so that** backend and frontend code are clearly separated and easy to navigate.

#### Tasks

| # | Task | Detail |
|---|---|---|
| 1.2.1 | Create `backend/app/` with subdirectories | `routers/`, `services/`, `models/`, `utils/` — each with `__init__.py` |
| 1.2.2 | Create `web/src/` with subdirectories | `components/`, `pages/`, `services/`, `hooks/`, `context/` |
| 1.2.3 | Create placeholder files | `backend/app/main.py`, `backend/app/config.py`, `backend/app/database.py` |
| 1.2.4 | Initialize Vite React project in `web/` | `npm create vite@latest web -- --template react` |
| 1.2.5 | Install Tailwind CSS | Follow official Vite + Tailwind setup guide |

**Acceptance Criteria**

- [ ] Folder tree matches the structure defined in `docs/TDD.md`
- [ ] All Python packages directories contain `__init__.py`
- [ ] `web/` runs `npm run dev` without errors after Vite init

---

### Story 1.3 — Environment Variable Configuration

**As a** developer,
**I want to** configure `.env` files for both backend and frontend,
**so that** API keys and secrets are stored securely outside source code.

#### Tasks

| # | Task | Detail |
|---|---|---|
| 1.3.1 | Copy `backend/.env.example` → `backend/.env` | Fill in all required API key values |
| 1.3.2 | Copy `web/.env.example` → `web/.env` | Set `VITE_API_BASE_URL=http://127.0.0.1:8000` |
| 1.3.3 | Add `.env` to `.gitignore` | Prevent accidental secret commits |
| 1.3.4 | Implement `app/config.py` | Load and validate all env vars using `pydantic.BaseSettings` |

**Acceptance Criteria**

- [ ] `.env` files exist in `backend/` and `web/` but are listed in `.gitignore`
- [ ] Backend startup fails with a clear error if any required key is missing
- [ ] No hardcoded secrets exist in any `.py` or `.js` file

---

### Story 1.4 — Dependency Installation

**As a** developer,
**I want to** install all backend and frontend dependencies,
**so that** both applications have the libraries they need to run.

#### Tasks

| # | Task | Detail |
|---|---|---|
| 1.4.1 | Create `backend/requirements.txt` | Include all packages listed in `docs/PRD.md §10` |
| 1.4.2 | Install backend dependencies | `pip install -r requirements.txt` (with venv active) |
| 1.4.3 | Verify installed packages | `pip list` should show fastapi, uvicorn, openai, supabase, etc. |
| 1.4.4 | Install frontend dependencies | `npm install` inside `web/` |
| 1.4.5 | Install additional frontend packages | `npm install axios react-router-dom` |

**Acceptance Criteria**

- [ ] `pip install -r requirements.txt` completes with no errors
- [ ] `npm install` completes with no errors
- [ ] `import fastapi` succeeds in a Python shell (venv active)

---

### Story 1.5 — Server Verification

**As a** developer,
**I want to** start both servers and verify they are operational,
**so that** I can confirm the environment is ready for feature development.

#### Tasks

| # | Task | Detail |
|---|---|---|
| 1.5.1 | Start backend server | Terminal 1: `uvicorn app.main:app --reload` from `backend/` |
| 1.5.2 | Verify Swagger UI | Open `http://127.0.0.1:8000/docs` — should load without error |
| 1.5.3 | Start frontend server | Terminal 2: `npm run dev` from `web/` |
| 1.5.4 | Verify frontend | Open `http://localhost:5173` — should render default Vite React page |
| 1.5.5 | Confirm CORS | Check no CORS errors in browser console when frontend fetches backend |

**Acceptance Criteria**

- [ ] Backend Swagger UI loads at `http://127.0.0.1:8000/docs`
- [ ] Frontend renders at `http://localhost:5173`
- [ ] No `CORS policy` errors in browser console
- [ ] `GET /` returns `{"message": "VidyaMitra API is running"}`

---

## Epic 2: Backend API Development (FastAPI)

**Goal**: Build a secure, modular, and well-documented REST API that exposes all platform capabilities as independently testable endpoints.

---

### Story 2.1 — FastAPI Application Bootstrap

**As a** developer,
**I want to** configure the FastAPI app with CORS and router registration,
**so that** the backend is structured and ready to accept requests from the frontend.

#### Tasks

| # | Task | Detail |
|---|---|---|
| 2.1.1 | Implement `app/main.py` | Instantiate FastAPI, add CORS middleware, register all routers |
| 2.1.2 | Implement `app/database.py` | Initialize Supabase client from config |
| 2.1.3 | Create dependency `get_db()` | Returns active Supabase client; used via `Depends()` |
| 2.1.4 | Implement global exception handler | Returns consistent `{"detail": "..."}` for all 500 errors |
| 2.1.5 | Add root health endpoint | `GET /` → `{"message": "VidyaMitra API is running", "version": "1.0.0"}` |

**Acceptance Criteria**

- [ ] Swagger UI shows all registered routers grouped by tag
- [ ] `GET /` returns 200 with version info
- [ ] CORS allows requests from `http://localhost:5173`

---

### Story 2.2 — User Authentication Endpoints

**As a** user,
**I want to** register and log in securely,
**so that** my career data is private and tied to my account.

#### Tasks

| # | Task | Detail |
|---|---|---|
| 2.2.1 | Implement `POST /auth/register` | Validate email uniqueness, hash password, create user in Supabase |
| 2.2.2 | Implement `POST /auth/login` | Verify credentials, return JWT token |
| 2.2.3 | Implement `get_current_user` dependency | Decode JWT, fetch user from DB, raise 401 if invalid |
| 2.2.4 | Create auth models | `RegisterRequest`, `LoginRequest`, `TokenResponse` in `models/auth.py` |

**Acceptance Criteria**

- [ ] `POST /auth/register` returns 201 on success, 400 for duplicate email
- [ ] `POST /auth/login` returns JWT token on valid credentials, 401 on failure
- [ ] Protected endpoint returns 401 without valid Bearer token

---

### Story 2.3 — Resume Parser Endpoint

#### Tasks

| # | Task | Detail |
|---|---|---|
| 2.3.1 | Implement `POST /resume/parse` | Accept multipart file upload, validate type/size, extract text |
| 2.3.2 | Integrate PDF text extraction | Use `PyMuPDF` or `pdfplumber` for PDF; `python-docx` for DOCX |
| 2.3.3 | Call OpenAI service | Pass extracted text to `openai_service.parse_resume()` |
| 2.3.4 | Persist to Supabase | Save structured result to `resumes` table |
| 2.3.5 | Return `ParsedResume` model | Skills, experience, education, overall score |

**Acceptance Criteria**

- [ ] Endpoint accepts PDF and DOCX files up to 5 MB
- [ ] Returns structured JSON with skills, education, and experience fields
- [ ] Rejects files over 5 MB with 413 error
- [ ] Rejects unsupported file types with 415 error

---

### Story 2.4 — Skill Evaluation Endpoint

#### Tasks

| # | Task | Detail |
|---|---|---|
| 2.4.1 | Implement `POST /evaluate/skills` | Accept job role + parsed resume skills |
| 2.4.2 | GPT-4 comparison logic | Prompt compares user skills to role requirements, returns gaps and match % |
| 2.4.3 | Persist evaluation to Supabase | Save to `skill_evaluations` table |

**Acceptance Criteria**

- [ ] Returns `skill_match_percentage` (0–100) and `skill_gaps` list
- [ ] Data persisted and retrievable per user

---

### Story 2.5 — Training Plan Endpoint

#### Tasks

| # | Task | Detail |
|---|---|---|
| 2.5.1 | Implement `POST /plan/generate` | Accept job role and skill gaps as input |
| 2.5.2 | GPT-4 plan generation | Generate structured week-by-week plan as JSON |
| 2.5.3 | YouTube resource fetch | Call `youtube_service.search(topic)` for each plan week |
| 2.5.4 | Persist plan to Supabase | Save to `training_plans` table |

**Acceptance Criteria**

- [ ] Returns multi-week plan with topic, description, and YouTube links per week
- [ ] YouTube links are valid and topic-relevant

---

### Story 2.6 — Quiz Endpoint

#### Tasks

| # | Task | Detail |
|---|---|---|
| 2.6.1 | Implement `POST /quiz/generate` | Accept domain, difficulty, question count |
| 2.6.2 | GPT-4 question generation | Generate MCQ with answer and explanation |
| 2.6.3 | Implement `POST /quiz/submit` | Score submission, return results with explanations |
| 2.6.4 | Persist results to Supabase | Save to `quiz_results` table |

**Acceptance Criteria**

- [ ] Returns specified number of valid MCQ questions
- [ ] Submit endpoint returns score, correct answers, and explanations
- [ ] Results appear on progress dashboard

---

### Story 2.7 — Mock Interview Endpoint

#### Tasks

| # | Task | Detail |
|---|---|---|
| 2.7.1 | Implement `POST /interview/start` | Generate role-specific interview questions |
| 2.7.2 | Implement `POST /interview/answer` | Accept user answer, return AI feedback |
| 2.7.3 | Implement `POST /interview/complete` | Finalize session with overall score |
| 2.7.4 | Persist session to Supabase | Save to `interview_sessions` table |

**Acceptance Criteria**

- [ ] Questions are relevant to the specified job role
- [ ] Feedback is specific, constructive, and structured
- [ ] Session data persisted with round count and final score

---

### Story 2.8 — Job Recommendations Endpoint

#### Tasks

| # | Task | Detail |
|---|---|---|
| 2.8.1 | Implement `GET /jobs/recommend` | Use user's skill profile to suggest matching roles |
| 2.8.2 | GPT-4 role matching | Return top 5 job roles with match rationale |

---

### Story 2.9 — Progress Tracking Endpoint

#### Tasks

| # | Task | Detail |
|---|---|---|
| 2.9.1 | Implement `GET /progress` | Aggregate quiz history, interview scores, plan completion per user |
| 2.9.2 | Return `ProgressSummary` model | Total quizzes, avg score, interview rounds, plan completion % |

**Acceptance Criteria**

- [ ] Returns correct aggregated data for authenticated user
- [ ] Data updates within the same session after completing a quiz or interview

---

## Epic 3: AI and External API Integration

**Goal**: Connect all external services with proper error handling, quota awareness, and data persistence.

---

### Story 3.1 — OpenAI GPT-4 Integration

**Duration**: 2h

#### Tasks

| # | Task | Detail |
|---|---|---|
| 3.1.1 | Implement `services/openai_service.py` | Async functions for resume parse, skill eval, plan gen, quiz gen, interview |
| 3.1.2 | Configure GPT-4 client | Initialize `AsyncOpenAI` with `OPENAI_API_KEY` from config |
| 3.1.3 | Design system prompts | Separate prompt templates for each use case |
| 3.1.4 | Add rate limit error handling | Catch `RateLimitError`, return 503 with retry-after guidance |

**Acceptance Criteria**

- [ ] All five GPT-4 use cases return valid structured JSON
- [ ] Rate limit errors are gracefully handled and communicated to the frontend

---

### Story 3.2 — Google and YouTube API Integration

#### Tasks

| # | Task | Detail |
|---|---|---|
| 3.2.1 | Implement `services/youtube_service.py` | YouTube `search.list` API call with quota tracking |
| 3.2.2 | Cache results in Supabase | Avoid duplicate quota usage for same topic within 24h |
| 3.2.3 | Return video metadata | `videoId`, `title`, `thumbnail`, `channelTitle` per result |

---

### Story 3.3 — Supabase Integration

#### Tasks

| # | Task | Detail |
|---|---|---|
| 3.3.1 | Run `schema.sql` in Supabase SQL Editor | Create all tables as defined in `docs/DATABASE_SCHEMA.md` |
| 3.3.2 | Implement `services/supabase_service.py` | CRUD helpers for each table |
| 3.3.3 | Configure RLS policies in Supabase | Users can only access their own rows |
| 3.3.4 | Test real-time sync | Verify inserts are reflected immediately on re-fetch |

---

### Story 3.4 — Pexels API Integration

#### Tasks

| # | Task | Detail |
|---|---|---|
| 3.4.1 | Implement `services/pexels_service.py` | Search images by topic keyword |
| 3.4.2 | Integrate into training plan responses | Attach image URLs to each plan topic |

---

### Story 3.5 — News and Exchange API Integration

#### Tasks

| # | Task | Detail |
|---|---|---|
| 3.5.1 | Implement `services/news_service.py` | NewsAPI headlines fetch with domain filter |
| 3.5.2 | Add exchange rate fetch | ExchangeRate API latest rates relative to USD |
| 3.5.3 | Expose via `GET /news` and `GET /exchange` endpoints | Cache results for 1 hour to minimize API quota usage |

---

## Epic 4: React.js Frontend Development

**Goal**: Build a responsive, accessible, and feature-complete user interface that integrates seamlessly with all backend endpoints.

---

### Story 4.1 — Auth Pages (Login and Register)

#### Tasks

| # | Task | Detail |
|---|---|---|
| 4.1.1 | Implement `LoginPage.jsx` | Email/password form, error state, loading spinner |
| 4.1.2 | Implement `RegisterPage.jsx` | Name, email, password, confirm password fields |
| 4.1.3 | Implement `AuthContext.jsx` | Store token in localStorage, provide `login()`, `logout()`, `isAuthenticated` |
| 4.1.4 | Implement protected route wrapper | Redirect to `/login` if token absent |

---

### Story 4.2 — Dashboard Page

#### Tasks

| # | Task | Detail |
|---|---|---|
| 4.2.1 | Implement `DashboardPage.jsx` | Overview cards for each module: Resume, Skills, Training, Quiz, Interview, Progress |
| 4.2.2 | Add `NewsWidget` component | Fetch and display 5 latest news items from backend |
| 4.2.3 | Add `ExchangeWidget` component | Display live exchange rates |
| 4.2.4 | Make layout responsive | Tailwind responsive grid classes, mobile-first |

---

### Story 4.3 — Resume Upload Page

#### Tasks

| # | Task | Detail |
|---|---|---|
| 4.3.1 | Implement `ResumePage.jsx` | File input with type/size validation |
| 4.3.2 | Call `resumeService.uploadResume()` | POST with FormData, show loading state |
| 4.3.3 | Display parsed result | Skills list, education, experience, score card |
| 4.3.4 | Store result in localStorage | `localStorage.setItem("resumeData", JSON.stringify(result))` |

---

### Story 4.4 — Job Role Selection Page

#### Tasks

| # | Task | Detail |
|---|---|---|
| 4.4.1 | Implement `JobRolePage.jsx` | Predefined role cards + search input |
| 4.4.2 | Custom role input | Text field for roles not in the predefined list |
| 4.4.3 | Store selection | `localStorage.setItem("jobRole", selectedRole)` |
| 4.4.4 | Navigate to Evaluate page on submit | Use `useNavigate` hook |

---

### Story 4.5 — Skill Evaluation and Training Plan Pages

#### Tasks

| # | Task | Detail |
|---|---|---|
| 4.5.1 | Implement `EvaluatePage.jsx` | Show skill match % with progress ring, list skill gaps |
| 4.5.2 | Implement `TrainingPage.jsx` | Week-by-week accordion with YouTube embeds and Pexels images |
| 4.5.3 | Auto-load data from localStorage | Retrieve `resumeData` and `jobRole` on mount |

---

### Story 4.6 — Quiz Page

#### Tasks

| # | Task | Detail |
|---|---|---|
| 4.6.1 | Implement `QuizPage.jsx` — Setup screen | Domain selector, difficulty, question count |
| 4.6.2 | Implement quiz runner | Display one question at a time, track selected answer |
| 4.6.3 | Post-quiz results screen | Show score, correct answers highlighted, explanations |

---

### Story 4.7 — Mock Interview Page

#### Tasks

| # | Task | Detail |
|---|---|---|
| 4.7.1 | Implement `InterviewPage.jsx` — Stages | `selection` → `in_progress` → `completed` |
| 4.7.2 | Text input answer submission | Send answer to `/interview/answer`, display AI feedback |
| 4.7.3 | Voice input integration | Browser `SpeechRecognition` API → fill text field on speech end |
| 4.7.4 | End interview flow | Call `/interview/complete`, show overall feedback and score |

---

### Story 4.8 — Progress Tracking Page

#### Tasks

| # | Task | Detail |
|---|---|---|
| 4.8.1 | Implement `ProgressPage.jsx` | Fetch `GET /progress` on mount |
| 4.8.2 | Render `SkillChart` component | Bar/radar chart using a chart library |
| 4.8.3 | Show activity timeline | List of recent quizzes and interview sessions |

---

## Epic 5: Testing and Deployment

**Goal**: Validate all components independently and as an integrated system before final delivery.

---

### Story 5.1 — Backend API Testing

#### Tasks

| # | Task | Detail |
|---|---|---|
| 5.1.1 | Set up pytest with TestClient | `pip install pytest httpx` |
| 5.1.2 | Write auth endpoint tests | Register, login, JWT validation |
| 5.1.3 | Write resume endpoint tests | Valid PDF upload, type rejection, size rejection |
| 5.1.4 | Write evaluate and plan tests | Valid request/response structure |
| 5.1.5 | Write quiz and interview tests | Question generation and submission |
| 5.1.6 | Run all tests | `pytest backend/tests/ -v` |

**Acceptance Criteria**

- [ ] All critical-path tests pass
- [ ] Test coverage ≥ 80% for router and service modules

---

### Story 5.2 — Frontend Component Testing

#### Tasks

| # | Task | Detail |
|---|---|---|
| 5.2.1 | Manual walkthrough of all page flows | Login → Resume → Role → Evaluate → Training → Quiz → Interview → Progress |
| 5.2.2 | Verify error states | Incorrect login, oversized file, network error |
| 5.2.3 | Test responsive layout | Mobile (375px), tablet (768px), desktop (1280px) |

---

### Story 5.3 — Integration Testing

#### Tasks

| # | Task | Detail |
|---|---|---|
| 5.3.1 | End-to-end: user registration → resume upload → training plan | Verify all localStorage keys populated correctly |
| 5.3.2 | End-to-end: quiz → interview → progress dashboard | Verify results appear in progress |
| 5.3.3 | JWT expiry test | Verify 401 is returned and user redirected to login |

---

### Story 5.4 — Output Validation and UX Review

#### Tasks

| # | Task | Detail |
|---|---|---|
| 5.4.1 | Review AI output quality | Sample 5 resumes across domains; validate parse accuracy |
| 5.4.2 | Review training plan relevance | Verify YouTube links are topic-specific and accessible |
| 5.4.3 | Review mock interview feedback | Confirm AI feedback is structured and actionable |
| 5.4.4 | Final UX walkthrough | Check navigation flow, loading states, and error messages for clarity |

**Acceptance Criteria**

- [ ] Resume parse accuracy ≥ 90% for tested samples
- [ ] All YouTube links resolve to accessible videos
- [ ] No broken navigation links or unhandled error states
