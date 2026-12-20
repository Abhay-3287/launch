const API_URL = "http://localhost:5000/api/destinations";

export const fetchPublicDestinations = async () => {
  let response;

  try {
    response = await fetch(API_URL);
  } catch {
    throw new Error("Unable to connect to Prakriti backend.");
  }

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Unable to load destinations.");
  }

  return data.destinations || [];
};

export const fetchPublicDestinationById = async (id) => {
  let response;

  try {
    response = await fetch(`${API_URL}/${encodeURIComponent(id)}`);
  } catch {
    throw new Error("Unable to connect to Prakriti backend.");
  }

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Unable to load destination details.");
  }

  return data.destination;
};
