import { useEffect, useState } from "react";
import API from "../services/api";
import Toast from "./Toast";

function ScoreForm({ onScoreAdded, refresh }) {
  const [athletes, setAthletes] = useState([]);
  const [tests, setTests] = useState([]);
  const [form, setForm] = useState({
    athleteId: "",
    testId: "",
    value: ""
  });
  const [toast, setToast] = useState({ message: "", variant: "info" });

  const clearToast = () => setToast({ message: "", variant: "info" });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [athletesRes, testsRes] = await Promise.all([
          API.get("/athletes"),
          API.get("/tests")
        ]);
        setAthletes(athletesRes.data);
        setTests(testsRes.data);
      } catch (error) {
        console.error("Error loading athletes/tests", error);
      }
    };

    fetchData();
  }, [refresh]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/scores", form);
      setToast({ message: "Score added successfully", variant: "success" });
      setForm({ athleteId: "", testId: "", value: "" });
      if (onScoreAdded) {
        onScoreAdded();
      }
    } catch (error) {
      setToast({
        message: error.response?.data?.message || "Failed to add score",
        variant: "error"
      });
    }
  };

  return (
    <>
      <Toast message={toast.message} variant={toast.variant} onClose={clearToast} />
      <form onSubmit={handleSubmit}>
      <h3>Add Score</h3>

      <select name="athleteId" value={form.athleteId} onChange={handleChange}>
        <option value="">Select Athlete</option>
        {athletes.map((a) => (
          <option key={a._id} value={a._id}>
            {a.name}
          </option>
        ))}
      </select>

      <select name="testId" value={form.testId} onChange={handleChange}>
        <option value="">Select Test</option>
        {tests.map((t) => (
          <option key={t._id} value={t._id}>
            {t.testName} ({t.unit})
          </option>
        ))}
      </select>

      <input
        name="value"
        type="number"
        placeholder="Score"
        value={form.value}
        onChange={handleChange}
      />

        <button type="submit">Add Score</button>
      </form>
    </>
  );
}

export default ScoreForm;
