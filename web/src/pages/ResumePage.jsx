import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { resumeService } from "../services/resumeService";

const ALLOWED = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
const MAX_MB = 5;

export default function ResumePage() {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    if (!ALLOWED.includes(f.type)) {
      setError("Only PDF or DOCX files are accepted.");
      return;
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      setError(`File size must be under ${MAX_MB} MB.`);
      return;
    }
    setError("");
    setFile(f);
  };

  const handleUpload = async () => {
    if (!file) return;
    setIsLoading(true);
    setError("");
    try {
      const { data } = await resumeService.uploadResume(file);
      setResult(data);
      localStorage.setItem("resumeData", JSON.stringify(data));
    } catch (err) {
      setError(err.response?.data?.detail || "Upload failed.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold text-indigo-700 mb-2">Upload Your Resume</h1>
        <p className="text-gray-500 mb-6">PDF or DOCX — max 5 MB</p>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-3 mb-4 text-sm">{error}</div>
        )}

        <div
          className="border-2 border-dashed border-indigo-300 rounded-xl p-10 text-center cursor-pointer hover:border-indigo-500 transition"
          onClick={() => inputRef.current?.click()}
        >
          <input ref={inputRef} type="file" accept=".pdf,.docx" className="hidden" onChange={handleFileChange} />
          {file ? (
            <p className="text-indigo-600 font-medium">{file.name}</p>
          ) : (
            <p className="text-gray-400">Click to select a file</p>
          )}
        </div>

        <button
          onClick={handleUpload}
          disabled={!file || isLoading}
          className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg py-2.5 disabled:opacity-50 transition"
        >
          {isLoading ? "Analysing..." : "Upload & Analyse"}
        </button>

        {result && (
          <div className="mt-8 bg-white rounded-xl shadow p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-800">{result.candidate_name}</h2>
              <span className="text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-medium">
                Score: {result.overall_score}/100
              </span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700 mb-1">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {result.skills?.map((s, i) => (
                  <span key={i} className="bg-blue-50 text-blue-700 text-sm px-2 py-1 rounded">{s}</span>
                ))}
              </div>
            </div>
            <button
              onClick={() => navigate("/job-role")}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg py-2 transition"
            >
              Continue: Select Job Role
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
