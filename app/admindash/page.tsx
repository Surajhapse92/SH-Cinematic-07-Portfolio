"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaLock, FaCheckCircle, FaExclamationTriangle, FaPlusCircle, 
  FaTrash, FaEdit, FaSignOutAlt, FaVideo, FaSuitcase, 
  FaUserGraduate, FaFileInvoiceDollar, FaRegCalendarAlt, FaCalendarCheck, 
  FaCloudUploadAlt, FaSync, FaChevronRight, FaTimesCircle
} from "react-icons/fa";

type VideoProject = {
  id: string;
  title: string;
  category: "car-delivery" | "wedding" | "birthday" | "hotel-cafe" | "interior" | "political" | "other";
  orientation: "landscape" | "portrait";
  videoUrl: string;
  thumbnail: string;
  duration: string;
  description: string;
};

type Package = {
  id: string;
  name: string;
  price: string;
  billing: string;
  description: string;
  features: string[];
  badge: string;
  buttonText: string;
  isPopular?: boolean;
  themeClass?: string;
  btnColor?: string;
  featureIconColor?: string;
};

type Booking = {
  id: string;
  name: string;
  contact: string;
  shootType: string;
  date: string;
  time: string;
  brief: string;
  createdAt: string;
};

export default function AdminDashboard() {
  // Authentication states
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [authChecking, setAuthChecking] = useState(true);

  // Tab management
  const [activeTab, setActiveTab] = useState<"bookings" | "projects" | "packages" | "stats">("bookings");

  // Data states
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [projects, setProjects] = useState<VideoProject[]>([]);
  const [packagesList, setPackagesList] = useState<Package[]>([]);
  const [stats, setStats] = useState<{ id: string; label: string; value: string }[]>([]);
  const [dataLoading, setDataLoading] = useState(false);

  // Modals state
  const [projectForm, setProjectForm] = useState<Partial<VideoProject>>({
    title: "",
    category: "car-delivery",
    orientation: "landscape",
    videoUrl: "",
    thumbnail: "",
    duration: "0:30",
    description: ""
  });
  const [editingProject, setEditingProject] = useState<VideoProject | null>(null);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [videoSourceType, setVideoSourceType] = useState<"url" | "upload">("url");

  const [packageForm, setPackageForm] = useState<Partial<Package>>({
    name: "",
    price: "",
    billing: "per session",
    description: "",
    features: [""],
    badge: "Cinema Shoot",
    buttonText: "Choose Package",
    isPopular: false
  });
  const [editingPackage, setEditingPackage] = useState<Package | null>(null);
  const [showPackageModal, setShowPackageModal] = useState(false);

  // File uploading states
  const [fileUploading, setFileUploading] = useState<"video" | "image" | null>(null);
  const [uploadProgress, setUploadProgress] = useState("");

  // Check auth on mount
  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await fetch("/api/admin/login");
        const json = await res.json();
        setIsAuthenticated(json.authenticated);
      } catch (err) {
        setIsAuthenticated(false);
      } finally {
        setAuthChecking(false);
      }
    };
    checkSession();
  }, []);

  // Fetch data if authenticated
  useEffect(() => {
    if (isAuthenticated) {
      loadAllData();
    }
  }, [isAuthenticated]);

  const loadAllData = async () => {
    setDataLoading(true);
    try {
      const [bookingsRes, projectsRes, packagesRes, statsRes] = await Promise.all([
        fetch("/api/bookings"),
        fetch("/api/projects"),
        fetch("/api/packages"),
        fetch("/api/stats")
      ]);

      const bookingsJson = await bookingsRes.json();
      const projectsJson = await projectsRes.json();
      const packagesJson = await packagesRes.json();
      const statsJson = await statsRes.json();

      if (bookingsJson.success) setBookings(bookingsJson.data);
      if (projectsJson.success) setProjects(projectsJson.data);
      if (packagesJson.success) setPackagesList(packagesJson.data);
      if (statsJson.success) setStats(statsJson.data);
    } catch (err) {
      console.error("Failed to load dashboard data:", err);
    } finally {
      setDataLoading(false);
    }
  };

  // Auth Handlers
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      const json = await res.json();
      if (json.success) {
        setIsAuthenticated(true);
      } else {
        setLoginError(json.error || "Authentication failed");
      }
    } catch (err) {
      setLoginError("Failed to connect to authentication server");
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/login?action=logout");
      setIsAuthenticated(false);
      setUsername("");
      setPassword("");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  // Direct File Uploader
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: "video" | "image") => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileUploading(type);
    setUploadProgress("Uploading file, please wait...");
    
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData
      });
      const json = await res.json();
      if (json.success) {
        setUploadProgress("Upload complete!");
        if (type === "video") {
          setProjectForm(prev => ({ ...prev, videoUrl: json.url }));
        } else {
          setProjectForm(prev => ({ ...prev, thumbnail: json.url }));
        }
        setTimeout(() => setFileUploading(null), 1000);
      } else {
        alert("Upload failed: " + json.error);
        setFileUploading(null);
      }
    } catch (err) {
      console.error("File upload error:", err);
      alert("Error occurred during file upload.");
      setFileUploading(null);
    }
  };

  // Projects CRUD operations
  const openAddProject = () => {
    setProjectForm({
      title: "",
      category: "car-delivery",
      orientation: "landscape",
      videoUrl: "",
      thumbnail: "",
      duration: "0:30",
      description: ""
    });
    setEditingProject(null);
    setVideoSourceType("url");
    setShowProjectModal(true);
  };

  const openEditProject = (proj: VideoProject) => {
    setProjectForm(proj);
    setEditingProject(proj);
    setVideoSourceType(proj.videoUrl.startsWith("/uploads/") ? "upload" : "url");
    setShowProjectModal(true);
  };

  const saveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const method = editingProject ? "PUT" : "POST";
      const payload = editingProject ? { id: editingProject.id, ...projectForm } : projectForm;

      const res = await fetch("/api/projects", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const json = await res.json();
      if (json.success) {
        setShowProjectModal(false);
        loadAllData();
      } else {
        alert("Failed to save project: " + json.error);
      }
    } catch (err) {
      alert("Failed to save project details.");
    }
  };

  const deleteProject = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project video?")) return;
    try {
      const res = await fetch(`/api/projects?id=${id}`, { method: "DELETE" });
      const json = await res.json();
      if (json.success) {
        loadAllData();
      } else {
        alert("Delete failed: " + json.error);
      }
    } catch (err) {
      alert("Failed to delete project.");
    }
  };

  // Packages CRUD operations
  const openAddPackage = () => {
    setPackageForm({
      name: "",
      price: "",
      billing: "per session",
      description: "",
      features: [""],
      badge: "Creative Shoot",
      buttonText: "Choose Package",
      isPopular: false
    });
    setEditingPackage(null);
    setShowPackageModal(true);
  };

  const openEditPackage = (pkg: Package) => {
    setPackageForm(pkg);
    setEditingPackage(pkg);
    setShowPackageModal(true);
  };

  const addFeatureInput = () => {
    setPackageForm(prev => ({ ...prev, features: [...(prev.features || []), ""] }));
  };

  const updateFeatureInput = (index: number, val: string) => {
    setPackageForm(prev => {
      const feats = [...(prev.features || [])];
      feats[index] = val;
      return { ...prev, features: feats };
    });
  };

  const removeFeatureInput = (index: number) => {
    setPackageForm(prev => {
      const feats = [...(prev.features || [])];
      feats.splice(index, 1);
      return { ...prev, features: feats };
    });
  };

  const savePackage = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const method = editingPackage ? "PUT" : "POST";
      const payload = editingPackage ? { id: editingPackage.id, ...packageForm } : packageForm;

      // Assign theme details based on package type
      const isPremium = packageForm.name?.toLowerCase().includes("premium");
      const isStandard = packageForm.name?.toLowerCase().includes("standard");

      const themeClass = isPremium 
        ? "border-purple-500/30 group-hover:border-purple-500/60 shadow-purple-500/5" 
        : isStandard 
          ? "border-cyan-500/30 group-hover:border-cyan-500/60 shadow-cyan-500/10 scale-100 md:scale-105"
          : "border-orange-500/30 group-hover:border-orange-500/60 shadow-orange-500/5";

      const btnColor = isPremium 
        ? "bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-95 shadow-purple-500/20"
        : isStandard
          ? "bg-gradient-to-r from-cyan-600 to-blue-600 hover:opacity-95 shadow-blue-500/20"
          : "bg-orange-600 hover:bg-orange-500 shadow-orange-600/20";

      const featureIconColor = isPremium ? "text-purple-400" : isStandard ? "text-cyan-400" : "text-orange-400";

      const finalPayload = {
        ...payload,
        themeClass,
        btnColor,
        featureIconColor
      };

      const res = await fetch("/api/packages", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalPayload)
      });
      const json = await res.json();
      if (json.success) {
        setShowPackageModal(false);
        loadAllData();
      } else {
        alert("Failed to save package: " + json.error);
      }
    } catch (err) {
      alert("Failed to save package details.");
    }
  };

  const deletePackage = async (id: string) => {
    if (!confirm("Are you sure you want to delete this pricing package?")) return;
    try {
      const res = await fetch(`/api/packages?id=${id}`, { method: "DELETE" });
      const json = await res.json();
      if (json.success) {
        loadAllData();
      } else {
        alert("Delete failed: " + json.error);
      }
    } catch (err) {
      alert("Failed to delete package.");
    }
  };

  const deleteBooking = async (id: string) => {
    if (!confirm("Are you sure you want to delete this booking request?")) return;
    try {
      const res = await fetch(`/api/bookings?id=${id}`, { method: "DELETE" });
      const json = await res.json();
      if (json.success) {
        loadAllData();
      } else {
        alert("Failed to remove booking: " + json.error);
      }
    } catch (err) {
      alert("Failed to delete booking.");
    }
  };

  const updateStatField = (index: number, field: "label" | "value", val: string) => {
    setStats(prev => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: val };
      return updated;
    });
  };

  const handleSaveStats = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/stats", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stats })
      });
      const json = await res.json();
      if (json.success) {
        alert("Agency stats updated successfully!");
        loadAllData();
      } else {
        alert("Failed to update stats: " + json.error);
      }
    } catch (err) {
      alert("Error occurred while saving stats.");
    }
  };

  if (authChecking) {
    return (
      <div className="min-h-screen bg-transparent text-white flex flex-col items-center justify-center select-none gap-4">
        <FaSync className="text-3xl text-cyan-400 animate-spin" />
        <span className="text-xs uppercase tracking-widest text-gray-400 font-extrabold">Verifying admin session...</span>
      </div>
    );
  }

  // --- LOGIN ROUTE SCREEN ---
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-transparent flex items-center justify-center px-4 relative overflow-hidden select-none">
        {/* Dynamic mesh glow background blobs */}
        <div className="absolute top-[10%] left-[-10%] w-[45vw] h-[45vw] rounded-full bg-purple-600/10 blur-[130px]" />
        <div className="absolute bottom-[10%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-cyan-600/10 blur-[130px]" />

        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md rounded-[32px] liquid-glass p-8 md:p-10 border border-white/10 shadow-2xl relative"
        >
          {/* Gloss overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none rounded-[32px]" />
          
          <div className="flex flex-col items-center justify-center mb-8 text-center">
            <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 shadow-md mb-4">
              <FaLock className="text-xl" />
            </div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">Admin Portal</h1>
            <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-extrabold text-cyan-400">SH Cinematic 07</p>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-5">
            {loginError && (
              <div className="bg-red-500/15 border border-red-500/30 rounded-2xl p-4 flex gap-3 text-xs text-red-400 font-semibold items-center">
                <FaExclamationTriangle className="shrink-0 text-md" />
                <span>{loginError}</span>
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                required
                className="bg-black/35 border border-white/10 rounded-2xl px-5 py-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
                className="bg-black/35 border border-white/10 rounded-2xl px-5 py-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>

            <button
              type="submit"
              className="mt-4 w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:opacity-95 text-white font-extrabold text-xs uppercase tracking-widest shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all"
            >
              Sign In
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  // --- ADMIN DASHBOARD SCREEN ---
  return (
    <div className="min-h-screen bg-transparent text-white py-28 px-4 md:px-12 select-none relative overflow-x-hidden">
      {/* Background glowing mesh */}
      <div className="absolute top-[10%] left-[-15%] w-[40vw] h-[40vw] rounded-full bg-purple-600/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-15%] w-[40vw] h-[40vw] rounded-full bg-cyan-600/5 blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto flex flex-col gap-8 z-10 relative">
        {/* Dashboard Header */}
        <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-6">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Studio Dashboard</h1>
            <p className="text-xs text-cyan-400 font-extrabold uppercase tracking-widest mt-1">
              Suraj Hapse Agency Manager
            </p>
          </div>
          
          <button
            onClick={handleLogout}
            className="px-5 py-2.5 rounded-2xl bg-white/5 border border-white/10 hover:bg-red-500/10 hover:border-red-500/20 hover:text-red-400 transition-all text-xs font-bold flex items-center gap-2"
          >
            <FaSignOutAlt />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Overview Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="rounded-3xl liquid-glass border border-white/10 p-5 flex items-center justify-between shadow-md">
            <div>
              <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider">Showcase Videos</span>
              <h2 className="text-3xl font-black mt-1 text-white">{projects.length}</h2>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shadow-sm">
              <FaVideo className="text-lg" />
            </div>
          </div>

          <div className="rounded-3xl liquid-glass border border-white/10 p-5 flex items-center justify-between shadow-md">
            <div>
              <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider">Client Bookings</span>
              <h2 className="text-3xl font-black mt-1 text-white">{bookings.length}</h2>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shadow-sm">
              <FaRegCalendarAlt className="text-lg" />
            </div>
          </div>

          <div className="rounded-3xl liquid-glass border border-white/10 p-5 flex items-center justify-between shadow-md">
            <div>
              <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider">Active Packages</span>
              <h2 className="text-3xl font-black mt-1 text-white">{packagesList.length}</h2>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 shadow-sm">
              <FaSuitcase className="text-lg" />
            </div>
          </div>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="flex bg-black/40 border border-white/10 p-1.5 rounded-2xl self-center md:self-start gap-1 backdrop-blur-md shadow-inner">
          <button
            onClick={() => setActiveTab("bookings")}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold tracking-wide uppercase transition-all duration-300 flex items-center gap-1.5 ${
              activeTab === "bookings"
                ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <FaRegCalendarAlt />
            <span>Bookings</span>
          </button>
          <button
            onClick={() => setActiveTab("projects")}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold tracking-wide uppercase transition-all duration-300 flex items-center gap-1.5 ${
              activeTab === "projects"
                ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <FaVideo />
            <span>Projects Grid</span>
          </button>
          <button
            onClick={() => setActiveTab("packages")}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold tracking-wide uppercase transition-all duration-300 flex items-center gap-1.5 ${
              activeTab === "packages"
                ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <FaSuitcase />
            <span>Packages</span>
          </button>
          <button
            onClick={() => setActiveTab("stats")}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold tracking-wide uppercase transition-all duration-300 flex items-center gap-1.5 ${
              activeTab === "stats"
                ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <FaUserGraduate />
            <span>Stats</span>
          </button>
        </div>

        {/* Data list view loader */}
        {dataLoading ? (
          <div className="h-60 rounded-3xl border border-white/5 liquid-glass flex flex-col items-center justify-center gap-3">
            <FaSync className="text-2xl text-cyan-400 animate-spin" />
            <span className="text-[10px] text-gray-400 uppercase tracking-widest font-extrabold">Loading data logs...</span>
          </div>
        ) : (
          <div className="w-full">
            {/* ==================== TAB 1: CLIENT BOOKINGS ==================== */}
            {activeTab === "bookings" && (
              <div className="rounded-[32px] border border-white/10 liquid-glass p-6 overflow-hidden shadow-2xl flex flex-col">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <FaRegCalendarAlt className="text-cyan-400" />
                  <span>Incoming Client Events</span>
                </h3>
                
                <div className="w-full overflow-x-auto">
                  {bookings.length > 0 ? (
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-white/10 text-gray-400 text-[10px] font-extrabold uppercase tracking-wider">
                          <th className="pb-3 px-4">Client</th>
                          <th className="pb-3 px-4">Shoot Category</th>
                          <th className="pb-3 px-4">Schedule Date & Time</th>
                          <th className="pb-3 px-4">Brief details</th>
                          <th className="pb-3 px-4 text-center">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bookings.map((book) => (
                          <tr key={book.id} className="border-b border-white/5 text-xs text-gray-300 hover:bg-white/[0.02] transition-colors">
                            <td className="py-4 px-4 font-bold text-white">
                              <div>{book.name}</div>
                              <div className="text-[10px] text-gray-400 font-medium mt-0.5">{book.contact}</div>
                            </td>
                            <td className="py-4 px-4 capitalize">
                              <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold ${
                                book.shootType === "photo" ? "bg-blue-500/10 border border-blue-500/20 text-blue-400" :
                                book.shootType === "video" ? "bg-purple-500/10 border border-purple-500/20 text-purple-400" :
                                book.shootType === "social" ? "bg-orange-500/10 border border-orange-500/20 text-orange-400" :
                                "bg-zinc-500/10 border border-zinc-500/20 text-zinc-400"
                              }`}>
                                {book.shootType}
                              </span>
                            </td>
                            <td className="py-4 px-4 font-bold text-cyan-300">
                              <div>{book.date}</div>
                              <div className="text-[9px] text-gray-400 font-medium mt-0.5">{book.time}</div>
                            </td>
                            <td className="py-4 px-4 max-w-[200px] truncate">{book.brief}</td>
                            <td className="py-4 px-4 text-center">
                              <button
                                onClick={() => deleteBooking(book.id)}
                                className="p-2.5 rounded-xl border border-white/5 bg-white/5 hover:bg-red-500/15 hover:border-red-500/30 hover:text-red-400 transition"
                                title="Delete Booking"
                              >
                                <FaTrash className="text-xs" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <div className="py-12 flex flex-col items-center justify-center text-gray-400 gap-2">
                      <FaCalendarCheck className="text-3xl text-gray-600" />
                      <span className="text-[10px] font-bold tracking-wider uppercase">No bookings requests received yet</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ==================== TAB 2: PROJECTS MANAGER ==================== */}
            {activeTab === "projects" && (
              <div className="flex flex-col gap-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <FaVideo className="text-purple-400" />
                    <span>Featured Shoot List</span>
                  </h3>
                  
                  <button
                    onClick={openAddProject}
                    className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-95 text-white font-extrabold text-xs flex items-center gap-2 shadow"
                  >
                    <FaPlusCircle />
                    <span>Add Project</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {projects.map((proj) => (
                    <div 
                      key={proj.id}
                      className="rounded-3xl border border-white/10 liquid-glass overflow-hidden shadow-xl flex flex-col justify-between"
                    >
                      <div className="relative aspect-video bg-black/40">
                        <img 
                          src={proj.thumbnail} 
                          alt={proj.title} 
                          className="w-full h-full object-cover select-none"
                        />
                        <span className="absolute bottom-2.5 right-2.5 bg-black/75 px-2 py-0.5 rounded text-[9px] font-extrabold text-white">
                          {proj.duration}
                        </span>
                        <span className="absolute top-2.5 left-2.5 bg-purple-500/80 px-2.5 py-0.5 rounded-full text-[8px] font-extrabold uppercase tracking-wide text-white">
                          {proj.orientation}
                        </span>
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                        <div>
                          <div className="text-[9px] text-cyan-400 font-extrabold uppercase tracking-wider">{proj.category.replace("-", " ")}</div>
                          <h4 className="font-bold text-white text-sm mt-0.5 truncate">{proj.title}</h4>
                          <p className="text-[10px] text-gray-400 line-clamp-2 mt-1">{proj.description}</p>
                        </div>

                        <div className="flex gap-2 border-t border-white/5 pt-3">
                          <button
                            onClick={() => openEditProject(proj)}
                            className="flex-1 py-2 rounded-xl bg-white/5 border border-white/10 text-[10px] font-extrabold uppercase text-gray-300 hover:bg-white/10 hover:text-white flex items-center justify-center gap-1.5"
                          >
                            <FaEdit />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => deleteProject(proj.id)}
                            className="py-2 px-3.5 rounded-xl border border-white/5 bg-white/5 hover:bg-red-500/15 hover:border-red-500/30 hover:text-red-400 transition"
                          >
                            <FaTrash className="text-xs" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ==================== TAB 3: PACKAGES EDITOR ==================== */}
            {activeTab === "packages" && (
              <div className="flex flex-col gap-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <FaFileInvoiceDollar className="text-orange-400" />
                    <span>Creative Packages Pricing</span>
                  </h3>
                  
                  <button
                    onClick={openAddPackage}
                    className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-95 text-white font-extrabold text-xs flex items-center gap-2 shadow"
                  >
                    <FaPlusCircle />
                    <span>Create Package</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {packagesList.map((pkg) => (
                    <div 
                      key={pkg.id}
                      className="rounded-[32px] border border-white/10 liquid-glass p-5 flex flex-col justify-between shadow-2xl relative"
                    >
                      <div>
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-[8px] bg-white/10 border border-white/5 px-2 py-0.5 rounded text-white font-extrabold tracking-wider uppercase">
                            {pkg.badge}
                          </span>
                          {pkg.isPopular && (
                            <span className="text-[8px] bg-cyan-500/25 border border-cyan-500/30 px-2 py-0.5 rounded text-cyan-300 font-extrabold tracking-wider uppercase">
                              Popular
                            </span>
                          )}
                        </div>

                        <h4 className="text-lg font-bold text-white">{pkg.name}</h4>
                        <div className="text-xl font-black text-cyan-300 mt-1 mb-2">{pkg.price}</div>
                        <p className="text-[10px] text-gray-400 mb-4">{pkg.description}</p>
                        
                        <ul className="space-y-1.5 border-t border-white/5 pt-3 mb-5">
                          {pkg.features.map((feat, i) => (
                            <li key={i} className="text-[10px] text-gray-300 list-disc list-inside truncate">{feat}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => openEditPackage(pkg)}
                          className="flex-1 py-2 rounded-xl bg-white/5 border border-white/10 text-[10px] font-extrabold uppercase text-gray-300 hover:bg-white/10 hover:text-white flex items-center justify-center gap-1.5"
                        >
                          <FaEdit />
                          <span>Edit Package</span>
                        </button>
                        <button
                          onClick={() => deletePackage(pkg.id)}
                          className="py-2 px-3 rounded-xl border border-white/5 bg-white/5 hover:bg-red-500/15 hover:border-red-500/30 hover:text-red-400 transition"
                        >
                          <FaTrash className="text-xs" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ==================== TAB 4: STATS MANAGER ==================== */}
            {activeTab === "stats" && (
              <div className="rounded-[32px] border border-white/10 liquid-glass p-6 md:p-8 overflow-hidden shadow-2xl flex flex-col gap-6">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <FaUserGraduate className="text-cyan-400" />
                    <span>Agency Counters & Achievements</span>
                  </h3>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                    Edit the statistics displayed on the website landing hero (e.g. Completed Shoots, Experience, Total Clients).
                  </p>
                </div>

                <form onSubmit={handleSaveStats} className="flex flex-col gap-6 max-w-2xl">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {stats.map((stat, idx) => (
                      <div key={stat.id} className="rounded-2xl bg-white/[0.02] border border-white/10 p-5 flex flex-col gap-4">
                        <span className="text-[10px] text-cyan-400 font-extrabold uppercase tracking-widest">
                          Stat Indicator #{idx + 1}
                        </span>

                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Stat Label</label>
                          <input
                            type="text"
                            required
                            value={stat.label}
                            onChange={(e) => updateStatField(idx, "label", e.target.value)}
                            placeholder="e.g. Completed Shoots"
                            className="bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Stat Value (e.g. 500+, 5+ Years)</label>
                          <input
                            type="text"
                            required
                            value={stat.value}
                            onChange={(e) => updateStatField(idx, "value", e.target.value)}
                            placeholder="e.g. 500+"
                            className="bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="submit"
                    className="py-3 px-6 rounded-2xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:opacity-95 text-white font-extrabold text-xs uppercase tracking-widest shadow shadow-blue-600/20 active:scale-[0.98] self-start"
                  >
                    Save Changes
                  </button>
                </form>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ==================== PROJECT EDIT MODAL ==================== */}
      <AnimatePresence>
        {showProjectModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-lg rounded-[32px] border border-white/15 liquid-glass-premium p-6 md:p-8 max-h-[90vh] overflow-y-auto flex flex-col justify-between relative shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setShowProjectModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition text-lg"
              >
                <FaTimesCircle />
              </button>

              <h3 className="text-xl font-bold text-white mb-6">
                {editingProject ? "Edit Showcase Video" : "Add Showcase Video"}
              </h3>

              <form onSubmit={saveProject} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Video Title *</label>
                  <input
                    type="text"
                    required
                    value={projectForm.title}
                    onChange={(e) => setProjectForm(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g. Mustang GT Delivery Film"
                    className="bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Niche Category *</label>
                    <select
                      value={projectForm.category}
                      onChange={(e: any) => setProjectForm(prev => ({ ...prev, category: e.target.value }))}
                      className="bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    >
                      <option value="car-delivery">🚗 Car Delivery</option>
                      <option value="wedding">💍 Wedding Shoot</option>
                      <option value="birthday">🎂 Birthday Shoot</option>
                      <option value="hotel-cafe">☕ Hotel & Cafe</option>
                      <option value="interior">🏠 Interior Design</option>
                      <option value="political">📢 Political Promo</option>
                      <option value="other">🌟 Others</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Orientation Layout *</label>
                    <select
                      value={projectForm.orientation}
                      onChange={(e: any) => setProjectForm(prev => ({ ...prev, orientation: e.target.value }))}
                      className="bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    >
                      <option value="landscape">🖥️ Landscape (16:9)</option>
                      <option value="portrait">📱 Portrait (9:16)</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Video Source Type *</label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-1.5 text-xs text-gray-300 cursor-pointer">
                      <input 
                        type="radio" 
                        name="videoSource" 
                        checked={videoSourceType === "url"}
                        onChange={() => setVideoSourceType("url")}
                      />
                      <span>Video Link (Google Drive / Reels / Pexels)</span>
                    </label>
                    <label className="flex items-center gap-1.5 text-xs text-gray-300 cursor-pointer">
                      <input 
                        type="radio" 
                        name="videoSource" 
                        checked={videoSourceType === "upload"}
                        onChange={() => setVideoSourceType("upload")}
                      />
                      <span>Direct Video Upload</span>
                    </label>
                  </div>
                </div>

                {videoSourceType === "url" ? (
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Video Stream URL *</label>
                    <input
                      type="url"
                      required
                      value={projectForm.videoUrl}
                      onChange={(e) => setProjectForm(prev => ({ ...prev, videoUrl: e.target.value }))}
                      placeholder="Paste drive / instagram / mixkit raw mp4 URL"
                      className="bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500 transition-colors"
                    />
                  </div>
                ) : (
                  <div className="flex flex-col gap-2 bg-black/20 border border-dashed border-white/10 rounded-xl p-4 items-center justify-center">
                    <FaCloudUploadAlt className="text-2xl text-cyan-400" />
                    <span className="text-[10px] text-gray-400 font-extrabold uppercase">Choose raw MP4 video file</span>
                    <input
                      type="file"
                      accept="video/*"
                      onChange={(e) => handleFileUpload(e, "video")}
                      className="text-xs text-gray-400 file:mr-4 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-[10px] file:font-bold file:bg-white/10 file:text-white file:hover:bg-white/20"
                    />
                    {fileUploading === "video" && <span className="text-[10px] text-cyan-400 font-semibold">{uploadProgress}</span>}
                    {projectForm.videoUrl && (
                      <span className="text-[10px] text-green-400 font-semibold truncate max-w-full">
                        Saved: {projectForm.videoUrl}
                      </span>
                    )}
                  </div>
                )}

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Thumbnail Image</label>
                  <div className="flex flex-col gap-2 bg-black/20 border border-dashed border-white/10 rounded-xl p-4 items-center justify-center">
                    <FaCloudUploadAlt className="text-2xl text-purple-400" />
                    <span className="text-[10px] text-gray-400 font-extrabold uppercase">Choose cover image / photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, "image")}
                      className="text-xs text-gray-400 file:mr-4 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-[10px] file:font-bold file:bg-white/10 file:text-white file:hover:bg-white/20"
                    />
                    {fileUploading === "image" && <span className="text-[10px] text-purple-400 font-semibold">{uploadProgress}</span>}
                    {projectForm.thumbnail && (
                      <span className="text-[10px] text-green-400 font-semibold truncate max-w-full">
                        Saved: {projectForm.thumbnail}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Duration Badge</label>
                    <input
                      type="text"
                      value={projectForm.duration}
                      onChange={(e) => setProjectForm(prev => ({ ...prev, duration: e.target.value }))}
                      placeholder="e.g. 1:15"
                      className="bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Extra File ID (Optional)</label>
                    <input
                      type="text"
                      disabled={!!editingProject}
                      value={projectForm.id || ""}
                      onChange={(e) => setProjectForm(prev => ({ ...prev, id: e.target.value }))}
                      placeholder="Auto generated if empty"
                      className="bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none disabled:opacity-50"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Short Description *</label>
                  <textarea
                    required
                    rows={3}
                    value={projectForm.description}
                    onChange={(e) => setProjectForm(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Provide a brief summary of color grading and camera features used..."
                    className="bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={fileUploading !== null}
                  className="mt-2 w-full py-3 rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 hover:opacity-95 text-white font-extrabold text-xs uppercase tracking-widest shadow active:scale-[0.98] disabled:opacity-50"
                >
                  Save Project Video
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ==================== PACKAGE EDIT MODAL ==================== */}
      <AnimatePresence>
        {showPackageModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-lg rounded-[32px] border border-white/15 liquid-glass-premium p-6 md:p-8 max-h-[90vh] overflow-y-auto flex flex-col justify-between relative shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setShowPackageModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition text-lg"
              >
                <FaTimesCircle />
              </button>

              <h3 className="text-xl font-bold text-white mb-6">
                {editingPackage ? "Edit Package Details" : "Create New Package"}
              </h3>

              <form onSubmit={savePackage} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Package Name *</label>
                  <input
                    type="text"
                    required
                    value={packageForm.name}
                    onChange={(e) => setPackageForm(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g. Standard Studio"
                    className="bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Pricing Price *</label>
                    <input
                      type="text"
                      required
                      value={packageForm.price}
                      onChange={(e) => setPackageForm(prev => ({ ...prev, price: e.target.value }))}
                      placeholder="e.g. ₹4,999"
                      className="bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Billing Cycle</label>
                    <input
                      type="text"
                      value={packageForm.billing}
                      onChange={(e) => setPackageForm(prev => ({ ...prev, billing: e.target.value }))}
                      placeholder="e.g. per session"
                      className="bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Badge Label</label>
                    <input
                      type="text"
                      value={packageForm.badge}
                      onChange={(e) => setPackageForm(prev => ({ ...prev, badge: e.target.value }))}
                      placeholder="e.g. Popular choice"
                      className="bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div className="flex items-center mt-5 gap-2">
                    <input
                      type="checkbox"
                      id="isPopular"
                      checked={packageForm.isPopular}
                      onChange={(e) => setPackageForm(prev => ({ ...prev, isPopular: e.target.checked }))}
                      className="w-4 h-4 rounded border-gray-300 text-cyan-500 focus:ring-cyan-500 bg-black"
                    />
                    <label htmlFor="isPopular" className="text-xs text-gray-300 font-semibold cursor-pointer">
                      Highlight as Popular
                    </label>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Package Description</label>
                  <input
                    type="text"
                    value={packageForm.description}
                    onChange={(e) => setPackageForm(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Brief description of who this shoot is perfect for..."
                    className="bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide flex justify-between items-center">
                    <span>Included Features *</span>
                    <button
                      type="button"
                      onClick={addFeatureInput}
                      className="text-cyan-400 hover:text-cyan-300 text-xs font-bold flex items-center gap-1"
                    >
                      <FaPlusCircle />
                      <span>Add line</span>
                    </button>
                  </label>

                  <div className="flex flex-col gap-2 max-h-[160px] overflow-y-auto pr-1">
                    {packageForm.features?.map((feat, i) => (
                      <div key={i} className="flex gap-2 items-center">
                        <input
                          type="text"
                          required
                          value={feat}
                          onChange={(e) => updateFeatureInput(i, e.target.value)}
                          placeholder="e.g. 2 Hour Professional Shoot"
                          className="flex-1 bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                        />
                        {packageForm.features!.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeFeatureInput(i)}
                            className="p-2 text-red-400 hover:text-red-300 text-sm"
                          >
                            <FaTrash />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-2">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Button Text</label>
                    <input
                      type="text"
                      value={packageForm.buttonText}
                      onChange={(e) => setPackageForm(prev => ({ ...prev, buttonText: e.target.value }))}
                      placeholder="e.g. Choose Standard"
                      className="bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Unique Package ID</label>
                    <input
                      type="text"
                      disabled={!!editingPackage}
                      value={packageForm.id || ""}
                      onChange={(e) => setPackageForm(prev => ({ ...prev, id: e.target.value }))}
                      placeholder="e.g. pkg-standard (auto-generated if empty)"
                      className="bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none disabled:opacity-50"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full py-3 rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 hover:opacity-95 text-white font-extrabold text-xs uppercase tracking-widest shadow active:scale-[0.98]"
                >
                  Save Package Pricing
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
