import { useState } from "react";
import Navbar from "../components/Navbar";

export default function SubmitTicket() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [priority, setPriority] = useState("Low");
  const [department, setDepartment] = useState("");

  const submitTicket = e => {
    e.preventDefault();
    const tickets = JSON.parse(localStorage.getItem("tickets")) || [];
    tickets.push({ id: Date.now(), title, description: desc, priority, department, status: "Open" });
    localStorage.setItem("tickets", JSON.stringify(tickets));
    setTitle(""); setDesc(""); setDepartment(""); setPriority("Low");
    alert("Ticket submitted successfully!");
  };

  return (
    <>
      <Navbar />
      <form className="form" onSubmit={submitTicket}>
        <h2>Submit Ticket</h2>
        <input placeholder="Title" required value={title} onChange={e => setTitle(e.target.value)} />
        <textarea placeholder="Description" required value={desc} onChange={e => setDesc(e.target.value)} />
        <select value={priority} onChange={e => setPriority(e.target.value)}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <input placeholder="Department" required value={department} onChange={e => setDepartment(e.target.value)} />
        <button type="submit">Submit</button>
      </form>
    </>
  );
}
