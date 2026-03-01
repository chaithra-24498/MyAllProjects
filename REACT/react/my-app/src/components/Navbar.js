import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <h2>IT HelpDesk</h2>
      <div>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/submit-ticket">Submit Ticket</Link>
        <Link to="/my-tickets">My Tickets</Link>
        <button onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}
