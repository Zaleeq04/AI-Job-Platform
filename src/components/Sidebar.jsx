function Sidebar({ setPage }) {
    return (
      <div className="sidebar">
        <h2>🤖 AI Job</h2>
  
        <button onClick={() => setPage("resume")}>📄 Resume</button>
  
        <button onClick={() => setPage("cover")}>✍️ Cover Letter</button>
  
        <button onClick={() => setPage("jobs")}>🎯 Job Matcher</button>
  
        <button onClick={() => setPage("interview")}>🎤 Interview</button>
  
        <button onClick={() => setPage("career")}>🚀 Career</button>
  
        <button onClick={() => setPage("chat")}>💬 AI Chat</button>
      </div>
    );
  }
  
  export default Sidebar;