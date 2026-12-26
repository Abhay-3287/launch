import {
  fetchAdminDestinationRequests,
  reviewDestinationRequest,
} from "../services/adminDestinationRequestService";

import {
  fetchAdminTransportAgencies,
  reviewTransportAgency,
} from "../services/adminTransportAgencyService";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  LayoutDashboard,
  MapPin,
  Plus,
  ShieldCheck,
  Globe,
  Clock,
  Eye,
  Search,
  Pencil,
  Trash2,
  Star,
  RefreshCw,
  X,
  Save,
  ClipboardList,
  Building2,
  Bell,
} from "lucide-react";

import {
  fetchAdminDestinations,
  createDestination,
  updateDestination,
  verifyDestination,
  publishDestination,
  featureDestination,
  deleteDestination,
} from "../services/adminDestinationService";

const categories = [
  "Nature",
  "Historical",
  "Religious",
  "Adventure",
  "Wildlife",
  "Beach",
  "Hill Station",
  "Cultural",
  "Other",
];

const emptyForm = {
  name: "",
  shortDescription: "",
  description: "",
  state: "",
  district: "",
  category: "Nature",
  address: "",
  lat: "",
  lng: "",
  images: "",
  visitingHours: "",
  entryFee: "",
  bestTimeToVisit: "",
  recommendedDuration: "",
  accessibility: "",
  tags: "",
};

export default function Admin() {
  const [activeTab, setActiveTab] = useState("overview");
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [destinationRequests, setDestinationRequests] = useState([]);
  const [requestsLoading, setRequestsLoading] = useState(false);
  const [reviewingId, setReviewingId] = useState(null);
  const [pendingRequestCount, setPendingRequestCount] = useState(0);
  const knownRequestIdsRef = useRef(null);

  const [transportAgencies, setTransportAgencies] = useState([]);
  const [agenciesLoading, setAgenciesLoading] = useState(false);
  const [agencyReviewingId, setAgencyReviewingId] = useState(null);
  const [pendingAgencyCount, setPendingAgencyCount] = useState(0);

  const loadDestinations = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await fetchAdminDestinations();
      setDestinations(data);
    } catch (err) {
      setError(err.message || "Unable to load destinations.");
    } finally {
      setLoading(false);
    }
  };

  const loadDestinationRequests = async () => {
    setRequestsLoading(true);
    setError("");

    try {
      const data = await fetchAdminDestinationRequests();
      setDestinationRequests(data);
    } catch (err) {
      setError(err.message || "Unable to load destination requests.");
    } finally {
      setRequestsLoading(false);
    }
  };

  const loadTransportAgencies = async () => {
    setAgenciesLoading(true);
    setError("");

    try {
      const data = await fetchAdminTransportAgencies();
      setTransportAgencies(data);
      setPendingAgencyCount(
        data.filter((agency) => agency.status === "pending").length
      );
    } catch (err) {
      setError(err.message || "Unable to load transport agency applications.");
    } finally {
      setAgenciesLoading(false);
    }
  };

  useEffect(() => {
    loadDestinations();
    loadTransportAgencies();
  }, []);

  // Automatically check for new destination requests every 30 seconds.
  useEffect(() => {
    let isMounted = true;

    const checkNewRequests = async () => {
      try {
        const requests = await fetchAdminDestinationRequests();

        if (!isMounted) return;

        const pendingRequests = requests.filter(
          (request) => request.status === "pending"
        );

        setPendingRequestCount(pendingRequests.length);
        setDestinationRequests(requests);

        const currentIds = new Set(
          requests.map((request) => request._id)
        );

        if (knownRequestIdsRef.current === null) {
          knownRequestIdsRef.current = currentIds;
          return;
        }

        const newRequests = requests.filter(
          (request) =>
            request.status === "pending" &&
            !knownRequestIdsRef.current.has(request._id)
        );

        if (
          typeof Notification !== "undefined" &&
          Notification.permission === "granted"
        ) {
          newRequests.forEach((request) => {
            new Notification("New Prakriti Destination Request", {
              body: `${request.name} - ${request.district}, ${request.state}`,
              icon: "/favicon.ico",
            });
          });
        }

        knownRequestIdsRef.current = currentIds;
      } catch (err) {
        console.error("Destination request check failed:", err);
      }
    };

    checkNewRequests();
    const intervalId = setInterval(checkNewRequests, 30000);

    return () => {
      isMounted = false;
      clearInterval(intervalId);
    };
  }, []);
  const handleReviewRequest = async (requestId, decision) => {
    const adminNote = window.prompt("Optional note for the user:", "") || "";
    setReviewingId(requestId);
    setError("");
    setSuccess("");

    try {
      await reviewDestinationRequest(requestId, decision, adminNote);
      setSuccess(`Destination request ${decision}.`);
      await loadDestinationRequests();
      await loadDestinations();
    } catch (err) {
      setError(err.message || "Unable to review destination request.");
    } finally {
      setReviewingId(null);
    }
  };

  const handleReviewAgency = async (agencyId, decision) => {
    const adminNote =
      window.prompt("Optional note for the agency:", "") || "";

    setAgencyReviewingId(agencyId);
    setError("");
    setSuccess("");

    try {
      await reviewTransportAgency(agencyId, decision, adminNote);
      setSuccess(`Transport agency application ${decision}.`);
      await loadTransportAgencies();
    } catch (err) {
      setError(err.message || "Unable to review transport agency.");
    } finally {
      setAgencyReviewingId(null);
    }
  };
  const stats = useMemo(() => [
    {
      label: "Total Destinations",
      value: destinations.length,
      icon: MapPin,
    },
    {
      label: "Published Places",
      value: destinations.filter((d) => d.isPublished).length,
      icon: Globe,
    },
    {
      label: "Pending Verification",
      value: destinations.filter((d) => !d.isVerified).length,
      icon: Clock,
    },
    {
      label: "Verified Places",
      value: destinations.filter((d) => d.isVerified).length,
      icon: ShieldCheck,
    },
  ], [destinations]);

  const filteredDestinations = useMemo(() => {
    return destinations.filter((destination) => {
      const term = search.toLowerCase();

      const matchesSearch =
        !term ||
        destination.name?.toLowerCase().includes(term) ||
        destination.state?.toLowerCase().includes(term) ||
        destination.district?.toLowerCase().includes(term);

      const matchesStatus =
        filterStatus === "all" ||
        (filterStatus === "published" && destination.isPublished) ||
        (filterStatus === "pending" && !destination.isVerified) ||
        (filterStatus === "verified" && destination.isVerified);

      return matchesSearch && matchesStatus;
    });
  }, [destinations, search, filterStatus]);

  const updateField = (e) => {
    const { name, value } = e.target;
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const openAddForm = () => {
    resetForm();
    setError("");
    setSuccess("");
    setActiveTab("add");
  };

  const openEditForm = (destination) => {
    setForm({
      name: destination.name || "",
      shortDescription: destination.shortDescription || "",
      description: destination.description || "",
      state: destination.state || "",
      district: destination.district || "",
      category: destination.category || "Nature",
      address: destination.location?.address || "",
      lat: destination.location?.coordinates?.lat ?? "",
      lng: destination.location?.coordinates?.lng ?? "",
      images: (destination.images || []).join("\n"),
      visitingHours: destination.visitingHours || "",
      entryFee: destination.entryFee || "",
      bestTimeToVisit: destination.bestTimeToVisit || "",
      recommendedDuration: destination.recommendedDuration || "",
      accessibility: destination.accessibility || "",
      tags: (destination.tags || []).join(", "),
    });

    setEditingId(destination._id);
    setError("");
    setSuccess("");
    setActiveTab("add");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const payload = {
        name: form.name.trim(),
        shortDescription: form.shortDescription.trim(),
        description: form.description.trim(),
        state: form.state.trim(),
        district: form.district.trim(),
        category: form.category,
        location: {
          address: form.address.trim(),
          ...(form.lat !== "" || form.lng !== ""
            ? {
                coordinates: {
                  lat: form.lat === "" ? undefined : Number(form.lat),
                  lng: form.lng === "" ? undefined : Number(form.lng),
                },
              }
            : {}),
        },
        images: form.images
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean),
        visitingHours: form.visitingHours.trim(),
        entryFee: form.entryFee.trim(),
        bestTimeToVisit: form.bestTimeToVisit.trim(),
        recommendedDuration: form.recommendedDuration.trim(),
        accessibility: form.accessibility.trim(),
        tags: form.tags
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
      };

      if (editingId) {
        await updateDestination(editingId, payload);
        setSuccess("Destination updated successfully.");
      } else {
        await createDestination(payload);
        setSuccess("Destination added. Verification is pending.");
      }

      resetForm();
      await loadDestinations();
      setActiveTab("destinations");
    } catch (err) {
      setError(err.message || "Unable to save destination.");
    } finally {
      setSaving(false);
    }
  };

  const handleStatus = async (action, destination, value) => {
    setError("");
    setSuccess("");

    try {
      await action(destination._id, value);
      setSuccess("Destination status updated.");
      await loadDestinations();
    } catch (err) {
      setError(err.message || "Unable to update status.");
    }
  };

  const handleDelete = async (destination) => {
    const confirmed = window.confirm(
      `Delete "${destination.name}" permanently?`
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await deleteDestination(destination._id);
      setSuccess("Destination deleted successfully.");
      await loadDestinations();
    } catch (err) {
      setError(err.message || "Unable to delete destination.");
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm shadow-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700";

  const navClass = (tab) =>
    `flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition ${
      activeTab === tab
        ? "bg-emerald-100 text-emerald-800"
        : "text-slate-600 hover:bg-slate-100"
    }`;

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed left-0 top-0 z-20 hidden h-screen w-64 border-r bg-white p-6 md:block">
        <h1 className="text-2xl font-bold text-emerald-700">
          Prakriti Admin
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Destination Management
        </p>

        <nav className="mt-10 space-y-2">
          <button
            onClick={() => setActiveTab("overview")}
            className={navClass("overview")}
          >
            <LayoutDashboard size={20} />
            Overview
          </button>

          <button
            onClick={() => setActiveTab("destinations")}
            className={navClass("destinations")}
          >
            <MapPin size={20} />
            Destinations
          </button>

          <button
            onClick={() => {
              setActiveTab("requests");
              loadDestinationRequests();
            }}
            className={`${navClass("requests")} flex items-center justify-between`}
          >
            <span className="flex items-center gap-3">
              <ClipboardList size={20} />
              Destination Requests
            </span>

            {pendingRequestCount > 0 && (
              <span className="rounded-full bg-red-600 px-2.5 py-1 text-xs font-bold text-white">
                {pendingRequestCount}
              </span>
            )}
          </button>
          <button
            onClick={() => {
              setActiveTab("agencies");
              loadTransportAgencies();
            }}
            className={`${navClass("agencies")} flex items-center justify-between`}
          >
            <span className="flex items-center gap-3">
              <Building2 size={20} />
              Transport Agencies
            </span>

            {pendingAgencyCount > 0 && (
              <span className="rounded-full bg-red-600 px-2.5 py-1 text-xs font-bold text-white">
                {pendingAgencyCount}
              </span>
            )}
          </button>

          <button
            onClick={openAddForm}
            className={navClass("add")}
          >
            <Plus size={20} />
            Add Destination
          </button>
        </nav>
      </aside>

      <main className="admin-main">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b bg-white px-6 py-5">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              {activeTab === "overview"
                ? "Dashboard Overview"
                : activeTab === "destinations"
                ? "Manage Destinations"
                : activeTab === "requests"
                ? "Destination Requests"
                : activeTab === "agencies"
                ? "Transport Agency Applications"
                : editingId
                ? "Edit Destination"
                : "Add New Destination"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Manage India's tourist destinations
            </p>
          </div>

          <button
            type="button"
            onClick={async () => {
              if (typeof Notification === "undefined") {
                setError("Browser notifications are not supported in this browser.");
                return;
              }
              const permission = await Notification.requestPermission();
              if (permission === "granted") {
                setSuccess("Browser notifications enabled successfully.");
                new Notification("Prakriti Notifications Enabled", {
                  body: "You will be notified about new destination requests."
                });
              } else {
                setError("Browser notification permission was not granted.");
              }
            }}
            className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700"
          >
            <span className="flex items-center gap-2">
              <Bell size={17} />
              {typeof Notification !== "undefined" && Notification.permission === "granted"
                ? "Notifications Enabled"
                : "Enable Notifications"}
            </span>
          </button>

          <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
            Administrator
          </span>
        </header>

        <div className="p-6">
          {error && (
            <div className="mb-5 flex items-center justify-between rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
              <button onClick={() => setError("")}>
                <X size={18} />
              </button>
            </div>
          )}

          {success && (
            <div className="mb-5 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
              {success}
              <button onClick={() => setSuccess("")}>
                <X size={18} />
              </button>
            </div>
          )}

          {activeTab === "overview" && (
            <>
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-500">
                          {stat.label}
                        </p>
                        <Icon className="text-emerald-600" size={22} />
                      </div>

                      <h3 className="mt-4 text-3xl font-bold text-slate-800">
                        {stat.value}
                      </h3>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 via-white to-amber-50 p-8 shadow-md">
                <h3 className="text-lg font-bold text-slate-800">
                  Welcome to Prakriti Admin
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Manage tourist destinations across all Indian
                  states and union territories. Add places, review
                  information, verify destinations and publish
                  approved listings for travellers.
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    onClick={openAddForm}
                    className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
                  >
                    <Plus size={18} />
                    Add Destination
                  </button>

                  <button
                    onClick={loadDestinations}
                    className="flex items-center gap-2 rounded-xl border px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <RefreshCw size={18} />
                    Refresh
                  </button>
                </div>
              </div>
            </>
          )}

          {activeTab === "destinations" && (
            <section className="rounded-2xl border bg-white p-5">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-800">
                    All Destinations
                  </h3>
                  <p className="text-sm text-slate-500">
                    {filteredDestinations.length} destination(s)
                  </p>
                </div>

                <button
                  onClick={openAddForm}
                  className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white"
                >
                  <Plus size={17} />
                  Add New
                </button>
              </div>

              <div className="mb-5 grid gap-3 md:grid-cols-[1fr_220px]">
                <div className="relative">
                  <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search name, state or district..."
                    className={`${inputClass} pl-10`}
                  />
                </div>

                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className={inputClass}
                >
                  <option value="all">All destinations</option>
                  <option value="published">Published</option>
                  <option value="verified">Verified</option>
                  <option value="pending">Pending verification</option>
                </select>
              </div>

              {loading ? (
                <p className="py-10 text-center text-slate-500">
                  Loading destinations...
                </p>
              ) : filteredDestinations.length === 0 ? (
                <div className="py-12 text-center">
                  <MapPin
                    className="mx-auto text-slate-300"
                    size={40}
                  />
                  <p className="mt-3 font-semibold text-slate-700">
                    No destinations found
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredDestinations.map((destination) => (
                    <article
                      key={destination._id}
                      className="rounded-xl border p-4"
                    >
                      <div className="flex flex-col justify-between gap-4 lg:flex-row">
                        <div className="min-w-0">
                          <h4 className="font-bold text-slate-800">
                            {destination.name}
                          </h4>

                          <p className="mt-1 text-sm text-slate-500">
                            {destination.district}, {destination.state}
                            {" · "}
                            {destination.category}
                          </p>

                          <div className="mt-3 flex flex-wrap gap-2 text-xs">
                            <span className={`rounded-full px-3 py-1 ${destination.isVerified ? "bg-emerald-100 text-emerald-700" : "bg-orange-100 text-orange-700"}`}>
                              {destination.isVerified ? "Verified" : "Pending"}
                            </span>

                            <span className={`rounded-full px-3 py-1 ${destination.isPublished ? "bg-blue-100 text-blue-700" : "bg-slate-100 text-slate-600"}`}>
                              {destination.isPublished ? "Published" : "Unpublished"}
                            </span>

                            {destination.isFeatured && (
                              <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-700">
                                Featured
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            onClick={() => openEditForm(destination)}
                            title="Edit"
                            className="rounded-lg border p-2 text-slate-600 hover:bg-slate-100"
                          >
                            <Pencil size={17} />
                          </button>

                          <button
                            onClick={() => handleStatus(verifyDestination, destination, !destination.isVerified)}
                            title={destination.isVerified ? "Unverify" : "Verify"}
                            className="rounded-lg border p-2 text-emerald-700 hover:bg-emerald-50"
                          >
                            <ShieldCheck size={17} />
                          </button>

                          <button
                            onClick={() => handleStatus(publishDestination, destination, !destination.isPublished)}
                            disabled={!destination.isVerified}
                            title={destination.isPublished ? "Unpublish" : "Publish"}
                            className="rounded-lg border p-2 text-blue-700 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <Globe size={17} />
                          </button>

                          <button
                            onClick={() => handleStatus(featureDestination, destination, !destination.isFeatured)}
                            title={destination.isFeatured ? "Remove featured" : "Feature"}
                            className="rounded-lg border p-2 text-amber-600 hover:bg-amber-50"
                          >
                            <Star size={17} />
                          </button>

                          <button
                            onClick={() => handleDelete(destination)}
                            title="Delete"
                            className="rounded-lg border p-2 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}

          {activeTab === "requests" && (
            <section className="space-y-4">
              {requestsLoading ? (
                <div className="rounded-2xl border bg-white p-8 text-center text-slate-500">
                  Loading destination requests...
                </div>
              ) : destinationRequests.length === 0 ? (
                <div className="rounded-2xl border bg-white p-8 text-center text-slate-500">
                  No destination requests found.
                </div>
              ) : (
                destinationRequests.map((request) => (
                  <article
                    key={request._id}
                    className="rounded-2xl border bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-bold text-slate-800">
                          {request.name}
                        </h3>
                        <p className="text-sm text-slate-500">
                          {request.category} · {request.district}, {request.state}
                        </p>
                      </div>
                      <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-800">
                        {request.status || "pending"}
                      </span>
                    </div>

                    {request.shortDescription && (
                      <p className="mt-3 text-slate-700">{request.shortDescription}</p>
                    )}
                    {request.description && (
                      <p className="mt-2 whitespace-pre-line text-sm text-slate-600">
                        {request.description}
                      </p>
                    )}
                    {request.address && (
                      <p className="mt-2 text-sm text-slate-600">
                        <strong>Address:</strong> {request.address}
                      </p>
                    )}
                    {request.latitude != null && request.longitude != null && (
                      <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                        <p className="text-sm font-semibold text-emerald-800">
                          <MapPin size={16} className="mr-1 inline" />
                          GPS Location
                        </p>
                        <p className="mt-1 text-sm text-slate-700">
                          Latitude: {request.latitude}
                        </p>
                        <p className="text-sm text-slate-700">
                          Longitude: {request.longitude}
                        </p>
                        <a
                          href={`https://www.google.com/maps?q=${request.latitude},${request.longitude}`}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-2 inline-block text-sm font-semibold text-emerald-700 underline"
                        >
                          Open Location in Google Maps
                        </a>
                      </div>
                    )}

                    {request.imageUrl && (
                      <p className="mt-2 text-sm">
                        <a
                          href={request.imageUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-emerald-700 underline"
                        >
                          View submitted image
                        </a>
                      </p>
                    )}
                    {request.submittedBy && (
                      <p className="mt-2 text-xs text-slate-500">
                        Submitted by: {request.submittedBy.name || request.submittedBy.email || "User"}
                      </p>
                    )}
                    {request.adminNote && (
                      <p className="mt-2 text-sm text-slate-600">
                        <strong>Admin note:</strong> {request.adminNote}
                      </p>
                    )}

                    {request.status === "pending" && (
                      <div className="mt-4 flex flex-wrap gap-3">
                        <button
                          type="button"
                          disabled={reviewingId === request._id}
                          onClick={() => handleReviewRequest(request._id, "approved")}
                          className="rounded-xl bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                        >
                          {reviewingId === request._id ? "Processing..." : "Approve"}
                        </button>
                        <button
                          type="button"
                          disabled={reviewingId === request._id}
                          onClick={() => handleReviewRequest(request._id, "rejected")}
                          className="rounded-xl bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </article>
                ))
              )}
            </section>
          )}
          {activeTab === "agencies" && (
            <section className="space-y-4">
              {agenciesLoading ? (
                <div className="rounded-2xl border bg-white p-8 text-center text-slate-500">
                  Loading transport agency applications...
                </div>
              ) : transportAgencies.length === 0 ? (
                <div className="rounded-2xl border bg-white p-8 text-center text-slate-500">
                  No transport agency applications found.
                </div>
              ) : (
                transportAgencies.map((agency) => (
                  <article
                    key={agency._id}
                    className="rounded-2xl border bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-bold text-slate-800">
                          {agency.agencyName}
                        </h3>
                        <p className="text-sm text-slate-500">
                          {agency.city}, {agency.state}
                        </p>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-sm font-semibold ${
                          agency.status === "approved"
                            ? "bg-emerald-100 text-emerald-800"
                            : agency.status === "rejected"
                            ? "bg-red-100 text-red-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {agency.status || "pending"}
                      </span>
                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <p className="text-sm text-slate-700">
                        <strong>Owner:</strong> {agency.ownerName}
                      </p>
                      <p className="text-sm text-slate-700">
                        <strong>Phone:</strong> {agency.phone}
                      </p>
                      <p className="text-sm text-slate-700">
                        <strong>Email:</strong> {agency.email}
                      </p>
                      <p className="text-sm text-slate-700">
                        <strong>Location:</strong> {agency.city}, {agency.state}
                      </p>
                    </div>

                    {agency.address && (
                      <p className="mt-3 text-sm text-slate-600">
                        <strong>Address:</strong> {agency.address}
                      </p>
                    )}

                    <div className="mt-4">
                      <p className="text-sm font-semibold text-slate-700">
                        Services Offered
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {(agency.serviceCategories || []).map((category) => (
                          <span
                            key={category}
                            className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800"
                          >
                            {category}
                          </span>
                        ))}
                      </div>
                    </div>

                    {agency.fleetDetails && (
                      <p className="mt-3 whitespace-pre-line text-sm text-slate-600">
                        <strong>Fleet Details:</strong> {agency.fleetDetails}
                      </p>
                    )}

                    {agency.website && (
                      <p className="mt-3 text-sm">
                        <strong>Website:</strong>{" "}
                        <a
                          href={agency.website}
                          target="_blank"
                          rel="noreferrer"
                          className="text-emerald-700 underline"
                        >
                          Visit Website
                        </a>
                      </p>
                    )}

                    {agency.adminNote && (
                      <p className="mt-3 rounded-xl bg-slate-50 p-3 text-sm text-slate-600">
                        <strong>Admin Note:</strong> {agency.adminNote}
                      </p>
                    )}

                    {agency.status === "pending" && (
                      <div className="mt-5 flex flex-wrap gap-3">
                        <button
                          type="button"
                          disabled={agencyReviewingId === agency._id}
                          onClick={() =>
                            handleReviewAgency(agency._id, "approved")
                          }
                          className="rounded-xl bg-emerald-600 px-5 py-2.5 font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                        >
                          {agencyReviewingId === agency._id
                            ? "Processing..."
                            : "Approve Agency"}
                        </button>

                        <button
                          type="button"
                          disabled={agencyReviewingId === agency._id}
                          onClick={() =>
                            handleReviewAgency(agency._id, "rejected")
                          }
                          className="rounded-xl bg-red-600 px-5 py-2.5 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                        >
                          Reject Application
                        </button>
                      </div>
                    )}
                  </article>
                ))
              )}
            </section>
          )}

          {activeTab === "add" && (
            <form
              onSubmit={handleSubmit}
              className="mx-auto w-full max-w-5xl rounded-2xl border border-emerald-100 bg-white p-8 shadow-lg"
            >
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-800">
                    {editingId ? "Edit Destination" : "Destination Details"}
                  </h3>
                  <p className="text-sm text-slate-500">
                    Fields marked * are required
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    setActiveTab("destinations");
                  }}
                  className="rounded-lg border p-2 text-slate-500 hover:bg-slate-50"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className={labelClass}>Destination Name *</label>
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={updateField}
                    className={inputClass}
                    placeholder="e.g. Nawabganj Bird Sanctuary"
                  />
                </div>

                <div>
                  <label className={labelClass}>Category *</label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={updateField}
                    className={inputClass}
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass}>State / UT *</label>
                  <input
                    required
                    name="state"
                    value={form.state}
                    onChange={updateField}
                    className={inputClass}
                    placeholder="e.g. Uttar Pradesh"
                  />
                </div>

                <div>
                  <label className={labelClass}>District *</label>
                  <input
                    required
                    name="district"
                    value={form.district}
                    onChange={updateField}
                    className={inputClass}
                    placeholder="e.g. Unnao"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className={labelClass}>Short Description</label>
                  <input
                    name="shortDescription"
                    value={form.shortDescription}
                    onChange={updateField}
                    className={inputClass}
                    placeholder="A short introduction..."
                  />
                </div>

                <div className="md:col-span-2">
                  <label className={labelClass}>Full Description</label>
                  <textarea
                    rows={4}
                    name="description"
                    value={form.description}
                    onChange={updateField}
                    className={inputClass}
                    placeholder="Describe the destination..."
                  />
                </div>

                <div className="md:col-span-2">
                  <label className={labelClass}>Address</label>
                  <input
                    name="address"
                    value={form.address}
                    onChange={updateField}
                    className={inputClass}
                    placeholder="Full destination address"
                  />
                </div>

                <div>
                  <label className={labelClass}>Latitude</label>
                  <input
                    type="number"
                    step="any"
                    name="lat"
                    value={form.lat}
                    onChange={updateField}
                    className={inputClass}
                    placeholder="e.g. 26.5"
                  />
                </div>

                <div>
                  <label className={labelClass}>Longitude</label>
                  <input
                    type="number"
                    step="any"
                    name="lng"
                    value={form.lng}
                    onChange={updateField}
                    className={inputClass}
                    placeholder="e.g. 80.4"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className={labelClass}>Image URLs (one per line)</label>
                  <textarea
                    rows={3}
                    name="images"
                    value={form.images}
                    onChange={updateField}
                    className={inputClass}
                    placeholder="https://example.com/image.jpg"
                  />
                </div>

                <div>
                  <label className={labelClass}>Visiting Hours</label>
                  <input
                    name="visitingHours"
                    value={form.visitingHours}
                    onChange={updateField}
                    className={inputClass}
                    placeholder="e.g. 9 AM - 5 PM"
                  />
                </div>

                <div>
                  <label className={labelClass}>Entry Fee</label>
                  <input
                    name="entryFee"
                    value={form.entryFee}
                    onChange={updateField}
                    className={inputClass}
                    placeholder="e.g. Free / ₹50"
                  />
                </div>

                <div>
                  <label className={labelClass}>Best Time to Visit</label>
                  <input
                    name="bestTimeToVisit"
                    value={form.bestTimeToVisit}
                    onChange={updateField}
                    className={inputClass}
                    placeholder="e.g. October - March"
                  />
                </div>

                <div>
                  <label className={labelClass}>Recommended Duration</label>
                  <input
                    name="recommendedDuration"
                    value={form.recommendedDuration}
                    onChange={updateField}
                    className={inputClass}
                    placeholder="e.g. 2-3 hours"
                  />
                </div>

                <div>
                  <label className={labelClass}>Accessibility</label>
                  <input
                    name="accessibility"
                    value={form.accessibility}
                    onChange={updateField}
                    className={inputClass}
                    placeholder="Accessibility information"
                  />
                </div>

                <div>
                  <label className={labelClass}>Tags (comma separated)</label>
                  <input
                    name="tags"
                    value={form.tags}
                    onChange={updateField}
                    className={inputClass}
                    placeholder="nature, family, bird watching"
                  />
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-green-700 px-7 py-3.5 font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60"
                >
                  <Save size={18} />
                  {saving ? "Saving..." : editingId ? "Update Destination" : "Save Destination"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    setActiveTab("destinations");
                  }}
                  className="rounded-xl border px-6 py-3 font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}



























