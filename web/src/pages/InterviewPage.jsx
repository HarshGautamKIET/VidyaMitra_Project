import { useState } from "react";
import { interviewService } from "../services/services";

const LEVELS = ["entry", "mid", "senior"];

export default function InterviewPage() {
  const [stage, setStage] = useState("selection"); // selection | in_progress | completed
  const [jobRole, setJobRole] = useState(localStorage.getItem("jobRole") || "Software Engineer");
  const [experienceLevel, setExperienceLevel] = useState("entry");
  const [totalRounds, setTotalRounds] = useState(5);
  const [session, setSession] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [currentRound, setCurrentRound] = useState(1);
  const [feedback, setFeedback] = useState(null);
  const [finalResult, setFinalResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [error, setError] = useState("");

  const startInterview = async () => {
    setIsLoading(true);
    setError("");
    try {
      const { data } = await interviewService.startInterview(jobRole, experienceLevel, totalRounds);
      setSession(data);
      setCurrentQuestion(data.question);
      setStage("in_progress");
    } catch (err) {
      setError("Failed to start interview.");
    } finally {
      setIsLoading(false);
    }
  };

  const submitAnswer = async () => {
    if (!answer.trim()) return;
    setIsLoading(true);
    try {
      const { data } = await interviewService.submitAnswer(session.session_id, currentRound, answer);
      setFeedback(data.feedback);
      setAnswer("");
      if (data.next_question) {
        setCurrentQuestion(data.next_question);
        setCurrentRound(currentRound + 1);
        setFeedback(null);
      } else {
        const { data: result } = await interviewService.completeInterview(session.session_id);
        setFinalResult(result);
        setStage("completed");
      }
    } catch (err) {
      setError("Failed to submit answer.");
    } finally {
      setIsLoading(false);
    }
  };

  const startVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) { setError("Voice input not supported in this browser."); return; }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    setIsRecording(true);
    recognition.onresult = (e) => setAnswer(e.results[0][0].transcript);
    recognition.onend = () => setIsRecording(false);
    recognition.start();
  };

  if (stage === "selection") {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-lg mx-auto bg-white rounded-xl shadow p-8">
          <h1 className="text-2xl font-bold text-indigo-700 mb-6">Mock Interview</h1>
          {error && <div className="bg-red-50 text-red-600 rounded-lg p-3 text-sm mb-4">{error}</div>}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Job Role</label>
              <input value={jobRole} onChange={(e) => setJobRole(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Experience Level</label>
              <select value={experienceLevel} onChange={(e) => setExperienceLevel(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2">
                {LEVELS.map((l) => <option key={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Number of Rounds (1–10)</label>
              <input type="number" min={1} max={10} value={totalRounds} onChange={(e) => setTotalRounds(Number(e.target.value))} className="w-full border border-gray-300 rounded-lg px-4 py-2" />
            </div>
            <button onClick={startInterview} disabled={isLoading} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg py-2.5 disabled:opacity-50 transition">
              {isLoading ? "Starting..." : "Start Interview"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (stage === "in_progress") {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow p-8">
          <div className="flex justify-between text-sm text-gray-400 mb-4">
            <span>{jobRole}</span>
            <span>Round {currentRound} / {session.total_rounds}</span>
          </div>
          <h2 className="text-lg font-semibold text-gray-800 mb-6">{currentQuestion}</h2>

          {feedback && (
            <div className="bg-blue-50 rounded-lg p-4 mb-4 text-sm">
              <p className="font-medium text-blue-700">Feedback (Round {currentRound - 1})</p>
              <p className="text-gray-600 mt-1">{feedback.overall}</p>
            </div>
          )}

          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            rows={5}
            placeholder="Type your answer here..."
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-sm"
          />

          <div className="flex gap-3 mt-4">
            <button onClick={startVoiceInput} disabled={isRecording} className="border border-indigo-300 text-indigo-600 rounded-lg px-4 py-2 text-sm hover:bg-indigo-50 disabled:opacity-50">
              {isRecording ? "Recording..." : "Use Voice"}
            </button>
            <button onClick={submitAnswer} disabled={isLoading || !answer.trim()} className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg py-2 disabled:opacity-50 transition">
              {isLoading ? "Evaluating..." : "Submit Answer"}
            </button>
          </div>
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow p-8">
        <h1 className="text-2xl font-bold text-indigo-700 mb-2">Interview Complete</h1>
        <p className="text-5xl font-bold text-gray-800 mb-6">{finalResult?.overall_score}<span className="text-lg text-gray-400"> / 100</span></p>
        <button onClick={() => { setStage("selection"); setFinalResult(null); setCurrentRound(1); }} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg py-2.5 transition">
          Start Another Interview
        </button>
      </div>
    </div>
  );
}
