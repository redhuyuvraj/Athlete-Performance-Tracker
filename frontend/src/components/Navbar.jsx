import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { role, user, logout } = useAuth();

  return (
    <nav
      style={{
        width: "100%",
        borderBottom: "1px solid #1f2937",
        background:
          "radial-gradient(circle at top left, rgba(79,70,229,0.35), transparent 55%), #020617",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "0.9rem 1rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "0.75rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: "999px",
              background:
                "conic-gradient(from 160deg, #22c55e, #0ea5e9, #4f46e5, #22c55e)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 10px 25px rgba(37,99,235,0.5)",
            }}
          >
            <span style={{ fontSize: 16, fontWeight: 700, color: "#020617" }}>
              A
            </span>
          </div>
          <div>
            <div style={{ fontSize: "0.95rem", fontWeight: 600 }}>
              Athlete Performance Tracker
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <div className="user-chip">
            <span>{user?.email}</span>
            <span className="user-chip-role">{role}</span>
          </div>
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

