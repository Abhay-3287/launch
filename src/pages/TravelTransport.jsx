import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  CarFront,
  Bus,
  Bike,
  Car,
  ArrowRight,
  ShieldCheck,
  Headphones,
  MapPin,
  Users,
  Building2,
  Search,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./TravelTransport.css";
import { submitTransportAgency } from "../services/transportAgencyService";

const services = [
  {
    id: "car",
    icon: CarFront,
    title: "Car Rental",
    description: "Find cars for local rides, airport transfers and outstation journeys.",
    tag: "Cars & Cabs",
    color: "green",
  },
  {
    id: "bus",
    icon: Bus,
    title: "Bus Tickets",
    description: "Explore government and private bus booking platforms.",
    tag: "Intercity Travel",
    color: "orange",
  },
  {
    id: "scooty",
    icon: Bike,
    title: "Scooty Rental",
    description: "Discover two-wheeler rental options for exploring your destination.",
    tag: "Two-Wheeler Rental",
    color: "purple",
  },
  {
    id: "tourist",
    icon: Car,
    title: "Tourist Vehicles",
    description: "Explore SUVs, Innova, Tempo Traveller and group transport options.",
    tag: "Group Travel",
    color: "blue",
  },
];

const providers = {
  car: [
    {
      name: "Ola",
      detail: "Cab, rental and outstation ride options.",
      url: "https://www.olacabs.com/",
      type: "Ride service",
    },
    {
      name: "Uber",
      detail: "Explore cab and outstation ride options.",
      url: "https://www.uber.com/in/en/",
      type: "Ride service",
    },
    {
      name: "Zoomcar",
      detail: "Self-drive car rentals. Check supported cities.",
      url: "https://www.zoomcar.com/",
      type: "Self-drive rental",
    },
  ],
  bus: [
    {
      name: "redBus",
      detail: "Private and government bus ticket search, including UPSRTC services.",
      url: "https://www.redbus.in/",
      type: "Bus booking",
    },
    {
      name: "UPSRTC",
      detail: "Uttar Pradesh state bus services. Check routes and booking options.",
      url: "https://www.onlineupsrtc.co.in/",
      type: "Government bus services",
    },
  ],
  scooty: [
    {
      name: "Royal Brothers",
      detail: "Explore bike and scooter rentals. Check supported cities and eligibility.",
      url: "https://www.royalbrothers.com/",
      type: "Bike & scooter rental",
    },
    {
      name: "ONN Bikes",
      detail: "Explore bike and scooty rental options. Availability varies by city.",
      url: "https://www.onnbikes.com/",
      type: "Bike & scooty rental",
    },
    {
      name: "Zoomcar Bike Rentals",
      detail: "Two-wheeler rental pilot currently limited to Bengaluru. Check current eligibility and availability.",
      url: "https://www.zoomcar.com/",
      type: "Limited-location rental",
    },
    {
      name: "Local Rental Agencies",
      detail: "Discover independent scooty rental providers in your destination.",
      localSearch: "scooty rental",
      type: "Local discovery",
    },
  ],
  tourist: [
    {
      name: "Savaari",
      detail: "Explore chauffeur-driven Innova, SUVs, Tempo Travellers and outstation cabs.",
      url: "https://www.savaari.com/",
      type: "Outstation & group travel",
    },
    {
      name: "ECO Mobility",
      detail: "Explore Tempo Traveller and group transportation options. Check city availability.",
      url: "https://tempotraveller.ecosmobility.com/",
      type: "Group vehicle rental",
    },
    {
      name: "Local Tourist Vehicle Agencies",
      detail: "Discover local Innova, SUV and tourist vehicle providers in your destination.",
      localSearch: "tourist vehicle rental",
      type: "Local discovery",
    },
    {
      name: "Tempo Traveller Providers",
      detail: "Find local Tempo Traveller options for family and group journeys.",
      localSearch: "tempo traveller rental",
      type: "Local discovery",
    },
  ],
};

const popularRoutes = [
  { from: "Delhi", to: "Jaipur", distance: "Approx. 280 km" },
  { from: "Delhi", to: "Agra", distance: "Approx. 230 km" },
  { from: "Jaipur", to: "Udaipur", distance: "Approx. 395 km" },
  { from: "Lucknow", to: "Varanasi", distance: "Approx. 320 km" },
];

function TravelTransport() {
  const [city, setCity] = useState("");
  const [activeCategory, setActiveCategory] = useState("car");
  const [searchedCity, setSearchedCity] = useState("");

  const [showAgencyForm, setShowAgencyForm] = useState(false);
  const [agencySubmitting, setAgencySubmitting] = useState(false);
  const [agencyMessage, setAgencyMessage] = useState("");
  const [agencyError, setAgencyError] = useState("");

  const [agencyForm, setAgencyForm] = useState({
    agencyName: "",
    ownerName: "",
    phone: "",
    email: "",
    city: "",
    state: "",
    serviceCategories: [],
    fleetDetails: "",
    website: "",
    address: "",
  });

  const handleAgencyChange = (event) => {
    const { name, value } = event.target;

    setAgencyForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleAgencyCategory = (category) => {
    setAgencyForm((previous) => ({
      ...previous,
      serviceCategories: previous.serviceCategories.includes(category)
        ? previous.serviceCategories.filter((item) => item !== category)
        : [...previous.serviceCategories, category],
    }));
  };

  const handleAgencySubmit = async (event) => {
    event.preventDefault();
    setAgencyMessage("");
    setAgencyError("");

    if (agencyForm.serviceCategories.length === 0) {
      setAgencyError("Please select at least one service category.");
      return;
    }

    setAgencySubmitting(true);

    try {
      const result = await submitTransportAgency(agencyForm);

      setAgencyMessage(
        result.message || "Your application has been submitted successfully."
      );

      setAgencyForm({
        agencyName: "",
        ownerName: "",
        phone: "",
        email: "",
        city: "",
        state: "",
        serviceCategories: [],
        fleetDetails: "",
        website: "",
        address: "",
      });
    } catch (error) {
      setAgencyError(error.message || "Unable to submit application.");
    } finally {
      setAgencySubmitting(false);
    }
  };

  const selectedService = services.find(
    (service) => service.id === activeCategory
  );

  const handleSearch = (event) => {
    event.preventDefault();
    const value = city.trim();

    if (!value) {
      setSearchedCity("");
      return;
    }

    setSearchedCity(value);
    document.getElementById("transport-providers")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const getProviderUrl = (provider) => {
    if (provider.localSearch) {
      const location = searchedCity || city.trim();
      const query = `${provider.localSearch} in ${location || "India"}`;
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    }

    return provider.url;
  };

  return (
    <div className="transport-page">
      <Navbar />

      <main>
        <section className="transport-services section-container" id="transport-services">
          <div className="transport-section-heading">
            <span>YOUR JOURNEY STARTS HERE</span>
            <h1>Everything You Need to Move</h1>
            <p>
              Discover convenient transport options for every journey across India.
            </p>
          </div>

          <form className="transport-search" onSubmit={handleSearch}>
            <div className="transport-search-input">
              <MapPin size={21} />
              <input
                type="text"
                value={city}
                onChange={(event) => setCity(event.target.value)}
                placeholder="Enter your city or destination..."
                aria-label="Enter your city or destination"
              />
            </div>

            <button type="submit" className="transport-primary-btn">
              <Search size={18} />
              Find Transport
            </button>
          </form>

          <div className="transport-service-grid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <button
                  type="button"
                  className={`transport-service-card ${service.color} ${
                    activeCategory === service.id ? "selected" : ""
                  }`}
                  key={service.id}
                  onClick={() => setActiveCategory(service.id)}
                  aria-pressed={activeCategory === service.id}
                >
                  <div className="transport-service-icon">
                    <Icon size={30} />
                  </div>

                  <span className="transport-service-tag">{service.tag}</span>
                  <h2>{service.title}</h2>
                  <p>{service.description}</p>

                  <span className="transport-card-link">
                    Explore options <ArrowRight size={16} />
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section
          className="transport-providers section-container"
          id="transport-providers"
        >
          <div className="transport-provider-heading">
            <div className="transport-section-heading">
              <span>EXPLORE YOUR OPTIONS</span>
              <h2>Popular Transport Providers</h2>
              <p>
                Compare available services on their respective websites.
              </p>
            </div>

            <div className="transport-provider-filter">
              {services.map((service) => (
                <button
                  type="button"
                  key={service.id}
                  className={activeCategory === service.id ? "active" : ""}
                  onClick={() => setActiveCategory(service.id)}
                >
                  {service.title}
                </button>
              ))}
            </div>
          </div>

          <div className="transport-provider-location">
            <MapPin size={19} />
            <span>
              {searchedCity
                ? `Exploring ${selectedService.title} options for ${searchedCity}`
                : `Explore ${selectedService.title} options`}
            </span>
          </div>

          <div className="transport-provider-grid">
            {providers[activeCategory].map((provider) => (
              <article className="transport-provider-card" key={provider.name}>
                <div className="transport-provider-top">
                  <div className="transport-provider-logo">
                    {provider.name.slice(0, 1)}
                  </div>
                  <span>{provider.type}</span>
                </div>

                <h3>{provider.name}</h3>
                <p>{provider.detail}</p>

                <a
                  href={getProviderUrl(provider)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transport-provider-link"
                >
                  Visit Website <ExternalLink size={16} />
                </a>
              </article>
            ))}
          </div>

          <p className="transport-disclaimer">
            <ShieldCheck size={16} />
            Prakriti currently redirects you to external providers. Prices,
            routes and availability are confirmed on their own platforms.
          </p>
        </section>

        <section className="transport-benefits">
          <div className="section-container">
            <div className="transport-section-heading">
              <span>THE PRAKRITI PROMISE</span>
              <h2>Travel with More Confidence</h2>
            </div>

            <div className="transport-benefit-grid">
              <div className="transport-benefit">
                <CheckCircle2 size={29} />
                <h3>Explore Options</h3>
                <p>Discover different transport services in one place.</p>
              </div>

              <div className="transport-benefit">
                <ShieldCheck size={29} />
                <h3>External Provider Links</h3>
                <p>Continue to provider platforms to check their current terms.</p>
              </div>

              <div className="transport-benefit">
                <Headphones size={29} />
                <h3>Travel Guidance</h3>
                <p>Find useful transport choices while planning your trip.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="transport-agency section-container">
          <div className="transport-agency-content">
            <span>FOR TRANSPORT BUSINESSES</span>
            <h2>Are You a Transport Agency?</h2>
            <p>
              Connect with travellers exploring India. Share your car rental,
              bus, scooty rental or tourist vehicle services with Prakriti.
            </p>

            <button
              type="button"
              className="transport-primary-btn"
              onClick={() => {
                setShowAgencyForm((previous) => !previous);
                setAgencyMessage("");
                setAgencyError("");
              }}
            >
              Register Your Agency <ArrowRight size={18} />
            </button>

            <small>Submit your agency details for admin verification and approval.</small>
          </div>

          <div className="transport-agency-art">
            <Building2 size={76} />
            <Users size={42} />
          </div>
        </section>

        {showAgencyForm && (
          <section className="transport-agency-form-section section-container">
            <div className="transport-section-heading">
              <span>PARTNER WITH PRAKRITI</span>
              <h2>Transport Agency Registration</h2>
              <p>Share your business details. Our admin team will review your application.</p>
            </div>

            <form className="transport-agency-form" onSubmit={handleAgencySubmit}>
              <div className="transport-agency-form-grid">
                <label>
                  Agency / Business Name *
                  <input name="agencyName" value={agencyForm.agencyName} onChange={handleAgencyChange} required maxLength={150} placeholder="Enter agency name" />
                </label>

                <label>
                  Owner / Contact Person *
                  <input name="ownerName" value={agencyForm.ownerName} onChange={handleAgencyChange} required maxLength={100} placeholder="Enter owner name" />
                </label>

                <label>
                  Phone Number *
                  <input name="phone" type="tel" value={agencyForm.phone} onChange={handleAgencyChange} required maxLength={20} placeholder="Enter phone number" />
                </label>

                <label>
                  Business Email *
                  <input name="email" type="email" value={agencyForm.email} onChange={handleAgencyChange} required maxLength={150} placeholder="Enter email address" />
                </label>

                <label>
                  City *
                  <input name="city" value={agencyForm.city} onChange={handleAgencyChange} required maxLength={100} placeholder="Enter city" />
                </label>

                <label>
                  State *
                  <input name="state" value={agencyForm.state} onChange={handleAgencyChange} required maxLength={100} placeholder="Enter state" />
                </label>

                <label className="transport-agency-full-width">
                  Business Address *
                  <textarea name="address" value={agencyForm.address} onChange={handleAgencyChange} required maxLength={500} rows={3} placeholder="Enter complete business address" />
                </label>

                <div className="transport-agency-full-width">
                  <strong>Services You Provide *</strong>
                  <div className="transport-agency-category-options">
                    {["Car Rental", "Bus Tickets", "Scooty Rental", "Tourist Vehicles"].map((category) => (
                      <label key={category}>
                        <input
                          type="checkbox"
                          checked={agencyForm.serviceCategories.includes(category)}
                          onChange={() => handleAgencyCategory(category)}
                        />
                        {category}
                      </label>
                    ))}
                  </div>
                </div>

                <label className="transport-agency-full-width">
                  Fleet / Service Details *
                  <textarea name="fleetDetails" value={agencyForm.fleetDetails} onChange={handleAgencyChange} required maxLength={2000} rows={4} placeholder="Describe your vehicles, fleet size, routes or services..." />
                </label>

                <label className="transport-agency-full-width">
                  Website (Optional)
                  <input name="website" type="url" value={agencyForm.website} onChange={handleAgencyChange} maxLength={300} placeholder="https://example.com" />
                </label>
              </div>

              {agencyError && (
                <p className="transport-agency-error" role="alert">{agencyError}</p>
              )}

              {agencyMessage && (
                <p className="transport-agency-success" role="status">{agencyMessage}</p>
              )}

              <div className="transport-agency-form-actions">
                <button type="button" className="transport-secondary-btn" onClick={() => setShowAgencyForm(false)}>
                  Cancel
                </button>

                <button type="submit" className="transport-primary-btn" disabled={agencySubmitting}>
                  {agencySubmitting ? "Submitting..." : "Submit Application"}
                  {!agencySubmitting && <ArrowRight size={18} />}
                </button>
              </div>

              <small>Your application will remain pending until reviewed by the Prakriti admin team.</small>
            </form>
          </section>
        )}

        <section className="transport-routes section-container" id="popular-routes">
          <div className="transport-section-heading">
            <span>GET INSPIRED</span>
            <h2>Popular Travel Routes</h2>
            <p>Explore well-known intercity travel connections.</p>
          </div>

          <div className="transport-route-grid">
            {popularRoutes.map((route) => (
              <article
                className="transport-route-card"
                key={`${route.from}-${route.to}`}
              >
                <div className="transport-route-icon">
                  <Bus size={23} />
                </div>

                <div className="transport-route-cities">
                  <strong>{route.from}</strong>
                  <ArrowRight size={17} />
                  <strong>{route.to}</strong>
                </div>

                <div className="transport-route-meta">
                  <span><MapPin size={14} /> {route.distance}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="transport-bottom-cta">
          <div>
            <span>PLAN YOUR NEXT ADVENTURE</span>
            <h2>India is waiting. How will you travel?</h2>
            <p>Discover destinations and plan a memorable journey with Prakriti.</p>
          </div>

          <Link to="/planner" className="transport-primary-btn">
            Plan My Journey <ArrowRight size={18} />
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default TravelTransport;







