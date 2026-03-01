export default function TicketCard({ ticket, updateStatus }) {
  return (
    <div className="ticket-card">
      <div>
        <h3>{ticket.title}</h3>
        <p>{ticket.description}</p>
        <div className="meta">
          <span className={`priority ${ticket.priority.toLowerCase()}`}>{ticket.priority}</span>
          <span className={`status ${ticket.status.toLowerCase().replace(" ", "-")}`}>{ticket.status}</span>
        </div>
      </div>
      <select value={ticket.status} onChange={e => updateStatus(ticket.id, e.target.value)}>
        <option>Open</option>
        <option>In Progress</option>
        <option>Closed</option>
      </select>
    </div>
  );
}
