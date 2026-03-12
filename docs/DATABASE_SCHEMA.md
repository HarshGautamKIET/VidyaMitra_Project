# Database Schema
## VidyaMitra — Supabase (PostgreSQL)

**Document Version**: 1.0
**Last Updated**: 2026-03-08

---

## Entity Relationship Overview

```
users
  ├── resumes            (1 user → many resumes)
  ├── skill_evaluations  (1 user → many evaluations)
  ├── training_plans     (1 user → many plans; 1 plan → 1 evaluation)
  ├── quiz_results       (1 user → many quiz results)
  ├── interview_sessions (1 user → many sessions)
  └── progress_records   (1 user → 1 progress record, updated over time)
```

---

## Table Definitions

### `users`

Stores registered user accounts. Authentication (password hashing) is managed by the FastAPI backend.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | PK, DEFAULT gen_random_uuid() | Unique user identifier |
| `username` | `VARCHAR(50)` | NOT NULL, UNIQUE | Display name |
| `email` | `VARCHAR(255)` | NOT NULL, UNIQUE | Login email |
| `password_hash` | `TEXT` | NOT NULL | bcrypt hash |
| `created_at` | `TIMESTAMPTZ` | DEFAULT now() | Registration timestamp |
| `updated_at` | `TIMESTAMPTZ` | DEFAULT now() | Last update timestamp |

---

### `resumes`

Stores parsed resume data returned by GPT-4 for each upload per user.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | PK, DEFAULT gen_random_uuid() | Parse record ID |
| `user_id` | `UUID` | FK → users.id, NOT NULL | Owning user |
| `candidate_name` | `VARCHAR(200)` | | Extracted full name |
| `email` | `VARCHAR(255)` | | Extracted email |
| `phone` | `VARCHAR(30)` | | Extracted phone |
| `skills` | `JSONB` | NOT NULL, DEFAULT '[]' | Array of skill strings |
| `education` | `JSONB` | NOT NULL, DEFAULT '[]' | Array of education objects |
| `experience` | `JSONB` | NOT NULL, DEFAULT '[]' | Array of experience objects |
| `overall_score` | `SMALLINT` | CHECK (0–100) | AI-assigned resume score |
| `strengths` | `JSONB` | DEFAULT '[]' | List of strength statements |
| `improvements` | `JSONB` | DEFAULT '[]' | List of improvement suggestions |
| `raw_text` | `TEXT` | | Full extracted resume text |
| `parsed_at` | `TIMESTAMPTZ` | DEFAULT now() | Parse timestamp |

---

### `skill_evaluations`

Stores the result of comparing a user's skills to a target job role.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | PK, DEFAULT gen_random_uuid() | Evaluation ID |
| `user_id` | `UUID` | FK → users.id, NOT NULL | Owning user |
| `resume_id` | `UUID` | FK → resumes.id | Source resume |
| `job_role` | `VARCHAR(200)` | NOT NULL | Target role name |
| `skill_match_percentage` | `SMALLINT` | CHECK (0–100) | Match score |
| `matched_skills` | `JSONB` | DEFAULT '[]' | Skills the user has |
| `skill_gaps` | `JSONB` | DEFAULT '[]' | Missing skills |
| `eligibility_level` | `VARCHAR(50)` | | e.g., Beginner, Intermediate |
| `recommendation` | `TEXT` | | AI summary advice |
| `evaluated_at` | `TIMESTAMPTZ` | DEFAULT now() | Evaluation timestamp |

---

### `training_plans`

Stores AI-generated multi-week upskilling plans, linked to a skill evaluation.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | PK, DEFAULT gen_random_uuid() | Plan ID |
| `user_id` | `UUID` | FK → users.id, NOT NULL | Owning user |
| `evaluation_id` | `UUID` | FK → skill_evaluations.id | Source evaluation |
| `job_role` | `VARCHAR(200)` | NOT NULL | Target role |
| `total_weeks` | `SMALLINT` | NOT NULL | Plan duration |
| `weeks` | `JSONB` | NOT NULL | Array of week objects (see below) |
| `is_active` | `BOOLEAN` | DEFAULT true | Whether this is the current plan |
| `created_at` | `TIMESTAMPTZ` | DEFAULT now() | Creation timestamp |

**`weeks` JSONB structure per element**
```json
{
  "week": 1,
  "topic": "Python for Data Science",
  "description": "...",
  "estimated_hours": 10,
  "youtube_resources": [{"video_id": "...", "title": "...", "url": "..."}],
  "visual_assets": [{"image_url": "...", "photographer": "..."}],
  "completed": false
}
```

---

### `quiz_results`

Stores individual quiz session results per user.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | PK, DEFAULT gen_random_uuid() | Result ID |
| `user_id` | `UUID` | FK → users.id, NOT NULL | Owning user |
| `domain` | `VARCHAR(100)` | NOT NULL | Quiz domain (e.g., "Machine Learning") |
| `difficulty` | `VARCHAR(20)` | NOT NULL | beginner / intermediate / advanced |
| `total_questions` | `SMALLINT` | NOT NULL | Number of questions |
| `score` | `SMALLINT` | NOT NULL | Correct answers count |
| `percentage` | `NUMERIC(5,2)` | | Score as percentage |
| `questions` | `JSONB` | NOT NULL | Full Q&A with answers and explanations |
| `submitted_at` | `TIMESTAMPTZ` | DEFAULT now() | Submission timestamp |

---

### `interview_sessions`

Tracks complete mock interview sessions.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | PK, DEFAULT gen_random_uuid() | Session ID |
| `user_id` | `UUID` | FK → users.id, NOT NULL | Owning user |
| `job_role` | `VARCHAR(200)` | NOT NULL | Target role |
| `experience_level` | `VARCHAR(20)` | | entry / mid / senior |
| `total_rounds` | `SMALLINT` | NOT NULL | Planned rounds |
| `completed_rounds` | `SMALLINT` | DEFAULT 0 | Rounds answered |
| `overall_score` | `SMALLINT` | | Final session score (0–100) |
| `rounds` | `JSONB` | DEFAULT '[]' | Array of round objects (Q + answer + feedback) |
| `strengths` | `JSONB` | DEFAULT '[]' | Session-level strengths |
| `areas_to_improve` | `JSONB` | DEFAULT '[]' | Session-level improvements |
| `status` | `VARCHAR(20)` | DEFAULT 'in_progress' | in_progress / completed |
| `started_at` | `TIMESTAMPTZ` | DEFAULT now() | Start timestamp |
| `completed_at` | `TIMESTAMPTZ` | | Completion timestamp |

---

### `progress_records`

Aggregated progress snapshot updated after each meaningful activity.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | PK, DEFAULT gen_random_uuid() | Record ID |
| `user_id` | `UUID` | FK → users.id, NOT NULL, UNIQUE | One record per user |
| `quizzes_taken` | `INTEGER` | DEFAULT 0 | Total quiz sessions |
| `average_quiz_score` | `NUMERIC(5,2)` | DEFAULT 0 | Running average |
| `best_quiz_score` | `NUMERIC(5,2)` | DEFAULT 0 | All-time best |
| `interviews_completed` | `INTEGER` | DEFAULT 0 | Total interview sessions |
| `average_interview_score` | `NUMERIC(5,2)` | DEFAULT 0 | Running average |
| `training_plan_completion` | `NUMERIC(5,2)` | DEFAULT 0 | % of current plan weeks marked complete |
| `skill_match_improvement` | `NUMERIC(5,2)` | DEFAULT 0 | Points gained since first evaluation |
| `last_updated` | `TIMESTAMPTZ` | DEFAULT now() | Last recalculation timestamp |

---

## Row-Level Security (RLS)

All tables should have RLS enabled in Supabase with the following policy pattern:

```sql
-- Enable RLS
ALTER TABLE resumes ENABLE ROW LEVEL SECURITY;

-- Users can only access their own rows
CREATE POLICY "Users access own data"
ON resumes
FOR ALL
USING (user_id = auth.uid());
```

Apply the same policy pattern to: `skill_evaluations`, `training_plans`, `quiz_results`, `interview_sessions`, `progress_records`.

> **Note**: Since VidyaMitra uses a custom FastAPI JWT (not Supabase Auth), the backend service key is used for all DB operations and enforces user-scoping at the application layer. RLS acts as an additional safety net.

---

## Indexes

```sql
CREATE INDEX idx_resumes_user_id            ON resumes(user_id);
CREATE INDEX idx_skill_evaluations_user_id  ON skill_evaluations(user_id);
CREATE INDEX idx_training_plans_user_id     ON training_plans(user_id);
CREATE INDEX idx_quiz_results_user_id       ON quiz_results(user_id);
CREATE INDEX idx_interview_sessions_user_id ON interview_sessions(user_id);
```
