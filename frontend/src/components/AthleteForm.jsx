import { useState } from "react";
import API from "../services/api";
import Toast from "./Toast";

function AthleteForm({ onAthleteAdded }) {
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: ""
  });
  const [toast, setToast] = useState({ message: "", variant: "info" });

  const clearToast = () => setToast({ message: "", variant: "info" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/athletes", form);
      setToast({ message: "Athlete added", variant: "success" });
      setForm({ name: "", age: "", gender: "" });
      if (onAthleteAdded) {
        onAthleteAdded();
      }
    } catch (error) {
      setToast({
        message: error.response?.data?.message || "Failed to add athlete",
        variant: "error"
      });
    }
  };

  return (
    <>
      <Toast message={toast.message} variant={toast.variant} onClose={clearToast} />
      <form onSubmit={handleSubmit}>
      <h3>Add Athlete</h3>

      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />
      <input
        name="age"
        type="number"
        placeholder="Age"
        value={form.age}
        onChange={handleChange}
      />

      <select name="gender" value={form.gender} onChange={handleChange}>
        <option value="">Select Gender</option>
        <option>Male</option>
        <option>Female</option>
      </select>

        <button type="submit">Add</button>
      </form>
    </>
  );
}

export default AthleteForm;
