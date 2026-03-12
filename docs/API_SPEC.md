# REST API Specification
## VidyaMitra — AI-Powered Career Guidance Platform

**Base URL (Local)**: `http://127.0.0.1:8000`
**API Version**: v1
**Auth**: Bearer JWT in `Authorization` header for all protected endpoints
**Content-Type**: `application/json` unless specified otherwise

---

## Table of Contents

1. [Authentication](#1-authentication)
2. [Resume](#2-resume)
3. [Skill Evaluation](#3-skill-evaluation)
4. [Training Plan](#4-training-plan)
5. [Quiz](#5-quiz)
6. [Mock Interview](#6-mock-interview)
7. [Job Recommendations](#7-job-recommendations)
8. [Progress](#8-progress)
9. [News and Exchange](#9-news-and-exchange)
10. [Health Check](#10-health-check)

---

## 1. Authentication

### POST /auth/register

Register a new user account.

**Request Body**
```json
{
  "username": "ananya_sharma",
  "email": "ananya@example.com",
  "password": "SecurePass@123"
}
```

**Response 201**
```json
{
  "id": "uuid-string",
  "username": "ananya_sharma",
  "email": "ananya@example.com",
  "created_at": "2026-03-08T10:00:00Z"
}
```

**Error Responses**

| Status | Body |
|---|---|
| 400 | `{"detail": "Email already registered"}` |
| 422 | Pydantic validation error |

---

### POST /auth/login

Authenticate and receive a JWT access token.

**Request Body**
```json
{
  "email": "ananya@example.com",
  "password": "SecurePass@123"
}
```

**Response 200**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "expires_in": 86400
}
```

**Error Responses**

| Status | Body |
|---|---|
| 401 | `{"detail": "Incorrect email or password"}` |

---

## 2. Resume

### POST /resume/parse

Upload and parse a resume file using AI.

**Auth**: Required
**Content-Type**: `multipart/form-data`

**Form Data**

| Field | Type | Required | Notes |
|---|---|---|---|
| `file` | `File` | Yes | PDF or DOCX, max 5 MB |

**Response 200**
```json
{
  "id": "uuid-string",
  "user_id": "uuid-string",
  "parsed_at": "2026-03-08T10:05:00Z",
  "candidate_name": "Ananya Sharma",
  "email": "ananya@example.com",
  "phone": "+91-9876543210",
  "skills": ["Python", "FastAPI", "Machine Learning", "SQL"],
  "education": [
    {
      "degree": "B.Tech Computer Science",
      "institution": "XYZ University",
      "year": "2025"
    }
  ],
  "experience": [
    {
      "role": "Backend Intern",
      "company": "ABC Corp",
      "duration": "6 months",
      "description": "Built REST APIs with FastAPI"
    }
  ],
  "overall_score": 72,
  "strengths": ["Strong technical skills", "Relevant internship experience"],
  "improvements": ["Add quantified achievements", "Include LinkedIn URL"]
}
```

**Error Responses**

| Status | Body |
|---|---|
| 413 | `{"detail": "File size exceeds 5 MB limit"}` |
| 415 | `{"detail": "Unsupported file type. Use PDF or DOCX"}` |
| 503 | `{"detail": "AI service temporarily unavailable"}` |

---

### GET /resume/latest

Retrieve the most recently parsed resume for the authenticated user.

**Auth**: Required

**Response 200**: Same schema as POST /resume/parse response.

**Response 404**
```json
{"detail": "No resume found for this user"}
```

---

## 3. Skill Evaluation

### POST /evaluate/skills

Compare user skills against a target job role and identify gaps.

**Auth**: Required

**Request Body**
```json
{
  "job_role": "Machine Learning Engineer",
  "user_skills": ["Python", "SQL", "FastAPI"],
  "resume_id": "uuid-string"
}
```

**Response 200**
```json
{
  "id": "uuid-string",
  "job_role": "Machine Learning Engineer",
  "skill_match_percentage": 45,
  "matched_skills": ["Python", "SQL"],
  "skill_gaps": [
    "TensorFlow / PyTorch",
    "Model deployment (MLflow, BentoML)",
    "Feature engineering",
    "Statistics and probability",
    "Cloud ML platforms (AWS SageMaker, GCP Vertex AI)"
  ],
  "eligibility_level": "Intermediate",
  "recommendation": "Focus on completing 2-3 ML projects and deploying a model to production."
}
```

---

## 4. Training Plan

### POST /plan/generate

Generate a personalized week-by-week training plan with resources.

**Auth**: Required

**Request Body**
```json
{
  "job_role": "Machine Learning Engineer",
  "skill_gaps": ["TensorFlow", "Model deployment", "Statistics"],
  "evaluation_id": "uuid-string",
  "duration_weeks": 8
}
```

**Response 200**
```json
{
  "id": "uuid-string",
  "job_role": "Machine Learning Engineer",
  "total_weeks": 8,
  "weeks": [
    {
      "week": 1,
      "topic": "Python for Data Science",
      "description": "Master NumPy, Pandas, and Matplotlib for data manipulation and visualization.",
      "estimated_hours": 10,
      "youtube_resources": [
        {
          "video_id": "abc123",
          "title": "NumPy Full Course",
          "channel": "TechChannel",
          "thumbnail": "https://img.youtube.com/vi/abc123/hq720.jpg",
          "url": "https://www.youtube.com/watch?v=abc123"
        }
      ],
      "visual_assets": [
        {
          "image_url": "https://images.pexels.com/photos/...",
          "photographer": "Pexels Author"
        }
      ]
    }
  ]
}
```

---

### GET /plan/current

Retrieve the active training plan for the authenticated user.

**Auth**: Required

**Response 200**: Same schema as POST /plan/generate response.

---

## 5. Quiz

### POST /quiz/generate

Generate a set of AI-created multiple-choice questions.

**Auth**: Required

**Request Body**
```json
{
  "domain": "Machine Learning",
  "difficulty": "intermediate",
  "question_count": 10
}
```

**Field Constraints**

| Field | Type | Allowed Values |
|---|---|---|
| `difficulty` | string | `"beginner"`, `"intermediate"`, `"advanced"` |
| `question_count` | integer | 5–20 |

**Response 200**
```json
{
  "quiz_id": "uuid-string",
  "domain": "Machine Learning",
  "difficulty": "intermediate",
  "questions": [
    {
      "id": 1,
      "question": "Which algorithm is best suited for classification with imbalanced classes?",
      "options": {
        "A": "Linear Regression",
        "B": "Random Forest with class weights",
        "C": "K-Means Clustering",
        "D": "Principal Component Analysis"
      },
      "correct_answer": "B"
    }
  ]
}
```

---

### POST /quiz/submit

Submit quiz answers and receive scored results with explanations.

**Auth**: Required

**Request Body**
```json
{
  "quiz_id": "uuid-string",
  "answers": {
    "1": "B",
    "2": "A",
    "3": "C"
  }
}
```

**Response 200**
```json
{
  "quiz_id": "uuid-string",
  "score": 8,
  "total": 10,
  "percentage": 80,
  "results": [
    {
      "question_id": 1,
      "user_answer": "B",
      "correct_answer": "B",
      "is_correct": true,
      "explanation": "Random Forest supports class_weight parameter which helps handle imbalanced datasets."
    }
  ],
  "submitted_at": "2026-03-08T11:00:00Z"
}
```

---

## 6. Mock Interview

### POST /interview/start

Begin a new mock interview session and receive the first question.

**Auth**: Required

**Request Body**
```json
{
  "job_role": "Machine Learning Engineer",
  "experience_level": "entry",
  "total_rounds": 5
}
```

**Response 200**
```json
{
  "session_id": "uuid-string",
  "job_role": "Machine Learning Engineer",
  "current_round": 1,
  "total_rounds": 5,
  "question": "Tell me about a machine learning project you have worked on. What was the problem, and how did you approach it?"
}
```

---

### POST /interview/answer

Submit an answer and receive feedback for the current round.

**Auth**: Required

**Request Body**
```json
{
  "session_id": "uuid-string",
  "round": 1,
  "answer": "I built a sentiment analysis model using BERT fine-tuned on a Kaggle dataset..."
}
```

**Response 200**
```json
{
  "session_id": "uuid-string",
  "round": 1,
  "feedback": {
    "score": 7,
    "strengths": ["Good problem framing", "Mentioned specific tools"],
    "improvements": ["Add quantified results", "Explain model selection rationale"],
    "overall": "Solid answer. Quantifying your results would make this much stronger."
  },
  "next_question": "How do you handle overfitting in a neural network?"
}
```

---

### POST /interview/complete

Finalize the interview session and receive an overall evaluation.

**Auth**: Required

**Request Body**
```json
{
  "session_id": "uuid-string"
}
```

**Response 200**
```json
{
  "session_id": "uuid-string",
  "total_rounds": 5,
  "overall_score": 72,
  "strengths": ["Clear communication", "Good technical knowledge"],
  "areas_to_improve": ["Answer structure (STAR method)", "Conciseness"],
  "recommendation": "Ready for entry-level roles with more interview practice.",
  "completed_at": "2026-03-08T11:30:00Z"
}
```

---

## 7. Job Recommendations

### GET /jobs/recommend

Retrieve job role recommendations based on the user's skill profile.

**Auth**: Required

**Response 200**
```json
{
  "recommended_roles": [
    {
      "role": "Junior Machine Learning Engineer",
      "match_percentage": 68,
      "rationale": "Strong Python skills and ML project experience align well.",
      "skill_gaps_remaining": ["TensorFlow deployment", "Cloud ML platforms"]
    },
    {
      "role": "Data Analyst",
      "match_percentage": 85,
      "rationale": "SQL and Python proficiency match most requirements.",
      "skill_gaps_remaining": ["Tableau or Power BI"]
    }
  ]
}
```

---

## 8. Progress

### GET /progress

Retrieve the authenticated user's aggregated learning progress.

**Auth**: Required

**Response 200**
```json
{
  "user_id": "uuid-string",
  "summary": {
    "quizzes_taken": 12,
    "average_quiz_score": 74.5,
    "best_quiz_score": 92,
    "interviews_completed": 3,
    "average_interview_score": 68,
    "training_plan_completion": 37,
    "skill_match_improvement": 22
  },
  "recent_activities": [
    {
      "type": "quiz",
      "domain": "Machine Learning",
      "score": 80,
      "date": "2026-03-07T09:00:00Z"
    },
    {
      "type": "interview",
      "job_role": "ML Engineer",
      "score": 72,
      "date": "2026-03-06T14:00:00Z"
    }
  ]
}
```

---

## 9. News and Exchange

### GET /news

Fetch recent news articles relevant to the user's career domain.

**Auth**: Required
**Query Params**: `?domain=technology` (optional)

**Response 200**
```json
{
  "articles": [
    {
      "title": "AI job market grows 35% year-over-year",
      "source": "TechCrunch",
      "published_at": "2026-03-07T08:00:00Z",
      "url": "https://techcrunch.com/...",
      "description": "Demand for machine learning engineers continues to surge globally."
    }
  ]
}
```

---

### GET /exchange

Fetch current exchange rates relative to USD.

**Auth**: Optional

**Response 200**
```json
{
  "base": "USD",
  "rates": {
    "INR": 83.45,
    "EUR": 0.92,
    "GBP": 0.79,
    "JPY": 149.30
  },
  "last_updated": "2026-03-08T00:00:00Z"
}
```

---

## 10. Health Check

### GET /

**Auth**: None

**Response 200**
```json
{
  "message": "VidyaMitra API is running",
  "version": "1.0.0",
  "status": "healthy"
}
```
