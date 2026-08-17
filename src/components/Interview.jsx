import { useState } from "react";
import api from "../services/api";

function Interview() {

  const [role, setRole] = useState("");
  const [question, setQuestion] = useState("");

  const startInterview = async () => {

    const response = await api.post("/interview/practice", {
      role,
    });

    setQuestion(response.data.question);
  };

  return (
    <>
      <h1>🎤 Interview Practice</h1>

      <input
        placeholder="Job role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <br /><br />

      <button onClick={startInterview}>
        Start Interview
      </button>

      <pre>{question}</pre>

    </>
  );

}

export default Interview;