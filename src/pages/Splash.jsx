import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import "./Splash.css";
import splashImage from "../assets/prakriti-splash.png";

function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/home");
    }, 3200);

    return () => clearTimeout(timer);
  }, [navigate]);

  const handleSplashClick = () => {
    navigate("/home");
  };

  return (
    <div className="splash-page" onClick={handleSplashClick}>
      <img
        src={splashImage}
        alt="Prakriti India"
        className="splash-background"
      />

      <div className="splash-overlay"></div>

      <div className="splash-content">
        <div className="splash-logo">P</div>

        <h1>Prakriti</h1>

        <p className="splash-tagline">
          DISCOVER INCREDIBLE INDIA
        </p>

        <div className="splash-decoration">
          <span></span>
          <div>♢</div>
          <span></span>
        </div>

        <p className="splash-message">
          Nature awaits, adventure begins.
        </p>

        <div className="loading-container">
          <div className="loading-bar"></div>
        </div>
      </div>
    </div>
  );
}

export default Splash;