
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import "../styles/Navbar.css";

function Navbar() {
  const {
    theme,
    direction,
    toggleTheme,
    toggleDirection
  } = useTheme();

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="nav-container">

        <Link to="/" className="nav-logo" onClick={closeMenu}>
          <span className="logo-icon">✈</span>
          Wander<span>World</span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/destinations" onClick={closeMenu}>Destinations</NavLink>
          <NavLink to="/packages" onClick={closeMenu}>Packages</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
        </nav>

        <div className="nav-actions">
          <button
            className="nav-control"
            onClick={toggleTheme}
            title="Switch theme"
            aria-label="Switch theme"
          >
            {theme === "light" ? "☾" : "☀"}
          </button>

          <button
            className="nav-control direction-control"
            onClick={toggleDirection}
            title="Switch text direction"
            aria-label="Switch text direction"
          >
            {direction === "ltr" ? "LTR ⇄" : "RTL ⇄"}
          </button>

          <Link
            to="/contact"
            className="nav-enquiry"
            onClick={closeMenu}
          >
            Plan Your Trip
          </Link>
        </div>

      </div>
    </header>
  );
}

export default Navbar;
