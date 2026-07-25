import '../styles/Navbar.css'
import { Link } from "react-router-dom";
import {useState} from 'react'
function Navbar({ cartCount }) {
    return(
        <nav className="navbar">
            <div className="logo">
              <h2>FASHION CORNER</h2>
            </div>
            <ul className="nav-links">
  <li><Link to="/">Home</Link></li>
  <li><Link to="/products">Products</Link></li>
  <li><Link to="/cart">Cart</Link></li>
  <li><Link to="/about">About</Link></li>
  <li><Link to="/contact">Contact</Link></li>
</ul>
        </nav>
    );
}
export default Navbar;