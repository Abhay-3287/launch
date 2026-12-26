import { useState, useMemo, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  Search,
  MapPin,
  Heart,
  Star,
  Compass,
  Mountain,
  Building2,
  Waves,
  Landmark,
  X,
  Bot,
  CalendarDays,
  IndianRupee,
  Map,
  Sparkles,
  ArrowRight,
  Utensils,
  SunMedium,
  CheckCircle2,
  User,
  LogOut,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { destinations, stateCitiesMap } from "../data/destinationsData";
import { fetchPublicDestinations } from "../services/destinationService";
import { indiaDistricts } from "../data/indiaDistrictsData";
import { destinationDistrictMap } from "../data/destinationDistrictMap";
import { indiaRegions, allStatesList, allUtsList } from "../data/indiaData";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Explore.css";

// Category definitions with icons
const categories = [
  { name: "All", label: "All Experiences", icon: Compass },
  { name: "Heritage", label: "Heritage & Forts", icon: Building2 },
  { name: "Temple", label: "Temples & Spiritual", icon: Landmark },
  { name: "Mountain", label: "Hill Stations", icon: Mountain },
  { name: "Beach", label: "Beaches & Islands", icon: Waves },
  { name: "Nature", label: "Nature & Wildlife", icon: Compass },
  { name: "City", label: "Urban & Culture", icon: MapPin },
];

function Explore() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { currentUser, isAuthenticated, logout } = useAuth();

  const urlCategory = searchParams.get("category");
  const urlSearch = searchParams.get("search");
  const urlState = searchParams.get("state");

  // State controls
  const [selectedState, setSelectedState] = useState(urlState || "All India");
  const [selectedCity, setSelectedCity] = useState("All");
  const [selectedDistrict, setSelectedDistrict] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState(urlCategory || "All");
  const [search, setSearch] = useState(urlSearch || "");
  const [dbDestinations, setDbDestinations] = useState([]);
  const [destinationError, setDestinationError] = useState("");
  const [favorites, setFavorites] = useState(() => {
  try {
    const stored = localStorage.getItem("prakriti_saved_destinations");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
});

  // Sync state if search params change
  useEffect(() => {
    if (urlCategory) setSelectedCategory(urlCategory);
    if (urlSearch !== null && urlSearch !== undefined) setSearch(urlSearch);
    if (urlState) setSelectedState(urlState);
  }, [urlCategory, urlSearch, urlState]);

  // Load verified and published destinations from backend
  useEffect(() => {
    let active = true; 

    fetchPublicDestinations()
      .then((items) => {
        if (active) setDbDestinations(items);
      })
      .catch((error) => {
        console.error("Destination loading error:", error);
        if (active) setDestinationError(error.message);
      });

    return () => {
      active = false;
    };
  }, []);
  // Find the selected region's metadata from indiaData
  const currentRegion = useMemo(() => {
    if (!selectedState || selectedState === "All India") return null;
    return indiaRegions.find(
      (r) => r.name.toLowerCase() === selectedState.toLowerCase()
    );
  }, [selectedState]);

  // List of famous cities in the selected state for quick-filter pills
  // List of famous cities in the selected state for quick-filter pills
const availableCities = useMemo(() => {
  if (selectedState === "All India") {
    return [
      "Mumbai",
      "Jaipur",
      "Varanasi",
      "Manali",
      "Goa",
      "Kochi (Cochin)",
      "Amritsar",
      "Udaipur",
      "Srinagar",
      "Hampi",
      "Agra",
      "Gangtok",
    ];
  }

  return stateCitiesMap[selectedState] || [];
}, [selectedState]);

// List of districts in the selected state
const availableDistricts = useMemo(() => {
  if (selectedState === "All India") {
    return [];
  }

  const stateKey = Object.keys(indiaDistricts).find(
    (key) => key.toLowerCase() === selectedState.toLowerCase()
  );

  return stateKey
    ? indiaDistricts[stateKey].map((district) => district.name)
    : [];
}, [selectedState]);


  // Filter destinations based on state, city, category, and search keyword
 // Filter destinations based on state, district, city, category, and search
const allDestinations = useMemo(() => {
  const normalizedDatabaseDestinations = dbDestinations.map((item) => {
    const categoryMap = {
      Historical: "Heritage",
      Religious: "Temple",
      "Hill Station": "Mountain",
      Beach: "Beach",
      Nature: "Nature",
      Wildlife: "Nature",
      Cultural: "City",
    };

    return {
      id: String(item._id || item.id),
      name: item.name || "",
      state: item.state || "",
      district: item.district || "",
      category: categoryMap[item.category] || item.category || "Other",
      description: item.shortDescription || item.description || "",
      image: item.images?.[0] || item.image || (item.name?.toLowerCase().includes("taj mahal") ? "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=900&q=80" : "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80"),
      highlights: item.tags || [],
      bestSeason: item.bestTimeToVisit || "",
      rating: 0,
      reviews: 0,
    };
  });

  const merged = new globalThis.Map();

  destinations.forEach((item) => {
    const key = `${item.name.toLowerCase()}-${item.state.toLowerCase()}`;
    merged.set(key, item);
  });

  normalizedDatabaseDestinations.forEach((item) => {
    const key = `${item.name.toLowerCase()}-${item.state.toLowerCase()}`;
    merged.set(key, item);
  });

  return Array.from(merged.values());
}, [dbDestinations]);
const filteredDestinations = useMemo(() => {
  return allDestinations.filter((item) => {
    // State match
    const stateMatch =
      selectedState === "All India" ||
      item.state.toLowerCase() === selectedState.toLowerCase();

    // District match
    const destinationDistrict = item.district || destinationDistrictMap[item.id];

    const districtMatch =
      selectedDistrict === "All" ||
      String(destinationDistrict || "").toLowerCase() ===
        String(selectedDistrict || "").toLowerCase();

    // City pill match
    const cityMatch =
      selectedCity === "All" ||
      item.name.toLowerCase() === selectedCity.toLowerCase();

    // Category match
    const categoryMatch =
      selectedCategory === "All" || item.category === selectedCategory;

    // Search keyword match
    const q = search.trim().toLowerCase();

    const searchMatch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.state.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      (item.highlights &&
        item.highlights.some((h) => h.toLowerCase().includes(q)));

    return (
      stateMatch &&
      districtMatch &&
      cityMatch &&
      categoryMatch &&
      searchMatch
    );
  });
}, [
  allDestinations,
  selectedState,
  selectedDistrict,
  selectedCity,
  selectedCategory,
  search,
]);
  // Favorite handler
const toggleFavorite = (id) => {
  console.log("Favorite clicked:", id);
  const updated = favorites.includes(id)
    ? favorites.filter((item) => item !== id)
    : [...favorites, id];

  setFavorites(updated);

  try {
    localStorage.setItem(
      "prakriti_saved_destinations",
      JSON.stringify(updated)
    );
  } catch (error) {
    console.error("Unable to save favorites:", error);
  }
};

  // Start journey -> Prepopulates AI Planner (requires login)
  const startJourney = (destination) => {
    if (!isAuthenticated) {
      navigate("/login", {
        state: {
          from: {
            pathname: "/planner",
            state: {
              destination: destination.name,
              state: destination.state,
            },
          },
          message: "Please log in to plan your journey with AI.",
        },
      });
      return;
    }

    navigate("/planner", {
      state: {
        destination: destination.name,
        state: destination.state,
      },
    });
  };

  const handlePlanTripClick = (customState = null) => {
    if (!isAuthenticated) {
      navigate("/login", {
        state: {
          from: {
            pathname: "/planner",
            state: customState,
          },
          message: "Please log in to access the AI Trip Planner.",
        },
      });
      return;
    }

    navigate("/planner", { state: customState });
  };

  // Reset all filters
  const resetFilters = () => {
  setSelectedState("All India");
  setSelectedDistrict("All");
  setSelectedCity("All");
  setSelectedCategory("All");
  setSearch("");
};

  return (
    <div className="explore-page">
      <Navbar />

      {/* =================================================
          HERO SECTION
      ================================================= */}
      <section className="explore-hero">
        <div className="explore-hero-content">
          <span className="hero-tag">
            <Sparkles size={13} style={{ marginRight: 6 }} />
            EXPLORE 36 STATES & UNION TERRITORIES • 150+ CITIES
          </span>

          <h1>
            Discover Every Corner of
            <br />
            <span>Incredible India.</span>
          </h1>

          <p>
            Choose any state or union territory to reveal its most iconic
            cities, royal palaces, spiritual ghats, tranquil backwaters, and
            Himalayan escapes.
          </p>

          <div className="explore-search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search by city, state, monument (e.g. Taj Mahal, Manali, Goa)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button
                className="search-clear-btn"
                onClick={() => setSearch("")}
                title="Clear search"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* =================================================
          MAIN CONTAINER: SIDEBAR + CONTENT
      ================================================= */}
      <main className="explore-container">
        {/* ===============================================
            LEFT SIDEBAR
        =============================================== */}
        <aside className="explore-sidebar">
          {/* STEP 1: STATE SELECTOR */}
          <div className="sidebar-block">
            <div className="step-title">
              <span className="step-badge">1</span>
              <div>
                <h3>Select State / UT</h3>
                <small>Pick any region across India</small>
              </div>
            </div>

            <div className="state-select-wrapper">
              <MapPin size={18} className="select-icon" />
              <select
                value={selectedState}
                onChange={(e) => {
                  setSelectedState(e.target.value);
                  setSelectedCity("All");
                  setSelectedDistrict("All");
                }}
              >
                <option value="All India">🇮🇳 All India (Top Destinations)</option>

                <optgroup label="States (28)">
                  {allStatesList.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </optgroup>

                <optgroup label="Union Territories (8)">
                  {allUtsList.map((ut) => (
                    <option key={ut} value={ut}>
                      {ut}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>
             {/* DISTRICT SELECTOR */}
{selectedState !== "All India" && availableDistricts.length > 0 && (
  <div className="sidebar-block">
    <div className="step-title">
      <span className="step-badge">2</span>
      <div>
        <h3>Select District</h3>
        <small>
          {availableDistricts.length} districts available in {selectedState}
        </small>
      </div>
    </div>

    <div className="state-select-wrapper">
      <MapPin size={18} className="select-icon" />

      <select
        value={selectedDistrict}
        onChange={(e) => setSelectedDistrict(e.target.value)}
      >
        <option value="All">All Districts</option>

        {availableDistricts.map((district) => (
          <option key={district} value={district}>
            {district}
          </option>
        ))}
      </select>
    </div>
  </div>
)}         
            {/* Current State Info Card */}
            {currentRegion ? (
              <div className="state-info-card">
                <div className="state-info-header">
                  <span className="state-type-tag">{currentRegion.type}</span>
                  <span className="state-best-time">
                    <SunMedium size={13} />
                    {currentRegion.bestTime}
                  </span>
                </div>
                <h4>{currentRegion.name}</h4>
                <p className="state-tagline">{currentRegion.tagline}</p>
                <div className="state-meta-row">
                  <div>
                    <strong>Capital:</strong> {currentRegion.capital}
                  </div>
                  <div>
                    <strong>Famous Cities:</strong>{" "}
                    {stateCitiesMap[currentRegion.name]?.length || 0}
                  </div>
                </div>
              </div>
            ) : (
              <div className="state-info-card all-india-card">
                <div className="state-info-header">
                  <span className="state-type-tag">Nationwide</span>
                  <span className="state-best-time">All Seasons</span>
                </div>
                <h4>Incredible India</h4>
                <p className="state-tagline">
                  Diverse landscapes from Kashmir to Kanyakumari.
                </p>
                <div className="state-meta-row">
                  <div>
                    <strong>Regions:</strong> 28 States + 8 UTs
                  </div>
                  <div>
                    <strong>Destinations:</strong> {destinations.length}+
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="sidebar-divider"></div>

          {/* STEP 2: EXPERIENCE / CATEGORY SELECTOR */}
          <div className="sidebar-block">
            <div className="step-title">
              <span className="step-badge">2</span>
              <div>
                <h3>Choose Experience</h3>
                <small>Filter by style of travel</small>
              </div>
            </div>

            <div className="category-list">
              {categories.map((cat) => {
                const IconComponent = cat.icon;
                const isActive = selectedCategory === cat.name;
                return (
                  <button
                    key={cat.name}
                    className={`category-item-btn ${isActive ? "active" : ""}`}
                    onClick={() => setSelectedCategory(cat.name)}
                  >
                    <div className="cat-icon-wrap">
                      <IconComponent size={16} />
                    </div>
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="sidebar-divider"></div>

          {/* WHY PRAKRITI */}
          <div className="why-box">
            <h4>Why travel with Prakriti?</h4>

            <div className="why-item">
              <span>
                <Bot size={16} />
              </span>
              <div>
                <strong>Smart AI Itineraries</strong>
                <small>Custom daily plans tailored to you</small>
              </div>
            </div>

            <div className="why-item">
              <span>
                <IndianRupee size={16} />
              </span>
              <div>
                <strong>Budget Friendly</strong>
                <small>Real cost breakdowns for stays & travel</small>
              </div>
            </div>

            <div className="why-item">
              <span>
                <Compass size={16} />
              </span>
              <div>
                <strong>Curated Attractions</strong>
                <small>Handpicked landmarks and hidden gems</small>
              </div>
            </div>
          </div>
        </aside>

        {/* ===============================================
            MAIN DESTINATIONS CONTENT
        =============================================== */}
        <section className="destinations-section">
          {/* SECTION HEADER */}
          <div className="destinations-header-bar">
            <div>
              <span className="step-counter-tag">STEP 03 • EXPLORE CITIES</span>
              <h2>
                {selectedState === "All India"
                  ? "Popular Cities across India"
                  : `Famous Cities & Places in ${selectedState}`}
              </h2>
              <p>
                Showing <strong>{filteredDestinations.length}</strong> famous{" "}
                {filteredDestinations.length === 1 ? "destination" : "destinations"}
                {selectedState !== "All India" && ` in ${selectedState}`}
              </p>
            </div>

            {(selectedCity !== "All" ||
              selectedDistrict !== "All" ||
              selectedCategory !== "All" ||
              selectedState !== "All India" ||
              search.trim() !== "") && (
              <button className="reset-all-btn" onClick={resetFilters}>
                <X size={14} />
                Reset Filters
              </button>
            )}
          </div>

          {/* QUICK CITY FILTER PILLS */}
          <div className="city-pills-container">
            <span className="city-pills-label">
              <Map size={14} />
              Famous Cities:
            </span>
            <div className="city-pills-scroll">
              <button
                className={`city-pill ${selectedCity === "All" ? "active" : ""}`}
                onClick={() => setSelectedCity("All")}
              >
                All {selectedState === "All India" ? "India" : "Cities"}
              </button>

              {availableCities.map((cityName) => (
                <button
                  key={cityName}
                  className={`city-pill ${
                    selectedCity === cityName ? "active" : ""
                  }`}
                  onClick={() =>
                    setSelectedCity(selectedCity === cityName ? "All" : cityName)
                  }
                >
                  {cityName}
                </button>
              ))}
            </div>
          </div>

          {/* DESTINATIONS GRID */}
          {filteredDestinations.length > 0 ? (
            <div className="destination-grid">
              {filteredDestinations.map((dest) => {
                const isFav = favorites.includes(dest.id);

                return (
                  <article
                    className="destination-card"
                    key={dest.id}
                    role="link"
                    tabIndex={0}
                    onClick={() =>
                      navigate(`/destination/${dest.id}`, {
                        state: { destination: dest },
                      })
                    }
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        navigate(`/destination/${dest.id}`, {
                          state: { destination: dest },
                        });
                      }
                    }}
                  >
                    {/* PHOTO AREA */}
                    <div className="destination-image">
                      <img
                        src={dest.image}
                        alt={dest.name}
                        loading="lazy"
                        onError={(e) => {
                          // Fallback in case unsplash query is blocked
                          e.currentTarget.onerror = null;
                          e.currentTarget.src =
                            "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80";
                        }}
                      />

                      <span className="destination-category">
                        {dest.category}
                      </span>

                      {dest.bestSeason && (
                        <span className="destination-season">
                          <SunMedium size={12} />
                          {dest.bestSeason}
                        </span>
                      )}

                      <button
                        className={`favorite-btn ${isFav ? "liked" : ""}`}
                        aria-label="Save destination"
                        onClick={(event) => { event.stopPropagation(); toggleFavorite(dest.id); }}
                        title={isFav ? "Remove from wishlist" : "Add to wishlist"}
                      >
                        <Heart
                          size={18}
                          fill={isFav ? "currentColor" : "none"}
                        />
                      </button>
                    </div>

                    {/* DETAILS */}
                    <div className="destination-content">
                      <div className="card-top-info">
                        <h3>{dest.name}</h3>
                        <p className="location">
                          <MapPin size={14} />
                          {dest.state}
                        </p>
                      </div>

                      <p className="description">{dest.description}</p>

                      {/* TOP ATTRACTIONS / HIGHLIGHTS */}
                      {dest.highlights && dest.highlights.length > 0 && (
                        <div className="landmark-tags">
                          {dest.highlights.slice(0, 3).map((hl, idx) => (
                            <span key={idx} className="landmark-tag">
                              {hl}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="card-bottom-row">
                        <div className="rating">
                          <Star size={15} fill="currentColor" />
                          <strong>{dest.rating}</strong>
                          <small>({dest.reviews} reviews)</small>
                        </div>

                        <button
                          className="explore-journey-btn"
                          onClick={(event) => { event.stopPropagation(); startJourney(dest); }}
                          title={`Plan a trip to ${dest.name} with AI`}
                        >
                          Start Journey
                          <ArrowRight size={15} />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            /* NO RESULTS STATE */
            <div className="no-results">
              <div className="no-results-icon">
                <Compass size={48} />
              </div>
              <h3>No destinations matched your filters</h3>
              <p>
                We couldn't find any destination in{" "}
                <strong>{selectedState}</strong> matching "
                {selectedCategory !== "All" ? selectedCategory : search}".
              </p>
              <button className="reset-filter-btn" onClick={resetFilters}>
                Show All Cities
              </button>
            </div>
          )}

          {/* STATE CULTURE & FOOD HIGHLIGHTS (WHEN STATE IS SELECTED) */}
          {currentRegion && currentRegion.foods && (
            <div className="state-culture-highlight">
              <div className="culture-header">
                <Utensils size={20} />
                <div>
                  <h3>Famous Culinary Delicacies of {currentRegion.name}</h3>
                  <p>Must-try foods when you visit this region</p>
                </div>
              </div>

              <div className="food-grid">
                {currentRegion.foods.map((food, idx) => (
                  <div key={idx} className="food-card">
                    <span className="food-tag">{food.tag}</span>
                    <strong>{food.name}</strong>
                    <div className="food-meta">
                      <span>Rating: ⭐ {food.rating}</span>
                      <span>{food.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AI PLANNER BANNER */}
          <section className="planner-banner">
            <div className="planner-image">
              <Bot size={80} />
            </div>

            <div className="planner-text">
              <span className="planner-tag">AI-POWERED TRAVEL ASSISTANT</span>
              <h2>
                Ready to visit {selectedState !== "All India" ? selectedState : "India"}?
              </h2>
              <p>
                Tell us your budget, travel dates, and companion details.
                Prakriti's AI will generate an authentic day-by-day itinerary
                with hotels, food, and transport recommendations.
              </p>

              <button
                onClick={() =>
                  handlePlanTripClick({
                    destination: selectedCity !== "All" ? selectedCity : "",
                    state: selectedState !== "All India" ? selectedState : "",
                  })
                }
              >
                <Sparkles size={16} />
                Plan Itinerary with AI
                <ArrowRight size={16} />
              </button>
            </div>
          </section>
        </section>
      </main>

      {/* =================================================
          TRAVEL FLOW / HOW IT WORKS
      ================================================= */}
      <section className="travel-flow">
        <div className="flow-title">
          <span>HOW IT WORKS</span>
          <h2>Your Journey in 4 Easy Steps</h2>
        </div>

        <div className="flow-container">
          <div className="flow-item">
            <div className="flow-icon">
              <MapPin size={24} />
            </div>
            <span className="flow-step">01</span>
            <h3>Select State & City</h3>
            <p>Pick from 36 regions & 150+ famous cities</p>
          </div>

          <div className="flow-line">
            <ArrowRight size={22} />
          </div>

          <div className="flow-item">
            <div className="flow-icon">
              <Sparkles size={24} />
            </div>
            <span className="flow-step">02</span>
            <h3>Click Start Journey</h3>
            <p>Send the destination directly into AI Planner</p>
          </div>

          <div className="flow-line">
            <ArrowRight size={22} />
          </div>

          <div className="flow-item">
            <div className="flow-icon">
              <Bot size={24} />
            </div>
            <span className="flow-step">03</span>
            <h3>Set Your Budget</h3>
            <p>Customize days, travelers, and travel style</p>
          </div>

          <div className="flow-line">
            <ArrowRight size={22} />
          </div>

          <div className="flow-item">
            <div className="flow-icon">
              <CalendarDays size={24} />
            </div>
            <span className="flow-step">04</span>
            <h3>Get Full Plan</h3>
            <p>Receive your personalized trip itinerary</p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default Explore;













