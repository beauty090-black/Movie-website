import React from "react";

const containerStyle = {
  backgroundColor: "#141414",
  color: "white",
  minHeight: "100vh",
  padding: "40px",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
};

const titleStyle = {
  fontSize: "2rem",
  marginBottom: "30px",
  fontWeight: "700",
};

const videoCard = {
  marginBottom: "30px",
  boxShadow: "0 0 20px rgba(229, 9, 20, 0.7)",
  borderRadius: "10px",
  overflow: "hidden",
  maxWidth: "720px",
};

const videoTitle = {
  padding: "10px 15px",
  backgroundColor: "#222",
  fontWeight: "600",
  fontSize: "1.3rem",
};

const videoPlayer = {
  width: "100%",
  display: "block",
};

const videos = [
  {
    id: 1,
    title: "Sample Video 1",
    url: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 2,
    title: "Sample Video 2",
    url: "https://www.w3schools.com/html/movie.mp4",
  },
];

 function Videos() {
  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>Videos</h2>
      {videos.map((video) => (
        <div key={video.id} style={videoCard}>
          <div style={videoTitle}>{video.title}</div>
          <video style={videoPlayer} controls>
            <source src={video.url} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      ))}
    </div>
  );
}
export default Videos