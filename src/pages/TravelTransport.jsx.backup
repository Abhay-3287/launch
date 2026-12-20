import React from "react";
import { Link } from "react-router-dom";
import {
  CarFront,
  Bus,
  Bike,
  Car,
  ArrowRight,
  ShieldCheck,
  Headphones,
  BadgeCheck,
  MapPin,
  Users,
  Clock3,
  Building2,
  Route,
  Plane,
  TrainFront,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./TravelTransport.css";

const services = [
  {
    icon: CarFront,
    title: "Car Rental",
    description: "Comfortable cars for city rides, family trips and long journeys.",
    tag: "Flexible Rides",
    color: "green",
  },
  {
    icon: Bus,
    title: "Bus Tickets",
    description: "Explore intercity travel options and popular bus routes.",
    tag: "Intercity Travel",
    color: "orange",
  },
  {
    icon: Bike,
    title: "Scooty Rental",
    description: "Discover destinations at your own pace with two-wheelers.",
    tag: "Explore Freely",
    color: "purple",
  },
  {
    icon: Car,
    title: "Tourist Vehicles",
    description: "Find suitable vehicles for sightseeing and group journeys.",
    tag: "Group Travel",
    color: "blue",
  },
];

const popularRoutes = [
  { from: "Delhi", to: "Jaipur", distance: "Approx. 280 km", time: "5–6 hours" },
  { from: "Delhi", to: "Agra", distance: "Approx. 230 km", time: "3–4 hours" },
  { from: "Jaipur", to: "Udaipur", distance: "Approx. 395 km", time: "6–7 hours" },
  { from: "Lucknow", to: "Varanasi", distance: "Approx. 320 km", time: "6–7 hours" },
];

function TravelTransport() {
  return (
    <div className="transport-page">
      <Navbar />

      <main>
        <section className="transport-hero">
          <div className="transport-hero-content">
            <span className="transport-eyebrow">
              <Route size={16} /> YOUR JOURNEY, YOUR WAY
            </span>

            <h1>
              Travel Across India,
              <br />
              <span>Without Limits.</span>
            </h1>

            <p>
              From comfortable car rides to bus journeys and local rentals,
              discover convenient ways to explore incredible India with Prakriti.
            </p>

            <div className="transport-hero-actions">
              <a href="#transport-services" className="transport-primary-btn">
                Explore Transport <ArrowRight size={18} />
              </a>
              <a href="#popular-routes" className="transport-secondary-btn">
                Popular Routes
              </a>
            </div>

            <div className="transport-trust-row">
              <span><ShieldCheck size={17} /> Travel with confidence</span>
              <span><MapPin size={17} /> Explore India</span>
            </div>
          </div>

          <div className="transport-hero-art">
            <div className="transport-art-circle">
              <CarFront size={112} strokeWidth={1.3} />
            </div>
            <div className="transport-floating-card transport-float-one">
              <Bus size={22} />
              <span>Bus Journeys</span>
            </div>
            <div className="transport-floating-card transport-float-two">
              <Bike size={22} />
              <span>Local Rentals</span>
            </div>
            <div className="transport-art-caption">
              <Plane size={17} /> Every journey begins somewhere.
            </div>
          </div>
        </section>

        <section className="transport-services section-container" id="transport-services">
          <div className="transport-section-heading">
            <span>TRAVEL YOUR WAY</span>
            <h2>Everything You Need to Move</h2>
            <p>Choose a travel option that matches your journey.</p>
          </div>

          <div className="transport-service-grid">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article className={`transport-service-card ${service.color}`} key={service.title}>
                  <div className="transport-service-icon"><Icon size={30} /></div>
                  <span className="transport-service-tag">{service.tag}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a href="#popular-routes" className="transport-card-link">
                    Explore options <ArrowRight size={16} />
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        <section className="transport-benefits">
          <div className="section-container">
            <div className="transport-section-heading">
              <span>THE PRAKRITI PROMISE</span>
              <h2>Travel with More Confidence</h2>
            </div>

            <div className="transport-benefit-grid">
              <div className="transport-benefit">
                <BadgeCheck size={29} />
                <h3>Verified Partners</h3>
                <p>Discover trusted transport providers as partnerships become available.</p>
              </div>
              <div className="transport-benefit">
                <ShieldCheck size={29} />
                <h3>Safer Journeys</h3>
                <p>Make informed travel choices with useful journey information.</p>
              </div>
              <div className="transport-benefit">
                <Headphones size={29} />
                <h3>Travel Assistance</h3>
                <p>Find helpful travel guidance while planning your next adventure.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="transport-agency section-container">
          <div className="transport-agency-content">
            <span>FOR TRANSPORT BUSINESSES</span>
            <h2>Are You a Transport Agency?</h2>
            <p>
              Connect with travellers exploring India. Register your agency
              with Prakriti and share your transport services with our community.
            </p>
            <a href="mailto:partnerships@prakriti.in?subject=Transport%20Agency%20Partnership"
              className="transport-primary-btn">
              Register Your Agency <ArrowRight size={18} />
            </a>
            <small>Partnership enquiry by email. Registration is subject to review.</small>
          </div>
          <div className="transport-agency-art">
            <Building2 size={76} />
            <Users size={42} />
          </div>
        </section>

        <section className="transport-routes section-container" id="popular-routes">
          <div className="transport-section-heading">
            <span>GET INSPIRED</span>
            <h2>Popular Bus Routes in India</h2>
            <p>Explore some well-known intercity travel connections.</p>
          </div>

          <div className="transport-route-grid">
            {popularRoutes.map((route) => (
              <article className="transport-route-card" key={`${route.from}-${route.to}`}>
                <div className="transport-route-icon"><Bus size={23} /></div>
                <div className="transport-route-cities">
                  <strong>{route.from}</strong>
                  <ArrowRight size={17} />
                  <strong>{route.to}</strong>
                </div>
                <div className="transport-route-meta">
                  <span><MapPin size={14} /> {route.distance}</span>
                  <span><Clock3 size={14} /> {route.time}</span>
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
