import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Compass,
  ExternalLink,
  LoaderCircle,
  LocateFixed,
  MapPin,
  Search,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { fetchPublicDestinations } from "../services/destinationService";
import "./NearbyRadius.css";

const RADIUS_OPTIONS = [5, 10, 15, 25];
const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80";

const toRadians = (deg) => (deg * Math.PI) / 180;

const calculateDistanceKm = (lat1, lng1, lat2, lng2) => {
  const R = 6371;
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

const getZoomForRadius = (km) => {
  if (km <= 5) return 13;
  if (km <= 15) return 12;
  return 11;
};

function NearbyRadius() {
  const [destinations, setDestinations] = useState([]);
  const [loadingDestinations, setLoadingDestinations] = useState(true);
  const [destinationError, setDestinationError] = useState("");

  const [radiusKm, setRadiusKm] = useState(15);
  const [coords, setCoords] = useState(null);
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState("");

  const [cityInput, setCityInput] = useState("");
  const [activeCity, setActiveCity] = useState("");

  useEffect(() => {
    let active = true;

    fetchPublicDestinations()
      .then((data) => {
        if (active) setDestinations(data);
      })
      .catch((err) => {
        if (active) {
          setDestinationError(
            err.message || "Unable to load destinations from server."
          );
        }
      })
      .finally(() => {
        if (active) setLoadingDestinations(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleUseMyLocation = () => {
    setLocationError("");

    if (!navigator.geolocation) {
      setLocationError(
        "Your browser does not support GPS location. Please enter your city below."
      );
      return;
    }

    setLocating(true);
    setActiveCity("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setLocating(false);
      },
      (err) => {
        let message = "Unable to detect your location. Please enter your city below.";
        if (err.code === err.PERMISSION_DENIED) {
          message =
            "Location permission was denied. Allow location access or search by city below.";
        } else if (err.code === err.POSITION_UNAVAILABLE) {
          message = "Location information is unavailable right now. Try entering your city.";
        } else if (err.code === err.TIMEOUT) {
          message = "Location request timed out. Please try again or enter your city.";
        }
        setLocationError(message);
        setLocating(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 12000,
        maximumAge: 60000,
      }
    );
  };

  const handleCitySearch = (e) => {
    e.preventDefault();
    const cleaned = cityInput.trim();
    if (!cleaned) return;
    setCoords(null);
    setLocationError("");
    setActiveCity(cleaned);
  };

  const googleMapsUrl = useMemo(() => {
    if (coords) {
      const zoom = getZoomForRadius(radiusKm);
      return `https://www.google.com/maps/search/tourist+attractions/@${coords.lat},${coords.lng},${zoom}z`;
    }
    if (activeCity) {
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `tourist attractions near ${activeCity}`
      )}`;
    }
    return "";
  }, [coords, activeCity, radiusKm]);

  const nearbyResults = useMemo(() => {
    if (coords) {
      return destinations
        .map((item) => {
          const lat = item.location?.coordinates?.lat;
          const lng = item.location?.coordinates?.lng;
          if (
            typeof lat !== "number" ||
            typeof lng !== "number" ||
            !Number.isFinite(lat) ||
            !Number.isFinite(lng)
          ) {
            return null;
          }

          const distanceKm = calculateDistanceKm(
            coords.lat,
            coords.lng,
            lat,
            lng
          );
          return distanceKm <= radiusKm ? { ...item, distanceKm } : null;
        })
        .filter(Boolean)
        .sort((a, b) => a.distanceKm - b.distanceKm);
    }

    if (activeCity) {
      const q = activeCity.toLowerCase();
      return destinations.filter((item) => {
        const name = (item.name || "").toLowerCase();
        const district = (item.district || "").toLowerCase();
        const state = (item.state || "").toLowerCase();
        const address = (item.location?.address || "").toLowerCase();
        return (
          name.includes(q) ||
          district.includes(q) ||
          state.includes(q) ||
          address.includes(q)
        );
      });
    }

    return [];
  }, [destinations, coords, activeCity, radiusKm]);

  const hasSearch = Boolean(coords || activeCity);

  return (
    <>
      <Navbar />
      <main className="nearby-page">
        <section className="nearby-hero">
          <Link to="/home" className="nearby-back-link">
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <span className="nearby-eyebrow">EXPLORE AROUND YOU</span>
          <h1>Nearby Radius Finder</h1>
          <p>
            Apni current location ya city daalkar 5–25 km ke andar tourist
            places dekhein — Prakriti listing mein bhi aur seedha Google Maps
            par bhi.
          </p>
        </section>

        <section className="nearby-controls-card">
          <div className="nearby-controls-top">
            <div className="nearby-btn-group">
              <button
                type="button"
                className="nearby-locate-btn"
                onClick={handleUseMyLocation}
                disabled={locating}
              >
                {locating ? (
                  <LoaderCircle size={18} className="nearby-spin" />
                ) : (
                  <LocateFixed size={18} />
                )}
                {locating ? "Detecting Location..." : "Use My Current Location"}
              </button>

              {googleMapsUrl && (
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nearby-maps-btn"
                >
                  <ExternalLink size={17} />
                  {coords
                    ? `Show on Google Maps (~${radiusKm} km)`
                    : `Show ${activeCity} on Google Maps`}
                </a>
              )}
            </div>

            <div className="nearby-radius-selector" aria-label="Select radius">
              <span className="nearby-radius-label">Radius:</span>
              {RADIUS_OPTIONS.map((km) => (
                <button
                  key={km}
                  type="button"
                  className={`nearby-radius-pill ${
                    radiusKm === km ? "active" : ""
                  }`}
                  onClick={() => setRadiusKm(km)}
                >
                  {km} km
                </button>
              ))}
            </div>
          </div>

          <div className="nearby-divider" />

          <form className="nearby-city-form" onSubmit={handleCitySearch}>
            <div className="nearby-city-input-wrap">
              <MapPin size={18} />
              <input
                type="text"
                placeholder="Or enter a city (e.g., Patna, Agra, Varanasi, Jaipur)"
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
              />
            </div>
            <button type="submit" className="nearby-city-submit">
              <Search size={17} />
              Find Tourist Places
            </button>
          </form>

          {coords && (
            <div className="nearby-status info">
              <LocateFixed size={17} />
              <span>
                Location detected ({coords.lat.toFixed(4)},{" "}
                {coords.lng.toFixed(4)}) — showing results within{" "}
                <strong>{radiusKm} km</strong>.
              </span>
            </div>
          )}

          {activeCity && !coords && (
            <div className="nearby-status info">
              <MapPin size={17} />
              <span>
                Showing results for <strong>{activeCity}</strong>. Click{" "}
                <strong>Show {activeCity} on Google Maps</strong> for all live
                nearby tourist attractions.
              </span>
            </div>
          )}

          {locationError && (
            <div className="nearby-status error">
              <span>{locationError}</span>
            </div>
          )}

          {destinationError && (
            <div className="nearby-status error">
              <span>{destinationError}</span>
            </div>
          )}
        </section>

        <section>
          <div className="nearby-results-header">
            <h2>
              {coords
                ? `Prakriti Listings within ${radiusKm} km`
                : activeCity
                  ? `Prakriti Listings in ${activeCity}`
                  : "Nearby Destinations"}
            </h2>
            {hasSearch && !loadingDestinations && (
              <span>
                {nearbyResults.length}{" "}
                {nearbyResults.length === 1 ? "place" : "places"} found on
                Prakriti
              </span>
            )}
          </div>

          {!hasSearch ? (
            <div className="nearby-empty-card">
              <Compass size={32} color="#1b4332" />
              <h3>Choose your location to start</h3>
              <p>
                Click <strong>Use My Current Location</strong> or type a city
                like <strong>Patna</strong> above to see tourist places within{" "}
                <strong>{radiusKm} km</strong> on Prakriti and Google Maps.
              </p>
            </div>
          ) : loadingDestinations ? (
            <div className="nearby-empty-card">
              <LoaderCircle size={28} className="nearby-spin" />
              <p>Loading verified Prakriti destinations...</p>
            </div>
          ) : nearbyResults.length === 0 ? (
            <div className="nearby-empty-card">
              <MapPin size={30} color="#d97706" />
              <h3>No Prakriti listings in this area yet</h3>
              <p>
                Abhi Prakriti database mein is radius/city ke verified places
                add nahi hue hain. Live nearby tourist spots dekhne ke liye
                neeche button se Google Maps kholein.
              </p>
              {googleMapsUrl && (
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nearby-maps-btn"
                >
                  <ExternalLink size={17} />
                  Open Tourist Places on Google Maps
                </a>
              )}
            </div>
          ) : (
            <div className="nearby-grid">
              {nearbyResults.map((item) => {
                const img = item.images?.[0] || DEFAULT_IMAGE;
                const lat = item.location?.coordinates?.lat;
                const lng = item.location?.coordinates?.lng;
                const dirDestination =
                  typeof lat === "number" && typeof lng === "number"
                    ? `${lat},${lng}`
                    : `${item.name}, ${item.district || ""}, ${item.state || ""}`;

                return (
                  <article key={item._id} className="nearby-card">
                    <div className="nearby-card-image-wrap">
                      <img src={img} alt={item.name} />
                      {typeof item.distanceKm === "number" && (
                        <span className="nearby-distance-badge">
                          {item.distanceKm.toFixed(1)} km away
                        </span>
                      )}
                      <span className="nearby-category-badge">
                        {item.category}
                      </span>
                    </div>

                    <div className="nearby-card-body">
                      <h3>{item.name}</h3>
                      <span className="nearby-card-location">
                        <MapPin size={14} />
                        {item.district
                          ? `${item.district}, ${item.state}`
                          : item.state}
                      </span>
                      <p className="nearby-card-desc">
                        {item.shortDescription ||
                          item.description ||
                          "Verified destination on Prakriti."}
                      </p>
                      <div className="nearby-card-actions">
                        <Link
                          to={`/destination/${item._id}`}
                          className="nearby-card-btn primary"
                        >
                          View Details
                        </Link>
                        <a
                          href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                            dirDestination
                          )}&travelmode=driving`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="nearby-card-btn"
                        >
                          <ExternalLink size={14} />
                          Directions
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}

export default NearbyRadius;
