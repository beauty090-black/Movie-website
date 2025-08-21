// src/pages/Profile.js
import React from "react";
import { auth } from "../Firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import { useNavigate } from "react-router-dom";
 function Profile() {
  const [user] = useAuthState(auth);
  const navigate = useNavigate();

  const handleLogout = () => {
    auth.signOut();
    navigate("/login");
  };

  if (!user) return <p style={{ padding: 20 }}>Loading user info...</p>;

  return (
    <div
      style={{
        padding: "30px",
        backgroundColor: "#121212",
        minHeight: "100vh",
        color: "#eee",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2 style={{ borderBottom: "2px solid #6c63ff", paddingBottom: 10 }}>
        Profile
      </h2>
      <p>Email: <strong>{user.email}</strong></p>
      <button
        onClick={handleLogout}
        style={{
          marginTop: 20,
          padding: "10px 20px",
          backgroundColor: "#6c63ff",
          border: "none",
          borderRadius: 8,
          color: "#fff",
          fontWeight: "bold",
          cursor: "pointer",
          boxShadow: "0 4px 10px rgba(108, 99, 255, 0.7)",
          transition: "background-color 0.3s ease",
        }}
        onMouseEnter={(e) => (e.target.style.backgroundColor = "#574fd6")}
        onMouseLeave={(e) => (e.target.style.backgroundColor = "#6c63ff")}
      >
        Logout
      </button>
    </div>
  );
}

export default Profile
