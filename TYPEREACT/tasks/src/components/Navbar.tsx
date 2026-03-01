import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="brand">
        <img
          src="https://img.freepik.com/free-vector/creative-supermarket-logo-template_23-2148466519.jpg?semt=ais_hybrid&w=740&q=80"
          width={70}
          height={70}
          alt="Eco Basket Logo"
        />
        <h2 className="logo">ECO BASKET</h2>
      </div>

      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact Us</Link>
      </div>
    </nav>
  );
};

export default Navbar;
