import React from "react";
import { auth, provider } from "../Firebase";
import { signInWithPopup, signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleGoogleLogin = () => {
    signInWithPopup(auth, provider).then(() => navigate("/"));
  };

  const handleEmailLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    signInWithEmailAndPassword(auth, email, password)
      .then(() => navigate("/"))
      .catch((err) => alert(err.message));
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#121212", // Dark background
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        padding: "20px",
        color: "#eee", // Light text color for the page
      }}
    >
      <div
        style={{
          backgroundColor: "#1e1e1e", // Darker card
          padding: "40px 30px",
          borderRadius: "15px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.7)",
          width: "100%",
          maxWidth: "400px",
        }}
      >
        <h2
          style={{
            marginBottom: "20px",
            color: "#6c63ff", // Purple accent
            textAlign: "center",
            borderBottom: "3px solid #6c63ff",
            paddingBottom: "10px",
          }}
        >
          Login to Mini Netflix
        </h2>

        <form onSubmit={handleEmailLogin} style={{ display: "flex", flexDirection: "column" }}>
          <input
            name="email"
            type="email"
            placeholder="Email"
            required
            style={{
              padding: "14px",
              marginBottom: "20px",
              borderRadius: "8px",
              border: "1.8px solid #444",
              backgroundColor: "#2a2a2a",
              color: "#eee",
              fontSize: "16px",
              transition: "border-color 0.3s ease",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#6c63ff")}
            onBlur={(e) => (e.target.style.borderColor = "#444")}
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            required
            style={{
              padding: "14px",
              marginBottom: "25px",
              borderRadius: "8px",
              border: "1.8px solid #444",
              backgroundColor: "#2a2a2a",
              color: "#eee",
              fontSize: "16px",
              transition: "border-color 0.3s ease",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#6c63ff")}
            onBlur={(e) => (e.target.style.borderColor = "#444")}
          />
          <button
            type="submit"
            style={{
              padding: "14px",
              backgroundColor: "#6c63ff",
              color: "white",
              fontWeight: "bold",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "18px",
              boxShadow: "0 4px 15px rgba(108, 99, 255, 0.7)",
              transition: "background-color 0.3s ease",
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#574fd6")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#6c63ff")}
          >
            Login
          </button>
        </form>

        <hr style={{ margin: "35px 0", borderColor: "#333" }} />

        <button
          onClick={handleGoogleLogin}
          style={{
            padding: "14px",
            width: "100%",
            backgroundColor: "#db4437",
            color: "white",
            fontWeight: "bold",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "18px",
            boxShadow: "0 4px 15px rgba(219, 68, 55, 0.7)",
            transition: "background-color 0.3s ease",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#b3362a")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#db4437")}
        >
          Login with Google
        </button>
      </div>
    </div>
  );
}

export default Login;
