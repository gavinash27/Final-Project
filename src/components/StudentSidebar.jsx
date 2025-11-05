import React from "react";
import { Link } from "react-router-dom";
import "./StudentSidebar.css";

const StudentSidebar = () => {
  return (
    <div className="student-sidebar">
      <ul className="sidebar-list">
        <li className="sidebar-item">
          <Link to="/student-dashboard/results" className="sidebar-link">View Results</Link>
        </li>
        <li className="sidebar-item">
          <Link to="/student-dashboard/quiz" className="sidebar-link">Attempt Quiz</Link>
        </li>
        <li className="sidebar-item">
          <Link to="/student-dashboard/announcements" className="sidebar-link">Announcements</Link>
        </li>
      </ul>
    </div>
  );
};

export default StudentSidebar;
