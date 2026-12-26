import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Search,
  MapPin,
  Map,
  ArrowRight,
  User,
  Compass,
  Bot,
  CalendarDays,
  Wallet,
  Headphones,
  ShieldCheck,
  Users,
  Globe2,
  ChevronLeft,
  ChevronRight,
  Heart,
  Share2,
  Quote,
  ExternalLink,
  LogOut,
  CarFront,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { categoryThemes } from "../data/categoryShowcaseData";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./home.css";

// =====================================================
// IMAGES
// =====================================================

import templeImg from "../assets/ChatGPT Image Aug 9, 2026, 11_57_31 AM.png";
import fortImg from "../assets/rajasthan-fort.png";
import backwaterImg from "../assets/kerala-backwaters.png";
import cultureImg from "../assets/indian-classical-dancers.png";
import heritageImg from "../assets/hawa-mahal.png";

import varanasiImg from "../assets/varanasi-ghats.png";
import hampiImg from "../assets/hampi-ruins.png";
import goldenTempleImg from "../assets/golden-temple.png";

import himalayasImg from "../assets/himalayas-traveller.png";
import desertImg from "../assets/rajasthan-desert-camel.png";
import waterfallImg from "../assets/karnataka-waterfall.png";

import heroImg from "../assets/south-indian-temple.png";

// =====================================================
// HOME COMPONENT
// =====================================================

function Home() {
  const { currentUser, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  // Search input state
  const [searchQuery, setSearchQuery] = useState("");

  // Hero carousel slides
  const heroSlides = [
    {
      image: heroImg,
      alt: "Meenakshi Temple, Madurai",
      title: "Meenakshi Temple, Madurai",
      link: "/explore?category=Temple&search=Madurai",
    },
    {
      image: varanasiImg,
      alt: "Varanasi Ghats, Uttar Pradesh",
      title: "Spiritual Varanasi Ghats",
      link: "/explore?search=Varanasi",
    },
    {
      image: fortImg,
      alt: "Amer Fort, Rajasthan",
      title: "Majestic Amer Fort, Jaipur",
      link: "/explore?category=Heritage&search=Amer",
    },
    {
      image: backwaterImg,
      alt: "Kerala Backwaters, Alleppey",
      title: "Serene Alleppey Backwaters",
      link: "/explore?category=Nature&search=Backwater",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-advance hero carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  // Search submit handler
  const handleSearch = (e) => {
    if (e) e.preventDefault();
    const q = searchQuery.trim();
    if (q) {
      navigate(`/explore?search=${encodeURIComponent(q)}`);
    } else {
      navigate("/explore");
    }
  };

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  return (
    <div className="home-page">
      <Navbar />


      {/* =================================================
          HERO SECTION
      ================================================= */}

      <section className="hero-section">

        {/* HERO CONTENT */}

        <div className="hero-content">

          <span className="hero-label">
            DISCOVER BEAUTIFUL INDIA
          </span>

          <h1>
            Nature awaits,
            <br />
            <span>adventure</span> begins.
          </h1>

          <p>
            Temples, forts, coastlines and quiet trails,
            <br />
            planned with an AI guide that knows India.
          </p>


          {/* SEARCH */}

          <form className="search-box" onSubmit={handleSearch}>

            <div className="search-input">

              <MapPin size={20} />

              <input
                type="text"
                placeholder="Where do you want to go?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />

            </div>

            <button type="submit">

              <Search size={19} />

              Search

            </button>

          </form>


          {/* HERO BUTTONS */}

          <div className="hero-buttons">

            <Link
              to="/explore"
              className="primary-btn"
            >
              Let's go
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/register"
              className="secondary-btn"
            >
              <User size={18} />
              Join now
            </Link>

            <Link
              to="/planner"
              className="journey-btn"
            >
              <Compass size={18} />
              Start Your Journey
            </Link>

          </div>

        </div>


        {/* HERO IMAGE */}

        <div className="hero-image">

          <img
            src={heroSlides[currentSlide].image}
            alt={heroSlides[currentSlide].alt}
            onClick={() => navigate(heroSlides[currentSlide].link)}
            style={{ cursor: "pointer" }}
            title={`Explore ${heroSlides[currentSlide].title}`}
          />

          <button
            type="button"
            className="slider-btn slider-left"
            aria-label="Previous slide"
            onClick={prevSlide}
          >
            <ChevronLeft size={24} />
          </button>

          <button
            type="button"
            className="slider-btn slider-right"
            aria-label="Next slide"
            onClick={nextSlide}
          >
            <ChevronRight size={24} />
          </button>

          <div className="hero-dots">

            {heroSlides.map((slide, idx) => (
              <span
                key={idx}
                className={idx === currentSlide ? "active" : ""}
                onClick={() => setCurrentSlide(idx)}
                style={{ cursor: "pointer" }}
                title={slide.title}
              />
            ))}

          </div>

        </div>

      </section>


      {/* =================================================
          CATEGORY CARDS (CLICK TO OPEN DEDICATED CATEGORY PAGE)
      ================================================= */}

      <section className="category-section" aria-label="Browse by Category">
        {categoryThemes.map((theme) => (
          <CategoryCard
            key={theme.key}
            image={theme.heroImage}
            title={theme.title}
            subtitle={theme.subtitle}
            icon={theme.icon}
            onClick={() => navigate(`/category/${theme.key.toLowerCase()}`)}
          />
        ))}
      </section>


      {/* =================================================
          TRAVEL & TRANSPORT
      ================================================= */}

      <section className="transport-shortcut-section">
        <Link to="/transport" className="transport-shortcut-card">
          <div className="transport-shortcut-icon">
            <CarFront size={30} />
          </div>

          <div className="transport-shortcut-content">
            <span>PLAN YOUR MOVEMENT</span>
            <h2>Travel & Transport</h2>
            <p>Explore car rentals, bus tickets, scooty rentals and tourist vehicles.</p>
          </div>

          <span className="transport-shortcut-action">
            Explore Services <ArrowRight size={18} />
          </span>
        </Link>
      </section>

      {/* =================================================
          TRAVEL SMART
      ================================================= */}

      <section className="smart-section">

        <div className="section-heading">

          <span>
            EVERYTHING FOR YOUR TRIP, IN ONE PLACE
          </span>

          <h2>
            Travel smarter with Prakriti
          </h2>

        </div>


        <div className="feature-grid">

          <FeatureCard
            icon={<Bot size={25} />}
            title="AI Travel Guide"
            text="Chat for ideas, routes and travel help."
            className="green"
            onClick={() => navigate("/planner")}
          />

          <FeatureCard
            icon={<Map size={25} />}
            title="Nearby Radius"
            text="Find places nearby and see what fits."
            className="orange"
            onClick={() => navigate("/nearby")}
          />

          <FeatureCard
            icon={<CalendarDays size={25} />}
            title="Trip Planner"
            text="Plan your trip day by day."
            className="purple"
            onClick={() => navigate("/planner")}
          />

          <FeatureCard
            icon={<Wallet size={25} />}
            title="Split Expenses"
            text="Track spending with your group."
            className="blue"
            onClick={() => navigate("/planner")}
          />

        </div>

      </section>


      


      {/* =================================================
          STORIES
      ================================================= */}

      <section className="stories-section">

        <div className="stories-heading">

          <div>

            <h2>
              Stories & Photos from Travellers
              <span> ♥</span>
            </h2>

            <p>
              Real experiences. Real India.
            </p>

          </div>

          <button
            type="button"
            className="story-arrow"
            aria-label="View all stories"
            onClick={() => navigate("/stories")}
            title="View all stories"
          >
            <ChevronRight size={22} />
          </button>

        </div>


        <div className="stories-grid">

          <StoryCard
            image={himalayasImg}
            quote="The mountains called, and I had to go."
            name="Ananya Sharma"
            location="Himachal Pradesh"
            days="2 days ago"
            onClick={() => navigate("/stories")}
          />

          <StoryCard
            image={desertImg}
            quote="Golden sands, timeless memories."
            name="Rohit Verma"
            location="Jaisalmer, Rajasthan"
            days="5 days ago"
            onClick={() => navigate("/stories")}
          />

          <StoryCard
            image={waterfallImg}
            quote="Nature's beauty is truly unmatched."
            name="Priya Nair"
            location="Coorg, Karnataka"
            days="1 week ago"
            onClick={() => navigate("/stories")}
          />

          <StoryCard
            image={himalayasImg}
            quote="Peace, silence and perfect moments."
            name="Arjun Patel"
            location="Dal Lake, Kashmir"
            days="1 week ago"
            onClick={() => navigate("/stories")}
          />

        </div>


        <div className="story-dots">

          {[0, 1, 2, 3, 4].map((dot, idx) => (
            <span
              key={idx}
              className={idx === 0 ? "active" : ""}
              onClick={() => navigate("/stories")}
              style={{ cursor: "pointer" }}
              title="View traveller stories"
            />
          ))}

        </div>

      </section>
{/* =================================================
          SIGNATURE JOURNEYS
      ================================================= */}

      <section className="journeys-section">

        <div className="journey-heading">

          <div>

            <span>
              SIGNATURE JOURNEYS
            </span>

            <h2>
              Explore India's iconic destinations
            </h2>

          </div>

          <Link
            to="/explore"
            className="view-all"
          >
            View all journeys
            <ArrowRight size={18} />
          </Link>

        </div>


        <div className="destination-grid">

          <DestinationCard
            image={varanasiImg}
            title="Kashi Vishwanath"
            location="Varanasi, Uttar Pradesh"
          />

          <DestinationCard
            image={hampiImg}
            title="Hampi"
            location="Karnataka, India"
          />

          <DestinationCard
            image={goldenTempleImg}
            title="Golden Temple"
            location="Amritsar, Punjab"
          />

        </div>

      </section>

      {/* =================================================
          STATS
      ================================================= */}

      <section className="stats-section">

        <StatCard
          icon={<Globe2 size={27} />}
          number="500+"
          
          label="Destinations"
        />

        <StatCard
          icon={<Users size={27} />}
          number="50K+"
          label="Happy Travellers"
        />

        <StatCard
          icon={<ShieldCheck size={27} />}
          number="100%"
          label="Trusted & Safe"
        />

        <StatCard
          icon={<Headphones size={27} />}
          number="24/7"
          label="Travel Support"
        />

      </section>


      <Footer />
    </div>
  );
}


// =====================================================
// CATEGORY CARD
// =====================================================

function CategoryCard({
  image,
  title,
  subtitle,
  icon,
  onClick,
}) {
  return (
    <div
      className="category-card"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick && onClick();
        }
      }}
      title={`Explore ${title} in India`}
    >

      <div className="category-image">

        <img
          src={image}
          alt={title}
        />

        <div className="category-icon">
          {icon}
        </div>

      </div>

      <div className="category-content">

        <h3>
          {title}
        </h3>

        <p>
          {subtitle}
        </p>

      </div>

    </div>
  );
}


// =====================================================
// FEATURE CARD
// =====================================================

function FeatureCard({
  icon,
  title,
  text,
  className,
  onClick,
}) {
  return (
    <div
      className={`feature-card ${className}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.();
        }
      }}
    >
      <div className="feature-icon">
        {icon}
      </div>

      <div className="feature-content">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>

      <span className="feature-arrow" aria-hidden="true">
        <ArrowRight size={17} />
      </span>
    </div>
  );
}


// =====================================================
// DESTINATION CARD
// =====================================================

function DestinationCard({
  image,
  title,
  location,
}) {
  return (
    <div className="destination-card">

      <img
        src={image}
        alt={title}
      />

      <div className="destination-overlay">

        <h3>
          {title}
        </h3>

        <p>

          <MapPin size={15} />

          {location}

        </p>

      </div>

    </div>
  );
}


// =====================================================
// STORY CARD
// =====================================================

function StoryCard({
  image,
  quote,
  name,
  location,
  days,
}) {
  return (
    <div className="story-card">

      <img
        src={image}
        alt={name}
      />

      <div className="story-overlay">

        <div className="quote-icon">
          <Quote size={18} />
        </div>

        <h3>
          "{quote}"
        </h3>

        <p className="story-location">
          {location}
        </p>

        <div className="traveller">

          <div className="traveller-avatar">
            {name.charAt(0)}
          </div>

          <div>

            <strong>
              {name}
            </strong>

            <small>
              {days}
            </small>

          </div>

        </div>

      </div>

    </div>
  );
}


// =====================================================
// STAT CARD
// =====================================================

function StatCard({
  icon,
  number,
  label,
}) {
  return (
    <div className="stat-card">

      <div className="stat-icon">
        {icon}
      </div>

      <div>

        <h3>
          {number}
        </h3>

        <p>
          {label}
        </p>

      </div>

    </div>
  );
}


// =====================================================
// EXPORT
// =====================================================

export default Home;



