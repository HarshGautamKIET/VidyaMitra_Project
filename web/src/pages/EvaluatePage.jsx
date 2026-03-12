import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { evaluateService } from "../services/services";

export default function EvaluatePage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  useEffect(() => {
    const resumeData = JSON.parse(localStorage.getItem("resumeData") || "null");
    const jobRole = localStorage.getItem("jobRole");
    if (!resumeData || !jobRole) return;

    setIsLoading(true);
    evaluateService
      .evaluateSkills(jobRole, resumeData.skills || [], resumeData.id)
      .then(({ data }) => {
        setResult(data);
        localStorage.setItem("skillGaps", JSON.stringify(data.skill_gaps || []));
        localStorage.setItem("evaluationId", data.id);
      })
      .catch((err) => setError(err.response?.data?.detail || "Evaluation failed."))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-indigo-700 mb-2">Skill Gap Analysis</h1>
        <p className="text-gray-500 mb-6">Target: {localStorage.getItem("jobRole")}</p>

        {isLoading && <p className="text-indigo-500">Analysing your profile...</p>}
        {error && <div className="bg-red-50 text-red-600 rounded-lg p-3 text-sm">{error}</div>}

        {result && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow p-6 flex items-center gap-6">
              <div className="text-5xl font-bold text-indigo-600">{result.skill_match_percentage}%</div>
              <div>
                <p className="font-semibold text-gray-800">{result.eligibility_level}</p>
                <p className="text-gray-500 text-sm mt-1">{result.recommendation}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="font-semibold text-gray-700 mb-3">Skills You Have</h2>
              <div className="flex flex-wrap gap-2">
                {result.matched_skills?.map((s, i) => (
                  <span key={i} className="bg-green-50 text-green-700 text-sm px-2 py-1 rounded">{s}</span>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="font-semibold text-gray-700 mb-3">Skills to Develop</h2>
              <div className="flex flex-wrap gap-2">
                {result.skill_gaps?.map((s, i) => (
                  <span key={i} className="bg-orange-50 text-orange-700 text-sm px-2 py-1 rounded">{s}</span>
                ))}
              </div>
            </div>

            <button
              onClick={() => navigate("/training")}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg py-2.5 transition"
            >
              Generate Training Plan
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
