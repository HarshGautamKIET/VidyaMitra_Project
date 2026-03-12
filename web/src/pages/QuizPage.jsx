import { useState } from "react";
import { quizService } from "../services/services";

const DOMAINS = ["Python", "Machine Learning", "Data Structures", "React", "SQL", "DevOps", "System Design"];
const DIFFICULTIES = ["beginner", "intermediate", "advanced"];

export default function QuizPage() {
  const [stage, setStage] = useState("setup"); // setup | quiz | results
  const [domain, setDomain] = useState("Python");
  const [difficulty, setDifficulty] = useState("intermediate");
  const [questionCount, setQuestionCount] = useState(10);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [quizData, setQuizData] = useState(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);

  const startQuiz = async () => {
    setIsLoading(true);
    setError("");
    try {
      const { data } = await quizService.generateQuiz(domain, difficulty, questionCount);
      setQuizData(data);
      setStage("quiz");
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to generate quiz.");
    } finally {
      setIsLoading(false);
    }
  };

  const selectAnswer = (qId, option) => setAnswers({ ...answers, [qId]: option });

  const submitQuiz = async () => {
    setIsLoading(true);
    try {
      const { data } = await quizService.submitQuiz(quizData.quiz_id, answers);
      setResults(data);
      setStage("results");
    } catch (err) {
      setError(err.response?.data?.detail || "Submission failed.");
    } finally {
      setIsLoading(false);
    }
  };

  if (stage === "setup") {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-lg mx-auto bg-white rounded-xl shadow p-8">
          <h1 className="text-2xl font-bold text-indigo-700 mb-6">Configure Quiz</h1>
          {error && <div className="bg-red-50 text-red-600 rounded-lg p-3 text-sm mb-4">{error}</div>}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Domain</label>
              <select value={domain} onChange={(e) => setDomain(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2">
                {DOMAINS.map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Difficulty</label>
              <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2">
                {DIFFICULTIES.map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Number of Questions (5–20)</label>
              <input type="number" min={5} max={20} value={questionCount} onChange={(e) => setQuestionCount(Number(e.target.value))} className="w-full border border-gray-300 rounded-lg px-4 py-2" />
            </div>
            <button onClick={startQuiz} disabled={isLoading} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg py-2.5 disabled:opacity-50 transition">
              {isLoading ? "Generating..." : "Start Quiz"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (stage === "quiz") {
    const question = quizData.questions[currentIdx];
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow p-8">
          <div className="flex justify-between text-sm text-gray-400 mb-4">
            <span>{domain} — {difficulty}</span>
            <span>{currentIdx + 1} / {quizData.questions.length}</span>
          </div>
          <h2 className="text-lg font-semibold text-gray-800 mb-6">{question.question}</h2>
          <div className="space-y-3">
            {Object.entries(question.options).map(([key, value]) => (
              <button key={key} onClick={() => selectAnswer(String(question.id), key)}
                className={`w-full text-left border rounded-lg px-4 py-3 transition text-sm ${answers[String(question.id)] === key ? "border-indigo-500 bg-indigo-50 text-indigo-700" : "border-gray-200 hover:border-indigo-300"}`}>
                <span className="font-bold mr-2">{key}.</span>{value}
              </button>
            ))}
          </div>
          <div className="flex justify-between mt-6">
            <button onClick={() => setCurrentIdx(Math.max(0, currentIdx - 1))} disabled={currentIdx === 0} className="text-gray-500 hover:text-gray-700 disabled:opacity-30">Previous</button>
            {currentIdx < quizData.questions.length - 1 ? (
              <button onClick={() => setCurrentIdx(currentIdx + 1)} className="bg-indigo-600 text-white rounded-lg px-5 py-2 hover:bg-indigo-700">Next</button>
            ) : (
              <button onClick={submitQuiz} disabled={isLoading} className="bg-green-600 text-white rounded-lg px-5 py-2 hover:bg-green-700 disabled:opacity-50">{isLoading ? "Submitting..." : "Submit Quiz"}</button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow p-8">
        <h1 className="text-2xl font-bold text-indigo-700 mb-2">Results</h1>
        <p className="text-4xl font-bold text-gray-800 mb-6">{results.score}/{results.total} <span className="text-lg text-gray-400">({results.percentage}%)</span></p>
        <div className="space-y-4">
          {results.results?.map((r) => (
            <div key={r.question_id} className={`rounded-lg p-4 border ${r.is_correct ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}`}>
              <p className="text-sm font-medium">{r.is_correct ? "Correct" : `Your answer: ${r.user_answer} — Correct: ${r.correct_answer}`}</p>
              <p className="text-xs text-gray-500 mt-1">{r.explanation}</p>
            </div>
          ))}
        </div>
        <button onClick={() => { setStage("setup"); setAnswers({}); setCurrentIdx(0); }} className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg py-2.5 transition">
          Take Another Quiz
        </button>
      </div>
    </div>
  );
}
