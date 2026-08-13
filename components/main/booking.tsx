'use client';

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaCalendarCheck, 
  FaCamera, 
  FaVideo, 
  FaShareAlt, 
  FaInfoCircle, 
  FaPlusCircle, 
  FaCheckCircle 
} from "react-icons/fa";

type ShootType = "photo" | "video" | "social" | "other";

export const Booking = () => {
  const [shootType, setShootType] = useState<ShootType>("photo");
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    date: "",
    time: "",
    brief: "",
  });
  const [showNotification, setShowNotification] = useState(false);

  // Check off lists for iOS Reminders mockup
  const checklistItems = [
    { id: "type", text: "Select Shoot Category", isDone: !!shootType },
    { id: "personal", text: "Enter Name & Contact details", isDone: !!formData.name && !!formData.contact },
    { id: "datetime", text: "Schedule Date & Time slot", isDone: !!formData.date && !!formData.time },
    { id: "brief", text: "Write creative Brief / shoot details", isDone: !!formData.brief },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.contact || !formData.date || !formData.time) {
      alert("Please fill in the required fields.");
      return;
    }

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          shootType,
        }),
      });

      const json = await res.json();
      
      if (json.success) {
        // Trigger iOS Notification mock
        setShowNotification(true);
        setTimeout(() => {
          setShowNotification(false);
        }, 4500);

        // Reset Form
        setFormData({
          name: "",
          contact: "",
          date: "",
          time: "",
          brief: "",
        });
      } else {
        alert("Failed to submit booking: " + (json.error || "Unknown error"));
      }
    } catch (err) {
      console.error("Error submitting booking request:", err);
      alert("Failed to connect to the server. Please try again.");
    }
  };

  return (
    <section
      id="booking"
      className="flex flex-col items-center justify-center py-20 w-full relative"
    >
      <h2 className="text-[32px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 mb-2 drop-shadow-lg text-center select-none">
        Booking Studio
      </h2>
      <p className="text-sm md:text-base text-gray-300 mb-16 text-center max-w-lg px-4 leading-relaxed font-semibold">
        Request a shoot or consultation. Styled like the iOS Reminders & Calendar.
      </p>

      {/* iOS Reminders Mockup App Container */}
      <div className="w-full max-w-[800px] px-4 md:px-6 z-20 flex flex-col md:flex-row gap-6 items-stretch">
        
        {/* Left Sidebar: iOS Reminders Categories List */}
        <div className="w-full md:w-[260px] rounded-[32px] liquid-glass border border-white/10 p-5 flex flex-col gap-4 shadow-xl">
          <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest border-b border-white/5 pb-2">
            Reminders Lists
          </span>
          
          {/* Category Tabs */}
          <div className="flex flex-col gap-2">
            <ReminderListTab
              active={shootType === "photo"}
              onClick={() => setShootType("photo")}
              icon={FaCamera}
              label="Photography"
              color="bg-blue-500"
              count={5}
            />
            <ReminderListTab
              active={shootType === "video"}
              onClick={() => setShootType("video")}
              icon={FaVideo}
              label="Cinematography"
              color="bg-purple-500"
              count={8}
            />
            <ReminderListTab
              active={shootType === "social"}
              onClick={() => setShootType("social")}
              icon={FaShareAlt}
              label="Social Media Ad"
              color="bg-orange-500"
              count={3}
            />
            <ReminderListTab
              active={shootType === "other"}
              onClick={() => setShootType("other")}
              icon={FaInfoCircle}
              label="Other Enquiry"
              color="bg-zinc-500"
              count={2}
            />
          </div>

          {/* Checklist widgets below */}
          <div className="flex-1 mt-6 pt-4 border-t border-white/5 flex flex-col gap-3">
            <span className="text-[9px] text-gray-400 font-extrabold uppercase tracking-widest">
              Booking Steps
            </span>
            <div className="flex flex-col gap-2">
              {checklistItems.map((item) => (
                <div key={item.id} className="flex items-center gap-2 text-xs">
                  <FaCheckCircle 
                    className={`shrink-0 transition-colors ${
                      item.isDone ? "text-green-400" : "text-white/10"
                    }`} 
                  />
                  <span className={item.isDone ? "text-gray-300 line-through decoration-white/20" : "text-gray-400 font-semibold"}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel: Calendar Form */}
        <div className="flex-1 rounded-[32px] liquid-glass-premium border border-white/15 p-6 md:p-8 flex flex-col justify-between shadow-xl">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Header info */}
            <div className="flex justify-between items-center border-b border-white/5 pb-3">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <FaCalendarCheck className="text-purple-400" />
                <span>New Event Request</span>
              </h3>
              <span className="text-[10px] text-purple-400 font-extrabold uppercase bg-purple-500/10 border border-purple-500/20 px-2.5 py-1 rounded-full shadow-sm select-none">
                {shootType === "photo" ? "Photo Shoot" : shootType === "video" ? "Cinema Shoot" : shootType === "social" ? "SMM Campaign" : "Shoot Inquiry"}
              </span>
            </div>

            {/* Form Inputs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Client Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. Amit Sharma"
                  required
                  className="bg-black/35 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>
              
              {/* Contact details */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Contact No / Email *</label>
                <input
                  type="text"
                  name="contact"
                  value={formData.contact}
                  onChange={handleInputChange}
                  placeholder="e.g. +91 98765 43210"
                  required
                  className="bg-black/35 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              {/* Date */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Select Shoot Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                  className="bg-black/35 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              {/* Time */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Select Time Slot *</label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleInputChange}
                  required
                  className="bg-black/35 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              {/* Brief details */}
              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Creative Brief / Description *</label>
                <textarea
                  name="brief"
                  value={formData.brief}
                  onChange={handleInputChange}
                  placeholder="Tell us about the shoot location, concept, aesthetic, or agency requirement..."
                  required
                  rows={4}
                  className="bg-black/35 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="mt-2 w-full py-3 rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 hover:opacity-95 text-white font-extrabold text-xs md:text-sm shadow-md active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <FaPlusCircle />
              <span>Schedule Event Request</span>
            </button>
          </form>
        </div>

      </div>

      {/* iOS style Push Notification Success Alert */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: -80, x: "-50%", scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -80, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm rounded-[22px] bg-black/80 backdrop-blur-xl border border-white/10 px-4 py-3 flex gap-3 shadow-2xl items-center pointer-events-auto"
          >
            {/* Notification App Icon */}
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-white text-[10px] font-extrabold shadow shadow-purple-500/20 shrink-0">
              SH
            </div>

            {/* Notification Content */}
            <div className="flex-1 flex flex-col justify-center gap-0.5">
              <div className="flex justify-between items-center text-[10px] text-white/50 font-bold uppercase tracking-wider">
                <span>Reminders</span>
                <span>now</span>
              </div>
              <h4 className="text-xs font-bold text-white">Event Request Scheduled!</h4>
              <p className="text-[10px] text-gray-300 font-medium">
                Your shoot request for {shootType === "photo" ? "Photography" : shootType === "video" ? "Cinematography" : "Campaign"} was successfully added. We&apos;ll text you back shortly!
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

// Subcomponent for Sidebar Lists
type ReminderListTabProps = {
  active: boolean;
  onClick: () => void;
  icon: any;
  label: string;
  color: string;
  count: number;
};

const ReminderListTab = ({ active, onClick, icon: Icon, label, color, count }: ReminderListTabProps) => {
  return (
    <button
      onClick={onClick}
      type="button"
      className={`w-full px-3 py-2.5 rounded-xl flex items-center justify-between transition-all select-none border ${
        active 
          ? "bg-white/10 border-white/10 text-white shadow-sm" 
          : "bg-transparent border-transparent text-gray-400 hover:bg-white/5 hover:text-white"
      }`}
    >
      <div className="flex items-center gap-3">
        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs ${color} relative overflow-hidden shadow`}>
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-transparent opacity-80" />
          <Icon className="text-xs relative z-10" />
        </div>
        <span className="text-xs font-bold tracking-wide">{label}</span>
      </div>
      <span className="text-[10px] font-bold text-gray-500 bg-white/5 border border-white/5 px-2 py-0.5 rounded-full select-none">
        {count}
      </span>
    </button>
  );
};
