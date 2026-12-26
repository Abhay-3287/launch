const API_URL = "http://localhost:5000/api/places/discover";

export const fetchLivePlaces = async ({ place, state = "", type }) => {
  if (!place || !type) {
    return { places: [], count: 0, googleMapsAllUrl: "" };
  }

  const params = new URLSearchParams({
    place: String(place).trim(),
    state: String(state || "").trim(),
    type,
  });

  let response;
  try {
    response = await fetch(`${API_URL}?${params.toString()}`);
  } catch {
    throw new Error("Unable to connect to Prakriti backend for live places.");
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error("Invalid response received while loading live places.");
  }

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Unable to load live places right now.");
  }

  return data;
};
