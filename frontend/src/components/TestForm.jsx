import { useState } from "react";
import API from "../services/api";

function TestForm() {
  const [form, setForm] = useState({
    testName: "",
    unit: "",
    type: "generic"
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      await API.post("/tests", form);
      setMessage("Test created successfully!");
      setForm({ testName: "", unit: "", type: "generic" });
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to create test");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "1.5rem" }}>
      <h3>Create Test</h3>

      <input
        name="testName"
        placeholder="Test Name (e.g., 30m Sprint)"
        value={form.testName}
        onChange={handleChange}
        required
        style={{ marginBottom: "0.5rem", padding: "0.5rem", width: "100%", maxWidth: "300px" }}
      />

      <input
        name="unit"
        placeholder="Unit (e.g., seconds, cm)"
        value={form.unit}
        onChange={handleChange}
        required
        style={{ marginBottom: "0.5rem", padding: "0.5rem", width: "100%", maxWidth: "300px" }}
      />

      <select
        name="type"
        value={form.type}
        onChange={handleChange}
        required
        style={{ marginBottom: "0.5rem", padding: "0.5rem", width: "100%", maxWidth: "300px" }}
      >
        <option value="time">Time (lower is better)</option>
        <option value="distance">Distance (higher is better)</option>
        <option value="generic">Generic (use raw value)</option>
      </select>

      <button type="submit" style={{ padding: "0.5rem 1rem" }}>
        Create Test
      </button>

      {message && (
        <p style={{ color: message.includes("success") ? "green" : "red", marginTop: "0.5rem" }}>
          {message}
        </p>
      )}
    </form>
  );
}

export default TestForm;
