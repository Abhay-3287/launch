const API_URL = "http://localhost:5000/api/admin/destinations";

const apiRequest = async (endpoint = "", options = {}) => {
  const token = localStorage.getItem("prakriti_token");

  if (!token) {
    throw new Error("Please login to access admin features.");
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
    throw new Error(data.message || "Admin request failed.");
  }

  return data;
};

export const fetchAdminDestinations = async () => {
  const data = await apiRequest();
  return data.destinations || [];
};

export const createDestination = async (destination) =>
  apiRequest("", {
    method: "POST",
    body: JSON.stringify(destination),
  });

export const updateDestination = async (id, destination) =>
  apiRequest(`/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(destination),
  });

export const verifyDestination = async (id, isVerified) =>
  apiRequest(`/${encodeURIComponent(id)}/verify`, {
    method: "PATCH",
    body: JSON.stringify({ isVerified }),
  });

export const publishDestination = async (id, isPublished) =>
  apiRequest(`/${encodeURIComponent(id)}/publish`, {
    method: "PATCH",
    body: JSON.stringify({ isPublished }),
  });

export const featureDestination = async (id, isFeatured) =>
  apiRequest(`/${encodeURIComponent(id)}/feature`, {
    method: "PATCH",
    body: JSON.stringify({ isFeatured }),
  });

export const deleteDestination = async (id) =>
  apiRequest(`/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
