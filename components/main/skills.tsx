'use client';

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";


type SkillNode = {
  readonly id: string;
  readonly name: string;
  readonly src: string;
  readonly angle: number; // in degrees
  readonly orbit: "inner" | "outer";
  readonly percent: number;
  readonly color: string;
  readonly description: string;
  readonly usage: string;
};

// 10 photo/video editing skills distributed evenly (36 degree increments) to avoid overlap
const orbitSkills: readonly SkillNode[] = [
  {
    id: "ps",
    name: "Adobe Photoshop",
    src: "ps.png",
    angle: 0,
    orbit: "outer",
    percent: 94,
    color: "from-blue-600 to-cyan-700",
    description: "Digital Manipulation & Retouching",
    usage: "Used for advanced skin retouching, thumbnail design, social media campaign posters, complex composite edits, and digital assets.",
  },
  {
    id: "lr",
    name: "Adobe Lightroom",
    src: "lightroom.png",
    angle: 36,
    orbit: "inner",
    percent: 96,
    color: "from-cyan-500 to-blue-500",
    description: "Cinematic Color Grading & RAW Editing",
    usage: "Our primary tool for RAW photo enhancements, tone curve adjustments, selective color grading, and styling professional photography sets.",
  },
  {
    id: "illustrator",
    name: "Adobe Illustrator",
    src: "illustrator.svg",
    angle: 72,
    orbit: "outer",
    percent: 88,
    color: "from-amber-600 to-orange-700",
    description: "Vector Graphic Layouts & Brand Logos",
    usage: "Used for creating vector-based brand guidelines, custom camera watermarks, team logos, and digital asset illustration.",
  },
  {
    id: "davinci",
    name: "DaVinci Resolve",
    src: "davinci.svg",
    angle: 108,
    orbit: "inner",
    percent: 95,
    color: "from-red-500 via-green-500 to-blue-500",
    description: "Hollywood-Grade Color Grading & Correction",
    usage: "Used for professional node-based color grading, narrative film emulation, HDR scope tracking, and mastering cinematic look-up tables (LUTs).",
  },
  {
    id: "fcp",
    name: "Final Cut Pro",
    src: "fcp.png",
    angle: 144,
    orbit: "outer",
    percent: 90,
    color: "from-yellow-400 via-pink-500 to-purple-600",
    description: "Fast-Turnaround Video Editing",
    usage: "Used for quick reel compilation, storyboarding vlogs, applying raw color profiles, and generating fast social media campaign exports.",
  },
  {
    id: "pr",
    name: "Adobe Premiere Pro",
    src: "premiere-pro.png",
    angle: 180,
    orbit: "outer",
    percent: 98,
    color: "from-purple-600 to-indigo-700",
    description: "Cinematic Video Assembly & Sound Syncing",
    usage: "Our primary tool for high-end cinematic videos, transition matching, multi-cam editing, audio leveling, sound FX layout, and exporting in 4K HDR.",
  },
  {
    id: "capcut",
    name: "CapCut Pro",
    src: "capcut.svg",
    angle: 216,
    orbit: "inner",
    percent: 92,
    color: "from-zinc-800 to-zinc-950",
    description: "Dynamic Mobile Reels & Fast Cuts",
    usage: "Used for matching fast mobile trends, auto-generating voice captions, adding trendy transition filters, and creating quick delivery content.",
  },
  {
    id: "ae",
    name: "Adobe After Effects",
    src: "after-effects.png",
    angle: 252,
    orbit: "outer",
    percent: 92,
    color: "from-indigo-600 to-purple-800",
    description: "Visual Effects (VFX) & Motion Design",
    usage: "Used for 3D camera tracking, green-screen compositing, custom typography animations, visual elements, and dynamic cinematic intros.",
  },
  {
    id: "canva",
    name: "Canva Studio",
    src: "canva.svg",
    angle: 288,
    orbit: "inner",
    percent: 85,
    color: "from-teal-400 to-indigo-600",
    description: "Quick Social Media Creative Graphics",
    usage: "Used for rapidly building post layout templates, graphic drafts for client feedback, and organizing marketing collateral for campaigns.",
  },
  {
    id: "figma",
    name: "Figma Studio",
    src: "figma.png",
    angle: 324,
    orbit: "inner",
    percent: 86,
    color: "from-orange-500 to-pink-600",
    description: "Agency Feed Planning & Visual Moodboards",
    usage: "Used for planning grid aesthetics for client Instagram handles, design moodboarding, and creative visual collaboration.",
  },
] as const;

export const Skills = () => {
  const [selectedSkill, setSelectedSkill] = useState<SkillNode>(orbitSkills[5]);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section
      id="about-me"
      className="flex flex-col items-center justify-center py-20 relative overflow-hidden w-full min-h-screen select-none"
    >
      {/* Dynamic styling for orbit animations */}
      <style jsx global>{`
        @keyframes orbit-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes orbit-counter-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-orbit {
          animation: orbit-rotate 50s linear infinite;
        }
        .animate-counter-orbit {
          animation: orbit-counter-rotate 50s linear infinite;
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .pause-animation {
          animation-play-state: paused !important;
        }
        .orbit-node-inner {
          --r: 185px;
        }
        .orbit-node-outer {
          --r: 280px;
        }
        @media (max-width: 1024px) {
          .orbit-node-inner {
            --r: 140px;
          }
          .orbit-node-outer {
            --r: 210px;
          }
        }
        @media (max-width: 768px) {
          .orbit-node-inner {
            --r: 110px;
          }
          .orbit-node-outer {
            --r: 165px;
          }
        }
        @media (max-width: 480px) {
          .orbit-node-inner {
            --r: 85px;
          }
          .orbit-node-outer {
            --r: 130px;
          }
        }
      `}</style>

      {/* Background Liquid blobs */}
      <div className="absolute top-[20%] left-[-10%] w-[35vw] h-[35vw] rounded-full bg-cyan-600/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-purple-600/10 blur-[130px] pointer-events-none" />

      {/* Header title */}
      <div className="w-full flex flex-col items-center justify-center mb-14 px-4 text-center z-10">
        <span className="px-3.5 py-1 rounded-full border border-purple-500/20 bg-purple-500/10 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 text-xs font-extrabold uppercase tracking-widest">
          Editing Studio
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-4 tracking-tight">
          Creative Editing Suite
        </h2>
        <p className="cursive text-base md:text-lg text-gray-300 mt-2 max-w-md">
          Crafting stories and color-grading raw files using top production tools.
        </p>
      </div>

      {/* Symmetrical Side-by-Side Layout */}
      <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20 w-full max-w-6xl px-6 z-20">
        
        {/* Left: Constellation Circle */}
        <div className="relative w-[310px] h-[310px] sm:w-[380px] sm:h-[380px] md:w-[480px] md:h-[480px] flex items-center justify-center shrink-0">
          
          {/* Inner orbit guide ring */}
          <div className="absolute w-[60%] h-[60%] rounded-full border border-white/5 pointer-events-none" />
          
          {/* Outer orbit guide ring */}
          <div className="absolute w-[90%] h-[90%] rounded-full border border-white/5 pointer-events-none border-dashed" />

          {/* Core Center: Adobe Creative Cloud (Official Logo Core) */}
          <div className="absolute z-20 w-18 h-18 sm:w-22 sm:h-22 md:w-26 md:h-26 rounded-[22%] bg-black/60 border border-white/10 shadow-3xl flex items-center justify-center backdrop-blur-md">
            {/* Pulsing glow ring */}
            <div className="absolute inset-0 rounded-[22%] bg-gradient-to-tr from-purple-500/20 to-cyan-500/20 blur-md animate-pulse" />
            
            {/* Outer spinning indicator ring */}
            <div className="absolute inset-1 rounded-[22%] border border-dashed border-purple-500/30 animate-spin-slow" />
            
            {/* Inner glass badge */}
            <div className="absolute inset-2 rounded-[22%] bg-gradient-to-tr from-white/10 to-transparent flex items-center justify-center overflow-hidden border border-white/5 shadow-inner">
              <img
                src="/skills/creative-cloud.svg"
                alt="Adobe Creative Cloud"
                className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 object-contain filter drop-shadow select-none"
                draggable={false}
              />
            </div>
          </div>

          {/* Orbiting App nodes container */}
          <div 
            className={`w-full h-full absolute flex items-center justify-center animate-orbit ${
              isHovered ? "pause-animation" : ""
            }`}
          >
            {/* SVG Constellation Ray Lines: connecting center to each node */}
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none z-0">
              {orbitSkills.map((skill) => {
                const isInner = skill.orbit === "inner";
                // Match the radii percentages used in the translation logic
                const rPercent = isInner ? 28 : 42; 
                const angleRad = (skill.angle * Math.PI) / 180;
                const x2 = 50 + Math.cos(angleRad) * rPercent;
                const y2 = 50 + Math.sin(angleRad) * rPercent;
                const isSelected = selectedSkill.id === skill.id;

                return (
                  <line
                    key={`line-${skill.id}`}
                    x1="50"
                    y1="50"
                    x2={x2}
                    y2={y2}
                    stroke={isSelected ? "rgba(168, 85, 247, 0.75)" : "rgba(255, 255, 255, 0.08)"}
                    strokeWidth={isSelected ? "0.8" : "0.4"}
                    strokeDasharray={isSelected ? "none" : "2 2"}
                    className="transition-all duration-500"
                  />
                );
              })}
            </svg>

            {/* Nodes */}
            {orbitSkills.map((skill) => {
              const isInner = skill.orbit === "inner";
              const isSelected = selectedSkill.id === skill.id;

              return (
                <div
                  key={skill.id}
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: `translate(-50%, -50%) rotate(${skill.angle}deg) translate(var(--r)) rotate(-${skill.angle}deg)`,
                  }}
                  className={`orbit-node-wrapper absolute left-1/2 top-1/2 z-10 pointer-events-auto ${
                    isInner ? "orbit-node-inner" : "orbit-node-outer"
                  }`}
                >
                  <div className={`animate-counter-orbit ${isHovered ? "pause-animation" : ""}`}>
                    <motion.div
                      onClick={() => setSelectedSkill(skill)}
                      onMouseEnter={() => setIsHovered(true)}
                      onMouseLeave={() => setIsHovered(false)}
                      whileHover={{ scale: 1.25 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-11 h-11 sm:w-13 sm:h-13 md:w-15 md:h-15 rounded-[13px] md:rounded-[15px] flex items-center justify-center cursor-pointer transition-all duration-300 relative shadow-xl backdrop-blur-md ${
                        isSelected 
                          ? "bg-white/15 border-2 border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.4)]" 
                          : "bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20"
                      }`}
                    >
                      {/* Sheen gloss overlay */}
                      <div className="absolute inset-0 bg-gradient-to-b from-white/15 via-transparent to-transparent pointer-events-none rounded-[13px] md:rounded-[15px]" />
                      
                      {/* Node render */}
                      <img
                        src={`/skills/${skill.src}`}
                        alt={skill.name}
                        className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 object-contain filter drop-shadow select-none"
                        draggable={false}
                      />

                      {/* Selection Glow dot */}
                      {isSelected && (
                        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-purple-500 border border-black flex items-center justify-center shadow">
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        </span>
                      )}
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Right: Premium Glassmorphic Studio Monitor */}
        <div className="w-full max-w-md lg:max-w-lg">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedSkill.id}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="w-full rounded-[32px] liquid-glass-premium border border-white/15 p-6 md:p-8 flex flex-col gap-5 shadow-2xl relative overflow-hidden"
            >
              {/* Sheen Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none" />
              
              {/* Header with name and software logo */}
              <div className="flex items-center gap-4 border-b border-white/5 pb-4">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${selectedSkill.color} flex items-center justify-center text-white text-xl shadow relative overflow-hidden shrink-0`}>
                  <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-transparent opacity-85" />
                  <img src={`/skills/${selectedSkill.src}`} alt={selectedSkill.name} className="w-7 h-7 object-contain" />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-white leading-tight">
                    {selectedSkill.name}
                  </h3>
                  <span className="text-[10px] text-cyan-400 font-extrabold uppercase tracking-wider block mt-0.5">
                    {selectedSkill.description}
                  </span>
                </div>
              </div>

              {/* Progress Slider */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                  <span>Studio Integration Level</span>
                  <span className="text-white font-extrabold">{selectedSkill.percent}%</span>
                </div>
                <div className="w-full h-3 rounded-full bg-black/40 border border-white/5 p-0.5 overflow-hidden flex">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${selectedSkill.percent}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={`h-full rounded-full bg-gradient-to-r ${selectedSkill.color} shadow-lg`}
                  />
                </div>
              </div>

              {/* Application Details */}
              <div className="flex flex-col gap-1.5 mt-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Production Usage</span>
                <p className="text-xs md:text-sm text-gray-300 leading-relaxed font-semibold">
                  {selectedSkill.usage}
                </p>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
