import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Globe2, ExternalLink, Heart, Share2, Send, CheckCircle2 } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubscribed(true);
    setToastMsg("Subscribed! You'll receive India travel inspirations.");
    setTimeout(() => setToastMsg(""), 3500);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Prakriti - Discover Incredible India",
        text: "Plan your trip across India with AI guide, real traveller diaries and state guides.",
        url: window.location.origin,
      }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(window.location.origin);
      setToastMsg("Link copied to clipboard!");
      setTimeout(() => setToastMsg(""), 2500);
    }
  };

  return (
    <footer className="global-footer-wrap">
      {toastMsg && <div className="footer-toast">{toastMsg}</div>}

      <div className="footer-main">
        {/* Brand column */}
        <div className="footer-brand-col">
          <Link to="/home" className="brand">
            <div className="brand-logo" aria-hidden="true">
              P
            </div>
            <div className="brand-text">
              <h2>Prakriti</h2>
              <span>Discover Incredible India</span>
            </div>
          </Link>

          <p className="footer-tagline">
            Your AI-powered travel companion to explore India's sacred temples, historic forts,
            serene backwaters, and majestic mountain trails.
          </p>

          <div className="footer-social-row">
            <a
              href="https://www.incredibleindia.org"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
              title="Incredible India Official"
            >
              <Globe2 size={16} />
            </a>
            <a
              href="https://tourism.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
              title="Ministry of Tourism"
            >
              <ExternalLink size={16} />
            </a>
            <button
              type="button"
              className="social-btn"
              onClick={() => {
                setToastMsg("💖 Thank you for loving Prakriti!");
                setTimeout(() => setToastMsg(""), 2500);
              }}
              title="Show some love"
            >
              <Heart size={16} />
            </button>
            <button
              type="button"
              className="social-btn"
              onClick={handleShare}
              title="Share Prakriti"
            >
              <Share2 size={16} />
            </button>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4>Explore</h4>
          <Link to="/explore">All Destinations</Link>
          <Link to="/category/temple">Temples & Spiritual</Link>
          <Link to="/category/heritage">Heritage & Forts</Link>
          <Link to="/category/mountain">Hill Stations</Link>
          <Link to="/category/nature">Nature & Wildlife</Link>
        </div>

        {/* Platform Links */}
        <div className="footer-col">
          <h4>Platform</h4>
          <Link to="/home">Home</Link>
          <Link to="/planner">AI Trip Planner</Link>
          <Link to="/stories">Traveller Diaries</Link>
          <Link to="/register">Create Account</Link>
          <Link to="/login">Sign In</Link>
        </div>

        {/* Newsletter Column */}
        <div className="footer-col newsletter-col">
          <h4>Travel Newsletter</h4>
          <p>Get curated travel guides, hidden gem itineraries, and seasonal discounts.</p>

          {subscribed ? (
            <div className="newsletter-success">
              <CheckCircle2 size={16} /> Subscribed to weekly digest!
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" aria-label="Subscribe to newsletter">
                <Send size={15} />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="footer-bottom-bar">
        <span>© 2026 Prakriti. All rights reserved.</span>
        <div className="footer-bottom-links">
          <span>Temples • Forts • Coastlines • AI Smart Itineraries</span>
          <span>•</span>
          <span>Made with ❤️ for Incredible India</span>
        </div>
      </div>
    </footer>
  );
}
