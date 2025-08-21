// src/App.jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Loader from "./Pages/Loader";
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Login from "./Pages/Login";
import Videos from "./Pages/Videos";
import Photos from "./Pages/Photos";
import Profile from "./Pages/Profile";
import Search from "./Pages/Search";
import Settings from "./Pages/Setting";
import FAQ from "./Pages/Faq";
import Contact from "./Pages/Contact";
import Terms from "./Pages/Terms";

import { useAuth } from './context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();
  return currentUser ? children : <Navigate to="/login" />;
};

const App = () => {
  const { currentUser } = useAuth();

  // Add loading state for initial app/auth loading
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading (e.g., auth check)
    // Replace this with real auth loading check if you have one
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500); // 1.5 seconds loader for demo

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    // Show the loader while loading
    return <Loader />;
  }

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/videos" element={currentUser ? <Videos /> : <Navigate to="/login" />} />
        <Route path="/photos" element={currentUser ? <Photos /> : <Navigate to="/login" />} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/search" element={<ProtectedRoute><Search /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms" element={<Terms />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
