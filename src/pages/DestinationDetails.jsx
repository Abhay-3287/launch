import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Clock,
  CalendarDays,
  IndianRupee,
  Compass,
  LoaderCircle,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { fetchPublicDestinationById } from "../services/destinationService";
import "./DestinationDetails.css";

function DestinationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const passedDestination = location.state?.destination;

    setLoading(true);
    setError("");
    setDestination(null);

    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
      if (passedDestination && String(passedDestination.id) === String(id)) {
        setDestination(passedDestination);
      } else {
        setError("Destination details are unavailable. Please open this destination from Explore.");
      }

      setLoading(false);

      return () => {
        active = false;
      };
    }

    fetchPublicDestinationById(id)
      .then((data) => {
        if (active) setDestination(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id, location.state]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="destination-details-status">
          <LoaderCircle className="details-loader" size={35} />
          <p>Loading destination...</p>
        </div>
        <Footer />
      </>
    );
  }

  if (error || !destination) {
    return (
      <>
        <Navbar />
        <div className="destination-details-status">
          <h2>Destination not available</h2>
          <p>{error || "We could not find this destination."}</p>
          <button onClick={() => navigate("/explore")}>
            Back to Explore
          </button>
        </div>
        <Footer />
      </>
    );
  }

  const image =
    destination.images?.[0] ||
    destination.image ||
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=85";

  const destinationTags = destination.tags || destination.highlights || [];

  return (
    <>
      <Navbar />

      <main className="destination-details-page">
        <button
          className="details-back-btn"
          onClick={() => navigate("/explore")}
        >
          <ArrowLeft size={17} />
          Back to Explore
        </button>

        <section className="details-hero">
          <img src={image} alt={destination.name} />
          <div className="details-hero-overlay">
            <span className="details-category">{destination.category}</span>
            <h1>{destination.name}</h1>
            <p>
              <MapPin size={17} />
              {destination.district
                ? `${destination.district}, ${destination.state}`
                : destination.state}
            </p>
          </div>
        </section>

        <section className="details-main-content">
          <div className="details-description">
            <span className="details-eyebrow">DISCOVER INDIA</span>
            <h2>About {destination.name}</h2>
            <p>
              {destination.description ||
                destination.shortDescription ||
                "Explore this beautiful destination and discover its unique experiences."}
            </p>

            {destinationTags.length > 0 && (
              <div className="details-tags">
                {destinationTags.map((tag, index) => (
                  <span key={index}>{tag}</span>
                ))}
              </div>
            )}
          </div>

          <aside className="details-info-card">
            <h3>Travel Information</h3>

            <div className="details-info-item">
              <Clock size={19} />
              <div>
                <strong>Visiting Hours</strong>
                <p>{destination.visitingHours || "Check locally"}</p>
              </div>
            </div>

            <div className="details-info-item">
              <IndianRupee size={19} />
              <div>
                <strong>Entry Fee</strong>
                <p>{destination.entryFee || "Check locally"}</p>
              </div>
            </div>

            <div className="details-info-item">
              <CalendarDays size={19} />
              <div>
                <strong>Best Time to Visit</strong>
                <p>{destination.bestTimeToVisit || "Throughout the year"}</p>
              </div>
            </div>

            <div className="details-info-item">
              <Compass size={19} />
              <div>
                <strong>Recommended Duration</strong>
                <p>{destination.recommendedDuration || "Plan according to your trip"}</p>
              </div>
            </div>

            <a
              className="details-plan-btn"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                destination.location?.coordinates?.lat != null &&
                destination.location?.coordinates?.lng != null
                  ? `${destination.location.coordinates.lat},${destination.location.coordinates.lng}`
                  : `${destination.name}, ${destination.district || ""}, ${destination.state}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "block", textAlign: "center", textDecoration: "none", marginBottom: "12px" }}
            >
              <MapPin size={17} />
              View on Google Maps
            </a>

            <a
              className="details-plan-btn"
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                destination.location?.coordinates?.lat != null &&
                destination.location?.coordinates?.lng != null
                  ? `${destination.location.coordinates.lat},${destination.location.coordinates.lng}`
                  : `${destination.name}, ${destination.district || ""}, ${destination.state}`
              )}&travelmode=driving`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "block", textAlign: "center", textDecoration: "none", marginBottom: "12px" }}
            >
              <Compass size={17} />
              Get Directions
            </a>

            <button
              className="details-plan-btn"
              onClick={() =>
                navigate("/planner", {
                  state: {
                    destination: destination.name,
                    state: destination.state,
                  },
                })
              }
            >
              Plan Your Journey
            </button>
          </aside>
        </section>

        {destination.images?.length > 1 && (
          <section className="details-gallery">
            <h2>Explore the Destination</h2>
            <div className="details-gallery-grid">
              {destination.images.slice(1).map((src, index) => (
                <img key={index} src={src} alt={`${destination.name} view ${index + 2}`} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}

export default DestinationDetails;









