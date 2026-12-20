import {
  fetchSavedTrips,
  saveTripToServer,
  deleteSavedTripFromServer,
} from "../services/savedTripService";

import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  AlertTriangle,
  Search,
  Bell,
  Bookmark,
  Briefcase,
  Building2,
  CalendarDays,
  Car,
  Check,
  CheckCircle2,
  ChevronDown,
  Compass,
  CreditCard,
  Crown,
  Download,
  Heart,
  Hotel,
  IndianRupee,
  Leaf,
  LogOut,
  MapPin,
  MessageSquare,
  Moon,
  Plane,
  Plus,
  ReceiptText,
  RefreshCw,
  Send,
  Share2,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Sunrise,
  Ticket,
  Train,
  Trash2,
  Users,
  Utensils,
  Wallet,
  X,
} from "lucide-react";

import {
  allStatesList,
  allUtsList,
  getRegionByName,
  indiaRegions,
} from "../data/indiaData";
import { destinations } from "../data/destinationsData";
import { indiaDistricts } from "../data/indiaDistrictsData";
import {
  generateSmartItinerary,
  createBookingReference,
  DURATION_OPTIONS,
  PROMPT_SUGGESTIONS,
} from "../services/aiPlannerService";
import { sendAIChatMessage } from "../services/aiChatService";
import { useAuth } from "../context/AuthContext";
import cultureImage from "../assets/indian-classical-dancers.png";
import "./AIPlanner.css";

const currency = new Intl.NumberFormat("en-IN");

function AIPlanner() {
  const location = useLocation();
  const { currentUser, logout } = useAuth();

  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2800);
  };

  // Selected region
  const initialRegionName = location.state?.state || location.state?.destination;
  const [selectedRegion, setSelectedRegion] = useState(() =>
    getRegionByName(initialRegionName || "Himachal Pradesh")
  );
  const [prevLocationKey, setPrevLocationKey] = useState(location.key);
  const [selectedDistrict, setSelectedDistrict] = useState("All");

  const availableDistricts = useMemo(() => {
    const stateKey = Object.keys(indiaDistricts).find(
      (key) => key.toLowerCase() === selectedRegion.name.toLowerCase()
    );
    return stateKey ? indiaDistricts[stateKey].map((district) => district.name) : [];
  }, [selectedRegion.name]);

  if (location.key !== prevLocationKey) {
    setPrevLocationKey(location.key);
    const newTarget = location.state?.state || location.state?.destination;
    if (newTarget) {
      setSelectedRegion(getRegionByName(newTarget));
    }
  }

  // Duration & Dates
  const [durationDays, setDurationDays] = useState(5);
  const [travelDates, setTravelDates] = useState(
    "10 May 2026 - 14 May 2026 (4 Nights / 5 Days)"
  );

  // Budget, Style & Group
  const [budget, setBudget] = useState(25000);
  const [travellers, setTravellers] = useState("2 Travellers (Couple / Friends)");
  const [foodPreference, setFoodPreference] = useState("Vegetarian");
  const [interests, setInterests] = useState(["Nature & Adventure", "Local Culture"]);
  const [planMode, setPlanMode] = useState("Balanced");
  const [customPrompt, setCustomPrompt] = useState("");

  // Stays & Destination Dropdown
  const [selectedHotel, setSelectedHotel] = useState(
    () => selectedRegion.stays?.[0] || null
  );
  const [openMenu, setOpenMenu] = useState(null);
  const [destinationSearch, setDestinationSearch] = useState("");
  const [activeTab, setActiveTab] = useState("Itinerary");

  // AI Generation Progress Modal
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(1);

  // Dynamic Day-by-day Itinerary State
  const [itineraryDays, setItineraryDays] = useState(() =>
    generateSmartItinerary({
      region: selectedRegion,
      daysCount: 5,
      interests: ["Nature & Adventure", "Local Culture"],
      customPrompt: "",
      planMode: "Balanced",
      foodPreference: "Vegetarian",
      district: selectedDistrict,
    })
  );

  // Re-sync hotel and itinerary when region changes
  useEffect(() => {
    setSelectedHotel(selectedRegion.stays?.[0] || null);
    setItineraryDays(
      generateSmartItinerary({
        region: selectedRegion,
        daysCount: durationDays,
        interests,
        customPrompt,
        planMode,
        foodPreference,
        district: selectedDistrict,
      })
    );
  }, [selectedRegion, selectedDistrict]);

  // Saved Trips & User Bookings
  const [savedTrips, setSavedTrips] = useState(() => {
    try {
      const stored = localStorage.getItem("prakriti_saved_trips");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [userBookings, setUserBookings] = useState(() => {
    try {
      const stored = localStorage.getItem("prakriti_user_bookings");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);
  const [activeDrawerTab, setActiveDrawerTab] = useState("saved"); // "saved" | "bookings"

  // Booking Modal
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [bookForm, setBookForm] = useState({
    name: currentUser?.name || "Explorer",
    email: currentUser?.email || "user@example.com",
    phone: "+91 98765 43210",
    requests: "Near city center with vegetarian dining options",
  });

  // Keep user info fresh in booking form
  useEffect(() => {
    if (currentUser) {
      setBookForm((prev) => ({
        ...prev,
        name: currentUser.name || prev.name,
        email: currentUser.email || prev.email,
      }));
    }
  }, [currentUser]);

  // AI Co-Pilot Chat
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);
  const [aiChatMessages, setAiChatMessages] = useState([
    {
      sender: "assistant",
      text: `Namaste! I'm your Prakriti AI Travel Co-Pilot for **${selectedRegion.name}**.\n\nAsk me anything about local weather, dress codes, hidden gems, street food, or travel costs!`,
      time: "Just now",
    },
  ]);
  const [aiChatInput, setAiChatInput] = useState("");
  const [isAIChatLoading, setIsAIChatLoading] = useState(false);
  const [aiTripContext, setAiTripContext] = useState(() => ({
    destination: selectedRegion.name,
    durationDays,
    budget,
    travellers,
    planMode,
    foodPreference,
    district: selectedDistrict,
    startingCity: "",
  }));

  // Persist storage
  useEffect(() => {
    try {
      localStorage.setItem("prakriti_saved_trips", JSON.stringify(savedTrips));
    } catch {
      // ignore
    }
  }, [savedTrips]);

  useEffect(() => {
    try {
      localStorage.setItem("prakriti_user_bookings", JSON.stringify(userBookings));
    } catch {
      // ignore
    }
  }, [userBookings]);

  const toggleMenu = (name) =>
    setOpenMenu((current) => (current === name ? null : name));

  const toggleInterest = (interest) => {
    setInterests((current) =>
      current.includes(interest)
        ? current.filter((item) => item !== interest)
        : [...current, interest]
    );
  };

  // Travellers multiplier
  const travellersCount = useMemo(() => {
    if (travellers.startsWith("1")) return 1;
    if (travellers.startsWith("4")) return 4;
    if (travellers.startsWith("6")) return 6;
    return 2;
  }, [travellers]);

  // Dynamic budget calculation based on budget, mode, and travellers
  const budgetItems = useMemo(() => {
    const total = Number(budget);
    let shares = { stay: 40, food: 22, transport: 22, activities: 11, others: 5 };

    if (planMode === "Budget Saver") {
      shares = { stay: 32, food: 22, transport: 24, activities: 14, others: 8 };
    } else if (planMode === "Luxury") {
      shares = { stay: 48, food: 20, transport: 18, activities: 10, others: 4 };
    }

    const stayVal = Math.round((total * shares.stay) / 100);
    const foodVal = Math.round((total * shares.food) / 100);
    const transportVal = Math.round((total * shares.transport) / 100);
    const activitiesVal = Math.round((total * shares.activities) / 100);
    const othersVal = total - (stayVal + foodVal + transportVal + activitiesVal);

    return [
      {
        title: "Stay",
        subtitle: selectedHotel ? selectedHotel.name : "Hotels & Stays",
        value: stayVal,
        share: shares.stay,
        detail: `${durationDays - 1} Nights â€¢ ${travellers}`,
        note: `â‚¹${currency.format(Math.round(stayVal / Math.max(1, durationDays - 1)))} / night avg`,
        extra: selectedHotel
          ? `Selected: ${selectedHotel.name} (${selectedHotel.type})`
          : `${planMode === "Luxury" ? "Palace / 5-Star" : planMode === "Budget Saver" ? "Hostels / Homestays" : "Comfort Resorts"} Selected`,
        color: "#2f7de1",
        Icon: Hotel,
      },
      {
        title: "Food",
        subtitle: `${foodPreference} Dining`,
        value: foodVal,
        share: shares.food,
        detail: `â‚¹${currency.format(Math.round(foodVal / durationDays))} / day avg`,
        note: "Authentic Regional Cuisine",
        extra: `${foodPreference} friendly verified restaurants`,
        color: "#2b9d77",
        Icon: Utensils,
      },
      {
        title: "Transport",
        subtitle: "Intercity + Local Cabs",
        value: transportVal,
        share: shares.transport,
        detail: "All Transfers & Sightseeing",
        note:
          planMode === "Luxury"
            ? "Private SUV Transfers"
            : planMode === "Budget Saver"
            ? "Express Trains & Buses"
            : "Dedicated Cab Rental",
        extra: "Airport / station transfers included",
        color: "#ff6a35",
        Icon: Car,
      },
      {
        title: "Activities",
        subtitle: "Sightseeing & Passes",
        value: activitiesVal,
        share: shares.activities,
        detail: `${selectedRegion.activities?.length || 4} Curated Experiences`,
        note: "All Entry Passes",
        extra: interests.join(", ") || "General Sightseeing",
        color: "#8f50e8",
        Icon: Ticket,
      },
      {
        title: "Others",
        subtitle: "Souvenirs & Buffer",
        value: othersVal,
        share: shares.others,
        detail: "Local Shopping & Tips",
        note: "Contingency Fund",
        extra: "Emergency buffer included",
        color: "#e94d88",
        Icon: ReceiptText,
      },
    ];
  }, [
    budget,
    planMode,
    travellers,
    foodPreference,
    selectedRegion,
    interests,
    durationDays,
    selectedHotel,
  ]);

  const totalEstimated = useMemo(
    () => budgetItems.reduce((sum, item) => sum + item.value, 0),
    [budgetItems]
  );

  const usedPercentage = useMemo(() => {
    return Math.round((totalEstimated / Number(budget)) * 100);
  }, [budget, totalEstimated]);

  const remaining = Number(budget) - totalEstimated;

  // Optimized comparison items
  const optimizedItems = useMemo(() => {
    return [
      [
        "Stay",
        `â‚¹${currency.format(Math.round(budgetItems[0].value * 0.85))}`,
        `â‚¹${currency.format(budgetItems[0].value)}`,
        Building2,
      ],
      [
        "Food",
        `â‚¹${currency.format(Math.round(budgetItems[1].value * 0.9))}`,
        `â‚¹${currency.format(budgetItems[1].value)}`,
        Utensils,
      ],
      [
        "Transport",
        `â‚¹${currency.format(Math.round(budgetItems[2].value * 0.88))}`,
        `â‚¹${currency.format(budgetItems[2].value)}`,
        Car,
      ],
      [
        "Activities",
        `â‚¹${currency.format(Math.round(budgetItems[3].value * 0.92))}`,
        `â‚¹${currency.format(budgetItems[3].value)}`,
        Ticket,
      ],
      [
        "Others",
        `â‚¹${currency.format(Math.round(budgetItems[4].value * 0.8))}`,
        `â‚¹${currency.format(budgetItems[4].value)}`,
        Briefcase,
      ],
    ];
  }, [budgetItems]);

  const isCurrentTripSaved = savedTrips.some(
    (t) =>
      t.id === selectedRegion.id &&
      t.planMode === planMode &&
      t.durationDays === durationDays
  );

 const handleToggleSaveTrip = async () => {
  try {
    if (isCurrentTripSaved) {
      const existingTrip = savedTrips.find(
        (t) =>
          t.id === selectedRegion.id &&
          t.planMode === planMode &&
          t.durationDays === durationDays
      );

      if (!existingTrip) return;

      if (existingTrip._id) {
        await deleteSavedTripFromServer(existingTrip._id);
      }

      const updatedTrips = await fetchSavedTrips();
      setSavedTrips(updatedTrips);

      showToast("Trip removed from Saved Trips");
    } else {
      const newTrip = {
        id: selectedRegion.id,
        name: selectedRegion.name,
        type: selectedRegion.type,
        capital: selectedRegion.capital,
        tagline: selectedRegion.tagline,
        heroImage: selectedRegion.heroImage,
        budget,
        planMode,
        travellers,
        durationDays,
        dates: travelDates,
        customPrompt,
        savedAt: new Date().toLocaleDateString("en-IN", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
      };

      await saveTripToServer(newTrip);

      const updatedTrips = await fetchSavedTrips();
      setSavedTrips(updatedTrips);

      showToast(`Trip to ${selectedRegion.name} saved!`);
    }
  } catch (error) {
    showToast(error.message || "Unable to update saved trip");
  }
};

  // Generate AI Trip with animated multi-step progression
  const handleGenerateTrip = () => {
    setIsGenerating(true);
    setGenerationStep(1);

    const t1 = setTimeout(() => setGenerationStep(2), 350);
    const t2 = setTimeout(() => setGenerationStep(3), 700);
    const t3 = setTimeout(() => setGenerationStep(4), 1050);

    setTimeout(() => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);

      const newItinerary = generateSmartItinerary({
        region: selectedRegion,
        daysCount: durationDays,
        interests,
        customPrompt,
        planMode,
        foodPreference,
        district: selectedDistrict,
      });

      setItineraryDays(newItinerary);
      setIsGenerating(false);
      showToast(`âœ¨ Generated ${durationDays}-Day AI plan for ${selectedRegion.name}!`);
      setActiveTab("Itinerary");
    }, 1400);
  };

  // Single Day Regeneration
  const handleRegenerateDay = (dayNum) => {
    const updated = itineraryDays.map((d) => {
      if (d.day === dayNum) {
        return {
          ...d,
          morning: `âœ¨ AI Refined: Sunrise walk & exploration of scenic lookouts near ${d.location}`,
          afternoon: `âœ¨ AI Refined: Curated ${foodPreference} cultural lunch & handicraft trail`,
          evening: `âœ¨ AI Refined: Sunset viewpoints & evening traditional musical leisure`,
        };
      }
      return d;
    });
    setItineraryDays(updated);
    showToast(`Day ${dayNum} itinerary regenerated!`);
  };

  // Add an activity to a day
  const handleAddActivityToItinerary = (activity) => {
    if (!itineraryDays.length) return;
    const targetDay = 1;
    const updated = itineraryDays.map((d) => {
      if (d.day === targetDay) {
        return {
          ...d,
          afternoon: `${d.afternoon} â€¢ Added: ${activity.title}`,
        };
      }
      return d;
    });
    setItineraryDays(updated);
    showToast(`Added "${activity.title}" to Day ${targetDay}!`);
    setActiveTab("Itinerary");
  };

  const handleShareTrip = () => {
    if (navigator.share) {
      navigator
        .share({
          title: `Prakriti Trip to ${selectedRegion.name}`,
          text: `Check out my customized ${durationDays}-day ${planMode} trip to ${selectedRegion.name} for â‚¹${currency.format(budget)}!`,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard?.writeText(window.location.href);
      showToast("Trip itinerary link copied to clipboard!");
    }
  };

  const handlePrintPDF = () => {
    showToast("Preparing printable itinerary voucher...");
    setTimeout(() => {
      window.print();
    }, 400);
  };

  // Handle Confirm Booking
  const handleConfirmBooking = (e) => {
    e.preventDefault();
    const bookingRef = createBookingReference();
    const newBooking = {
      id: bookingRef,
      regionName: selectedRegion.name,
      regionType: selectedRegion.type,
      heroImage: selectedRegion.heroImage,
      dates: travelDates,
      travellers: travellers,
      durationDays: durationDays,
      planMode: planMode,
      hotelName: selectedHotel?.name || "Vetted Heritage Stay",
      foodPreference: foodPreference,
      totalAmount: totalEstimated,
      leadName: bookForm.name,
      phone: bookForm.phone,
      email: bookForm.email,
      requests: bookForm.requests,
      bookedAt: new Date().toLocaleDateString("en-IN", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    };

    setUserBookings((prev) => [newBooking, ...prev]);
    setIsBookModalOpen(false);
    setActiveDrawerTab("bookings");
    setIsSavedDrawerOpen(true);
    showToast(`ðŸŽ‰ Booking ${bookingRef} Confirmed! A travel advisor will contact you.`);
  };

  // AI Co-Pilot Message Send
  const handleSendAIChat = async (textToSend = null) => {
    const query = (textToSend ?? aiChatInput).trim();

    if (!query || isAIChatLoading) return;

    const nextContext = { ...aiTripContext };

    const normalizedQuery = query.toLowerCase();

    // Detect and retain the user's starting city.
    const startingCityPatterns = [
      /\b(?:starting city|starting point|start city|from)\s+(?:is\s+)?([a-z][a-z\s.-]{1,35}?)(?=\s+(?:se|to|for|hai|hi|hoga|karunga|karungi|travel|trip)\b|[,!.]|$)/i,
      /\b(?:main|mai|hum)\s+([a-z][a-z\s.-]{1,35}?)\s+se\b/i,
      /^([a-z][a-z\s.-]{1,35}?)\s+se(?:\s+hi)?(?:\s|$|[,.!?])/i,
    ];

    for (const pattern of startingCityPatterns) {
      const match = query.match(pattern);

      if (match?.[1]) {
        nextContext.startingCity = match[1].trim();
        break;
      }
    }

    // Build destination keywords automatically from existing India data.
    const regionKeywords = indiaRegions.flatMap((region) => [
      {
        name: region.name,
        destination: region.name,
        state: region.name,
      },
      ...(region.capital
        ? [{
            name: region.capital,
            destination: region.capital,
            state: region.name,
          }]
        : []),
      ...(region.places || []).map((place) => ({
        name: place,
        destination: place,
        state: region.name,
      })),
    ]);

    const cityKeywords = destinations.map((item) => ({
      name: item.name,
      destination: item.name,
      state: item.state,
    }));

    const allDestinationKeywords = [
      ...regionKeywords,
      ...cityKeywords,
    ].sort((a, b) => b.name.length - a.name.length);

    const matchedDestination = allDestinationKeywords.find((item) => {
      const escapedName = item.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const pattern = new RegExp(`(^|[^a-z])${escapedName}($|[^a-z])`, "i");
      return pattern.test(normalizedQuery);
    });

    if (matchedDestination) {
      nextContext.destination = matchedDestination.destination;
      nextContext.destinationState = matchedDestination.state;
    }

    const budgetMatch = query.match(
      /(?:₹|rs\.?|inr)\s*([\d,]+)|([\d,]+)\s*(?:rupees|rs\.?|rupaye)/i
    );

    if (budgetMatch) {
      const amount = Number(
        (budgetMatch[1] || budgetMatch[2]).replace(/,/g, "")
      );

      if (Number.isFinite(amount) && amount > 0) {
        nextContext.budget = amount;
      }
    }

    const durationMatch = query.match(/(\d+)\s*(?:days?|din)\b/i);

    if (durationMatch) {
      const days = Number(durationMatch[1]);

      if (days > 0 && days <= 30) {
        nextContext.durationDays = days;
      }
    }

    setAiTripContext(nextContext);

    const userMsg = {
      sender: "user",
      text: query,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const previousHistory = aiChatMessages.map(({ sender, text }) => ({
      sender,
      text,
    }));

    setAiChatMessages((prev) => [...prev, userMsg]);
    setAiChatInput("");
    setIsAIChatLoading(true);

    try {
      const answer = await sendAIChatMessage({
        question: query,
        region: { name: nextContext.destination },
        planDetails: nextContext,
        history: previousHistory,
      });

      setAiChatMessages((prev) => [
        ...prev,
        {
          sender: "assistant",
          text: answer,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    } catch (error) {
      setAiChatMessages((prev) => [
        ...prev,
        {
          sender: "assistant",
          text: `Sorry, AI Co-Pilot se connect nahi ho paaya. ${error.message}`,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    } finally {
      setIsAIChatLoading(false);
    }
  };

  // Filtered states and UTs for dropdown
  const filteredStates = useMemo(() => {
    if (!destinationSearch.trim()) return allStatesList;
    return allStatesList.filter((s) =>
      s.toLowerCase().includes(destinationSearch.toLowerCase().trim())
    );
  }, [destinationSearch]);

  const filteredUts = useMemo(() => {
    if (!destinationSearch.trim()) return allUtsList;
    return allUtsList.filter((u) =>
      u.toLowerCase().includes(destinationSearch.toLowerCase().trim())
    );
  }, [destinationSearch]);

  return (
    <div className="planner-page">
      {toast && (
        <div className="planner-toast" role="status">
          {toast}
        </div>
      )}

      {/* NAVBAR */}
      <header className="planner-navbar">
        <Link to="/home" className="brand" aria-label="Prakriti home">
          <div className="brand-logo" aria-hidden="true">
            P
          </div>
          <div className="brand-text">
            <h2>Prakriti</h2>
            <span>Discover Incredible India</span>
          </div>
        </Link>

        <nav aria-label="Primary navigation">
          <Link to="/home">Home</Link>
          <Link to="/explore">Explore</Link>
          <Link to="/planner" className="nav-active">
            AI Planner
          </Link>
          <Link to="/stories">Diaries</Link>
        </nav>

        <div className="nav-right">
          <button
            className={savedTrips.length > 0 ? "nav-toggle active" : "nav-toggle"}
            aria-label="Saved trips"
            onClick={() => {
              setActiveDrawerTab("saved");
              setIsSavedDrawerOpen(true);
            }}
          >
            <Heart size={18} fill={savedTrips.length > 0 ? "currentColor" : "none"} />
            <span>Saved ({savedTrips.length})</span>
          </button>
          <button
            aria-label="My bookings"
            onClick={() => {
              setActiveDrawerTab("bookings");
              setIsSavedDrawerOpen(true);
            }}
          >
            <Bookmark size={18} />
            <span>My Bookings ({userBookings.length})</span>
          </button>
          <button
            className="notification"
            aria-label="Notifications"
            onClick={() => showToast("AI Planner is optimized with 2026 regional routes")}
          >
            <Bell size={18} />
            <b>1</b>
          </button>
          <div className="profile">
            <img src={cultureImage} alt="User profile" />
            <span>Hi, {currentUser?.name || "Explorer"}</span>
          </div>
          <button
            className="planner-logout-btn"
            onClick={logout}
            aria-label="Logout"
            title="Log out of your account"
          >
            <LogOut size={13} />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* MAIN THREE-COLUMN LAYOUT */}
      <main className="planner-layout">
        {/* LEFT PANEL: PREFERENCES FORM */}
        <aside className="left-panel">
          <section className="planner-card trip-form">
            <h1>
              Plan Your Trip with AI
              <Sparkles size={18} />
            </h1>
            <p>Select any of India's 28 States & 8 Union Territories.</p>

            {/* DESTINATION FIELD (SEARCHABLE ALL STATES & UTS) */}
            <div className="field-control">
              <span className="control-label">State / Union Territory</span>
              <button
                className="input-box"
                type="button"
                onClick={() => toggleMenu("destination")}
                aria-expanded={openMenu === "destination"}
              >
                <MapPin size={18} />
                <span className="destination-name-display">
                  {selectedRegion.name} ({selectedRegion.type})
                </span>
                <ChevronDown size={17} />
              </button>

              {openMenu === "destination" && (
                <div className="field-menu region-selector-menu">
                  <div className="menu-search-wrapper">
                    <Search size={16} />
                    <input
                      type="text"
                      placeholder="Search state or territory..."
                      value={destinationSearch}
                      onChange={(e) => setDestinationSearch(e.target.value)}
                      autoFocus
                    />
                  </div>

                  <div className="menu-regions-scroll">
                    {filteredStates.length > 0 && (
                      <div className="region-group">
                        <span className="region-group-header">28 States</span>
                        {filteredStates.map((stateName) => (
                          <button
                            key={stateName}
                            type="button"
                            className={
                              selectedRegion.name === stateName ? "active" : ""
                            }
                            onClick={() => {
                              setSelectedRegion(getRegionByName(stateName));
                              setOpenMenu(null);
                              setDestinationSearch("");
                              showToast(`Destination: ${stateName}`);
                            }}
                          >
                            <span>{stateName}</span>
                            {selectedRegion.name === stateName && (
                              <Check size={14} />
                            )}
                          </button>
                        ))}
                      </div>
                    )}

                    {filteredUts.length > 0 && (
                      <div className="region-group">
                        <span className="region-group-header">
                          8 Union Territories
                        </span>
                        {filteredUts.map((utName) => (
                          <button
                            key={utName}
                            type="button"
                            className={
                              selectedRegion.name === utName ? "active" : ""
                            }
                            onClick={() => {
                              setSelectedRegion(getRegionByName(utName));
                              setOpenMenu(null);
                              setDestinationSearch("");
                              showToast(`Destination: ${utName}`);
                            }}
                          >
                            <span>{utName}</span>
                            {selectedRegion.name === utName && (
                              <Check size={14} />
                            )}
                          </button>
                        ))}
                      </div>
                    )}

                    {filteredStates.length === 0 && filteredUts.length === 0 && (
                      <div className="no-regions-found">
                        No state or UT matched "{destinationSearch}"
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* DISTRICT SELECTOR */}
            <span className="control-label">District</span>
            <select
              className="district-select"
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              disabled={availableDistricts.length === 0}
            >
              <option value="All">All Districts</option>
              {availableDistricts.map((district) => (
                <option key={district} value={district}>
                  {district}
                </option>
              ))}
            </select>

            {/* DURATION SELECTOR */}
            <span className="control-label">Trip Duration</span>
            <div className="duration-selector">
              {DURATION_OPTIONS.map((opt) => (
                <button
                  key={opt.days}
                  type="button"
                  className={
                    durationDays === opt.days
                      ? "duration-btn active"
                      : "duration-btn"
                  }
                  onClick={() => {
                    setDurationDays(opt.days);
                    setTravelDates(
                      `10 May 2026 - ${10 + opt.days - 1} May 2026 (${opt.nights} Nights / ${opt.days} Days)`
                    );
                    showToast(`Updated to ${opt.days} Days`);
                  }}
                >
                  <strong>{opt.days} Days / {opt.nights}N</strong>
                  <span>{opt.badge}</span>
                </button>
              ))}
            </div>

            {/* CUSTOM AI PROMPT / SPECIAL DESIRES */}
            <div className="custom-prompt-wrapper">
              <span className="control-label">
                Custom AI Focus / Special Requests
              </span>
              <textarea
                className="custom-prompt-input"
                placeholder="e.g. Traveling with parents, want relaxed pace, photography stops, authentic local food..."
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
              />
              <span className="prompt-suggestions-title">
                <Sparkles size={12} /> Quick Focus Ideas:
              </span>
              <div className="prompt-suggestions-grid">
                {PROMPT_SUGGESTIONS.map((sug, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="prompt-chip"
                    onClick={() => {
                      setCustomPrompt(sug);
                      showToast(`Applied focus: ${sug}`);
                    }}
                  >
                    {sug}
                  </button>
                ))}
              </div>
            </div>

            {/* TRAVELLERS FIELD */}
            <Field
              name="travellers"
              label="Travellers"
              Icon={Users}
              value={travellers}
              select
              openMenu={openMenu}
              onToggle={toggleMenu}
              options={[
                "1 Traveller (Solo)",
                "2 Travellers (Couple / Friends)",
                "4 Travellers (Small Group / Family)",
                "6 Travellers (Group)",
              ]}
              onSelect={(value) => {
                setTravellers(value);
                setOpenMenu(null);
                showToast("Travellers updated");
              }}
            />

            {/* BUDGET SLIDER & QUICK PRESETS */}
            <label className="control-label" htmlFor="trip-budget">
              Total Budget <span>(for entire trip in INR)</span>
            </label>
            <div className="budget-input">
              <IndianRupee size={20} />
              <span>â‚¹{currency.format(budget)}</span>
            </div>
            <input
              id="trip-budget"
              type="range"
              min="5000"
              max="250000"
              step="2500"
              value={budget}
              onChange={(event) => setBudget(Number(event.target.value))}
            />
            <div className="budget-presets">
              {[
                { label: "â‚¹15K", val: 15000 },
                { label: "â‚¹35K", val: 35000 },
                { label: "â‚¹65K", val: 65000 },
                { label: "â‚¹1.2L", val: 120000 },
                { label: "â‚¹2.0L", val: 200000 },
              ].map((chip) => (
                <button
                  key={chip.val}
                  type="button"
                  className={
                    budget === chip.val ? "budget-chip active" : "budget-chip"
                  }
                  onClick={() => {
                    setBudget(chip.val);
                    showToast(`Set budget to â‚¹${currency.format(chip.val)}`);
                  }}
                >
                  {chip.label}
                </button>
              ))}
            </div>

            {/* INTERESTS */}
            <span className="control-label">Your Travel Interests</span>
            <div className="interest-list">
              {[
                "Nature & Adventure",
                "Photography",
                "Local Culture",
                "Spiritual",
                "Heritage & Forts",
                "Food & Dining",
              ].map((interest) => (
                <button
                  key={interest}
                  type="button"
                  className={interests.includes(interest) ? "selected" : ""}
                  aria-pressed={interests.includes(interest)}
                  onClick={() => toggleInterest(interest)}
                >
                  {interest}
                </button>
              ))}
            </div>

            {/* FOOD PREFERENCE */}
            <Field
              name="food"
              label="Food Preference"
              Icon={Utensils}
              value={foodPreference}
              select
              openMenu={openMenu}
              onToggle={toggleMenu}
              options={["Vegetarian", "Non-vegetarian", "Vegan", "Jain Food"]}
              onSelect={(value) => {
                setFoodPreference(value);
                setOpenMenu(null);
                showToast("Food preference updated");
              }}
            />

            <button
              className="generate-btn"
              type="button"
              disabled={isGenerating}
              onClick={handleGenerateTrip}
            >
              <Sparkles size={18} />
              {isGenerating ? "AI Optimizing Plan..." : "Generate My Trip"}
            </button>
          </section>

          {/* AI OPTIMIZATION MODES */}
          <section className="planner-card optimization">
            <h2>AI Trip Optimization</h2>
            <p>Choose your travel style & budget tier</p>
            <div className="plan-options">
              <PlanOption
                Icon={Wallet}
                title="Budget Saver"
                detail="Hostels & Shared Transit"
                active={planMode === "Budget Saver"}
                onClick={() => {
                  setPlanMode("Budget Saver");
                  showToast("Switched to Budget Saver mode");
                }}
              />
              <PlanOption
                Icon={Briefcase}
                title="Balanced"
                detail="Comfort Resorts & Cabs"
                active={planMode === "Balanced"}
                onClick={() => {
                  setPlanMode("Balanced");
                  showToast("Switched to Balanced mode");
                }}
              />
              <PlanOption
                Icon={Crown}
                title="Luxury"
                detail="5-Star Stays & Private SUV"
                active={planMode === "Luxury"}
                onClick={() => {
                  setPlanMode("Luxury");
                  showToast("Switched to Luxury mode");
                }}
              />
            </div>
            <div className="custom-note">
              <Sparkles size={16} />
              Personalized based on {selectedRegion.name}'s local 2026 rates.
            </div>
          </section>
        </aside>

        {/* CENTER PANEL: HERO + TABS + TAB CONTENT */}
        <section className="center-panel">
          {/* HERO BANNER */}
          <article className="trip-hero">
            <img
              src={selectedRegion.heroImage}
              alt={`${selectedRegion.name} landscape`}
            />
            <div className="trip-overlay">
              <div className="ai-badge">
                <Sparkles size={14} />
                AI Generated Trip â€¢ {selectedRegion.type}
              </div>
              <h2>
                {durationDays}-Day {selectedRegion.name} Journey
              </h2>
              <p>
                {selectedRegion.places?.slice(0, 4).join(" â€¢ ") ||
                  selectedRegion.capital}
              </p>
              <div className="trip-tags">
                <span>
                  <CalendarDays size={14} />
                  {durationDays} Days / {durationDays - 1} Nights
                </span>
                <span>
                  <Users size={14} />
                  {travellers.split("(")[0]}
                </span>
                <span>
                  <Wallet size={14} />
                  {planMode} Tier
                </span>
                <span>
                  <IndianRupee size={13} />
                  Est: â‚¹{currency.format(totalEstimated)}
                </span>
              </div>
            </div>
            <div className="hero-actions">
              <button
                type="button"
                onClick={handleToggleSaveTrip}
                className={isCurrentTripSaved ? "active-action" : ""}
              >
                <Heart
                  size={18}
                  fill={isCurrentTripSaved ? "#e70f1e" : "none"}
                  color={isCurrentTripSaved ? "#e70f1e" : "currentColor"}
                />
                {isCurrentTripSaved ? "Saved" : "Save Trip"}
              </button>
              <button type="button" onClick={handleShareTrip}>
                <Share2 size={18} />
                Share
              </button>
            </div>
          </article>

          {/* TAB BAR */}
          <div className="trip-tabs" role="tablist">
            {[
              "Itinerary",
              "Stay",
              "Food",
              "Transport",
              "Activities",
              "Budget",
              "Overview",
            ].map((tab) => (
              <button
                type="button"
                role="tab"
                className={tab === activeTab ? "active" : ""}
                aria-selected={tab === activeTab}
                key={tab}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* TAB CONTENT PANELS */}
          <div className="tab-render-area">
            {activeTab === "Itinerary" && (
              <ItineraryTab
                region={selectedRegion}
                interests={interests}
                days={itineraryDays}
                durationDays={durationDays}
                customPrompt={customPrompt}
                onRegenerateDay={handleRegenerateDay}
                onOpenActivities={() => setActiveTab("Activities")}
              />
            )}

            {activeTab === "Stay" && (
              <StayTab
                region={selectedRegion}
                planMode={planMode}
                travellersCount={travellersCount}
                selectedHotel={selectedHotel}
                onSelectHotel={(h) => {
                  setSelectedHotel(h);
                  showToast(`Selected hotel: ${h.name}`);
                }}
              />
            )}

            {activeTab === "Food" && (
              <FoodTab
                region={selectedRegion}
                foodPreference={foodPreference}
              />
            )}

            {activeTab === "Transport" && (
              <TransportTab
                region={selectedRegion}
                planMode={planMode}
                onAction={(m) => showToast(m)}
              />
            )}

            {activeTab === "Activities" && (
              <ActivitiesTab
                region={selectedRegion}
                onAdd={(act) => handleAddActivityToItinerary(act)}
              />
            )}

            {activeTab === "Budget" && (
              <BudgetTab
                budget={budget}
                totalEstimated={totalEstimated}
                remaining={remaining}
                usedPercentage={usedPercentage}
                budgetItems={budgetItems}
                planMode={planMode}
                onSwitchTab={(t) => setActiveTab(t)}
                onOptimize={() => {
                  setPlanMode("Budget Saver");
                  showToast("Switched to Budget Saver to lower expenses!");
                }}
              />
            )}

            {activeTab === "Overview" && (
              <OverviewTab
                region={selectedRegion}
                budget={budget}
                travellers={travellers}
                travelDates={travelDates}
                durationDays={durationDays}
                planMode={planMode}
                selectedHotel={selectedHotel}
                customPrompt={customPrompt}
              />
            )}
          </div>
        </section>

        {/* RIGHT PANEL: SMART OPTIMIZER & TOP PICKS */}
        <aside className="right-panel">
          <section className="side-card optimizer-card">
            <h2>
              <Briefcase size={18} />
              Smart Budget Optimizer
            </h2>

            <div
              className={
                remaining < 0 ? "cost-box current over" : "cost-box current"
              }
            >
              <div>
                <strong>
                  {remaining < 0 ? "Estimated (Exceeds Budget)" : "Estimated Total"}
                </strong>
                <b>â‚¹{currency.format(totalEstimated)}</b>
                <small>
                  {remaining < 0
                    ? `Exceeds by â‚¹${currency.format(Math.abs(remaining))}`
                    : `Within budget by â‚¹${currency.format(remaining)}`}
                </small>
              </div>
              {optimizedItems.map(([name, , current, Icon]) => (
                <MiniCost key={name} Icon={Icon} name={name} price={current} />
              ))}
            </div>

            <div className="cost-box optimized">
              <div>
                <strong>Budget Saver Mode</strong>
                <b>â‚¹{currency.format(Math.round(totalEstimated * 0.85))}</b>
                <small>
                  Save ~â‚¹{currency.format(Math.round(totalEstimated * 0.15))}
                </small>
              </div>
              {optimizedItems.map(([name, optimized, , Icon]) => (
                <MiniCost
                  key={name}
                  Icon={Icon}
                  name={name}
                  price={optimized}
                  select
                />
              ))}
              <button
                type="button"
                onClick={() => {
                  setPlanMode("Budget Saver");
                  showToast("Applied Budget Saver plan!");
                }}
              >
                <Check size={17} />
                Apply Budget Saver
              </button>
            </div>
          </section>

          {/* HOTEL RECOMMENDATIONS FOR SELECTED REGION */}
          <RecommendationBlock
            title={`${selectedRegion.name} Stays`}
            items={selectedRegion.stays || []}
            selectedHotel={selectedHotel}
            onSelectHotel={(h) => {
              setSelectedHotel(h);
              showToast(`Selected hotel: ${h.name}`);
            }}
            onViewAll={() => {
              setActiveTab("Stay");
              showToast("Opened Stays tab");
            }}
          />

          {/* FOOD RECOMMENDATIONS FOR SELECTED REGION */}
          <FoodRecommendationBlock
            title={`${selectedRegion.name} Dining`}
            items={selectedRegion.foods || []}
            onViewAll={() => {
              setActiveTab("Food");
              showToast("Opened Food tab");
            }}
          />
        </aside>
      </main>

      {/* BOTTOM ACTIONS BAR */}
      <footer className="bottom-actions">
        <button type="button" onClick={() => setActiveTab("Overview")}>
          <Wallet size={18} />
          Trip Overview
        </button>
        <button type="button" onClick={() => setActiveTab("Budget")}>
          <Briefcase size={18} />
          Compare Budget
        </button>
        <button type="button" onClick={handlePrintPDF}>
          <Download size={18} />
          Print / Download PDF
        </button>
        <button
          type="button"
          className="book-btn"
          onClick={() => setIsBookModalOpen(true)}
        >
          <CalendarDays size={18} />
          Book This Trip
        </button>
      </footer>

      {/* FLOATING AI CO-PILOT BUTTON */}
      <button
        type="button"
        className="ai-copilot-trigger"
        onClick={() => setIsAIChatOpen(true)}
        aria-label="Open AI Travel Assistant"
      >
        <Sparkles size={16} />
        <span>Ask AI Co-Pilot</span>
        <span className="ai-copilot-badge">Live</span>
      </button>

      {/* AI CO-PILOT DRAWER */}
      {isAIChatOpen && (
        <div className="drawer-backdrop" onClick={() => setIsAIChatOpen(false)}>
          <div className="copilot-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="copilot-header">
              <div className="copilot-title">
                <Sparkles size={20} color="#e77b00" />
                <div>
                  <h3>AI Travel Co-Pilot</h3>
                  <small>Grounded in {selectedRegion.name} Insights</small>
                </div>
              </div>
              <button
                type="button"
                className="drawer-close-btn"
                onClick={() => setIsAIChatOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="copilot-body">
              {aiChatMessages.map((msg, idx) => (
                <div key={idx} className={`copilot-message ${msg.sender}`}>
                  <div className="copilot-bubble">{msg.text}</div>
                  <span className="copilot-time">{msg.time}</span>
                </div>
              ))}

              {isAIChatLoading && (
                <div className="copilot-message assistant">
                  <div className="copilot-bubble">Thinking... Prakriti AI is preparing your answer.</div>
                </div>
              )}

              <div className="copilot-suggestions">
                <span className="prompt-suggestions-title">
                  Tap to ask instantly:
                </span>
                <button
                  type="button"
                  className="copilot-suggestion-btn"
                  disabled={isAIChatLoading}
                  onClick={() =>
                    handleSendAIChat(`What's the weather and best clothing in ${selectedRegion.name}?`)
                  }
                >
                  ðŸŒ¤ What's the weather & dress code?
                </button>
                <button
                  type="button"
                  className="copilot-suggestion-btn"
                  disabled={isAIChatLoading}
                  onClick={() =>
                    handleSendAIChat(`Recommend best ${foodPreference} local specialties in ${selectedRegion.name}`)
                  }
                >
                  ðŸ½ Top authentic {foodPreference} dishes?
                </button>
                <button
                  type="button"
                  className="copilot-suggestion-btn"
                  disabled={isAIChatLoading}
                  onClick={() =>
                    handleSendAIChat(`How to get from airport/railway station into ${selectedRegion.name}?`)
                  }
                >
                  ðŸš• Transit tips & airport taxi rates?
                </button>
              </div>
            </div>

            <form
              className="copilot-input-bar"
              onSubmit={(e) => {
                e.preventDefault();
                handleSendAIChat();
              }}
            >
              <input
                type="text"
                placeholder={`Ask about ${selectedRegion.name}...`}
                value={aiChatInput}
                disabled={isAIChatLoading}
                onChange={(e) => setAiChatInput(e.target.value)}
              />
              <button type="submit" className="copilot-send-btn" aria-label="Send" disabled={isAIChatLoading || !aiChatInput.trim()}>
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* SAVED TRIPS & BOOKINGS DRAWER */}
      {isSavedDrawerOpen && (
        <div
          className="drawer-backdrop"
          onClick={() => setIsSavedDrawerOpen(false)}
        >
          <div className="saved-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <div className="drawer-title">
                <Bookmark size={20} color="#1f6f43" />
                <h3>Your Travel Hub</h3>
              </div>
              <button
                type="button"
                className="drawer-close-btn"
                onClick={() => setIsSavedDrawerOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            {/* DRAWER TABS */}
            <div className="drawer-tabs">
              <button
                type="button"
                className={
                  activeDrawerTab === "saved"
                    ? "drawer-tab-btn active"
                    : "drawer-tab-btn"
                }
                onClick={() => setActiveDrawerTab("saved")}
              >
                Saved Itineraries ({savedTrips.length})
              </button>
              <button
                type="button"
                className={
                  activeDrawerTab === "bookings"
                    ? "drawer-tab-btn active"
                    : "drawer-tab-btn"
                }
                onClick={() => setActiveDrawerTab("bookings")}
              >
                Confirmed Bookings ({userBookings.length})
              </button>
            </div>

            <div className="drawer-body">
              {activeDrawerTab === "saved" ? (
                savedTrips.length === 0 ? (
                  <div className="empty-saved-state">
                    <Compass size={44} />
                    <h4>No saved trips yet</h4>
                    <p>
                      Click the "Save Trip" button on any generated itinerary to
                      bookmark it here.
                    </p>
                  </div>
                ) : (
                  savedTrips.map((trip, idx) => (
                    <div
                      key={`${trip.id}-${idx}`}
                      className="saved-trip-item"
                    >
                      <img src={trip.heroImage} alt={trip.name} />
                      <div className="saved-item-info">
                        <h4>
                          {trip.name} <span>({trip.type})</span>
                        </h4>
                        <p className="saved-date">{trip.dates}</p>
                        <div className="saved-tags">
                          <span>{trip.planMode}</span>
                          <span>â‚¹{currency.format(trip.budget)}</span>
                        </div>
                        <div className="saved-item-actions">
                          <button
                            type="button"
                            className="load-trip-btn"
                            onClick={() => {
                              setSelectedRegion(getRegionByName(trip.name));
                              setBudget(trip.budget);
                              setPlanMode(trip.planMode);
                              if (trip.durationDays) {
                                setDurationDays(trip.durationDays);
                              }
                              setIsSavedDrawerOpen(false);
                              showToast(`Loaded saved trip to ${trip.name}`);
                            }}
                          >
                            View Plan
                          </button>
                          onClick={async () => {
  try {
    if (!trip._id) {
      showToast("Invalid saved trip ID");
      return;
    }

    await deleteSavedTripFromServer(trip._id);

    const updatedTrips = await fetchSavedTrips();
    setSavedTrips(updatedTrips);

    showToast("Trip removed from saved");
  } catch (error) {
    showToast(error.message || "Unable to delete trip");
  }
}}
                        </div>
                      </div>
                    </div>
                  ))
                )
              ) : userBookings.length === 0 ? (
                <div className="empty-saved-state">
                  <CreditCard size={44} />
                  <h4>No confirmed bookings yet</h4>
                  <p>
                    Click "Book This Trip" on any plan to confirm your trip
                    voucher.
                  </p>
                </div>
              ) : (
                userBookings.map((b) => (
                  <div key={b.id} className="booking-voucher-card">
                    <div className="booking-ref-strip">
                      <span className="booking-ref-number">{b.id}</span>
                      <span className="booking-status-confirmed">
                        <CheckCircle2 size={13} /> Confirmed
                      </span>
                    </div>
                    <div className="booking-voucher-info">
                      <h4>{b.regionName} Expedition</h4>
                      <p>
                        <strong>Traveler:</strong> {b.leadName} ({b.phone})
                      </p>
                      <p>
                        <strong>Duration:</strong> {b.durationDays} Days â€¢{" "}
                        {b.travellers}
                      </p>
                      <p>
                        <strong>Selected Stay:</strong> {b.hotelName}
                      </p>
                      <div className="booking-voucher-price">
                        Total Amount: â‚¹{currency.format(b.totalAmount)}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* AI GENERATION STEP PROGRESS MODAL */}
      {isGenerating && (
        <div className="ai-progress-modal-backdrop">
          <div className="ai-progress-modal">
            <div className="ai-progress-spinner">
              <Sparkles size={28} />
            </div>
            <h3>Prakriti AI Engine</h3>
            <p>Synthesizing intelligent travel plan for {selectedRegion.name}...</p>

            <div className="ai-steps-list">
              <div
                className={`ai-step-item ${
                  generationStep > 1 ? "done" : generationStep === 1 ? "active" : ""
                }`}
              >
                {generationStep > 1 ? <Check size={16} /> : <Sparkles size={16} />}
                <span>1. Analyzing regional climate & 2026 connectivity routes</span>
              </div>
              <div
                className={`ai-step-item ${
                  generationStep > 2 ? "done" : generationStep === 2 ? "active" : ""
                }`}
              >
                {generationStep > 2 ? <Check size={16} /> : <Sparkles size={16} />}
                <span>2. Tailoring morning, afternoon & evening schedule</span>
              </div>
              <div
                className={`ai-step-item ${
                  generationStep > 3 ? "done" : generationStep === 3 ? "active" : ""
                }`}
              >
                {generationStep > 3 ? <Check size={16} /> : <Sparkles size={16} />}
                <span>3. Curating {foodPreference} dining & verified stays</span>
              </div>
              <div
                className={`ai-step-item ${
                  generationStep >= 4 ? "active" : ""
                }`}
              >
                <Sparkles size={16} />
                <span>4. Optimizing budget balance and emergency contingencies</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* BOOK TRIP MODAL */}
      {isBookModalOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setIsBookModalOpen(false)}
        >
          <div className="book-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Confirm Your Trip Booking</h3>
              <button
                type="button"
                onClick={() => setIsBookModalOpen(false)}
                className="modal-close-btn"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleConfirmBooking}>
              <div className="modal-body">
                <div className="modal-summary-banner">
                  <img
                    src={selectedRegion.heroImage}
                    alt={selectedRegion.name}
                  />
                  <div>
                    <strong>
                      {durationDays}-Day {selectedRegion.name} Expedition
                    </strong>
                    <span>{selectedRegion.tagline}</span>
                    <small>
                      {travelDates} â€¢ {travellers}
                    </small>
                  </div>
                </div>

                <div className="modal-pricing-table">
                  <div>
                    <span>Plan Tier</span>
                    <strong>{planMode}</strong>
                  </div>
                  <div>
                    <span>Selected Hotel</span>
                    <strong>
                      {selectedHotel?.name || "Verified Comfort Resort"}
                    </strong>
                  </div>
                  <div>
                    <span>Estimated Total</span>
                    <strong className="price-highlight">
                      â‚¹{currency.format(totalEstimated)}
                    </strong>
                  </div>
                </div>

                <div className="modal-form-inputs">
                  <label>Lead Traveler Full Name</label>
                  <input
                    type="text"
                    required
                    value={bookForm.name}
                    onChange={(e) =>
                      setBookForm({ ...bookForm, name: e.target.value })
                    }
                  />
                  <label>Contact Phone / WhatsApp</label>
                  <input
                    type="tel"
                    required
                    value={bookForm.phone}
                    onChange={(e) =>
                      setBookForm({ ...bookForm, phone: e.target.value })
                    }
                  />
                  <label>Email Address for Itinerary Voucher</label>
                  <input
                    type="email"
                    required
                    value={bookForm.email}
                    onChange={(e) =>
                      setBookForm({ ...bookForm, email: e.target.value })
                    }
                  />
                  <label>Special Requests / Dietary Notes</label>
                  <input
                    type="text"
                    value={bookForm.requests}
                    onChange={(e) =>
                      setBookForm({ ...bookForm, requests: e.target.value })
                    }
                  />
                </div>

                <div className="modal-assurances">
                  <span>
                    <ShieldCheck size={16} /> 100% Verified Partners
                  </span>
                  <span>
                    <Check size={16} /> Free Cancellation within 24h
                  </span>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setIsBookModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="confirm-book-btn">
                  <CreditCard size={18} />
                  Confirm Booking Voucher
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// TAB COMPONENTS
// =========================================================================

function ItineraryTab({
  region,
  interests,
  days,
  durationDays,
  customPrompt,
  onRegenerateDay,
  onOpenActivities,
}) {
  return (
    <section className="tab-pane itinerary-workspace">
      <div className="pane-intro">
        <div>
          <h2>
            {durationDays}-Day Curated Itinerary: {region.name}
          </h2>
          <p>
            Personalized for <strong>{region.name}</strong> â€¢ Focus:{" "}
            {customPrompt || interests.join(", ") || "All Sights"}
          </p>
        </div>
        <button
          type="button"
          className="pane-cta-btn"
          onClick={onOpenActivities}
        >
          <Plus size={16} /> Add Activities
        </button>
      </div>

      <div className="itinerary-timeline">
        {days.map((item) => (
          <article key={item.day} className="day-card">
            <div className="day-badge">
              <span>DAY</span>
              <strong>0{item.day}</strong>
            </div>

            <div className="day-content">
              <div className="day-header">
                <div>
                  <h3>{item.title}</h3>
                  <small style={{ color: "#5a6b5e", fontSize: "11px" }}>
                    ðŸ“ {item.location} â€¢ Est. Cost: â‚¹
                    {currency.format(item.estimatedCost)}
                  </small>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span className="day-tag">{item.activityTag}</span>
                  <button
                    type="button"
                    title="Regenerate Day Plan with AI"
                    style={{
                      background: "transparent",
                      border: "none",
                      color: "#1f6f43",
                      cursor: "pointer",
                      padding: "4px",
                    }}
                    onClick={() => onRegenerateDay(item.day)}
                  >
                    <RefreshCw size={14} />
                  </button>
                </div>
              </div>

              <div className="slots-grid">
                <div className="slot-item">
                  <div className="slot-label morning">
                    <Sunrise size={16} />
                    <span>Morning</span>
                  </div>
                  <p>{item.morning}</p>
                </div>

                <div className="slot-item">
                  <div className="slot-label afternoon">
                    <Sun size={16} />
                    <span>Afternoon</span>
                  </div>
                  <p>{item.afternoon}</p>
                </div>

                <div className="slot-item">
                  <div className="slot-label evening">
                    <Moon size={16} />
                    <span>Evening</span>
                  </div>
                  <p>{item.evening}</p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function StayTab({
  region,
  planMode,
  travellersCount,
  selectedHotel,
  onSelectHotel,
}) {
  const stays = region.stays || [];

  return (
    <section className="tab-pane stay-workspace">
      <div className="pane-intro">
        <div>
          <h2>Recommended Accommodations in {region.name}</h2>
          <p>
            Vetted hotels, boutique heritage havelis & resorts ({planMode} tier â€¢{" "}
            {travellersCount} {travellersCount === 1 ? "guest" : "guests"})
          </p>
        </div>
      </div>

      <div className="stays-grid">
        {stays.map((stay) => {
          const isSelected = selectedHotel?.name === stay.name;
          return (
            <article
              key={stay.name}
              className={isSelected ? "stay-card selected-stay" : "stay-card"}
            >
              {isSelected && (
                <div className="stay-selected-badge">
                  <Check size={12} /> Selected Stay
                </div>
              )}
              <div className="stay-card-image">
                <img src={stay.image} alt={stay.name} />
                {stay.tag && <span className="stay-tag-badge">{stay.tag}</span>}
                <span className="stay-type-badge">{stay.type}</span>
              </div>

              <div className="stay-card-body">
                <div className="stay-rating-row">
                  <span className="rating-pill">
                    <Star size={14} fill="currentColor" /> {stay.rating}
                  </span>
                  <span className="reviews-count">({stay.reviews} reviews)</span>
                </div>

                <h3>{stay.name}</h3>
                <p className="stay-location">
                  <MapPin size={14} /> {region.name}, India
                </p>

                <div className="stay-amenities">
                  <span>Free WiFi</span>
                  <span>Air Conditioned</span>
                  <span>Breakfast Included</span>
                  <span>Scenic View</span>
                </div>

                <div className="stay-footer">
                  <div>
                    <small>Price per night</small>
                    <strong>{stay.price}</strong>
                  </div>
                  <button
                    type="button"
                    className="select-stay-btn"
                    style={{
                      background: isSelected ? "#0a5629" : undefined,
                    }}
                    onClick={() => onSelectHotel(stay)}
                  >
                    {isSelected ? "Selected" : "Select Hotel"}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function FoodTab({ region, foodPreference }) {
  const foods = region.foods || [];

  return (
    <section className="tab-pane food-workspace">
      <div className="pane-intro">
        <div>
          <h2>Authentic Flavors of {region.name}</h2>
          <p>
            Local specialties & celebrated culinary spots â€¢ Filter:{" "}
            <strong>{foodPreference}</strong>
          </p>
        </div>
      </div>

      <div className="preference-banner">
        <Utensils size={20} />
        <div>
          <strong>Filtered for {foodPreference} Travelers</strong>
          <p>
            All highlighted dishes and recommendations accommodate your{" "}
            {foodPreference.toLowerCase()} dietary preferences.
          </p>
        </div>
      </div>

      <div className="foods-grid">
        {foods.map((food, idx) => (
          <article key={idx} className="food-card">
            <div className="food-badge-strip">
              <span className="food-tag">{food.tag}</span>
              <span className="food-rating">
                <Star size={13} fill="currentColor" /> {food.rating}
              </span>
            </div>
            <h3>{food.name}</h3>
            <div className="food-meta">
              <span>
                <IndianRupee size={15} /> {food.price}
              </span>
              <span className="cuisine-badge">Authentic Regional</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function TransportTab({ region, planMode, onAction }) {
  const t = region.transport || {};

  return (
    <section className="tab-pane transport-workspace">
      <div className="pane-intro">
        <div>
          <h2>Transit & Connectivity to {region.name}</h2>
          <p>
            How to reach, intercity transit, and local transfer guide ({planMode}{" "}
            tier)
          </p>
        </div>
      </div>

      <div className="transport-grid">
        <div className="transport-card">
          <div className="transport-icon-wrap air">
            <Plane size={24} />
          </div>
          <h3>Flight & Airport Access</h3>
          <p>
            {t.air || "Nearest domestic / international airport connections"}
          </p>
          <button
            type="button"
            onClick={() => onAction(`Flight routes for ${region.name} loaded`)}
          >
            Check Flight Options
          </button>
        </div>

        <div className="transport-card">
          <div className="transport-icon-wrap rail">
            <Train size={24} />
          </div>
          <h3>Railway Network</h3>
          <p>
            {t.rail ||
              "Key railway junctions with Vande Bharat / Express trains"}
          </p>
          <button
            type="button"
            onClick={() => onAction(`Train schedules for ${region.name} loaded`)}
          >
            Check Train Schedules
          </button>
        </div>

        <div className="transport-card">
          <div className="transport-icon-wrap road">
            <Car size={24} />
          </div>
          <h3>Road & Highway Routes</h3>
          <p>
            {t.road ||
              "Connected via national highways & state express corridors"}
          </p>
          <button
            type="button"
            onClick={() => onAction(`Rental cab rates for ${region.name} loaded`)}
          >
            Book Private Cab
          </button>
        </div>
      </div>
    </section>
  );
}

function ActivitiesTab({ region, onAdd }) {
  const activities = region.activities || [];

  return (
    <section className="tab-pane activities-workspace">
      <div className="pane-intro">
        <div>
          <h2>Top Experiences & Sightseeing in {region.name}</h2>
          <p>
            Tickets, heritage tours, adventure activities, and nature excursions
          </p>
        </div>
      </div>

      <div className="activities-grid">
        {activities.map((act) => (
          <article key={act.title} className="activity-card">
            <div className="activity-top">
              <span className="activity-category">{act.category}</span>
              <strong className="activity-cost">
                â‚¹{currency.format(act.cost)}
                <small>/ person</small>
              </strong>
            </div>
            <h3>{act.title}</h3>
            <p>
              Guided entry and priority pass included with the itinerary plan.
            </p>
            <button
              type="button"
              className="add-activity-btn"
              onClick={() => onAdd(act)}
            >
              <Plus size={16} /> Add to Itinerary
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

function BudgetTab({
  budget,
  totalEstimated,
  remaining,
  usedPercentage,
  budgetItems,
  planMode,
  onSwitchTab,
  onOptimize,
}) {
  return (
    <section className="budget-workspace">
      <div className="section-title">
        <h2>Smart Budget Breakdown</h2>
        <span>i</span>
      </div>

      <div className="budget-summary-grid">
        <div className="donut-panel">
          <div
            className="donut-chart"
            style={{
              "--blue": budgetItems[0]?.share || 40,
              "--green":
                (budgetItems[0]?.share || 40) + (budgetItems[1]?.share || 20),
              "--orange":
                (budgetItems[0]?.share || 40) +
                (budgetItems[1]?.share || 20) +
                (budgetItems[2]?.share || 25),
              "--purple": 95,
            }}
          >
            <div>
              <strong>â‚¹{currency.format(budget)}</strong>
              <span>Total Budget</span>
            </div>
          </div>
          <div className="budget-legend">
            {budgetItems.map((item) => (
              <div key={item.title}>
                <i style={{ background: item.color }} />
                <span>
                  {item.title} {item.subtitle && `(${item.subtitle})`}
                </span>
                <strong>
                  â‚¹{currency.format(item.value)} ({item.share}%)
                </strong>
              </div>
            ))}
          </div>
        </div>

        <div className="status-card">
          <span>Budget Status</span>
          <h3>
            {remaining >= 0 ? "On Track" : "Exceeds Budget"}
            <CheckCircle2
              size={20}
              color={remaining >= 0 ? "#087333" : "#ce0a12"}
            />
          </h3>
          <p>
            {remaining >= 0
              ? "You are safely within your allocated budget"
              : "Estimated costs exceed your set budget"}
          </p>
          <dl>
            <dt>Total Estimated Cost</dt>
            <dd>â‚¹{currency.format(totalEstimated)}</dd>
            <dt>{remaining >= 0 ? "Remaining Budget" : "Over Budget"}</dt>
            <dd className={remaining >= 0 ? "positive" : "negative"}>
              {remaining >= 0 ? "â‚¹" : "-â‚¹"}
              {currency.format(Math.abs(remaining))}
            </dd>
          </dl>
        </div>
      </div>

      <div className="usage-card">
        <div>
          <strong>Budget Usage</strong>
          <span>
            â‚¹{currency.format(totalEstimated)} of â‚¹{currency.format(budget)} used
          </span>
        </div>
        <div className="usage-meter">
          <i style={{ width: `${Math.min(100, usedPercentage)}%` }} />
        </div>
        <b>{usedPercentage}%</b>
      </div>

      <div className="category-grid">
        {budgetItems.map((item) => (
          <BudgetCategory
            key={item.title}
            item={item}
            onView={() => {
              const target = [
                "Stay",
                "Food",
                "Transport",
                "Activities",
              ].includes(item.title)
                ? item.title
                : "Overview";
              onSwitchTab(target);
            }}
          />
        ))}
      </div>

      {remaining < 0 && (
        <div className="alert-strip">
          <AlertTriangle size={24} />
          <div>
            <strong>Budget Alert!</strong>
            <span>
              Your trip is â‚¹{currency.format(Math.abs(remaining))} over your
              target budget.
            </span>
          </div>
          <div>
            <span>Over Budget</span>
            <b>â‚¹{currency.format(Math.abs(remaining))}</b>
          </div>
          <button type="button" onClick={onOptimize}>
            Optimize My Budget
          </button>
        </div>
      )}

      <div className="suggestion-strip">
        <Users size={24} />
        <div>
          <strong>AI Suggestion: Maximize Savings</strong>
          <span>
            Switched to <strong>{planMode}</strong> mode. Optimize hotel and
            transit choices to save up to 15%.
          </span>
          <ul>
            <li>
              <Building2 size={15} />
              Book stays with free breakfast
            </li>
            <li>
              <Utensils size={15} />
              Savor verified local dhabas & thalis
            </li>
            <li>
              <Train size={15} />
              Shared cabs & rail connectivity
            </li>
          </ul>
        </div>
        <button type="button" onClick={() => onSwitchTab("Stay")}>
          View Stays
        </button>
      </div>
    </section>
  );
}

function OverviewTab({
  region,
  budget,
  travellers,
  travelDates,
  durationDays,
  planMode,
  selectedHotel,
  customPrompt,
}) {
  const packingTips = region.packingTips || [
    "Comfortable cotton clothing",
    "Walking sneakers",
    "Sun protection",
  ];

  return (
    <section className="tab-pane overview-workspace">
      <div className="pane-intro">
        <div>
          <h2>Trip Overview: {region.name}</h2>
          <p>{region.tagline}</p>
        </div>
      </div>

      <div className="overview-summary-box">
        <p className="overview-description">{region.overview}</p>

        {customPrompt && (
          <div
            style={{
              background: "#eaf5ee",
              border: "1px solid #cce4d4",
              borderRadius: "8px",
              padding: "10px 14px",
              marginBottom: "16px",
              fontSize: "13px",
              color: "#184528",
            }}
          >
            <strong>âœ¨ Custom AI Travel Focus:</strong> {customPrompt}
          </div>
        )}

        <div className="overview-meta-grid">
          <div className="meta-card">
            <span className="meta-label">Region Type</span>
            <strong>{region.type}</strong>
          </div>
          <div className="meta-card">
            <span className="meta-label">Capital / Major Hub</span>
            <strong>{region.capital}</strong>
          </div>
          <div className="meta-card">
            <span className="meta-label">Best Time to Visit</span>
            <strong>{region.bestTime || "October to March"}</strong>
          </div>
          <div className="meta-card">
            <span className="meta-label">Selected Tier</span>
            <strong>{planMode}</strong>
          </div>
          <div className="meta-card">
            <span className="meta-label">Total Budget</span>
            <strong>â‚¹{currency.format(budget)}</strong>
          </div>
          <div className="meta-card">
            <span className="meta-label">Duration</span>
            <strong>{durationDays} Days / {durationDays - 1} Nights</strong>
          </div>
          <div className="meta-card">
            <span className="meta-label">Travellers</span>
            <strong>{travellers.split("(")[0]}</strong>
          </div>
          <div className="meta-card">
            <span className="meta-label">Selected Accommodation</span>
            <strong>{selectedHotel?.name || "Comfort Stays"}</strong>
          </div>
        </div>
      </div>

      <div className="packing-section">
        <h3>
          <CheckCircle2 size={18} /> Essential Packing Checklist for {region.name}
        </h3>
        <div className="packing-list">
          {packingTips.map((tip, idx) => (
            <div key={idx} className="packing-item">
              <input type="checkbox" id={`pack-${idx}`} defaultChecked />
              <label htmlFor={`pack-${idx}`}>{tip}</label>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// =========================================================================
// REUSABLE SUBCOMPONENTS
// =========================================================================

function Field({
  name,
  label,
  Icon,
  value,
  select = false,
  openMenu,
  onToggle,
  options = [],
  onSelect,
}) {
  return (
    <div className="field-control">
      <span className="control-label">{label}</span>
      <button
        className="input-box"
        type="button"
        onClick={() => select && onToggle(name)}
        aria-expanded={select ? openMenu === name : undefined}
      >
        <Icon size={18} />
        <span>{value}</span>
        {select && <ChevronDown size={17} />}
      </button>
      {select && openMenu === name && (
        <div className="field-menu">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              className={option === value ? "active" : ""}
              onClick={() => onSelect(option)}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function PlanOption({ Icon, title, detail, active = false, onClick }) {
  return (
    <button
      type="button"
      className={active ? "active" : ""}
      aria-pressed={active}
      onClick={onClick}
    >
      <Icon size={25} />
      <strong>{title}</strong>
      <span>
        {title === "Balanced"
          ? "( Best Value )"
          : title === "Luxury"
          ? "( More Comfort )"
          : "( Save More )"}
      </span>
      <small>{detail}</small>
      {active && <Check size={14} />}
    </button>
  );
}

function BudgetCategory({ item, onView }) {
  const Icon = item.Icon;

  return (
    <article className="category-card" style={{ "--category": item.color }}>
      <div>
        <Icon size={22} />
        <span>
          <strong>{item.title}</strong>
          <small>({item.subtitle})</small>
        </span>
      </div>
      <b>â‚¹{currency.format(item.value)}</b>
      <p>{item.detail}</p>
      <p>{item.note}</p>
      <button type="button" onClick={onView}>
        View Details â†’
      </button>
    </article>
  );
}

function MiniCost({ Icon, name, price, select = false }) {
  return (
    <div className="mini-cost">
      <span>
        <Icon size={15} />
        {name}
      </span>
      <b>{price}</b>
      {select && <ChevronDown size={14} />}
    </div>
  );
}

function RecommendationBlock({
  title,
  items,
  selectedHotel,
  onSelectHotel,
  onViewAll,
}) {
  return (
    <section className="side-card recommendation-card">
      <div className="side-heading">
        <h2>{title}</h2>
        <button type="button" onClick={onViewAll}>
          View All â†’
        </button>
      </div>
      {items.map((item) => {
        const isSelected = selectedHotel?.name === item.name;
        return (
          <article
            className={
              isSelected
                ? "recommendation selected-side-stay"
                : "recommendation"
            }
            key={item.name}
            style={{
              borderLeft: isSelected ? "4px solid #1f6f43" : undefined,
              background: isSelected ? "#f4faf6" : undefined,
              cursor: "pointer",
            }}
            onClick={() => onSelectHotel && onSelectHotel(item)}
          >
            <img src={item.image} alt={item.name} />
            <div>
              <strong>{item.name}</strong>
              <p>
                <span>â˜…</span>
                {item.rating}
                {item.reviews ? ` (${item.reviews} reviews)` : ""}
              </p>
              <small>{item.price} / night</small>
            </div>
            <aside>
              {isSelected ? (
                <b style={{ color: "#1f6f43" }}>âœ“ Selected</b>
              ) : (
                <b>{item.type}</b>
              )}
            </aside>
          </article>
        );
      })}
    </section>
  );
}

function FoodRecommendationBlock({ title, items, onViewAll }) {
  return (
    <section className="side-card recommendation-card">
      <div className="side-heading">
        <h2>{title}</h2>
        <button type="button" onClick={onViewAll}>
          View All â†’
        </button>
      </div>
      {items.map((item, idx) => (
        <article className="recommendation food-rec" key={idx}>
          <div>
            <strong>{item.name}</strong>
            <p>
              <span>â˜…</span>
              {item.rating}
            </p>
            <small>{item.price}</small>
          </div>
          <aside>
            <em>{item.tag}</em>
          </aside>
        </article>
      ))}
    </section>
  );
}

export default AIPlanner;

















