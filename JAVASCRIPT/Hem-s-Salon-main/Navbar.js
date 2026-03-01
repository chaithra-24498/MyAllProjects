import { Link, Outlet, NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <>
      <header className="navbar-box">
        <nav className="navbar">
          <div className="logo">
            <img
              src="https://static.vecteezy.com/system/resources/thumbnails/021/966/428/small/beauty-logo-for-woman-logo-can-be-used-for-beauty-salon-cosmetic-spa-premium-vector.jpg"
              alt="Hem's Beauty Salon Logo"
            />
            <h1>Hem's Beauty Salon</h1>
          </div>

          <ul className="nav-links">
            <li>
              <NavLink to="/home">Home</NavLink>
            </li>
            <li>
              <NavLink to="/about">About</NavLink>
            </li>
            <li>
              <NavLink to="/contact">Contact</NavLink>
            </li>
            <li>
              <NavLink to="/links">Links</NavLink>
            </li>
            <li>
              <NavLink to="/offers">Offers</NavLink>
              </li>
            <li>
              <NavLink to="/feedback">Userfeed</NavLink>
            </li>

          </ul>
        </nav>
      </header>

      <main className="page-content">
        <Outlet />
      </main>
    </>
  );
}

export default Navbar;
