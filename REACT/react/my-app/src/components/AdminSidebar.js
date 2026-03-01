export default function AdminSidebar({ setFilter }) {
  return (
    <div className="sidebar">
      <button onClick={() => setFilter("All")}>All</button>
      <button onClick={() => setFilter("High")}>High</button>
      <button onClick={() => setFilter("Medium")}>Medium</button>
      <button onClick={() => setFilter("Low")}>Low</button>
    </div>
  );
}
