import { useState } from "react";
import { submitDestinationRequest } from "../services/destinationRequestService";
import { MapPin, Send, LocateFixed, CheckCircle2 } from "lucide-react";

const categories = [
  "Nature", "Historical", "Religious", "Adventure", "Wildlife",
  "Beach", "Hill Station", "Cultural", "Other",
];

const initialForm = {
  name: "",
  state: "",
  district: "",
  category: "",
  description: "",
  address: "",
  imageUrl: "",
  latitude: null,
  longitude: null,
};

export default function RequestDestination() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [locationMessage, setLocationMessage] = useState("");
  const [locationError, setLocationError] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((previous) => ({ ...previous, [e.target.name]: e.target.value }));
  };

  const handleShareLocation = () => {
    setLocationMessage("");
    setLocationError("");

    if (!navigator.geolocation) {
      setLocationError("Your browser does not support GPS location.");
      return;
    }

    setLocationLoading(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        setForm((previous) => ({
          ...previous,
          latitude,
          longitude,
        }));

        setLocationMessage("Live location captured successfully.");
        setLocationLoading(false);
      },
      (err) => {
        let errorMessage = "Unable to capture your location.";

        if (err.code === 1) {
          errorMessage = "Location permission denied. Please allow location access in your browser.";
        } else if (err.code === 2) {
          errorMessage = "Your current location is unavailable. Please try again.";
        } else if (err.code === 3) {
          errorMessage = "Location request timed out. Please try again.";
        }

        setLocationError(errorMessage);
        setLocationLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const result = await submitDestinationRequest(form);
      setMessage(result.message || "Destination request submitted for review.");
      setForm(initialForm);
      setLocationMessage("");
      setLocationError("");
    } catch (err) {
      setError(err.message || "Unable to submit request.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="destination-request-card">
      <div className="destination-request-heading">
        <div className="destination-request-icon"><MapPin size={22} /></div>
        <div>
          <h2>Suggest a Destination</h2>
          <p>Recommend a place to add to Prakriti. An admin will review it.</p>
        </div>
      </div>

      {message && <div className="profile-message profile-success">{message}</div>}
      {error && <div className="profile-message profile-error">{error}</div>}

      <form className="destination-request-form" onSubmit={handleSubmit}>
        <div className="destination-request-grid">
          <label>
            Place name *
            <input name="name" value={form.name} onChange={handleChange} required />
          </label>
          <label>
            State *
            <input name="state" value={form.state} onChange={handleChange} required />
          </label>
          <label>
            District *
            <input name="district" value={form.district} onChange={handleChange} required />
          </label>
          <label>
            Category *
            <select name="category" value={form.category} onChange={handleChange} required>
              <option value="">Choose category</option>
              {categories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </label>
          <label className="destination-request-full">
            Description (optional)
            <textarea name="description" value={form.description} onChange={handleChange} rows={3} />
          </label>
          <label>
            Address (optional)
            <input name="address" value={form.address} onChange={handleChange} />
          </label>
          <label>
            Image URL (optional)
            <input name="imageUrl" type="url" value={form.imageUrl} onChange={handleChange} placeholder="https://..." />
          </label>
        </div>

        <div className="destination-location-share">
          <button
            type="button"
            className="profile-btn profile-btn-primary"
            onClick={handleShareLocation}
            disabled={locationLoading || loading}
          >
            <LocateFixed size={17} />
            {locationLoading ? "Capturing Location..." : "Share My Live Location"}
          </button>

          <p className="destination-location-note">
            Location access is requested only when you click this button. Sharing is optional.
          </p>

          {locationMessage && (
            <div className="profile-message profile-success">
              <CheckCircle2 size={16} /> {locationMessage}
              <p>Latitude: {form.latitude} | Longitude: {form.longitude}</p>
            </div>
          )}

          {locationError && (
            <div className="profile-message profile-error">{locationError}</div>
          )}
        </div>

        <button className="profile-btn profile-btn-primary" type="submit" disabled={loading}>
          <Send size={16} />
          {loading ? "Submitting..." : "Submit Destination Request"}
        </button>
      </form>
    </section>
  );
}
