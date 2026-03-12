# Deployment Guide
## VidyaMitra — AI-Powered Career Guidance Platform

**Document Version**: 1.0
**Last Updated**: 2026-03-08

---

## 1. Prerequisites Checklist

Before starting, ensure all of the following are installed and verified:

| Tool | Minimum Version | Verify Command | Download |
|---|---|---|---|
| Python | 3.10+ | `python --version` | https://www.python.org/downloads/ |
| pip | 23+ | `pip --version` | Bundled with Python |
| Node.js | 18+ | `node --version` | https://nodejs.org/en/download |
| npm | 9+ | `npm --version` | Bundled with Node.js |
| VS Code | Latest | — | https://code.visualstudio.com/download |
| Git | 2.40+ | `git --version` | https://git-scm.com/downloads |

---

## 2. API Keys Required Before First Run

Gather these credentials before proceeding. All are free-tier unless noted:

| API | Where to Get It | Env Variable |
|---|---|---|
| OpenAI GPT-4 | https://platform.openai.com/api-keys | `OPENAI_API_KEY` |
| YouTube Data v3 | https://console.cloud.google.com/apis/credentials | `YOUTUBE_API_KEY` |
| Google API | Same Google Cloud project | `GOOGLE_API_KEY` |
| Supabase | https://app.supabase.com → Project Settings → Data API | `SUPABASE_URL`, `SUPABASE_KEY` |
| Pexels | https://www.pexels.com/api/new/ | `PEXELS_API_KEY` |
| NewsAPI | https://newsapi.org/ | `NEWS_API_KEY` |
| ExchangeRate | https://www.exchangerate-api.com/ | `EXCHANGE_API_KEY` |

---

## 3. Supabase Database Setup

**Step 1**: Sign in at https://app.supabase.com

**Step 2**: Click **New Project**. Set a project name (e.g., `VidyaMitra`) and a strong database password. Select the nearest region and click **Create Project**.

**Step 3**: Once the project loads, navigate to **SQL Editor** in the left sidebar.

**Step 4**: Open `backend/schema.sql` from this repository, paste its full contents into the SQL Editor, and click **Run** (or press `Ctrl+Enter`).

You should see **"Success. No rows returned"** for each statement.

**Step 5**: Navigate to **Table Editor** — you should see all tables created:
- `users`
- `resumes`
- `skill_evaluations`
- `training_plans`
- `quiz_results`
- `interview_sessions`
- `progress_records`

**Step 6**: Navigate to **Project Settings → Data API** and copy:
- **Project URL** → `SUPABASE_URL`
- **`anon` / `public` key** → `SUPABASE_KEY`

---

## 4. Backend Local Setup

### Step 1 — Navigate to backend folder

```bash
cd backend
```

### Step 2 — Create and activate virtual environment

```bash
python -m venv .venv
```

**Windows (Command Prompt or PowerShell)**:
```bash
.venv\Scripts\Activate
```

**macOS / Linux**:
```bash
source .venv/bin/activate
```

Verify: Terminal prompt should show `(.venv)`.

### Step 3 — Install dependencies

```bash
pip install -r requirements.txt
```

### Step 4 — Configure environment variables

```bash
copy .env.example .env    # Windows
# or
cp .env.example .env      # macOS / Linux
```

Open `backend/.env` and fill in all required values:

```env
OPENAI_API_KEY=sk-...
SUPABASE_URL=https://xxxxxxxxxxx.supabase.co
SUPABASE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
YOUTUBE_API_KEY=AIzaSy...
GOOGLE_API_KEY=AIzaSy...
PEXELS_API_KEY=...
NEWS_API_KEY=...
EXCHANGE_API_KEY=...
SECRET_KEY=your-random-32-char-secret-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=1440
```

To generate a secure `SECRET_KEY`:
```python
python -c "import secrets; print(secrets.token_hex(32))"
```

### Step 5 — Start the backend server

```bash
uvicorn app.main:app --reload
```

**Expected output**:
```
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
INFO:     Started reloader process
INFO:     Started server process
INFO:     Application startup complete.
```

### Step 6 — Verify backend

Open http://127.0.0.1:8000/docs in a browser.
You should see the Swagger UI with all API routes grouped by tag.

---

## 5. Frontend Local Setup

> Run this in a **separate terminal** from the backend.

### Step 1 — Navigate to web folder

```bash
cd web
```

### Step 2 — Install dependencies

```bash
npm install
```

### Step 3 — Configure environment variables

```bash
copy .env.example .env    # Windows
# or
cp .env.example .env      # macOS / Linux
```

Open `web/.env`:
```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

### Step 4 — Start the development server

```bash
npm run dev
```

**Expected output**:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 5 — Verify frontend

Open http://localhost:5173 in a browser.
The VidyaMitra login page should render.

---

## 6. Two-Terminal Workflow Summary

| Terminal | Directory | Command |
|---|---|---|
| Terminal 1 (Backend) | `backend/` | `.venv\Scripts\Activate` then `uvicorn app.main:app --reload` |
| Terminal 2 (Frontend) | `web/` | `npm run dev` |

Both servers must be running simultaneously during development and testing.

---

## 7. Verification Checklist

After completing setup, run through this checklist:

- [ ] http://127.0.0.1:8000/docs loads Swagger UI
- [ ] `GET /` returns `{"message": "VidyaMitra API is running"}`
- [ ] http://localhost:5173 loads the login page
- [ ] Registering a new user returns 201 and no CORS error in the browser console
- [ ] Logging in returns a JWT token
- [ ] Uploading a resume returns a parsed result
- [ ] All Supabase tables are visible in the Table Editor after first write

---

## 8. Common Issues and Fixes

### `ModuleNotFoundError` on uvicorn start

**Cause**: Virtual environment not activated, or dependencies not installed.

**Fix**:
```bash
.venv\Scripts\Activate        # Windows
pip install -r requirements.txt
```

---

### `CORS policy` error in browser console

**Cause**: `VITE_API_BASE_URL` in `web/.env` does not match the backend address.

**Fix**: Ensure both are set to the same address:
- `web/.env`: `VITE_API_BASE_URL=http://127.0.0.1:8000`
- `backend/app/main.py` CORS origins must include `http://localhost:5173`

---

### `ValueError: OPENAI_API_KEY missing` on startup

**Cause**: `.env` file not created or key left blank.

**Fix**: Create `backend/.env` from `.env.example` and fill in the key value.

---

### Supabase connection refused

**Cause**: `SUPABASE_URL` or `SUPABASE_KEY` incorrect.

**Fix**: Re-copy values from Supabase **Project Settings → Data API**. Ensure no trailing spaces.

---

### YouTube API returns empty results

**Cause**: Daily quota exhausted (10,000 units) or API not enabled.

**Fix**: In Google Cloud Console → APIs & Services → Library → enable **YouTube Data API v3**. Check quota usage under **APIs & Services → Quotas**.

---

## 9. VS Code Recommended Extensions

Install these for the best development experience:

| Extension | Purpose |
|---|---|
| Python (ms-python.python) | Python language support, linting |
| Pylance | Type checking for Python |
| ES7+ React/Redux/React-Native snippets | React code snippets |
| Tailwind CSS IntelliSense | Autocomplete for Tailwind classes |
| Prettier | Code formatting |
| Thunder Client | In-editor REST API testing |
| GitLens | Enhanced Git history view |

---

## 10. Project `.gitignore` Reference

Ensure the following entries exist in `.gitignore` at the project root:

```gitignore
# Python
backend/.venv/
backend/__pycache__/
backend/**/__pycache__/
backend/.env
*.pyc

# Node.js
web/node_modules/
web/.env
web/dist/

# OS
.DS_Store
Thumbs.db
```
