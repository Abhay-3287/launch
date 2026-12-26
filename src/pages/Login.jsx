
import { useState, useEffect } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Compass,
  ShieldCheck,
  Headphones,
  Map,
  Info,
  AlertCircle,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import "./Login.css";

import varanasiImg from "../assets/varanasi-ghats.png";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, googleLogin } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [accountNotFound, setAccountNotFound] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    email:
      location.state?.email ||
      localStorage.getItem("prakriti_remembered_email") ||
      "",
    password: "",
    remember: !!localStorage.getItem("prakriti_remembered_email"),
  });

  useEffect(() => {
    if (location.state?.email) {
      setFormData((prev) => ({
        ...prev,
        email: location.state.email,
      }));
    }
  }, [location.state?.email]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setError("");
    setAccountNotFound(false);
  };
const handleGoogleSuccess = async (credentialResponse) => {
  try {
    const result = await googleLogin(credentialResponse.credential);

    if (result.success) {
      const destinationPath =
        location.state?.from?.pathname ||
        location.state?.from ||
        "/home";

      const destinationState =
        location.state?.from?.state ||
        location.state?.state;

      navigate(destinationPath, {
        state: destinationState,
        replace: true,
      });
    }
  } catch (error) {
    setError(error.message || "Google login failed.");
  }
};
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    const cleanEmail = formData.email.trim().toLowerCase();

    if (!cleanEmail || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    setError("");
    setAccountNotFound(false);
    setIsSubmitting(true);

    try {
      await login({
        email: cleanEmail,
        password: formData.password,
        remember: formData.remember,
      });

      const destinationPath =
        location.state?.from?.pathname ||
        location.state?.from ||
        "/home";

      const destinationState =
        location.state?.from?.state ||
        location.state?.state;

      navigate(destinationPath, {
        state: destinationState,
        replace: true,
      });
    } catch (err) {
      const message =
        err.message || "Login failed. Please try again.";

      setError(message);

      const lowerMessage = message.toLowerCase();

      if (
        lowerMessage.includes("not found") ||
        lowerMessage.includes("register") ||
        lowerMessage.includes("not registered")
      ) {
        setAccountNotFound(true);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="login-page">

      {/* LEFT IMAGE SECTION */}

      <section className="login-visual">

        <img
          src={varanasiImg}
          alt="Varanasi Ghats"
          className="login-background"
        />

        <div className="login-image-overlay"></div>

        {/* BRAND */}

        <Link to="/" className="login-brand">

          <div className="login-brand-logo">
            P
          </div>

          <div>
            <h2>Prakriti</h2>
            <span>Discover Incredible India</span>
          </div>

        </Link>

        {/* IMAGE CONTENT */}

        <div className="visual-content">

          <span className="visual-small-title">
            EXPLORE • EXPERIENCE • REMEMBER
          </span>

          <h1>
            Every journey
            <br />
            begins with
            <br />
            <span>a single step.</span>
          </h1>

          <p>
            Discover breathtaking destinations,
            unforgettable experiences and the
            incredible beauty of India.
          </p>

          {/* FEATURES */}

          <div className="visual-features">

            <div className="visual-feature">
              <Compass size={22} />
              <div>
                <strong>500+</strong>
                <span>Destinations</span>
              </div>
            </div>

            <div className="visual-feature">
              <ShieldCheck size={22} />
              <div>
                <strong>100%</strong>
                <span>Trusted & Safe</span>
              </div>
            </div>

            <div className="visual-feature">
              <Headphones size={22} />
              <div>
                <strong>24/7</strong>
                <span>Travel Support</span>
              </div>
            </div>

          </div>

        </div>

      </section>

      {/* RIGHT LOGIN SECTION */}

      <section className="login-form-section">

        <div className="login-form-container">

          {/* MOBILE BRAND */}

          <Link to="/" className="mobile-login-brand">

            <div className="login-brand-logo">
              P
            </div>

            <div>
              <h2>Prakriti</h2>
              <span>Discover Incredible India</span>
            </div>

          </Link>

          {/* HEADING */}

          <div className="login-heading">

            <div className="welcome-title">
              <h1>Welcome Back</h1>
              <span>✦</span>
            </div>

            <p>
              Login to continue your incredible journey
              with <strong>Prakriti.</strong>
            </p>

          </div>

          {/* LOGIN FORM */}

          <form
            className="login-form"
            onSubmit={handleSubmit}
          >

            {location.state?.message && (
              <div className="login-info-banner">
                <Info size={18} />
                <span>{location.state.message}</span>
              </div>
            )}

            {error && (
              <div className="login-error-banner">

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <AlertCircle size={18} />
                  <span>{error}</span>
                </div>

                {accountNotFound && (
                  <div>
                    Don't have an account?{" "}
                    <Link
                      to="/register"
                      state={{
                        from: location.state?.from,
                        email: formData.email,
                      }}
                    >
                      Click here to Register →
                    </Link>
                  </div>
                )}

              </div>
            )}

            {/* EMAIL */}

            <div className="form-group">

              <label htmlFor="email">
                Email
              </label>

              <div className="input-wrapper">

                <Mail size={20} />

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                />

              </div>

            </div>

            {/* PASSWORD */}

            <div className="form-group">

              <label htmlFor="password">
                Password
              </label>

              <div className="input-wrapper">

                <Lock size={20} />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword((prev) => !prev)
                  }
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>

              </div>

            </div>

            {/* REMEMBER */}

            <div className="login-options">

              <label className="remember-me">

                <input
                  type="checkbox"
                  name="remember"
                  checked={formData.remember}
                  onChange={handleChange}
                />

                <span>
                  Remember me
                </span>

              </label>

              <Link to="/forgot-password">
                Forgot Password?
              </Link>

            </div>

            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="login-submit"
              disabled={isSubmitting}
            >
              <span>
                {isSubmitting ? "Logging in..." : "Login"}
              </span>

              <ArrowRight size={20} />
            </button>

          </form>

          {/* DIVIDER */}

          <div className="login-divider">

            <span></span>

            <p>or continue with</p>

            <span></span>

          </div>

          {/* SOCIAL LOGIN */}

          <div className="social-login">

            <div className="google-login-wrapper">
  <GoogleLogin
    onSuccess={handleGoogleSuccess}
    onError={() => setError("Google login was unsuccessful.")}
    text="continue_with"
    shape="rectangular"
    width="280"
  />
</div>

            <button
              type="button"
              className="social-button"
            >
              <span className="facebook-icon">f</span>
              Facebook
            </button>

          </div>

          {/* REGISTER */}

          <div className="register-text">

            <span>
              Don't have an account?
            </span>

            <Link to="/register">
              Register
            </Link>

          </div>

          {/* BOTTOM DECORATION */}

          <div className="login-decoration">

            <Map size={22} />

            <span>
              Start your journey with Prakriti
            </span>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Login;
