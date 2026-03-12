import { useState } from "react";
import { useNavigate } from "react-router-dom";

const PREDEFINED_ROLES = [
  "Software Engineer",
  "Data Analyst",
  "Machine Learning Engineer",
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "DevOps Engineer",
  "Cloud Architect",
  "Product Manager",
  "Cybersecurity Analyst",
  "Business Analyst",
  "UI/UX Designer",
];

export default function JobRolePage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState("");
  const [custom, setCustom] = useState("");

  const filtered = PREDEFINED_ROLES.filter((r) =>
    r.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = () => {
    const role = selected || custom.trim();
    if (!role) return;
    localStorage.setItem("jobRole", role);
    navigate("/evaluate");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-indigo-700 mb-2">Select Your Target Job Role</h1>
        <p className="text-gray-500 mb-6">Choose from the list or type your own</p>

        <input
          type="text"
          placeholder="Search roles..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <div className="grid grid-cols-2 gap-3 mb-6">
          {filtered.map((role) => (
            <button
              key={role}
              onClick={() => { setSelected(role); setCustom(""); }}
              className={`border rounded-lg px-4 py-3 text-sm font-medium text-left transition ${
                selected === role
                  ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                  : "border-gray-200 bg-white text-gray-700 hover:border-indigo-300"
              }`}
            >
              {role}
            </button>
          ))}
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">Or enter a custom role</label>
          <input
            type="text"
            value={custom}
            onChange={(e) => { setCustom(e.target.value); setSelected(""); }}
            placeholder="e.g., NLP Research Engineer"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={!selected && !custom.trim()}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg py-2.5 disabled:opacity-50 transition"
        >
          Continue: Evaluate Skills
        </button>
      </div>
    </div>
  );
}
