import Navbar from "../components/Navbar";

export default function MyTickets() {
  const tickets = JSON.parse(localStorage.getItem("tickets")) || [];
  return (
    <>
      <Navbar />
      <div className="ticket-grid">
        {tickets.length === 0 && <h3>No tickets submitted yet</h3>}
        {tickets.map(t => (
          <div key={t.id} className="ticket-card small">
            <h4>{t.title}</h4>
            <span className={`status ${t.status.toLowerCase().replace(" ", "-")}`}>{t.status}</span>
          </div>
        ))}
      </div>
    </>
  );
}
