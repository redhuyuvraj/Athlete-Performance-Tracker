import { useState } from "react";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { login } = useAuth();
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [form, setForm] = useState({ email: "", password: "", role: "Coach" });
  const [error, setError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsSuccess(false);
    setLoading(true);
    try {
      if (mode === "login") {
        const res = await API.post("/auth/login", {
          email: form.email,
          password: form.password
        });
        login(res.data);
      } else {
        // signup
        await API.post("/auth/register", {
          email: form.email,
          password: form.password,
          role: form.role
        });
        setMode("login");
        // Clear form so login fields are empty (no auto-fill from signup data)
        setForm({ email: "", password: "", role: "Coach" });
        setError("Account created. Please login.");
        setIsSuccess(true);
      }
    } catch (err) {
      setError(err.response?.data?.message || (mode === "login" ? "Login failed" : "Signup failed"));
      setIsSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card">
      <h2 style={{ fontSize: "1.3rem", fontWeight: 600, marginBottom: "1rem" }}>
        {mode === "login" ? "Login" : "Create Account"}
      </h2>

      <div
        style={{
          display: "inline-flex",
          padding: 3,
          borderRadius: 999,
          background: "#020617",
          border: "1px solid #1f2937",
          marginBottom: "1rem"
        }}
      >
        <button
          type="button"
          onClick={() => setMode("login")}
          style={{
            flex: 1,
            minWidth: 90,
            padding: "0.35rem 1rem",
            borderRadius: 999,
            border: "none",
            fontSize: "0.8rem",
            cursor: "pointer",
            background: mode === "login" ? "#4f46e5" : "transparent",
            color: mode === "login" ? "#f9fafb" : "#9ca3af"
          }}
        >
          Login
        </button>
        <button
          type="button"
          onClick={() => setMode("signup")}
          style={{
            flex: 1,
            minWidth: 90,
            padding: "0.35rem 1rem",
            borderRadius: 999,
            border: "none",
            fontSize: "0.8rem",
            cursor: "pointer",
            background: mode === "signup" ? "#4f46e5" : "transparent",
            color: mode === "signup" ? "#f9fafb" : "#9ca3af"
          }}
        >
          Sign up
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="coach@example.com"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="********"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>

        <div
          className={`form-field auth-role-field ${mode === "signup" ? "" : "is-hidden"}`}
          aria-hidden={mode !== "signup"}
        >
          <label htmlFor="role">Role</label>
          <select
            id="role"
            name="role"
            value={form.role}
            onChange={handleChange}
            required={mode === "signup"}
          >
            <option value="Coach">Coach</option>
            <option value="Viewer">Viewer</option>
          </select>
        </div>

        <button
          type="submit"
          className="primary-btn"
          disabled={loading}
          style={{
            width: "100%",
            marginTop: mode === "login" ? "0.2rem" : "0.4rem"
          }}
        >
          {loading ? "Please wait..." : mode === "login" ? "Login" : "Sign up"}
        </button>

        <p className={`auth-error ${isSuccess ? "is-success" : ""}`} aria-live="polite">
          {error || ""}
        </p>
      </form>
    </div>
  );
}

export default Login;
