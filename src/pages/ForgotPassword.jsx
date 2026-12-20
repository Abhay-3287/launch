
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  Compass,
  CheckCircle2,
  AlertCircle,
  KeyRound,
} from "lucide-react";

import "./ForgotPassword.css";
import varanasiImg from "../assets/varanasi-ghats.png";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const API_URL = "http://localhost:5000/api/auth";

  const handleSendOTP = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/forgot-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to process request.");
      }

      setStep("reset");
      setMessage(
        "If this email is registered, a password reset OTP will be sent. Check your inbox."
      );
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!/^\d{6}$/.test(otp)) {
      setError("Please enter a valid 6-digit OTP.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/reset-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          otp,
          newPassword,
          confirmPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Password reset failed.");
      }

      navigate("/login", {
        state: {
          email: email.trim(),
          message: data.message,
        },
      });
    } catch (err) {
      setError(err.message || "Unable to reset password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-page">
      <div className="forgot-visual">
        <img
          src={varanasiImg}
          alt="Beautiful Varanasi ghats"
          className="forgot-background"
        />

        <div className="forgot-image-overlay"></div>

        <Link to="/login" className="forgot-brand">
          <div className="forgot-brand-logo">P</div>
          <div>
            <h2>Prakriti</h2>
            <span>Discover Incredible India</span>
          </div>
        </Link>

        <div className="forgot-visual-content">
          <span className="forgot-small-title">
            YOUR JOURNEY MATTERS
          </span>

          <h1>
            A New Beginning,
            <br />
            A Fresh Journey.
          </h1>

          <p>
            Secure your account and continue exploring
            the incredible beauty of India with Prakriti.
          </p>
        </div>
      </div>

      <div className="forgot-form-section">
        <div className="forgot-form-container">

          <Link to="/login" className="forgot-back-link">
            <ArrowLeft size={17} />
            Back to Login
          </Link>

          <div className="forgot-icon">
            {step === "email" ? (
              <Mail size={27} />
            ) : (
              <ShieldCheck size={27} />
            )}
          </div>

          <span className="forgot-eyebrow">
            ACCOUNT SECURITY
          </span>

          <h1>
            {step === "email"
              ? "Forgot Password?"
              : "Reset Your Password"}
          </h1>

          <p className="forgot-description">
            {step === "email"
              ? "Don't worry! Enter your registered email address and we'll help you reset your password."
              : "Enter the OTP sent to your email and create your new password."}
          </p>

          {error && (
            <div className="forgot-alert forgot-error">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          {message && (
            <div className="forgot-alert forgot-success">
              <CheckCircle2 size={18} />
              <span>{message}</span>
            </div>
          )}

          {step === "email" ? (
            <form onSubmit={handleSendOTP}>
              <div className="forgot-field">
                <label>Email Address</label>

                <div className="forgot-input-wrapper">
                  <Mail size={19} />
                  <input
                    type="email"
                    placeholder="Enter your registered email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="forgot-submit"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Reset OTP"}
                {!loading && <ArrowRight size={19} />}
              </button>
            </form>
          ) : (
            <form onSubmit={handleResetPassword}>
              <div className="forgot-field">
                <label>Email Address</label>

                <div className="forgot-input-wrapper">
                  <Mail size={19} />
                  <input
                    type="email"
                    value={email}
                    readOnly
                  />
                </div>
              </div>

              <div className="forgot-field">
                <label>6-Digit OTP</label>

                <div className="forgot-input-wrapper">
                  <KeyRound size={19} />
                  <input
                    type="text"
                    placeholder="Enter OTP"
                    value={otp}
                    onChange={(e) =>
                      setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                    }
                    inputMode="numeric"
                    maxLength={6}
                    required
                  />
                </div>
              </div>

              <div className="forgot-field">
                <label>New Password</label>

                <div className="forgot-input-wrapper">
                  <Lock size={19} />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                  />

                  <button
                    type="button"
                    className="forgot-eye"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="forgot-field">
                <label>Confirm New Password</label>

                <div className="forgot-input-wrapper">
                  <Lock size={19} />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />

                  <button
                    type="button"
                    className="forgot-eye"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              <p className="forgot-password-hint">
                Use at least 8 characters, including uppercase,
                lowercase, a number and a special character.
              </p>

              <button
                type="submit"
                className="forgot-submit"
                disabled={loading}
              >
                {loading ? "Resetting..." : "Reset Password"}
                {!loading && <ArrowRight size={19} />}
              </button>

              <button
                type="button"
                className="forgot-resend"
                onClick={() => {
                  setStep("email");
                  setOtp("");
                  setError("");
                  setMessage("");
                }}
              >
                <ArrowLeft size={15} />
                Change email address
              </button>
            </form>
          )}

          <div className="forgot-security-note">
            <ShieldCheck size={18} />
            <span>Your account security is our priority.</span>
          </div>

          <div className="forgot-footer">
            <Compass size={15} />
            Prakriti · Discover Incredible India
          </div>

        </div>
      </div>
    </div>
  );
}
