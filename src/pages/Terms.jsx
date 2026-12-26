import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./LegalPage.css";

function Terms() {
  return (
    <>
      <Navbar />
      <main className="legal-page">
        <header className="legal-header">
          <Link to="/register" className="legal-back-link">
            <ArrowLeft size={16} />
            Back to Register
          </Link>
          <h1>Terms &amp; Conditions</h1>
          <p className="legal-updated">Last updated: December 25, 2026</p>
        </header>

        <section className="legal-section">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing or using Prakriti, you agree to follow these Terms &amp;
            Conditions. If you do not agree, please discontinue using the
            platform.
          </p>
        </section>

        <section className="legal-section">
          <h2>2. Accounts &amp; Security</h2>
          <p>
            When creating an account, please provide accurate information and
            keep your login credentials private. You are responsible for
            activity carried out under your account.
          </p>
        </section>

        <section className="legal-section">
          <h2>3. Travel Information &amp; AI Planner</h2>
          <p>
            Destination guides, budgets, timings, and AI-generated itineraries
            on Prakriti are provided for general planning purposes only. Always
            verify live fares, opening hours, entry rules, and bookings with
            official providers before travelling.
          </p>
        </section>

        <section className="legal-section">
          <h2>4. User Submissions</h2>
          <p>
            Destination suggestions and transport agency applications submitted
            by users are subject to review and moderation by Prakriti admins.
            Please submit only truthful, lawful, and non-infringing content.
          </p>
        </section>

        <section className="legal-section">
          <h2>5. Acceptable Use</h2>
          <ul>
            <li>Do not attempt to disrupt, scrape, or bypass security on the site.</li>
            <li>Do not upload harmful, misleading, or abusive information.</li>
            <li>Respect other travellers and local communities.</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>6. Updates to These Terms</h2>
          <p>
            We may update these terms as Prakriti evolves. Continued use of the
            platform after updates means you accept the revised terms.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Terms;
