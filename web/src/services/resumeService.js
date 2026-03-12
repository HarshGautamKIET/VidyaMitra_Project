import api from "./api";

export const resumeService = {
  uploadResume: (file) => {
    const formData = new FormData();
    formData.append("file", file);
    return api.post("/resume/parse", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
  getLatest: () => api.get("/resume/latest"),
};
