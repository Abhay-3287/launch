
import { useMemo, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Compass,
  MapPin,
  Bookmark,
  Trash2,
  CalendarDays,
  Users,
  Wallet,
  ArrowRight,
  Plane,
  Hotel,
  User,
  Mail,
  Phone,
  Sparkles,
  CheckCircle2,
  Heart,
  Clock,
  Map,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import {
  fetchSavedTrips,
  deleteSavedTripFromServer,
} from "../services/savedTripService";
import { destinations } from "../data/destinationsData";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Dashboard.css";

const readStorage = (key) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : [];
  } catch {
    return [];
  }
};

const formatCurrency = (value) => {
  const amount = Number(value);

  return Number.isFinite(amount)
    ? `₹${amount.toLocaleString("en-IN")}`
    : "Not specified";
};

const formatValue = (value) =>
  value === undefined || value === null || value === ""
    ? "Not specified"
    : value;

export default function Dashboard() {
  const { currentUser } = useAuth();
  // Dashboard theme preference
const [theme, setTheme] = useState(() => {
  return localStorage.getItem("prakriti_dashboard_theme") || "mid";
});

useEffect(() => {
  localStorage.setItem("prakriti_dashboard_theme", theme);
}, [theme]);

  // Saved trips
  // Saved trips from MongoDB
const [savedTrips, setSavedTrips] = useState([]);
const [deletingTripId, setDeletingTripId] = useState(null);
const [tripActionError, setTripActionError] = useState("");

useEffect(() => {
  let isMounted = true;

  const loadSavedTrips = async () => {
    if (!currentUser) {
      setSavedTrips([]);
      return;
    }

    try {
      const trips = await fetchSavedTrips();

      if (isMounted) {
        setSavedTrips(trips);
      }
    } catch (error) {
      console.error("Failed to load saved trips:", error);

      if (isMounted) {
        setSavedTrips([]);
      }
    }
  };

  loadSavedTrips();

  return () => {
    isMounted = false;
  };
}, [currentUser]);
const handleDeleteTrip = async (trip) => {
  if (!trip?._id) {
    setTripActionError("Invalid trip ID. Please refresh the page.");
    return;
  }

  const confirmed = window.confirm(
    `Are you sure you want to delete "${trip.name}"?`
  );

  if (!confirmed) return;

  try {
    setDeletingTripId(trip._id);
    setTripActionError("");

    await deleteSavedTripFromServer(trip._id);

    setSavedTrips((previousTrips) =>
      previousTrips.filter((item) => item._id !== trip._id)
    );
  } catch (error) {
    console.error("Failed to delete saved trip:", error);
    setTripActionError(error.message || "Unable to delete this trip.");
  } finally {
    setDeletingTripId(null);
  }
};
  // Booking records
  const bookings = useMemo(
    () => readStorage("prakriti_user_bookings"),
    []
  );

  // Saved destination IDs
  const savedDestinationIds = useMemo(
    () => readStorage("prakriti_saved_destinations"),
    []
  );

  // Get saved destination details
  const savedDestinations = useMemo(
    () =>
      destinations.filter((destination) =>
        savedDestinationIds.includes(destination.id)
      ),
    [savedDestinationIds]
  );

  const firstName = currentUser?.name?.split(" ")[0] || "Traveller";

  const totalActivities =
    savedTrips.length +
    savedDestinations.length +
    bookings.length;

  // Smooth scroll to dashboard sections
  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Keyboard accessibility for stat cards
  const handleStatKeyDown = (event, sectionId) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      scrollToSection(sectionId);
    }
  };

  return (
    <div className={`dashboard-page theme-${theme}`}>
      <Navbar />

      <main className="dashboard-main">

        {/* WELCOME SECTION */}
        <section className="dashboard-welcome">
          <div className="welcome-content">
            <span className="welcome-eyebrow">
              <Sparkles size={15} />
              YOUR TRAVEL SPACE
            </span>

            <h1>Welcome back, {firstName}!</h1>

            <p>
              Your next adventure is waiting. Explore destinations,
              manage your trips and keep all your travel plans together.
            </p>

            <div className="welcome-actions">
              <Link to="/planner" className="dashboard-primary-btn">
                <Plane size={17} />
                Plan a Trip
              </Link>

              <Link to="/explore" className="dashboard-secondary-btn">
                Explore Places
                <ArrowRight size={16} />
              </Link>
            </div>
            <div className="dashboard-theme-switcher">
  <span>APPEARANCE</span>

  <div className="theme-options">
    <button
      type="button"
      className={theme === "light" ? "active" : ""}
      onClick={() => setTheme("light")}
      aria-pressed={theme === "light"}
    >
      ☀ Light
    </button>

    <button
      type="button"
      className={theme === "mid" ? "active" : ""}
      onClick={() => setTheme("mid")}
      aria-pressed={theme === "mid"}
    >
      🌿 Mid
    </button>

    <button
      type="button"
      className={theme === "dark" ? "active" : ""}
      onClick={() => setTheme("dark")}
      aria-pressed={theme === "dark"}
    >
      ☾ Dark
    </button>
  </div>
</div>
          </div>

          <div className="welcome-decoration">
            <div className="welcome-icon-circle">
              <Compass size={100} strokeWidth={1} />
            </div>

            <span className="decoration-sparkle sparkle-one">✦</span>
            <span className="decoration-sparkle sparkle-two">✧</span>
            <span className="decoration-sparkle sparkle-three">✦</span>
          </div>
        </section>

        {/* DASHBOARD STAT CARDS */}
        <section
          className="dashboard-stats"
          aria-label="Dashboard shortcuts"
        >
          <div
            className="dashboard-stat-card"
            role="button"
            tabIndex={0}
            aria-label={`Go to My Trips, ${savedTrips.length} saved`}
            onClick={() => scrollToSection("my-trips")}
            onKeyDown={(event) =>
              handleStatKeyDown(event, "my-trips")
            }
          >
            <div className="stat-icon stat-blue">
              <Plane size={22} />
            </div>

            <div>
              <span>My Trips</span>
              <strong>{savedTrips.length}</strong>
            </div>
          </div>

          <div
            className="dashboard-stat-card"
            role="button"
            tabIndex={0}
            aria-label={`Go to Saved Places, ${savedDestinations.length} saved`}
            onClick={() => scrollToSection("saved-places")}
            onKeyDown={(event) =>
              handleStatKeyDown(event, "saved-places")
            }
          >
            <div className="stat-icon stat-pink">
              <Heart size={22} />
            </div>

            <div>
              <span>Saved Places</span>
              <strong>{savedDestinations.length}</strong>
            </div>
          </div>

          <div
            className="dashboard-stat-card"
            role="button"
            tabIndex={0}
            aria-label={`Go to My Bookings, ${bookings.length} records`}
            onClick={() => scrollToSection("my-bookings")}
            onKeyDown={(event) =>
              handleStatKeyDown(event, "my-bookings")
            }
          >
            <div className="stat-icon stat-green">
              <CalendarDays size={22} />
            </div>

            <div>
              <span>My Bookings</span>
              <strong>{bookings.length}</strong>
            </div>
          </div>

          <div
            className="dashboard-stat-card"
            role="button"
            tabIndex={0}
            aria-label={`Go to Travel Activity, ${totalActivities} activities`}
            onClick={() => scrollToSection("travel-activity")}
            onKeyDown={(event) =>
              handleStatKeyDown(event, "travel-activity")
            }
          >
            <div className="stat-icon stat-orange">
              <Compass size={22} />
            </div>

            <div>
              <span>Travel Activities</span>
              <strong>{totalActivities}</strong>
            </div>
          </div>
        </section>

        {/* SAVED TRIPS */}
        <section
          className="dashboard-section"
          id="my-trips"
          style={{ scrollMarginTop: "100px" }}
        >
          <div className="dashboard-section-heading">
            <div>
              <span className="section-eyebrow">YOUR JOURNEY</span>
              <h2>My Trips</h2>
              <p>Your travel plans saved from AI Planner.</p>
            </div>

            <Link to="/planner" className="section-view-link">
              Plan New Trip
              <ArrowRight size={15} />
            </Link>
          </div>

          {tripActionError && (
  <p role="alert" style={{ color: "#dc2626", marginBottom: "12px" }}>
    {tripActionError}
  </p>
)}

{savedTrips.length > 0 ? (
  <div className="dashboard-trip-grid">
              {savedTrips.map((trip, index) => (
                <article
                  className="dashboard-trip-card"
                  key={trip._id || trip.tripKey || trip.id || index}
                >
                  <div className="trip-card-image">
                    <img
                      src={trip.heroImage || "/placeholder.jpg"}
                      alt={trip.name || "Travel destination"}
                    />

                    <span className="trip-image-label">
                      {trip.type || "Trip"}
                    </span>
                  </div>

                  <div className="trip-card-content">
                    <h3>{trip.name || "Untitled Trip"}</h3>

                    <p className="trip-capital">
                      <MapPin size={14} />
                      {formatValue(trip.capital)}
                    </p>

                    <div className="trip-details-grid">
                      <span>
                        <CalendarDays size={14} />
                        {formatValue(trip.durationDays)} days
                      </span>

                      <span>
                        <Users size={14} />
                        {formatValue(trip.travellers)} travellers
                      </span>

                      <span>
                        <Wallet size={14} />
                        {formatCurrency(trip.budget)}
                      </span>

                      <span>
                        <Compass size={14} />
                        {formatValue(trip.planMode)}
                      </span>
                    </div>

                    <div className="trip-card-footer">
                      <span>
                        <Clock size={13} />
                        {formatValue(trip.savedAt)}
                      </span>
                    </div>

                    <Link to="/planner" className="trip-action-link">
                      Open Planner
                      <ArrowRight size={15} />
                    </Link>

                    <button
  type="button"
  onClick={() => handleDeleteTrip(trip)}
  disabled={deletingTripId === trip._id}
  className="trip-action-link"
  style={{
    border: "1px solid #fecaca",
    background: "#fff1f2",
    color: "#dc2626",
    cursor: deletingTripId === trip._id ? "not-allowed" : "pointer",
    opacity: deletingTripId === trip._id ? 0.6 : 1,
    marginTop: "10px",
  }}
>
  <Trash2 size={15} />
  {deletingTripId === trip._id ? "Deleting..." : "Delete Trip"}
</button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="dashboard-empty-state">
              <div className="empty-state-icon">
                <Plane size={30} />
              </div>

              <h3>Your journey starts here!</h3>

              <p>
                You haven't saved any trips yet. Create your first
                travel plan with our AI Planner.
              </p>

              <Link to="/planner" className="dashboard-empty-btn">
                Create My First Trip
                <ArrowRight size={15} />
              </Link>
            </div>
          )}
        </section>

        {/* SAVED DESTINATIONS */}
        <section
          className="dashboard-section"
          id="saved-places"
          style={{ scrollMarginTop: "100px" }}
        >
          <div className="dashboard-section-heading">
            <div>
              <span className="section-eyebrow">YOUR FAVOURITES</span>
              <h2>Saved Destinations</h2>
              <p>Places you have added to your favourites.</p>
            </div>

            <Link to="/explore" className="section-view-link">
              Explore More
              <ArrowRight size={15} />
            </Link>
          </div>

          {savedDestinations.length > 0 ? (
            <div className="dashboard-destination-grid">
              {savedDestinations.map((place) => (
                <article
                  className="dashboard-destination-card"
                  key={place.id}
                >
                  <div className="destination-card-image">
                    <img src={place.image} alt={place.name} />

                    <span className="destination-category">
                      {place.category}
                    </span>
                  </div>

                  <div className="destination-card-content">
                    <h3>{place.name}</h3>

                    <p className="destination-location">
                      <MapPin size={14} />
                      {place.state}
                    </p>

                    <p className="destination-description">
                      {place.description}
                    </p>

                    <Link
                      to="/explore"
                      className="destination-explore-link"
                    >
                      Explore Destination
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="dashboard-empty-state">
              <div className="empty-state-icon">
                <Heart size={30} />
              </div>

              <h3>No saved destinations yet</h3>

              <p>
                Explore incredible places in India and save your
                favourites here.
              </p>

              <Link to="/explore" className="dashboard-empty-btn">
                Explore Destinations
                <ArrowRight size={15} />
              </Link>
            </div>
          )}
        </section>

        {/* BOOKINGS */}
        <section
          className="dashboard-section"
          id="my-bookings"
          style={{ scrollMarginTop: "100px" }}
        >
          <div className="dashboard-section-heading">
            <div>
              <span className="section-eyebrow">TRAVEL RECORDS</span>
              <h2>My Bookings</h2>
              <p>Your booking records created through Prakriti.</p>
            </div>
          </div>

          {bookings.length > 0 ? (
            <div className="dashboard-booking-list">
              {bookings.map((booking, index) => (
                <article
                  className="dashboard-booking-card"
                  key={booking.id || index}
                >
                  <div className="booking-main">
                    <div className="booking-destination-image">
                      <img
                        src={booking.heroImage || "/placeholder.jpg"}
                        alt={booking.regionName || "Destination"}
                      />
                    </div>

                    <div className="booking-main-info">
                      <span className="booking-reference">
                        REF: {booking.id || "N/A"}
                      </span>

                      <h3>
                        {booking.regionName || "Travel Booking"}
                      </h3>

                      <p>
                        <CalendarDays size={14} />
                        {formatValue(booking.dates)}
                      </p>

                      <span className="booking-status">
                        <CheckCircle2 size={13} />
                        Request recorded
                      </span>
                    </div>
                  </div>

                  <div className="booking-details">
                    <span>
                      <Users size={15} />
                      {formatValue(booking.travellers)} travellers
                    </span>

                    <span>
                      <Hotel size={15} />
                      {formatValue(booking.hotelName)}
                    </span>

                    <span>
                      <Wallet size={15} />
                      {formatCurrency(booking.totalAmount)}
                    </span>

                    <span>
                      <User size={15} />
                      {formatValue(booking.leadName)}
                    </span>
                  </div>

                  <div className="booking-footer">
                    <span>
                      Created: {formatValue(booking.bookedAt)}
                    </span>

                    <span>{formatValue(booking.email)}</span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="dashboard-empty-state compact-empty">
              <div className="empty-state-icon">
                <CalendarDays size={28} />
              </div>

              <h3>No booking records yet</h3>

              <p>
                Your Prakriti booking requests will appear here.
              </p>
            </div>
          )}
        </section>

        {/* PROFILE AND TRAVEL ACTIVITY */}
        <div className="dashboard-bottom-grid">

          {/* PROFILE OVERVIEW */}
          <section className="dashboard-panel">
            <div className="panel-heading">
              <div>
                <span className="section-eyebrow">ACCOUNT DETAILS</span>
                <h2>Profile Overview</h2>
              </div>

              <div className="panel-heading-icon">
                <User size={21} />
              </div>
            </div>

            <div className="profile-overview-user">
              <div className="profile-avatar">
                {currentUser?.name?.charAt(0)?.toUpperCase() || "T"}
              </div>

              <div>
                <h3>{formatValue(currentUser?.name)}</h3>
                <span>Prakriti Traveller</span>
              </div>
            </div>

            <div className="profile-info-row">
              <Mail size={16} />
              {formatValue(currentUser?.email)}
            </div>

            <div className="profile-info-row">
              <Phone size={16} />
              {formatValue(currentUser?.phone)}
            </div>

            <Link to="/profile" className="profile-edit-link">
              View / Edit Profile
              <ArrowRight size={15} />
            </Link>
          </section>

          {/* TRAVEL ACTIVITY */}
          <section
            className="dashboard-panel"
            id="travel-activity"
            style={{ scrollMarginTop: "100px" }}
          >
            <div className="panel-heading">
              <div>
                <span className="section-eyebrow">YOUR PROGRESS</span>
                <h2>Travel Activity</h2>
              </div>

              <div className="panel-heading-icon activity-heading-icon">
                <Map size={21} />
              </div>
            </div>

            <div className="activity-summary">
              <div className="activity-summary-icon">
                <Compass size={22} />
              </div>

              <div>
                <strong>{totalActivities}</strong>
                <span>Total saved travel activities</span>
              </div>
            </div>

            <div className="activity-row">
              <span>
                <Plane size={15} />
                Saved Trips
              </span>

              <strong>{savedTrips.length}</strong>
            </div>

            <div className="activity-row">
              <span>
                <Heart size={15} />
                Favourite Places
              </span>

              <strong>{savedDestinations.length}</strong>
            </div>

            <div className="activity-row">
              <span>
                <CalendarDays size={15} />
                Booking Records
              </span>

              <strong>{bookings.length}</strong>
            </div>

            <p className="activity-note">
              Recently viewed places are not tracked yet. This section
              shows your saved travel activity only.
            </p>
          </section>
        </div>

        {/* PLANNER CTA */}
        <section className="dashboard-planner-cta">
          <div className="planner-cta-icon">
            <Sparkles size={27} />
          </div>

          <div>
            <span>READY FOR YOUR NEXT ADVENTURE?</span>
            <h2>Let's plan something unforgettable.</h2>
            <p>
              Discover destinations and create a personalised travel plan.
            </p>
          </div>

          <Link to="/planner">
            Start Planning
            <ArrowRight size={16} />
          </Link>
        </section>

        {/* STORAGE NOTE */}
        <p className="dashboard-storage-note">
          <Bookmark size={13} />
          Your dashboard data is currently stored in this browser on this device.
        </p>

      </main>

      <Footer />
    </div>
  );
}
