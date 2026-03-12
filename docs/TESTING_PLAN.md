# Testing Plan
## VidyaMitra — AI-Powered Career Guidance Platform

**Document Version**: 1.0
**Last Updated**: 2026-03-08

---

## 1. Testing Strategy Overview

| Test Level | Tool | Scope | Owner |
|---|---|---|---|
| Unit (Backend) | `pytest` + `httpx.AsyncClient` | Individual service functions and route handlers | Backend developer |
| Unit (Frontend) | Manual walkthrough + browser DevTools | Individual page components and form behaviors | Frontend developer |
| Integration | `pytest` + Postman | Backend↔Supabase, Backend↔OpenAI, Frontend↔Backend | Full-stack |
| End-to-End (E2E) | Manual scripted walkthrough | Complete user journeys from login to progress | QA / developer |
| Output Validation | Manual review + sample data set | AI-generated outputs (resume parse, plan, quiz, interview) | Developer |

---

## 2. Backend Unit Tests

### Test Environment Setup

```bash
# From backend/ directory, with .venv active
pip install pytest httpx pytest-asyncio
pytest tests/ -v --cov=app --cov-report=term-missing
```

Create `backend/tests/conftest.py`:
```python
import pytest
from httpx import AsyncClient
from app.main import app

@pytest.fixture
async def client():
    async with AsyncClient(app=app, base_url="http://test") as ac:
        yield ac

@pytest.fixture
def auth_headers(client):
    # Register and login a test user, return Authorization header
    ...
```

---

### TC-B01: Health Check

| Field | Value |
|---|---|
| Test ID | TC-B01 |
| Endpoint | `GET /` |
| Auth | None |
| Input | — |
| Expected Response | `200 {"message": "VidyaMitra API is running"}` |
| Pass Criteria | Status 200, `message` key present |

---

### TC-B02: User Registration — Success

| Field | Value |
|---|---|
| Test ID | TC-B02 |
| Endpoint | `POST /auth/register` |
| Input | `{"username": "test_user", "email": "test@example.com", "password": "Test@1234"}` |
| Expected Response | `201 {"id": "...", "email": "test@example.com"}` |
| Pass Criteria | Status 201, `id` is a valid UUID |

---

### TC-B03: User Registration — Duplicate Email

| Field | Value |
|---|---|
| Test ID | TC-B03 |
| Endpoint | `POST /auth/register` |
| Input | Same email as TC-B02 |
| Expected Response | `400 {"detail": "Email already registered"}` |
| Pass Criteria | Status 400 |

---

### TC-B04: Login — Valid Credentials

| Field | Value |
|---|---|
| Test ID | TC-B04 |
| Endpoint | `POST /auth/login` |
| Input | `{"email": "test@example.com", "password": "Test@1234"}` |
| Expected Response | `200 {"access_token": "...", "token_type": "bearer"}` |
| Pass Criteria | Status 200, `access_token` present |

---

### TC-B05: Login — Wrong Password

| Field | Value |
|---|---|
| Test ID | TC-B05 |
| Endpoint | `POST /auth/login` |
| Input | `{"email": "test@example.com", "password": "Wrong"}` |
| Expected Response | `401 {"detail": "Incorrect email or password"}` |
| Pass Criteria | Status 401 |

---

### TC-B06: Protected Endpoint Without Token

| Field | Value |
|---|---|
| Test ID | TC-B06 |
| Endpoint | `GET /progress` |
| Auth | None |
| Expected Response | `401 {"detail": "Not authenticated"}` |
| Pass Criteria | Status 401 |

---

### TC-B07: Resume Upload — Valid PDF

| Field | Value |
|---|---|
| Test ID | TC-B07 |
| Endpoint | `POST /resume/parse` |
| Auth | Required |
| Input | Multipart PDF file ≤ 5 MB |
| Expected Response | `200` with `skills`, `education`, `experience`, `overall_score` |
| Pass Criteria | Status 200, all expected fields present and non-empty |

---

### TC-B08: Resume Upload — Oversized File

| Field | Value |
|---|---|
| Test ID | TC-B08 |
| Endpoint | `POST /resume/parse` |
| Input | File > 5 MB |
| Expected Response | `413 {"detail": "File size exceeds 5 MB limit"}` |
| Pass Criteria | Status 413 |

---

### TC-B09: Resume Upload — Wrong File Type

| Field | Value |
|---|---|
| Test ID | TC-B09 |
| Endpoint | `POST /resume/parse` |
| Input | `.txt` file |
| Expected Response | `415 {"detail": "Unsupported file type"}` |
| Pass Criteria | Status 415 |

---

### TC-B10: Skill Evaluation — Valid Request

| Field | Value |
|---|---|
| Test ID | TC-B10 |
| Endpoint | `POST /evaluate/skills` |
| Input | `{"job_role": "Data Analyst", "user_skills": ["Python", "SQL"], "resume_id": "..."}` |
| Expected Response | `200` with `skill_match_percentage` and `skill_gaps` |
| Pass Criteria | `skill_match_percentage` between 0–100, `skill_gaps` is a list |

---

### TC-B11: Training Plan Generation

| Field | Value |
|---|---|
| Test ID | TC-B11 |
| Endpoint | `POST /plan/generate` |
| Input | `{"job_role": "Data Analyst", "skill_gaps": ["Tableau", "Statistics"], "duration_weeks": 4}` |
| Expected Response | `200` with `weeks` array of length 4 |
| Pass Criteria | `weeks` array length matches `duration_weeks`, each week has `youtube_resources` |

---

### TC-B12: Quiz Generation

| Field | Value |
|---|---|
| Test ID | TC-B12 |
| Endpoint | `POST /quiz/generate` |
| Input | `{"domain": "Python", "difficulty": "beginner", "question_count": 5}` |
| Expected Response | `200` with `questions` array of length 5 |
| Pass Criteria | Each question has `id`, `question`, `options` (A/B/C/D), `correct_answer` |

---

### TC-B13: Quiz Submission

| Field | Value |
|---|---|
| Test ID | TC-B13 |
| Endpoint | `POST /quiz/submit` |
| Input | `{"quiz_id": "...", "answers": {"1": "B", "2": "A"}}` |
| Expected Response | `200` with `score`, `percentage`, `results` |
| Pass Criteria | `percentage` between 0–100, each result has `explanation` |

---

### TC-B14: Progress Endpoint

| Field | Value |
|---|---|
| Test ID | TC-B14 |
| Endpoint | `GET /progress` |
| Auth | Required |
| Expected Response | `200` with `summary` and `recent_activities` |
| Pass Criteria | `quizzes_taken` increments after TC-B13 is executed |

---

## 3. Frontend Manual Test Cases

### TC-F01: Login Flow

| Step | Action | Expected Result |
|---|---|---|
| 1 | Navigate to `http://localhost:5173` | Redirected to `/login` |
| 2 | Submit empty form | Validation error messages appear |
| 3 | Submit wrong credentials | Error banner: "Incorrect email or password" |
| 4 | Submit correct credentials | Redirected to `/dashboard` |
| 5 | Check localStorage | `token` key present |

---

### TC-F02: Resume Upload Flow

| Step | Action | Expected Result |
|---|---|---|
| 1 | Navigate to `/resume` | Upload form visible |
| 2 | Select `.txt` file | Error: "Only PDF or DOCX allowed" |
| 3 | Select valid PDF | Upload button enabled |
| 4 | Submit | Loading spinner appears |
| 5 | Success | Skills, education, scores displayed |
| 6 | `localStorage["resumeData"]` | Contains parsed JSON |

---

### TC-F03: Job Role Selection

| Step | Action | Expected Result |
|---|---|---|
| 1 | Navigate to `/job-role` | Predefined role cards visible |
| 2 | Type in search box | Role list filters in real time |
| 3 | Select a role | Card highlights |
| 4 | Submit | `localStorage["jobRole"]` set; navigate to `/evaluate` |
| 5 | Type custom role + submit | Custom role stored and navigation proceeds |

---

### TC-F04: Mock Interview — Voice Input

| Step | Action | Expected Result |
|---|---|---|
| 1 | Navigate to `/interview` | Role selection visible |
| 2 | Select role and start | First question displayed |
| 3 | Click mic button | `Recording...` indicator appears |
| 4 | Speak answer | Text populates in answer field on silence |
| 5 | Submit answer | AI feedback appears |

---

### TC-F05: Responsive Layout

| Breakpoint | Page | Check |
|---|---|---|
| 375px (mobile) | Dashboard | Cards stack vertically, no horizontal scroll |
| 768px (tablet) | Training Plan | Two-column layout |
| 1280px (desktop) | Progress | Full sidebar visible |

---

## 4. Integration Test Cases

### TC-I01: Full Registration to Dashboard

**Flow**: Register → Login → View Dashboard (News widget loads)

**Pass Criteria**:
- JWT stored in localStorage
- Dashboard renders without errors
- News widget shows at least 1 article

---

### TC-I02: Resume → Evaluate → Training Plan Chain

**Flow**: Upload resume → View parsed result → Select job role → View skill gaps → Generate training plan → View plan with YouTube links

**Pass Criteria**:
- Each step's localStorage key is populated from the previous
- Training plan contains valid YouTube video IDs
- Pexels images load on the plan page

---

### TC-I03: Quiz → Progress Dashboard Update

**Flow**: Take a 10-question quiz → Submit answers → Navigate to Progress page

**Pass Criteria**:
- `quizzes_taken` count increments by 1 on the progress dashboard
- Score is reflected in `average_quiz_score`

---

### TC-I04: JWT Expiry Handling

**Steps**:
1. Manually set an expired JWT token in localStorage
2. Navigate to any protected page

**Pass Criteria**:
- 401 response from API
- Frontend redirects automatically to `/login`
- Error toast: "Session expired. Please log in again."

---

## 5. Output Validation Test Cases

### TC-O01: Resume Parse Accuracy

**Method**: Upload 5 sample resumes across domains (software, data, marketing, finance, healthcare).

| Metric | Threshold |
|---|---|
| Correct name extraction | 5/5 |
| Correct email extraction | 5/5 |
| Skills list completeness | ≥ 80% of manually verified skills |
| Education field accuracy | ≥ 4/5 resumes |
| Overall score within ±15 of human review | ≥ 4/5 resumes |

---

### TC-O02: Training Plan Relevance

**Method**: Generate plans for 3 job roles. Manually review 2 weeks per plan.

| Check | Expected |
|---|---|
| All YouTube links are accessible | 100% |
| Video topics match the week's learning goal | ≥ 85% |
| Plan duration matches requested `duration_weeks` | 100% |

---

### TC-O03: Interview Feedback Quality

**Method**: Complete a 5-round mock interview. Review each round's feedback.

| Check | Expected |
|---|---|
| Feedback is specific (not generic) | ≥ 4/5 rounds |
| Strengths and improvements are distinct | 5/5 rounds |
| Overall recommendation is actionable | Yes |

---

## 6. Test Coverage Targets

| Layer | Minimum Coverage |
|---|---|
| `app/routers/` — all endpoints | 80% |
| `app/services/` — business logic | 75% |
| `app/models/` — Pydantic validation | 90% |
| Frontend page components | Manual walkthrough 100% |
