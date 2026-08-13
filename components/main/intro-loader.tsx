"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const IntroLoader = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "aperture" | "fadeOut">("loading");

  useEffect(() => {
    // Disable scroll while loading
    document.body.style.overflow = "hidden";
    
    // Elegant loading bar animation (reaches 100% in ~2 seconds)
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Random increments to make it feel natural
        const next = prev + Math.floor(Math.random() * 8) + 4;
        return next > 100 ? 100 : next;
      });
    }, 80);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (progress === 100) {
      // Trigger camera aperture shutter sound / flash animation
      const timer1 = setTimeout(() => {
        setPhase("aperture");
      }, 500);

      // Tell parent to show page content and start exit transition
      const timer2 = setTimeout(() => {
        onComplete();
      }, 1300);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    }
  }, [progress, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -100, filter: "blur(20px)" }}
      transition={{ duration: 0.8, ease: [0.645, 0.045, 0.355, 1.0] }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#030014] select-none overflow-hidden"
    >
          {/* Dynamic background mesh glowing blobs */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            <div className="absolute top-[20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-600/10 blur-[150px]" />
            <div className="absolute bottom-[20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-cyan-600/10 blur-[150px]" />
          </div>

          {/* Liquid Shutter Flash Overlay */}
          {phase === "aperture" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="absolute inset-0 bg-white/20 mix-blend-screen backdrop-blur-[5px] z-50 pointer-events-none"
            />
          )}

          <div className="flex flex-col items-center justify-center z-10 max-w-md px-6 text-center">
            
            {/* Camera Lens Aperture Shutter Icon */}
            <div className="relative mb-8 w-28 h-28 flex items-center justify-center">
              {/* Outer glass glow circle */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-md shadow-[0_0_40px_rgba(255,255,255,0.05),inset_0_1px_2px_rgba(255,255,255,0.1)]"
              />
              
              {/* Spinning Camera Shutter blades */}
              <motion.svg
                width="64"
                height="64"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                animate={phase === "aperture" ? { scale: [1, 0.7, 1.2, 1], rotate: [0, 180, 360] } : { rotate: progress * 1.8 }}
                transition={phase === "aperture" ? { duration: 0.6, ease: "easeInOut" } : { type: "tween" }}
              >
                {/* 6 Blades of Camera Shutter */}
                <motion.path
                  d="M50 5 L50 45 L15 25 Z"
                  fill="currentColor"
                  className="opacity-90"
                  animate={phase === "aperture" ? { d: "M50 5 L50 50 L15 25 Z" } : {}}
                />
                <motion.path
                  d="M95 50 L55 50 L75 15 Z"
                  fill="currentColor"
                  className="opacity-80"
                  animate={phase === "aperture" ? { d: "M95 50 L50 50 L75 15 Z" } : {}}
                />
                <motion.path
                  d="M50 95 L50 55 L85 75 Z"
                  fill="currentColor"
                  className="opacity-90"
                  animate={phase === "aperture" ? { d: "M50 95 L50 50 L85 75 Z" } : {}}
                />
                <motion.path
                  d="M5 50 L45 50 L25 85 Z"
                  fill="currentColor"
                  className="opacity-80"
                  animate={phase === "aperture" ? { d: "M5 50 L50 50 L25 85 Z" } : {}}
                />
                <motion.path
                  d="M80 80 L52 52 L88 48 Z"
                  fill="currentColor"
                  className="opacity-85"
                  animate={phase === "aperture" ? { d: "M80 80 L50 50 L88 48 Z" } : {}}
                />
                <motion.path
                  d="M20 20 L48 48 L12 52 Z"
                  fill="currentColor"
                  className="opacity-85"
                  animate={phase === "aperture" ? { d: "M20 20 L50 50 L12 52 Z" } : {}}
                />
                
                {/* Center Core */}
                <circle cx="50" cy="50" r="10" fill="#030014" />
                <circle cx="50" cy="50" r="5" fill="cyan" className="shadow-[0_0_10px_cyan]" />
              </motion.svg>
            </div>

            {/* Cinematic Shimmer Text */}
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-[0.25em] text-white uppercase relative overflow-hidden mb-1 drop-shadow-lg">
              <span className="relative z-10 bg-gradient-to-r from-white via-white/80 to-white bg-clip-text text-transparent">
                SH Cinematic 07
              </span>
              <motion.div
                className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent skew-x-[-25deg]"
                animate={{ left: ["-100%", "200%"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
            </h1>
            <p className="text-[10px] uppercase tracking-[0.4em] text-cyan-400 font-extrabold mb-8">
              suraj hapse films
            </p>

            {/* iOS System Loading Slider */}
            <div className="w-56 h-[3px] bg-white/5 rounded-full overflow-hidden relative backdrop-blur-sm border border-white/5">
              <motion.div
                className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 rounded-full"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>
            
            {/* Percentage display */}
            <span className="text-[10px] font-extrabold text-gray-400 tracking-wider mt-2.5">
              {progress === 100 ? "SHUTTER SYNCED" : `OPTIMIZING ASSETS ${progress}%`}
            </span>
          </div>
        </motion.div>
  );
};
