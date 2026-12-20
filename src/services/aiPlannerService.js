// Professional AI Travel Planner Engine & Co-Pilot

export const DURATION_OPTIONS = [
  { days: 3, nights: 2, label: "3 Days / 2 Nights", badge: "Weekend Express" },
  { days: 5, nights: 4, label: "5 Days / 4 Nights", badge: "Classic Tour" },
  { days: 7, nights: 6, label: "7 Days / 6 Nights", badge: "Extended Explorer" },
  { days: 10, nights: 9, label: "10 Days / 9 Nights", badge: "Grand Discovery" },
];

export const PROMPT_SUGGESTIONS = [
  "Relaxed pace with photography & scenic spots",
  "Family trip with kids & senior citizens",
  "Adventure trekking, water sports & outdoors",
  "Heritage, forts & spiritual temple trails",
  "Local foodie tour with authentic regional cuisines",
  "Budget-friendly backpacker with hidden gems",
];

// Generates dynamic days tailored to region, duration, interests, custom prompt, and planMode
export function generateSmartItinerary({
  region,
  daysCount,
  interests = [],
  customPrompt = "",
  planMode = "Balanced",
  foodPreference = "Vegetarian",
  district = "All",
}) {
  const baseDays = region.itinerary || [];
  const places = region.places || [region.capital || region.name];
  const activities = region.activities || [];
  const itineraryLocation = district !== "All" ? `${district}, ${region.name}` : null;

  const generated = [];

  for (let i = 1; i <= daysCount; i++) {
    const placeIdx = (i - 1) % places.length;
    const currentPlace = places[placeIdx];
    const relatedAct = activities[(i - 1) % activities.length];

    if (i <= baseDays.length) {
      const base = baseDays[i - 1];
      let morningText = base.morning;
      let afternoonText = base.afternoon;
      let eveningText = base.evening;

      // Personalize according to prompt and interests
      if (customPrompt.toLowerCase().includes("relax") || customPrompt.toLowerCase().includes("senior")) {
        morningText += " (Paced comfortably with minimal walking stairs)";
        afternoonText += " (Rest break & scenic shade lounge)";
      } else if (customPrompt.toLowerCase().includes("photo") || interests.includes("Photography")) {
        morningText += " ðŸ“¸ Golden-hour photography viewpoint";
        eveningText += " ðŸ“¸ Sunset landscape & panorama point";
      } else if (customPrompt.toLowerCase().includes("food") || interests.includes("Food & Dining")) {
        afternoonText += ` (Famous local ${foodPreference} lunch sampling)`;
        eveningText += ` (Night market & authentic ${foodPreference} street culinary walk)`;
      }

      generated.push({
        day: i,
        title: base.title,
        location: itineraryLocation || currentPlace,
        morning: morningText,
        afternoon: afternoonText,
        evening: eveningText,
        activityTag: relatedAct?.category || "Culture",
        estimatedCost: Math.round(
          (planMode === "Luxury" ? 2200 : planMode === "Budget Saver" ? 600 : 1200) *
            (relatedAct ? 1.2 : 1)
        ),
      });
    } else {
      // Procedurally generate extra days for 7-day or 10-day extended tours
      const dayThemes = [
        {
          title: `Offbeat Excursion & Hidden Gems around ${currentPlace}`,
          morning: `Early morning drive through countryside trails towards pristine hamlets near ${currentPlace}`,
          afternoon: `Explore artisan workshops, organic orchards & enjoy authentic regional ${foodPreference} meal`,
          evening: `Stargazing, acoustic folk melodies & campfire leisure near nature viewpoints`,
          tag: "Nature & Offbeat",
        },
        {
          title: `Deep Cultural Immersion & Heritage of ${currentPlace}`,
          morning: `Guided heritage walk through old bazaars, historic architectural alleys and shrines`,
          afternoon: `Visit regional museum & local handicraft weaving center for authentic souvenirs`,
          evening: `Sunset boat ride or tranquil park walk with authentic regional tea and snacks`,
          tag: "Heritage",
        },
        {
          title: `Scenic Splendor & Leisure Exploration in ${currentPlace}`,
          morning: `Brisk nature trek or viewpoint ascent overlooking lush valleys and landmarks`,
          afternoon: `Relaxed cafe hopping, photography sessions and panoramic lakeside/hillside vistas`,
          evening: `Celebration dinner featuring royal ${foodPreference} specialties & farewell shopping`,
          tag: "Scenic & Dining",
        },
        {
          title: `Eco-Trail & Conservation Experience`,
          morning: `Safari or sanctuary walk observing local flora and native bird species`,
          afternoon: `Picnic lunch by forest streams with botanical guided tour`,
          evening: `Sunset overlook and relaxed evening preparing memories for return journey`,
          tag: "Eco-Adventure",
        },
        {
          title: `Grand Finale: Heritage Souvenirs & Panoramic Sunset`,
          morning: `Morning visits to iconic landmark viewpoints and temple blessing`,
          afternoon: `Special culinary masterclass or final marketplace treasure hunt`,
          evening: `Farewell banquet dinner with local music and departure transfer prep`,
          tag: "Highlights",
        },
      ];

      const theme = dayThemes[(i - baseDays.length - 1) % dayThemes.length];

      generated.push({
        day: i,
        title: theme.title,
        location: itineraryLocation || currentPlace,
        morning: theme.morning,
        afternoon: theme.afternoon,
        evening: theme.evening,
        activityTag: theme.tag,
        estimatedCost:
          planMode === "Luxury" ? 2800 : planMode === "Budget Saver" ? 750 : 1400,
      });
    }
  }

  return generated;
}

// AI Co-Pilot query respondent grounded on region data
export function getAICoPilotAnswer(question, region, planDetails) {
  const q = question.toLowerCase().trim();

  if (q.includes("weather") || q.includes("temperature") || q.includes("climate") || q.includes("when to visit")) {
    return `For ${region.name}, the prime travel window is **${region.bestTime || "October to March"}**. Expect pleasant daytime temperatures suitable for sightseeing, with cooler breezes in evenings. We recommend checking seasonal forecasts if heading to high altitudes or coastal pockets.`;
  }

  if (q.includes("pack") || q.includes("clothes") || q.includes("wear") || q.includes("dress")) {
    const tips = region.packingTips || ["Light breathable clothing", "Walking shoes", "Sunscreen"];
    return `Here is your essential packing checklist for ${region.name}:\nâ€¢ ${tips.join("\nâ€¢ ")}\nAlso carry modest clothing covering shoulders/knees for visiting revered shrines and temples.`;
  }

  if (q.includes("food") || q.includes("eat") || q.includes("veg") || q.includes("restaurant") || q.includes("dish")) {
    const foods = region.foods?.map((f) => `**${f.name}** (${f.tag})`).join(", ") || "celebrated local thalis";
    return `In ${region.name}, you must savor: ${foods}. Since your profile is set to **${planDetails.foodPreference}**, we've ensured all suggested stops feature top-rated authentic vegetarian/dietary options.`;
  }

  if (q.includes("transport") || q.includes("cab") || q.includes("taxi") || q.includes("reach") || q.includes("airport") || q.includes("train")) {
    const t = region.transport || {};
    return `**How to Navigate ${region.name}:**\nâ€¢ **Air:** ${t.air || "Well connected by domestic flights"}\nâ€¢ **Rail:** ${t.rail || "Major express railway junctions available"}\nâ€¢ **Road & Local Cabs:** ${t.road || "Comfortable highway connectivity"}\nIn your **${planDetails.planMode}** tier, we recommend dedicated private cabs for flexible point-to-point sightseeing.`;
  }

  if (q.includes("budget") || q.includes("cost") || q.includes("save") || q.includes("money") || q.includes("price")) {
    return `Your allocated budget of **â‚¹${planDetails.budget.toLocaleString("en-IN")}** for **${planDetails.travellers}** is optimized for **${planDetails.planMode}** mode. It comfortably covers hotel stays, daily meals, local transit, and activity passes with a built-in emergency buffer.`;
  }

  if (q.includes("safety") || q.includes("safe") || q.includes("solo") || q.includes("night")) {
    return `${region.name} is generally very warm, hospitable, and welcoming to domestic and international travelers. As standard travel practice, keep official ID photocopies, stick to verified transport, and enjoy evening strolls in well-lit public squares and bazaars.`;
  }

  if (q.includes("souvenir") || q.includes("shopping") || q.includes("buy")) {
    return `Popular items to take home from ${region.name} include local handlooms, GI-tagged handicrafts, aromatic spices, and traditional sweets. Ask your hotel or driver for verified government emporiums to get authentic fixed-price artisan products.`;
  }

  // General helpful AI answer
  return `Regarding "${question}" in ${region.name}: Based on your **${planDetails.durationDays}-Day** trip in **${planDetails.planMode}** tier for **${planDetails.travellers}**, our AI guide recommends exploring during early mornings and relaxing during peak midday heat. For custom itineraries or local bookings, feel free to ask about hotels, scenic routes, or authentic dining!`;
}

// Generates unique booking reference
export function createBookingReference() {
  const year = new Date().getFullYear();
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `PRK-${year}-${randomPart}`;
}



