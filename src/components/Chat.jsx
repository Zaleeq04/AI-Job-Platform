import { useState } from "react";
import api from "../services/api";

function Chat() {

  const [message, setMessage] = useState("");
  const [answer, setAnswer] = useState("");

  const askAI = async () => {

    const response = await api.post("/ai/chat", {
      message,
    });

    setAnswer(response.data.answer);

  };

  return (
    <>
      <h1>💬 AI Chat</h1>

      <textarea
        rows={6}
        value={message}
        onChange={(e)=>setMessage(e.target.value)}
        placeholder="Ask AI anything..."
      />

      <br /><br />

      <button onClick={askAI}>
        Send
      </button>

      <pre>{answer}</pre>

    </>
  );

}

export default Chat;