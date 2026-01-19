import { useEffect, useState } from "react";
import API from "../services/api";

function Leaderboard({ refresh }) {
  const [data, setData] = useState([]);

  const fetchLeaderboard = async () => {
    try {
      const res = await API.get("/leaderboard");
      setData(res.data);
    } catch (error) {
      console.error("Error fetching leaderboard:", error);
    }
  };

  useEffect(() => {
    fetchLeaderboard();
  }, [refresh]);

  const getBadgeColors = (badge) => {
    if (badge === "Level 1 Athlete")
      return { bg: "rgba(250, 204, 21, 0.2)", border: "#facc15", text: "#eab308" };
    if (badge === "Level 2 Athlete")
      return { bg: "rgba(148, 163, 184, 0.25)", border: "#9ca3af", text: "#e5e7eb" };
    return { bg: "rgba(248, 113, 113, 0.18)", border: "#f97373", text: "#fecaca" };
  };

  return (
    <div>
      <h3>Leaderboard</h3>
      {data.length === 0 ? (
        <p style={{ fontSize: "0.85rem", color: "#9ca3af", marginTop: "0.75rem" }}>
          No athletes yet. Add athletes and scores to see the leaderboard.
        </p>
      ) : (
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Name</th>
              <th>Total Score</th>
              <th>Badge</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => {
              const colors = getBadgeColors(item.badge);
              return (
                <tr key={item.athleteId}>
                  <td>
                    <strong>#{item.rank}</strong>
                  </td>
                  <td>{item.name}</td>
                  <td>{item.totalScore.toFixed(2)}</td>
                  <td>
                    <span
                      className="badge-pill"
                      style={{
                        backgroundColor: colors.bg,
                        border: `1px solid ${colors.border}`,
                        color: colors.text,
                      }}
                    >
                      {item.badge}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Leaderboard;
