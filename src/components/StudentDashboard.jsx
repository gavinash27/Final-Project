import React from "react";
import { Outlet } from "react-router-dom";
import StudentPanel from "./StudentPanel"; // Top-right panel
import "./StudentDashboard.css";           // CSS for additional styles if needed

const StudentDashboard = () => {
  return (
    <div>
      {/* Top-right Student Panel */}
      <StudentPanel />

      {/* Main dashboard content */}
      <div style={{ padding: "30px", marginTop: "80px" }}>
        {/* Add marginTop so content doesn’t overlap the panel */}
        <Outlet /> {/* Nested page content */}
      </div>
    </div>
  );
};

export default StudentDashboard;
