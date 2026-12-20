const API_URL = "http://localhost:5000/api/destination-requests";

const apiRequest = async (endpoint = "", options = {}) => {
  const token = localStorage.getItem("prakriti_token");

  if (!token) {
    throw new Error("Please login to submit a destination request.");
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
    throw new Error(data.message || "Destination request failed.");
  }

  return data;
};

export const submitDestinationRequest = (destination) =>
  apiRequest("", {
    method: "POST",
    body: JSON.stringify(destination),
  });

export const fetchMyDestinationRequests = async () => {
  const data = await apiRequest("/my");
  return data.requests || [];
};
