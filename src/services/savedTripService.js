
const API_URL = "http://localhost:5000/api/saved-trips";

// Common authenticated API request
const apiRequest = async (endpoint = "", options = {}) => {
  const token = localStorage.getItem("prakriti_token");

  if (!token) {
    throw new Error("Please login to manage your saved trips.");
  }

  let response;

  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        ...options.headers,
      },
    });
  } catch {
    throw new Error("Unable to connect to Prakriti backend.");
  }

  let data;

  try {
    data = await response.json();
  } catch {
    throw new Error("Invalid response received from server.");
  }

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Saved trips request failed.");
  }

  return data;
};

// Fetch logged-in user's saved trips
export const fetchSavedTrips = async () => {
  const data = await apiRequest();

  return data.trips || [];
};

// Save a trip
export const saveTripToServer = async (trip) => {
  return apiRequest("", {
    method: "POST",
    body: JSON.stringify(trip),
  });
};

// Delete a saved trip using MongoDB document ID
export const deleteSavedTripFromServer = async (tripId) => {
  if (!tripId) {
    throw new Error("Saved trip ID is required.");
  }

  return apiRequest(`/${encodeURIComponent(tripId)}`, {
    method: "DELETE",
  });
};
