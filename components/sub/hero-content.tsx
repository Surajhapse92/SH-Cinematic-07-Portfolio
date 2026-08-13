'use client';

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SparklesIcon, CalendarIcon, HeartIcon } from "@heroicons/react/24/solid";
import { FaPlay, FaCamera, FaChartLine, FaVolumeUp, FaPhoneAlt, FaWhatsapp, FaInstagram } from "react-icons/fa";
import Link from "next/link";
import { slideInFromLeft, slideInFromTop } from "@/lib/motion";

const albumImages = [
  "/projects/project-1.png",
  "/projects/project-2.png",
  "/projects/project-3.png",
];

export const HeroContent = () => {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [stats, setStats] = useState([
    { id: "stat-1", label: "Experience", value: "5+ Years" },
    { id: "stat-2", label: "Completed Shoots", value: "500+" },
    { id: "stat-3", label: "Happy Clients", value: "150+" },
    { id: "stat-4", label: "Success Rate", value: "99%" }
  ]);

  // Fetch stats from API on mount
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/stats");
        const json = await res.json();
        if (json.success && json.data && json.data.length > 0) {
          setStats(json.data);
        }
      } catch (err) {
        console.error("Failed to load agency stats, using fallback:", err);
      }
    };
    fetchStats();
  }, []);

  // Auto slide for iOS Album Widget
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImgIndex((prev) => (prev + 1) % albumImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col lg:flex-row items-center justify-between px-6 md:px-20 mt-28 md:mt-40 w-full z-20 gap-12">
      {/* Left Column: Heading and description */}
      <div className="h-full w-full lg:max-w-[50%] flex flex-col gap-5 justify-center text-start">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-[12px] border border-[#7042f88b] opacity-[0.9] flex items-center bg-black/30 backdrop-blur-md"
        >
          <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5 animate-pulse" />
          <span className="Welcome-text text-[13px] font-bold tracking-wider">
            SH CINEMATIC 07 • CREATIVE AGENCY
          </span>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-4 mt-2 text-4xl md:text-6xl font-extrabold text-white leading-tight"
        >
          <span>
            We create
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400">
              Cinematic Magic
            </span>
            for your brand.
          </span>
        </motion.div>

        <motion.p
          initial="hidden"
          animate="visible"
          variants={slideInFromLeft(0.8)}
          className="text-base md:text-lg text-gray-300 my-4 max-w-[550px] leading-relaxed"
        >
          Premium photography, high-retention cinematic reels, social media growth management, and full-service shoots in Pune & Ahilyanagar. We bring stories to life.
        </motion.p>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={slideInFromLeft(1)}
          className="flex flex-wrap gap-4 mt-2"
        >
          <Link
            href="#booking"
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 hover:opacity-95 text-white font-bold text-sm shadow-lg shadow-purple-500/20 active:scale-95 transition-all text-center"
          >
            Start Project
          </Link>
          <Link
            href="#gallery"
            className="px-6 py-3 rounded-2xl liquid-glass hover:bg-white/10 text-white font-semibold text-sm border border-white/10 active:scale-95 transition-all text-center"
          >
            Explore Work
          </Link>
        </motion.div>

        {/* Dynamic Agency Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-[550px]"
        >
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col">
              <span className="text-xl md:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 select-none">
                {stat.value}
              </span>
              <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider mt-1 select-none">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Right Column: iOS Widget Screen mockup */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="w-full lg:max-w-[45%] flex justify-center items-center"
      >
        {/* iOS Mock Screen grid */}
        <div className="w-full max-w-[460px] grid grid-cols-2 gap-4 p-4 rounded-[40px] bg-black/20 border border-white/5 shadow-3xl backdrop-blur-sm relative">
          
          {/* Decorative Notch */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-4 bg-black rounded-full border border-white/5 z-30" />
          
          {/* Widget 1: Photos Album Widget (2x2) */}
          <div className="col-span-2 aspect-video md:h-52 rounded-[28px] overflow-hidden relative liquid-glass border border-white/15 shadow-xl group">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentImgIndex}
                src={albumImages[currentImgIndex]}
                alt="Cinematic showcase"
                className="absolute inset-0 w-full h-full object-cover rounded-[28px] transition-all duration-700"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              />
            </AnimatePresence>
            
            {/* Widget Glass Overlay details */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4">
              <span className="text-[10px] text-white/50 font-bold uppercase tracking-widest">Featured Shoot</span>
              <span className="text-sm font-extrabold text-white drop-shadow">Suraj Hapse Projects</span>
            </div>
            <span className="absolute top-3 right-3 text-[10px] bg-black/60 backdrop-blur px-2 py-0.5 rounded-full text-white font-bold tracking-wider">
              ALBUM
            </span>
          </div>

          {/* Widget 2: Camera Viewfinder / Live Feed (1x1) */}
          <div className="aspect-square rounded-[28px] relative liquid-glass border border-white/10 overflow-hidden flex flex-col justify-between p-3.5 shadow-xl group">
            {/* Background Camera Frame look */}
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/40 via-black/80 to-cyan-950/30 -z-10" />
            
            {/* Camera Overlay Details */}
            <div className="flex justify-between items-center text-[8px] text-red-500 font-bold tracking-widest">
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping" />
                <span>REC</span>
              </div>
              <span className="text-white/60">4K HDR</span>
            </div>

            {/* Simulated Lens Aperture Ring */}
            <div className="w-16 h-16 rounded-full border-2 border-dashed border-white/20 flex items-center justify-center m-auto relative animate-spin-slow">
              <FaCamera className="text-white/40 text-xl" />
            </div>

            <div className="text-[9px] text-white/70 font-semibold flex justify-between">
              <span>F/1.8</span>
              <span>ISO 200</span>
              <span>1/250s</span>
            </div>
          </div>

          {/* Widget 3: Agency Performance Activity Ring (1x1) */}
          <div className="aspect-square rounded-[28px] liquid-glass border border-white/10 p-4 shadow-xl flex flex-col justify-between">
            <div className="flex justify-between items-center">
              <span className="text-[10px] text-white/60 font-bold uppercase tracking-wider">Growth</span>
              <FaChartLine className="text-cyan-400 text-xs" />
            </div>
            
            {/* Mini Progress Circle */}
            <div className="relative w-16 h-16 m-auto flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="32" cy="32" r="26" stroke="currentColor" className="text-white/5" strokeWidth="6" fill="transparent" />
                <circle cx="32" cy="32" r="26" stroke="currentColor" className="text-purple-500" strokeWidth="6" fill="transparent"
                  strokeDasharray={2 * Math.PI * 26}
                  strokeDashoffset={2 * Math.PI * 26 * (1 - 0.95)}
                />
                <circle cx="32" cy="32" r="20" stroke="currentColor" className="text-white/5" strokeWidth="5" fill="transparent" />
                <circle cx="32" cy="32" r="20" stroke="currentColor" className="text-cyan-400" strokeWidth="5" fill="transparent"
                  strokeDasharray={2 * Math.PI * 20}
                  strokeDashoffset={2 * Math.PI * 20 * (1 - 0.85)}
                />
              </svg>
              <div className="absolute text-[10px] font-extrabold text-white">95%</div>
            </div>

            <div className="text-[9px] text-white/70 text-center font-medium">
              Social Media Engagement
            </div>
          </div>

          {/* Widget 4: iOS FaceTime & Direct Call Widget (2x1) */}
          <div className="col-span-2 rounded-[28px] relative liquid-glass border border-white/15 p-4 shadow-xl flex items-center justify-between overflow-hidden group">
            {/* Call Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/20 via-black/80 to-green-950/10 -z-10" />
            
            <div className="flex flex-col justify-center gap-0.5 z-10">
              <span className="text-[9px] text-green-400 font-extrabold uppercase tracking-widest">FaceTime / Call</span>
              <span className="text-xs font-bold text-white">Connect Instantly</span>
            </div>

            <div className="flex gap-2.5 z-10">
              {/* Voice Call */}
              <a
                href="tel:+919322037828"
                className="w-11 h-11 rounded-full bg-green-600 hover:bg-green-500 text-white flex items-center justify-center shadow-lg hover:shadow-green-500/20 active:scale-90 transition-all border border-green-400/20"
                title="Voice Call"
              >
                <FaPhoneAlt className="text-sm" />
              </a>

              {/* WhatsApp Chat */}
              <a
                href="https://wa.me/919322037828?text=Hi%20Suraj,%20I%20saw%20your%20portfolio%20and%20want%20to%20book%20a%20shoot!"
                target="_blank"
                rel="noreferrer noopener"
                className="w-11 h-11 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-lg hover:shadow-emerald-500/20 active:scale-90 transition-all border border-emerald-400/20"
                title="WhatsApp Chat"
              >
                <FaWhatsapp className="text-lg" />
              </a>

              {/* Instagram DM */}
              <a
                href="https://instagram.com/sh_cinematic_07"
                target="_blank"
                rel="noreferrer noopener"
                className="w-11 h-11 rounded-full bg-gradient-to-tr from-pink-600 to-orange-500 hover:opacity-95 text-white flex items-center justify-center shadow-lg hover:shadow-pink-500/20 active:scale-90 transition-all border border-white/10"
                title="Instagram DM"
              >
                <FaInstagram className="text-base" />
              </a>
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
};
