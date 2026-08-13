'use client';

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

const packages = [
  {
    name: "Basic Shoot",
    price: "₹2,999",
    billing: "per session",
    description: "Perfect for personal portraits and short social media reels.",
    features: [
      "1 Hour Photoshoot",
      "10 Ultra-HD Edited Photos",
      "Private Online Gallery",
      "1 Revision Included",
      "Delivery in 5 Days",
    ],
    badge: "Solo Creators",
    buttonText: "Choose Basic",
    themeClass: "border-orange-500/30 group-hover:border-orange-500/60 shadow-orange-500/5",
    btnColor: "bg-orange-600 hover:bg-orange-500 shadow-orange-600/20",
    featureIconColor: "text-orange-400",
  },
  {
    name: "Standard Studio",
    price: "₹4,999",
    billing: "per session",
    description: "Ideal for businesses, portfolios, and high-quality reels.",
    features: [
      "2 Hour Professional Shoot",
      "25 Ultra-HD Edited Photos",
      "1 Cinematic Short Reel (4K)",
      "High Retention Sound Design",
      "Delivery in 3 Days",
      "Commercial Rights",
    ],
    badge: "Popular Agency choice",
    buttonText: "Choose Standard",
    isPopular: true,
    themeClass: "border-cyan-500/30 group-hover:border-cyan-500/60 shadow-cyan-500/10 scale-100 md:scale-105",
    btnColor: "bg-gradient-to-r from-cyan-600 to-blue-600 hover:opacity-95 shadow-blue-500/20",
    featureIconColor: "text-cyan-400",
  },
  {
    name: "Premium Cinema",
    price: "₹7,999",
    billing: "per session",
    description: "The ultimate package for premium cinematic videos & campaigns.",
    features: [
      "3 Hour Advanced Shoot",
      "40 Ultra-HD Edited Photos",
      "2 Premium 4K Reels / Promo Films",
      "Full Cinematic Color Grading",
      "Express 48-Hour Delivery",
      "Full Agency Social Strategy",
      "Priority Booking Support",
    ],
    badge: "Unlimited Cinematography",
    buttonText: "Choose Premium",
    themeClass: "border-purple-500/30 group-hover:border-purple-500/60 shadow-purple-500/5",
    btnColor: "bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-95 shadow-purple-500/20",
    featureIconColor: "text-purple-400",
  },
];

export const Offers = () => {
  const [packagesList, setPackagesList] = useState(packages);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const res = await fetch("/api/packages");
        const json = await res.json();
        if (json.success && json.data && json.data.length > 0) {
          setPackagesList(json.data);
        }
      } catch (err) {
        console.error("Failed to load packages from API, using local mock data:", err);
      }
    };
    fetchPackages();
  }, []);

  return (
    <section
      id="packages"
      className="flex flex-col items-center justify-center py-20 w-full"
    >
      <h2 className="text-[32px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 mb-2 drop-shadow-lg text-center select-none">
        Creative Packages
      </h2>
      <p className="text-sm md:text-base text-gray-300 mb-16 text-center max-w-lg px-4 leading-relaxed font-semibold">
        Sleek, transparent pricing tailored for creators, models, events, and business marketing agencies.
      </p>

      {/* Cards Container */}
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-6 items-stretch justify-center px-6 md:px-12 w-full max-w-6xl z-20">
        {packagesList.map((pkg) => (
          <motion.div
            key={pkg.name}
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={`relative rounded-[32px] liquid-glass p-6 md:p-8 flex-1 flex flex-col justify-between transition-all duration-300 border shadow-2xl group ${pkg.themeClass}`}
          >
            {/* Gloss sheen overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none rounded-[32px]" />
            
            {/* Header section */}
            <div>
              {/* Badge */}
              <div className="flex justify-between items-center mb-4">
                <span className="text-[9px] bg-white/10 border border-white/10 px-2.5 py-1 rounded-full text-white font-extrabold tracking-widest uppercase shadow-sm">
                  {pkg.badge}
                </span>
                {pkg.isPopular && (
                  <span className="text-[9px] bg-cyan-500/25 border border-cyan-400/40 px-2.5 py-1 rounded-full text-cyan-300 font-extrabold tracking-widest uppercase shadow">
                    Most Popular
                  </span>
                )}
              </div>

              {/* Package name and price */}
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{pkg.name}</h3>
              <p className="text-xs text-gray-400 mb-6 font-medium leading-relaxed">{pkg.description}</p>
              
              <div className="flex items-baseline gap-1.5 mb-6 border-b border-white/5 pb-6">
                <span className="text-4xl font-extrabold text-white tracking-tight">{pkg.price}</span>
                <span className="text-xs text-gray-400 font-semibold">{pkg.billing}</span>
              </div>

              {/* Feature Checklist */}
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start text-xs md:text-sm text-gray-300 font-medium">
                    <CheckIcon className={`h-4 w-4 mr-2.5 mt-0.5 shrink-0 ${pkg.featureIconColor}`} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Button */}
            <Link
              href="#booking"
              className={`w-full py-3 rounded-2xl text-center text-xs md:text-sm font-extrabold text-white transition-all shadow-md active:scale-[0.98] ${pkg.btnColor}`}
            >
              {pkg.buttonText}
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};