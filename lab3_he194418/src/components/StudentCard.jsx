import React from "react";
import { Link } from "react-router-dom";
import avatarImg from "../assets/e54ef6f8d07375a9744979c4e671e092.jpg";

function StudentCard({ student, isFavourite, onToggleFavourite }) {
  return (
    <div className="student-card">
      <div className="student-card-top">
        <img src={avatarImg} alt={student.name} className="student-avatar" />
        <div className="student-basic">
          <div className="student-id">{student.id}</div>
          <h3 className="student-name">{student.name}</h3>
          <div className="student-major-row">
            <span className="student-major">
              Major: <span className="major-badge">{student.major}</span>
            </span>
            <span>
              GPA: <strong>{student.gpa}</strong>
            </span>
          </div>
        </div>
      </div>

      <div className="student-actions">
        <Link to={`/students/${student.id}`} className="btn btn-primary">
          Detail
        </Link>
        <button
          type="button"
          className={isFavourite ? "btn btn-fav active" : "btn btn-fav"}
          onClick={() => onToggleFavourite(student.id)}
        >
          {isFavourite ? "❤️ Favourite" : "🤍 Favourite"}
        </button>
      </div>
    </div>
  );
}



export default StudentCard;
