import React from "react";
import { useNavigate } from "react-router-dom";
import students from "../data/student";

function Home() {
  const navigate = useNavigate();

  const totalStudents = students.length;
  const seCount = students.filter((s) => s.major === "SE").length;
  const baCount = students.filter((s) => s.major === "BA").length;
  const mcCount = students.filter((s) => s.major === "MC").length;

  return (
    <div className="page home-page">
      <div className="home-header">
        <h1>Student Management System</h1>
        <p>Manage and explore student information easily</p>
      </div>

      <div className="stats-grid">
        <div className="stat-box">
          <div className="stat-icon">👥</div>
          <div className="stat-number">{totalStudents}</div>
          <div className="stat-label">Total Student</div>
        </div>

        <div className="stat-box">
          <div className="stat-icon">💻</div>
          <div className="stat-number">{seCount}</div>
          <div className="stat-label">SE</div>
        </div>

        <div className="stat-box">
          <div className="stat-icon">📊</div>
          <div className="stat-number">{baCount}</div>
          <div className="stat-label">BA</div>
        </div>

        <div className="stat-box">
          <div className="stat-icon">📢</div>
          <div className="stat-number">{mcCount}</div>
          <div className="stat-label">MC</div>
        </div>
      </div>

      <div className="home-action">
        <button
          type="button"
          className="btn btn-primary btn-lg"
          onClick={() => navigate("/students")}
        >
          📋 View Student List
        </button>
      </div>
    </div>
  );
}

export default Home;
