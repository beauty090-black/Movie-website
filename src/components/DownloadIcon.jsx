// src/components/DownloadIcon.jsx
import React from "react";

const DownloadIcon = ({ size = 24, color = "white" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    height={size}
    width={size}
    viewBox="0 0 24 24"
    fill={color}
  >
    <path d="M5 20h14v-2H5v2zm7-18L5.33 9h3.67v6h6V9h3.67L12 2z" />
  </svg>
);

export default DownloadIcon;
