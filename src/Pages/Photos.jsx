// import React from "react";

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

const photosGrid = {
  display: "flex",
  gap: "20px",
  flexWrap: "wrap",
  justifyContent: "center",
};

const photoCard = {
  borderRadius: "8px",
  overflow: "hidden",
  boxShadow: "0 0 15px rgba(229, 9, 20, 0.6)",
  cursor: "pointer",
  transition: "transform 0.3s ease",
  maxWidth: "300px",
};

const photoImage = {
  display: "block",
  width: "100%",
  height: "auto",
};

const photoTitle = {
  padding: "10px",
  backgroundColor: "#222",
  textAlign: "center",
  fontWeight: "600",
  fontSize: "1.1rem",
};

const photos = [
  {
    id: 1,
    title: "Photo 1",
    url: "https://via.placeholder.com/300x200",
  },
  {
    id: 2,
    title: "Photo 2",
    url: "https://via.placeholder.com/300x200?text=Photo+2",
  },
  {
    id: 3,
    title: "Photo 3",
    url: "https://via.placeholder.com/300x200?text=Photo+3",
  },
];

function Photos() {
  const [hovered, setHovered] = React.useState(null);

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>Photos</h2>
      <div style={photosGrid}>
        {photos.map((photo) => (
          <div
            key={photo.id}
            style={{
              ...photoCard,
              transform: hovered === photo.id ? "scale(1.05)" : "scale(1)",
            }}
            onMouseEnter={() => setHovered(photo.id)}
            onMouseLeave={() => setHovered(null)}
            title={photo.title}
          >
            <img src={photo.url} alt={photo.title} style={photoImage} />
            <div style={photoTitle}>{photo.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Photos