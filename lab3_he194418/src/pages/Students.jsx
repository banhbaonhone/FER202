import React, { useState } from "react";
import students from "../data/student";
import StudentCard from "../components/StudentCard";
import Pagination from "../components/Pagination";

const ITEMS_PER_PAGE = 4;

function Students({ favourites, onToggleFavourite, onlyFavourites = false }) {
  const [search, setSearch] = useState("");
  const [majorFilter, setMajorFilter] = useState("ALL");
  const [sortOrder, setSortOrder] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  const handleMajorChange = (e) => {
    setMajorFilter(e.target.value);
    setCurrentPage(1);
  };

  const handleSortChange = (e) => {
    setSortOrder(e.target.value);
    setCurrentPage(1);
  };

  const baseList = onlyFavourites
    ? students.filter((s) => favourites.includes(s.id))
    : students;

  const filtered = baseList.filter((s) => {
    const matchName = s.name.toLowerCase().includes(search.trim().toLowerCase());
    const matchMajor = majorFilter === "ALL" || s.major === majorFilter;
    return matchName && matchMajor;
  });

  const sorted = [...filtered];
  if (sortOrder === "gpa-asc") {
    sorted.sort((a, b) => a.gpa - b.gpa);
  } else if (sortOrder === "gpa-desc") {
    sorted.sort((a, b) => b.gpa - a.gpa);
  } else if (sortOrder === "name-asc") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  }

  const totalPages = Math.ceil(sorted.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentStudents = sorted.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="page">
      <div className="filter-bar">
        <input
          type="text"
          className="search-input"
          placeholder=" 🔍 Search by name"
          value={search}
          onChange={handleSearchChange}
        />

        <select
          className="filter-select"
          value={majorFilter}
          onChange={handleMajorChange}
        >
          <option value="ALL">All major</option>
          <option value="SE">SE</option>
          <option value="BA">BA</option>
          <option value="MC">MC</option>
        </select>

        <select
          className="filter-select"
          value={sortOrder}
          onChange={handleSortChange}
        >
          <option value="default">Default (Original Order)</option>
          <option value="gpa-asc">GPA: Low to High</option>
          <option value="gpa-desc">GPA: High to Low</option>
          
        </select>

        <div className="total-count">
          Total: <strong>{sorted.length}</strong> students
        </div>
      </div>

      {currentStudents.length === 0 ? (
        <div className="empty-state">No students found.</div>
      ) : (
        <div className="student-grid">
          {currentStudents.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              isFavourite={favourites.includes(student.id)}
              onToggleFavourite={onToggleFavourite}
            />
          ))}
        </div>
      )}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
  
}

export default Students;
