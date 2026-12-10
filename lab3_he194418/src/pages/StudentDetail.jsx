import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import students from "../data/student";
import avatarImg from "../assets/e54ef6f8d07375a9744979c4e671e092.jpg";

function StudentDetail({ favourites, onToggleFavourite }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const student = students.find((s) => s.id === id);

  if (!student) {
    return (
      <div className="page">
        <button
          type="button"
          className="btn btn-back"
          onClick={() => navigate("/students")}
        >
          ← Back to Student
        </button>
        <div className="empty-state">Student not found.</div>
      </div>
    );
  }

  const isFavourite = favourites.includes(student.id);

  return (
    <div className="page">
      <button
        type="button"
        className="btn btn-back"
        onClick={() => navigate("/students")}
      >
        ← Back to Student
      </button>

      <div className="detail-card">
        <div className="detail-left">
          <img src={avatarImg} alt={student.name} className="detail-avatar" />
        </div>

        <div className="detail-right">
          <h2>Student Information</h2>

          <table className="detail-table">
            <tbody>
              <tr>
                <th>Student Id</th>
                <td>{student.id}</td>
              </tr>
              <tr>
                <th>Full Name</th>
                <td>{student.name}</td>
              </tr>
              <tr>
                <th>Major</th>
                <td>{student.major}</td>
              </tr>
              <tr>
                <th>GPA</th>
                <td>{student.gpa}</td>
              </tr>
            </tbody>
          </table>

          <div className="detail-actions">
            <button
              type="button"
              className={isFavourite ? "btn btn-fav active" : "btn btn-fav"}
              onClick={() => onToggleFavourite(student.id)}
            >
              {isFavourite ? "❤️ Remove Favourite" : "🤍 Add to Favourite"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentDetail;
