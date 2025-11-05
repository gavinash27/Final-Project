import React from "react";
import { Link } from "react-router-dom";

const AdminSidebar = () => {
  return (
     <div className="admin-sidebar">
      <h2 className="sidebar-heading">Admin Panel</h2>
      <ul className="sidebar-list">
        <li><Link to="/admin-dashboard/manage-students">Manage Students</Link></li>
        <li><Link to="/admin-dashboard/create-assessments">Create Assessments</Link></li>
        <li><Link to="/admin-dashboard/view-reports">View Reports</Link></li>
        <li><Link to="/admin-dashboard/post-announcements">Post Announcements</Link></li>
        <li><Link to="/admin-dashboard/system-settings">System Settings</Link></li>
      </ul>
    </div>
  );
};

export default AdminSidebar;
