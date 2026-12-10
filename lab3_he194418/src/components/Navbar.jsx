import React from "react";
import { NavLink, Link } from "react-router-dom";

function Navbar({ favouriteCount }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          🎓 Student Management System
        </Link>

        <div className="navbar-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Home
          </NavLink>
          <NavLink
            to="/students"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Student
          </NavLink>
          <NavLink
            to="/favourite"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            ❤️ Favourite ({favouriteCount})
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
