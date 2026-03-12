import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { newsService } from "../services/services";

const MODULES = [
  { label: "Upload Resume", path: "/resume", color: "bg-blue-50 text-blue-700", desc: "Parse and score your resume with AI" },
  { label: "Select Job Role", path: "/job-role", color: "bg-indigo-50 text-indigo-700", desc: "Choose your target position" },
  { label: "Skill Evaluation", path: "/evaluate", color: "bg-purple-50 text-purple-700", desc: "See your match % and skill gaps" },
  { label: "Training Plan", path: "/training", color: "bg-green-50 text-green-700", desc: "Personalised week-by-week upskilling" },
  { label: "Take Quiz", path: "/quiz", color: "bg-yellow-50 text-yellow-700", desc: "Test your domain knowledge" },
  { label: "Mock Interview", path: "/interview", color: "bg-orange-50 text-orange-700", desc: "AI-powered interview simulation" },
  { label: "Progress", path: "/progress", color: "bg-pink-50 text-pink-700", desc: "Track your improvement over time" },
];

export default function DashboardPage() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [news, setNews] = useState([]);

  useEffect(() => {
    newsService
      .getNews("technology career")
      .then(({ data }) => setNews(data.articles?.slice(0, 3) || []))
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-indigo-700">VidyaMitra</h1>
        <button onClick={logout} className="text-sm text-gray-500 hover:text-red-500 transition">Sign Out</button>
      </header>

      <main className="max-w-5xl mx-auto p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome back</h2>
        <p className="text-gray-500 mb-8">Where would you like to continue?</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {MODULES.map(({ label, path, color, desc }) => (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`${color} rounded-xl p-5 text-left hover:shadow-md transition`}
            >
              <p className="font-semibold text-base">{label}</p>
              <p className="text-sm opacity-70 mt-1">{desc}</p>
            </button>
          ))}
        </div>

        {news.length > 0 && (
          <div>
            <h3 className="font-semibold text-gray-700 mb-3">Latest Industry News</h3>
            <div className="space-y-3">
              {news.map((article, i) => (
                <a
                  key={i}
                  href={article.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition"
                >
                  <p className="font-medium text-gray-800 text-sm">{article.title}</p>
                  <p className="text-xs text-gray-400 mt-1">{article.source} · {new Date(article.published_at).toLocaleDateString()}</p>
                </a>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
