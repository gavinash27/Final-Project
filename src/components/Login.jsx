import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // --- Sample demo credentials ---
    const adminUser = { email: "admin@demo.com", password: "admin123" };
    const studentUser = { email: "student@demo.com", password: "student123" };

    // --- Validate credentials ---
    if (role === "admin" && email === adminUser.email && password === adminUser.password) {
      navigate("/admin-dashboard"); // ✅ navigate to admin dashboard
    } else if (role === "student" && email === studentUser.email && password === studentUser.password) {
      navigate("/student-dashboard"); // ✅ navigate to student dashboard
    } else {
      alert("Invalid credentials or role! Please try again.");
    }
  };

  return (
    <div className="login-container">
      <h1>FutureScope</h1>
      <p className="tagline">Login to continue</p>

      <form onSubmit={handleLogin}>
        <label>Email</label>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <label>Role</label>
        <select value={role} onChange={(e) => setRole(e.target.value)} required>
          <option value="">Select your role</option>
          <option value="admin">Admin</option>
          <option value="student">Student</option>
        </select>

        <button type="submit" className="login-btn">Login</button>
      </form>

      <div className="sample-creds">
        <b>Sample Login Credentials</b><br />
        👨‍🏫 <b>Admin:</b> admin@demo.com | admin123<br />
        🎓 <b>Student:</b> student@demo.com | student123
      </div>
    </div>
  );
}
