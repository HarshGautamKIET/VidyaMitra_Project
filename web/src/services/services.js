import api from "./api";

export const evaluateService = {
  evaluateSkills: (jobRole, userSkills, resumeId) =>
    api.post("/evaluate/skills", { job_role: jobRole, user_skills: userSkills, resume_id: resumeId }),
};

export const planService = {
  generatePlan: (jobRole, skillGaps, evaluationId, durationWeeks = 8) =>
    api.post("/plan/generate", {
      job_role: jobRole,
      skill_gaps: skillGaps,
      evaluation_id: evaluationId,
      duration_weeks: durationWeeks,
    }),
  getCurrentPlan: () => api.get("/plan/current"),
};

export const quizService = {
  generateQuiz: (domain, difficulty, questionCount) =>
    api.post("/quiz/generate", { domain, difficulty, question_count: questionCount }),
  submitQuiz: (quizId, answers) => api.post("/quiz/submit", { quiz_id: quizId, answers }),
};

export const interviewService = {
  startInterview: (jobRole, experienceLevel, totalRounds) =>
    api.post("/interview/start", { job_role: jobRole, experience_level: experienceLevel, total_rounds: totalRounds }),
  submitAnswer: (sessionId, round, answer) =>
    api.post("/interview/answer", { session_id: sessionId, round, answer }),
  completeInterview: (sessionId) =>
    api.post("/interview/complete", { session_id: sessionId }),
};

export const jobsService = {
  getRecommendations: () => api.get("/jobs/recommend"),
};

export const progressService = {
  getProgress: () => api.get("/progress"),
};

export const newsService = {
  getNews: (domain) => api.get("/news", { params: { domain } }),
  getExchangeRates: () => api.get("/exchange"),
};
