import { useState } from "react";

export default function TicketForm({ onSubmit }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Low",
    department: ""
  });

  const handleSubmit = e => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input placeholder="Issue Title" required onChange={e => setForm({ ...form, title: e.target.value })} />
      <textarea placeholder="Description" required onChange={e => setForm({ ...form, description: e.target.value })} />
      <select onChange={e => setForm({ ...form, priority: e.target.value })}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <input placeholder="Department" required onChange={e => setForm({ ...form, department: e.target.value })} />
      <button type="submit">Submit Ticket</button>
    </form>
  );
}
