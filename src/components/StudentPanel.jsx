import React from "react";
import { Link } from "react-router-dom";
import "./StudentPanel.css"; // CSS for styling

const StudentPanel = () => {
  return (
    <div className="student-panel">
      <h2 className="panel-heading">Student Panel</h2>
      <ul className="panel-links">
        <li>
          <Link to="/student-dashboard/results">View Results</Link>
        </li>
        <li>
          <Link to="/student-dashboard/quiz">Attempt Quiz</Link>
        </li>
        <li>
          <Link to="/student-dashboard/announcements">Announcements</Link>
        </li>
      </ul>
    </div>
  );
};

export default StudentPanel;
