function StudentProfile({student, isOnline, onToggleStatus}) {
  return (
    <div>
      <div className="header">
        <div className="avatar-box">
          <img src={student.avatar} alt="avatar" className="avatar" />
          <span className={isOnline ? "badge online" : "badge offline"}>
            {isOnline ? "Online" : "Offline"}
          </span>
        </div>
        <div>
          <h2 className="name">{student.fullName}</h2>
          <p className="sub">Student Profile Card</p>
          <p className="sub">
            <b>Student Id:</b> {student.studentId}
          </p>
        </div>
      </div>

      <div className="block">
        <h3>Information:</h3>
        <p>Nhac Tuan Anh (HE194418) - class BL5_FER202 subject FER202</p>
        <p>
          <b>Class:</b> {student.className}
        </p>
        <p>
          <b>Subject:</b> {student.subject}
        </p>
        <p>
          <b>Hobbies:</b>
        </p>
        <div className="hobbies">
          {student.hobbies.map((hobby) => (
            <span key={hobby} className="hobby">
              {hobby}
            </span>
          ))}
        </div>
      </div>

      <div className="block">
        <h3>Current Student status</h3>
        <p className="status-msg">
          {isOnline
            ? "Online - Student is available now"
            : "Offline - Student is not available now"}
        </p>
        <button className="btn-dark" onClick={onToggleStatus}>
          {isOnline ? "Switch to Offline" : "Switch to Online"}
        </button>
      </div>
    </div>
  );
}

export default StudentProfile;
