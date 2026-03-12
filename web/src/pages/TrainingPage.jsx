import { useState, useEffect } from "react";
import { planService } from "../services/services";

export default function TrainingPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [plan, setPlan] = useState(null);

  useEffect(() => {
    const jobRole = localStorage.getItem("jobRole");
    const skillGaps = JSON.parse(localStorage.getItem("skillGaps") || "[]");
    const evaluationId = localStorage.getItem("evaluationId");

    planService
      .generatePlan(jobRole, skillGaps, evaluationId, 8)
      .then(({ data }) => setPlan(data))
      .catch((err) => setError(err.response?.data?.detail || "Failed to generate plan."))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold text-indigo-700 mb-2">Your Training Plan</h1>

        {isLoading && <p className="text-indigo-500">Building your personalised plan...</p>}
        {error && <div className="bg-red-50 text-red-600 rounded-lg p-3 text-sm">{error}</div>}

        {plan && (
          <div className="space-y-4 mt-4">
            {plan.weeks?.map((week) => (
              <details key={week.week} className="bg-white rounded-xl shadow p-5 group">
                <summary className="cursor-pointer font-semibold text-gray-800 list-none flex justify-between">
                  <span>Week {week.week} — {week.topic}</span>
                  <span className="text-gray-400 text-sm">{week.estimated_hours}h</span>
                </summary>
                <p className="text-gray-500 text-sm mt-3">{week.description}</p>

                {week.youtube_resources?.length > 0 && (
                  <div className="mt-3">
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Video Resources</p>
                    <div className="space-y-2">
                      {week.youtube_resources.map((v) => (
                        <a
                          key={v.video_id}
                          href={v.url}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-3 hover:bg-gray-50 rounded-lg p-2 transition"
                        >
                          {v.thumbnail && (
                            <img src={v.thumbnail} alt={v.title} className="w-20 h-14 object-cover rounded" />
                          )}
                          <div>
                            <p className="text-sm font-medium text-indigo-600 hover:underline">{v.title}</p>
                            <p className="text-xs text-gray-400">{v.channel}</p>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </details>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
