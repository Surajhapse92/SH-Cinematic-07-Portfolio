"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaSlidersH, FaFilm, FaTv } from "react-icons/fa";

const SCENES = [
  {
    id: "mountain",
    name: "🌄 Golden Hour Peak",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&auto=format&fit=crop",
    desc: "Sony FX3 | S-Log3 RAW vs warm sunset film LUT curve.",
    beforeFilter: "saturate(0.3) contrast(0.55) brightness(1.25) sepia(0.05)",
    afterFilter: "saturate(1.25) contrast(1.1) brightness(0.95) sepia(0.08)",
  },
  {
    id: "cyberpunk",
    name: "🌃 Neo-Tokyo Night",
    image: "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=1200&auto=format&fit=crop",
    desc: "RED Komodo | 10-bit raw vs high-contrast cyan/teal & neon orange grade.",
    beforeFilter: "saturate(0.35) contrast(0.5) brightness(1.2)",
    afterFilter: "saturate(1.4) contrast(1.2) brightness(0.9) hue-rotate(-15deg)",
  },
  {
    id: "nature",
    name: "🌲 Mystic Woods",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&auto=format&fit=crop",
    desc: "ARRI Alexa Mini | Flat log-C vs deep organic emerald forest grading.",
    beforeFilter: "saturate(0.25) contrast(0.6) brightness(1.3) sepia(0.02)",
    afterFilter: "saturate(1.2) contrast(1.15) brightness(0.95) hue-rotate(10deg)",
  }
];

export const Encryption = () => {
  const [selectedScene, setSelectedScene] = useState(SCENES[0]);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      handleMove(e.clientX);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging) return;
      if (e.touches[0]) {
        handleMove(e.touches[0].clientX);
      }
    };

    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove, { passive: true });
      window.addEventListener("touchend", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  return (
    <section
      id="color-grading"
      className="flex flex-col items-center justify-center py-20 relative w-full overflow-hidden select-none"
    >
      {/* Background Liquid blobs */}
      <div className="absolute top-[10%] left-[-15%] w-[40vw] h-[40vw] rounded-full bg-purple-600/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-15%] w-[40vw] h-[40vw] rounded-full bg-cyan-600/10 blur-[130px] pointer-events-none" />

      {/* Header */}
      <div className="w-full flex flex-col items-center justify-center mb-12 px-4 text-center z-10">
        <span className="px-3.5 py-1 rounded-full border border-cyan-500/20 bg-cyan-500/10 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 text-xs font-extrabold uppercase tracking-widest">
          Color Science
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-4 tracking-tight">
          Cinematic Color Grading Suite
        </h2>
        <p className="cursive text-base md:text-lg text-gray-300 mt-2 max-w-lg">
          Drag the slider to see the dramatic transition from flat RAW/Log camera footage to rich 10-bit color grading.
        </p>
      </div>

      <div className="w-full max-w-4xl px-6 z-10 flex flex-col gap-6 items-center">
        {/* Interactive Monitor container */}
        <div 
          className="w-full rounded-[32px] liquid-glass-premium border border-white/10 p-4 md:p-6 shadow-2xl relative overflow-hidden flex flex-col gap-4"
        >
          {/* Monitor Topbar */}
          <div className="flex justify-between items-center text-[10px] text-gray-400 font-extrabold uppercase tracking-widest border-b border-white/5 pb-3 px-2">
            <span className="flex items-center gap-1.5">
              <FaTv className="text-cyan-400 text-xs" />
              <span>Resolve HDR monitor</span>
            </span>
            <span className="text-white px-2 py-0.5 rounded bg-white/5 border border-white/5">
              Input: Log-C/S-Log3
            </span>
            <span className="text-cyan-400 animate-pulse">
              ● REC 709 OUT
            </span>
          </div>

          {/* Slider viewport */}
          <div
            ref={containerRef}
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
            className="w-full aspect-video rounded-2xl overflow-hidden relative cursor-ew-resize border border-white/5 select-none"
          >
            {/* Graded Image (Background) */}
            <img
              src={selectedScene.image}
              alt="Graded"
              style={{ filter: selectedScene.afterFilter }}
              className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
              draggable={false}
            />

            {/* RAW / Log Image (Clipped Overlay) */}
            <div
              style={{
                clipPath: `inset(0px ${100 - sliderPosition}% 0px 0px)`
              }}
              className="absolute inset-0 w-full h-full pointer-events-none select-none"
            >
              <img
                src={selectedScene.image}
                alt="RAW Log"
                style={{ filter: selectedScene.beforeFilter }}
                className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
                draggable={false}
              />
            </div>

            {/* Labels overlay */}
            <div className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-black/60 border border-white/10 text-[9px] font-extrabold uppercase text-gray-400 tracking-wider backdrop-blur-md">
              RAW / LOG
            </div>
            <div className="absolute top-4 right-4 z-20 px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-[9px] font-extrabold uppercase text-cyan-400 tracking-wider backdrop-blur-md">
              10-bit GRADED
            </div>

            {/* Glowing vertical slider bar */}
            <div
              style={{ left: `${sliderPosition}%` }}
              className="absolute top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-cyan-400 to-purple-500 shadow-[0_0_12px_rgba(6,182,212,0.8)] pointer-events-none z-30"
            >
              {/* Slider head handle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/80 border border-white/10 flex items-center justify-center text-white shadow-2xl backdrop-blur-md transition-transform duration-200 hover:scale-110 active:scale-95 pointer-events-auto">
                <FaSlidersH className="text-cyan-400 text-xs" />
              </div>
            </div>
          </div>

          {/* Description below image */}
          <div className="px-2 pt-2 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
            <div>
              <span className="text-[9px] text-gray-400 font-extrabold uppercase tracking-wider block">Active Profile</span>
              <p className="text-xs md:text-sm text-gray-200 font-bold mt-0.5">
                {selectedScene.desc}
              </p>
            </div>
            <span className="text-[10px] text-cyan-400 font-extrabold uppercase tracking-widest bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/15">
              Slider: {Math.round(sliderPosition)}%
            </span>
          </div>
        </div>

        {/* Scene Selector buttons */}
        <div className="flex flex-wrap justify-center gap-3 mt-4">
          {SCENES.map((scene) => (
            <button
              key={scene.id}
              onClick={() => {
                setSelectedScene(scene);
                setSliderPosition(50); // reset slider to center on change
              }}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition duration-300 relative border ${
                selectedScene.id === scene.id
                  ? "bg-white/10 text-white border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.25)]"
                  : "bg-white/5 text-gray-400 border-white/5 hover:bg-white/10 hover:text-white"
              }`}
            >
              {scene.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
