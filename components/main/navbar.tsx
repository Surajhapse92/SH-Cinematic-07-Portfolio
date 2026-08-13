'use client';

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaBars, FaTimes, FaArrowRight,
  FaHome, FaCamera, FaTags, FaCalendarAlt, FaCommentDots
} from "react-icons/fa";

const LINKS = [
  { title: "Home", link: "#home" },
  { title: "Portfolio", link: "#gallery" },
  { title: "Reels", link: "#reels" },
  { title: "Packages", link: "#offers" },
  { title: "Booking", link: "#booking" }
];

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const theme = "dark"; // Fixed permanently to dark theme as requested

  // Ensure any leftover light mode class is removed on mount
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light-mode-active");
  }, []);

  return (
    <>
      {/* 1. Main Navbar Header Container */}
      <header className="w-full fixed top-0 left-0 z-40 border-b border-white/10 bg-white/[0.03] backdrop-blur-xl py-3.5 px-6 md:px-12 flex items-center justify-between shadow-2xl shadow-black/40 text-white">
        
        {/* Left Side: Brand Logo */}
        <Link href="#home" className="flex items-center gap-2.5">
          <div className="relative w-7 h-7 rounded-full overflow-hidden bg-white/10 flex items-center justify-center border border-white/10">
            <Image
              src="/logo.png"
              alt="Logo"
              width={28}
              height={28}
              className="object-cover"
            />
          </div>
          <span className="text-xs font-black tracking-wider uppercase select-none text-white">
            SH Cinematic
          </span>
          {/* iOS active lens indicator dot */}
          <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_#22c55e]" />
        </Link>

        {/* Center Side: Floating Glassmorphic Capsule Menu (Hidden on Mobile) */}
        <nav className="hidden md:flex items-center justify-center rounded-full border border-white/10 bg-[#030014]/50 px-6 py-2 shadow-inner">
          <div className="flex items-center gap-8">
            {LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="text-[11px] font-extrabold uppercase tracking-widest text-gray-300 hover:text-purple-400 transition-colors duration-200 select-none"
              >
                {link.title}
              </Link>
            ))}
          </div>
        </nav>

        {/* Right Side: Action Button + Hamburger Toggle (Mobile Only) */}
        <div className="flex items-center gap-4">
          
          {/* Call To Action Button (Desktop Only) */}
          <Link
            href="#booking"
            className="hidden md:flex items-center gap-1.5 px-5 py-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-95 text-white font-extrabold text-[10px] uppercase tracking-wider shadow active:scale-95 transition-all"
          >
            <span>Book Shoot</span>
            <FaArrowRight className="text-[8px]" />
          </Link>

          {/* Hamburger Menu Toggle (Mobile Only) */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden w-9 h-9 rounded-full flex items-center justify-center border bg-white/5 border-white/10 text-white hover:bg-white/10 transition-all duration-300 active:scale-90"
            aria-label="Open Navigation Drawer"
          >
            <FaBars className="text-sm" />
          </button>

        </div>
        
      </header>

      {/* 2. Responsive Side Navigation Drawer (Mobile Only) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Drawer Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm pointer-events-auto"
            />

            {/* Sliding Drawer Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
              className="fixed top-0 right-0 h-full w-[280px] z-50 shadow-2xl border-l flex flex-col justify-between p-6 pointer-events-auto bg-[#030014]/95 border-white/10 text-white"
            >
              <div>
                {/* Header of Drawer */}
                <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-6">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-400">
                    Main Navigation
                  </span>
                  
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-8 h-8 rounded-full flex items-center justify-center border bg-white/5 border-white/10 text-gray-400 hover:text-white"
                  >
                    <FaTimes className="text-xs" />
                  </button>
                </div>

                {/* Vertical Navigation Links */}
                <nav className="flex flex-col gap-4">
                  {LINKS.map((link, idx) => (
                    <motion.div
                      key={link.title}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Link
                        href={link.link}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-sm font-extrabold uppercase tracking-wider flex items-center gap-3 py-2 px-3.5 rounded-2xl transition hover:bg-white/5 hover:text-purple-400"
                      >
                        {link.title === "Home" && <FaHome className="text-xs opacity-70" />}
                        {link.title === "Portfolio" && <FaCamera className="text-xs opacity-70" />}
                        {link.title === "Reels" && <FaCommentDots className="text-xs opacity-70" />}
                        {link.title === "Packages" && <FaTags className="text-xs opacity-70" />}
                        {link.title === "Booking" && <FaCalendarAlt className="text-xs opacity-70" />}
                        <span>{link.title}</span>
                      </Link>
                    </motion.div>
                  ))}
                </nav>
              </div>

              {/* Bottom CTA in Mobile Drawer */}
              <div className="border-t border-white/5 pt-6 flex flex-col gap-4">
                <Link
                  href="#booking"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 hover:opacity-95 text-white font-extrabold text-xs uppercase tracking-widest text-center shadow-lg flex items-center justify-center gap-2"
                >
                  <span>Book Shoot Now</span>
                  <FaArrowRight className="text-[10px]" />
                </Link>
                
                <div className="text-center text-[9px] text-gray-500 font-medium">
                  © 2026 SH Cinematic 07
                </div>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
export default Navbar;