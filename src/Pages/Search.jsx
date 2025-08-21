// src/pages/Search.js
import React, { useState } from "react";
import Videos from "./Videos";
import Photos from "./Photos";

function Search() {
  const [query, setQuery] = useState("");

  // filter videos/photos by title matching query (case insensitive)
  const filteredVideos = videos.filter((v) =>
    v.title.toLowerCase().includes(query.toLowerCase())
  );
  const filteredPhotos = photos.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase())
  );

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
        Search Videos & Photos
      </h2>
      <input
        type="text"
        placeholder="Search by title..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          width: "100%",
          maxWidth: 400,
          padding: 12,
          margin: "15px 0 30px 0",
          borderRadius: 8,
          border: "1.8px solid #444",
          backgroundColor: "#2a2a2a",
          color: "#eee",
          fontSize: 16,
        }}
      />

      <div>
        <h3>Videos</h3>
        {filteredVideos.length === 0 && <p>No videos found.</p>}
        {filteredVideos.map((video) => (
          <div key={video.id} style={{ marginBottom: 20 }}>
            <h4>{video.title}</h4>
            <video width="320" height="180" controls>
              <source src={video.url} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 40 }}>
        <h3>Photos</h3>
        {filteredPhotos.length === 0 && <p>No photos found.</p>}
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          {filteredPhotos.map((photo) => (
            <div key={photo.id}>
              <h5>{photo.title}</h5>
              <img
                src={photo.url}
                alt={photo.title}
                style={{ width: 300, borderRadius: 8 }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
export default Search
