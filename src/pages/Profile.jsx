
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  Mail,
  Phone,
  ShieldCheck,
  RefreshCw,
  LogOut,
  User,
  Pencil,
  Save,
  X,
  KeyRound,
  Eye,
  EyeOff,
  LayoutDashboard,
  ArrowRight,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./Profile.css";
import RequestDestination from "./RequestDestination";
import { fetchMyDestinationRequests } from "../services/destinationRequestService";

export default function Profile() {
  const { currentUser, fetchProfile, logout } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(currentUser);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);
  const [myDestinationRequests, setMyDestinationRequests] = useState([]);
  const [requestsLoading, setRequestsLoading] = useState(true);
  const [requestsError, setRequestsError] = useState("");

  const [formData, setFormData] = useState({
    name: currentUser?.name || "",
    phone: currentUser?.phone || "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const loadProfile = async () => {
    setLoading(true);
    setError("");

    try {
      const user = await fetchProfile();
      setProfile(user);

      setFormData({
        name: user?.name || "",
        phone: user?.phone || "",
      });
    } catch (err) {
      setError(err.message || "Unable to load profile.");
    } finally {
      setLoading(false);
    }
  };

  const loadMyDestinationRequests = async () => {
    setRequestsLoading(true);
    setRequestsError("");
    try {
      const requests = await fetchMyDestinationRequests();
      setMyDestinationRequests(requests);
    } catch (err) {
      setRequestsError(err.message || "Unable to load your destination requests.");
    } finally {
      setRequestsLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
    loadMyDestinationRequests();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const token = localStorage.getItem("prakriti_token");

      const response = await fetch(
        "http://localhost:5000/api/auth/profile",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update profile.");
      }

      setProfile(data.user);

      setFormData({
        name: data.user.name || "",
        phone: data.user.phone || "",
      });

      await fetchProfile().catch(() => {});

      setEditing(false);
      setMessage("Profile updated successfully!");
    } catch (err) {
      setError(err.message || "Unable to update profile.");
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const token = localStorage.getItem("prakriti_token");

      const response = await fetch(
        "http://localhost:5000/api/auth/change-password",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(passwordData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to change password.");
      }

      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setChangingPassword(false);
      setMessage("Password changed successfully!");
    } catch (err) {
      setError(err.message || "Unable to change password.");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: profile?.name || "",
      phone: profile?.phone || "",
    });

    setEditing(false);
    setError("");
  };

  const handleCancelPassword = () => {
    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    setChangingPassword(false);
    setShowPasswords(false);
    setError("");
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="profile-loading">Loading profile...</div>
      </>
    );
  }

  if (error && !profile) {
    return (
      <>
        <Navbar />
        <div className="profile-loading">
          <h2>Unable to load profile</h2>
          <p>{error}</p>

          <button
            className="profile-btn profile-btn-primary"
            onClick={loadProfile}
          >
            Try Again
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="profile-page">
        <div className="profile-container">

          <div className="profile-heading">
            <h1>My Profile</h1>
            <p>Manage your Prakriti account and personal details.</p>
          </div>

          {/* Dashboard Shortcut */}
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "16px",
              padding: "20px 24px",
              marginBottom: "24px",
              border: "1px solid #c8dfce",
              borderRadius: "16px",
              background: "linear-gradient(120deg, #e9f7ed, #f5fbf5)",
              color: "#245b38",
              cursor: "pointer",
              textAlign: "left",
              fontFamily: "inherit",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div
                style={{
                  width: "52px",
                  height: "52px",
                  minWidth: "52px",
                  borderRadius: "14px",
                  background: "#d4ead9",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <LayoutDashboard size={26} />
              </div>

              <div>
                <strong style={{ display: "block", fontSize: "17px" }}>
                  My Dashboard
                </strong>

                <span style={{ fontSize: "13px", color: "#55745e" }}>
                  View your saved trips and travel activity
                </span>
              </div>
            </div>

            <ArrowRight size={22} />
          </button>

          <RequestDestination />

          <section className="my-destination-requests">
            <h2>My Destination Requests</h2>
            <p className="my-requests-subtitle">Track the review status of places you suggested.</p>

            {requestsLoading ? (
              <p>Loading your requests...</p>
            ) : requestsError ? (
              <p className="my-requests-error">{requestsError}</p>
            ) : myDestinationRequests.length === 0 ? (
              <p>You have not submitted any destination requests yet.</p>
            ) : (
              <div className="my-requests-list">
                {myDestinationRequests.map((request) => (
                  <article className="my-request-item" key={request._id}>
                    <div className="my-request-info">
                      <h3>{request.name}</h3>
                      <p>{request.district}, {request.state} · {request.category}</p>
                      {request.adminNote && (
                        <p className="my-request-note">Admin note: {request.adminNote}</p>
                      )}
                    </div>
                    <span className={`my-request-status status-${request.status}`}>
                      {request.status}
                    </span>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="profile-card">

            <aside className="profile-sidebar">
              <div className="profile-avatar">
                <User />
              </div>

              <h2>{profile?.name || "Traveller"}</h2>
              <p>{profile?.email || "No email available"}</p>

              <span className="profile-role">
                <ShieldCheck size={13} />{" "}
                {profile?.role || "User"}
              </span>
            </aside>

            <div className="profile-content">
              <h3>
                {changingPassword
                  ? "Change Password"
                  : editing
                  ? "Edit Your Details"
                  : "Personal Information"}
              </h3>

              {message && (
                <div className="profile-message profile-success">
                  {message}
                </div>
              )}

              {error && (
                <div className="profile-message profile-error">
                  {error}
                </div>
              )}

              {changingPassword ? (
                <form
                  className="profile-form"
                  onSubmit={handlePasswordSubmit}
                >
                  {[
                    {
                      name: "currentPassword",
                      label: "Current Password",
                    },
                    {
                      name: "newPassword",
                      label: "New Password",
                    },
                    {
                      name: "confirmPassword",
                      label: "Confirm New Password",
                    },
                  ].map((field) => (
                    <div className="profile-form-group" key={field.name}>
                      <label>{field.label}</label>

                      <input
                        type={showPasswords ? "text" : "password"}
                        name={field.name}
                        value={passwordData[field.name]}
                        onChange={handlePasswordChange}
                        autoComplete="new-password"
                        required
                        minLength={
                          field.name === "currentPassword"
                            ? undefined
                            : 8
                        }
                      />
                    </div>
                  ))}

                  <button
                    type="button"
                    className="profile-btn profile-btn-secondary"
                    onClick={() => setShowPasswords(!showPasswords)}
                  >
                    {showPasswords ? (
                      <EyeOff size={16} />
                    ) : (
                      <Eye size={16} />
                    )}

                    {showPasswords
                      ? " Hide Passwords"
                      : " Show Passwords"}
                  </button>

                  <p style={{ color: "#718276", fontSize: "13px" }}>
                    New password must contain uppercase, lowercase,
                    number and special character.
                  </p>

                  <div className="profile-actions">
                    <button
                      className="profile-btn profile-btn-primary"
                      type="submit"
                      disabled={saving}
                    >
                      <Save size={16} />
                      {saving ? "Updating..." : "Update Password"}
                    </button>

                    <button
                      className="profile-btn profile-btn-secondary"
                      type="button"
                      onClick={handleCancelPassword}
                      disabled={saving}
                    >
                      <X size={16} /> Cancel
                    </button>
                  </div>
                </form>
              ) : editing ? (
                <form className="profile-form" onSubmit={handleSave}>
                  <div className="profile-form-group">
                    <label>Full Name</label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      minLength={3}
                      maxLength={50}
                      required
                    />
                  </div>

                  <div className="profile-form-group">
                    <label>Email Address</label>

                    <input
                      type="email"
                      value={profile?.email || ""}
                      disabled
                    />
                  </div>

                  <div className="profile-form-group">
                    <label>Phone Number</label>

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      maxLength={10}
                      placeholder="Enter 10-digit phone number"
                    />
                  </div>

                  <div className="profile-actions">
                    <button
                      className="profile-btn profile-btn-primary"
                      type="submit"
                      disabled={saving}
                    >
                      <Save size={16} />
                      {saving ? "Saving..." : "Save Changes"}
                    </button>

                    <button
                      className="profile-btn profile-btn-secondary"
                      type="button"
                      onClick={handleCancel}
                      disabled={saving}
                    >
                      <X size={16} /> Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <div className="profile-details">

                    <div className="profile-detail">
                      <div className="profile-detail-icon">
                        <Mail size={19} />
                      </div>

                      <div className="profile-detail-text">
                        <small>Email Address</small>
                        <strong>
                          {profile?.email || "Not available"}
                        </strong>
                      </div>
                    </div>

                    <div className="profile-detail">
                      <div className="profile-detail-icon">
                        <Phone size={19} />
                      </div>

                      <div className="profile-detail-text">
                        <small>Phone Number</small>
                        <strong>
                          {profile?.phone || "Not available"}
                        </strong>
                      </div>
                    </div>

                    <div className="profile-detail">
                      <div className="profile-detail-icon">
                        <ShieldCheck size={19} />
                      </div>

                      <div className="profile-detail-text">
                        <small>Account Role</small>
                        <strong>
                          {profile?.role || "User"}
                        </strong>
                      </div>
                    </div>

                  </div>

                  {profile?.role?.toLowerCase() === "admin" && (
  <div className="profile-admin-card">
    <div className="profile-admin-info">
      <div className="profile-admin-icon">
        <LayoutDashboard size={22} />
      </div>
      <div>
        <h3>Admin Dashboard</h3>
        <p>Manage destinations, transport agencies and requests.</p>
      </div>
    </div>
    <button
      type="button"
      className="profile-admin-btn"
      onClick={() => navigate("/admin")}
    >
      Open Dashboard <ArrowRight size={17} />
    </button>
  </div>
)}
<div className="profile-actions">
                    <button
                      className="profile-btn profile-btn-primary"
                      onClick={() => {
                        setMessage("");
                        setError("");
                        setEditing(true);
                      }}
                    >
                      <Pencil size={16} /> Edit Profile
                    </button>

                    <button
                      className="profile-btn profile-btn-secondary"
                      onClick={() => {
                        setMessage("");
                        setError("");
                        setChangingPassword(true);
                      }}
                    >
                      <KeyRound size={16} /> Change Password
                    </button>

                    <button
                      className="profile-btn profile-btn-secondary"
                      onClick={loadProfile}
                    >
                      <RefreshCw size={16} /> Refresh
                    </button>

                    <button
                      className="profile-btn profile-btn-danger"
                      onClick={handleLogout}
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          </section>

        </div>
      </main>
    </>
  );
}



