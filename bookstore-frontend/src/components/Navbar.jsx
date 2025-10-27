import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar({ username }) {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h1 className="navbar-logo">📚 Bookstore</h1>
      </div>

      <ul className="navbar-links">
        <li><Link to="/">Books</Link></li>
        <li><Link to="/create">Add Book</Link></li>
      </ul>

      <div className="navbar-right">
        {username && <span className="navbar-username">Hi, {username}</span>}
        <button className="logout-btn">Logout</button>
      </div>
    </nav>
  );
}
