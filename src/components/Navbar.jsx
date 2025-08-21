import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../Firebase";
import { useAuth } from "../context/AuthContext";
import DownloadIcon from "./DownloadIcon";

const Navbar = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [darkMode, setDarkMode] = useState(false);

 
  const [notifications, setNotifications] = useState([
    { id: 1, message: "New episode of your favorite show is out!", read: false },
    { id: 2, message: "Your subscription will renew soon.", read: false },
    { id: 3, message: "New movie added to the catalog.", read: true },
  ]);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);

  const dropdownRef = useRef();
  const notifDropdownRef = useRef();

  const handleLogout = () => {
    auth.signOut();
    navigate("/login");
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
    setSearchQuery("");
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
      if (notifDropdownRef.current && !notifDropdownRef.current.contains(event.target)) {
        setNotifDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.body.style.backgroundColor = "#121212";
      document.body.style.color = "#fff";
    } else {
      document.body.style.backgroundColor = "#fff";
      document.body.style.color = "#000";
    }
  }, [darkMode]);

  
  const unreadCount = notifications.filter((n) => !n.read).length;

 
  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const navLinkStyle = {
    color: "white",
    textDecoration: "none",
    margin: "0 12px",
    fontWeight: "600",
    fontSize: "14px",
    transition: "color 0.3s ease",
  };

  return (
    <nav
      style={{
        backgroundColor: "#121212",
        padding: "10px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
    
      <div
        style={{
          color: "#E50914",
          fontWeight: "900",
          fontSize: "26px",
          cursor: "pointer",
        }}
        onClick={() => navigate("/")}
      >
        MiniNetflix
      </div>

      <div
        style={{
          display: "none",
          flexDirection: "column",
          cursor: "pointer",
          width: "25px",
          height: "20px",
          justifyContent: "space-between",
        }}
        onClick={() => setMenuOpen(!menuOpen)}
        className="hamburger-menu"
      >
        <div
          style={{
            height: "3px",
            backgroundColor: "white",
            borderRadius: "2px",
            transition: "0.3s",
            transform: menuOpen
              ? "rotate(45deg) translate(5px, 5px)"
              : "none",
          }}
        />
        <div
          style={{
            height: "3px",
            backgroundColor: "white",
            borderRadius: "2px",
            opacity: menuOpen ? 0 : 1,
          }}
        />
        <div
          style={{
            height: "3px",
            backgroundColor: "white",
            borderRadius: "2px",
            transition: "0.3s",
            transform: menuOpen
              ? "rotate(-45deg) translate(5px, -5px)"
              : "none",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          justifyContent: "flex-end",
          gap: "15px",
        }}
        className={menuOpen ? "open" : ""}
      >
        {[
          { path: "/", label: "Home" },
          { path: "/videos", label: "Videos" },
          { path: "/photos", label: "Photos" },
          { path: "/movies", label: "Movies" },
          { path: "/tv", label: "TV Shows" },
          { path: "/about", label: "About" },
        ].map(({ path, label }) => (
          <Link
            key={path}
            to={path}
            style={navLinkStyle}
            onMouseEnter={(e) => (e.target.style.color = "#E50914")}
            onMouseLeave={(e) => (e.target.style.color = "white")}
          >
            {label}
          </Link>
        ))}

      
        <div ref={notifDropdownRef} style={{ position: "relative" }}>
          <button
            onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              position: "relative",
              color: "white",
              fontSize: "20px",
              padding: 0,
            }}
            aria-label="Notifications"
            title="Notifications"
          >
            🔔
            {unreadCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-5px",
                  right: "-5px",
                  backgroundColor: "#E50914",
                  borderRadius: "50%",
                  width: "18px",
                  height: "18px",
                  fontSize: "12px",
                  color: "white",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontWeight: "bold",
                }}
              >
                {unreadCount}
              </span>
            )}
          </button>

          {notifDropdownOpen && (
            <div
              style={{
                position: "absolute",
                top: "calc(100% + 5px)",
                right: 0,
                backgroundColor: "#222",
                borderRadius: "5px",
                boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
                minWidth: "250px",
                zIndex: 999,
                maxHeight: "300px",
                overflowY: "auto",
              }}
            >
              <div
                style={{
                  padding: "10px",
                  borderBottom: "1px solid #444",
                  fontWeight: "bold",
                  color: "#E50914",
                }}
              >
                Notifications
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    style={{
                      float: "right",
                      background: "none",
                      border: "none",
                      color: "white",
                      cursor: "pointer",
                      fontWeight: "normal",
                      fontSize: "12px",
                    }}
                    title="Mark all as read"
                  >
                    Mark all as read
                  </button>
                )}
              </div>
              {notifications.length === 0 && (
                <div style={{ padding: "10px", color: "#ccc" }}>
                  No notifications.
                </div>
              )}
              {notifications.map(({ id, message, read }) => (
                <div
                  key={id}
                  style={{
                    padding: "10px",
                    borderBottom: "1px solid #444",
                    backgroundColor: read ? "transparent" : "#333",
                    fontWeight: read ? "normal" : "bold",
                    fontSize: "14px",
                    color: "white",
                  }}
                >
                  {message}
                </div>
              ))}
            </div>
          )}
        </div>

       
        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{
            padding: "6px 12px",
            borderRadius: "20px",
            border: "none",
            backgroundColor: darkMode ? "#E50914" : "#444",
            color: "white",
            fontWeight: "600",
            cursor: "pointer",
            transition: "background-color 0.3s ease",
          }}
          onMouseEnter={(e) =>
            (e.target.style.backgroundColor = darkMode ? "#b20710" : "#666")
          }
          onMouseLeave={(e) =>
            (e.target.style.backgroundColor = darkMode ? "#E50914" : "#444")
          }
          title="Toggle Dark Mode"
        >
          {darkMode ? "Dark" : "Light"}
        </button>

      
        <form onSubmit={handleSearchSubmit} style={{ position: "relative" }}>
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              padding: "8px 30px 8px 10px",
              borderRadius: "20px",
              border: "none",
              backgroundColor: "#333",
              color: "#fff",
              fontSize: "14px",
              width: "150px",
            }}
          />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="white"
            style={{
              position: "absolute",
              right: "10px",
              top: "50%",
              transform: "translateY(-50%)",
              width: "16px",
              height: "16px",
              pointerEvents: "none",
            }}
          >
            <path d="M21.71 20.29l-3.388-3.388A8.922 8.922 0 0018 10a9 9 0 10-9 9 8.922 8.922 0 006.902-3.678l3.388 3.388a1 1 0 001.414-1.414zM4 10a6 6 0 116 6 6.007 6.007 0 01-6-6z" />
          </svg>
        </form>

        {/* Auth buttons */}
        {currentUser ? (
          <div ref={dropdownRef} style={{ position: "relative" }}>
            <span
              style={{
                ...navLinkStyle,
                cursor: "pointer",
              }}
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              Profile ▼
            </span>

            {dropdownOpen && (
              <div
                style={{
                  position: "absolute",
                  top: "calc(100% + 5px)",
                  right: 0,
                  backgroundColor: "#222",
                  borderRadius: "5px",
                  boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
                  minWidth: "160px",
                  zIndex: 999,
                }}
              >
                <Link
                  to="/profile"
                  style={{
                    display: "block",
                    padding: "10px 15px",
                    color: "white",
                    textDecoration: "none",
                  }}
                  onClick={() => setDropdownOpen(false)}
                >
                  My Profile
                </Link>
                <Link
                  to="/settings"
                  style={{
                    display: "block",
                    padding: "10px 15px",
                    color: "white",
                    textDecoration: "none",
                  }}
                  onClick={() => setDropdownOpen(false)}
                >
                  Settings
                </Link>
                <button
                  onClick={handleLogout}
                  style={{
                    width: "100%",
                    padding: "10px 15px",
                    backgroundColor: "#E50914",
                    color: "white",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: "bold",
                    borderRadius: "0 0 5px 5px",
                  }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link
            to="/login"
            style={{
              padding: "8px 15px",
              borderRadius: "4px",
              backgroundColor: "#E50914",
              color: "white",
              fontWeight: "700",
              textDecoration: "none",
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#b20710")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#E50914")}
          >
            Login
          </Link>
        )}

        <div style={{ cursor: "pointer", color: "white" }} title="Download">
          <DownloadIcon />
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hamburger-menu {
            display: flex !important;
          }
          nav > div.open {
            flex-direction: column;
            width: 100%;
            margin-top: 10px;
          }
          nav > div.open a,
          nav > div.open span,
          nav > div.open button,
          nav > div.open form {
            margin: 8px 0;
            width: 100%;
            text-align: center;
          }
          form input {
            width: 100% !important;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
