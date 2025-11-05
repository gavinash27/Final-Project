import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Signup from "./components/Signup";

// Admin
import AdminDashboard from "./components/AdminDashboard";
import ManageStudents from "./components/ManageStudents";
import CreateAssessments from "./components/CreateAssessments";
import ViewReports from "./components/ViewReports";
import PostAnnouncements from "./components/PostAnnouncements";
import SystemSettings from "./components/SystemSettings";
import AdminSidebar from "./components/AdminSidebar";

// Student
import StudentDashboard from "./components/StudentDashboard";
import StudentPanel from "./components/StudentPanel";
import ViewResults from "./components/ViewResults";
import AttemptQuiz from "./components/AttemptQuiz";
import Announcements from "./components/Announcements";

// Logout (shared for both Admin and Student)
import Logout from "./components/Logout";

function App() {
  return (
    <Router>
      <Routes>
        {/* Auth */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Admin Dashboard */}
        <Route path="/admin-dashboard" element={<AdminDashboard />}>
          <Route path="manage-students" element={<ManageStudents />} />
          <Route path="create-assessments" element={<CreateAssessments />} />
          <Route path="view-reports" element={<ViewReports />} />
          <Route path="post-announcements" element={<PostAnnouncements />} />
          <Route path="system-settings" element={<SystemSettings />} />
          <Route path="logout" element={<Logout />} /> {/* ✅ Admin Logout Route */}
        </Route>

        {/* Student Dashboard */}
        <Route path="/student-dashboard" element={<StudentDashboard />}>
          <Route path="results" element={<ViewResults />} />
          <Route path="quiz" element={<AttemptQuiz />} />
          <Route path="announcements" element={<Announcements />} />
          <Route path="logout" element={<Logout />} /> {/* ✅ Student Logout Route */}
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
