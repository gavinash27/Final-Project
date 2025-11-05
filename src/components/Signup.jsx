import React, { useState } from "react";

function Signup({ onSignup, goToLogin }) {
  const [role, setRole] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSignup(role, username, password);
  };

  return (
    <div className="login-container">
      <h1>Sign Up</h1>
      <p className="tagline">Create an account to start assessments.</p>

      <form onSubmit={handleSubmit}>
        <label>Role:</label>
        <select value={role} onChange={(e) => setRole(e.target.value)} required>
          <option value="">Select Role</option>
          <option value="student">Student</option>
          <option value="admin">Admin</option>
        </select>

        <label>Username:</label>
        <input
          type="text"
          placeholder="Create username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <label>Password:</label>
        <input
          type="password"
          placeholder="Create password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="login-btn">
          Sign Up
        </button>
      </form>

      <p className="switch-link">
        Already have an account?{" "}
        <span onClick={goToLogin} className="link">
          Login here
        </span>
      </p>
    </div>
  );
}

export default Signup;
