import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "", department: "", empId: "" });
  const navigate = useNavigate();

  const submit = e => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(form);
    localStorage.setItem("users", JSON.stringify(users));
    navigate("/");
  };

  return (
    <form className="form" onSubmit={submit}>
      <h2>Signup</h2>
      <input required placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
      <input required placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
      <input required type="password" placeholder="Password" onChange={e => setForm({ ...form, password: e.target.value })} />
      <input required placeholder="Department" onChange={e => setForm({ ...form, department: e.target.value })} />
      <input required placeholder="Employee ID" onChange={e => setForm({ ...form, empId: e.target.value })} />
      <button>Create Account</button>
    </form>
  );
}
