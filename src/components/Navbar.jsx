import React from "react";
import logo from "../assets/logo.png";
import "./Navbar.css";

function Navbar({ setPage }) {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <div className="logo">
          <img src={logo} alt="Makhana Logo" />
        </div>
      </div>

      <div className="nav-center">
        <ul className="nav-links">
          <li><a href="#shop" onClick={(e) => { e.preventDefault(); if(setPage) setPage('products'); }}>Shop</a></li>
          <li><a href="#about" onClick={(e) => { e.preventDefault(); if(setPage) setPage('about'); }}>About Us</a></li>
          <li><a href="#contact" onClick={(e) => { e.preventDefault(); if(setPage) setPage('contact'); }}>Contact</a></li>
        </ul>
      </div>

      <div className="nav-right">
        <button className="icon-btn wishlist" aria-label="Wishlist" onClick={() => alert("Wishlist coming soon — stay tuned!")}>🤍</button>
        <button className="profile-btn" aria-label="Log In" onClick={() => alert("Login is on the way — hold tight!") }>
          <span className="profile-icon">👤</span>
          <span>Log In</span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;