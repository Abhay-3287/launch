import himalayasImg from "../assets/himalayas-traveller.png";
import goldenTempleImg from "../assets/golden-temple.png";
import hampiImg from "../assets/hampi-ruins.png";
import hawaMahalImg from "../assets/hawa-mahal.png";
import waterfallImg from "../assets/karnataka-waterfall.png";
import keralaImg from "../assets/kerala-backwaters.png";
import desertImg from "../assets/rajasthan-desert-camel.png";
import fortImg from "../assets/rajasthan-fort.png";
import templeImg from "../assets/south-indian-temple.png";
import varanasiImg from "../assets/varanasi-ghats.png";
import cultureImg from "../assets/indian-classical-dancers.png";

export const indiaRegions = [
  // ================= 28 STATES =================
  {
    id: "andhra-pradesh",
    name: "Andhra Pradesh",
    type: "State",
    capital: "Amaravati",
    tagline: "The Kohinoor of India - Temples, Hills & Coastlines",
    places: ["Tirupati", "Visakhapatnam", "Araku Valley", "Vijayawada", "Gandikota"],
    heroImage: templeImg,
    overview: "Home to sacred Tirumala hill shrines, pristine Bay of Bengal beaches in Vizag, the lush valleys of Araku, and the dramatic canyons of Gandikota.",
    bestTime: "October to March",
    packingTips: ["Cotton clothing", "Comfortable temple footwear", "Sun hat", "Light windcheater for Araku"],
    transport: {
      air: "Visakhapatnam (VTZ) & Tirupati (TIR) International/Domestic Airports",
      rail: "Major railheads at Vijayawada, Visakhapatnam, and Renigunta (Tirupati)",
      road: "Well-connected NH-16 coastal corridor with state RTC and private Volvo buses",
    },
    itinerary: [
      { day: 1, title: "Arrival & Coastal Splendor in Vizag", morning: "Arrive in Visakhapatnam, stroll RK Beach & Submarine Museum", afternoon: "Visit Kailasagiri Hill for panoramic sea views", evening: "Seafood dinner & relaxed beach walk at Rushikonda" },
      { day: 2, title: "Scenic Train to Araku Valley", morning: "Vistadome glass-roof train through 58 tunnels to Araku", afternoon: "Explore Borra Caves with stalactite formations & coffee museum", evening: "Tribal Dhimsa dance & campfire stay in Araku" },
      { day: 3, title: "Araku Waterfalls to Vijayawada", morning: "Visit Chaparai water cascades & Katiki falls", afternoon: "Express train/drive towards Vijayawada across Godavari", evening: "Sunset boat cruise near Bhavani Island, Krishna River" },
      { day: 4, title: "Spiritual Tirupati Ascent", morning: "Transfer to Tirupati, check into base hotel", afternoon: "Ascend sacred Seven Hills road to Tirumala", evening: "Lord Venkateswara Temple darshan & divine prasadam" },
      { day: 5, title: "Heritage & Souvenirs", morning: "Visit Chandragiri Fort and Silathoranam rock garden", afternoon: "Handicrafts shopping (Kalamkari textiles & brass idols)", evening: "Departure from Tirupati with blessed memories" }
    ],
    stays: [
      { name: "Novotel Varun Beach Vizag", rating: "4.7", reviews: "640", price: "₹4,200", tag: "Sea View", type: "Luxury", image: keralaImg },
      { name: "Fortune Select Grand Ridge Tirupati", rating: "4.5", reviews: "420", price: "₹2,400", tag: "Best Seller", type: "Balanced", image: templeImg },
      { name: "Haritha Valley Resort Araku", rating: "4.1", reviews: "210", price: "₹1,200", tag: "Nature Retreat", type: "Budget Saver", image: waterfallImg },
    ],
    foods: [
      { name: "Authentic Andhra Thali (Spicy Pappu & Gongura)", rating: "4.8", price: "₹250 - ₹450 for 2", tag: "Must Try" },
      { name: "Rayalaseema Ragi Mudde & Natukodi Pulusu", rating: "4.6", price: "₹350 - ₹600 for 2", tag: "Local Delicacy" },
      { name: "Tirupati Laddu & Sweet Pootharekulu", rating: "4.9", price: "₹150 - ₹300 for 2", tag: "Iconic Sweet" },
    ],
    activities: [
      { title: "Tirumala Special Darshan", cost: 300, category: "Spiritual" },
      { title: "Borra Caves Geological Walk", cost: 150, category: "Adventure" },
      { title: "Araku Vistadome Glass Train Ride", cost: 750, category: "Scenic" },
      { title: "Rushikonda Water Sports & Surfing", cost: 600, category: "Adventure" },
    ]
  },
  {
    id: "arunachal-pradesh",
    name: "Arunachal Pradesh",
    type: "State",
    capital: "Itanagar",
    tagline: "Land of the Dawn-Lit Mountains & Hidden Valleys",
    places: ["Tawang", "Ziro Valley", "Bomdila", "Dirang", "Namdapha"],
    heroImage: himalayasImg,
    overview: "India's easternmost frontier where snow-crested passes, ancient Tibetan Buddhist monasteries, and pine-scented valleys embrace pristine indigenous cultures.",
    bestTime: "October to April",
    packingTips: ["Heavy thermals & fleece", "ILP (Inner Line Permit) documents", "Sturdy trekking shoes", "Power banks"],
    transport: {
      air: "Donyi Polo Airport Itanagar (HGI) or fly to Guwahati (GAU) / Tezpur",
      rail: "Naharlagun Railway Station connected to Guwahati & New Delhi",
      road: "Shared 4x4 Tata Sumos & private SUVs through Bhalukpong & Sela Pass",
    },
    itinerary: [
      { day: 1, title: "Tezpur to Breathtaking Dirang Valley", morning: "Depart Tezpur gateway through Kameng river gorges", afternoon: "Visit Dirang Dzong (fortress) & kiwi/apple orchards", evening: "Relax at Dirang hot water sulphur springs" },
      { day: 2, title: "Crossing High Altitude Sela Pass to Tawang", morning: "Ascend winding roads to Sela Pass (13,700 ft) & frozen lake", afternoon: "Pay homage at Jaswant Garh Indo-China War Memorial", evening: "Arrive in Tawang, taste steaming hot Thukpa and Momos" },
      { day: 3, title: "Tawang Monastery & Urgelling Shrine", morning: "Explore 400-year-old Tawang Monastery (India's largest)", afternoon: "Visit Urgelling Monastery (birthplace of 6th Dalai Lama)", evening: "Light & sound show at Tawang War Memorial" },
      { day: 4, title: "Madhuri Lake & Bum La Pass Border", morning: "Drive to high-altitude Bum La Pass at India-China border", afternoon: "Walk around Sangetsar (Madhuri) Lake surrounded by dead trees", evening: "Shop Tibetan singing bowls & handcrafted woolen carpets" },
      { day: 5, title: "Picturesque Ziro Valley Heritage", morning: "Scenic journey to the pine-clad plateau of Ziro", afternoon: "Cultural walk through Apatani tribal villages with facial tattoos", evening: "Folk music by the campfire & rice beer tasting" }
    ],
    stays: [
      { name: "Vivanta Arunachal Itanagar", rating: "4.8", reviews: "310", price: "₹4,800", tag: "Luxury Escape", type: "Luxury", image: himalayasImg },
      { name: "Hotel Tawang Heights", rating: "4.4", reviews: "190", price: "₹2,100", tag: "Mountain View", type: "Balanced", image: himalayasImg },
      { name: "Ziro Valley Pine Homestay", rating: "4.6", reviews: "140", price: "₹950", tag: "Authentic Tribal", type: "Budget Saver", image: himalayasImg },
    ],
    foods: [
      { name: "Traditional Thukpa & Handmade Momos", rating: "4.7", price: "₹200 - ₹350 for 2", tag: "Warm Comfort" },
      { name: "Pika Pila (Apatani Bamboo Shoot Pickle)", rating: "4.5", price: "₹150 - ₹250 for 2", tag: "Indigenous" },
      { name: "Butter Salt Tea (Po Cha) & Khapse", rating: "4.6", price: "₹120 - ₹200 for 2", tag: "Monastery Special" },
    ],
    activities: [
      { title: "Bum La Pass Border Expedition", cost: 1200, category: "Adventure" },
      { title: "Tawang Monastery Guided Spiritual Tour", cost: 250, category: "Culture" },
      { title: "Ziro Valley Apatani Village Walk", cost: 500, category: "Heritage" },
      { title: "Sela Pass High-Altitude Lake Stop", cost: 200, category: "Nature" },
    ]
  },
  {
    id: "assam",
    name: "Assam",
    type: "State",
    capital: "Dispur",
    tagline: "Land of One-Horned Rhinos & Emerald Tea Gardens",
    places: ["Kaziranga", "Guwahati", "Majuli Island", "Manas", "Jorhat"],
    heroImage: waterfallImg,
    overview: "Cross the mighty Brahmaputra river, spot endangered one-horned rhinos in Kaziranga, explore Majuli (world's largest river island), and savor fragrant Assam tea.",
    bestTime: "November to April",
    packingTips: ["Earthy muted safari clothes", "Mosquito repellent", "Binoculars", "Camera with zoom lens"],
    transport: {
      air: "Lokpriya Gopinath Bordoloi Airport Guwahati (GAU) & Jorhat Airport",
      rail: "Guwahati (GHY) - major Northeast rail hub with Vande Bharat connections",
      road: "Smooth 4-lane Asian Highway (NH-27) connecting Guwahati to Kaziranga",
    },
    itinerary: [
      { day: 1, title: "Guwahati Gateway & Brahmaputra Sunset", morning: "Arrive in Guwahati, visit sacred Kamakhya Temple atop Nilachal Hill", afternoon: "Ride the Guwahati Passenger Ropeway across Brahmaputra", evening: "Alfresco dinner cruise on the Brahmaputra with Bihu dance" },
      { day: 2, title: "Drive to Kaziranga National Park", morning: "Scenic 4-hour drive past emerald rolling tea estates", afternoon: "Check into jungle resort, visit Kaziranga Orchid & Biodiversity Park", evening: "Traditional Assamese thali dinner with local songs" },
      { day: 3, title: "Jeep & Elephant Safari in Kaziranga", morning: "Early morning safari to spot Greater One-horned Rhinos & wild buffaloes", afternoon: "Relax at tea estate, learn orthodox tea tasting in Jorhat", evening: "Sunset jeep safari in the Western Range of Kaziranga" },
      { day: 4, title: "Majuli - The Spiritual River Island", morning: "Ferry across the Brahmaputra to Majuli Island", afternoon: "Visit ancient Vaishnavite Satras (Kamalabari & Dakhinpat)", evening: "Witness traditional mask-making in Samaguri Satra" },
      { day: 5, title: "Tea Heritage & Departure", morning: "Tour a colonial heritage tea bungalow & garden walk", afternoon: "Shop pure Muga Golden Silk sarees & cane crafts", evening: "Return to Guwahati for return flight/train" }
    ],
    stays: [
      { name: "Diphlu River Lodge Kaziranga", rating: "4.9", reviews: "280", price: "₹6,500", tag: "Luxury Safari", type: "Luxury", image: waterfallImg },
      { name: "Iora - The Heritage Resort", rating: "4.6", reviews: "410", price: "₹3,200", tag: "Tea Garden View", type: "Balanced", image: waterfallImg },
      { name: "Majuli Bamboo Eco-Cottage", rating: "4.4", reviews: "160", price: "₹1,100", tag: "Eco Stay", type: "Budget Saver", image: waterfallImg },
    ],
    foods: [
      { name: "Grand Assamese Khaar & Duck Curry Thali", rating: "4.8", price: "₹350 - ₹550 for 2", tag: "Authentic" },
      { name: "Masor Tenga (Tangy Fish Curry with Elephant Apple)", rating: "4.7", price: "₹300 - ₹480 for 2", tag: "Iconic" },
      { name: "Pitha & Freshly Brewed Assam CTC Tea", rating: "4.9", price: "₹120 - ₹200 for 2", tag: "Tea Time" },
    ],
    activities: [
      { title: "Kaziranga Elephant & Open Jeep Safari", cost: 1400, category: "Wildlife" },
      { title: "Brahmaputra Evening River Cruise", cost: 650, category: "Scenic" },
      { title: "Kamakhya Devi VIP Darshan", cost: 500, category: "Spiritual" },
      { title: "Majuli Traditional Mask Making Workshop", cost: 250, category: "Culture" },
    ]
  },
  {
    id: "bihar",
    name: "Bihar",
    type: "State",
    capital: "Patna",
    tagline: "Cradle of Buddhism, Jainism & Ancient Civilizations",
    places: ["Bodh Gaya", "Nalanda", "Rajgir", "Patna", "Vaishali"],
    heroImage: templeImg,
    overview: "Walk where the Buddha attained Enlightenment under the Mahabodhi Tree, explore the world's oldest residential university at Nalanda, and ride the ropeway at Rajgir.",
    bestTime: "October to March",
    packingTips: ["Modest clothing for sacred temples", "Walking sneakers", "Sun hat", "Scarf"],
    transport: {
      air: "Gaya International Airport (GAY) & Jay Prakash Narayan Airport Patna (PAT)",
      rail: "Gaya Junction & Patna Junction on Delhi-Kolkata main trunk route",
      road: "Well-paved Buddhist Circuit highway connecting Bodh Gaya, Rajgir, Nalanda",
    },
    itinerary: [
      { day: 1, title: "Sacred Bodh Gaya & Mahabodhi Temple", morning: "Arrive in Bodh Gaya, visit UNESCO World Heritage Mahabodhi Temple", afternoon: "Meditate under the sacred Bodhi Tree & view 80-Foot Giant Buddha", evening: "Explore Thai, Japanese, and Bhutanese architectural monasteries" },
      { day: 2, title: "Dungeshwari Caves & Spiritual Heritage", morning: "Hike to Pragbodhi (Dungeshwari) caves where Buddha meditated", afternoon: "Visit Sujata Kuti village shrine and Falgu river ghats", evening: "Evening chanting ceremony with monks at Mahabodhi" },
      { day: 3, title: "Historic Rajgir & Gridhakuta Peak", morning: "Drive to Rajgir, board the aerial ropeway to Vishwa Shanti Stupa", afternoon: "Visit Vulture's Peak (Gridhakuta) & Bimbisara's jail ruins", evening: "Dip in natural sulfur hot springs of Brahmakund" },
      { day: 4, title: "The Grand Ruins of Nalanda University", morning: "Guided exploration of ancient Nalanda University ruins & excavations", afternoon: "Visit Hiuen Tsang Memorial Hall & Nalanda Archaeological Museum", evening: "Savor freshly fried Khaja in Silao town en route" },
      { day: 5, title: "Patna Heritage & Riverfront", morning: "Drive to capital Patna, visit Takht Sri Patna Sahib Gurudwara", afternoon: "Marvel at the architectural grain silo Golghar & Patna Museum", evening: "Ganga Aarti at Gandhi Ghat before journey home" }
    ],
    stays: [
      { name: "The Bodhi Palace Resort Gaya", rating: "4.6", reviews: "320", price: "₹3,400", tag: "Serene & Green", type: "Luxury", image: templeImg },
      { name: "Indo Hokke Hotel Rajgir", rating: "4.3", reviews: "210", price: "₹2,200", tag: "Japanese Comfort", type: "Balanced", image: templeImg },
      { name: "Bodhgaya Pilgrims Guest House", rating: "4.2", reviews: "150", price: "₹900", tag: "Budget Saver", type: "Budget Saver", image: templeImg },
    ],
    foods: [
      { name: "Authentic Litti Chokha with Desi Ghee", rating: "4.9", price: "₹180 - ₹300 for 2", tag: "Must Have" },
      { name: "Silao Crispy Multi-layered Khaja", rating: "4.8", price: "₹120 - ₹220 for 2", tag: "GI Tag Sweet" },
      { name: "Sattu Paratha & Chana Ghugni", rating: "4.6", price: "₹150 - ₹260 for 2", tag: "Comfort Food" },
    ],
    activities: [
      { title: "Rajgir Vishwa Shanti Stupa Ropeway", cost: 160, category: "Scenic" },
      { title: "Nalanda University Ruins Heritage Tour", cost: 200, category: "Heritage" },
      { title: "Mahabodhi Temple Inner Sanctuary Darshan", cost: 50, category: "Spiritual" },
      { title: "Patna Sahib Heritage Audio Walk", cost: 150, category: "Culture" },
    ]
  },
  {
    id: "chhattisgarh",
    name: "Chhattisgarh",
    type: "State",
    capital: "Raipur",
    tagline: "India's Tribal Heart & The Niagara of India",
    places: ["Chitrakote Falls", "Bastar", "Barnawapara", "Sirpur", "Mainpat"],
    heroImage: waterfallImg,
    overview: "Marvel at the majestic horseshoe-shaped Chitrakote Falls on the Indravati river, discover millennia-old bell-metal Dokra crafts, and explore the Tibetan monastery of Mainpat.",
    bestTime: "October to March",
    packingTips: ["Light cottons", "Good walking boots", "Mosquito repellent", "Camera for waterfalls"],
    transport: {
      air: "Swami Vivekananda Airport Raipur (RPR) with flights from major metros",
      rail: "Raipur Junction & Jagdalpur Railway Station",
      road: "NH-30 connecting Raipur to Jagdalpur through scenic Kanker ghats",
    },
    itinerary: [
      { day: 1, title: "Raipur to Ancient Sirpur Buddhist Enclave", morning: "Arrive in Raipur, scenic drive to 7th-century archaeological jewel Sirpur", afternoon: "Marvel at Lakshmana Brick Temple and Gandheswar Temple", evening: "Check into eco-resort in Barnawapara sanctuary" },
      { day: 2, title: "Journey to Bastar & Kanger Valley", morning: "Scenic drive down south towards tribal heartland Jagdalpur", afternoon: "Walk inside subterranean limestone Kutumsar & Kailash Caves", evening: "Witness the sunset roar at Tirathgarh multi-tier waterfall" },
      { day: 3, title: "The Roar of Chitrakote (Niagara of India)", morning: "Visit the massive horseshoe Chitrakote Falls on Indravati river", afternoon: "Boat ride to the base spray of the thunderous falls", evening: "Attend vibrant tribal Haat market with bell-metal Dokra crafts" },
      { day: 4, title: "Tribal Arts & Palace of Bastar", morning: "Visit royal Bastar Palace and Anthropological Museum in Jagdalpur", afternoon: "Learn lost-wax Dhokra bronze casting from master artisans in Kondagaon", evening: "Relish local roasted Mahua delicacies by evening campfire" },
      { day: 5, title: "Mainpat Little Tibet & Return", morning: "Excursion towards serene hill station Mainpat (Tibetan settlement)", afternoon: "Visit Dhakpo Shedupling Monastery and Tiger Point Falls", evening: "Return drive to Raipur for scheduled departure" }
    ],
    stays: [
      { name: "Bastar Jungle Resort Jagdalpur", rating: "4.7", reviews: "210", price: "₹3,800", tag: "Eco Luxury", type: "Luxury", image: waterfallImg },
      { name: "Dandami Luxury Cottages Chitrakote", rating: "4.5", reviews: "290", price: "₹2,200", tag: "Falls View", type: "Balanced", image: waterfallImg },
      { name: "Raipur City Executive Inn", rating: "4.2", reviews: "180", price: "₹1,100", tag: "Convenient", type: "Budget Saver", image: waterfallImg },
    ],
    foods: [
      { name: "Chila, Fara & Red Ant Chutney (Chaprah)", rating: "4.7", price: "₹200 - ₹350 for 2", tag: "Tribal Delicacy" },
      { name: "Dubki Kadi with aromatic Jeera Rice", rating: "4.5", price: "₹180 - ₹280 for 2", tag: "Local Classic" },
      { name: "Bafauri (Steamed Spiced Chana Dal Snack)", rating: "4.6", price: "₹120 - ₹180 for 2", tag: "Healthy Bite" },
    ],
    activities: [
      { title: "Chitrakote Falls Base Boat Safari", cost: 300, category: "Adventure" },
      { title: "Kanger Valley Limestone Cave Trek", cost: 250, category: "Nature" },
      { title: "Kondagaon Dokra Bell-Metal Workshop", cost: 400, category: "Culture" },
      { title: "Sirpur Archaeological Site Entry & Guide", cost: 150, category: "Heritage" },
    ]
  },
  {
    id: "goa",
    name: "Goa",
    type: "State",
    capital: "Panaji",
    tagline: "Sun-Kissed Beaches, Portuguese Heritage & Susegad",
    places: ["Panaji", "Baga Beach", "Old Goa", "Dudhsagar Falls", "Palolem"],
    heroImage: keralaImg,
    overview: "Golden sand coastlines, baroque UNESCO cathedrals in Old Goa, Latin Quarter heritage walks in Fontainhas, and spicy Goan fish curries.",
    bestTime: "November to March",
    packingTips: ["Beachwear & flip-flops", "Sunscreen & sunglasses", "Light linen shirts", "Waterproof pouch"],
    transport: {
      air: "Dabolim International Airport (GOI) & Manohar International Mopa (GOX)",
      rail: "Madgaon Junction (MAO) and Thivim (THVM) on Konkan Railway",
      road: "Picturesque coastal NH-66 connecting Mumbai and Bangalore",
    },
    itinerary: [
      { day: 1, title: "North Goa Beaches & Sunset Vibe", morning: "Arrive in Goa, check into coastal resort near Calangute/Candolim", afternoon: "Explore historic Aguada Fort & lighthouse overlooking Arabian Sea", evening: "Sunset cocktails, beach shack music, and fresh seafood at Baga" },
      { day: 2, title: "Latin Quarter Heritage & Mandovi Cruise", morning: "Heritage walking tour through colorful Portuguese Fontainhas, Panaji", afternoon: "Visit UNESCO World Heritage Basilica of Bom Jesus & Se Cathedral", evening: "Mandovi River sunset cruise with lively Konkan cultural dance" },
      { day: 3, title: "The Roar of Dudhsagar Waterfall", morning: "Early 4x4 jungle jeep safari through Bhagwan Mahavir Sanctuary", afternoon: "Swim in the refreshing natural pool under Dudhsagar Falls", evening: "Spice plantation tour in Ponda with organic Goan buffet lunch" },
      { day: 4, title: "South Goa Serenity & Palolem Beach", morning: "Drive south to the crescent-shaped paradise of Palolem Beach", afternoon: "Kayak along the serene backwaters of Cola Beach & lagoon", evening: "Candlelight beachside dinner under fairy-lit coconut palms" },
      { day: 5, title: "Flea Markets & Farewell", morning: "Morning yoga on beach & visit Anjuna / Mapusa flea market", afternoon: "Pick up authentic Goan cashew feni, bebinca, and spices", evening: "Departure with golden tan and relaxed susegad state of mind" }
    ],
    stays: [
      { name: "Taj Exotica Resort & Spa Benaulim", rating: "4.9", reviews: "890", price: "₹6,800", tag: "Beachfront Luxury", type: "Luxury", image: keralaImg },
      { name: "Casa Severina Boutique Hotel Calangute", rating: "4.6", reviews: "520", price: "₹2,800", tag: "Portuguese Charm", type: "Balanced", image: keralaImg },
      { name: "Zostel Goa Morjim", rating: "4.5", reviews: "410", price: "₹1,100", tag: "Backpacker Hub", type: "Budget Saver", image: keralaImg },
    ],
    foods: [
      { name: "Goan Fish Curry Thali with Kingfish Fry", rating: "4.9", price: "₹400 - ₹700 for 2", tag: "Iconic Must-Have" },
      { name: "Prawn Balchão & Garlic Poi Bread", rating: "4.7", price: "₹450 - ₹650 for 2", tag: "Portuguese Fusion" },
      { name: "Layered Warm Bebinca with Vanilla Scoop", rating: "4.8", price: "₹180 - ₹280 for 2", tag: "Traditional Dessert" },
    ],
    activities: [
      { title: "Dudhsagar Jungle Jeep Safari", cost: 950, category: "Adventure" },
      { title: "Fontainhas Latin Quarter Guided Walk", cost: 400, category: "Culture" },
      { title: "Mandovi River Sunset Cultural Cruise", cost: 500, category: "Scenic" },
      { title: "Palolem Backwater Kayaking Experience", cost: 350, category: "Adventure" },
    ]
  },
  {
    id: "gujarat",
    name: "Gujarat",
    type: "State",
    capital: "Gandhinagar",
    tagline: "Land of White Deserts, Asiatic Lions & Vibrant Heritage",
    places: ["Rann of Kutch", "Gir National Park", "Somnath", "Statue of Unity", "Ahmedabad"],
    heroImage: desertImg,
    overview: "Gaze over the endless shimmering white salt desert of the Rann, track wild Asiatic lions in Gir, marvel at the colossal Statue of Unity, and explore Ahmedabad's pols.",
    bestTime: "October to March",
    packingTips: ["Warm layers for cold desert nights", "Mirror-work ethnic wear", "Comfortable walking shoes", "Sun protection"],
    transport: {
      air: "Sardar Vallabhbhai Patel Airport Ahmedabad (AMD) & Bhuj Airport (BHJ)",
      rail: "Ahmedabad, Vadodara, and Rajkot rail junctions with Vande Bharat Express",
      road: "Superb NE-1 expressway and smooth state highways across Saurashtra",
    },
    itinerary: [
      { day: 1, title: "Ahmedabad - India's First UNESCO Heritage City", morning: "Arrive in Ahmedabad, morning heritage walk through historic Pols & Sidi Saiyyed Jali", afternoon: "Visit Sabarmati Ashram where Mahatma Gandhi sparked India's freedom", evening: "Street food feast at historic Manek Chowk night market" },
      { day: 2, title: "The Grandeur of the Statue of Unity", morning: "Morning drive to Kevadia, arrive at the world's tallest statue (182m)", afternoon: "Observation deck lift view at 153m overlooking Narmada dam & Valley of Flowers", evening: "High-tech laser projection light & sound show on the colossal monument" },
      { day: 3, title: "Asiatic Lion Safari in Sasan Gir", morning: "Drive across Saurashtra to Gir National Park (last home of Asiatic Lions)", afternoon: "Thrilling open-top jeep safari through teak forests spotting pride of lions", evening: "Kathiyawadi dinner with Bajra No Rotlo and Ringan No Olo" },
      { day: 4, title: "Spiritual Somnath & Coastal Sunset", morning: "Visit the revered Somnath Temple on the shore of the Arabian Sea", afternoon: "Walk the scenic Somnath beach promenade and heritage museum", evening: "Mesmerizing evening Aarti and ocean sound-light show" },
      { day: 5, title: "The Shimmering White Desert of Kutch", morning: "Travel to the Great Rann of Kutch, check into luxury tent city in Dhordo", afternoon: "Shop Kutchi Rogan art, copper bells, and mirror-work textiles", evening: "Full moon walk over the glittering white crystalline salt desert" }
    ],
    stays: [
      { name: "Rann Utsav Luxury Tent City Dhordo", rating: "4.8", reviews: "620", price: "₹5,500", tag: "Desert Luxury", type: "Luxury", image: desertImg },
      { name: "The Fern Leo Resort Junagadh", rating: "4.5", reviews: "380", price: "₹2,600", tag: "Gir Gateway", type: "Balanced", image: desertImg },
      { name: "Mangaldas Ni Haveli Heritage Inn Ahmedabad", rating: "4.6", reviews: "290", price: "₹1,400", tag: "Heritage Charm", type: "Budget Saver", image: desertImg },
    ],
    foods: [
      { name: "Grand Gujarati Unlimited Thali with Farsan", rating: "4.9", price: "₹350 - ₹600 for 2", tag: "Legendary" },
      { name: "Kathiyawadi Sev Tameta & Bajra Rotlo", rating: "4.7", price: "₹250 - ₹400 for 2", tag: "Spicy Classic" },
      { name: "Kutchi Dabeli, Khaman Dhokla & Jalebi Fafda", rating: "4.8", price: "₹120 - ₹200 for 2", tag: "Street Favorites" },
    ],
    activities: [
      { title: "Statue of Unity Express Viewing Deck", cost: 380, category: "Sightseeing" },
      { title: "Gir Forest Open Gypsy Lion Safari", cost: 1200, category: "Wildlife" },
      { title: "Great Rann White Desert Entry & Camel Cart", cost: 350, category: "Scenic" },
      { title: "Ahmedabad Heritage Pol Walking Tour", cost: 200, category: "Heritage" },
    ]
  },
  {
    id: "haryana",
    name: "Haryana",
    type: "State",
    capital: "Chandigarh",
    tagline: "Epic Battlefield of Kurukshetra & Modern Cyber City",
    places: ["Kurukshetra", "Sultanpur Bird Sanctuary", "Pinjore Gardens", "Farrukhnagar", "Gurugram"],
    heroImage: fortImg,
    overview: "The epic sacred soil where the Bhagavad Gita was spoken, Mughal terraced water gardens in Pinjore, migratory birds in Sultanpur, and buzzing urban flair.",
    bestTime: "October to March",
    packingTips: ["Warm jackets for winter mornings", "Binoculars for birdwatching", "Walking shoes"],
    transport: {
      air: "Indira Gandhi International Airport Delhi (DEL) & Chandigarh Airport (IXC)",
      rail: "Ambala Cantt, Kurukshetra Junction, and Gurgaon railway stations",
      road: "Grand Trunk Road (NH-44) and Kundli-Manesar-Palwal Expressway",
    },
    itinerary: [
      { day: 1, title: "Spiritual Kurukshetra & Brahma Sarovar", morning: "Arrive in Kurukshetra, sacred morning walk at massive Brahma Sarovar", afternoon: "Visit Jyotisar, the revered birthplace where Lord Krishna delivered Gita", evening: "Multi-media Panorama & Science Centre showcasing Mahabharata war" },
      { day: 2, title: "Royal Mughal Terraces in Pinjore", morning: "Scenic drive north to Yadavindra Gardens in Pinjore", afternoon: "Stroll across the seven descending levels of Mughal water fountains", evening: "Taste piping hot Jalebi and Makki Roti by the hill foothills" },
      { day: 3, title: "Wetlands & Migratory Birds in Sultanpur", morning: "Early sunrise birdwatching walk at Sultanpur National Park", afternoon: "Spot Siberian cranes, flamingos, and pelicans from viewing towers", evening: "Rural farm retreat experience with tractor rides & pottery" },
      { day: 4, title: "Heritage Havelis of Farrukhnagar", morning: "Explore Sheesh Mahal and Dilli Darwaza in historic Farrukhnagar", afternoon: "Visit Baoli stepwell and octagonal water reservoir", evening: "Traditional Haryanvi village buffet with fresh white churned butter" },
      { day: 5, title: "Modern Vibe & Departure", morning: "Visit Cyber Hub & Heritage Transport Museum in Tauru", afternoon: "Explore Kingdom of Dreams arts boulevard & designer boutiques", evening: "Depart via Delhi / Chandigarh airport or expressway" }
    ],
    stays: [
      { name: "Heritage Village Resort & Spa Manesar", rating: "4.7", reviews: "520", price: "₹4,500", tag: "Royal Haveli", type: "Luxury", image: fortImg },
      { name: "Palmdale Resort Kurukshetra", rating: "4.3", reviews: "260", price: "₹2,100", tag: "Spiritual Stay", type: "Balanced", image: fortImg },
      { name: "Sultanpur Bird Eco-Lodge", rating: "4.2", reviews: "140", price: "₹1,000", tag: "Green Retreat", type: "Budget Saver", image: fortImg },
    ],
    foods: [
      { name: "Haryanvi Bajra Khichdi with Fresh White Makkhan", rating: "4.8", price: "₹200 - ₹350 for 2", tag: "Rustic Comfort" },
      { name: "Ghevar & Malpua with Rabri", rating: "4.7", price: "₹180 - ₹300 for 2", tag: "Sweet Delight" },
      { name: "Kachri ki Sabzi & Tandoori Roti", rating: "4.5", price: "₹220 - ₹380 for 2", tag: "Traditional" },
    ],
    activities: [
      { title: "Brahma Sarovar & Jyotisar Heritage Audio Tour", cost: 150, category: "Spiritual" },
      { title: "Sultanpur National Park Guided Bird Safari", cost: 200, category: "Wildlife" },
      { title: "Pinjore Mughal Gardens Illuminated Evening", cost: 100, category: "Heritage" },
      { title: "Heritage Transport Museum Entry & Tour", cost: 400, category: "Culture" },
    ]
  },
  {
    id: "himachal-pradesh",
    name: "Himachal Pradesh",
    type: "State",
    capital: "Shimla",
    tagline: "Land of the Gods - Snow Peaks, Cedar Valleys & Adventure",
    places: ["Manali", "Shimla", "Dharamshala", "Kasol", "Spiti Valley"],
    heroImage: himalayasImg,
    overview: "Towering snow-clad Himalayan peaks, whispering deodar pine forests, vibrant Tibetan culture in McLeodganj, and adventure in Solang Valley.",
    bestTime: "March to June (Summer) & Nov to Feb (Snow)",
    packingTips: ["Heavy jackets & gloves in winter", "Comfortable trekking boots", "Sunscreen & sunglasses", "Thermals"],
    transport: {
      air: "Bhuntar/Kullu (KUU), Gaggal/Dharamshala (DHM), and Shimla (SLV) airports",
      rail: "UNESCO Kalka-Shimla Toy Train & broad-gauge railhead at Chandigarh",
      road: "Express 4-lane highway from Chandigarh to Kiratpur-Manali",
    },
    itinerary: [
      { day: 1, title: "Shimla Colonial Charm & Mall Road", morning: "Arrive via the iconic Toy Train from Kalka, check into mountain hotel", afternoon: "Heritage walk along the Ridge, Christ Church & Viceregal Lodge", evening: "Sunset views from Lakkar Bazaar with steaming hot Maggi & momos" },
      { day: 2, title: "Scenic Drive through Kullu to Manali", morning: "Drive through Pandoh Dam and Kullu Valley along the roaring Beas river", afternoon: "Stop for river rafting in Kullu & visit authentic Kullu shawl weavers", evening: "Check into pine-wood cottage in Manali, warm up by wood fire" },
      { day: 3, title: "Solang Valley & Atal Tunnel Adventure", morning: "Drive through the engineering wonder of Atal Tunnel (9.02 km) to Sissu", afternoon: "Snow adventure in Solang Valley: paragliding, zorbing, or skiing", evening: "Visit Old Manali cafes for live acoustic music & wood-fired pizza" },
      { day: 4, title: "Spiritual Tranquility in Dharamshala", morning: "Scenic transfer to McLeodganj (Little Lhasa in the Himalayas)", afternoon: "Visit Dalai Lama Temple Complex & Tsuglagkhang Monastery", evening: "Sunset walk to serene Bhagsu Nag waterfall & Shiva Cafe" },
      { day: 5, title: "Parvati Valley Retreat & Return", morning: "Visit Kasol and Manikaran Gurudwara hot springs in Parvati valley", afternoon: "Riverside meditation by the emerald Parvati river", evening: "Return to Chandigarh / Delhi with mountain serenity in your heart" }
    ],
    stays: [
      { name: "The Himalayan Resort & Spa Manali", rating: "4.9", reviews: "750", price: "₹5,200", tag: "Castle Luxury", type: "Luxury", image: himalayasImg },
      { name: "Hotel Snow Crest Inn Dharamshala", rating: "4.5", reviews: "420", price: "₹2,400", tag: "Valley View", type: "Balanced", image: himalayasImg },
      { name: "Riverside Backpackers Den Kasol", rating: "4.4", reviews: "310", price: "₹950", tag: "Riverfront", type: "Budget Saver", image: himalayasImg },
    ],
    foods: [
      { name: "Traditional Himachali Dham (Madra, Babru & Mittha)", rating: "4.9", price: "₹300 - ₹500 for 2", tag: "Festive Feast" },
      { name: "Tibetan Momos, Thukpa & Tingmo with Chilli Dip", rating: "4.8", price: "₹220 - ₹380 for 2", tag: "Mountain Classic" },
      { name: "Siddu with Pure Desi Ghee & Mint Chutney", rating: "4.7", price: "₹180 - ₹280 for 2", tag: "Local Delicacy" },
    ],
    activities: [
      { title: "Solang Valley Paragliding & Snow Activities", cost: 1800, category: "Adventure" },
      { title: "Kalka-Shimla Toy Train Historic Ride", cost: 450, category: "Scenic" },
      { title: "Kullu Beas White Water Rafting", cost: 900, category: "Adventure" },
      { title: "Dalai Lama Temple Guided Spiritual Tour", cost: 150, category: "Spiritual" },
    ]
  },
  {
    id: "jharkhand",
    name: "Jharkhand",
    type: "State",
    capital: "Ranchi",
    tagline: "City of Waterfalls, Sacred Hills & Tribal Soul",
    places: ["Ranchi", "Deoghar", "Netarhat", "Betla National Park", "Jamshedpur"],
    heroImage: waterfallImg,
    overview: "The state of cascading waterfalls like Hundru & Dassam, the sacred Baidyanath Jyotirlinga at Deoghar, and the Queen of Chotanagpur at Netarhat.",
    bestTime: "October to March",
    packingTips: ["Comfortable trekking shoes", "Light jacket", "Mosquito repellent", "Water bottle"],
    transport: {
      air: "Birsa Munda Airport Ranchi (IXR) & Deoghar Airport (DGH)",
      rail: "Ranchi, Dhanbad, and Tatanagar (Jamshedpur) major rail hubs",
      road: "Scenic highways traversing the forested Chotanagpur plateau",
    },
    itinerary: [
      { day: 1, title: "Ranchi - The City of Waterfalls", morning: "Arrive in Ranchi, drive to the breathtaking 320-ft Hundru Falls", afternoon: "Visit Jonha Falls & Dassam Falls surrounded by dense sal forests", evening: "Sunset over Kanke Dam and Tagore Hill with city views" },
      { day: 2, title: "Netarhat - Queen of Chotanagpur", morning: "Drive through lush pine groves to hill retreat Netarhat (3,700 ft)", afternoon: "Visit Upper Ghaghri Waterfall and Netarhat Residential School", evening: "Witness the legendary sunset from Magnolia Point" },
      { day: 3, title: "Sunrises & Betla Jungle Safari", morning: "Watch the spectacular sunrise over Chotanagpur hills from Koel View", afternoon: "Safari in Betla National Park spotting elephants, deer & tigers", evening: "Explore the ruins of the 16th-century Chero Kings' Palamau Fort" },
      { day: 4, title: "Sacred Pilgrimage to Deoghar", morning: "Travel to holy Deoghar (Baidyanath Dham)", afternoon: "Darshan at Baba Baidyanath Temple (one of the 12 sacred Jyotirlingas)", evening: "Visit Naulakha Temple and Trikut Pahar cable car ropeway" },
      { day: 5, title: "Jamshedpur Steel City Heritage", morning: "Drive to India's first planned industrial city, Jamshedpur", afternoon: "Stroll Jubilee Park & Dimna Lake with Dalma hills backdrop", evening: "Departure from Tatanagar or Ranchi airport" }
    ],
    stays: [
      { name: "Radisson Blu Hotel Ranchi", rating: "4.7", reviews: "580", price: "₹4,200", tag: "Luxury Comfort", type: "Luxury", image: waterfallImg },
      { name: "Prabhat Vihar Tourist Complex Netarhat", rating: "4.3", reviews: "220", price: "₹1,800", tag: "Sunset View", type: "Balanced", image: waterfallImg },
      { name: "Hotel Baidyanath Deoghar", rating: "4.1", reviews: "190", price: "₹950", tag: "Pilgrim Friendly", type: "Budget Saver", image: waterfallImg },
    ],
    foods: [
      { name: "Jharkhand Special Litti Chokha & Rugda Curry", rating: "4.8", price: "₹200 - ₹350 for 2", tag: "Forest Mushroom" },
      { name: "Dhuska with Spicy Aloo Chana Gravy", rating: "4.9", price: "₹120 - ₹200 for 2", tag: "Breakfast Star" },
      { name: "Arsa Roti & Deoghar Rabri Peda", rating: "4.8", price: "₹150 - ₹260 for 2", tag: "Sweet Souvenir" },
    ],
    activities: [
      { title: "Trikut Pahar Cable Car Ropeway", cost: 180, category: "Adventure" },
      { title: "Baidyanath Temple VIP Darshan", cost: 350, category: "Spiritual" },
      { title: "Hundru & Dassam Falls Guided Day Trek", cost: 400, category: "Nature" },
      { title: "Betla National Park Gypsy Safari", cost: 900, category: "Wildlife" },
    ]
  },
  {
    id: "karnataka",
    name: "Karnataka",
    type: "State",
    capital: "Bengaluru",
    tagline: "One State, Many Worlds - Ruins, Rainforests & Royal Palaces",
    places: ["Hampi", "Coorg", "Mysore", "Gokarna", "Bengaluru"],
    heroImage: hampiImg,
    overview: "Step into the boulder-strewn open-air museum of Hampi, inhale aromatic coffee in Coorg, admire Mysore Palace's 100,000 bulbs, and unwind on Gokarna's cliffs.",
    bestTime: "October to March",
    packingTips: ["Cotton shirts", "Rain jacket for Coorg", "Walking sandals", "Temple-appropriate clothes"],
    transport: {
      air: "Kempegowda International Bengaluru (BLR) & Mangaluru Airport (IXE)",
      rail: "Bangalore, Mysore, and Hospet (for Hampi) railheads",
      road: "Smooth expressways connecting Bangalore to Mysore & coastal highways",
    },
    itinerary: [
      { day: 1, title: "Royal Mysore Grandeur & Palaces", morning: "Arrive in Mysore, marvel at the breathtaking Mysore Palace architecture", afternoon: "Ascend Chamundi Hill for temple blessings and panoramic city views", evening: "Watch Mysore Palace illuminate with nearly 100,000 golden bulbs" },
      { day: 2, title: "Fragrant Coffee Estates of Coorg", morning: "Scenic drive into the Western Ghats coffee haven of Coorg (Madikeri)", afternoon: "Tour lush coffee and cardamom plantations, visit Abbey Falls", evening: "Sunset views from Raja's Seat followed by Coorg Pandi/veg curry" },
      { day: 3, title: "Tibetan Golden Temple & Dubare Elephants", morning: "Visit Dubare Elephant Camp for elephant bathing on Cauvery river", afternoon: "Explore Namdroling Monastery (Golden Temple) in Bylakuppe", evening: "Sip freshly roasted single-origin Arabica coffee by estate veranda" },
      { day: 4, title: "The Timeless Boulder Ruins of Hampi", morning: "Travel to UNESCO World Heritage Hampi, check into riverside stay", afternoon: "Explore magnificent Virupaksha Temple and elephant stables", evening: "Climb Matanga Hill for a legendary sunset over Tungabhadra river" },
      { day: 5, title: "Vittala Temple Stone Chariot & Return", morning: "Marvel at the iconic Stone Chariot & musical pillars of Vittala Temple", afternoon: "Coracle boat ride across the Tungabhadra to hippie Sanapur Lake", evening: "Depart from Hospet or drive back to Bengaluru" }
    ],
    stays: [
      { name: "Evolve Back Kabini / Hampi", rating: "4.9", reviews: "720", price: "₹7,500", tag: "Heritage Luxury", type: "Luxury", image: hampiImg },
      { name: "The Tamara Coorg Coffee Resort", rating: "4.8", reviews: "540", price: "₹3,800", tag: "Nature Haven", type: "Balanced", image: waterfallImg },
      { name: "Hampi Heritage Boulders Homestay", rating: "4.5", reviews: "380", price: "₹1,200", tag: "Riverside", type: "Budget Saver", image: hampiImg },
    ],
    foods: [
      { name: "Authentic Mysore Masala Dosa with Filter Coffee", rating: "4.9", price: "₹160 - ₹280 for 2", tag: "World Famous" },
      { name: "Coorg Akki Roti & Mushroom/Pandi Curry", rating: "4.8", price: "₹320 - ₹500 for 2", tag: "Estate Special" },
      { name: "Melt-in-mouth Mysore Pak & Bisi Bele Bath", rating: "4.9", price: "₹180 - ₹300 for 2", tag: "Royal Treats" },
    ],
    activities: [
      { title: "Hampi UNESCO Ruins Electric Cart & Guide", cost: 500, category: "Heritage" },
      { title: "Tungabhadra River Coracle Boat Ride", cost: 350, category: "Adventure" },
      { title: "Coorg Coffee Estate Tour & Tasting", cost: 400, category: "Nature" },
      { title: "Mysore Palace Sound & Light Entry", cost: 150, category: "Sightseeing" },
    ]
  },
  {
    id: "kerala",
    name: "Kerala",
    type: "State",
    capital: "Thiruvananthapuram",
    tagline: "God's Own Country - Backwaters, Tea Hills & Ayurveda",
    places: ["Alleppey", "Munnar", "Kochi", "Wayanad", "Varkala"],
    heroImage: keralaImg,
    overview: "Drift along peaceful palm-fringed backwaters in a private houseboat, trek mist-draped tea hills in Munnar, and watch Kathakali performances in Fort Kochi.",
    bestTime: "September to March",
    packingTips: ["Breathable linen & cottons", "Umbrella/rain poncho", "Flip flops & sandals", "Mosquito lotion"],
    transport: {
      air: "Cochin International (COK) & Trivandrum International (TRV)",
      rail: "Ernakulam, Alappuzha, and Thiruvananthapuram railheads",
      road: "Scenic coastal and hill highways through Western Ghats passes",
    },
    itinerary: [
      { day: 1, title: "Fort Kochi Colonial Charm & Chinese Nets", morning: "Arrive in Kochi, explore cobblestone Fort Kochi & Jew Town synogogue", afternoon: "Photograph cantilevered Chinese Fishing Nets against sunset", evening: "Traditional Kathakali classical dance and Kalaripayattu martial arts show" },
      { day: 2, title: "Munnar Rolling Mist & Tea Estates", morning: "Scenic 4-hour drive past Cheeyappara waterfalls to Munnar hill station", afternoon: "Visit KDHP Tea Museum and walk through verdant tea plantations", evening: "Sip freshly plucked cardamom tea overlooking mist-filled valleys" },
      { day: 3, title: "Eravikulam National Park & Nilgiri Tahr", morning: "Morning safari in Eravikulam to spot endangered Nilgiri Tahr mountain goats", afternoon: "Visit Mattupetty Dam, Echo Point, and Kundala Lake for pedal boating", evening: "Rejuvenating traditional Ayurvedic Herbal Oil Massage (Abhyanga)" },
      { day: 4, title: "Alleppey Houseboat Backwater Cruise", morning: "Drive down to Alleppey (Venice of the East), board private Kettuvallam", afternoon: "Glide gently through palm-fringed canals, paddy fields, and lagoons", evening: "Enjoy fresh Karimeen Pollichathu dinner cooked on board under stars" },
      { day: 5, title: "Varkala Red Cliffs & Departure", morning: "Disembark, drive south to stunning red cliff beach of Varkala", afternoon: "Swim at Papanasam beach and browse cliff-top bohemian cafes", evening: "Transfer to Trivandrum / Kochi airport for departure" }
    ],
    stays: [
      { name: "Kumarakom Lake Resort", rating: "4.9", reviews: "820", price: "₹6,800", tag: "Backwater Paradise", type: "Luxury", image: keralaImg },
      { name: "Fragrant Nature Munnar Hill Resort", rating: "4.7", reviews: "490", price: "₹3,400", tag: "Valley View", type: "Balanced", image: keralaImg },
      { name: "Alleppey Classic Private Houseboat", rating: "4.6", reviews: "610", price: "₹2,500", tag: "All Meals Included", type: "Budget Saver", image: keralaImg },
    ],
    foods: [
      { name: "Traditional Kerala Sadhya Feast on Banana Leaf", rating: "4.9", price: "₹300 - ₹500 for 2", tag: "24-Dish Wonder" },
      { name: "Appam with Vegetable / Chicken Stew", rating: "4.8", price: "₹220 - ₹380 for 2", tag: "Coconut Milk Classic" },
      { name: "Karimeen Pollichathu (Pearl Spot in Banana Leaf)", rating: "4.9", price: "₹450 - ₹750 for 2", tag: "Backwater Catch" },
    ],
    activities: [
      { title: "Alleppey Private Houseboat Cruise", cost: 2200, category: "Scenic" },
      { title: "Fort Kochi Kathakali & Martial Arts Evening", cost: 450, category: "Culture" },
      { title: "Eravikulam National Park Safari Entry", cost: 250, category: "Wildlife" },
      { title: "Authentic 60-min Ayurvedic Massage", cost: 1200, category: "Wellness" },
    ]
  },
  {
    id: "madhya-pradesh",
    name: "Madhya Pradesh",
    type: "State",
    capital: "Bhopal",
    tagline: "The Heart of Incredible India - Tigers, Temples & Forts",
    places: ["Khajuraho", "Bandhavgarh", "Ujjain", "Gwalior", "Pachmarhi"],
    heroImage: fortImg,
    overview: "Track royal Bengal tigers in Kanha & Bandhavgarh, marvel at the erotic sandstone temples of Khajuraho, and seek blessings at sacred Mahakaleshwar Jyotirlinga.",
    bestTime: "October to March",
    packingTips: ["Khaki safari clothing", "Binoculars", "Walking shoes", "Modest attire for temples"],
    transport: {
      air: "Bhopal (BHO), Indore (IDR), Khajuraho (HJR), and Jabalpur (JLR) airports",
      rail: "Bhopal, Indore, Jabalpur, and Gwalior major railway junctions",
      road: "Central hub with national highways radiating across India",
    },
    itinerary: [
      { day: 1, title: "Gwalior Fort - The Pearl of Indian Forts", morning: "Arrive in Gwalior, climb the imposing hill fortress of Gwalior", afternoon: "Visit Man Mandir Palace, Sas Bahu Temples, and Scindia Jai Vilas Palace", evening: "Witness the illuminated light & sound show narrated in Amitabh Bachchan's voice" },
      { day: 2, title: "UNESCO Temples of Khajuraho", morning: "Scenic train/drive to Khajuraho, check into heritage hotel", afternoon: "Guided exploration of Western Group of Temples with intricate carvings", evening: "Classical dance performance at the annual Khajuraho cultural auditorium" },
      { day: 3, title: "Tiger Tracking in Bandhavgarh", morning: "Drive through Vindhya hills to Bandhavgarh National Park (highest tiger density)", afternoon: "Afternoon gypsy safari through Tala zone spotting leopards, chital & tigers", evening: "Fireside wildlife briefing and star-gazing dinner" },
      { day: 4, title: "Marble Rocks & Dhuandhar Falls", morning: "Drive to Bhedaghat on the Narmada River near Jabalpur", afternoon: "Boat ride through the soaring 100-ft pure white Marble Rocks canyon", evening: "Feel the mist of the thundering Dhuandhar (Smoke Cascade) Falls" },
      { day: 5, title: "Sacred Ujjain & Mahakal Corridor", morning: "Travel to ancient holy city Ujjain on the banks of Shipra River", afternoon: "Bhasma Aarti darshan at Mahakaleshwar Temple & stroll Mahakal Lok Corridor", evening: "Depart with spiritual energy and memories of the wild" }
    ],
    stays: [
      { name: "Taj Usha Kiran Palace Gwalior", rating: "4.9", reviews: "520", price: "₹6,200", tag: "Royal Palace", type: "Luxury", image: fortImg },
      { name: "Radisson Jass Hotel Khajuraho", rating: "4.6", reviews: "410", price: "₹3,100", tag: "Temple Proximity", type: "Balanced", image: fortImg },
      { name: "Bandhavgarh Jungle Camp", rating: "4.4", reviews: "260", price: "₹1,400", tag: "Wilderness", type: "Budget Saver", image: fortImg },
    ],
    foods: [
      { name: "Indori Poha-Jalebi with Sev & Jeeravan", rating: "4.9", price: "₹120 - ₹220 for 2", tag: "Legendary Breakfast" },
      { name: "Dal Bafla with Desi Ghee & Spicy Chutney", rating: "4.8", price: "₹280 - ₹450 for 2", tag: "Hearty Classic" },
      { name: "Bhopali Mawa Bati & Bhutte Ka Kees", rating: "4.7", price: "₹180 - ₹300 for 2", tag: "Sweet & Savory" },
    ],
    activities: [
      { title: "Bandhavgarh Open Gypsy Tiger Safari", cost: 1600, category: "Wildlife" },
      { title: "Khajuraho UNESCO Temples Audio Guide", cost: 250, category: "Heritage" },
      { title: "Bhedaghat Marble Rocks Boat Ride", cost: 300, category: "Scenic" },
      { title: "Mahakaleshwar Special Bhasma Aarti", cost: 200, category: "Spiritual" },
    ]
  },
  {
    id: "maharashtra",
    name: "Maharashtra",
    type: "State",
    capital: "Mumbai",
    tagline: "Gateway of India, Western Ghats & Ancient Cave Wonders",
    places: ["Mumbai", "Lonavala", "Ajanta & Ellora", "Mahabaleshwar", "Pune"],
    heroImage: cultureImg,
    overview: "Feel the relentless energy of Mumbai, marvel at the rock-cut wonders of Ajanta & Ellora caves, trek to Maratha forts, and breathe strawberry air in Mahabaleshwar.",
    bestTime: "October to March (Winter) & July to Sept (Monsoon)",
    packingTips: ["Comfortable city walking shoes", "Umbrella/rainwear for monsoon", "Modest attire for temples & caves"],
    transport: {
      air: "Chhatrapati Shivaji Maharaj Airport Mumbai (BOM) & Pune Airport (PNQ)",
      rail: "CSMT & Mumbai Central - headquarters of Central & Western Railways",
      road: "Mumbai-Pune Expressway (India's first 6-lane high-speed expressway)",
    },
    itinerary: [
      { day: 1, title: "Maximum City - Marine Drive & Colaba", morning: "Arrive in Mumbai, photograph Gateway of India & Taj Mahal Palace Hotel", afternoon: "Ferry to Elephanta Caves rock-cut Shiva sculptures in Mumbai harbor", evening: "Stroll Marine Drive Queen's Necklace at sunset & snack at Chowpatty" },
      { day: 2, title: "Mumbai Heritage & Bollywood Pulse", morning: "Tour UNESCO World Heritage CSMT Victorian gothic terminus", afternoon: "Drive past Bandra-Worli Sea Link, visit Haji Ali Dargah", evening: "Bollywood film studio tour or trendy Bandra cafe hopping" },
      { day: 3, title: "Lonavala & Khandala Western Ghats", morning: "Drive the scenic Mumbai-Pune expressway into foggy Lonavala hills", afternoon: "Trek to historic Karla and Bhaja Caves dating to 2nd century BCE", evening: "Savor warm Chikki and hot Vada Pav overlooking Tiger's Leap" },
      { day: 4, title: "Ellora Caves - The Monolithic Kailash Temple", morning: "Travel to Aurangabad (Chhatrapati Sambhajinagar)", afternoon: "Be astonished by Cave 16 (Kailash Temple) carved from a single cliff rock", evening: "Admire Bibi Ka Maqbara (Mini Taj Mahal of the Deccan)" },
      { day: 5, title: "Ajanta Frescoes & Return", morning: "Visit UNESCO Ajanta horseshoe gorge with 2,000-year-old Buddhist murals", afternoon: "Shop Himroo hand-woven shawls and Paithani silk sarees", evening: "Departure from Aurangabad / Mumbai airport" }
    ],
    stays: [
      { name: "The Taj Mahal Palace Mumbai", rating: "4.9", reviews: "1250", price: "₹8,500", tag: "Iconic Heritage", type: "Luxury", image: cultureImg },
      { name: "Fariyas Resort Lonavala", rating: "4.6", reviews: "610", price: "₹3,600", tag: "Hill Getaway", type: "Balanced", image: waterfallImg },
      { name: "Ginger Hotel Aurangabad", rating: "4.3", reviews: "380", price: "₹1,500", tag: "Cave Explorer Hub", type: "Budget Saver", image: cultureImg },
    ],
    foods: [
      { name: "Mumbai Vada Pav, Pav Bhaji & Misal Pav", rating: "4.9", price: "₹150 - ₹280 for 2", tag: "Street Royalty" },
      { name: "Maharashtrian Puran Poli & Pithla Bhakri", rating: "4.8", price: "₹240 - ₹400 for 2", tag: "Comfort Classic" },
      { name: "Mahabaleshwar Fresh Strawberries with Cream", rating: "4.9", price: "₹180 - ₹320 for 2", tag: "Farm Fresh" },
    ],
    activities: [
      { title: "Elephanta Island Return Ferry & Cave Entry", cost: 350, category: "Heritage" },
      { title: "Ellora Kailash Monolithic Temple Guided Walk", cost: 300, category: "Heritage" },
      { title: "Mumbai Colonial Heritage Architecture Tour", cost: 400, category: "Culture" },
      { title: "Karla Buddhist Caves Mountain Trek", cost: 150, category: "Adventure" },
    ]
  },
  {
    id: "manipur",
    name: "Manipur",
    type: "State",
    capital: "Imphal",
    tagline: "Jeweled Land of Floating Phumdis & Classical Grace",
    places: ["Loktak Lake", "Imphal", "Keibul Lamjao", "Kangla Fort", "Ukhrul"],
    heroImage: waterfallImg,
    overview: "Witness Loktak Lake - the world's only floating lake with circular phumdis, track the dancing Sangai deer in Keibul Lamjao, and explore the ancient seat of Kangla.",
    bestTime: "October to April",
    packingTips: ["Light woolens for evenings", "Camera with zoom lens", "Sun protection", "Comfortable walking shoes"],
    transport: {
      air: "Bir Tikendrajit International Airport Imphal (IMF) with daily metro flights",
      rail: "Jiribam railway station / connections via Dimapur or Silchar",
      road: "NH-2 & NH-37 connecting Imphal across scenic lush mountain ridges",
    },
    itinerary: [
      { day: 1, title: "Imphal Heritage & The Ancient Kangla Fort", morning: "Arrive in Imphal, visit Kangla Fort - sacred ancient seat of Meitei royalty", afternoon: "Explore Govindaji Temple and World War II Imphal Peace Museum", evening: "Walk through Ima Keithel (Mother's Market) - world's only all-women market" },
      { day: 2, title: "The Floating Wonders of Loktak Lake", morning: "Drive south to Moirang, embark on boat ride across Loktak Lake", afternoon: "Walk on floating biomass islands (Phumdis) and visit Sendra Island view", evening: "Sunset over the mirror-calm lake and stay in floating eco-hut" },
      { day: 3, title: "Keibul Lamjao - World's Only Floating National Park", morning: "Early boat safari into Keibul Lamjao to spot rare Sangai dancing deer", afternoon: "Visit INA Memorial in Moirang where Netaji Subhas Chandra Bose hoisted Indian flag", evening: "Taste authentic Manipuri Eromba and Kangshoi dinner" },
      { day: 4, title: "Scenic Ukhrul & Shirui Lily Highlands", morning: "Day trip into the Tangkhul Naga highlands of Ukhrul", afternoon: "Hike towards the habitat of the rare, delicate Shirui Lily", evening: "Cultural exchange with local artisans weaving colorful tribal shawls" },
      { day: 5, title: "Classical Arts & Departure", morning: "Watch a traditional Manipuri Raas Leela or Polo match (birthplace of modern polo)", afternoon: "Pick up handloom Phanek, black stone pottery from Longpi, and bamboo crafts", evening: "Departure from Imphal airport" }
    ],
    stays: [
      { name: "Classic Grande Imphal", rating: "4.7", reviews: "380", price: "₹3,900", tag: "City Luxury", type: "Luxury", image: waterfallImg },
      { name: "Sendra Park & Resort by Loktak", rating: "4.5", reviews: "260", price: "₹2,600", tag: "Floating Lake View", type: "Balanced", image: waterfallImg },
      { name: "Imphal Eco Homestay", rating: "4.3", reviews: "140", price: "₹1,050", tag: "Homely", type: "Budget Saver", image: waterfallImg },
    ],
    foods: [
      { name: "Manipuri Kangshoi, Eromba & Singju Salad", rating: "4.7", price: "₹220 - ₹380 for 2", tag: "Fresh Organic" },
      { name: "Chak-Hao (Fragrant Black Rice) Kheer", rating: "4.9", price: "₹150 - ₹250 for 2", tag: "Royal Dessert" },
      { name: "Nga Thongba (Freshwater Fish Curry)", rating: "4.6", price: "₹280 - ₹440 for 2", tag: "Signature Dish" },
    ],
    activities: [
      { title: "Loktak Lake Floating Phumdi Boat Tour", cost: 450, category: "Scenic" },
      { title: "Keibul Lamjao Sangai Wildlife Safari", cost: 350, category: "Wildlife" },
      { title: "Ima Keithel (All Women Market) Guided Walk", cost: 150, category: "Culture" },
      { title: "Kangla Fort Heritage Tour with Guide", cost: 100, category: "Heritage" },
    ]
  },
  {
    id: "meghalaya",
    name: "Meghalaya",
    type: "State",
    capital: "Shillong",
    tagline: "Abode of the Clouds - Living Root Bridges & Crystal Rivers",
    places: ["Shillong", "Cherrapunji", "Dawki", "Mawlynnong", "Nohkalikai"],
    heroImage: waterfallImg,
    overview: "Trek to awe-inspiring centuries-old Living Root Bridges, peer into deep limestone caverns, boat on the glass-transparent Umngot river in Dawki, and explore Scotland of the East.",
    bestTime: "September to May",
    packingTips: ["Raincoat/waterproof jacket", "Sturdy grip trekking shoes for wet trails", "Quick-dry clothes"],
    transport: {
      air: "Umroi Airport Shillong (SHL) & Guwahati International (GAU) - 3 hrs drive",
      rail: "Guwahati Railway Station (GHY) with shared cabs directly to Shillong",
      road: "Smooth 4-lane NH-6 highway with panoramic views of Umiam Lake",
    },
    itinerary: [
      { day: 1, title: "Shillong - Scotland of the East", morning: "Scenic drive from Guwahati past massive emerald Umiam Lake", afternoon: "Visit Don Bosco Museum of Indigenous Cultures & Ward's Lake", evening: "Live rock & indie music cafe hopping in lively Police Bazar" },
      { day: 2, title: "Cherrapunji (Sohra) - Land of Thundering Waterfalls", morning: "Drive through mist-wrapped valleys to Cherrapunji", afternoon: "Stand in awe at Nohkalikai Falls (India's tallest plunge waterfall, 1,115 ft)", evening: "Explore limestone stalactites inside Mawsmai and Arwah caves" },
      { day: 3, title: "Double Decker Living Root Bridge Trek", morning: "Descend 3,500 stone stairs from Tyrna village through tropical forest", afternoon: "Cross the magnificent bio-engineered Double Decker Living Root Bridge", evening: "Swim in natural turquoise pools at Rainbow Falls & return to village stay" },
      { day: 4, title: "Crystal Clear Waters of Dawki & Mawlynnong", morning: "Boat on the miraculous crystal-clear Umngot River where boats float in air", afternoon: "Visit Mawlynnong - honored as Asia's Cleanest Village", evening: "Walk on the single-tier root bridge in Riwai village" },
      { day: 5, title: "Laitlum Canyons & Farewell", morning: "Experience the edge of the world at dramatic Laitlum Canyons", afternoon: "Shop Khasi bamboo cane crafts and handmade wild berry jams", evening: "Transfer to Guwahati airport with unforgettable cloud memories" }
    ],
    stays: [
      { name: "Ri Kynjai - Serenity by the Lake Shillong", rating: "4.9", reviews: "640", price: "₹6,200", tag: "Boutique Luxury", type: "Luxury", image: waterfallImg },
      { name: "Polo Orchid Resort Cherrapunji", rating: "4.6", reviews: "490", price: "₹3,500", tag: "Waterfall Views", type: "Balanced", image: waterfallImg },
      { name: "Nongriat Living Roots Village Homestay", rating: "4.5", reviews: "310", price: "₹950", tag: "Trekker Hub", type: "Budget Saver", image: waterfallImg },
    ],
    foods: [
      { name: "Khasi Jadoh with Dohneiiong (Black Sesame Pork/Veg)", rating: "4.8", price: "₹250 - ₹420 for 2", tag: "Khasi Classic" },
      { name: "Pukhlein (Crispy Sweet Fried Rice Cake)", rating: "4.7", price: "₹120 - ₹180 for 2", tag: "Sweet Snack" },
      { name: "Bamboo Shoot Curry & Fresh Steamed Momos", rating: "4.8", price: "₹200 - ₹340 for 2", tag: "Mountain Comfort" },
    ],
    activities: [
      { title: "Double Decker Living Root Bridge Guided Trek", cost: 600, category: "Adventure" },
      { title: "Dawki Umngot River Clear-Water Boating", cost: 500, category: "Scenic" },
      { title: "Mawsmai & Arwah Cave Spelunking Walk", cost: 150, category: "Adventure" },
      { title: "Laitlum Canyons Gorge Panorama Tour", cost: 200, category: "Nature" },
    ]
  },
  {
    id: "mizoram",
    name: "Mizoram",
    type: "State",
    capital: "Aizawl",
    tagline: "Land of Rolling Blue Hills & Bamboo Rhythms",
    places: ["Aizawl", "Reiek", "Vantawng Falls", "Champhai", "Hmuifang"],
    heroImage: himalayasImg,
    overview: "Clamber up the dramatic cliff viewpoints of Reiek, hear the thunder of 750-ft Vantawng Falls, and experience the warmth and harmony of Mizo hill towns.",
    bestTime: "October to March",
    packingTips: ["Warm layers for breezy hills", "Comfortable walking shoes", "ILP (Inner Line Permit)"],
    transport: {
      air: "Lengpui Airport Aizawl (AJL) connected with Kolkata & Guwahati",
      rail: "Bairabi railway station / connections via Silchar in Assam",
      road: "NH-54 connecting Aizawl across winding scenic ridge lines",
    },
    itinerary: [
      { day: 1, title: "Aizawl - The City on the Ridge", morning: "Arrive at Lengpui airport, dramatic ridge drive into capital Aizawl", afternoon: "Visit Mizoram State Museum at McDonald Hill and Solomon's Temple", evening: "Stroll Bara Bazar for vibrant Mizo handloom Puan skirts" },
      { day: 2, title: "Reiek Peak Hike & Heritage Village", morning: "Scenic 1-hour drive to Reiek Peak base through mist and bamboo", afternoon: "Trek to the rocky cliff edge for breathtaking 360-degree valley views", evening: "Tour traditional Mizo Model Village replicating tribal ancestral homes" },
      { day: 3, title: "Mighty Vantawng Falls & Thenzawl", morning: "Journey to Serchhip district to witness majestic Vantawng Falls (750 ft)", afternoon: "Visit Tuirihnau Falls and Thenzawl deer park", evening: "Watch local handloom weavers produce exquisite colorful shawls" },
      { day: 4, title: "Hmuifang Mountain & Virgin Forests", morning: "Drive through pristine green canopy to Hmuifang Tourist Resort", afternoon: "Walk through untouched cloud forests and cliff-edge trails", evening: "Campfire dinner with bamboo-cooked delicacies" },
      { day: 5, title: "Mizo Culture & Departure", morning: "Visit KV Paradise (the Taj Mahal of Aizawl) at Durtlang hills", afternoon: "Savor aromatic Mizo herbal tea and spicy bamboo shoot snacks", evening: "Transfer to Lengpui airport with warm memories of the hills" }
    ],
    stays: [
      { name: "The Grand Hotel Aizawl", rating: "4.6", reviews: "280", price: "₹3,400", tag: "City Panorama", type: "Luxury", image: himalayasImg },
      { name: "Hmuifang Tourist Resort Cottages", rating: "4.4", reviews: "190", price: "₹1,900", tag: "Cloud Forest", type: "Balanced", image: himalayasImg },
      { name: "Reiek Tourist Lodge", rating: "4.3", reviews: "130", price: "₹950", tag: "Peak View", type: "Budget Saver", image: himalayasImg },
    ],
    foods: [
      { name: "Mizo Bai (Boiled Pork/Vegetables with Bamboo Shoot)", rating: "4.7", price: "₹220 - ₹350 for 2", tag: "Authentic" },
      { name: "Koat Pitha (Fried Banana Rice Fritters)", rating: "4.8", price: "₹120 - ₹190 for 2", tag: "Tea Snack" },
      { name: "Smoked Meat with Local Herbs & Steamed Rice", rating: "4.6", price: "₹260 - ₹400 for 2", tag: "Local Favorite" },
    ],
    activities: [
      { title: "Reiek Peak Panoramic Summit Trek", cost: 250, category: "Adventure" },
      { title: "Vantawng Waterfall Viewing Platform", cost: 100, category: "Scenic" },
      { title: "Mizo Model Heritage Village Guided Walk", cost: 150, category: "Culture" },
      { title: "Thenzawl Handloom Weaving Workshop", cost: 200, category: "Heritage" },
    ]
  },
  {
    id: "nagaland",
    name: "Nagaland",
    type: "State",
    capital: "Kohima",
    tagline: "Land of Festivals, Fierce Warriors & Pristine Valleys",
    places: ["Kohima", "Dzukou Valley", "Mon", "Mokokchung", "Khonoma"],
    heroImage: himalayasImg,
    overview: "Trek the surreal rolling meadows of Dzukou Valley, celebrate the iconic Hornbill Festival in Kisama, visit Asia's first green village at Khonoma, and discover rich Konyak heritage in Mon.",
    bestTime: "October to May (Hornbill Festival in Dec)",
    packingTips: ["Trekking boots for Dzukou", "Warm jacket/thermals", "ILP (Inner Line Permit)", "Rain gear"],
    transport: {
      air: "Dimapur Airport (DMU) with connections to Kolkata and Delhi",
      rail: "Dimapur Railway Station on main Northeast Frontier line",
      road: "NH-29 connecting Dimapur gateway to state capital Kohima",
    },
    itinerary: [
      { day: 1, title: "Kohima War Memorial & Kisama Heritage", morning: "Arrive in Dimapur, scenic drive up the hills to Kohima", afternoon: "Visit poignant Commonwealth Kohima War Cemetery on Garrison Hill", evening: "Explore Kisama Heritage Village - permanent arena for Hornbill Festival" },
      { day: 2, title: "Khonoma - Asia's First Green Village", morning: "Excursion to historic Angami village of Khonoma", afternoon: "Learn indigenous forest conservation & traditional terraced paddy farming", evening: "Fireside folk storytelling with Angami village elders" },
      { day: 3, title: "Trek to the Surreal Dzukou Valley", morning: "Begin trek from Viswema/Jakhama through bamboo-forested climb", afternoon: "Emerge into the breathtaking, rolling emerald meadows of Dzukou (8,000 ft)", evening: "Camp under starry skies in Dzukou Valley dormitory/tents" },
      { day: 4, title: "Dzukou Sunrise & Return to Kohima", morning: "Catch golden sunrise over crystal streams and Dzukou lilies", afternoon: "Leisurely descend back to Kohima base", evening: "Taste Naga delicacies with bamboo shoots and Raja Mircha chili" },
      { day: 5, title: "Naga Arts & Departure", morning: "Visit State Museum showcasing tribal headgear, spears, and jewelry", afternoon: "Shop handmade Naga shawls, wood carvings, and bead jewelry", evening: "Drive down to Dimapur for return flight/train" }
    ],
    stays: [
      { name: "Vivor Hotel Kohima", rating: "4.7", reviews: "320", price: "₹4,100", tag: "Hillside Luxury", type: "Luxury", image: himalayasImg },
      { name: "Niraamaya Retreats Kohima", rating: "4.5", reviews: "210", price: "₹2,800", tag: "Nature Comfort", type: "Balanced", image: himalayasImg },
      { name: "Khonoma Green Village Homestay", rating: "4.6", reviews: "190", price: "₹1,100", tag: "Authentic Tribal", type: "Budget Saver", image: himalayasImg },
    ],
    foods: [
      { name: "Naga Platter with Axone, Bamboo Shoot & Pork/Beans", rating: "4.8", price: "₹300 - ₹480 for 2", tag: "Authentic Tribal" },
      { name: "Zutho (Traditional Fermented Rice Drink)", rating: "4.6", price: "₹120 - ₹200 for 2", tag: "Local Brew" },
      { name: "Smoked Dry Meat with Spicy Naga King Chili Chutney", rating: "4.7", price: "₹250 - ₹400 for 2", tag: "Fiery Classic" },
    ],
    activities: [
      { title: "Dzukou Valley Guided 2-Day Trek", cost: 1500, category: "Adventure" },
      { title: "Khonoma Green Village Eco-Walk", cost: 400, category: "Culture" },
      { title: "Kisama Heritage Complex Tour", cost: 200, category: "Heritage" },
      { title: "Kohima War Cemetery Historic Walk", cost: 100, category: "History" },
    ]
  },
  {
    id: "odisha",
    name: "Odisha",
    type: "State",
    capital: "Bhubaneswar",
    tagline: "India's Best Kept Secret - Golden Beaches & Sun Temples",
    places: ["Puri", "Konark", "Bhubaneswar", "Chilika Lake", "Simlipal"],
    heroImage: templeImg,
    overview: "Marvel at the monumental Konark Sun Temple shaped like a gigantic stone chariot, seek blessings at Jagannath Puri, and spot rare Irrawaddy dolphins in Chilika Lake.",
    bestTime: "October to March",
    packingTips: ["Cotton clothes", "Sun hat and sunglasses", "Modest temple wear", "Binoculars for Chilika"],
    transport: {
      air: "Biju Patnaik International Airport Bhubaneswar (BBI)",
      rail: "Bhubaneswar (BBS) and Puri (PURI) on East Coast Railway",
      road: "NH-16 and coastal Golden Triangle expressway (Bhubaneswar-Puri-Konark)",
    },
    itinerary: [
      { day: 1, title: "Temple City of Bhubaneswar", morning: "Arrive in Bhubaneswar, visit 11th-century soaring Lingaraj Temple", afternoon: "Explore Mukteshvara Temple (gem of Odishan architecture) and Rajarani", evening: "Walk inside twin rock-cut Jain caves of Udayagiri & Khandagiri" },
      { day: 2, title: "The Architectural Marvel of Konark", morning: "Drive the Marine Highway to UNESCO World Heritage Konark Sun Temple", afternoon: "Marvel at 24 giant stone wheels and intricate celestial carvings", evening: "Sunset walk on golden sands of Chandrabhaga Beach" },
      { day: 3, title: "Spiritual Puri & Grand Beach Promenade", morning: "Drive to sacred Puri, darshan at Lord Jagannath Temple", afternoon: "Taste sacred Mahaprasad (cooked in clay pots on firewood)", evening: "Relax on Puri Golden Beach (Blue Flag certified beach)" },
      { day: 4, title: "Dolphin Watching on Chilika Lake", morning: "Drive to Satapada on massive Chilika Lagoon (Asia's largest brackish lagoon)", afternoon: "Boat safari to spot playful, endangered Irrawaddy Dolphins", evening: "Visit Rajhans Island where the lagoon meets the Bay of Bengal" },
      { day: 5, title: "Heritage Raghurajpur Crafts & Return", morning: "Visit Raghurajpur heritage crafts village of master Pattachitra painters", afternoon: "Watch Gotipua classical dancers and shop palm leaf engravings", evening: "Return to Bhubaneswar for departure flight/train" }
    ],
    stays: [
      { name: "Mayfair Waves Puri", rating: "4.8", reviews: "710", price: "₹5,400", tag: "Beachfront Luxury", type: "Luxury", image: templeImg },
      { name: "Lotus Eco Beach Resort Konark", rating: "4.6", reviews: "440", price: "₹3,200", tag: "Nature & Beach", type: "Balanced", image: templeImg },
      { name: "OTDC Panthanivas Puri", rating: "4.2", reviews: "310", price: "₹1,200", tag: "Sea View", type: "Budget Saver", image: templeImg },
    ],
    foods: [
      { name: "Puri Jagannath Temple Mahaprasad Feast (Abhada)", rating: "4.9", price: "₹250 - ₹400 for 2", tag: "Sacred Divine" },
      { name: "Chhena Poda (Caramelized Baked Cheese Cake)", rating: "4.9", price: "₹160 - ₹280 for 2", tag: "Iconic Sweet" },
      { name: "Chilika Crab / Prawn Curry with Steamed Rice", rating: "4.8", price: "₹450 - ₹750 for 2", tag: "Fresh Seafood" },
    ],
    activities: [
      { title: "Konark Sun Temple Guided Architectural Tour", cost: 250, category: "Heritage" },
      { title: "Chilika Lake Irrawaddy Dolphin Boat Cruise", cost: 800, category: "Wildlife" },
      { title: "Raghurajpur Heritage Artisan Village Walk", cost: 300, category: "Culture" },
      { title: "Udayagiri & Khandagiri Caves Exploration", cost: 150, category: "History" },
    ]
  },
  {
    id: "punjab",
    name: "Punjab",
    type: "State",
    capital: "Chandigarh",
    tagline: "Golden Splendor, Hearty Hospitality & Patriotic Beats",
    places: ["Amritsar", "Chandigarh", "Patiala", "Jalandhar", "Ludhiana"],
    heroImage: goldenTempleImg,
    overview: "Bask in the divine golden glow of the Golden Temple, witness the thunderous patriotic retreat at Wagah Border, and relish buttery Amritsari Kulchas with tall glasses of Lassi.",
    bestTime: "October to March",
    packingTips: ["Head covering/scarf for Gurudwaras", "Comfortable slip-on shoes", "Warm jacket in winter"],
    transport: {
      air: "Sri Guru Ram Dass Jee International Airport Amritsar (ATQ) & Chandigarh (IXC)",
      rail: "Amritsar Junction (ASR) with Shatabdi & Vande Bharat connections",
      road: "Grand Trunk Road (NH-3) with legendary roadside Punjabi Dhabas",
    },
    itinerary: [
      { day: 1, title: "The Divine Splendor of the Golden Temple", morning: "Arrive in Amritsar, check into hotel near Heritage Street", afternoon: "Experience the spiritual peace and golden reflection of Sri Harmandir Sahib", evening: "Participate in or witness the community Langar serving 100,000 free meals daily" },
      { day: 2, title: "Patriotic Wagah Border & Jallianwala Bagh", morning: "Visit historic Jallianwala Bagh and Partition Museum at Town Hall", afternoon: "Lunch on buttery stuffed Amritsari Kulchas with Chole and Chass", evening: "Feel the patriotic fervor at the India-Pakistan Wagah Border Beating Retreat" },
      { day: 3, title: "Gobindgarh Fort & Night Golden Temple Palki", morning: "Explore historic Gobindgarh Fort with 7D Maharaja Ranjit Singh show", afternoon: "Shop Phulkari dupattas, Juttis, and brassware in Katra Jaimal Singh", evening: "Witness the sacred nocturnal Palki Sahib ceremony at the Golden Temple" },
      { day: 4, title: "Royal Patiala Heritage", morning: "Drive across mustard fields to the royal city of Patiala", afternoon: "Tour the royal Sheesh Mahal and Qila Mubarak palace fortress", evening: "Try royal Patiala Shahi Turban drapery and authentic Makki Di Roti" },
      { day: 5, title: "Punjab Farm Life Experience & Return", morning: "Experience rural Punjab farm stay: tractor rides, cow milking & sarson fields", afternoon: "Grand Dhaba lunch with Kali Dal, Butter Chicken/Paneer, and creamy Lassi", evening: "Departure from Amritsar or Chandigarh airport" }
    ],
    stays: [
      { name: "Taj Swarna Amritsar", rating: "4.9", reviews: "890", price: "₹5,500", tag: "Luxury Comfort", type: "Luxury", image: goldenTempleImg },
      { name: "Hyatt Regency Amritsar", rating: "4.7", reviews: "680", price: "₹3,400", tag: "Modern Comfort", type: "Balanced", image: goldenTempleImg },
      { name: "Heritage Street Inn Amritsar", rating: "4.4", reviews: "450", price: "₹1,200", tag: "Steps to Golden Temple", type: "Budget Saver", image: goldenTempleImg },
    ],
    foods: [
      { name: "Amritsari Stuffed Aloo/Paneer Kulcha with Chole", rating: "4.9", price: "₹180 - ₹300 for 2", tag: "Legendary" },
      { name: "Makki Di Roti & Sarson Ka Saag with White Butter", rating: "4.9", price: "₹240 - ₹400 for 2", tag: "Winter Classic" },
      { name: "Thick Creamy Malai Lassi & Hot Jalebis", rating: "4.8", price: "₹120 - ₹200 for 2", tag: "Must Have" },
    ],
    activities: [
      { title: "Wagah Border Beating Retreat Ceremony", cost: 0, category: "Patriotic" },
      { title: "Partition Museum Curated Guided Tour", cost: 150, category: "History" },
      { title: "Gobindgarh Fort 7D Show & Cultural Pass", cost: 350, category: "Heritage" },
      { title: "Punjab Village Farm Experience & Tractor Ride", cost: 500, category: "Culture" },
    ]
  },
  {
    id: "rajasthan",
    name: "Rajasthan",
    type: "State",
    capital: "Jaipur",
    tagline: "Land of Kings - Imposing Forts, Golden Deserts & Royal Palaces",
    places: ["Jaipur", "Udaipur", "Jaisalmer", "Jodhpur", "Pushkar"],
    heroImage: hawaMahalImg,
    overview: "Explore royal pink city palaces in Jaipur, cruise the romantic lake city of Udaipur, gaze upon Jodhpur's blue ramparts, and camp beneath starlit Thar dunes in Jaisalmer.",
    bestTime: "October to March",
    packingTips: ["Sunscreen & sunglasses", "Comfortable footwear for forts", "Warm jacket for cold desert nights", "Bright ethnic outfits"],
    transport: {
      air: "Jaipur International (JAI), Udaipur (UDR), and Jodhpur (JDH) airports",
      rail: "Jaipur, Jodhpur, and Bikaner with Vande Bharat and Palace on Wheels",
      road: "Smooth expressways including the Delhi-Mumbai Expressway via Jaipur",
    },
    itinerary: [
      { day: 1, title: "The Pink City - Amber Fort & Hawa Mahal", morning: "Arrive in Jaipur, ascend to majestic hilltop Amber Fort (Sheesh Mahal)", afternoon: "Photograph honeycomb windows of Hawa Mahal & City Palace museum", evening: "Traditional Rajasthani dinner at Chokhi Dhani with puppet shows & folk dance" },
      { day: 2, title: "Jodhpur - The Blue City & Mehrangarh", morning: "Drive to Jodhpur, gaze at the blue-painted houses from Mehrangarh Fort", afternoon: "Visit Jaswant Thada white marble cenotaph and royal Umaid Bhawan Palace", evening: "Shop spices and blue pottery around the historic Clock Tower market" },
      { day: 3, title: "Jaisalmer - The Golden Desert Fortress", morning: "Drive into Thar Desert to Jaisalmer, the living sandstone Golden Fort", afternoon: "Explore Patwon Ki Haveli with lacework stone jaali carvings", evening: "Camel safari over Sam Sand Dunes with campfire folk dance under stars" },
      { day: 4, title: "Udaipur - The Venice of the East", morning: "Scenic drive through Aravallis via Jain marble temple marvel of Ranakpur", afternoon: "Arrive in Udaipur, tour majestic City Palace overlooking Lake Pichola", evening: "Sunset boat cruise on Lake Pichola past floating Lake Palace & Jagmandir" },
      { day: 5, title: "Lakes, Gardens & Royal Memories", morning: "Visit Saheliyon Ki Bari royal fountains and vintage car museum", afternoon: "Browse miniature paintings, leather journals, and silver jewelry", evening: "Departure from Udaipur or Jaipur airport" }
    ],
    stays: [
      { name: "The Oberoi Udaivilas Udaipur", rating: "5.0", reviews: "1420", price: "₹9,500", tag: "World's Best", type: "Luxury", image: fortImg },
      { name: "Shahpura Haveli Jaipur", rating: "4.7", reviews: "620", price: "₹3,600", tag: "Heritage Haveli", type: "Balanced", image: hawaMahalImg },
      { name: "Jaisalmer Desert Luxury Camp", rating: "4.5", reviews: "490", price: "₹1,400", tag: "Dune Safari Included", type: "Budget Saver", image: desertImg },
    ],
    foods: [
      { name: "Authentic Dal Baati Churma with Garlic Chutney", rating: "4.9", price: "₹350 - ₹600 for 2", tag: "Royal Classic" },
      { name: "Laal Maas (Fiery Mathania Red Chili Mutton/Veg)", rating: "4.8", price: "₹450 - ₹750 for 2", tag: "Rich Flavors" },
      { name: "Pyaaz Kachori, Ghevar & Mawa Kachori", rating: "4.9", price: "₹150 - ₹280 for 2", tag: "Street Favorites" },
    ],
    activities: [
      { title: "Amber Fort Elephant / Jeep Ascent & Audio Tour", cost: 500, category: "Heritage" },
      { title: "Lake Pichola Sunset Boat Cruise", cost: 650, category: "Scenic" },
      { title: "Sam Sand Dunes Camel Safari & Campfire Show", cost: 950, category: "Adventure" },
      { title: "Mehrangarh Fort Zip-lining (Flying Fox)", cost: 1400, category: "Adventure" },
    ]
  },
  {
    id: "sikkim",
    name: "Sikkim",
    type: "State",
    capital: "Gangtok",
    tagline: "In the Shadow of Kanchenjunga - Monasteries & Alpine Lakes",
    places: ["Gangtok", "Tsomgo Lake", "Pelling", "Lachung", "Yumthang Valley"],
    heroImage: himalayasImg,
    overview: "Gaze at sacred Mount Kanchenjunga (world's 3rd highest peak), drive to high-altitude glacial Tsomgo Lake near Nathu La, and walk among rhododendron valleys.",
    bestTime: "March to May & October to mid-December",
    packingTips: ["Heavy thermal innerwear", "Waterproof jacket", "Sturdy grip boots", "Passport photos for permits"],
    transport: {
      air: "Pakyong Airport (PYG) or Bagdogra Airport (IXB) in West Bengal (4 hrs drive)",
      rail: "New Jalpaiguri (NJP) major railhead with shared SUVs to Gangtok",
      road: "NH-10 winding along the scenic roaring Teesta River",
    },
    itinerary: [
      { day: 1, title: "Gangtok - Himalayan Capital", morning: "Drive along the Teesta River from Bagdogra/NJP up into Gangtok", afternoon: "Stroll vehicle-free MG Marg lined with flowers, bakeries & souvenir shops", evening: "Ride the Gangtok Ropeway for sweeping mountain and valley views" },
      { day: 2, title: "Sacred Glacial Tsomgo Lake & Baba Mandir", morning: "Permit drive up to frozen Tsomgo Lake (12,400 ft) surrounded by snow", afternoon: "Ride decorated yaks and visit historic Baba Harbhajan Singh shrine", evening: "Return to Gangtok, savor steaming Thukpa, Tingmo, and Momos" },
      { day: 3, title: "Rumtek Monastery & Scenic Drive to Pelling", morning: "Visit 16th Karmapa's majestic Rumtek Monastery with golden stupas", afternoon: "Scenic mountain drive to Pelling, stopping at Ravangla Buddha Park", evening: "Catch the magical evening alpenglow on the Kanchenjunga peaks" },
      { day: 4, title: "Pelling - Skywalk & Sacred Khecheopalri Lake", morning: "Walk on India's first glass Skywalk facing Chenrezig statue", afternoon: "Explore historic Pemayangtse Monastery and wish-fulfilling Khecheopalri Lake", evening: "Walk among the ancient stone ruins of Rabdentse Royal Palace" },
      { day: 5, title: "Organic Sikkim & Departure", morning: "Visit Temi Tea Estate - Sikkim's only organic tea garden", afternoon: "Shop Sikkimese hand-woven carpets, thangka paintings, and Temi tea", evening: "Descend to Bagdogra / NJP for journey home" }
    ],
    stays: [
      { name: "The Elgin Nor-Khill Gangtok", rating: "4.8", reviews: "520", price: "₹6,000", tag: "Royal Heritage", type: "Luxury", image: himalayasImg },
      { name: "Magpie The Chamba Hotel Pelling", rating: "4.5", reviews: "380", price: "₹2,600", tag: "Kanchenjunga View", type: "Balanced", image: himalayasImg },
      { name: "Tsomgo Mountain Homestay", rating: "4.4", reviews: "210", price: "₹1,100", tag: "Alpine Cozy", type: "Budget Saver", image: himalayasImg },
    ],
    foods: [
      { name: "Steaming Sikkimese Momos with Dalle Khursani Dip", rating: "4.9", price: "₹180 - ₹280 for 2", tag: "Fiery Iconic" },
      { name: "Thukpa & Gyathuk Noodle Soup with Tingmo", rating: "4.8", price: "₹200 - ₹340 for 2", tag: "Warm Comfort" },
      { name: "Chhurpi Soup & Gundruk Fermented Leaves", rating: "4.6", price: "₹160 - ₹260 for 2", tag: "Traditional" },
    ],
    activities: [
      { title: "Tsomgo Lake & Baba Mandir Excursion with Permit", cost: 1100, category: "Scenic" },
      { title: "Pelling Glass Skywalk & Chenrezig Entry", cost: 150, category: "Adventure" },
      { title: "Rumtek Monastery Spiritual Guided Walk", cost: 100, category: "Culture" },
      { title: "Gangtok Aerial Cable Car Ropeway", cost: 180, category: "Scenic" },
    ]
  },
  {
    id: "tamil-nadu",
    name: "Tamil Nadu",
    type: "State",
    capital: "Chennai",
    tagline: "Land of Soaring Gopurams, Ancient Dravidian Arts & Coastal Charm",
    places: ["Chennai", "Madurai", "Rameswaram", "Ooty", "Mahabalipuram"],
    heroImage: templeImg,
    overview: "Stand humbled before multi-colored gopuram towers of Meenakshi Temple, walk among monolithic shore temples in Mahabalipuram, and ride the Nilgiri Mountain Toy Train.",
    bestTime: "November to March",
    packingTips: ["Light cotton clothes", "Temple-appropriate conservative wear", "Slip-on sandals", "Umbrella"],
    transport: {
      air: "Chennai International (MAA), Madurai (IXM), and Coimbatore (CJB)",
      rail: "Chennai Central, Madurai Junction, and Southern Railway network",
      road: "Superb multi-lane national highways and state express buses",
    },
    itinerary: [
      { day: 1, title: "Chennai & UNESCO Shore Temples of Mahabalipuram", morning: "Arrive in Chennai, drive down scenic East Coast Road to Mahabalipuram", afternoon: "Explore 7th-century Shore Temple, Arjuna's Penance & Krishna's Butterball", evening: "Fresh catch seafood dinner with sea breezes on the Coromandel coast" },
      { day: 2, title: "Pondicherry & French Colonial Promenade", morning: "Short coastal drive to French colony of Pondicherry & Auroville", afternoon: "Cycle through the yellow-walled French Quarter & seaside promenade", evening: "Enjoy French pastries, filter coffee, and beach boulevard walk" },
      { day: 3, title: "The Divine Splendor of Madurai Meenakshi", morning: "Express train/drive to the temple city of Madurai", afternoon: "Explore the colossal 14-towered Meenakshi Amman Temple complex", evening: "Witness the sacred night procession ceremony of Lord Sundareswarar" },
      { day: 4, title: "Rameswaram & The Pamban Sea Bridge", morning: "Drive over the legendary Pamban Sea Bridge to sacred Rameswaram island", afternoon: "Walk through the world's longest pillared corridor at Ramanathaswamy Temple", evening: "Visit ghost town of Dhanushkodi where the Indian Ocean meets Bay of Bengal" },
      { day: 5, title: "Nilgiri Mountain Toy Train in Ooty", morning: "Board the UNESCO Nilgiri Mountain Railway steam train up to Ooty", afternoon: "Stroll Ooty Botanical Gardens and boat on Ooty Lake", evening: "Sip hot Nilgiri tea, sample handmade chocolates, and depart" }
    ],
    stays: [
      { name: "Heritage Madurai Luxury Resort", rating: "4.8", reviews: "620", price: "₹5,200", tag: "Temple Luxury", type: "Luxury", image: templeImg },
      { name: "Savoy - IHCL SeleQtions Ooty", rating: "4.7", reviews: "490", price: "₹4,200", tag: "Colonial Charm", type: "Balanced", image: waterfallImg },
      { name: "Mahabalipuram Beach Cottage", rating: "4.3", reviews: "310", price: "₹1,200", tag: "Steps to Sea", type: "Budget Saver", image: templeImg },
    ],
    foods: [
      { name: "Traditional Chettinad Feast on Banana Leaf", rating: "4.9", price: "₹350 - ₹600 for 2", tag: "Spicy Wonder" },
      { name: "Madurai Bun Parotta with Salna Gravy", rating: "4.8", price: "₹180 - ₹280 for 2", tag: "Street Icon" },
      { name: "Filter Kaapi & Madurai Famous Jigarthanda", rating: "4.9", price: "₹120 - ₹200 for 2", tag: "Cool Classic" },
    ],
    activities: [
      { title: "Meenakshi Temple Guided Heritage Walk", cost: 300, category: "Spiritual" },
      { title: "Mahabalipuram UNESCO Monoliths Audio Tour", cost: 250, category: "Heritage" },
      { title: "Dhanushkodi Land's End 4x4 Beach Ride", cost: 600, category: "Adventure" },
      { title: "Nilgiri Mountain Toy Train Journey", cost: 350, category: "Scenic" },
    ]
  },
  {
    id: "telangana",
    name: "Telangana",
    type: "State",
    capital: "Hyderabad",
    tagline: "City of Pearls, Nizam Palaces & World-Famous Biryani",
    places: ["Hyderabad", "Warangal", "Nagarjuna Sagar", "Ramappa Temple", "Pochampally"],
    heroImage: fortImg,
    overview: "Marvel at the monumental Charminar, feel royal splendor at Chowmahalla Palace, taste world-famous Dum Biryani, and admire UNESCO Ramappa Temple's floating bricks.",
    bestTime: "October to March",
    packingTips: ["Comfortable city walking shoes", "Cotton apparel", "Appetite for rich food", "Modest attire for heritage monuments"],
    transport: {
      air: "Rajiv Gandhi International Airport Hyderabad (HYD)",
      rail: "Secunderabad, Hyderabad Deccan (Nampally), and Kacheguda rail junctions",
      road: "Outer Ring Road (ORR) and national expressways linking north and south",
    },
    itinerary: [
      { day: 1, title: "Charminar & The Royal Nizam Heritage", morning: "Arrive in Hyderabad, climb the iconic 16th-century Charminar", afternoon: "Shop sparkling lac bangles in Laad Bazaar & tour Chowmahalla Palace", evening: "Feast on authentic aromatic Hyderabadi Dum Biryani and Double Ka Meetha" },
      { day: 2, title: "Golconda Fort & Qutb Shahi Tombs", morning: "Explore acoustics and royal ramparts of historic Golconda Fort", afternoon: "Visit graceful domed Qutb Shahi Tombs and gardens", evening: "Stroll Hussain Sagar lake promenade with giant Buddha statue" },
      { day: 3, title: "UNESCO Ramappa Temple & Warangal", morning: "Drive to Warangal district to explore 800-year-old Ramappa Temple", afternoon: "Admire the 13th-century Kakatiya floating-brick engineering marvel", evening: "Visit the thousand-pillar temple and Warangal stone gateway" },
      { day: 4, title: "Ramoji Film City - World's Largest Film Studio", morning: "Full-day excursion to Guinness World Record-holding Ramoji Film City", afternoon: "Tour live film sets, stunt shows, Japanese gardens, and action rides", evening: "Enjoy grand musical parade and carnival dinner" },
      { day: 5, title: "Pochampally Ikat Weaving & Return", morning: "Visit Bhoodan Pochampally - UN-awarded best tourism village for Ikat silk", afternoon: "Watch master weavers create geometric tie-dye sarees & shop direct", evening: "Departure from Hyderabad airport with pearls and biryani in heart" }
    ],
    stays: [
      { name: "Taj Falaknuma Palace Hyderabad", rating: "5.0", reviews: "980", price: "₹12,000", tag: "Living Palace", type: "Luxury", image: fortImg },
      { name: "ITC Kakatiya Hyderabad", rating: "4.7", reviews: "750", price: "₹4,200", tag: "Business & Leisure", type: "Balanced", image: fortImg },
      { name: "The Parkwood Hyderabad Inn", rating: "4.3", reviews: "380", price: "₹1,300", tag: "City Center", type: "Budget Saver", image: fortImg },
    ],
    foods: [
      { name: "Authentic Hyderabadi Mutton / Veg Dum Biryani with Mirchi Ka Salan", rating: "5.0", price: "₹400 - ₹700 for 2", tag: "World Renowned" },
      { name: "Melt-in-mouth Irani Chai with Osmania Biscuits", rating: "4.9", price: "₹80 - ₹150 for 2", tag: "Daily Vibe" },
      { name: "Haleem, Qubani Ka Meetha & Double Ka Meetha", rating: "4.8", price: "₹200 - ₹350 for 2", tag: "Royal Desserts" },
    ],
    activities: [
      { title: "Ramoji Film City Full-Day Guided Studio Pass", cost: 1350, category: "Entertainment" },
      { title: "Golconda Fort Sound & Light Evening Show", cost: 200, category: "Heritage" },
      { title: "Chowmahalla Palace Royal Walk", cost: 150, category: "History" },
      { title: "Pochampally Ikat Textile Village Tour", cost: 300, category: "Culture" },
    ]
  },
  {
    id: "tripura",
    name: "Tripura",
    type: "State",
    capital: "Agartala",
    tagline: "Water Palaces, Rock Carvings & Royal Manikya Dynasty",
    places: ["Agartala", "Neermahal", "Unakoti", "Ujjayanta Palace", "Jampui Hills"],
    heroImage: waterfallImg,
    overview: "Float towards Neermahal - eastern India's only water palace on Rudrasagar Lake, admire the colossal 8th-century rock bas-reliefs of Unakoti, and explore royal Ujjayanta Palace.",
    bestTime: "October to March",
    packingTips: ["Light cottons", "Comfortable walking shoes for rock carvings", "Mosquito repellent"],
    transport: {
      air: "Maharaja Bir Bikram Airport Agartala (IXA) - 2nd busiest in Northeast",
      rail: "Agartala Railway Station with direct Rajdhani & express trains",
      road: "NH-8 connecting Tripura to Assam and international border to Bangladesh",
    },
    itinerary: [
      { day: 1, title: "Royal Agartala & Ujjayanta Palace", morning: "Arrive in Agartala, tour magnificent neoclassical white Ujjayanta Palace", afternoon: "Stroll royal Mughal gardens and state museum galleries inside the palace", evening: "Witness the beating retreat ceremony at Akhaura India-Bangladesh border" },
      { day: 2, title: "Neermahal - The Floating Water Palace", morning: "Drive to Rudrasagar Lake, board motorboat to floating Neermahal palace", afternoon: "Explore the 400-room marble palace built in middle of lake by King Bir Bikram", evening: "Sunset boat ride and dinner with local freshwater fish curry" },
      { day: 3, title: "The Colossal Rock Carvings of Unakoti", morning: "Journey north to legendary Unakoti (the 'one less than a crore' rock sculptures)", afternoon: "Hike among the massive 30-ft rock-cut Shiva and Ganesha faces in lush forest", evening: "Learn mystical folklore associated with the stone carvings" },
      { day: 4, title: "Jampui Hills - The Land of Eternal Spring", morning: "Scenic ascent to Jampui Hills bordering Mizoram", afternoon: "Walk through orange orchards and take in panoramic valley views from Betlingchhip", evening: "Traditional tribal dance and homestay hospitality" },
      { day: 5, title: "Tripura Sundari Temple & Departure", morning: "Visit sacred 500-year-old Tripura Sundari (Matabari) Shaktipeeth temple", afternoon: "Shop Tripura's world-famous bamboo handicrafts and handloom Pachra", evening: "Return to Agartala airport for departure" }
    ],
    stays: [
      { name: "Hotel Polo Towers Agartala", rating: "4.7", reviews: "410", price: "₹4,200", tag: "City Luxury", type: "Luxury", image: waterfallImg },
      { name: "Sagar Mahal Tourist Lodge Neermahal", rating: "4.3", reviews: "220", price: "₹1,800", tag: "Lake View", type: "Balanced", image: waterfallImg },
      { name: "Unakoti Heritage Guest House", rating: "4.1", reviews: "130", price: "₹900", tag: "Scenic Base", type: "Budget Saver", image: waterfallImg },
    ],
    foods: [
      { name: "Mui Borok (Traditional Oil-Free Tripuri Feast with Berma)", rating: "4.7", price: "₹220 - ₹380 for 2", tag: "Healthy & Unique" },
      { name: "Chakhwi (Bamboo Shoot & Pork/Jackfruit dish)", rating: "4.6", price: "₹200 - ₹340 for 2", tag: "Local Classic" },
      { name: "Peda from Matabari Temple", rating: "4.8", price: "₹120 - ₹200 for 2", tag: "Sweet Blessing" },
    ],
    activities: [
      { title: "Neermahal Palace Boat Ride across Rudrasagar", cost: 250, category: "Scenic" },
      { title: "Unakoti Rock-Cut Monument Forest Hike", cost: 150, category: "Heritage" },
      { title: "Akhaura Border Flag Retreat Ceremony", cost: 0, category: "Patriotic" },
      { title: "Ujjayanta Palace Heritage Museum Entry", cost: 100, category: "Culture" },
    ]
  },
  {
    id: "uttar-pradesh",
    name: "Uttar Pradesh",
    type: "State",
    capital: "Lucknow",
    tagline: "Heartland of Faith, Taj Mahal Wonder & Royal Awadh",
    places: ["Varanasi", "Agra", "Lucknow", "Ayodhya", "Mathura"],
    heroImage: varanasiImg,
    overview: "Witness ancient Ganga Aarti on the sacred ghats of Varanasi, marvel at the Taj Mahal's marble wonder in Agra, and savor Awadhi royal delicacies in Lucknow.",
    bestTime: "October to March",
    packingTips: ["Modest clothing for temples & ghats", "Comfortable slip-on shoes", "Light layers for winter", "Camera"],
    transport: {
      air: "Varanasi (VNS), Lucknow (LKO), Ayodhya (AYJ), and Agra (AGR) airports",
      rail: "Varanasi Junction, Lucknow Charbagh, and Agra Cantt with Vande Bharat",
      road: "Agra-Lucknow Expressway & Yamuna Expressway (world-class 6-lane corridors)",
    },
    itinerary: [
      { day: 1, title: "The Timeless Ghats & Ganga Aarti of Varanasi", morning: "Arrive in Varanasi, check into heritage riverside haveli", afternoon: "Walk through labyrinthine ancient alleys & visit Kashi Vishwanath Temple", evening: "Witness the spellbinding Grand Ganga Aarti from a boat at Dashashwamedh Ghat" },
      { day: 2, title: "Sunrise Boat Ride & Buddhist Peace in Sarnath", morning: "Peaceful sunrise rowboat ride along the misty ghats of Varanasi", afternoon: "Visit Sarnath where Gautama Buddha delivered his first sermon & Ashoka Pillar", evening: "Savor Banarasi Tamatar Chaat, Malaiyyo dessert, and Banarasi Paan" },
      { day: 3, title: "Ayodhya - The Holy City of Ram Janmabhoomi", morning: "Travel to Ayodhya along smooth new highway", afternoon: "Darshan at the grand Ram Mandir and Hanuman Garhi fortress", evening: "Serene Aarti along the newly beautified Saryu River ghats (Ram Ki Paidi)" },
      { day: 4, title: "Lucknow - City of Nawabs & Awadhi Flavors", morning: "Travel to Lucknow, explore architectural marvel Bara Imambara (Bhool Bhulaiya)", afternoon: "Visit Rumi Darwaza and British Residency ruins of 1857 war", evening: "Savor melt-in-mouth Galouti Kebabs and Awadhi Dum Biryani in Hazratganj" },
      { day: 5, title: "The Taj Mahal & Agra Fort", morning: "Drive the expressway to Agra, witness the sunrise glory of the Taj Mahal", afternoon: "Explore red sandstone Agra Fort where Mughal emperors ruled India", evening: "Shop Marble inlay handicrafts & sample Agra's famous Petha before departure" }
    ],
    stays: [
      { name: "BrijRama Palace Varanasi", rating: "4.9", reviews: "920", price: "₹7,200", tag: "Ghat-side Living", type: "Luxury", image: varanasiImg },
      { name: "ITC Mughal Resort & Spa Agra", rating: "4.7", reviews: "810", price: "₹4,100", tag: "Mughal Luxury", type: "Balanced", image: hawaMahalImg },
      { name: "Hotel Ganga Monastery Varanasi", rating: "4.4", reviews: "450", price: "₹1,250", tag: "Ghats Walking", type: "Budget Saver", image: varanasiImg },
    ],
    foods: [
      { name: "Banarasi Tamatar Chaat & Kashi Vishwanath Lassi", rating: "4.9", price: "₹140 - ₹240 for 2", tag: "Street Royalty" },
      { name: "Lucknowi Galouti Kebabs with Sheermal & Dum Biryani", rating: "4.9", price: "₹350 - ₹600 for 2", tag: "Nawabi Wonder" },
      { name: "Winter Special Banarasi Malaiyyo & Agra Petha", rating: "4.8", price: "₹120 - ₹220 for 2", tag: "Sweet Delights" },
    ],
    activities: [
      { title: "Dashashwamedh Ghat Evening Aarti Private Boat", cost: 500, category: "Spiritual" },
      { title: "Taj Mahal Guided Sunrise Tour & Entry", cost: 350, category: "Heritage" },
      { title: "Bara Imambara & Labyrinth (Bhool Bhulaiya) Walk", cost: 150, category: "History" },
      { title: "Sarnath Buddhist Stupa & Museum Tour", cost: 100, category: "Heritage" },
    ]
  },
  {
    id: "uttarakhand",
    name: "Uttarakhand",
    type: "State",
    capital: "Dehradun",
    tagline: "Devbhoomi - Yoga Capital, Sacred Glaciers & Valley of Flowers",
    places: ["Rishikesh", "Nainital", "Mussoorie", "Kedarnath", "Jim Corbett"],
    heroImage: himalayasImg,
    overview: "Cross suspension bridges in Rishikesh (Yoga capital of the world), boat on emerald Nainital Lake, track Bengal tigers in Jim Corbett, and trek sacred Himalayan heights.",
    bestTime: "March to June & September to November",
    packingTips: ["Warm clothes for mountain evenings", "Trekking boots", "Quick-dry shorts for river rafting", "Rainwear"],
    transport: {
      air: "Jolly Grant Airport Dehradun (DED) & Pantnagar Airport (PGH)",
      rail: "Haridwar, Dehradun, and Kathgodam railheads with Vande Bharat",
      road: "Delhi-Dehradun Expressway and Char Dham all-weather highway",
    },
    itinerary: [
      { day: 1, title: "Rishikesh - River Rafting & Ganga Aarti", morning: "Arrive in Rishikesh, check into riverside camp or boutique resort", afternoon: "Thrilling white water river rafting on the holy Ganges through rapids", evening: "Attend soulful musical Ganga Aarti at Parmarth Niketan / Triveni Ghat" },
      { day: 2, title: "The Beatles Ashram & Bungee Jumping", morning: "Sunrise yoga session by the emerald green Ganges riverbank", afternoon: "Visit historic Beatles Ashram (Chaurasi Kutia) covered in vibrant graffiti art", evening: "Cafe hopping in Tapovan overlooking Lakshman Jhula & live sitar" },
      { day: 3, title: "Queen of the Hills - Mussoorie", morning: "Scenic climb past Dehradun up to Mussoorie (6,580 ft)", afternoon: "Stroll colonial Mall Road and take the cable car to Gun Hill viewpoint", evening: "Feel the spray of multi-tiered Kempty Falls" },
      { day: 4, title: "Jim Corbett - India's Oldest National Park", morning: "Drive down to Corbett tiger reserve in Ramnagar", afternoon: "Afternoon jeep safari through Bijrani / Dhikala zone spotting wild elephants & tigers", evening: "Riverside bonfire and jungle dinner under clear starry skies" },
      { day: 5, title: "Nainital Lake City & Farewell", morning: "Drive up to picturesque lake town Nainital, take yacht/pedal boat on Naini Lake", afternoon: "Ride ropeway to Snow View Point and visit sacred Naina Devi Temple", evening: "Departure from Kathgodam or Dehradun for journey home" }
    ],
    stays: [
      { name: "Ananda in the Himalayas Rishikesh", rating: "5.0", reviews: "810", price: "₹9,800", tag: "World Renowned Spa", type: "Luxury", image: himalayasImg },
      { name: "The Naini Retreat Nainital", rating: "4.6", reviews: "520", price: "₹3,800", tag: "Lake Panorama", type: "Balanced", image: waterfallImg },
      { name: "Shivpuri River Rafting Beach Camp", rating: "4.4", reviews: "640", price: "₹1,100", tag: "Adventure Camp", type: "Budget Saver", image: himalayasImg },
    ],
    foods: [
      { name: "Garhwali Kafuli, Chainsoo & Mandua Ki Roti", rating: "4.8", price: "₹220 - ₹380 for 2", tag: "Nutritious Mountain" },
      { name: "Bal Mithai (Roasted Khoya Fudge with Sugar Balls)", rating: "4.9", price: "₹150 - ₹250 for 2", tag: "Almora Classic" },
      { name: "Rishikesh Wood-Fired Neapolitan Pizza & Herbal Tea", rating: "4.7", price: "₹300 - ₹500 for 2", tag: "Yoga Cafe" },
    ],
    activities: [
      { title: "Rishikesh 16-km Ganga White Water Rafting", cost: 850, category: "Adventure" },
      { title: "Jim Corbett Tiger Reserve Open Jeep Safari", cost: 1400, category: "Wildlife" },
      { title: "Nainital Ropeway to Snow View Point", cost: 200, category: "Scenic" },
      { title: "The Beatles Ashram Forest Art Walk", cost: 150, category: "Culture" },
    ]
  },
  {
    id: "west-bengal",
    name: "West Bengal",
    type: "State",
    capital: "Kolkata",
    tagline: "City of Joy, Darjeeling Toy Train & Sundarban Mangroves",
    places: ["Kolkata", "Darjeeling", "Sundarbans", "Kalimpong", "Digha"],
    heroImage: cultureImg,
    overview: "Ride heritage wooden trams in Kolkata, drink muscatel tea while watching Kanchenjunga in Darjeeling, and cruise through Royal Bengal tiger mangrove swamps in the Sundarbans.",
    bestTime: "October to March",
    packingTips: ["Cotton wear for Kolkata, heavy woolens for Darjeeling", "Walking shoes", "Camera"],
    transport: {
      air: "Netaji Subhash Chandra Bose Kolkata (CCU) & Bagdogra (IXB) for Darjeeling",
      rail: "Howrah & Sealdah (Kolkata) and New Jalpaiguri (NJP) rail junctions",
      road: "National highways connecting Kolkata to North Bengal and coastal corridors",
    },
    itinerary: [
      { day: 1, title: "Kolkata - Heritage, Trams & Howrah Bridge", morning: "Arrive in Kolkata, photograph colossal cantilever Howrah Bridge", afternoon: "Tour gleaming white Victoria Memorial Hall & St. Paul's Cathedral", evening: "Ride Asia's oldest electric tram and enjoy sunset walk at Princep Ghat" },
      { day: 2, title: "Cultural College Street & Culinary Delights", morning: "Browse million books at College Street Boi Para & historic Indian Coffee House", afternoon: "Visit Dakshineswar Kali Temple & Belur Math across the Hooghly river", evening: "Relish Kolkata Biryani with soft potato, Kathi Rolls, and hot Rosogollas" },
      { day: 3, title: "Darjeeling - Queen of the Hills", morning: "Fly to Bagdogra / train to NJP, ascend misty tea mountains to Darjeeling", afternoon: "Stroll the iconic Mall Road (Chowrasta), watch tea pickers in Glenburn", evening: "Warm up with Glenary's bakery hot chocolate and apple pie" },
      { day: 4, title: "Tiger Hill Sunrise & Himalayan Toy Train", morning: "Early 4:00 AM drive to Tiger Hill to watch sunrise turn Kanchenjunga golden pink", afternoon: "Ride the UNESCO Darjeeling Himalayan Railway steam Toy Train to Ghoom", evening: "Visit Himalayan Mountaineering Institute and Snow Leopard Zoo" },
      { day: 5, title: "Sundarbans Mangrove Tiger Safari & Return", morning: "Boat safari into world's largest mangrove forest delta (Sundarbans)", afternoon: "Spot estuarine crocodiles, spotted deer, and elusive Royal Bengal Tigers", evening: "Return to Kolkata for your departure flight or train" }
    ],
    stays: [
      { name: "The Oberoi Grand Kolkata", rating: "4.9", reviews: "1100", price: "₹6,800", tag: "Colonial Grandeur", type: "Luxury", image: cultureImg },
      { name: "Windamere Hotel Darjeeling", rating: "4.7", reviews: "520", price: "₹4,200", tag: "Historic Hill Charm", type: "Balanced", image: himalayasImg },
      { name: "Sundarbans Jungle Eco-Resort", rating: "4.3", reviews: "310", price: "₹1,500", tag: "Wildlife Safari Base", type: "Budget Saver", image: waterfallImg },
    ],
    foods: [
      { name: "Kolkata Dum Biryani with Egg & Potato + Kosha Mangsho", rating: "5.0", price: "₹350 - ₹600 for 2", tag: "Legendary" },
      { name: "Spongy Hot Rosogolla, Mishti Doi & Sandesh", rating: "4.9", price: "₹120 - ₹220 for 2", tag: "Sweet Heaven" },
      { name: "Kolkata Nizam Kathi Rolls & Phuchka with Tangy Water", rating: "4.9", price: "₹100 - ₹180 for 2", tag: "Original Street Food" },
    ],
    activities: [
      { title: "UNESCO Darjeeling Himalayan Toy Train Steam Ride", cost: 800, category: "Scenic" },
      { title: "Tiger Hill Sunrise Kanchenjunga Tour", cost: 350, category: "Nature" },
      { title: "Victoria Memorial & Museum Heritage Pass", cost: 100, category: "Heritage" },
      { title: "Sundarbans Mangrove Boat Safari & Guide", cost: 1200, category: "Wildlife" },
    ]
  },

  // ================= 8 UNION TERRITORIES =================
  {
    id: "andaman-and-nicobar-islands",
    name: "Andaman and Nicobar Islands",
    type: "Union Territory",
    capital: "Port Blair",
    tagline: "Turquoise Lagoons, Radhanagar Beach & Coral Reefs",
    places: ["Havelock Island (Swaraj Dweep)", "Neil Island", "Port Blair", "Radhanagar Beach", "Baratang"],
    heroImage: keralaImg,
    overview: "Walk on Radhanagar Beach (voted Asia's best beach), snorkel with sea turtles in crystal coral waters, and pay tribute at the historic Cellular Jail.",
    bestTime: "October to May",
    packingTips: ["Swimwear & beach towels", "Reef-safe sunscreen", "Snorkel mask", "Insect repellent"],
    transport: {
      air: "Veer Savarkar International Airport Port Blair (IXZ) with direct metro flights",
      rail: "None (island territory); connected by passenger ships from Chennai/Kolkata",
      road: "Inter-island high-speed luxury catamarans (Makruzz, Nautika, Green Ocean)",
    },
    itinerary: [
      { day: 1, title: "Port Blair & Cellular Jail Freedom Memorial", morning: "Arrive in Port Blair, check into coastal resort overlooking Bay of Bengal", afternoon: "Visit historic Cellular Jail (Kala Pani) and freedom struggle museum", evening: "Poignant Light and Sound Show in the courtyard of Cellular Jail" },
      { day: 2, title: "Catamaran Cruise to Havelock & Radhanagar Beach", morning: "High-speed Makruzz catamaran cruise to Havelock Island (Swaraj Dweep)", afternoon: "Relax on powdery white sands of Radhanagar Beach (Asia's finest beach)", evening: "Unforgettable sunset over the azure Andaman Sea and seafood dinner" },
      { day: 3, title: "Scuba Diving & Snorkeling at Elephant Beach", morning: "Speedboat to Elephant Beach for scuba diving and sea-walking among corals", afternoon: "Kayak through bioluminescent night waters or mangrove creeks", evening: "Beachfront candlelit barbecue dinner under coconut groves" },
      { day: 4, title: "Neil Island (Shaheed Dweep) - Natural Bridge", morning: "Ferry to peaceful Neil Island, visit natural limestone rock bridge", afternoon: "Swim at Bharatpur Beach and watch sunset at Laxmanpur Beach", evening: "Bicycle around the sleepy island lanes and fresh coconut water" },
      { day: 5, title: "Ross Island Heritage & Return", morning: "Return to Port Blair, ferry to Ross Island (Netaji Subhas Chandra Bose Island)", afternoon: "Explore colonial ruins overrun by giant banyan roots & spotted deer", evening: "Departure from Port Blair airport with island memories" }
    ],
    stays: [
      { name: "Taj Exotica Resort & Spa Havelock", rating: "4.9", reviews: "640", price: "₹9,200", tag: "Beachfront Villa", type: "Luxury", image: keralaImg },
      { name: "Symphony Palms Beach Resort Havelock", rating: "4.6", reviews: "480", price: "₹3,800", tag: "Private Beach", type: "Balanced", image: keralaImg },
      { name: "Port Blair Sea Shell Inn", rating: "4.2", reviews: "290", price: "₹1,400", tag: "Port View", type: "Budget Saver", image: keralaImg },
    ],
    foods: [
      { name: "Fresh Andaman Grilled Lobster & Crab with Butter Garlic", rating: "4.9", price: "₹600 - ₹1,200 for 2", tag: "Island Catch" },
      { name: "Fish Curry with Fragrant Coconut Milk & Jasmine Rice", rating: "4.8", price: "₹350 - ₹550 for 2", tag: "Coastal Treat" },
      { name: "Tropical Fruit Platters & Fresh Coconut Shakes", rating: "4.7", price: "₹150 - ₹250 for 2", tag: "Refreshing" },
    ],
    activities: [
      { title: "Havelock Discover Scuba Diving Experience", cost: 2800, category: "Adventure" },
      { title: "Makruzz Luxury Catamaran Inter-Island Pass", cost: 1400, category: "Scenic" },
      { title: "Cellular Jail Entry & Sound-Light Evening Pass", cost: 150, category: "History" },
      { title: "Elephant Beach Speedboat & Snorkel Tour", cost: 750, category: "Adventure" },
    ]
  },
  {
    id: "chandigarh",
    name: "Chandigarh",
    type: "Union Territory",
    capital: "Chandigarh",
    tagline: "The City Beautiful - Le Corbusier's Masterpiece",
    places: ["Rock Garden", "Sukhna Lake", "Rose Garden", "Capitol Complex", "Sector 17"],
    heroImage: fortImg,
    overview: "India's first planned city designed by legendary architect Le Corbusier, famous for Nek Chand's recycled Rock Garden, peaceful Sukhna Lake, and green avenues.",
    bestTime: "October to March",
    packingTips: ["Comfortable sneakers for walking", "Sunglasses", "Light jacket in winter"],
    transport: {
      air: "Shaheed Bhagat Singh International Airport Chandigarh (IXC)",
      rail: "Chandigarh Junction (CDG) connected by Shatabdi and Vande Bharat",
      road: "Himalayan Expressway and Grand Trunk network",
    },
    itinerary: [
      { day: 1, title: "Nek Chand's Rock Garden & Sukhna Lake", morning: "Arrive in Chandigarh, visit world-famous 40-acre recycled Rock Garden", afternoon: "Walk through maze-like stone courtyards made of ceramic and glass waste", evening: "Sunset pedal boating on Sukhna Lake followed by promenade walk" },
      { day: 2, title: "Le Corbusier Architecture & Rose Garden", morning: "Guided tour of UNESCO-listed Capitol Complex (High Court & Secretariat)", afternoon: "Visit Asia's largest Zakir Hussain Rose Garden with 50,000 rose bushes", evening: "Shopping and dining at open-air plaza of Sector 17" },
      { day: 3, title: "Art, Museums & Garden of Fragrance", morning: "Visit Government Museum and Art Gallery with Gandharan sculptures", afternoon: "Stroll the serene Garden of Fragrance and Japanese Garden", evening: "Enjoy authentic Punjabi Butter Chicken and Dal Makhani at Pal Dhaba" },
      { day: 4, title: "Timber Trail Foothills Excursion", morning: "Short scenic drive to Timber Trail Parwanoo cable car", afternoon: "Ride cable car over steep Shivalik gorges for mountain lunch", evening: "Return to Chandigarh, explore microbreweries in Sector 26" },
      { day: 5, title: "Green City Farewell", morning: "Cycle through the dedicated tree-shaded bicycle boulevards", afternoon: "Shop Phulkari embroidery and Punjabi crafts at Sector 22", evening: "Departure from Chandigarh airport or railway station" }
    ],
    stays: [
      { name: "JW Marriott Hotel Chandigarh", rating: "4.8", reviews: "750", price: "₹5,800", tag: "5-Star Luxury", type: "Luxury", image: fortImg },
      { name: "Hotel Mountview Chandigarh", rating: "4.5", reviews: "420", price: "₹2,900", tag: "Green Belt View", type: "Balanced", image: fortImg },
      { name: "Hotel City Plaza 17", rating: "4.2", reviews: "260", price: "₹1,200", tag: "Sector 17 Center", type: "Budget Saver", image: fortImg },
    ],
    foods: [
      { name: "Amritsari Kulcha, Chana & Sweet Lassi in Sector 17", rating: "4.8", price: "₹180 - ₹300 for 2", tag: "Local Favorite" },
      { name: "Sector 26 Dal Makhani & Butter Naan", rating: "4.9", price: "₹300 - ₹500 for 2", tag: "Punjabi Classic" },
      { name: "Hot Jalebi with Creamy Rabri", rating: "4.7", price: "₹120 - ₹200 for 2", tag: "Sweet Bite" },
    ],
    activities: [
      { title: "Nek Chand Rock Garden Entry Pass", cost: 30, category: "Art" },
      { title: "Sukhna Lake Sunset Boating Experience", cost: 200, category: "Scenic" },
      { title: "Le Corbusier Capitol Complex Architecture Tour", cost: 150, category: "Architecture" },
      { title: "Timber Trail Cable Car Ride (Parwanoo)", cost: 800, category: "Adventure" },
    ]
  },
  {
    id: "dadra-and-nagar-haveli-and-daman-and-diu",
    name: "Dadra and Nagar Haveli and Daman and Diu",
    type: "Union Territory",
    capital: "Daman",
    tagline: "Portuguese Sea Forts, Palm-Fringed Beaches & Quiet Valleys",
    places: ["Diu Fort", "Daman Nani & Moti", "Silvassa", "Nagoa Beach", "Ghoghla Beach"],
    heroImage: keralaImg,
    overview: "Stand on sea-facing stone ramparts of 16th-century Diu Fort, unwind on horse-shoe shaped Nagoa Beach, and explore tribal nature parks in Silvassa.",
    bestTime: "October to March",
    packingTips: ["Beachwear & sunglasses", "Comfortable walking shoes for forts", "Sun protection"],
    transport: {
      air: "Diu Airport (DIU) & Surat Airport (STV) nearby Daman",
      rail: "Vapi railway station (12 km to Daman) & Veraval (near Diu)",
      road: "NH-48 corridor from Mumbai/Gujarat to Daman & Silvassa",
    },
    itinerary: [
      { day: 1, title: "Daman Portuguese Forts & Devka Beach", morning: "Arrive in Daman, explore historic Moti Daman Fort and Lighthouse", afternoon: "Visit Church of Bom Jesus with gilded Portuguese altars", evening: "Sunset walk on Devka Beach promenade with seaside cafes" },
      { day: 2, title: "Jampore Beach & Watersports", morning: "Spend morning at black-sand Jampore Beach lined with Casuarina trees", afternoon: "Enjoy parasailing, banana boat rides, and quad biking", evening: "Savor fresh pomfret fry and seafood by the Arabian Sea" },
      { day: 3, title: "Silvassa - Tribal Nature & Wildlife", morning: "Drive to Silvassa (Dadra & Nagar Haveli), visit Tribal Cultural Museum", afternoon: "Boat safari in Vasona Lion Safari & Madhuban Dam reservoir", evening: "Relax at Dudhani Lake watersports complex and forest resort" },
      { day: 4, title: "The Grandeur of Diu Fort & St. Paul's Church", morning: "Travel to island territory of Diu, explore majestic sea-girt Diu Fort", afternoon: "Visit baroque St. Paul's Church and Naida Caves natural rock formations", evening: "Sunset at sunset point overlooking Arabian Sea cliffs" },
      { day: 5, title: "Nagoa Beach & Departure", morning: "Swim in the calm waters of horse-shoe shaped Nagoa Beach", afternoon: "Stroll Ghoghla Beach (Blue Flag certified) and water sports", evening: "Departure from Diu airport or Vapi / Veraval railheads" }
    ],
    stays: [
      { name: "The Deltin Hotel Daman", rating: "4.8", reviews: "650", price: "₹5,500", tag: "5-Star Luxury", type: "Luxury", image: keralaImg },
      { name: "Radhika Beach Resort Diu", rating: "4.5", reviews: "420", price: "₹3,100", tag: "Beachfront", type: "Balanced", image: keralaImg },
      { name: "Silvassa Green Forest Resort", rating: "4.2", reviews: "210", price: "₹1,200", tag: "Nature Stay", type: "Budget Saver", image: waterfallImg },
    ],
    foods: [
      { name: "Fresh Butter Garlic Prawns & Kingfish Fry", rating: "4.8", price: "₹450 - ₹750 for 2", tag: "Seafood Delight" },
      { name: "Portuguese-influenced Cozido & Crab Curry", rating: "4.7", price: "₹350 - ₹550 for 2", tag: "Local Specialty" },
      { name: "Ubadiyu (Earthen-pot cooked winter vegetable mix)", rating: "4.6", price: "₹200 - ₹320 for 2", tag: "Tribal Tradition" },
    ],
    activities: [
      { title: "Diu Sea Fort Ramparts & Cannon Exploration", cost: 50, category: "History" },
      { title: "Naida Caves Geological Photography Walk", cost: 0, category: "Nature" },
      { title: "Nagoa Beach Water Sports Package", cost: 600, category: "Adventure" },
      { title: "Silvassa Lion Safari Park Tour", cost: 150, category: "Wildlife" },
    ]
  },
  {
    id: "delhi",
    name: "Delhi",
    type: "Union Territory",
    capital: "New Delhi",
    tagline: "Heart of the Nation - Mughal Empires, Monuments & Food Havens",
    places: ["India Gate", "Red Fort", "Qutub Minar", "Humayun's Tomb", "Chandni Chowk"],
    heroImage: hawaMahalImg,
    overview: "Walk through eight centuries of empires: the soaring Qutub Minar, red sandstone walls of Red Fort, grand avenues of Lutyens' Delhi, and the aromatic food alleys of Old Delhi.",
    bestTime: "October to March",
    packingTips: ["Comfortable walking shoes", "Light layers for winter", "Scarf for religious sites", "Metro smart card"],
    transport: {
      air: "Indira Gandhi International Airport (DEL) - India's primary gateway",
      rail: "New Delhi, Old Delhi, and Hazrat Nizamuddin railway stations",
      road: "Delhi Metro (world-class rapid transit covering entire NCR) and expressways",
    },
    itinerary: [
      { day: 1, title: "Old Delhi - Red Fort & Chandni Chowk Food Walk", morning: "Arrive in Delhi, explore 17th-century Mughal stronghold Red Fort", afternoon: "Cycle rickshaw ride through bustling Chandni Chowk & Jama Masjid", evening: "Street food feast: Paranthe Wali Gali, Jalebi, and Daulat Ki Chaat" },
      { day: 2, title: "UNESCO Marvels - Qutub Minar & Humayun's Tomb", morning: "Marvel at 73m brick minaret of Qutub Minar and Iron Pillar of Delhi", afternoon: "Tour the garden tomb masterpiece of Mughal Emperor Humayun", evening: "Walk along Kartavya Path to India Gate illuminated at dusk" },
      { day: 3, title: "Spiritual Harmony - Lotus Temple & Akshardham", morning: "Visit lotus-shaped Bahá'í House of Worship in Kalkaji", afternoon: "Explore massive Swaminarayan Akshardham temple complex & boat ride", evening: "Spectacular Sahaj Anand water & laser sound show at Akshardham" },
      { day: 4, title: "Lutyens' Delhi & Artsy Hauz Khas Village", morning: "Drive past Rashtrapati Bhavan, Parliament House, and National Museum", afternoon: "Explore 14th-century lake ruins and bohemian cafes of Hauz Khas Village", evening: "Shopping and open-air handicraft stalls at Dilli Haat INA" },
      { day: 5, title: "Crafts, Cafes & Departure", morning: "Visit peaceful Lodhi Gardens for morning walk among ancient tombs", afternoon: "Explore Lodhi Art District street murals and Khan Market cafes", evening: "Departure from IGI Airport or New Delhi Railway Station" }
    ],
    stays: [
      { name: "The Imperial New Delhi", rating: "4.9", reviews: "1200", price: "₹8,200", tag: "Art Deco Luxury", type: "Luxury", image: hawaMahalImg },
      { name: "The Claridges New Delhi", rating: "4.7", reviews: "780", price: "₹4,600", tag: "Lutyens Delhi", type: "Balanced", image: hawaMahalImg },
      { name: "Bloomrooms @ Janpath", rating: "4.4", reviews: "520", price: "₹1,600", tag: "Central & Clean", type: "Budget Saver", image: hawaMahalImg },
    ],
    foods: [
      { name: "Chandni Chowk Stuffed Paranthas & Chole Bhature", rating: "4.9", price: "₹180 - ₹300 for 2", tag: "Delhi Iconic" },
      { name: "Butter Chicken & Dal Makhani from Pandara Road", rating: "4.9", price: "₹400 - ₹700 for 2", tag: "Culinary Legend" },
      { name: "Old Delhi Shahi Tukda & Hot Rabri Jalebi", rating: "4.8", price: "₹120 - ₹220 for 2", tag: "Mughlai Sweets" },
    ],
    activities: [
      { title: "Qutub Minar UNESCO Complex Guided Tour", cost: 150, category: "Heritage" },
      { title: "Chandni Chowk Rickshaw & Street Food Walk", cost: 400, category: "Food" },
      { title: "Akshardham Cultural Boat Ride & Laser Show", cost: 250, category: "Spiritual" },
      { title: "Humayun's Tomb Garden Architecture Pass", cost: 100, category: "History" },
    ]
  },
  {
    id: "jammu-and-kashmir",
    name: "Jammu and Kashmir",
    type: "Union Territory",
    capital: "Srinagar (Summer) / Jammu (Winter)",
    tagline: "Paradise on Earth - Dal Lake, Gondolas & Mughal Gardens",
    places: ["Srinagar", "Gulmarg", "Pahalgam", "Sonamarg", "Vaishno Devi"],
    heroImage: himalayasImg,
    overview: "Float on ornate cedarwood houseboats on Dal Lake, ride the world's 2nd highest cable car in Gulmarg, and walk through Betaab Valley in Pahalgam.",
    bestTime: "April to October (Pleasant) & Dec to Feb (Snow/Skiing)",
    packingTips: ["Heavy woolens, gloves & thermal innerwear", "Pashmina shawls", "Waterproof trekking shoes", "Moisturizer"],
    transport: {
      air: "Sheikh ul-Alam International Airport Srinagar (SXR) & Jammu Airport (IXJ)",
      rail: "Udhampur-Srinagar-Baramulla Rail Link (USBRL) with Chenab Rail Bridge",
      road: "NH-44 through world-class Syama Prasad Mookerjee & Banihal tunnels",
    },
    itinerary: [
      { day: 1, title: "Dal Lake Shikara & Heritage Houseboats", morning: "Arrive in Srinagar, check into intricately carved cedarwood houseboat", afternoon: "Peaceful sunset Shikara ride on Dal Lake past floating lotus gardens", evening: "Savor a traditional 36-course Wazwan feast or warm saffron Kehwa" },
      { day: 2, title: "Mughal Terraced Gardens & Old City", morning: "Explore UNESCO-nominated Mughal Gardens: Nishat Bagh and Shalimar Bagh", afternoon: "Visit historic Jama Masjid and stroll through Old Srinagar brassware bazaars", evening: "Watch local artisans weave pure Pashmina shawls and walnut woodcrafts" },
      { day: 3, title: "Gulmarg - Meadow of Flowers & Gondola Ride", morning: "Drive through pine groves to Gulmarg (world's premier skiing destination)", afternoon: "Ride Gulmarg Gondola Phase 2 to Apharwat Peak (13,780 ft) in the clouds", evening: "Snow sledge ride or golf on the highest 18-hole golf course" },
      { day: 4, title: "Pahalgam - Valley of Shepherds", morning: "Scenic drive along saffron fields of Pampore to breathtaking Pahalgam", afternoon: "Pony ride into picturesque Betaab Valley and Chandanwari riverbeds", evening: "Relax by the crystal turquoise rushing waters of Lidder River" },
      { day: 5, title: "Floating Vegetable Market & Farewell", morning: "Early 5:30 AM Shikara ride to the iconic floating vegetable market on Dal Lake", afternoon: "Shop Kashmiri saffron, dry fruits, and hand-knotted silk carpets", evening: "Departure from Srinagar airport with paradise etched in your mind" }
    ],
    stays: [
      { name: "The Lalit Grand Palace Srinagar", rating: "4.9", reviews: "890", price: "₹8,500", tag: "Royal Heritage", type: "Luxury", image: himalayasImg },
      { name: "Khyber Himalayan Resort & Spa Gulmarg", rating: "4.8", reviews: "720", price: "₹6,800", tag: "Snow Luxury", type: "Balanced", image: himalayasImg },
      { name: "Dal Lake Heritage Luxury Houseboat", rating: "4.6", reviews: "540", price: "₹2,100", tag: "On the Water", type: "Budget Saver", image: himalayasImg },
    ],
    foods: [
      { name: "Kashmiri Wazwan (Rogan Josh, Gushtaba & Dum Aloo)", rating: "4.9", price: "₹450 - ₹800 for 2", tag: "Royal Feast" },
      { name: "Saffron Kehwa with Crushed Almonds & Girda Roti", rating: "4.9", price: "₹120 - ₹200 for 2", tag: "Warm Hospitality" },
      { name: "Modur Pulao & Nadru Yakhni (Lotus Stem in Yogurt)", rating: "4.8", price: "₹260 - ₹420 for 2", tag: "Authentic Veg" },
    ],
    activities: [
      { title: "Gulmarg Gondola Cable Car (Phase 1 & 2)", cost: 1850, category: "Adventure" },
      { title: "Dal Lake Shikara 2-Hour Private Ride", cost: 700, category: "Scenic" },
      { title: "Pahalgam Betaab Valley Sightseeing Pass", cost: 150, category: "Nature" },
      { title: "Mughal Gardens Entry (Nishat & Shalimar)", cost: 100, category: "Heritage" },
    ]
  },
  {
    id: "ladakh",
    name: "Ladakh",
    type: "Union Territory",
    capital: "Leh",
    tagline: "The Moonland - High Altitude Desert, Monasteries & Azure Lakes",
    places: ["Leh", "Pangong Tso", "Nubra Valley", "Khardung La", "Zanskar"],
    heroImage: himalayasImg,
    overview: "Traverse Khardung La (one of the world's highest motorable passes), ride double-humped Bactrian camels across Nubra dunes, and gaze upon Pangong Tso's color-changing waters.",
    bestTime: "May to September",
    packingTips: ["Diamox/altitude sickness medicine", "Heavy windproof jacket & thermals", "UV sunglasses & high-SPF sunscreen", "Lip balm"],
    transport: {
      air: "Kushok Bakula Rimpochee Airport Leh (IXL) - spectacular mountain runway",
      rail: "Nearest major railheads at Jammu Tawi and Chandigarh",
      road: "Epic mountain highways: Manali-Leh Highway & Srinagar-Leh Highway",
    },
    itinerary: [
      { day: 1, title: "Acclimatization in Leh & Shanti Stupa", morning: "Arrive in high-altitude Leh (11,500 ft), rest completely for acclimatization", afternoon: "Gentle evening stroll to whitewashed Shanti Stupa for sunset views", evening: "Explore Leh Main Bazaar and taste hot Butter Tea and Tibetan Momos" },
      { day: 2, title: "Monasteries & Hall of Fame", morning: "Visit 12-story hilltop Thiksey Monastery resembling Potala Palace", afternoon: "Tour Shey Palace, Magnetic Hill (gravity-defying), and Sangam (confluence)", evening: "Pay tribute at Army Hall of Fame museum" },
      { day: 3, title: "Across Khardung La Pass to Nubra Valley", morning: "Cross breathtaking Khardung La Pass (17,582 ft) into Nubra Valley", afternoon: "Ride rare double-humped Bactrian Camels among Hunder white sand dunes", evening: "Visit colossal 106-ft Maitreya Buddha statue at Diskit Monastery" },
      { day: 4, title: "Pangong Tso - The High Altitude Salt Lake", morning: "Drive through scenic Shyok river route towards Pangong Tso (14,270 ft)", afternoon: "Be awed as Pangong Lake shifts colors from turquoise to sapphire", evening: "Stargazing at night under the Milky Way in lakeside luxury dome tents" },
      { day: 5, title: "Chang La Pass & Return to Leh", morning: "Catch magical sunrise over Pangong Lake, drive back via Chang La (17,590 ft)", afternoon: "Visit Hemis Monastery - largest and wealthiest monastery in Ladakh", evening: "Celebratory dinner in Leh with Apricot dessert before flying home" }
    ],
    stays: [
      { name: "The Grand Dragon Ladakh Leh", rating: "4.9", reviews: "780", price: "₹7,200", tag: "High Luxury", type: "Luxury", image: himalayasImg },
      { name: "Nubra Organic Retreat Hunder", rating: "4.6", reviews: "490", price: "₹3,400", tag: "Dune Oasis", type: "Balanced", image: himalayasImg },
      { name: "Pangong Lake Wooden Cottages", rating: "4.4", reviews: "380", price: "₹1,600", tag: "Lakeside Camp", type: "Budget Saver", image: himalayasImg },
    ],
    foods: [
      { name: "Authentic Ladakhi Skyu & Chhu-Tagi Pasta Soup", rating: "4.8", price: "₹220 - ₹360 for 2", tag: "Hearty Warmth" },
      { name: "Tibetan Tingmo with Spicy Ema Datshi Dip", rating: "4.7", price: "₹200 - ₹340 for 2", tag: "Comfort Classic" },
      { name: "Fresh Ladakhi Apricot Jam & Gur Gur Chai (Butter Tea)", rating: "4.9", price: "₹120 - ₹190 for 2", tag: "Local Superfood" },
    ],
    activities: [
      { title: "Khardung La High Altitude Mountain Pass Crossing", cost: 250, category: "Adventure" },
      { title: "Hunder White Dunes Double-Humped Camel Safari", cost: 400, category: "Adventure" },
      { title: "Thiksey Monastery Morning Prayer Experience", cost: 100, category: "Spiritual" },
      { title: "Pangong Tso Inner Line Permit & Wildlife Fee", cost: 450, category: "Permit" },
    ]
  },
  {
    id: "lakshadweep",
    name: "Lakshadweep",
    type: "Union Territory",
    capital: "Kavaratti",
    tagline: "Tropical Atolls, Coral Reefs & Untouched Marine Sanctuaries",
    places: ["Agatti Island", "Bangaram Island", "Kavaratti", "Minicoy", "Kadmat"],
    heroImage: keralaImg,
    overview: "Step into an untouched paradise of coral atolls, turquoise lagoons with 30-meter visibility, vibrant coral gardens, and pristine white-sand sandbars.",
    bestTime: "October to mid-May",
    packingTips: ["Reef-safe sunscreen", "Snorkeling equipment & rashguard", "Entry Permit documents", "Light cottons"],
    transport: {
      air: "Agatti Island Airport (AGX) with direct ATR flights from Kochi (COK)",
      rail: "None (island atolls); connected by all-weather passenger ships from Kochi",
      road: "Speedboat and helicopter inter-island transfers from Agatti to Bangaram/Kadmat",
    },
    itinerary: [
      { day: 1, title: "Agatti Island Arrival & Turquoise Lagoon", morning: "Spectacular landing on Agatti Island's narrow runway flanked by blue sea", afternoon: "Check into beachfront coconut-thatched villa, swim in calm lagoon", evening: "Sunset walk along the white sand spit with coconut water" },
      { day: 2, title: "Speedboat to Bangaram Island Paradise", morning: "Thrilling speedboat transfer to uninhabited tear-drop shaped Bangaram Island", afternoon: "Snorkel in crystal lagoon spotting sea turtles, rays, and clownfish", evening: "Beachfront candlelight seafood dinner under starlit tropical sky" },
      { day: 3, title: "Thinnakara Island & Sandbank Excursion", morning: "Boat trip to nearby uninhabited sister island Thinnakara", afternoon: "Walk on pure white sandbanks emerging in the middle of turquoise ocean", evening: "Kayaking along the gentle lagoon perimeter and coral reef viewing" },
      { day: 4, title: "Scuba Diving & Coral Reef Safari", morning: "Guided scuba diving session exploring dramatic coral drop-offs and reefs", afternoon: "Glass-bottom boat ride for underwater photography of colorful marine life", evening: "Learn local Minicoy-style tuna fish cooking techniques" },
      { day: 5, title: "Island Crafts & Return", morning: "Browse coir crafts and dried spiced tuna (Masmin) souvenirs", afternoon: "Final dip in Agatti's pristine warm waters", evening: "Departure flight from Agatti airport to Kochi" }
    ],
    stays: [
      { name: "Bangaram Island Resort", rating: "4.8", reviews: "410", price: "₹7,800", tag: "Private Island", type: "Luxury", image: keralaImg },
      { name: "Agatti Island Beach Resort", rating: "4.5", reviews: "320", price: "₹4,200", tag: "Lagoon Front", type: "Balanced", image: keralaImg },
      { name: "Kadmat Island Eco-Cottages", rating: "4.3", reviews: "180", price: "₹1,800", tag: "Eco Stay", type: "Budget Saver", image: keralaImg },
    ],
    foods: [
      { name: "Authentic Lakshadweep Tuna Curry & Rice Pathiri", rating: "4.9", price: "₹350 - ₹550 for 2", tag: "Ocean Catch" },
      { name: "Mus Kavaab (Spiced Marinated Skewered Tuna)", rating: "4.8", price: "₹280 - ₹440 for 2", tag: "Island Signature" },
      { name: "Coconut Jaggery Pudding & Fresh Tender Coconut", rating: "4.7", price: "₹120 - ₹200 for 2", tag: "Tropical Sweet" },
    ],
    activities: [
      { title: "Bangaram Lagoon Scuba Diving Experience", cost: 3000, category: "Adventure" },
      { title: "Glass-Bottom Boat Coral Reef Safari", cost: 600, category: "Scenic" },
      { title: "Thinnakara Sandbank Boat Excursion", cost: 900, category: "Scenic" },
      { title: "Lakshadweep Mandatory Island Entry Permit", cost: 350, category: "Permit" },
    ]
  },
  {
    id: "puducherry",
    name: "Puducherry",
    type: "Union Territory",
    capital: "Puducherry",
    tagline: "French Riviera of the East - Bohemian Boulevards & Auroville",
    places: ["White Town", "Auroville", "Promenade Beach", "Paradise Beach", "Aurobindo Ashram"],
    heroImage: keralaImg,
    overview: "Bicycle down bougainvillea-draped yellow French colonial streets, meditate at the golden Matrimandir sphere in Auroville, and relax by the waves on Paradise Beach.",
    bestTime: "October to March",
    packingTips: ["Flowy linen clothes", "Bicycle-friendly shoes", "Sun hat and sunglasses", "Beachwear"],
    transport: {
      air: "Puducherry Airport (PNY) & Chennai International (MAA) - 2.5 hrs scenic drive",
      rail: "Puducherry Railway Station (PDY) connected to Chennai, Bangalore, and Delhi",
      road: "Stunning East Coast Road (ECR) hugging the Bay of Bengal coastline",
    },
    itinerary: [
      { day: 1, title: "French Quarter (White Town) & Seaside Promenade", morning: "Arrive in Puducherry, check into restored 18th-century French villa", afternoon: "Bicycle heritage tour of White Town's cobblestone streets and pastel walls", evening: "Stroll along vehicle-free Goubert Avenue (Promenade Beach) at sunset" },
      { day: 2, title: "Auroville & The Golden Matrimandir", morning: "Drive to experimental universal township Auroville", afternoon: "Walk to the viewing point of the golden geodesic dome of Matrimandir", evening: "Explore organic sourdough bakeries, handmade soaps, and spirulina cafes" },
      { day: 3, title: "Spiritual Sri Aurobindo Ashram & Heritage", morning: "Visit peaceful courtyard and samadhi at Sri Aurobindo Ashram", afternoon: "Explore Church of the Sacred Heart of Jesus with gothic stained glass", evening: "French bistro dinner with croissants, quiches, and wood-fired pizza" },
      { day: 4, title: "Paradise Beach Sandbar by Boat", morning: "Ferry ride through Chunnambar backwaters to isolated Paradise Beach", afternoon: "Swim in the blue waters, play beach volleyball, and enjoy tender coconuts", evening: "Explore boutique handicraft stores in Mission Street and Tamil Quarter" },
      { day: 5, title: "Serenity Beach Surfing & Farewell", morning: "Morning surf lesson or beach walk at breezy Serenity Beach", afternoon: "Sip filter coffee and French crepes at a seaside cafe", evening: "Depart along scenic East Coast Road towards Chennai" }
    ],
    stays: [
      { name: "Palais de Mahé - CGH Earth Pondicherry", rating: "4.9", reviews: "680", price: "₹6,400", tag: "French Luxury", type: "Luxury", image: keralaImg },
      { name: "Le Dupleix French Heritage Hotel", rating: "4.6", reviews: "490", price: "₹3,400", tag: "Historic Mansion", type: "Balanced", image: keralaImg },
      { name: "Auroville Eco Forest Retreat", rating: "4.4", reviews: "320", price: "₹1,200", tag: "Serene Nature", type: "Budget Saver", image: waterfallImg },
    ],
    foods: [
      { name: "Authentic French Croissants, Ratatouille & Quiche", rating: "4.9", price: "₹350 - ₹550 for 2", tag: "French Delicacy" },
      { name: "Creole Fish Curry with Coconut Milk & Spices", rating: "4.8", price: "₹320 - ₹500 for 2", tag: "Franco-Tamil Fusion" },
      { name: "Wood-Fired Neapolitan Pizza & Belgian Chocolate Mousse", rating: "4.8", price: "₹400 - ₹650 for 2", tag: "Cafe Culture" },
    ],
    activities: [
      { title: "Auroville Matrimandir Viewing Point Walk", cost: 0, category: "Spiritual" },
      { title: "Chunnambar Boat Ferry to Paradise Beach", cost: 350, category: "Scenic" },
      { title: "White Town Vintage Bicycle Guided Tour", cost: 300, category: "Culture" },
      { title: "Serenity Beach Beginner Surfing Lesson", cost: 950, category: "Adventure" },
    ]
  }
];

// Helper functions
export const getRegionByName = (nameOrQuery) => {
  if (!nameOrQuery) return indiaRegions[8]; // default to Himachal Pradesh
  const q = String(nameOrQuery).toLowerCase().trim();
  
  // exact name match
  let match = indiaRegions.find(r => r.name.toLowerCase() === q);
  if (match) return match;

  // partial name match
  match = indiaRegions.find(r => r.name.toLowerCase().includes(q) || q.includes(r.name.toLowerCase()));
  if (match) return match;

  // places match (e.g. "Manali" -> Himachal Pradesh)
  match = indiaRegions.find(r => r.places.some(p => p.toLowerCase().includes(q) || q.includes(p.toLowerCase())));
  if (match) return match;

  return indiaRegions[8];
};

export const allStatesList = indiaRegions.filter(r => r.type === "State").map(r => r.name);
export const allUtsList = indiaRegions.filter(r => r.type === "Union Territory").map(r => r.name);
export const allRegionNames = indiaRegions.map(r => r.name);
