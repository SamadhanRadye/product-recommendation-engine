import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() { 
  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo/Brand Name */}
        <Link to="/" className="navbar-logo">
          Prisimo<span className="logo-dot">.</span>
        </Link>

        {/* Center Search Bar Placeholder */}
        <div className="navbar-search">
          <input 
            type="text" 
            placeholder="Search products, brands, or categories..." 
            className="search-input"
          />
          <button className="search-btn">Search</button>
        </div>

        {/* Right Navigation Links */}
        <div className="navbar-links">
          <Link to="/" className="nav-item">Home</Link>
          <Link to="/cart" className="nav-item cart-icon">
            Cart <span className="cart-count">0</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;