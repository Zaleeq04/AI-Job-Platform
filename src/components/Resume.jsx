import { useState } from "react";
import api from "../services/api";

function Resume() {
  const [resume, setResume] = useState("");
  const [result, setResult] = useState("");

  const analyseResume = async () => {
    try {
      const response = await api.post("/resume/analyse", {
        resume: resume,
      });

      setResult(response.data.analysis);
    } catch (error) {
      console.error(error);
      alert("Could not analyse resume.");
    }
  };

  return (
    <>
      <h1>📄 Resume Analyzer</h1>

      <textarea
        rows="12"
        placeholder="Paste your resume..."
        value={resume}
        onChange={(e) => setResume(e.target.value)}
      />

      <br />

      <button onClick={analyseResume}>
        Analyse Resume
      </button>

      <pre>{result}</pre>
    </>
  );
}

export default Resume;