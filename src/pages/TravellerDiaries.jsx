import React, { useState, useMemo, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  ArrowRight,
  User,
  Compass,
  Bot,
  CalendarDays,
  Heart,
  Share2,
  Quote,
  Star,
  X,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  LayoutGrid,
  Leaf,
  Landmark,
  Mountain,
  Building2,
  Theater,
  Utensils,
  Camera,
  Trophy,
  ShieldCheck,
  Headphones,
  Users,
  LogOut,
  Globe2,
  ExternalLink,
  Pencil,
  Trash2,
  ImagePlus,
  Plus,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { allStatesList, allUtsList } from "../data/indiaData";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./TravellerDiaries.css";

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

// CATEGORIES
const DIARY_CATEGORIES = [
  { id: "All", label: "All", icon: LayoutGrid },
  { id: "Nature", label: "Nature", icon: Leaf },
  { id: "Spiritual", label: "Spiritual", icon: Landmark },
  { id: "Adventure", label: "Adventure", icon: Mountain },
  { id: "Heritage", label: "Heritage", icon: Building2 },
  { id: "Culture", label: "Culture", icon: Theater },
  { id: "Food", label: "Food", icon: Utensils },
];

// DIARIES DATA
const INITIAL_DIARIES = [
  {
    id: "varanasi-diary",
    badge: "FEATURED",
    badgeColor: "orange",
    category: "Spiritual",
    image: varanasiImg,
    daysBadge: "5 Days",
    rating: 4.9,
    author: {
      name: "Ananya Sharma",
      location: "Varanasi, Uttar Pradesh",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    },
    title: "Spiritual awakening in the holy city of Varanasi",
    quote: "The Ganga Aarti at Dashashwamedh Ghat is something that stays with you forever.",
    thumbnails: [varanasiImg, templeImg, heroImg],
    extraPhotosCount: 12,
    budget: "₹ 6,500",
    duration: "5 Days",
    durationDays: 5,
    travelled: "2 Friends",
    likes: 2420,
    destName: "Varanasi",
    destState: "Uttar Pradesh",
    fullStory:
      "Arriving at Varanasi by dawn, the mist rising over the sacred Ganga River felt timeless. We took a morning wooden boat ride from Assi Ghat to Manikarnika Ghat, witnessing centuries-old chants and rituals. At dusk, the Maha Ganga Aarti enveloped our senses with the rhythm of conch shells and blazing brass lamps. Prakriti AI's smart temple guide helped us bypass crowded alleys and discover hidden rooftop cafes serving traditional malaiyo and banarasi kachori.",
    highlights: ["Sunrise Ganga Boat Ride", "Kashi Vishwanath Temple", "Dashashwamedh Ghat Aarti", "Sarnath Excursion"],
  },
  {
    id: "manali-diary",
    badge: "TRENDING",
    badgeColor: "green",
    category: "Adventure",
    image: himalayasImg,
    daysBadge: "4 Days",
    rating: 4.8,
    author: {
      name: "Rohit Verma",
      location: "Manali, Himachal Pradesh",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    },
    title: "Mountains, peace and unforgettable views",
    quote: "Manali is beautiful, but Solang Valley took my breath away!",
    thumbnails: [himalayasImg, waterfallImg, desertImg],
    extraPhotosCount: 8,
    budget: "₹ 8,200",
    duration: "4 Days",
    durationDays: 4,
    travelled: "Solo Trip",
    likes: 1890,
    destName: "Manali",
    destState: "Himachal Pradesh",
    fullStory:
      "Trekking solo across the snow-clad Solang Valley was one of the most liberating journeys of my life. Waking up in Old Manali to the sound of pine trees rustling in the crisp mountain wind, sipping hot ginger lemon honey tea, and paragliding with panoramic views of the Pir Panjal range. Prakriti's offline route tracker kept me confident even without cellular signal.",
    highlights: ["Solang Snow Valley", "Old Manali Cafes", "Jogini Waterfall Hike", "Atal Tunnel Pass"],
  },
  {
    id: "hampi-diary",
    badge: "POPULAR",
    badgeColor: "purple",
    category: "Heritage",
    image: hampiImg,
    daysBadge: "3 Days",
    rating: 4.7,
    author: {
      name: "Priya Nair",
      location: "Hampi, Karnataka",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    },
    title: "Stepping back in time at the ruins of Hampi",
    quote: "Every corner of Hampi has a story to tell. History comes alive here.",
    thumbnails: [hampiImg, heritageImg, fortImg],
    extraPhotosCount: 10,
    budget: "₹ 5,800",
    duration: "3 Days",
    durationDays: 3,
    travelled: "3 Friends",
    likes: 1540,
    destName: "Hampi",
    destState: "Karnataka",
    fullStory:
      "Cycling along ancient 14th-century Vijayanagara ruins felt like exploring an open-air time machine. The iconic Stone Chariot at Vittala Temple, the whispering acoustic musical pillars, and crossing the Tungabhadra river on a circular coracle boat at sunset from Matanga Hill were pure magic. Prakriti's budget tracker saved our trio ₹3,500 on stays and local bicycle rentals.",
    highlights: ["Vittala Stone Chariot", "Matanga Hill Sunset", "Coracle River Ride", "Virupaksha Temple"],
  },
  {
    id: "kerala-diary",
    badge: "NEW",
    badgeColor: "blue",
    category: "Nature",
    image: backwaterImg,
    daysBadge: "6 Days",
    rating: 4.9,
    author: {
      name: "Arjun Patel",
      location: "Alleppey, Kerala",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    },
    title: "Living the dream in Kerala backwaters",
    quote: "Peace, greenery and the slowest pace of life. Kerala is love!",
    thumbnails: [backwaterImg, cultureImg, waterfallImg],
    extraPhotosCount: 9,
    budget: "₹ 9,300",
    duration: "6 Days",
    durationDays: 6,
    travelled: "Family Trip",
    likes: 2890,
    destName: "Alleppey",
    destState: "Kerala",
    fullStory:
      "We booked a traditional thatched-roof Kettuvallam houseboat cruising silently through palm-fringed backwater canals. The onboard chef prepared fresh steamed Karimeen Pollichathu fish with authentic coconut chutneys and red rice. Watching rural village life, toddy tappers, and migratory birds over tranquil lagoons restored our minds completely.",
    highlights: ["Luxury Houseboat Cruise", "Vembanad Lake Sunset", "Kathakali Performance", "Ayurvedic Massage"],
  },
  {
    id: "jaisalmer-diary",
    badge: "TRENDING",
    badgeColor: "green",
    category: "Adventure",
    image: desertImg,
    daysBadge: "4 Days",
    rating: 4.8,
    author: {
      name: "Sneha Roy",
      location: "Jaisalmer, Rajasthan",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
    },
    title: "Golden sands and stargazing in Thar Desert",
    quote: "Sunset camel safari and dinner by campfire under endless desert stars.",
    thumbnails: [desertImg, fortImg, heritageImg],
    extraPhotosCount: 14,
    budget: "₹ 7,600",
    duration: "4 Days",
    durationDays: 4,
    travelled: "Couple Trip",
    likes: 1980,
    destName: "Jaisalmer",
    destState: "Rajasthan",
    fullStory:
      "Riding camels across shimmering golden sand dunes at Sam Sand Dunes as the sun dipped into a crimson horizon was unforgettable. Nighttime brought Kalbelia fire dancers, live Manganiyar harmonium melodies, and sleeping in royal Swiss desert tents under a ceiling of crystal-clear Milky Way stars.",
    highlights: ["Sam Sand Dunes Safari", "Sonar Qila Living Fort", "Patwon Ki Haveli", "Desert Camp Night"],
  },
  {
    id: "amritsar-diary",
    badge: "POPULAR",
    badgeColor: "purple",
    category: "Culture",
    image: goldenTempleImg,
    daysBadge: "3 Days",
    rating: 4.9,
    author: {
      name: "Meera Iyer",
      location: "Amritsar, Punjab",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80",
    },
    title: "Divine serenity and world's largest mega Langar",
    quote: "The golden reflection at night and selfless seva touched my soul.",
    thumbnails: [goldenTempleImg, cultureImg, templeImg],
    extraPhotosCount: 15,
    budget: "₹ 4,500",
    duration: "3 Days",
    durationDays: 3,
    travelled: "Family Trip",
    likes: 3120,
    destName: "Amritsar",
    destState: "Punjab",
    fullStory:
      "Walking barefoot around the serene holy pool (Amrit Sarovar) at midnight beneath the glowing Harmandir Sahib was spiritual peace in its purest form. Participating in rolling rotis for the 24/7 community Langar and tasting fresh Amritsari kulchas dripping with homemade butter was an experience of pure love.",
    highlights: ["Harmandir Sahib Midnight", "Langar Seva Experience", "Wagah Border Parade", "Amritsari Street Food"],
  },
  {
    id: "coorg-diary",
    badge: "FEATURED",
    badgeColor: "orange",
    category: "Nature",
    image: waterfallImg,
    daysBadge: "3 Days",
    rating: 4.8,
    author: {
      name: "Vikram Sethi",
      location: "Coorg, Karnataka",
      avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=150&q=80",
    },
    title: "Coffee trails, mist and cascading waterfalls",
    quote: "Fresh coffee aroma everywhere and scenic misty mountain viewpoints.",
    thumbnails: [waterfallImg, backwaterImg, hampiImg],
    extraPhotosCount: 11,
    budget: "₹ 5,200",
    duration: "3 Days",
    durationDays: 3,
    travelled: "3 Friends",
    likes: 1670,
    destName: "Coorg",
    destState: "Karnataka",
    fullStory:
      "Trekking through sprawling misty Arabica coffee estates, bathing in the refreshing spray of Abbey Falls, and spotting gentle wild elephants at Dubare Elephant Camp. Coorg offers an idyllic green escape from city rush.",
    highlights: ["Abbey Falls Trek", "Coffee Plantation Walk", "Dubare Elephant Camp", "Raja's Seat Sunset"],
  },
  {
    id: "jaipur-diary",
    badge: "POPULAR",
    badgeColor: "purple",
    category: "Food",
    image: heritageImg,
    daysBadge: "4 Days",
    rating: 4.9,
    author: {
      name: "Tanvi Deshmukh",
      location: "Jaipur, Rajasthan",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    },
    title: "Royal havelis, rich history and authentic Ghevar",
    quote: "The architecture of Hawa Mahal and spicy Pyaaz Kachori are unmatched!",
    thumbnails: [heritageImg, fortImg, cultureImg],
    extraPhotosCount: 16,
    budget: "₹ 6,800",
    duration: "4 Days",
    durationDays: 4,
    travelled: "2 Friends",
    likes: 2210,
    destName: "Jaipur",
    destState: "Rajasthan",
    fullStory:
      "Exploring the pink sandstone facades of Hawa Mahal and riding open jeeps up to Amber Fort. The royal courtyards of City Palace and late evening shopping for blue pottery and block print quilts in Johari Bazaar made this trip unforgettable.",
    highlights: ["Amber Fort Sound & Light", "Hawa Mahal Window View", "Rawat Pyaaz Kachori", "Nahargarh Sunset"],
  },
];

const CUSTOM_DIARIES_STORAGE_KEY = "prakriti_custom_diaries";
const DEFAULT_DIARY_AVATAR =
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80";
const DEFAULT_DIARY_IMAGE =
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80";
const MAX_DIARY_PHOTOS = 4;

const loadCustomDiaries = () => {
  try {
    const raw = localStorage.getItem(CUSTOM_DIARIES_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const compressImageFile = (file, maxDimension = 1000, quality = 0.78) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read selected image."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file."));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(reader.result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

const createEmptyDiaryForm = (authorName = "") => ({
  authorName,
  title: "",
  destName: "",
  destState: "Uttar Pradesh",
  category: "Nature",
  quote: "",
  fullStory: "",
  budget: "",
  durationDays: "3",
  travelled: "Solo Trip",
  highlights: "",
  photos: [],
  photoUrlInput: "",
});

function TravellerDiaries() {
  const navigate = useNavigate();
  const { currentUser, isAuthenticated, logout } = useAuth();

  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("Popular");
  const [customDiaries, setCustomDiaries] = useState(loadCustomDiaries);
  const [diaries, setDiaries] = useState(() => [
    ...loadCustomDiaries(),
    ...INITIAL_DIARIES,
  ]);
  const [selectedDiary, setSelectedDiary] = useState(null);

  // Share / Edit Diary Modal State
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [editingDiaryId, setEditingDiaryId] = useState(null);
  const [diaryForm, setDiaryForm] = useState(() =>
    createEmptyDiaryForm(currentUser?.name || "")
  );
  const [composerError, setComposerError] = useState("");
  const [isUploadingPhotos, setIsUploadingPhotos] = useState(false);
  const fileInputRef = useRef(null);

  // Quick Inline AI Planner State
  const [quickState, setQuickState] = useState("Rajasthan");
  const [quickInterest, setQuickInterest] = useState("Nature & Adventure");
  const [quickBudget, setQuickBudget] = useState("₹₹ (Moderate)");
  const [quickDuration, setQuickDuration] = useState("4 - 6 Days");

  // Toast
  const [toastMessage, setToastMessage] = useState("");
  const toastTimeoutRef = useRef(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => setToastMessage(""), 3200);
  };

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (isComposerOpen) {
          setIsComposerOpen(false);
          setEditingDiaryId(null);
          setComposerError("");
        } else if (selectedDiary) {
          setSelectedDiary(null);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isComposerOpen, selectedDiary]);

  const persistCustomDiaries = (nextCustom) => {
    try {
      localStorage.setItem(
        CUSTOM_DIARIES_STORAGE_KEY,
        JSON.stringify(nextCustom)
      );
      return true;
    } catch {
      setComposerError(
        "Browser storage is full. Please remove a photo or use fewer/smaller images."
      );
      return false;
    }
  };

  const openCreateComposer = () => {
    setEditingDiaryId(null);
    setComposerError("");
    setDiaryForm(createEmptyDiaryForm(currentUser?.name || ""));
    setIsComposerOpen(true);
  };

  const openEditComposer = (e, diary) => {
    if (e) e.stopPropagation();
    setSelectedDiary(null);
    setEditingDiaryId(diary.id);
    setComposerError("");
    const existingPhotos = Array.from(
      new Set([diary.image, ...(diary.thumbnails || [])].filter(Boolean))
    ).slice(0, MAX_DIARY_PHOTOS);
    setDiaryForm({
      authorName: diary.author?.name || currentUser?.name || "",
      title: diary.title || "",
      destName: diary.destName || "",
      destState: diary.destState || "Uttar Pradesh",
      category: diary.category || "Nature",
      quote: diary.quote || "",
      fullStory: diary.fullStory || "",
      budget: diary.budget ? diary.budget.replace(/[^0-9]/g, "") : "",
      durationDays: String(diary.durationDays || 3),
      travelled: diary.travelled || "Solo Trip",
      highlights: (diary.highlights || []).join(", "),
      photos: existingPhotos,
      photoUrlInput: "",
    });
    setIsComposerOpen(true);
  };

  const closeComposer = () => {
    setIsComposerOpen(false);
    setEditingDiaryId(null);
    setComposerError("");
  };

  const handleDiaryFieldChange = (e) => {
    const { name, value } = e.target;
    setDiaryForm((prev) => ({ ...prev, [name]: value }));
    setComposerError("");
  };

  const handlePhotoFilesChange = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (!files.length) return;

    const remainingSlots = MAX_DIARY_PHOTOS - diaryForm.photos.length;
    if (remainingSlots <= 0) {
      setComposerError(`You can upload up to ${MAX_DIARY_PHOTOS} photos per diary.`);
      return;
    }

    const validFiles = files
      .filter((file) => file.type.startsWith("image/"))
      .slice(0, remainingSlots);

    if (!validFiles.length) {
      setComposerError("Please select valid image files (JPG, PNG, WebP).");
      return;
    }

    setIsUploadingPhotos(true);
    setComposerError("");
    try {
      const compressed = await Promise.all(
        validFiles.map((file) => compressImageFile(file))
      );
      setDiaryForm((prev) => ({
        ...prev,
        photos: [...prev.photos, ...compressed].slice(0, MAX_DIARY_PHOTOS),
      }));
    } catch (err) {
      setComposerError(err.message || "Unable to process selected photo.");
    } finally {
      setIsUploadingPhotos(false);
    }
  };

  const handleAddPhotoUrl = () => {
    const url = diaryForm.photoUrlInput.trim();
    if (!url) return;
    if (!/^https?:\/\/.+/i.test(url)) {
      setComposerError("Please enter a valid image URL starting with http:// or https://");
      return;
    }
    if (diaryForm.photos.length >= MAX_DIARY_PHOTOS) {
      setComposerError(`You can add up to ${MAX_DIARY_PHOTOS} photos per diary.`);
      return;
    }
    setDiaryForm((prev) => ({
      ...prev,
      photos: [...prev.photos, url],
      photoUrlInput: "",
    }));
    setComposerError("");
  };

  const handleRemovePhoto = (index) => {
    setDiaryForm((prev) => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index),
    }));
  };

  const handleSaveDiary = (e) => {
    e.preventDefault();
    const title = diaryForm.title.trim();
    const destName = diaryForm.destName.trim();
    const destState = diaryForm.destState.trim();
    const fullStory = diaryForm.fullStory.trim();
    const authorName =
      diaryForm.authorName.trim() || currentUser?.name || "Prakriti Traveller";

    if (!title || !destName || !destState || !fullStory) {
      setComposerError("Please fill Title, Destination, State, and Experience.");
      return;
    }

    const days = Math.max(1, Math.min(60, parseInt(diaryForm.durationDays, 10) || 1));
    const budgetNum = parseInt(String(diaryForm.budget).replace(/[^0-9]/g, ""), 10);
    const formattedBudget =
      Number.isFinite(budgetNum) && budgetNum > 0
        ? `₹ ${budgetNum.toLocaleString("en-IN")}`
        : "₹ 0";
    const quoteText =
      diaryForm.quote.trim() ||
      (fullStory.length > 95 ? `${fullStory.slice(0, 95).trim()}...` : fullStory);
    const photos = diaryForm.photos.length > 0 ? diaryForm.photos : [DEFAULT_DIARY_IMAGE];
    const highlights = diaryForm.highlights
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, 6);

    const existingDiary = editingDiaryId
      ? customDiaries.find((d) => d.id === editingDiaryId)
      : null;

    const savedDiary = {
      id: existingDiary ? existingDiary.id : `user-diary-${Date.now()}`,
      isUserDiary: true,
      badge: existingDiary ? existingDiary.badge : "COMMUNITY",
      badgeColor: "green",
      category: diaryForm.category || "Nature",
      image: photos[0],
      daysBadge: `${days} ${days === 1 ? "Day" : "Days"}`,
      rating: existingDiary?.rating || 5.0,
      author: {
        name: authorName,
        location: `${destName}, ${destState}`,
        avatar: existingDiary?.author?.avatar || DEFAULT_DIARY_AVATAR,
      },
      title,
      quote: quoteText,
      thumbnails: photos.slice(0, 3),
      extraPhotosCount: Math.max(0, photos.length - 3),
      budget: formattedBudget,
      duration: `${days} ${days === 1 ? "Day" : "Days"}`,
      durationDays: days,
      travelled: diaryForm.travelled || "Solo Trip",
      likes: existingDiary?.likes || 1,
      userLiked: existingDiary?.userLiked ?? true,
      destName,
      destState,
      fullStory,
      highlights: highlights.length ? highlights : [destName, diaryForm.category],
      updatedAt: new Date().toISOString(),
    };

    const nextCustom = existingDiary
      ? customDiaries.map((d) => (d.id === existingDiary.id ? savedDiary : d))
      : [savedDiary, ...customDiaries];

    if (!persistCustomDiaries(nextCustom)) return;

    setCustomDiaries(nextCustom);
    setDiaries((prev) =>
      existingDiary
        ? prev.map((d) => (d.id === existingDiary.id ? savedDiary : d))
        : [savedDiary, ...prev]
    );
    setActiveCategory("All");
    closeComposer();
    showToast(
      existingDiary
        ? "Your traveller diary has been updated!"
        : "Your experience & photos are now shared!"
    );
  };

  const handleDeleteDiary = (e, diaryId) => {
    if (e) e.stopPropagation();
    const confirmed = window.confirm("Delete this shared diary?");
    if (!confirmed) return;

    const nextCustom = customDiaries.filter((d) => d.id !== diaryId);
    persistCustomDiaries(nextCustom);
    setCustomDiaries(nextCustom);
    setDiaries((prev) => prev.filter((d) => d.id !== diaryId));
    if (selectedDiary?.id === diaryId) {
      setSelectedDiary(null);
    }
    showToast("Shared diary deleted.");
  };

  // Filter and Sort Diaries
  const filteredDiaries = useMemo(() => {
    let result = [...diaries];
    if (activeCategory !== "All") {
      result = result.filter(
        (d) =>
          d.category.toLowerCase() === activeCategory.toLowerCase() ||
          d.title.toLowerCase().includes(activeCategory.toLowerCase())
      );
    }
    if (sortBy === "Popular") {
      result.sort((a, b) => {
        if (Boolean(a.isUserDiary) !== Boolean(b.isUserDiary)) {
          return a.isUserDiary ? -1 : 1;
        }
        return b.likes - a.likes;
      });
    } else if (sortBy === "Highest Rated") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "Budget: Low to High") {
      result.sort(
        (a, b) =>
          (parseInt(String(a.budget || "").replace(/[^0-9]/g, ""), 10) || 0) -
          (parseInt(String(b.budget || "").replace(/[^0-9]/g, ""), 10) || 0)
      );
    }
    return result;
  }, [diaries, activeCategory, sortBy]);

  // Like diary handler
  const handleLikeDiary = (e, diaryId) => {
    e.stopPropagation();
    const targetDiary = diaries.find((d) => d.id === diaryId);
    const willLike = targetDiary ? !targetDiary.userLiked : true;
    setDiaries((prev) =>
      prev.map((d) =>
        d.id === diaryId
          ? {
              ...d,
              likes: Math.max(0, d.likes + (willLike ? 1 : -1)),
              userLiked: willLike,
            }
          : d
      )
    );
    if (selectedDiary && selectedDiary.id === diaryId) {
      setSelectedDiary((prev) => ({
        ...prev,
        likes: Math.max(0, prev.likes + (willLike ? 1 : -1)),
        userLiked: willLike,
      }));
    }
    showToast(
      willLike
        ? "❤️ Added your love to this traveller diary!"
        : "Removed from your liked diaries."
    );
  };

  // Plan Similar Trip handler
  const handlePlanSimilarTrip = (e, diary) => {
    if (e) e.stopPropagation();
    const destinationName = diary.destName || diary.author.location.split(",")[0].trim();
    const stateName = diary.destState || diary.author.location.split(",")[1]?.trim() || "India";

    if (!isAuthenticated) {
      navigate("/login", {
        state: {
          from: {
            pathname: "/planner",
            state: {
              destination: destinationName,
              state: stateName,
              durationDays: diary.durationDays || 5,
              budget:
                parseInt(String(diary.budget || "").replace(/[^0-9]/g, ""), 10) ||
                15000,
            },
          },
          message: `Please log in to plan a custom trip to ${destinationName}.`,
        },
      });
      return;
    }

    navigate("/planner", {
      state: {
        destination: destinationName,
        state: stateName,
        durationDays: diary.durationDays || 5,
        budget:
          parseInt(String(diary.budget || "").replace(/[^0-9]/g, ""), 10) ||
          15000,
      },
    });
  };

  // Quick Planner submit
  const handleQuickPlannerSubmit = (e) => {
    e.preventDefault();
    const mappedBudget = quickBudget.includes("Luxury")
      ? 65000
      : quickBudget.includes("Moderate")
      ? 25000
      : 12000;
    const mappedDays = quickDuration.includes("7")
      ? 7
      : quickDuration.includes("2")
      ? 3
      : 5;
    const plannerState = {
      state: quickState,
      interest: quickInterest,
      budget: mappedBudget,
      durationDays: mappedDays,
    };

    if (!isAuthenticated) {
      navigate("/login", {
        state: {
          from: {
            pathname: "/planner",
            state: plannerState,
          },
          message: "Please log in to create your customized AI trip itinerary.",
        },
      });
      return;
    }
    navigate("/planner", {
      state: plannerState,
    });
  };

  // Share link handler
  const handleShare = (title = "Prakriti - Discover Incredible India") => {
    if (navigator.share) {
      navigator
        .share({
          title,
          text: "Check out real India travel diaries on Prakriti!",
          url: window.location.href,
        })
        .catch(() => {});
    } else if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(window.location.href)
        .then(() => showToast("📋 Link copied to clipboard!"))
        .catch(() => showToast("Unable to copy link in this browser."));
    } else {
      showToast("Copy link from your browser address bar to share.");
    }
  };

  return (
    <div className="traveller-diaries-page">
      {/* TOAST */}
      {toastMessage && (
        <div className="diaries-toast-banner" role="alert">
          <Sparkles size={16} />
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage("")} aria-label="Dismiss toast">
            <X size={14} />
          </button>
        </div>
      )}

      {/* NAVBAR */}
      <Navbar />

      {/* MAIN CONTAINER */}
      <main className="diaries-page-container">
        {/* HEADER SECTION */}
        <div className="diaries-header">
          <div>
            <h1 className="diaries-title">
              Traveller Diaries <span className="heart-orange">🧡</span>
            </h1>
            <p className="diaries-subtitle">
              Real journeys. Real experiences. Real India.
            </p>
          </div>

          <div className="diaries-header-actions">
            <button
              type="button"
              className="share-diary-btn"
              onClick={openCreateComposer}
            >
              <Plus size={16} />
              Share Your Diary
            </button>

            <button
              type="button"
              className="view-all-diaries-btn"
              onClick={() => {
                setActiveCategory("All");
                window.scrollTo({ top: 300, behavior: "smooth" });
              }}
            >
              View All Diaries
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* SHARE / EDIT YOUR EXPERIENCE SECTION */}
        <section className="share-diary-banner" aria-label="Share your travel diary">
          <div className="share-diary-banner-content">
            <span className="share-diary-eyebrow">
              <Camera size={14} /> Share Your Journey
            </span>
            <h2>Have a story or photos from your trip?</h2>
            <p>
              Write your travel experience, upload photos, and edit your shared
              diaries anytime right here.
            </p>
          </div>
          <button
            type="button"
            className="share-diary-banner-btn"
            onClick={openCreateComposer}
          >
            <Pencil size={16} />
            Write & Share Experience
          </button>
        </section>

        {/* FILTER & SORT BAR */}
        <div className="diaries-filter-bar">
          <div className="diaries-category-pills">
            {DIARY_CATEGORIES.map((cat) => {
              const IconComp = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`diary-cat-pill ${isActive ? "active" : ""}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  <IconComp size={15} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          <div className="diaries-sort-wrapper">
            <span className="sort-label">Sort by:</span>
            <div className="sort-select-box">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="Popular">Popular</option>
                <option value="Highest Rated">Highest Rated</option>
                <option value="Budget: Low to High">Budget: Low to High</option>
              </select>
              <ChevronDown size={14} className="sort-arrow" />
            </div>
          </div>
        </div>

        {/* DIARIES GRID */}
        {filteredDiaries.length === 0 ? (
          <div className="diaries-empty-state">
            <Compass size={40} />
            <h3>No diaries found in "{activeCategory}"</h3>
            <p>Try another category or be the first to share your experience!</p>
            <button
              type="button"
              className="share-diary-btn"
              onClick={openCreateComposer}
            >
              <Plus size={16} /> Share Your Diary
            </button>
          </div>
        ) : (
        <div className="diaries-grid">
          {filteredDiaries.map((diary) => (
            <article
              key={diary.id}
              className="diary-card"
              onClick={() => setSelectedDiary(diary)}
            >
              {/* CARD HERO IMAGE & BADGES */}
              <div className="diary-card-image-wrap">
                <img
                  src={diary.image || DEFAULT_DIARY_IMAGE}
                  alt={diary.title}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = DEFAULT_DIARY_IMAGE;
                  }}
                />

                <span className={`diary-tag-badge ${diary.badgeColor}`}>
                  {diary.badge}
                </span>

                <button
                  type="button"
                  className={`diary-like-heart ${diary.userLiked ? "liked" : ""}`}
                  onClick={(e) => handleLikeDiary(e, diary.id)}
                  aria-label="Save diary"
                  title="Save diary"
                >
                  <Heart
                    size={18}
                    fill={diary.userLiked ? "#ff4757" : "none"}
                    color={diary.userLiked ? "#ff4757" : "#ffffff"}
                  />
                </button>

                <div className="diary-img-bottom-meta">
                  <span className="diary-meta-pill">
                    <CalendarDays size={12} /> {diary.daysBadge}
                  </span>
                  <span className="diary-meta-pill">
                    <Star size={12} fill="#ffb800" color="#ffb800" /> {diary.rating}
                  </span>
                </div>
              </div>

              {/* CARD BODY CONTENT */}
              <div className="diary-card-body">
                {/* AUTHOR ROW */}
                <div className="diary-author-row">
                  <img
                    src={diary.author.avatar || DEFAULT_DIARY_AVATAR}
                    alt={diary.author.name}
                    className="diary-author-img"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = DEFAULT_DIARY_AVATAR;
                    }}
                  />
                  <div className="diary-author-info">
                    <h4>{diary.author.name}</h4>
                    <p>
                      <MapPin size={11} /> {diary.author.location}
                    </p>
                  </div>
                  {diary.isUserDiary && (
                    <div className="diary-owner-actions">
                      <button
                        type="button"
                        className="diary-icon-action edit"
                        aria-label="Edit diary"
                        title="Edit diary"
                        onClick={(e) => openEditComposer(e, diary)}
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        type="button"
                        className="diary-icon-action delete"
                        aria-label="Delete diary"
                        title="Delete diary"
                        onClick={(e) => handleDeleteDiary(e, diary.id)}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  )}
                </div>

                {/* TITLE */}
                <h3 className="diary-card-title">{diary.title}</h3>

                {/* QUOTE */}
                <p className="diary-card-quote">"{diary.quote}"</p>

                {/* PHOTO GALLERY THUMBNAILS STRIP */}
                {diary.thumbnails?.length > 0 && (
                  <div className="diary-thumbnails-strip">
                    {diary.thumbnails.map((thumb, idx) => (
                      <div key={idx} className="diary-thumb-box">
                        <img
                          src={thumb}
                          alt="Travel snippet"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = DEFAULT_DIARY_IMAGE;
                          }}
                        />
                      </div>
                    ))}
                    {diary.extraPhotosCount > 0 && (
                      <div className="diary-thumb-box plus-box">
                        <img src={diary.thumbnails[0]} alt="More travel snippets" />
                        <div className="plus-overlay">+{diary.extraPhotosCount}</div>
                      </div>
                    )}
                  </div>
                )}

                {/* TRIP STATS ROW */}
                <div className="diary-stats-row">
                  <div className="stat-col">
                    <strong className="stat-value">{diary.budget}</strong>
                    <span className="stat-label">Budget</span>
                  </div>
                  <div className="stat-col">
                    <strong className="stat-value">{diary.duration}</strong>
                    <span className="stat-label">Duration</span>
                  </div>
                  <div className="stat-col">
                    <strong className="stat-value">{diary.travelled}</strong>
                    <span className="stat-label">Travelled</span>
                  </div>
                </div>

                {/* BOTTOM ACTION BUTTONS */}
                <div className="diary-actions-row">
                  <button
                    type="button"
                    className="diary-view-link"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedDiary(diary);
                    }}
                  >
                    View Full Diary →
                  </button>

                  <button
                    type="button"
                    className="diary-plan-btn"
                    onClick={(e) => handlePlanSimilarTrip(e, diary)}
                  >
                    <Sparkles size={13} />
                    Plan Similar Trip →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        )}

        {/* 3-COLUMN BOTTOM HIGHLIGHTS ROW */}
        <div className="diaries-bottom-row">
          {/* CARD 1: PHOTO OF THE WEEK */}
          <div className="bottom-card photo-week-card">
            <span className="card-top-tag green-tag">
              <Camera size={13} /> Photo of the Week
            </span>

            <div className="photo-week-content">
              <div className="photo-week-img">
                <img src={himalayasImg} alt="Dal Lake, Kashmir" />
              </div>

              <div className="photo-week-info">
                <h4>Dal Lake, Kashmir</h4>
                <p className="quote">"Heaven on Earth!"</p>
                <small className="author">- Neha Kapoor</small>

                <div className="photo-meta-row">
                  <span>
                    <Heart size={13} fill="#e0245e" color="#e0245e" /> 2.1K
                  </span>
                  <span>
                    <Star size={13} fill="#ffb800" color="#ffb800" /> 4.9
                  </span>
                </div>

                <button
                  type="button"
                  className="explore-mini-btn"
                  onClick={() =>
                    navigate(
                      `/explore?search=${encodeURIComponent("Srinagar")}&state=${encodeURIComponent("Jammu and Kashmir")}`
                    )
                  }
                >
                  Explore Kashmir →
                </button>
              </div>
            </div>
          </div>

          {/* CARD 2: THIS MONTH'S TOP EXPERIENCES */}
          <div className="bottom-card top-exp-card">
            <div className="top-exp-header">
              <span className="card-top-tag orange-tag">
                <Trophy size={13} /> This Month's Top Experiences
              </span>
              <button
                type="button"
                className="explore-all-link"
                onClick={() => navigate("/explore")}
              >
                Explore All →
              </button>
            </div>

            <div className="podium-grid">
              {/* RANK 1 */}
              <div
                className="podium-item"
                onClick={() =>
                  navigate(`/explore?search=${encodeURIComponent("Varanasi")}`)
                }
              >
                <div className="podium-crown gold-crown">1</div>
                <div className="podium-circle">
                  <img src={templeImg} alt="Varanasi" />
                </div>
                <strong>Best Spiritual Experience</strong>
                <span>Varanasi</span>
              </div>

              {/* RANK 2 */}
              <div
                className="podium-item"
                onClick={() =>
                  navigate(`/explore?search=${encodeURIComponent("Manali")}`)
                }
              >
                <div className="podium-crown silver-crown">2</div>
                <div className="podium-circle">
                  <img src={himalayasImg} alt="Himachal Pradesh" />
                </div>
                <strong>Best Nature Escape</strong>
                <span>Himachal Pradesh</span>
              </div>

              {/* RANK 3 */}
              <div
                className="podium-item"
                onClick={() =>
                  navigate(`/explore?search=${encodeURIComponent("Jaipur")}`)
                }
              >
                <div className="podium-crown bronze-crown">3</div>
                <div className="podium-circle">
                  <img src={fortImg} alt="Rajasthan" />
                </div>
                <strong>Best Heritage Trip</strong>
                <span>Rajasthan</span>
              </div>
            </div>
          </div>

          {/* CARD 3: PLAN YOUR NEXT TRIP WITH AI */}
          <div className="bottom-card ai-planner-card">
            <div className="ai-planner-header">
              <span className="card-top-tag purple-tag">
                <Bot size={14} /> Plan Your Next Trip with AI ✨
              </span>
            </div>

            <p className="ai-planner-desc">
              Tell us what you love and let Prakriti AI create a perfect trip for you.
            </p>

            <form className="ai-quick-form" onSubmit={handleQuickPlannerSubmit}>
              <div className="ai-form-row">
                <div className="ai-select-field">
                  <MapPin size={14} className="field-icon" />
                  <select
                    value={quickState}
                    onChange={(e) => setQuickState(e.target.value)}
                  >
                    <option value="">Select State</option>
                    {allStatesList.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                    {allUtsList.map((ut) => (
                      <option key={ut} value={ut}>
                        {ut}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="ai-select-field">
                  <Leaf size={14} className="field-icon" />
                  <select
                    value={quickInterest}
                    onChange={(e) => setQuickInterest(e.target.value)}
                  >
                    <option value="Nature & Adventure">Your Interest</option>
                    <option value="Spiritual & Temples">Spiritual & Temples</option>
                    <option value="Heritage & Forts">Heritage & Forts</option>
                    <option value="Beaches & Backwaters">Beaches & Backwaters</option>
                    <option value="Culture & Food">Culture & Food</option>
                  </select>
                </div>
              </div>

              <div className="ai-form-row">
                <div className="ai-select-field">
                  <span className="field-prefix">Budget</span>
                  <select
                    value={quickBudget}
                    onChange={(e) => setQuickBudget(e.target.value)}
                  >
                    <option value="₹ (Budget)">₹ (Budget)</option>
                    <option value="₹₹ (Moderate)">₹₹ (Moderate)</option>
                    <option value="₹₹₹ (Luxury)">₹₹₹ (Luxury)</option>
                  </select>
                </div>

                <div className="ai-select-field">
                  <span className="field-prefix">Duration</span>
                  <select
                    value={quickDuration}
                    onChange={(e) => setQuickDuration(e.target.value)}
                  >
                    <option value="2 - 3 Days">2 - 3 Days</option>
                    <option value="4 - 6 Days">4 - 6 Days</option>
                    <option value="7 - 10 Days">7 - 10 Days</option>
                  </select>
                </div>
              </div>

              <div className="ai-submit-row">
                <button type="submit" className="create-trip-btn">
                  Create My Trip <ArrowRight size={15} />
                </button>

                <div className="robot-mascot-avatar" title="Prakriti AI Assistant">
                  <Bot size={34} color="#365e3d" />
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* BOTTOM STATS */}
        <section className="stats-section">
          <div className="stat-card" onClick={() => navigate("/explore")}>
            <div className="stat-icon">
              <MapPin size={27} />
            </div>
            <div>
              <h3>500+</h3>
              <p className="stat-label-main">Destinations</p>
              <small className="stat-sub">Across Incredible India</small>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <Users size={27} />
            </div>
            <div>
              <h3>50K+</h3>
              <p className="stat-label-main">Happy Travellers</p>
              <small className="stat-sub">Trust Prakriti</small>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <ShieldCheck size={27} />
            </div>
            <div>
              <h3>100%</h3>
              <p className="stat-label-main">Trusted & Safe</p>
              <small className="stat-sub">Your safety, our priority</small>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <Headphones size={27} />
            </div>
            <div>
              <h3>24/7</h3>
              <p className="stat-label-main">Travel Support</p>
              <small className="stat-sub">We are here for you</small>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <Footer />

      {/* MODAL: FULL TRAVELLER DIARY DETAIL */}
      {selectedDiary && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedDiary(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="diary-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close-btn"
              onClick={() => setSelectedDiary(null)}
              aria-label="Close diary"
            >
              <X size={20} />
            </button>

            <div className="diary-modal-grid">
              <div className="diary-modal-image-col">
                <img src={selectedDiary.image} alt={selectedDiary.title} />
                <span className={`diary-modal-tag ${selectedDiary.badgeColor}`}>
                  {selectedDiary.badge} • {selectedDiary.category}
                </span>

                <div className="diary-modal-thumbnails">
                  {selectedDiary.thumbnails.map((th, i) => (
                    <img key={i} src={th} alt="Thumbnail preview" />
                  ))}
                </div>
              </div>

              <div className="diary-modal-content-col">
                <div className="diary-modal-author">
                  <img
                    src={selectedDiary.author.avatar || DEFAULT_DIARY_AVATAR}
                    alt={selectedDiary.author.name}
                    className="modal-author-img"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = DEFAULT_DIARY_AVATAR;
                    }}
                  />
                  <div>
                    <h4>{selectedDiary.author.name}</h4>
                    <span>
                      <MapPin size={13} /> {selectedDiary.author.location}
                    </span>
                  </div>
                  <span className="diary-modal-rating">
                    <Star size={14} fill="#ffb800" color="#ffb800" /> {selectedDiary.rating}
                  </span>
                </div>

                <h3 className="diary-modal-title">{selectedDiary.title}</h3>
                <blockquote className="diary-modal-quote">"{selectedDiary.quote}"</blockquote>

                <p className="diary-modal-story">{selectedDiary.fullStory}</p>

                {/* TRIP SPEC SHEET */}
                <div className="diary-modal-specs">
                  <div className="spec-item">
                    <span className="spec-lbl">Budget Spent</span>
                    <strong>{selectedDiary.budget}</strong>
                  </div>
                  <div className="spec-item">
                    <span className="spec-lbl">Total Duration</span>
                    <strong>{selectedDiary.duration}</strong>
                  </div>
                  <div className="spec-item">
                    <span className="spec-lbl">Companions</span>
                    <strong>{selectedDiary.travelled}</strong>
                  </div>
                </div>

                {/* HIGHLIGHTS */}
                {selectedDiary.highlights && (
                  <div className="diary-modal-highlights">
                    <strong>Key Trip Highlights:</strong>
                    <div className="highlight-pill-row">
                      {selectedDiary.highlights.map((hl, idx) => (
                        <span key={idx} className="highlight-pill">
                          ⭐ {hl}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="diary-modal-actions">
                  <button
                    type="button"
                    className={`story-like-btn ${selectedDiary.userLiked ? "liked" : ""}`}
                    onClick={(e) => handleLikeDiary(e, selectedDiary.id)}
                  >
                    <Heart
                      size={18}
                      fill={selectedDiary.userLiked ? "#ff4757" : "none"}
                      color={selectedDiary.userLiked ? "#ff4757" : "currentColor"}
                    />
                    <span>{selectedDiary.likes} Likes</span>
                  </button>

                  <button
                    type="button"
                    className="story-share-btn"
                    onClick={() => handleShare(`Diary from ${selectedDiary.author.name} on Prakriti`)}
                  >
                    <Share2 size={18} />
                    <span>Share</span>
                  </button>

                  {selectedDiary.isUserDiary && (
                    <>
                      <button
                        type="button"
                        className="story-edit-btn"
                        onClick={(e) => openEditComposer(e, selectedDiary)}
                      >
                        <Pencil size={16} />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        className="story-delete-btn"
                        onClick={(e) => handleDeleteDiary(e, selectedDiary.id)}
                      >
                        <Trash2 size={16} />
                        <span>Delete</span>
                      </button>
                    </>
                  )}
                </div>

                <div className="diary-modal-buttons">
                  <button
                    type="button"
                    className="modal-plan-btn"
                    onClick={(e) => {
                      const d = selectedDiary;
                      setSelectedDiary(null);
                      handlePlanSimilarTrip(e, d);
                    }}
                  >
                    <Sparkles size={16} />
                    Plan Similar Trip to {selectedDiary.destName}
                  </button>

                  <button
                    type="button"
                    className="modal-explore-btn"
                    onClick={() => {
                      const d = selectedDiary;
                      setSelectedDiary(null);
                      navigate(
                        `/explore?search=${encodeURIComponent(d.destName)}&state=${encodeURIComponent(d.destState)}`
                      );
                    }}
                  >
                    <Compass size={16} />
                    Explore Destination Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* MODAL: SHARE / EDIT TRAVELLER DIARY */}
      {isComposerOpen && (
        <div
          className="modal-backdrop"
          onClick={closeComposer}
          role="dialog"
          aria-modal="true"
          aria-labelledby="diary-composer-title"
        >
          <div
            className="diary-composer-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={closeComposer}
              aria-label="Close diary editor"
            >
              <X size={20} />
            </button>

            <div className="diary-composer-header">
              <span className="share-diary-eyebrow">
                <Camera size={14} />{" "}
                {editingDiaryId ? "Edit Your Diary" : "Share Your Travel Story"}
              </span>
              <h2 id="diary-composer-title">
                {editingDiaryId
                  ? "Update Your Experience & Photos"
                  : "Write a Traveller Diary"}
              </h2>
              <p>
                Inspire other travellers by sharing your honest experience,
                highlights, and photos.
              </p>
            </div>

            {composerError && (
              <div className="diary-composer-error" role="alert">
                {composerError}
              </div>
            )}

            <form className="diary-composer-form" onSubmit={handleSaveDiary}>
              <div className="composer-grid">
                <label className="composer-field composer-full">
                  <span>Diary Title *</span>
                  <input
                    type="text"
                    name="title"
                    value={diaryForm.title}
                    onChange={handleDiaryFieldChange}
                    placeholder="e.g., Magical sunrise at Varanasi Ghats"
                    maxLength={120}
                    required
                  />
                </label>

                <label className="composer-field">
                  <span>Your Name</span>
                  <input
                    type="text"
                    name="authorName"
                    value={diaryForm.authorName}
                    onChange={handleDiaryFieldChange}
                    placeholder="Your display name"
                    maxLength={60}
                  />
                </label>

                <label className="composer-field">
                  <span>Category</span>
                  <select
                    name="category"
                    value={diaryForm.category}
                    onChange={handleDiaryFieldChange}
                  >
                    {DIARY_CATEGORIES.filter((c) => c.id !== "All").map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="composer-field">
                  <span>City / Destination *</span>
                  <input
                    type="text"
                    name="destName"
                    value={diaryForm.destName}
                    onChange={handleDiaryFieldChange}
                    placeholder="e.g., Manali, Jaipur, Hampi"
                    maxLength={80}
                    required
                  />
                </label>

                <label className="composer-field">
                  <span>State / UT *</span>
                  <select
                    name="destState"
                    value={diaryForm.destState}
                    onChange={handleDiaryFieldChange}
                    required
                  >
                    {allStatesList.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                    {allUtsList.map((ut) => (
                      <option key={ut} value={ut}>
                        {ut}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="composer-field">
                  <span>Budget Spent (₹)</span>
                  <input
                    type="number"
                    name="budget"
                    min="0"
                    value={diaryForm.budget}
                    onChange={handleDiaryFieldChange}
                    placeholder="e.g., 6500"
                  />
                </label>

                <label className="composer-field">
                  <span>Duration (Days)</span>
                  <input
                    type="number"
                    name="durationDays"
                    min="1"
                    max="60"
                    value={diaryForm.durationDays}
                    onChange={handleDiaryFieldChange}
                  />
                </label>

                <label className="composer-field">
                  <span>Companions</span>
                  <select
                    name="travelled"
                    value={diaryForm.travelled}
                    onChange={handleDiaryFieldChange}
                  >
                    <option value="Solo Trip">Solo Trip</option>
                    <option value="Couple Trip">Couple Trip</option>
                    <option value="2 Friends">2 Friends</option>
                    <option value="3 Friends">3 Friends</option>
                    <option value="Family Trip">Family Trip</option>
                    <option value="Group Trip">Group Trip</option>
                  </select>
                </label>

                <label className="composer-field">
                  <span>Short Quote (optional)</span>
                  <input
                    type="text"
                    name="quote"
                    value={diaryForm.quote}
                    onChange={handleDiaryFieldChange}
                    placeholder="One line that sums up your trip"
                    maxLength={140}
                  />
                </label>

                <label className="composer-field composer-full">
                  <span>Your Experience / Full Story *</span>
                  <textarea
                    name="fullStory"
                    rows={4}
                    value={diaryForm.fullStory}
                    onChange={handleDiaryFieldChange}
                    placeholder="Share what you loved, tips for travellers, best spots, food recommendations..."
                    maxLength={2000}
                    required
                  />
                </label>

                <label className="composer-field composer-full">
                  <span>Key Highlights (comma separated, optional)</span>
                  <input
                    type="text"
                    name="highlights"
                    value={diaryForm.highlights}
                    onChange={handleDiaryFieldChange}
                    placeholder="e.g., Sunrise Boat Ride, Local Food, Sunset Point"
                  />
                </label>

                <div className="composer-field composer-full">
                  <span>
                    Photos (up to {MAX_DIARY_PHOTOS}) — upload from device or paste
                    URL
                  </span>

                  <div className="composer-photo-controls">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      className="composer-file-input"
                      onChange={handlePhotoFilesChange}
                    />
                    <button
                      type="button"
                      className="composer-upload-btn"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={
                        isUploadingPhotos ||
                        diaryForm.photos.length >= MAX_DIARY_PHOTOS
                      }
                    >
                      <ImagePlus size={16} />
                      {isUploadingPhotos ? "Adding..." : "Upload Photos"}
                    </button>

                    <div className="composer-url-row">
                      <input
                        type="url"
                        name="photoUrlInput"
                        value={diaryForm.photoUrlInput}
                        onChange={handleDiaryFieldChange}
                        placeholder="https://example.com/photo.jpg"
                        disabled={diaryForm.photos.length >= MAX_DIARY_PHOTOS}
                      />
                      <button
                        type="button"
                        className="composer-add-url-btn"
                        onClick={handleAddPhotoUrl}
                        disabled={diaryForm.photos.length >= MAX_DIARY_PHOTOS}
                      >
                        Add URL
                      </button>
                    </div>
                  </div>

                  {diaryForm.photos.length > 0 && (
                    <div className="composer-photo-previews">
                      {diaryForm.photos.map((photo, index) => (
                        <div key={index} className="composer-preview-item">
                          <img src={photo} alt={`Selected travel ${index + 1}`} />
                          {index === 0 && (
                            <span className="composer-cover-badge">Cover</span>
                          )}
                          <button
                            type="button"
                            className="composer-remove-photo"
                            aria-label={`Remove photo ${index + 1}`}
                            onClick={() => handleRemovePhoto(index)}
                          >
                            <X size={13} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="composer-footer-actions">
                <button
                  type="button"
                  className="composer-cancel-btn"
                  onClick={closeComposer}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="composer-submit-btn"
                  disabled={isUploadingPhotos}
                >
                  <CheckCircle2 size={16} />
                  {editingDiaryId ? "Save Changes" : "Publish Diary"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default TravellerDiaries;
