# Product Requirements Document (PRD)
## VidyaMitra — AI-Powered Career Guidance Platform

**Document Version**: 1.0
**Last Updated**: 2026-03-08
**Status**: Approved for Development

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Problem Statement](#2-problem-statement)
3. [Goals and Objectives](#3-goals-and-objectives)
4. [User Personas](#4-user-personas)
5. [Scope](#5-scope)
6. [Functional Requirements](#6-functional-requirements)
7. [Non-Functional Requirements](#7-non-functional-requirements)
8. [User Stories](#8-user-stories)
9. [Assumptions and Constraints](#9-assumptions-and-constraints)
10. [Dependencies](#10-dependencies)
11. [Success Metrics](#11-success-metrics)
12. [Out of Scope](#12-out-of-scope)

---

## 1. Executive Summary

VidyaMitra is an AI-powered career guidance web application that bridges the gap between education and employability. It provides students and early-career professionals with tools to evaluate their resumes, identify skill gaps against target job roles, generate personalized training plans, practice through quizzes and mock interviews, and track career development over time.

The platform leverages OpenAI GPT-4 for intelligent analysis, Supabase for persistent cloud storage, and integrations with YouTube, Pexels, NewsAPI, and ExchangeRate APIs to deliver a dynamic, content-rich experience. The architecture follows a decoupled FastAPI backend and React.js (Vite) frontend model, enabling scalable and independent development of each layer.

---

## 2. Problem Statement

### Current Pain Points

| Pain Point | Impact |
|---|---|
| Students cannot objectively evaluate their own resumes | High rejection rates without understanding why |
| No personalized roadmap to bridge skill gaps | Unfocused learning, wasted time on irrelevant material |
| Interview preparation is isolated and lacks real-time feedback | Low confidence and poor performance in actual interviews |
| Career resources are scattered across multiple platforms | Time-consuming to find quality, role-relevant content |
| No unified progress tracking across learning activities | Difficulty measuring improvement or staying motivated |

### Root Cause

Traditional career mentoring is not scalable, is cost-prohibitive, and is inaccessible to the majority of students in developing economies. Existing platforms address isolated parts of the problem (resume builders, job boards, video courses) but do not integrate them into a unified, intelligent guidance system.

---

## 3. Goals and Objectives

### Business Goals

- Build a production-ready, AI-first career platform accessible via web browser.
- Demonstrate that GPT-4 and curated API integrations can replace fragmented manual career coaching.
- Establish a reusable, modular backend architecture for future feature expansion.

### Product Objectives

1. Allow users to upload a resume and receive an AI-generated structured evaluation within 30 seconds.
2. Map user skills against any selected job role and surface specific gaps.
3. Generate a week-by-week AI training plan with curated YouTube resources.
4. Provide domain-specific quizzes with adaptive difficulty settings.
5. Simulate mock interviews with AI-generated questions and voice support.
6. Track and visualize user progress with a persistent dashboard.
7. Surface live market news and financial updates relevant to the user's career domain.

---

## 4. User Personas

### Persona 1 — Final-Year Student (Primary)

| Attribute | Detail |
|---|---|
| Name | Ananya |
| Age | 21 |
| Background | B.Tech Computer Science, tier-2 college |
| Goal | Land a software developer role at a product company |
| Frustration | Doesn't know how her resume compares to industry standards |
| Tech Comfort | High — uses smartphones, YouTube, and coding platforms daily |

### Persona 2 — Early-Career Professional

| Attribute | Detail |
|---|---|
| Name | Rahul |
| Age | 26 |
| Background | 2 years experience in data analytics, wants to pivot to ML engineering |
| Goal | Identify skill gaps and create a structured upskilling plan |
| Frustration | Spends hours researching courses with no clear direction |
| Tech Comfort | High |

### Persona 3 — Career Services Advisor (Secondary)

| Attribute | Detail |
|---|---|
| Name | Prof. Meera |
| Age | 42 |
| Background | Placement cell coordinator at a university |
| Goal | Use VidyaMitra as a self-service tool for students to reduce advisor workload |
| Frustration | Cannot give individual attention to hundreds of students |
| Tech Comfort | Moderate |

---

## 5. Scope

### In Scope (v1.0)

- User registration and JWT-based authentication
- Resume upload and AI-powered parsing
- Job role selection (predefined + custom)
- Skill gap analysis against selected role
- AI-generated personalized training plan
- YouTube-integrated learning resources
- Domain quiz engine (multiple choice, adaptive difficulty)
- Mock interview simulator (text + voice input)
- Progress tracking dashboard
- Live news and exchange rate widgets
- Visual content enrichment via Pexels API

### Out of Scope (v1.0)

- Mobile native apps (iOS/Android)
- Recruiter-facing portal
- Payment/subscription management
- LinkedIn or GitHub OAuth login
- Multi-language support

---

## 6. Functional Requirements

### FR-001: User Authentication

| ID | Requirement |
|---|---|
| FR-001.1 | The system shall allow new users to register with email, username, and password. |
| FR-001.2 | The system shall validate email uniqueness at registration. |
| FR-001.3 | The system shall hash passwords using bcrypt before storage. |
| FR-001.4 | The system shall issue a signed JWT token upon successful login. |
| FR-001.5 | The system shall expire JWT tokens after 24 hours. |
| FR-001.6 | All protected endpoints shall reject requests without a valid Bearer token. |

### FR-002: Resume Parsing

| ID | Requirement |
|---|---|
| FR-002.1 | The system shall accept PDF and DOCX resume file uploads. |
| FR-002.2 | The system shall extract name, email, skills, education, and work experience. |
| FR-002.3 | The system shall use GPT-4 to structure and score the extracted content. |
| FR-002.4 | The system shall return a structured JSON response to the frontend. |
| FR-002.5 | Parsed resume data shall be persisted in Supabase for the authenticated user. |

### FR-003: Skill Evaluation

| ID | Requirement |
|---|---|
| FR-003.1 | The system shall allow users to select from a predefined list of job roles. |
| FR-003.2 | The system shall allow users to input a custom job role. |
| FR-003.3 | The system shall compare extracted user skills against role requirements. |
| FR-003.4 | The system shall return a skill match percentage and list of identified gaps. |

### FR-004: Training Plan Generation

| ID | Requirement |
|---|---|
| FR-004.1 | The system shall generate a structured multi-week training plan based on skill gaps. |
| FR-004.2 | Each plan entry shall include topic, resources, and estimated duration. |
| FR-004.3 | The system shall fetch matching YouTube videos for each plan topic using the YouTube Data API. |
| FR-004.4 | Plans shall be saved to Supabase and retrievable per user session. |

### FR-005: Quiz Engine

| ID | Requirement |
|---|---|
| FR-005.1 | Users shall be able to select a domain, difficulty, and number of questions. |
| FR-005.2 | Questions shall be AI-generated using GPT-4 for the selected domain. |
| FR-005.3 | The system shall support multiple-choice question format. |
| FR-005.4 | The system shall score the quiz and provide explanations for wrong answers. |
| FR-005.5 | Quiz results shall be stored in Supabase and reflected on the progress dashboard. |

### FR-006: Mock Interview Simulator

| ID | Requirement |
|---|---|
| FR-006.1 | The system shall generate interview questions relevant to the user's selected job role. |
| FR-006.2 | The system shall evaluate user answers using GPT-4 and provide structured feedback. |
| FR-006.3 | The system shall support voice input via browser Speech Recognition API. |
| FR-006.4 | Interview sessions shall be tracked (rounds, score, feedback) in Supabase. |

### FR-007: Progress Tracking

| ID | Requirement |
|---|---|
| FR-007.1 | The system shall aggregate quiz scores, interview results, and training completion. |
| FR-007.2 | The frontend shall render progress charts and summary cards. |
| FR-007.3 | Progress data shall be fetched from the `/progress` API endpoint. |

### FR-008: External Content and Live Data

| ID | Requirement |
|---|---|
| FR-008.1 | The system shall fetch domain-relevant news articles via NewsAPI. |
| FR-008.2 | The system shall display live exchange rates via the ExchangeRate API. |
| FR-008.3 | The system shall fetch visual content from Pexels for the learning dashboard. |

---

## 7. Non-Functional Requirements

### Performance

| ID | Requirement |
|---|---|
| NFR-001 | Resume parsing response time shall not exceed 30 seconds under normal load. |
| NFR-002 | API endpoints (non-AI) shall respond within 500 ms under normal load. |
| NFR-003 | The frontend shall achieve a Lighthouse performance score of ≥ 80. |

### Security

| ID | Requirement |
|---|---|
| NFR-004 | All API keys shall be stored in `.env` files and never committed to version control. |
| NFR-005 | All client-server communication shall occur over HTTPS in production. |
| NFR-006 | User passwords shall never be stored in plain text. |
| NFR-007 | JWT tokens shall be validated on every protected request. |
| NFR-008 | File uploads shall be restricted to PDF and DOCX formats with a max size of 5 MB. |

### Scalability

| ID | Requirement |
|---|---|
| NFR-009 | The backend shall follow a modular router pattern to enable independent scaling of feature domains. |
| NFR-010 | The database layer shall use Supabase connection pooling. |

### Maintainability

| ID | Requirement |
|---|---|
| NFR-011 | All routers, services, and models shall be organized in separate, single-responsibility files. |
| NFR-012 | Configuration values shall be managed via a central `config.py` using pydantic BaseSettings. |

---

## 8. User Stories

### Epic 1 — Authentication

- **US-101**: As a new user, I want to register with my email and password so that I can create a secure personal account.
- **US-102**: As a registered user, I want to log in so that I can access my career dashboard.
- **US-103**: As a logged-in user, I want my session to remain active for 24 hours so that I do not have to log in repeatedly in a single work session.

### Epic 2 — Resume and Role Setup

- **US-201**: As a user, I want to upload my resume PDF so that the system can extract my skills and work history.
- **US-202**: As a user, I want to see a structured breakdown of my resume so that I understand what the AI detected.
- **US-203**: As a user, I want to select or type a target job role so that the platform can tailor all recommendations to that role.

### Epic 3 — Skill Gap and Training

- **US-301**: As a user, I want to see which skills I am missing for my target role so that I know exactly what to learn.
- **US-302**: As a user, I want to receive a personalized week-by-week training plan so that I have a clear learning roadmap.
- **US-303**: As a user, I want to see curated YouTube videos in my training plan so that I can access quality learning resources without searching manually.

### Epic 4 — Practice and Assessment

- **US-401**: As a user, I want to take domain quizzes so that I can test my current knowledge level.
- **US-402**: As a user, I want to review explanations for wrong quiz answers so that I can learn from my mistakes.
- **US-403**: As a user, I want to practice mock interviews with AI-generated questions so that I can simulate real interview conditions.
- **US-404**: As a user, I want to use voice input during mock interviews so that the experience feels realistic.

### Epic 5 — Growth Tracking and Insights

- **US-501**: As a user, I want to see a progress dashboard so that I can track my improvement over time.
- **US-502**: As a user, I want to see live news relevant to my career domain so that I stay informed about industry trends.
- **US-503**: As a user, I want to see visual learning assets in my dashboard so that the experience is engaging and informative.

---

## 9. Assumptions and Constraints

### Assumptions

- Users have a stable internet connection for API calls to OpenAI, YouTube, and Supabase.
- Users have a modern web browser supporting ES2020, the Web Speech API, and the File API.
- OpenAI API rate limits are sufficient for typical single-user development and demo usage.
- Supabase free tier is sufficient for development and initial testing.

### Constraints

- OpenAI API calls incur per-token costs; the system must avoid unnecessary or redundant calls.
- YouTube Data API has a daily quota of 10,000 units on the free tier.
- Pexels API allows a maximum of 200 requests per hour on the free plan.
- File uploads are limited to 5 MB per resume to prevent excessive processing time.

---

## 10. Dependencies

| Dependency | Type | Version |
|---|---|---|
| Python | Runtime | 3.10+ |
| FastAPI | Backend Framework | 0.110+ |
| Uvicorn | ASGI Server | 0.29+ |
| LangChain | AI Orchestration | 0.1+ |
| OpenAI Python SDK | AI Client | 1.x |
| Supabase Python Client | Database | 2.x |
| python-jose | JWT | 3.3+ |
| passlib[bcrypt] | Password Hashing | 1.7+ |
| python-multipart | File Uploads | 0.0.9+ |
| Node.js | Frontend Runtime | 18+ |
| React | Frontend Framework | 18+ |
| Vite | Build Tool | 5+ |
| Tailwind CSS | Styling | 3+ |
| Axios | HTTP Client | 1.x |
| React Router | Client-Side Routing | 6+ |

---

## 11. Success Metrics

| Metric | Target |
|---|---|
| Resume parse accuracy (correct field extraction) | ≥ 90% |
| Average resume parse response time | ≤ 15 seconds |
| Training plan generation success rate | ≥ 95% |
| Quiz question generation success rate | ≥ 98% |
| Mock interview feedback relevance (manual review) | ≥ 85% acceptable |
| API endpoint test coverage | ≥ 80% |
| Frontend component test coverage | ≥ 70% |
| Zero critical security vulnerabilities on initial deployment | 100% |

---

## 12. Out of Scope

The following features are explicitly excluded from version 1.0:

- Native mobile applications
- Employer/recruiter portal
- LinkedIn profile scraping or import
- Subscription billing or payment gateway
- Multi-tenant institution management
- Offline mode or downloadable reports
- Email notifications and reminders
- Multi-language interface (i18n)
