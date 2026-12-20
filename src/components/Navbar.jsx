import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { User, LogOut, Menu, X, Sparkles, Compass } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { currentUser, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const path = location.pathname;
  const isHome = path === "/" || path === "/home" || path === "/splash";
  const isExplore = path.startsWith("/explore") || path.startsWith("/category");
  const isPlanner = path.startsWith("/planner");
  const isTransport = path.startsWith("/transport");
  const isDiaries = path.startsWith("/stories") || path.startsWith("/diaries") || path.startsWith("/traveller-diaries");
  const isProfile = path.startsWith("/profile");
  const isDashboard = path.startsWith("/dashboard");

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="global-navbar-wrap">
      <div className="global-navbar">
        {/* Brand Logo */}
        <Link to="/home" className="brand" onClick={closeMenu}>
          <div className="brand-logo" aria-hidden="true">
            P
          </div>
          <div className="brand-text">
            <h2>Prakriti</h2>
            <span>Discover Incredible India</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="nav-links">
          <Link to="/home" className={isHome ? "active" : ""}>
            Home
          </Link>
          <Link to="/explore" className={isExplore ? "active" : ""}>
            Explore
          </Link>
          <Link to="/transport" className={isTransport ? "active" : ""}>
            Travel & Transport
          </Link>
          <Link to="/planner" className={isPlanner ? "active" : ""}>
            AI Planner
          </Link>
          <Link to="/stories" className={isDiaries ? "active" : ""}>
            Diaries
          </Link>
          {isAuthenticated && (
            <Link to="/profile" className={isProfile ? "active" : ""}>
              <User size={14} /> Profile
            </Link>
          )}



          {!isAuthenticated ? (
            <div className="nav-auth-group">
              <Link to="/login" className="nav-login-link">
                Login
              </Link>
              <Link to="/register" className="register-btn">
                Register
              </Link>
            </div>
          ) : (
            <div className="nav-auth-group">
              <span className="home-user-tag">
                <User size={14} /> Hi, {currentUser?.name}
              </span>
              <button
                type="button"
                className="home-logout-btn"
                onClick={() => {
                  logout();
                  navigate("/home");
                }}
              >
                <LogOut size={14} /> Logout
              </button>
            </div>
          )}
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open navigation menu"}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}

      {mobileMenuOpen && (
        <div className="mobile-menu-drawer">
          <Link
            to="/home"
            className={isHome ? "mobile-link active" : "mobile-link"}
            onClick={closeMenu}
          >
            Home
          </Link>
          <Link
            to="/explore"
            className={isExplore ? "mobile-link active" : "mobile-link"}
            onClick={closeMenu}
          >
            Explore
          </Link>
          <Link
            to="/transport"
            className={isTransport ? "mobile-link active" : "mobile-link"}
            onClick={closeMenu}
          >
            Travel & Transport
          </Link>
          <Link
            to="/planner"
            className={isPlanner ? "mobile-link active" : "mobile-link"}
            onClick={closeMenu}
          >
            AI Planner
          </Link>
          <Link
            to="/stories"
            className={isDiaries ? "mobile-link active" : "mobile-link"}
            onClick={closeMenu}
          >
            Diaries
          </Link>
          {isAuthenticated && (
            <Link
              to="/profile"
              className={isProfile ? "mobile-link active" : "mobile-link"}
              onClick={closeMenu}
            >
              <User size={15} /> Profile
            </Link>
          )}

  


          <div className="mobile-menu-auth">
            {!isAuthenticated ? (
              <>
                <Link
                  to="/login"
                  className="mobile-login-btn"
                  onClick={closeMenu}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="mobile-register-btn"
                  onClick={closeMenu}
                >
                  Register Free
                </Link>
              </>
            ) : (
              <>
                <div className="mobile-user-row">
                  <User size={15} /> Logged in as <strong>{currentUser?.name}</strong>
                </div>
                <button
                  type="button"
                  className="mobile-logout-btn"
                  onClick={() => {
                    logout();
                    closeMenu();
                    navigate("/home");
                  }}
                >
                  <LogOut size={15} /> Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}


