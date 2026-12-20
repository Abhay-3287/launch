
import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

const API_URL = "http://localhost:5000/api/auth";

export function AuthProvider({ children }) {
  // Restore logged-in user from localStorage
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const stored = localStorage.getItem("prakriti_current_user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const [registeredUsers] = useState([]);

  // Common API request helper
  const apiRequest = async (endpoint, body) => {
    let response;

    try {
      response = await fetch(`${API_URL}/${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });
    } catch {
      throw new Error(
        "Backend server se connection nahi ho pa raha. Please try again."
      );
    }

    let data;

    try {
      data = await response.json();
    } catch {
      throw new Error("Invalid response received from server.");
    }

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Something went wrong.");
    }

    return data;
  };

  // Google Login Integration
  const googleLogin = async (credential) => {
    if (!credential) {
      throw new Error("Google credential is missing.");
    }

    const data = await apiRequest("google", {
      credential,
    });

    if (!data.token || !data.user) {
      throw new Error("Google authentication response is incomplete.");
    }

    const user = {
      id: data.user.id || data.user._id,
      name: data.user.name,
      email: data.user.email,
      phone: data.user.phone,
      role: data.user.role,
    };

    localStorage.setItem("prakriti_token", data.token);
    localStorage.setItem(
      "prakriti_current_user",
      JSON.stringify(user)
    );

    localStorage.removeItem("prakriti_remembered_email");

    setCurrentUser(user);

    return { success: true, user };
  };
  // Send real OTP to user's email
  const sendOTP = async ({ name, email, phone, password }) => {
    if (!name || !email || !phone || !password) {
      throw new Error("Please provide all required registration details.");
    }

    return apiRequest("send-otp", {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      password,
    });
  };

  // Verify OTP and create user account
  const verifyOTP = async ({ email, otp }) => {
    if (!email || !otp) {
      throw new Error("Email and OTP are required.");
    }

    const data = await apiRequest("verify-otp", {
      email: email.trim().toLowerCase(),
      otp: String(otp).trim(),
    });

    if (!data.token || !data.user) {
      throw new Error(
        "User or authentication token not received from server."
      );
    }

    const user = {
      id: data.user.id || data.user._id,
      name: data.user.name,
      email: data.user.email,
      phone: data.user.phone,
      role: data.user.role,
    };

    // Save authentication token and user details
    localStorage.setItem("prakriti_token", data.token);
    localStorage.setItem(
      "prakriti_current_user",
      JSON.stringify(user)
    );

    setCurrentUser(user);

    return {
      success: true,
      user,
    };
  };

  // Temporary compatibility function
  const checkUserExists = () => false;

  
  // Login integration
  const login = async ({ email, password, remember }) => {
    if (!email || !password) {
      throw new Error("Email and password are required.");
    }

    const data = await apiRequest("login", {
      email: email.trim().toLowerCase(),
      password,
    });

    if (!data.token || !data.user) {
      throw new Error("User or authentication token not received.");
    }

    const user = {
      id: data.user.id || data.user._id,
      name: data.user.name,
      email: data.user.email,
      phone: data.user.phone,
      role: data.user.role,
    };

    localStorage.setItem("prakriti_token", data.token);
    localStorage.setItem(
      "prakriti_current_user",
      JSON.stringify(user)
    );

    if (remember) {
      localStorage.setItem(
        "prakriti_remembered_email",
        email.trim().toLowerCase()
      );
    } else {
      localStorage.removeItem("prakriti_remembered_email");
    }

    setCurrentUser(user);

    return { success: true, user };
  };

  // Fetch logged-in user's profile
const fetchProfile = async () => {
  const token = localStorage.getItem("prakriti_token");

  if (!token) {
    throw new Error("Please login first.");
  }

  let response;

  try {
    response = await fetch(`${API_URL}/me`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  } catch {
    throw new Error("Unable to connect to backend.");
  }

  const data = await response.json();

  if (!response.ok || !data.success || !data.user) {
    throw new Error(data.message || "Unable to fetch profile.");
  }

  const user = {
    id: data.user._id || data.user.id,
    name: data.user.name,
    email: data.user.email,
    phone: data.user.phone,
    role: data.user.role,
  };

  localStorage.setItem("prakriti_current_user", JSON.stringify(user));
  setCurrentUser(user);

  return user;
  };

  // Logout user
  const logout = () => {
    setCurrentUser(null);

    localStorage.removeItem("prakriti_current_user");
    localStorage.removeItem("prakriti_token");
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated: !!currentUser,
        registeredUsers,
        sendOTP,
        verifyOTP,
        checkUserExists,
        login,
        googleLogin,
        fetchProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom authentication hook
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used within an AuthProvider"
    );
  }

  return context;
}
