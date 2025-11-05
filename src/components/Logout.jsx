import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear authentication data (e.g., tokens, user info)
    localStorage.removeItem("authToken");
    localStorage.removeItem("userRole"); // optional: store role like 'admin' or 'student'
    localStorage.removeItem("userData");

    // Redirect to login page
    navigate("/login");
  }, [navigate]);

  return (
    <div>
      <h1>Logging Out...</h1>
      <p>You are being securely logged out. Please wait...</p>
    </div>
  );
};

export default Logout;
