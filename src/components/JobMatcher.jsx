import { useState } from "react";
import api from "../services/api";

function JobMatcher() {
  const [resume, setResume] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState("");

  const matchJob = async () => {
    try {
      const response = await api.post("/jobs/match", {
        resume,
        job_description: jobDescription,
      });

      setResult(response.data.result);
    } catch (err) {
      console.error(err);
      alert("Failed to match job.");
    }
  };

  return (
    <>
      <h1>🎯 Job Matcher</h1>

      <textarea
        rows={8}
        placeholder="Paste your resume..."
        value={resume}
        onChange={(e) => setResume(e.target.value)}
      />

      <br /><br />

      <textarea
        rows={8}
        placeholder="Paste the job description..."
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
      />

      <br /><br />

      <button onClick={matchJob}>
        Match Job
      </button>

      <pre>{result}</pre>
    </>
  );
}

export default JobMatcher;