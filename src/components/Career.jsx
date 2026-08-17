import { useState } from "react";
import api from "../services/api";

function Career() {

  const [goal, setGoal] = useState("");
  const [advice, setAdvice] = useState("");

  const getAdvice = async () => {

    const response = await api.post("/career/advice", {
      goal,
    });

    setAdvice(response.data.advice);

  };

  return (
    <>
      <h1>🚀 Career Advisor</h1>

      <textarea
        rows={6}
        placeholder="Describe your career goal..."
        value={goal}
        onChange={(e)=>setGoal(e.target.value)}
      />

      <br /><br />

      <button onClick={getAdvice}>
        Get Advice
      </button>

      <pre>{advice}</pre>

    </>
  );

}

export default Career;