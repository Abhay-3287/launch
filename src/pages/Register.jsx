
import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";

import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  MapPin,
  ShieldCheck,
  Headphones,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Check,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import "./Register.css";
import registerImg from "../assets/golden-temple.png";

function Register() {
  const navigate = useNavigate();
  const location = useLocation();

  const { sendOTP, verifyOTP, googleLogin  } = useAuth();

  // Registration steps
  const [currentStep, setCurrentStep] = useState("FORM");

  // Visibility states
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Form fields
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });

  // Field touch state
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    phone: false,
    password: false,
    confirmPassword: false,
  });

  // OTP states
  const [otpValues, setOtpValues] = useState([
    "", "", "", "", "", "",
  ]);

  const [resendTimer, setResendTimer] = useState(60);
  const [otpError, setOtpError] = useState("");
  const [otpSuccessMsg, setOtpSuccessMsg] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSendingOtp, setIsSendingOtp] = useState(false);

  const otpInputRefs = useRef([]);

  // General error
  const [formError, setFormError] = useState("");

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
      setFormError(error.message || "Google registration failed.");
    }
  };

  // =========================
  // VALIDATION
  // =========================

  const validateName = (name) => {
    const trimmed = name.trim();

    if (!trimmed) return "Full Name is required.";
    if (trimmed.length < 3) {
      return "Name must be at least 3 characters.";
    }

    if (!/^[a-zA-Z\s]{3,50}$/.test(trimmed)) {
      return "Name can only contain alphabets and spaces.";
    }

    return "";
  };

  const validateEmail = (email) => {
    const trimmed = email.trim();

    if (!trimmed) return "Email address is required.";

    const emailRegex =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailRegex.test(trimmed)) {
      return "Please enter a valid email address.";
    }

    return "";
  };

  const validatePhone = (phone) => {
    const digitsOnly = phone.replace(/\D/g, "");

    if (!digitsOnly) return "Phone number is required.";

    if (digitsOnly.length !== 10) {
      return "Phone number must be exactly 10 digits.";
    }

    if (!/^[6-9]\d{9}$/.test(digitsOnly)) {
      return "Enter a valid Indian mobile number.";
    }

    return "";
  };

  const evaluatePassword = (password) => {
    const checks = {
      length: password.length >= 8,
      hasUpper: /[A-Z]/.test(password),
      hasLower: /[a-z]/.test(password),
      hasNumber: /[0-9]/.test(password),
      hasSpecial: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(
        password
      ),
    };

    const passedCount = Object.values(checks).filter(Boolean).length;

    let score = "weak";
    let scoreLabel = "Weak";
    let scorePercent = 25;

    if (passedCount === 3) {
      score = "fair";
      scoreLabel = "Fair";
      scorePercent = 55;
    } else if (passedCount === 4) {
      score = "good";
      scoreLabel = "Good";
      scorePercent = 80;
    } else if (passedCount === 5) {
      score = "strong";
      scoreLabel = "Strong & Secure";
      scorePercent = 100;
    }

    return {
      checks,
      passedCount,
      score,
      scoreLabel,
      scorePercent,
    };
  };

  const passwordValidation = evaluatePassword(formData.password);

  const validateConfirmPassword = (confirmPassword, password) => {
    if (!confirmPassword) return "Please confirm your password.";

    if (confirmPassword !== password) {
      return "Passwords do not match.";
    }

    return "";
  };

  const fieldErrors = {
    name: touched.name ? validateName(formData.name) : "",
    email: touched.email ? validateEmail(formData.email) : "",
    phone: touched.phone ? validatePhone(formData.phone) : "",
    password:
      touched.password && passwordValidation.passedCount < 5
        ? "Password must contain uppercase, lowercase, numbers, special character, and 8+ characters."
        : "",
    confirmPassword: touched.confirmPassword
      ? validateConfirmPassword(
          formData.confirmPassword,
          formData.password
        )
      : "",
  };

  const isFormValid =
    !validateName(formData.name) &&
    !validateEmail(formData.email) &&
    !validatePhone(formData.phone) &&
    passwordValidation.passedCount === 5 &&
    formData.password === formData.confirmPassword &&
    !!formData.terms;

  // =========================
  // FORM HANDLERS
  // =========================

  const handleBlur = (field) => {
    setTouched((prev) => ({
      ...prev,
      [field]: true,
    }));
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setFormError("");
  };

  // =========================
  // REAL BACKEND EMAIL OTP
  // =========================

  const triggerOtpGeneration = async () => {
    setIsSendingOtp(true);
    setFormError("");
    setOtpError("");
    setOtpSuccessMsg("");

    try {
      await sendOTP({
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        password: formData.password,
      });

      setOtpValues(["", "", "", "", "", ""]);
      setResendTimer(60);

      setOtpSuccessMsg(
        `A 6-digit OTP has been sent to ${formData.email.trim().toLowerCase()}. Please check your inbox or spam folder.`
      );

      setCurrentStep("OTP");

      setTimeout(() => {
        otpInputRefs.current[0]?.focus();
      }, 200);
    } catch (error) {
      setFormError(
        error.message || "Unable to send OTP. Please try again."
      );
    } finally {
      setIsSendingOtp(false);
    }
  };

  // Registration form submit
  const handleInitiateOtp = async (e) => {
    e.preventDefault();

    setTouched({
      name: true,
      email: true,
      phone: true,
      password: true,
      confirmPassword: true,
    });

    const nameErr = validateName(formData.name);
    const emailErr = validateEmail(formData.email);
    const phoneErr = validatePhone(formData.phone);

    const confirmErr = validateConfirmPassword(
      formData.confirmPassword,
      formData.password
    );

    if (nameErr || emailErr || phoneErr || confirmErr) {
      setFormError(
        nameErr || emailErr || phoneErr || confirmErr
      );
      return;
    }

    if (passwordValidation.passedCount < 5) {
      setFormError(
        "Password must contain at least 8 characters, uppercase, lowercase, number, and a special character."
      );
      return;
    }

    if (!formData.terms) {
      setFormError(
        "Please agree to the Terms & Conditions to proceed."
      );
      return;
    }

    await triggerOtpGeneration();
  };

  // =========================
  // OTP INPUT HANDLERS
  // =========================

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;

    const newValues = [...otpValues];
    newValues[index] = value.slice(-1);

    setOtpValues(newValues);
    setOtpError("");

    if (value && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (
      e.key === "Backspace" &&
      !otpValues[index] &&
      index > 0
    ) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();

    const pastedData = e.clipboardData
      .getData("text/plain")
      .trim()
      .replace(/\D/g, "")
      .slice(0, 6);

    if (!pastedData) return;

    const newValues = [...otpValues];

    for (let i = 0; i < 6; i++) {
      newValues[i] = pastedData[i] || "";
    }

    setOtpValues(newValues);
    setOtpError("");

    const focusIndex = Math.min(pastedData.length, 5);
    otpInputRefs.current[focusIndex]?.focus();
  };

  // =========================
  // RESEND OTP TIMER
  // =========================

  useEffect(() => {
    if (currentStep !== "OTP" || resendTimer <= 0) {
      return;
    }

    const interval = setInterval(() => {
      setResendTimer((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(interval);
  }, [currentStep, resendTimer]);

  const handleResendOtp = async () => {
    if (resendTimer > 0 || isSendingOtp) return;

    await triggerOtpGeneration();
  };

  // =========================
  // VERIFY REAL BACKEND OTP
  // =========================

  const handleVerifyOtp = async (e) => {

    e.preventDefault();

    const enteredOtp = otpValues.join("");

    if (enteredOtp.length !== 6) {
      setOtpError("Please enter all 6 digits of the OTP.");
      return;
    }

    setIsVerifying(true);
    setOtpError("");
    setOtpSuccessMsg("");

    try {
      await verifyOTP({
        email: formData.email.trim().toLowerCase(),
        otp: enteredOtp,
      });

      setCurrentStep("SUCCESS");

      setTimeout(() => {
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
      }, 1800);
    } catch (error) {
      setOtpError(
        error.message || "OTP verification failed. Please try again."
      );
    } finally {
      setIsVerifying(false);
    }
  };

  // =========================
  // UI
  // =========================

  return (
    <div className="register-page">

      {/* LEFT FORM SECTION */}
      <div className="register-form-section">

        <Link to="/" className="register-brand">
          <div className="register-logo">P</div>
          <div>
            <h2>Prakriti</h2>
            <span>Discover Incredible India</span>
          </div>
        </Link>

        

        <div className="register-content">

          {/* =========================
              STEP 1: REGISTRATION FORM
          ========================= */}

          {currentStep === "FORM" && (
            <>
              <div className="register-heading">
                <h1>
                  Create Your Account
                  <span>✦</span>
                </h1>

                <p>
                  Join <strong>Prakriti</strong> with verified credentials
                  and explore the true wonders of India.
                </p>
              </div>

              <form onSubmit={handleInitiateOtp} noValidate>

                {/* FULL NAME */}
                <div className="form-group">
                  <div className="label-row">
                    <label>Full Name</label>
                    <span className="required-star">*</span>
                  </div>

                  <div
                    className={`input-wrapper ${
                      fieldErrors.name
                        ? "error"
                        : touched.name && formData.name
                        ? "valid"
                        : ""
                    }`}
                  >
                    <User size={19} />

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={() => handleBlur("name")}
                      placeholder="e.g., Manas Sharma"
                      autoComplete="name"
                    />

                    {touched.name &&
                      !fieldErrors.name &&
                      formData.name && (
                        <CheckCircle2
                          size={16}
                          className="valid-tick"
                        />
                      )}
                  </div>

                  {fieldErrors.name && (
                    <span className="field-error-msg">
                      <AlertCircle size={13} />
                      {fieldErrors.name}
                    </span>
                  )}
                </div>

                {/* EMAIL */}
                <div className="form-group">
                  <div className="label-row">
                    <label>Email Address (Gmail / Corporate)</label>
                    <span className="required-star">*</span>
                  </div>

                  <div
                    className={`input-wrapper ${
                      fieldErrors.email
                        ? "error"
                        : touched.email && formData.email
                        ? "valid"
                        : ""
                    }`}
                  >
                    <Mail size={19} />

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={() => handleBlur("email")}
                      placeholder="yourname@gmail.com"
                      autoComplete="email"
                    />

                    {touched.email &&
                      !fieldErrors.email &&
                      formData.email && (
                        <CheckCircle2
                          size={16}
                          className="valid-tick"
                        />
                      )}
                  </div>

                  {fieldErrors.email && (
                    <span className="field-error-msg">
                      <AlertCircle size={13} />
                      {fieldErrors.email}
                    </span>
                  )}
                </div>

                {/* PHONE */}
                <div className="form-group">
                  <div className="label-row">
                    <label>Mobile Number</label>
                    <span className="required-star">*</span>
                  </div>

                  <div
                    className={`input-wrapper phone-wrapper ${
                      fieldErrors.phone
                        ? "error"
                        : touched.phone && formData.phone
                        ? "valid"
                        : ""
                    }`}
                  >
                    <div className="country-prefix">
                      <span className="flag-icon">🇮🇳</span>
                      <span>+91</span>
                    </div>

                    <Phone
                      size={17}
                      className="phone-icon-inner"
                    />

                    <input
                      type="tel"
                      name="phone"
                      maxLength="10"
                      value={formData.phone}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "");

                        setFormData((prev) => ({
                          ...prev,
                          phone: val,
                        }));

                        setFormError("");
                      }}
                      onBlur={() => handleBlur("phone")}
                      placeholder="9876543210"
                      autoComplete="tel"
                    />

                    {touched.phone &&
                      !fieldErrors.phone &&
                      formData.phone && (
                        <CheckCircle2
                          size={16}
                          className="valid-tick"
                        />
                      )}
                  </div>

                  {fieldErrors.phone && (
                    <span className="field-error-msg">
                      <AlertCircle size={13} />
                      {fieldErrors.phone}
                    </span>
                  )}
                </div>

                {/* PASSWORD */}
                <div className="form-group">
                  <div className="label-row">
                    <label>Secure Password</label>
                    <span className="required-star">*</span>
                  </div>

                  <div
                    className={`input-wrapper ${
                      fieldErrors.password
                        ? "error"
                        : touched.password &&
                          passwordValidation.passedCount === 5
                        ? "valid"
                        : ""
                    }`}
                  >
                    <Lock size={19} />

                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      onBlur={() => handleBlur("password")}
                      placeholder="At least 8 characters"
                      autoComplete="new-password"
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
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>

                  {formData.password && (
                    <div className="password-security-meter">
                      <div className="meter-header">
                        <span>Strength:</span>
                        <strong
                          className={`strength-tag ${passwordValidation.score}`}
                        >
                          {passwordValidation.scoreLabel}
                        </strong>
                      </div>

                      <div className="strength-track">
                        <div
                          className={`strength-bar ${passwordValidation.score}`}
                          style={{
                            width: `${passwordValidation.scorePercent}%`,
                          }}
                        ></div>
                      </div>

                      <div className="password-rules-pills">
                        <span
                          className={`rule-pill ${
                            passwordValidation.checks.length ? "met" : ""
                          }`}
                        >
                          {passwordValidation.checks.length ? <Check size={11} /> : "•"}
                          8+ chars
                        </span>

                        <span
                          className={`rule-pill ${
                            passwordValidation.checks.hasUpper ? "met" : ""
                          }`}
                        >
                          {passwordValidation.checks.hasUpper ? <Check size={11} /> : "•"}
                          Uppercase
                        </span>

                        <span
                          className={`rule-pill ${
                            passwordValidation.checks.hasLower ? "met" : ""
                          }`}
                        >
                          {passwordValidation.checks.hasLower ? <Check size={11} /> : "•"}
                          Lowercase
                        </span>

                        <span
                          className={`rule-pill ${
                            passwordValidation.checks.hasNumber ? "met" : ""
                          }`}
                        >
                          {passwordValidation.checks.hasNumber ? <Check size={11} /> : "•"}
                          Number
                        </span>

                        <span
                          className={`rule-pill ${
                            passwordValidation.checks.hasSpecial ? "met" : ""
                          }`}
                        >
                          {passwordValidation.checks.hasSpecial ? <Check size={11} /> : "•"}
                          Special (!@#$)
                        </span>
                      </div>
                    </div>
                  )}

                  {fieldErrors.password && (
                    <span className="field-error-msg">
                      <AlertCircle size={13} />
                      {fieldErrors.password}
                    </span>
                  )}
                </div>

                {/* CONFIRM PASSWORD */}
                <div className="form-group">
                  <div className="label-row">
                    <label>Confirm Password</label>
                    <span className="required-star">*</span>
                  </div>

                  <div
                    className={`input-wrapper ${
                      fieldErrors.confirmPassword
                        ? "error"
                        : touched.confirmPassword &&
                          formData.confirmPassword &&
                          formData.password === formData.confirmPassword
                        ? "valid"
                        : ""
                    }`}
                  >
                    <Lock size={19} />

                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      onBlur={() => handleBlur("confirmPassword")}
                      placeholder="Repeat password"
                      autoComplete="new-password"
                    />

                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() =>
                        setShowConfirmPassword((prev) => !prev)
                      }
                      aria-label="Toggle confirm password visibility"
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>

                  {fieldErrors.confirmPassword ? (
                    <span className="field-error-msg">
                      <AlertCircle size={13} />
                      {fieldErrors.confirmPassword}
                    </span>
                  ) : (
                    touched.confirmPassword &&
                    formData.confirmPassword &&
                    formData.password === formData.confirmPassword && (
                      <span className="field-success-msg">
                        <CheckCircle2 size={13} />
                        Passwords match perfectly.
                      </span>
                    )
                  )}
                </div>

                {/* EMAIL OTP INFORMATION */}
                <div className="otp-channel-section">
                  <label className="channel-title">
                    <Mail size={15} />
                    OTP Verification
                  </label>

                  <div className="channel-options">
                    <div className="channel-btn selected">
                      <Mail size={16} />

                      <div>
                        <strong>Email Verification</strong>
                        <small>
                          {formData.email || "Enter your email address"}
                        </small>
                      </div>
                    </div>
                  </div>
                </div>

                {/* TERMS */}
                <label className="terms-row">
                  <input
                    type="checkbox"
                    name="terms"
                    checked={formData.terms}
                    onChange={handleChange}
                  />

                  <span>
                    I agree to the{" "}
                    <Link to="/terms">Terms & Conditions</Link>
                    {" "}and{" "}
                    <Link to="/privacy">Privacy Policy</Link>.
                  </span>
                </label>

                {/* FORM ERROR */}
                {formError && (
                  <div className="register-error">
                    <span>
                      <AlertCircle size={15} />
                      {formError}
                    </span>
                  </div>
                )}

                {/* SUBMIT */}
                <button
                  type="submit"
                  disabled={isSendingOtp}
                  className={`create-account-btn ${
                    isFormValid ? "ready" : ""
                  }`}
                >
                  <span>
                    {isSendingOtp
                      ? "Sending OTP..."
                      : "Proceed to OTP Verification"}
                  </span>

                  {isSendingOtp ? (
                    <RefreshCw
                      size={19}
                      className="spin-icon"
                    />
                  ) : (
                    <ArrowRight size={19} />
                  )}
                </button>
              </form>

              <div className="or-divider">
                <span></span>
                <p>or sign up with</p>
                <span></span>
              </div>

              <div className="social-register">
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={() => setFormError("Google registration was unsuccessful.")}
                  text="signup_with"
                  shape="rectangular"
                  width="280"
                />

                <button type="button">
                  <span className="facebook-icon">f</span>
                  Facebook
                </button>
              </div>

              <div className="login-link">
                Already have an account? <Link to="/login">Login</Link>
              </div>
            </>
          )}

          {/* =========================
              STEP 2: OTP VERIFICATION
          ========================= */}

          {currentStep === "OTP" && (
            <div className="otp-verification-wrapper">

              <button
                type="button"
                className="otp-back-link"
                onClick={() => setCurrentStep("FORM")}
              >
                <ArrowLeft size={16} />
                Edit Details
              </button>

              <div className="otp-header">
                <div className="otp-icon-bubble">
                  <ShieldCheck size={32} />
                </div>

                <h2>Security Verification</h2>

                <p>
                  We have sent a 6-digit one-time password (OTP)
                  to your email address:
                </p>

                <div className="otp-target-badge">
                  <Mail size={15} />
                  <span>{formData.email}</span>
                </div>
              </div>

              {/* REAL EMAIL OTP MESSAGE */}
              <div className="otp-simulation-alert">
                <div className="simulation-content">
                  <div className="simulation-title">
                    <ShieldCheck
                      size={16}
                      className="sparkle-icon"
                    />
                    <span>Prakriti Email Verification</span>
                  </div>

                  <p>
                    Please check your email inbox or spam folder
                    for your 6-digit OTP.
                  </p>
                </div>
              </div>

              <form
                onSubmit={handleVerifyOtp}
                noValidate
                className="otp-form"
              >
                {/* OTP INPUTS */}
                <div
                  className="otp-inputs-grid"
                  onPaste={handleOtpPaste}
                >
                  {otpValues.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => {
                        otpInputRefs.current[idx] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength="1"
                      className={`otp-digit-box ${
                        digit ? "filled" : ""
                      }`}
                      value={digit}
                      onChange={(e) =>
                        handleOtpChange(idx, e.target.value)
                      }
                      onKeyDown={(e) =>
                        handleOtpKeyDown(idx, e)
                      }
                      autoComplete="one-time-code"
                    />
                  ))}
                </div>

                {/* OTP ERROR */}
                {otpError && (
                  <div className="otp-error-banner">
                    <AlertCircle size={15} />
                    <span>{otpError}</span>
                  </div>
                )}

                {/* OTP SUCCESS MESSAGE */}
                {otpSuccessMsg && !otpError && (
                  <div className="otp-info-msg">
                    <CheckCircle2 size={14} />
                    <span>{otpSuccessMsg}</span>
                  </div>
                )}

                {/* RESEND */}
                <div className="otp-resend-row">
                  {resendTimer > 0 ? (
                    <span className="resend-countdown">
                      Resend code in{" "}
                      <strong>{resendTimer}s</strong>
                    </span>
                  ) : (
                    <button
                      type="button"
                      className="resend-active-btn"
                      onClick={handleResendOtp}
                      disabled={isSendingOtp}
                    >
                      <RefreshCw size={14} />
                      {isSendingOtp ? "Sending..." : "Resend OTP Code"}
                    </button>
                  )}
                </div>

                {/* VERIFY */}
                <button
                  type="submit"
                  disabled={
                    isVerifying ||
                    otpValues.join("").length !== 6
                  }
                  className="verify-otp-btn"
                >
                  {isVerifying ? (
                    <span>Verifying...</span>
                  ) : (
                    <>
                      <span>Verify & Complete Registration</span>
                      <ShieldCheck size={19} />
                    </>
                  )}
                </button>
              </form>

              <div className="security-guarantee">
                <ShieldCheck size={14} />
                <span>
                  Secure Email Verification
                </span>
              </div>
            </div>
          )}

          {/* =========================
              STEP 3: SUCCESS
          ========================= */}

          {currentStep === "SUCCESS" && (
            <div className="registration-success-card">
              <div className="success-icon-animation">
                <CheckCircle2 size={64} />
              </div>

              <h2>Account Verified!</h2>

              <p>
                Welcome to <strong>Prakriti</strong>,{" "}
                <strong>{formData.name}</strong>. Your profile is
                securely registered and authenticated.
              </p>

              <div className="redirecting-indicator">
                <RefreshCw
                  size={18}
                  className="spin-icon"
                />
                <span>
                  Redirecting to your travel dashboard...
                </span>
              </div>
            </div>
          )}

        </div>

        {/* BOTTOM DECORATION */}
        <div className="form-decoration">
          <span>⌘</span>
          <span>⌘</span>
          <span>⌘</span>
        </div>
      </div>

      {/* RIGHT IMAGE SECTION */}
      <div className="register-image-section">
        <img
          src={registerImg}
          alt="Beautiful Indian heritage"
        />

        <div className="image-overlay"></div>

        <div className="image-content">
          <span className="image-small-title">
            EXPLORE • EXPERIENCE • REMEMBER
          </span>

          <h2>
            Your Journey
            <br />
            Starts <span>Here</span>
          </h2>

          <div className="image-line"></div>

          <p>
            Create an account and unlock
            <br />
            unique travel experiences
            <br />
            across India.
          </p>

          <div className="register-stats">
            <div className="register-stat">
              <MapPin size={28} />
              <div>
                <strong>500+</strong>
                <span>Destinations</span>
              </div>
            </div>

            <div className="register-stat">
              <ShieldCheck size={28} />
              <div>
                <strong>100%</strong>
                <span>Verified & Secure</span>
              </div>
            </div>

            <div className="register-stat">
              <Headphones size={28} />
              <div>
                <strong>24/7</strong>
                <span>Travel Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Register;


// ----------------------------------------------------------------------------
// import { useState, useEffect, useRef } from "react";
// import { Link, useNavigate, useLocation } from "react-router-dom";

// import {
//   User,
//   Mail,
//   Phone,
//   Lock,
//   Eye,
//   EyeOff,
//   ArrowRight,
//   ArrowLeft,
//   MapPin,
//   ShieldCheck,
//   Headphones,
//   CheckCircle2,
//   AlertCircle,
//   RefreshCw,
//   Check,
// } from "lucide-react";

// import { useAuth } from "../context/AuthContext";
// import "./Register.css";
// import registerImg from "../assets/golden-temple.png";
// function Register() {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { sendOTP, verifyOTP } = useAuth();

//   // Step state: "FORM" -> "OTP" -> "SUCCESS"
//   const [currentStep, setCurrentStep] = useState("FORM");

//   // Visibility states
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   // Form Fields
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     password: "",
//     confirmPassword: "",
//     terms: false,
//   });

//   // Track field touch state for live validation
//   const [touched, setTouched] = useState({
//     name: false,
//     email: false,
//     phone: false,
//     password: false,
//     confirmPassword: false,
//   });

//   // OTP Target Channel: "email" | "phone"
//   const [otpChannel, setOtpChannel] = useState("email");

//   // OTP State
//   const [generatedOtp, setGeneratedOtp] = useState("");
//   const [otpExpiry, setOtpExpiry] = useState(null);
//   const [otpValues, setOtpValues] = useState(["", "", "", "", "", ""]);
//   const [resendTimer, setResendTimer] = useState(60);
//   const [otpAttemptsLeft, setOtpAttemptsLeft] = useState(5);
//   const [otpError, setOtpError] = useState("");
//   const [otpSuccessMsg, setOtpSuccessMsg] = useState("");
//   const [isVerifying, setIsVerifying] = useState(false);

//   // Refs for OTP input auto-focus
//   const otpInputRefs = useRef([]);

//   // General error state
//   const [formError, setFormError] = useState("");
//   const [isAccountExists, setIsAccountExists] = useState(false);

//   // =========================================================================
//   // AUTHENTICATION & VALIDATION HELPERS
//   // =========================================================================

//   // Full Name: Authentic, alphabets & spaces only, 3 to 50 chars
//   const validateName = (name) => {
//     const trimmed = name.trim();
//     if (!trimmed) return "Full Name is required.";
//     if (trimmed.length < 3) return "Name must be at least 3 characters.";
//     if (!/^[a-zA-Z\s]{3,50}$/.test(trimmed)) {
//       return "Name can only contain alphabets and spaces (no numbers or symbols).";
//     }
//     return "";
//   };

//   // Email: Standard RFC valid format
//   const validateEmail = (email) => {
//     const trimmed = email.trim();
//     if (!trimmed) return "Email address is required.";
//     const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
//     if (!emailRegex.test(trimmed)) {
//       return "Please enter a valid, authentic email address (e.g., yourname@domain.com).";
//     }
//     return "";
//   };

//   // Phone Number: Authentic 10-digit Indian Mobile Number
//   const validatePhone = (phone) => {
//     const trimmed = phone.trim();
//     if (!trimmed) return "Phone number is required for OTP security.";
//     const digitsOnly = trimmed.replace(/\D/g, "");
//     if (digitsOnly.length !== 10) {
//       return "Phone number must be exactly 10 digits.";
//     }
//     if (!/^[6-9]\d{9}$/.test(digitsOnly)) {
//       return "Please enter a valid Indian mobile number starting with 6, 7, 8, or 9.";
//     }
//     return "";
//   };

//   // Password Strength Evaluation
//   const evaluatePassword = (password) => {
//     const checks = {
//       length: password.length >= 8,
//       hasUpper: /[A-Z]/.test(password),
//       hasLower: /[a-z]/.test(password),
//       hasNumber: /[0-9]/.test(password),
//       hasSpecial: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password),
//     };

//     const passedCount = Object.values(checks).filter(Boolean).length;
//     let score = "weak";
//     let scoreLabel = "Weak";
//     let scorePercent = 20;

//     if (passedCount <= 2) {
//       score = "weak";
//       scoreLabel = "Weak";
//       scorePercent = 25;
//     } else if (passedCount === 3) {
//       score = "fair";
//       scoreLabel = "Fair";
//       scorePercent = 55;
//     } else if (passedCount === 4) {
//       score = "good";
//       scoreLabel = "Good";
//       scorePercent = 80;
//     } else if (passedCount === 5) {
//       score = "strong";
//       scoreLabel = "Strong & Secure";
//       scorePercent = 100;
//     }

//     return { checks, passedCount, score, scoreLabel, scorePercent };
//   };

//   const passwordValidation = evaluatePassword(formData.password);

//   // Confirm Password Check
//   const validateConfirmPassword = (confirmPassword, password) => {
//     if (!confirmPassword) return "Please confirm your password.";
//     if (confirmPassword !== password) return "Passwords do not match.";
//     return "";
//   };

//   // Real-time Errors
//   const fieldErrors = {
//     name: touched.name ? validateName(formData.name) : "",
//     email: touched.email ? validateEmail(formData.email) : "",
//     phone: touched.phone ? validatePhone(formData.phone) : "",
//     password:
//       touched.password && formData.password.length < 8
//         ? "Password must be at least 8 characters with letters, numbers & symbols."
//         : "",
//     confirmPassword: touched.confirmPassword
//       ? validateConfirmPassword(formData.confirmPassword, formData.password)
//       : "",
//   };

//   // Overall validity check
//   const isFormValid =
//     !validateName(formData.name) &&
//     !validateEmail(formData.email) &&
//     !validatePhone(formData.phone) &&
//     passwordValidation.passedCount >= 4 &&
//     formData.password === formData.confirmPassword &&
//     formData.terms;

//   // =========================================================================
//   // HANDLERS
//   // =========================================================================

//   const handleBlur = (field) => {
//     setTouched((prev) => ({ ...prev, [field]: true }));
//   };

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));

//     setFormError("");
//     setIsAccountExists(false);
//   };

//   // Generate & Dispatch Secure 6-Digit OTP
//   const triggerOtpGeneration = (targetChannel = otpChannel) => {
//     // Generate secure 6-digit numeric OTP
//     const code = Math.floor(100000 + Math.random() * 900000).toString();
//     const expiry = Date.now() + 5 * 60 * 1000; // 5 mins validity

//     setGeneratedOtp(code);
//     setOtpExpiry(expiry);
//     setOtpValues(["", "", "", "", "", ""]);
//     setOtpError("");
//     setOtpAttemptsLeft(5);
//     setResendTimer(60);

//     const targetDesc =
//       targetChannel === "email"
//         ? formData.email
//         : `+91 ${formData.phone.replace(/\D/g, "")}`;

//     setOtpSuccessMsg(
//       `Secure 6-digit verification code sent to ${targetDesc}.`
//     );

//     // Auto-focus first input box after step transition
//     setTimeout(() => {
//       otpInputRefs.current[0]?.focus();
//     }, 150);
//   };

//   // Handle Form Submit (Step 1 -> Step 2)
//   const handleInitiateOtp = (e) => {
//     e.preventDefault();

//     // Mark all as touched
//     setTouched({
//       name: true,
//       email: true,
//       phone: true,
//       password: true,
//       confirmPassword: true,
//     });

//     const nameErr = validateName(formData.name);
//     const emailErr = validateEmail(formData.email);
//     const phoneErr = validatePhone(formData.phone);
//     const confirmErr = validateConfirmPassword(
//       formData.confirmPassword,
//       formData.password
//     );

//     if (nameErr || emailErr || phoneErr || confirmErr) {
//       setFormError(nameErr || emailErr || phoneErr || confirmErr);
//       return;
//     }

//     if (passwordValidation.passedCount < 4) {
//       setFormError(
//         "Please create a stronger password (must meet at least 4 security requirements)."
//       );
//       return;
//     }

//     if (!formData.terms) {
//       setFormError("Please agree to the Terms & Conditions to proceed.");
//       return;
//     }

//     // Check if user already exists
//     if (checkUserExists && checkUserExists(formData.email, formData.phone)) {
//       setFormError("An account with this email or phone number already exists.");
//       setIsAccountExists(true);
//       return;
//     }

//     // All authentic details verified -> Send OTP & switch to OTP step
//     setCurrentStep("OTP");
//     triggerOtpGeneration(otpChannel);
//   };

//   // =========================================================================
//   // OTP INPUT CONTROLS
//   // =========================================================================

//   // Handle single digit input
//   const handleOtpChange = (index, value) => {
//     if (!/^\d*$/.test(value)) return;

//     const newValues = [...otpValues];
//     // Take only the last entered digit
//     newValues[index] = value.slice(-1);
//     setOtpValues(newValues);
//     setOtpError("");

//     // Move to next input if digit entered
//     if (value && index < 5) {
//       otpInputRefs.current[index + 1]?.focus();
//     }
//   };

//   // Handle backspace navigation
//   const handleOtpKeyDown = (index, e) => {
//     if (e.key === "Backspace" && !otpValues[index] && index > 0) {
//       otpInputRefs.current[index - 1]?.focus();
//     }
//   };

//   // Handle Paste (auto-fills all 6 digits)
//   const handleOtpPaste = (e) => {
//     e.preventDefault();
//     const pastedData = e.clipboardData
//       .getData("text/plain")
//       .trim()
//       .replace(/\D/g, "")
//       .slice(0, 6);

//     if (pastedData.length > 0) {
//       const newValues = [...otpValues];
//       for (let i = 0; i < 6; i++) {
//         newValues[i] = pastedData[i] || "";
//       }
//       setOtpValues(newValues);
//       setOtpError("");
//       const focusIndex = Math.min(pastedData.length, 5);
//       otpInputRefs.current[focusIndex]?.focus();
//     }
//   };

//   // Quick fill helper for simulated OTP
//   const handleQuickFillOtp = () => {
//     if (!generatedOtp) return;
//     const digits = generatedOtp.split("");
//     setOtpValues(digits);
//     setOtpError("");
//     otpInputRefs.current[5]?.focus();
//   };

//   // Countdown timer for Resend OTP
//   useEffect(() => {
//     let interval = null;
//     if (currentStep === "OTP" && resendTimer > 0) {
//       interval = setInterval(() => {
//         setResendTimer((prev) => prev - 1);
//       }, 1000);
//     }
//     return () => clearInterval(interval);
//   }, [currentStep, resendTimer]);

//   // Resend OTP handler
//   const handleResendOtp = () => {
//     if (resendTimer > 0) return;
//     triggerOtpGeneration(otpChannel);
//   };

//   // Verify OTP and complete registration
//   const handleVerifyOtp = (e) => {
//     e.preventDefault();
//     const enteredOtp = otpValues.join("");

//     if (enteredOtp.length !== 6) {
//       setOtpError("Please enter all 6 digits of the verification code.");
//       return;
//     }

//     // Check expiration
//     if (Date.now() > otpExpiry) {
//       setOtpError("Verification code has expired. Please request a new OTP.");
//       return;
//     }

//     setIsVerifying(true);

//     // Verify OTP match
//     if (enteredOtp !== generatedOtp) {
//       const remaining = otpAttemptsLeft - 1;
//       setOtpAttemptsLeft(remaining);
//       setIsVerifying(false);

//       if (remaining <= 0) {
//         setOtpError("Maximum attempts reached. Please request a new OTP.");
//         setGeneratedOtp("");
//       } else {
//         setOtpError(`Incorrect OTP code. ${remaining} attempt${remaining > 1 ? "s" : ""} remaining.`);
//       }
//       return;
//     }

//     // OTP Verified successfully! Register user
//     setTimeout(() => {
//       const result = register({
//         name: formData.name.trim(),
//         email: formData.email.trim().toLowerCase(),
//         phone: formData.phone.trim(),
//         password: formData.password,
//       });

//       setIsVerifying(false);

//       if (!result.success) {
//         setOtpError(result.message || "Registration failed. Please try again.");
//         return;
//       }

//       // Success screen
//       setCurrentStep("SUCCESS");

//       // Redirect after brief celebration
//       setTimeout(() => {
//         const destinationPath =
//           location.state?.from?.pathname || location.state?.from || "/home";
//         const destinationState =
//           location.state?.from?.state || location.state?.state;

//         navigate(destinationPath, { state: destinationState, replace: true });
//       }, 1800);
//     }, 600);
//   };

//   return (
//     <div className="register-page">
//       {/* LEFT SIDE FORM CONTAINER */}
//       <div className="register-form-section">
//         {/* BRAND LOGO */}
//         <Link to="/" className="register-brand">
//           <div className="register-logo">P</div>
//           <div>
//             <h2>Prakriti</h2>
//             <span>Discover Incredible India</span>
//           </div>
//         </Link>

//         {/* STEP PROGRESS INDICATOR */}
//         <div className="register-steps-bar">
//           <div className={`step-badge ${currentStep === "FORM" ? "active" : "completed"}`}>
//             <span className="step-num">{currentStep !== "FORM" ? <Check size={14} /> : "1"}</span>
//             <span className="step-label">Authentic Details</span>
//           </div>

//           <div className={`step-connector ${currentStep !== "FORM" ? "active" : ""}`}></div>

//           <div className={`step-badge ${currentStep === "OTP" ? "active" : currentStep === "SUCCESS" ? "completed" : ""}`}>
//             <span className="step-num">{currentStep === "SUCCESS" ? <Check size={14} /> : "2"}</span>
//             <span className="step-label">OTP Verification</span>
//           </div>
//         </div>

//         {/* MAIN CONTENT AREA */}
//         <div className="register-content">
//           {/* =========================================================
//               STEP 1: AUTHENTIC REGISTRATION FORM
//           ========================================================= */}
//           {currentStep === "FORM" && (
//             <>
//               <div className="register-heading">
//                 <h1>
//                   Create Your Account
//                   <span>âœ¦</span>
//                 </h1>
//                 <p>
//                   Join <strong>Prakriti</strong> with verified credentials and
//                   explore the true wonders of India.
//                 </p>
//               </div>

//               <form onSubmit={handleInitiateOtp} noValidate>
//                 {/* FULL NAME */}
//                 <div className="form-group">
//                   <div className="label-row">
//                     <label>Full Name</label>
//                     <span className="required-star">*</span>
//                   </div>
//                   <div
//                     className={`input-wrapper ${
//                       fieldErrors.name ? "error" : touched.name && formData.name ? "valid" : ""
//                     }`}
//                   >
//                     <User size={19} />
//                     <input
//                       type="text"
//                       name="name"
//                       value={formData.name}
//                       onChange={handleChange}
//                       onBlur={() => handleBlur("name")}
//                       placeholder="e.g., Manas Sharma"
//                       autoComplete="name"
//                     />
//                     {touched.name && !fieldErrors.name && formData.name && (
//                       <CheckCircle2 size={16} className="valid-tick" />
//                     )}
//                   </div>
//                   {fieldErrors.name && (
//                     <span className="field-error-msg">
//                       <AlertCircle size={13} /> {fieldErrors.name}
//                     </span>
//                   )}
//                 </div>

//                 {/* EMAIL ADDRESS */}
//                 <div className="form-group">
//                   <div className="label-row">
//                     <label>Email Address (Gmail / Corporate)</label>
//                     <span className="required-star">*</span>
//                   </div>
//                   <div
//                     className={`input-wrapper ${
//                       fieldErrors.email ? "error" : touched.email && formData.email ? "valid" : ""
//                     }`}
//                   >
//                     <Mail size={19} />
//                     <input
//                       type="email"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       onBlur={() => handleBlur("email")}
//                       placeholder="yourname@gmail.com"
//                       autoComplete="email"
//                     />
//                     {touched.email && !fieldErrors.email && formData.email && (
//                       <CheckCircle2 size={16} className="valid-tick" />
//                     )}
//                   </div>
//                   {fieldErrors.email && (
//                     <span className="field-error-msg">
//                       <AlertCircle size={13} /> {fieldErrors.email}
//                     </span>
//                   )}
//                 </div>

//                 {/* MOBILE NUMBER */}
//                 <div className="form-group">
//                   <div className="label-row">
//                     <label>Mobile Number (For Verification)</label>
//                     <span className="required-star">*</span>
//                   </div>
//                   <div
//                     className={`input-wrapper phone-wrapper ${
//                       fieldErrors.phone ? "error" : touched.phone && formData.phone ? "valid" : ""
//                     }`}
//                   >
//                     <div className="country-prefix">
//                       <span className="flag-icon">ðŸ‡®ðŸ‡³</span>
//                       <span>+91</span>
//                     </div>
//                     <Phone size={17} className="phone-icon-inner" />
//                     <input
//                       type="tel"
//                       name="phone"
//                       maxLength="10"
//                       value={formData.phone}
//                       onChange={(e) => {
//                         const val = e.target.value.replace(/\D/g, "");
//                         setFormData((prev) => ({ ...prev, phone: val }));
//                         setFormError("");
//                       }}
//                       onBlur={() => handleBlur("phone")}
//                       placeholder="9876543210"
//                       autoComplete="tel"
//                     />
//                     {touched.phone && !fieldErrors.phone && formData.phone && (
//                       <CheckCircle2 size={16} className="valid-tick" />
//                     )}
//                   </div>
//                   {fieldErrors.phone && (
//                     <span className="field-error-msg">
//                       <AlertCircle size={13} /> {fieldErrors.phone}
//                     </span>
//                   )}
//                 </div>

//                 {/* PASSWORD */}
//                 <div className="form-group">
//                   <div className="label-row">
//                     <label>Secure Password</label>
//                     <span className="required-star">*</span>
//                   </div>
//                   <div
//                     className={`input-wrapper ${
//                       fieldErrors.password
//                         ? "error"
//                         : touched.password && passwordValidation.passedCount >= 4
//                         ? "valid"
//                         : ""
//                     }`}
//                   >
//                     <Lock size={19} />
//                     <input
//                       type={showPassword ? "text" : "password"}
//                       name="password"
//                       value={formData.password}
//                       onChange={handleChange}
//                       onBlur={() => handleBlur("password")}
//                       placeholder="At least 8 characters"
//                       autoComplete="new-password"
//                     />
//                     <button
//                       type="button"
//                       className="password-toggle"
//                       onClick={() => setShowPassword(!showPassword)}
//                       aria-label="Toggle password visibility"
//                     >
//                       {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//                     </button>
//                   </div>

//                   {/* REAL-TIME PASSWORD STRENGTH METER */}
//                   {formData.password && (
//                     <div className="password-security-meter">
//                       <div className="meter-header">
//                         <span>Strength:</span>
//                         <strong className={`strength-tag ${passwordValidation.score}`}>
//                           {passwordValidation.scoreLabel}
//                         </strong>
//                       </div>
//                       <div className="strength-track">
//                         <div
//                           className={`strength-bar ${passwordValidation.score}`}
//                           style={{ width: `${passwordValidation.scorePercent}%` }}
//                         ></div>
//                       </div>

//                       {/* Password Requirements Checklist */}
//                       <div className="password-rules-pills">
//                         <span className={`rule-pill ${passwordValidation.checks.length ? "met" : ""}`}>
//                           {passwordValidation.checks.length ? <Check size={11} /> : "â€¢"} 8+ chars
//                         </span>
//                         <span className={`rule-pill ${passwordValidation.checks.hasUpper ? "met" : ""}`}>
//                           {passwordValidation.checks.hasUpper ? <Check size={11} /> : "â€¢"} Uppercase
//                         </span>
//                         <span className={`rule-pill ${passwordValidation.checks.hasLower ? "met" : ""}`}>
//                           {passwordValidation.checks.hasLower ? <Check size={11} /> : "â€¢"} Lowercase
//                         </span>
//                         <span className={`rule-pill ${passwordValidation.checks.hasNumber ? "met" : ""}`}>
//                           {passwordValidation.checks.hasNumber ? <Check size={11} /> : "â€¢"} Number
//                         </span>
//                         <span className={`rule-pill ${passwordValidation.checks.hasSpecial ? "met" : ""}`}>
//                           {passwordValidation.checks.hasSpecial ? <Check size={11} /> : "â€¢"} Special (!@#$)
//                         </span>
//                       </div>
//                     </div>
//                   )}

//                   {fieldErrors.password && (
//                     <span className="field-error-msg">
//                       <AlertCircle size={13} /> {fieldErrors.password}
//                     </span>
//                   )}
//                 </div>

//                 {/* CONFIRM PASSWORD */}
//                 <div className="form-group">
//                   <div className="label-row">
//                     <label>Confirm Password</label>
//                     <span className="required-star">*</span>
//                   </div>
//                   <div
//                     className={`input-wrapper ${
//                       fieldErrors.confirmPassword
//                         ? "error"
//                         : touched.confirmPassword &&
//                           formData.confirmPassword &&
//                           formData.password === formData.confirmPassword
//                         ? "valid"
//                         : ""
//                     }`}
//                   >
//                     <Lock size={19} />
//                     <input
//                       type={showConfirmPassword ? "text" : "password"}
//                       name="confirmPassword"
//                       value={formData.confirmPassword}
//                       onChange={handleChange}
//                       onBlur={() => handleBlur("confirmPassword")}
//                       placeholder="Repeat password"
//                       autoComplete="new-password"
//                     />
//                     <button
//                       type="button"
//                       className="password-toggle"
//                       onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                       aria-label="Toggle confirm password visibility"
//                     >
//                       {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//                     </button>
//                   </div>
//                   {fieldErrors.confirmPassword ? (
//                     <span className="field-error-msg">
//                       <AlertCircle size={13} /> {fieldErrors.confirmPassword}
//                     </span>
//                   ) : (
//                     touched.confirmPassword &&
//                     formData.confirmPassword &&
//                     formData.password === formData.confirmPassword && (
//                       <span className="field-success-msg">
//                         <CheckCircle2 size={13} /> Passwords match perfectly.
//                       </span>
//                     )
//                   )}
//                 </div>

//                 {/* OTP DELIVERY CHANNEL SELECTION */}
//                 <div className="otp-channel-section">
//                   <label className="channel-title">
//                     <KeyRound size={15} /> Send OTP Verification To:
//                   </label>
//                   <div className="channel-options">
//                     <button
//                       type="button"
//                       className={`channel-btn ${otpChannel === "email" ? "selected" : ""}`}
//                       onClick={() => setOtpChannel("email")}
//                     >
//                       <Mail size={16} />
//                       <div>
//                         <strong>Gmail / Email</strong>
//                         <small>{formData.email ? formData.email : "Enter your email"}</small>
//                       </div>
//                     </button>

//                     <button
//                       type="button"
//                       className={`channel-btn ${otpChannel === "phone" ? "selected" : ""}`}
//                       onClick={() => setOtpChannel("phone")}
//                     >
//                       <Phone size={16} />
//                       <div>
//                         <strong>Phone Number</strong>
//                         <small>{formData.phone ? `+91 ${formData.phone}` : "Enter 10-digit number"}</small>
//                       </div>
//                     </button>
//                   </div>
//                 </div>

//                 {/* TERMS & CONDITIONS */}
//                 <label className="terms-row">
//                   <input
//                     type="checkbox"
//                     name="terms"
//                     checked={formData.terms}
//                     onChange={handleChange}
//                   />
//                   <span>
//                     I agree to the <Link to="/terms">Terms & Conditions</Link> and{" "}
//                     <Link to="/privacy">Privacy Policy</Link>.
//                   </span>
//                 </label>

//                 {/* GENERAL ERROR / ALREADY EXISTS MESSAGE */}
//                 {formError && (
//                   <div className="register-error">
//                     <span>
//                       <AlertCircle size={15} /> {formError}
//                     </span>
//                     {isAccountExists && (
//                       <button
//                         type="button"
//                         className="error-action-btn"
//                         onClick={() =>
//                           navigate("/login", {
//                             state: {
//                               email: formData.email,
//                               message:
//                                 "Account already exists. Please enter your password to log in.",
//                               from: location.state?.from,
//                             },
//                           })
//                         }
//                       >
//                         Log in with this account â†’
//                       </button>
//                     )}
//                   </div>
//                 )}

//                 {/* SUBMIT BUTTON -> PROCEED TO OTP */}
//                 <button
//                   type="submit"
//                   className={`create-account-btn ${isFormValid ? "ready" : ""}`}
//                 >
//                   <span>Proceed to OTP Verification</span>
//                   <ArrowRight size={19} />
//                 </button>
//               </form>

//               {/* DIVIDER */}
//               <div className="or-divider">
//                 <span></span>
//                 <p>or sign up with</p>
//                 <span></span>
//               </div>

//               {/* SOCIAL SIGNUP */}
//               <div className="social-register">
//                 <button type="button">
//                   <span className="google-icon">G</span>
//                   Google
//                 </button>
//                 <button type="button">
//                   <span className="facebook-icon">f</span>
//                   Facebook
//                 </button>
//               </div>

//               {/* LOGIN LINK */}
//               <div className="login-link">
//                 Already have an account? <Link to="/login">Login</Link>
//               </div>
//             </>
//           )}

//           {/* =========================================================
//               STEP 2: OTP VERIFICATION
//           ========================================================= */}
//           {currentStep === "OTP" && (
//             <div className="otp-verification-wrapper">
//               <button
//                 type="button"
//                 className="otp-back-link"
//                 onClick={() => setCurrentStep("FORM")}
//               >
//                 <ArrowLeft size={16} /> Edit Details
//               </button>

//               <div className="otp-header">
//                 <div className="otp-icon-bubble">
//                   <ShieldCheck size={32} />
//                 </div>
//                 <h2>Security Verification</h2>
//                 <p>
//                   We have dispatched a 6-digit one-time password (OTP) to your{" "}
//                   <strong>
//                     {otpChannel === "email" ? "Email Address" : "Mobile Number"}
//                   </strong>
//                   :
//                 </p>
//                 <div className="otp-target-badge">
//                   {otpChannel === "email" ? (
//                     <>
//                       <Mail size={15} /> <span>{formData.email}</span>
//                     </>
//                   ) : (
//                     <>
//                       <Phone size={15} /> <span>+91 {formData.phone}</span>
//                     </>
//                   )}
//                 </div>
//               </div>

//               {/* SIMULATION ALERT / TESTING HELPER */}
//               <div className="otp-simulation-alert">
//                 <div className="simulation-content">
//                   <div className="simulation-title">
//                     <Sparkles size={16} className="sparkle-icon" />
//                     <span>Prakriti Security Alert (Simulated Delivery)</span>
//                   </div>
//                   <p>
//                     Your verification code is: <strong>{generatedOtp}</strong>
//                   </p>
//                 </div>
//                 <button
//                   type="button"
//                   className="quick-fill-btn"
//                   onClick={handleQuickFillOtp}
//                 >
//                   Auto Fill
//                 </button>
//               </div>

//               <form onSubmit={handleVerifyOtp} noValidate className="otp-form">
//                 {/* 6-DIGIT SEPARATED INPUTS */}
//                 <div className="otp-inputs-grid" onPaste={handleOtpPaste}>
//                   {otpValues.map((digit, idx) => (
//                     <input
//                       key={idx}
//                       ref={(el) => (otpInputRefs.current[idx] = el)}
//                       type="text"
//                       inputMode="numeric"
//                       pattern="[0-9]*"
//                       maxLength="1"
//                       className={`otp-digit-box ${digit ? "filled" : ""}`}
//                       value={digit}
//                       onChange={(e) => handleOtpChange(idx, e.target.value)}
//                       onKeyDown={(e) => handleOtpKeyDown(idx, e)}
//                       autoComplete="one-time-code"
//                     />
//                   ))}
//                 </div>

//                 {/* OTP ERROR MESSAGE */}
//                 {otpError && (
//                   <div className="otp-error-banner">
//                     <AlertCircle size={15} />
//                     <span>{otpError}</span>
//                   </div>
//                 )}

//                 {/* OTP SUCCESS FEEDBACK */}
//                 {otpSuccessMsg && !otpError && (
//                   <div className="otp-info-msg">
//                     <CheckCircle2 size={14} />
//                     <span>{otpSuccessMsg}</span>
//                   </div>
//                 )}

//                 {/* RESEND TIMER & ACTION */}
//                 <div className="otp-resend-row">
//                   {resendTimer > 0 ? (
//                     <span className="resend-countdown">
//                       Resend code in <strong>{resendTimer}s</strong>
//                     </span>
//                   ) : (
//                     <button
//                       type="button"
//                       className="resend-active-btn"
//                       onClick={handleResendOtp}
//                     >
//                       <RefreshCw size={14} /> Resend OTP Code
//                     </button>
//                   )}
//                   <span className="attempts-note">
//                     {otpAttemptsLeft} attempts remaining
//                   </span>
//                 </div>

//                 {/* VERIFY BUTTON */}
//                 <button
//                   type="submit"
//                   disabled={isVerifying || otpValues.join("").length !== 6}
//                   className="verify-otp-btn"
//                 >
//                   {isVerifying ? (
//                     <span>Verifying...</span>
//                   ) : (
//                     <>
//                       <span>Verify & Complete Registration</span>
//                       <ShieldCheck size={19} />
//                     </>
//                   )}
//                 </button>
//               </form>

//               <div className="security-guarantee">
//                 <ShieldCheck size={14} />
//                 <span>256-Bit SSL Encrypted Verification â€¢ End-to-End Secure</span>
//               </div>
//             </div>
//           )}

//           {/* =========================================================
//               STEP 3: SUCCESS CELEBRATION
//           ========================================================= */}
//           {currentStep === "SUCCESS" && (
//             <div className="registration-success-card">
//               <div className="success-icon-animation">
//                 <CheckCircle2 size={64} />
//               </div>
//               <h2>Account Verified!</h2>
//               <p>
//                 Welcome to <strong>Prakriti</strong>,{" "}
//                 <strong>{formData.name}</strong>. Your profile is securely
//                 registered and authenticated.
//               </p>
//               <div className="redirecting-indicator">
//                 <RefreshCw size={18} className="spin-icon" />
//                 <span>Redirecting to your travel dashboard...</span>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* BOTTOM DECORATION */}
//         <div className="form-decoration">
//           <span>âŒ</span>
//           <span>âŒ</span>
//           <span>âŒ</span>
//         </div>
//       </div>

//       {/* RIGHT SIDE IMAGE SECTION */}
//       <div className="register-image-section">
//         <img src={registerImg} alt="Beautiful Indian heritage" />
//         <div className="image-overlay"></div>

//         <div className="image-content">
//           <span className="image-small-title">
//             EXPLORE â€¢ EXPERIENCE â€¢ REMEMBER
//           </span>

//           <h2>
//             Your Journey
//             <br />
//             Starts <span>Here</span>
//           </h2>

//           <div className="image-line"></div>

//           <p>
//             Create an account and unlock
//             <br />
//             unique travel experiences
//             <br />
//             across India.
//           </p>

//           {/* IMAGE STATS */}
//           <div className="register-stats">
//             <div className="register-stat">
//               <MapPin size={28} />
//               <div>
//                 <strong>500+</strong>
//                 <span>Destinations</span>
//               </div>
//             </div>

//             <div className="register-stat">
//               <ShieldCheck size={28} />
//               <div>
//                 <strong>100%</strong>
//                 <span>Verified & Secure</span>
//               </div>
//             </div>

//             <div className="register-stat">
//               <Headphones size={28} />
//               <div>
//                 <strong>24/7</strong>
//                 <span>Travel Support</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Register;




