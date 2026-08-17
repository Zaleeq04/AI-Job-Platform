import "./App.css";
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Resume from "./components/Resume";
import CoverLetter from "./components/CoverLetter";
import JobMatcher from "./components/JobMatcher";
import Interview from "./components/Interview";
import Career from "./components/Career";
import Chat from "./components/Chat";

function App() {
  const [page, setPage] = useState("resume");

  return (
    <div className="layout">
      <Sidebar setPage={setPage} />

      <div className="content">
        {page === "resume" && <Resume />}

        {page === "cover" && <CoverLetter />}

        {page === "jobs" && <JobMatcher />}

        {page === "interview" && <Interview />}

        {page === "career" && <Career />}

        {page === "chat" && <Chat />}
      </div>
    </div>
  );
}

export default App;