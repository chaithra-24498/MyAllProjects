import { useState } from "react";
import TicketCard from "../components/TicketCard";
import AdminSidebar from "../components/AdminSidebar";

export default function AdminDashboard() {
  const [tickets, setTickets] = useState(JSON.parse(localStorage.getItem("tickets")) || []);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const updateStatus = (id, status) => {
    const updated = tickets.map(t => t.id === id ? { ...t, status } : t);
    setTickets(updated);
    localStorage.setItem("tickets", JSON.stringify(updated));
  };

  const visibleTickets = tickets.filter(t =>
    (filter === "All" || t.priority === filter) &&
    (search === "" || t.id.toString().includes(search))
  );

  return (
    <div className="admin-layout">
      <AdminSidebar setFilter={setFilter} />
      <div className="admin-content">
        <input className="search" placeholder="Search by Ticket ID" onChange={e => setSearch(e.target.value)} />
        {visibleTickets.map(t => (
          <TicketCard key={t.id} ticket={t} updateStatus={updateStatus} />
        ))}
      </div>
    </div>
  );
}
