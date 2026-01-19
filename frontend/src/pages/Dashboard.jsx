import { useState } from "react";
import AthleteForm from "../components/AthleteForm";
import TestForm from "../components/TestForm";
import ScoreForm from "../components/ScoreForm";
import Leaderboard from "../components/Leaderboard";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const [refresh, setRefresh] = useState(false);
  const { role } = useAuth();

  const triggerRefresh = () => setRefresh((prev) => !prev);

  return (
    <div>
      <header className="page-header page-header-center">
        <h2 className="page-title">Dashboard</h2>
      </header>

      {role === "Coach" ? (
        <div className="card-grid">
          <div className="card">
            <TestForm />
            <AthleteForm onAthleteAdded={triggerRefresh} />
            <ScoreForm refresh={refresh} onScoreAdded={triggerRefresh} />
          </div>
          <div className="card">
            <Leaderboard refresh={refresh} />
          </div>
        </div>
      ) : (
        <div style={{ marginTop: "1.5rem", display: "flex", justifyContent: "center" }}>
          <div style={{ maxWidth: 720, width: "100%" }} className="card">
            <Leaderboard refresh={refresh} />
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
