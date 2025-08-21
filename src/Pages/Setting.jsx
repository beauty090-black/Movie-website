// src/pages/Settings.js
import React, { useState } from "react";

function Settings() {
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(false);

  return (
    <div
      style={{
        padding: 20,
        backgroundColor: "#121212",
        minHeight: "100vh",
        color: "#eee",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2 style={{ borderBottom: "2px solid #6c63ff", paddingBottom: 10 }}>
        Settings
      </h2>

      <div style={{ marginTop: 20 }}>
        <label style={{ display: "block", marginBottom: 15 }}>
          <input
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
            style={{ marginRight: 10 }}
          />
          Dark Mode (UI Theme)
        </label>

        <label style={{ display: "block", marginBottom: 15 }}>
          <input
            type="checkbox"
            checked={notifications}
            onChange={() => setNotifications(!notifications)}
            style={{ marginRight: 10 }}
          />
          Enable Notifications
        </label>

        <p style={{ fontStyle: "italic", color: "#888" }}>
          (Settings are not functional yet)
        </p>
      </div>
    </div>
  );
}
export default Settings