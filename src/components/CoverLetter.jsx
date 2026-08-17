import { useState } from "react";
import api from "../services/api";

function CoverLetter() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [job, setJob] = useState("");
  const [coverLetter, setCoverLetter] = useState("");

  const generateCoverLetter = async () => {
    try {
      const response = await api.post("/cover-letter/generate", {
        name,
        company,
        job,
      });

      setCoverLetter(response.data.cover_letter);
    } catch (error) {
      console.error(error);
      alert("Could not generate cover letter.");
    }
  };

  return (
    <>
      <h1>✍️ Cover Letter Generator</h1>

      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Job Title"
        value={job}
        onChange={(e) => setJob(e.target.value)}
      />

      <br />
      <br />

      <button onClick={generateCoverLetter}>
        Generate Cover Letter
      </button>

      <pre>{coverLetter}</pre>
    </>
  );
}

export default CoverLetter;