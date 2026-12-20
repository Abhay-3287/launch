const API_URL = "http://localhost:5000/api/admin/transport-agencies";

const apiRequest = async (endpoint = "", options = {}) => {
  const token = localStorage.getItem("prakriti_token");

  if (!token) {
    throw new Error("Please login as admin.");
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
    throw new Error(data.message || "Admin agency request failed.");
  }

  return data;
};

export const fetchAdminTransportAgencies = async () => {
  const data = await apiRequest();
  return data.agencies || [];
};

export const reviewTransportAgency = (
  agencyId,
  decision,
  adminNote = ""
) =>
  apiRequest(`/${agencyId}/review`, {
    method: "PATCH",
    body: JSON.stringify({ decision, adminNote }),
  });
