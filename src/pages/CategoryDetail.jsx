import { useState, useMemo, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Search,
  MapPin,
  Bot,
  CalendarDays,
  Clock,
  Ticket,
  Star,
  Sparkles,
  Filter,
  Info,
  X,
  CheckCircle2,
  Compass,
  User,
  LogOut,
  ChevronRight,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { categoryThemes } from "../data/categoryShowcaseData";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./CategoryDetail.css";

function CategoryDetail() {
  const { categoryKey } = useParams();
  const navigate = useNavigate();
  const { currentUser, isAuthenticated, logout } = useAuth();

  // Match the active theme from the URL parameter (case-insensitive)
  const currentTheme = useMemo(() => {
    if (!categoryKey) return categoryThemes[0];
    const found = categoryThemes.find(
      (t) =>
        t.key.toLowerCase() === categoryKey.toLowerCase() ||
        t.title.toLowerCase() === categoryKey.toLowerCase()
    );
    return found || categoryThemes[0];
  }, [categoryKey]);

  // Filtering states
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [quickViewItem, setQuickViewItem] = useState(null);

  // Reset filters when the category changes
  useEffect(() => {
    setSelectedRegion("All");
    setSearchQuery("");
    setQuickViewItem(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [categoryKey]);

  // Filter items based on region and search query
  const filteredItems = useMemo(() => {
    return currentTheme.items.filter((item) => {
      const regionMatch =
        selectedRegion === "All" ||
        item.region.toLowerCase() === selectedRegion.toLowerCase();

      const q = searchQuery.trim().toLowerCase();
      const searchMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.state.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        (item.highlights &&
          item.highlights.some((h) => h.toLowerCase().includes(q)));

      return regionMatch && searchMatch;
    });
  }, [currentTheme, selectedRegion, searchQuery]);

  // Navigate to AI Trip Planner
  const planTripWithItem = (item) => {
    if (!isAuthenticated) {
      navigate("/login", {
        state: {
          from: {
            pathname: "/planner",
            state: {
              destination: item.name,
              state: item.state,
            },
          },
          message: `Please log in to plan your journey to ${item.name} with AI.`,
        },
      });
      return;
    }
    navigate("/planner", {
      state: {
        destination: item.name,
        state: item.state,
      },
    });
  };

  return (
    <div className="category-detail-page">
      <Navbar />


      {/* =================================================
          PAGE HERO BANNER
      ================================================= */}
      <section className="cat-hero-section">
        <div className="cat-hero-bg">
          <img src={currentTheme.heroImage} alt={currentTheme.title} />
          <div className="cat-hero-gradient"></div>
        </div>

        <div className="cat-hero-content">
          <div className="cat-breadcrumbs">
            <Link to="/home">Home</Link>
            <ChevronRight size={14} />
            <span>Categories</span>
            <ChevronRight size={14} />
            <span className="current">{currentTheme.title}</span>
          </div>

          <div className="cat-badge-pill">
            <Sparkles size={14} />
            <span>DISCOVER INDIA â€¢ {currentTheme.title.toUpperCase()}</span>
          </div>

          <h1>{currentTheme.headline}</h1>
          <p>{currentTheme.description}</p>

          <div className="cat-hero-actions">
            <button
              type="button"
              className="cat-back-home-btn"
              onClick={() => navigate("/home")}
            >
              <ArrowLeft size={16} />
              <span>Back to Home</span>
            </button>

            <button
              type="button"
              className="cat-explore-all-btn"
              onClick={() =>
                navigate(
                  `/explore?category=${encodeURIComponent(
                    currentTheme.exploreCategory
                  )}&search=${encodeURIComponent(
                    currentTheme.key === "Forts"
                      ? "Fort"
                      : currentTheme.key === "Backwaters"
                      ? "Backwater"
                      : ""
                  )}`
                )
              }
            >
              <span>Explore All in Directory</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>


      {/* =================================================
          MAIN CONTENT CONTAINER
      ================================================= */}
      <main className="cat-main-container">

        {/* CATEGORY SWITCHER TABS */}
        <div className="cat-tabs-wrapper">
          <span className="cat-tabs-label">Switch Category:</span>
          <div className="cat-tabs-list">
            {categoryThemes.map((theme) => {
              const isSelected =
                currentTheme.key.toLowerCase() === theme.key.toLowerCase();
              return (
                <button
                  key={theme.key}
                  type="button"
                  className={`cat-tab-btn ${isSelected ? "active" : ""}`}
                  onClick={() =>
                    navigate(`/category/${theme.key.toLowerCase()}`)
                  }
                >
                  <span className="tab-icon">{theme.icon}</span>
                  <span className="tab-title">{theme.title}</span>
                  <span className="tab-counter">{theme.items.length}</span>
                </button>
              );
            })}
          </div>
        </div>


        {/* FILTER BAR: REGIONS & SEARCH */}
        <div className="cat-filter-card">
          <div className="cat-regions-group">
            <span className="filter-title">
              <Filter size={14} /> Region:
            </span>
            {["All", "North", "South", "East", "West", "Central"].map((region) => (
              <button
                key={region}
                type="button"
                className={`cat-region-btn ${
                  selectedRegion === region ? "active" : ""
                }`}
                onClick={() => setSelectedRegion(region)}
              >
                {region === "All" ? "All India" : `${region} India`}
              </button>
            ))}
          </div>

          <div className="cat-search-bar">
            <Search size={16} />
            <input
              type="text"
              placeholder={`Search ${currentTheme.title.toLowerCase()} by name, city, state...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="cat-clear-btn"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>


        {/* STATUS COUNTER */}
        <div className="cat-status-row">
          <p>
            Showing <strong>{filteredItems.length}</strong> top{" "}
            {currentTheme.title.toLowerCase()} across India
            {selectedRegion !== "All" && ` in ${selectedRegion} India`}
            {searchQuery && ` matching "${searchQuery}"`}
          </p>
        </div>


        {/* DESTINATIONS GRID */}
        {filteredItems.length > 0 ? (
          <div className="cat-destinations-grid">
            {filteredItems.map((item) => (
              <div key={item.id} className="cat-card">

                <div className="cat-card-media">
                  <img
  src={item.image}
  alt={item.name}
  loading="lazy"
  onError={(e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src =
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80";
  }}
/>

                  <span className="cat-card-region">
                    {item.region} India
                  </span>

                  <span className="cat-card-badge">
                    {item.badge}
                  </span>

                  <div className="cat-card-rating">
                    <Star size={13} fill="#fbbf24" stroke="#fbbf24" />
                    <strong>{item.rating}</strong>
                    <span>({item.reviews})</span>
                  </div>
                </div>

                <div className="cat-card-content">
                  <div className="cat-card-title-row">
                    <h3>{item.name}</h3>
                    <p className="cat-card-loc">
                      <MapPin size={14} />
                      <span>{item.location}, {item.state}</span>
                    </p>
                  </div>

                  <p className="cat-card-description">{item.description}</p>

                  <div className="cat-card-tags">
                    {item.highlights.slice(0, 3).map((h, i) => (
                      <span key={i} className="cat-card-tag">
                        {h}
                      </span>
                    ))}
                  </div>

                  <div className="cat-card-meta">
                    <div className="meta-item">
                      <CalendarDays size={13} />
                      <span><strong>Best:</strong> {item.bestTime}</span>
                    </div>
                    <div className="meta-item">
                      <Clock size={13} />
                      <span>{item.timings}</span>
                    </div>
                  </div>

                  <div className="cat-card-buttons">
                    <button
                      type="button"
                      className="cat-plan-btn"
                      onClick={() => planTripWithItem(item)}
                      title={`Plan trip to ${item.name} with AI`}
                    >
                      <Bot size={15} />
                      <span>Plan with AI</span>
                    </button>

                    <button
                      type="button"
                      className="cat-details-btn"
                      onClick={() => setQuickViewItem(item)}
                      title="View details & travel tips"
                    >
                      <Info size={15} />
                      <span>Details</span>
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="cat-empty-state">
            <Compass size={44} />
            <h3>No {currentTheme.title.toLowerCase()} found</h3>
            <p>
              We couldn't find any destination matching your current filters.
              Try clearing your search or switching to "All India".
            </p>
            <button
              type="button"
              className="cat-reset-btn"
              onClick={() => {
                setSelectedRegion("All");
                setSearchQuery("");
              }}
            >
              Reset Filters
            </button>
          </div>
        )}

      </main>


      {/* =================================================
          DESTINATION QUICK-VIEW MODAL
      ================================================= */}
      {quickViewItem && (
        <DestinationModal
          item={quickViewItem}
          onClose={() => setQuickViewItem(null)}
          onPlan={() => {
            const dest = quickViewItem;
            setQuickViewItem(null);
            planTripWithItem(dest);
          }}
        />
      )}


      {/* FOOTER */}
      <Footer />
    </div>
  );
}


// =====================================================
// DESTINATION DETAIL MODAL
// =====================================================

function DestinationModal({ item, onClose, onPlan }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!item) return null;

  return (
    <div className="showcase-modal-overlay" onClick={onClose}>
      <div
        className="showcase-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        <div className="modal-hero">
          <img src={item.image} alt={item.name} />
          <div className="modal-hero-overlay">
            <span className="modal-badge">{item.badge}</span>
            <h2>{item.name}</h2>
            <p className="modal-location">
              <MapPin size={16} />
              <span>{item.location}, {item.state} ({item.region} India)</span>
            </p>
          </div>
        </div>

        <div className="modal-content">
          <div className="modal-stats-row">
            <div className="stat-pill">
              <Star size={16} fill="#fbbf24" stroke="#fbbf24" />
              <strong>{item.rating}</strong>
              <span>({item.reviews} reviews)</span>
            </div>
            <div className="stat-pill">
              <CalendarDays size={16} />
              <span>Best: <strong>{item.bestTime}</strong></span>
            </div>
            <div className="stat-pill">
              <Clock size={16} />
              <span>{item.timings}</span>
            </div>
            {item.ticketPrice && (
              <div className="stat-pill">
                <Ticket size={16} />
                <span>{item.ticketPrice}</span>
              </div>
            )}
          </div>

          <div className="modal-section">
            <h3>Overview</h3>
            <p>{item.description}</p>
          </div>

          {item.highlights && item.highlights.length > 0 && (
            <div className="modal-section">
              <h3>Key Highlights & Experiences</h3>
              <div className="modal-highlights-grid">
                {item.highlights.map((h, i) => (
                  <div key={i} className="highlight-item">
                    <CheckCircle2 size={16} className="check-icon" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {item.howToReach && (
            <div className="modal-section">
              <h3>How to Reach</h3>
              <p className="reach-info">{item.howToReach}</p>
            </div>
          )}

          <div className="modal-footer-actions">
            <button type="button" className="modal-plan-btn" onClick={onPlan}>
              <Bot size={18} />
              <span>Plan This Trip with AI Guide</span>
              <ArrowRight size={16} />
            </button>
            <button type="button" className="modal-secondary-btn" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CategoryDetail;

