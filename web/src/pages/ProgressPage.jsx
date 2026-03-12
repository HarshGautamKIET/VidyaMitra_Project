import { useState, useEffect } from "react";
import { progressService } from "../services/services";

export default function ProgressPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [data, setData] = useState(null);

  useEffect(() => {
    progressService
      .getProgress()
      .then(({ data }) => setData(data))
      .catch((err) => setError(err.response?.data?.detail || "Failed to load progress."))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold text-indigo-700 mb-6">Progress Dashboard</h1>

        {isLoading && <p className="text-indigo-500">Loading your progress...</p>}
        {error && <div className="bg-red-50 text-red-600 rounded-lg p-3 text-sm">{error}</div>}

        {data && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { label: "Quizzes Taken", value: data.summary.quizzes_taken },
                { label: "Avg Quiz Score", value: `${data.summary.average_quiz_score}%` },
                { label: "Best Quiz Score", value: `${data.summary.best_quiz_score}%` },
                { label: "Interviews Done", value: data.summary.interviews_completed },
                { label: "Avg Interview Score", value: `${data.summary.average_interview_score}` },
              ].map(({ label, value }) => (
                <div key={label} className="bg-white rounded-xl shadow p-5 text-center">
                  <p className="text-3xl font-bold text-indigo-600">{value}</p>
                  <p className="text-sm text-gray-500 mt-1">{label}</p>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="font-semibold text-gray-700 mb-4">Recent Activity</h2>
              {data.recent_activities?.length === 0 && (
                <p className="text-gray-400 text-sm">No activity yet.</p>
              )}
              <div className="space-y-3">
                {data.recent_activities?.map((activity, i) => (
                  <div key={i} className="flex justify-between items-center text-sm border-b pb-2 last:border-0">
                    <div>
                      <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium mr-2 ${activity.type === "quiz" ? "bg-blue-100 text-blue-700" : "bg-purple-100 text-purple-700"}`}>
                        {activity.type}
                      </span>
                      <span className="text-gray-700">{activity.domain || activity.job_role}</span>
                    </div>
                    <span className="text-gray-500">{activity.score}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
