import React, { useState } from "react";

const SystemSettings = () => {
  // State for system settings
  const [settings, setSettings] = useState({
    siteName: "",
    emailNotifications: false,
    maintenanceMode: false,
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Example: send data to backend (placeholder)
    console.log("System settings updated:", settings);

    // Could reset or confirm changes here
  };

  return (
    <div>
      <h1>System Settings</h1>
      <p>
        Configure global system settings such as the site name, notification
        preferences, and maintenance mode.
      </p>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="siteName">Site Name:</label>
          <br />
          <input
            type="text"
            id="siteName"
            name="siteName"
            value={settings.siteName}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="emailNotifications">
            Enable Email Notifications:
          </label>
          <input
            type="checkbox"
            id="emailNotifications"
            name="emailNotifications"
            checked={settings.emailNotifications}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="maintenanceMode">Maintenance Mode:</label>
          <input
            type="checkbox"
            id="maintenanceMode"
            name="maintenanceMode"
            checked={settings.maintenanceMode}
            onChange={handleChange}
          />
        </div>

        <button type="submit">Save Settings</button>
      </form>
    </div>
  );
};

export default SystemSettings;
