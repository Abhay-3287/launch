import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./LegalPage.css";

function Privacy() {
  return (
    <>
      <Navbar />
      <main className="legal-page">
        <header className="legal-header">
          <Link to="/register" className="legal-back-link">
            <ArrowLeft size={16} />
            Back to Register
          </Link>
          <h1>Privacy Policy</h1>
          <p className="legal-updated">Last updated: December 25, 2026</p>
        </header>

        <section className="legal-section">
          <h2>1. Information We Collect</h2>
          <ul>
            <li>Account details such as your name, email address, and optional phone number.</li>
            <li>Saved trips, destination requests, and transport agency submissions you choose to send.</li>
            <li>Questions you send to the AI Travel Co-Pilot to generate responses.</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>2. How We Use Your Information</h2>
          <ul>
            <li>To create and secure your Prakriti account and send OTP emails.</li>
            <li>To display your saved trips and manage submitted destination or agency requests.</li>
            <li>To respond to travel planning questions and improve the platform.</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>3. Data Protection</h2>
          <p>
            Passwords are stored using salted cryptographic hashing (bcrypt) and
            are never stored in plain text. Authentication uses signed tokens
            stored in your browser for active sessions.
          </p>
        </section>

        <section className="legal-section">
          <h2>4. Third-Party Services</h2>
          <p>
            Some features rely on third-party services such as Google Sign-In,
            email delivery for OTPs, and AI generation for travel guidance. Data
            shared with these services is limited to what is required for those
            features.
          </p>
        </section>

        <section className="legal-section">
          <h2>5. Your Choices</h2>
          <p>
            You can update your profile details or change your password from
            your Profile page, delete saved trips from your Dashboard, and log
            out at any time to clear your session token from the browser.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Privacy;
