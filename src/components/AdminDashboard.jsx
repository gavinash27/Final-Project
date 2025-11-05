import React from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  return (
    <div style={{ display: "flex" }}>
      <AdminSidebar />
      <div style={{ marginLeft: "220px", padding: "30px", width: "100%" }}>
        <Outlet /> {/* Nested admin pages will render here */}
      </div>
    </div>
  );
};

export default AdminDashboard;