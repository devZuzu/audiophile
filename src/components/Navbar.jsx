import { Link } from "react-router-dom";
import "../styles/Navbar.css";
import { FiShoppingCart } from "react-icons/fi";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="logo">
          <h3>audiophile</h3>
        </Link>

        <nav className="nav-desktop">
          <Link to="/" className="nav-link">HOME</Link>
          <Link to="/headphones" className="nav-link">HEADPHONES</Link>
          <Link to="/speakers" className="nav-link">SPEAKERS</Link>
          <Link to="/earphones" className="nav-link">EARPHONES</Link>
        </nav>

        <Link to="/cart" className="cart-icon">
          <FiShoppingCart />
        </Link>
      </div>
      <hr className="divider" />
    </header>
  );
}