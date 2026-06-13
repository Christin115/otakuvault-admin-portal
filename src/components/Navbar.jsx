import { NavLink } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h1>OtakuVault</h1>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>

        <NavLink to="/products">
          Products
        </NavLink>

        <NavLink to="/add-product">
          Add Product
        </NavLink>

        <NavLink to="/about">
          About
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;