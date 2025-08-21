import React from "react";

const containerStyle = {
  backgroundColor: "#141414",
  color: "white",
  minHeight: "100vh",
  padding: "40px",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
};

const headingStyle = {
  fontSize: "2.5rem",
  marginBottom: "20px",
  fontWeight: "700",
};

const paragraphStyle = {
  maxWidth: "600px",
  fontSize: "1.2rem",
  color: "#ccc",
  lineHeight: "1.6",
};

 function About() {
  return (
    <div style={containerStyle}>
      <h2 style={headingStyle}>About This Netflix Clone</h2>
      <p style={paragraphStyle}>
        This is a simplified Netflix clone built with React and Firebase.
        It features user authentication, protected routes, and media
        display for videos and photos, styled with inline CSS for a
        sleek dark-themed look.
      </p>
      <p style={paragraphStyle}>
        Feel free to explore, login, and enjoy the demo content. This project
        is a great starting point to build your own streaming platform.
      </p>
    </div>
  );
}
export default About