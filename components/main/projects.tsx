"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlay, FaSync, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { XMarkIcon } from "@heroicons/react/24/solid";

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

const CATEGORIES = [
  { id: "car-delivery", name: "🚗 Car Delivery" },
  { id: "wedding", name: "💍 Wedding Shoot" },
  { id: "birthday", name: "🎂 Birthday Shoot" },
  { id: "hotel-cafe", name: "☕ Hotel & Cafe" },
  { id: "interior", name: "🏠 Interior Design" },
  { id: "political", name: "📢 Political Promo" },
  { id: "other", name: "🌟 Others" }
] as const;

const SHOWCASE_VIDEOS: VideoProject[] = [
  // ==================== CAR DELIVERY ====================
  // Landscape
  {
    id: "car-l-1",
    title: "Mustang GT Delivery Roll",
    category: "car-delivery",
    orientation: "landscape",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-racing-car-on-a-curved-track-40348-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&auto=format&fit=crop",
    duration: "0:45",
    description: "4K Cinematic roll & details of Mustang GT reveal at luxury dealership."
  },
  {
    id: "car-l-2",
    title: "Porsche 911 Custom Delivery",
    category: "car-delivery",
    orientation: "landscape",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-car-under-neon-lights-in-the-rain-39906-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&auto=format&fit=crop",
    duration: "1:05",
    description: "Cinematic drone and close-up highlights of custom Porsche 911 delivery."
  },
  {
    id: "car-l-3",
    title: "Corvette C8 Midnight Delivery",
    category: "car-delivery",
    orientation: "landscape",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-racing-car-on-a-curved-track-40348-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&auto=format&fit=crop",
    duration: "0:55",
    description: "Spectacular midnight reveal of Corvette C8 under studio neon rigs."
  },
  // Portrait
  {
    id: "car-p-1",
    title: "Supercar Tarp Reveal",
    category: "car-delivery",
    orientation: "portrait",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-car-under-neon-lights-in-the-rain-39906-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&auto=format&fit=crop",
    duration: "0:30",
    description: "Neon highlights & fast-cut vertical reel showing customized sports car reveal."
  },
  {
    id: "car-p-2",
    title: "AMG Delivery Sound Design",
    category: "car-delivery",
    orientation: "portrait",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-racing-car-on-a-curved-track-40348-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&auto=format&fit=crop",
    duration: "0:18",
    description: "ASMR engine startup & exhaust notes for AMG client delivery reel."
  },
  {
    id: "car-p-3",
    title: "Ferrari F8 Handover Reel",
    category: "car-delivery",
    orientation: "portrait",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-car-under-neon-lights-in-the-rain-39906-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&auto=format&fit=crop",
    duration: "0:25",
    description: "Vertical transition-rich social media video of official keys handover."
  },

  // ==================== WEDDING SHOOT ====================
  // Landscape
  {
    id: "wed-l-1",
    title: "Eternal Vows Cinematic Film",
    category: "wedding",
    orientation: "landscape",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-bride-and-groom-holding-hands-and-walking-39967-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&auto=format&fit=crop",
    duration: "2:15",
    description: "Teal & orange graded highlight trailer of royal wedding rituals."
  },
  {
    id: "wed-l-2",
    title: "Varanasi Heritage Wedding",
    category: "wedding",
    orientation: "landscape",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-bride-holding-a-bouquet-of-flowers-43093-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600&auto=format&fit=crop",
    duration: "1:50",
    description: "Cultural documentary style highlight of riverside destination wedding."
  },
  {
    id: "wed-l-3",
    title: "Sunset Meadow Ceremony",
    category: "wedding",
    orientation: "landscape",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-bride-and-groom-holding-hands-and-walking-39967-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&auto=format&fit=crop",
    duration: "3:10",
    description: "Warm glow flare aesthetics capturing couple vows in outdoor grasslands."
  },
  // Portrait
  {
    id: "wed-p-1",
    title: "The Bride's Walk",
    category: "wedding",
    orientation: "portrait",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-bride-holding-a-bouquet-of-flowers-43093-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&auto=format&fit=crop",
    duration: "0:15",
    description: "Slow-motion close-ups of the bride's entry. Optimized for Instagram reels."
  },
  {
    id: "wed-p-2",
    title: "Magical Portrait Glares",
    category: "wedding",
    orientation: "portrait",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-bride-and-groom-holding-hands-and-walking-39967-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1519225495810-7512c696505a?w=600&auto=format&fit=crop",
    duration: "0:22",
    description: "Quick golden hour reflections of couple sharing details of rings."
  },
  {
    id: "wed-p-3",
    title: "Jaimala Ceremony Slow-Mo",
    category: "wedding",
    orientation: "portrait",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-bride-holding-a-bouquet-of-flowers-43093-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600&auto=format&fit=crop",
    duration: "0:30",
    description: "Flower shower and emotional garland exchange portrait edit."
  },

  // ==================== BIRTHDAY SHOOT ====================
  // Landscape
  {
    id: "bday-l-1",
    title: "Neon Birthday Afterparty",
    category: "birthday",
    orientation: "landscape",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-party-guests-blowing-confetti-into-the-camera-40019-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&auto=format&fit=crop",
    duration: "1:00",
    description: "High-energy event recap featuring confetti blasts, DJ sets, and party details."
  },
  {
    id: "bday-l-2",
    title: "1st Birthday Wonderland",
    category: "birthday",
    orientation: "landscape",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-birthday-cake-with-burning-candles-41982-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&auto=format&fit=crop",
    duration: "1:30",
    description: "Dreamy, pastel-themed birthday film documenting balloon arches and cake smash."
  },
  {
    id: "bday-l-3",
    title: "Sweet 16 Yacht Party",
    category: "birthday",
    orientation: "landscape",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-party-guests-blowing-confetti-into-the-camera-40019-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=600&auto=format&fit=crop",
    duration: "2:00",
    description: "Cinematic drone edits and guest interviews on luxury sailing yachts."
  },
  // Portrait
  {
    id: "bday-p-1",
    title: "Cake Sparkler Reveal",
    category: "birthday",
    orientation: "portrait",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-birthday-cake-with-burning-candles-41982-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&auto=format&fit=crop",
    duration: "0:20",
    description: "Satisfying sparkler candle reveal reel with sound design and speed ramps."
  },
  {
    id: "bday-p-2",
    title: "Cheers & Confetti Pop",
    category: "birthday",
    orientation: "portrait",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-party-guests-blowing-confetti-into-the-camera-40019-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=600&auto=format&fit=crop",
    duration: "0:15",
    description: "Aesthetic champagne toast & party blowers in portrait orientation."
  },
  {
    id: "bday-p-3",
    title: "Dance Floor Madness",
    category: "birthday",
    orientation: "portrait",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-birthday-cake-with-burning-candles-41982-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1530268729831-4b0b9e170218?w=600&auto=format&fit=crop",
    duration: "0:25",
    description: "Flashy dynamic cuts of guests celebrating under disco lighting."
  },

  // ==================== HOTEL & CAFE ====================
  // Landscape
  {
    id: "hc-l-1",
    title: "Brew House Cafe Promo",
    category: "hotel-cafe",
    orientation: "landscape",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-coffee-being-poured-into-a-cup-43037-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&auto=format&fit=crop",
    duration: "1:30",
    description: "Aesthetic cafe promo showing pour-over coffee craft, croissants, and interior."
  },
  {
    id: "hc-l-2",
    title: "Infinity Pool Resort Stay",
    category: "hotel-cafe",
    orientation: "landscape",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&auto=format&fit=crop",
    duration: "1:15",
    description: "Drone views and smooth glide shots of luxury poolside holiday resort."
  },
  {
    id: "hc-l-3",
    title: "Gourmet Kitchen Behind-Scenes",
    category: "hotel-cafe",
    orientation: "landscape",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-coffee-being-poured-into-a-cup-43037-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop",
    duration: "2:00",
    description: "Michelin star chefs plating signature recipes with artistic food cinematic style."
  },
  // Portrait
  {
    id: "hc-p-1",
    title: "Resort Stay Vibe Check",
    category: "hotel-cafe",
    orientation: "portrait",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&auto=format&fit=crop",
    duration: "0:25",
    description: "Vertical resort aesthetic staycation reel featuring drone sunset angles."
  },
  {
    id: "hc-p-2",
    title: "Lounge & Coffee Pour",
    category: "hotel-cafe",
    orientation: "portrait",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-coffee-being-poured-into-a-cup-43037-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=600&auto=format&fit=crop",
    duration: "0:15",
    description: "Warm steam, cozy aesthetics, and pour-over highlight reel for cafe reels."
  },
  {
    id: "hc-p-3",
    title: "Luxury Suite Tour",
    category: "hotel-cafe",
    orientation: "portrait",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&auto=format&fit=crop",
    duration: "0:30",
    description: "Speed-ramp walkthrough detailing the layout and amenities of executive suites."
  },

  // ==================== INTERIOR DESIGN ====================
  // Landscape
  {
    id: "int-l-1",
    title: "Minimalist Villa Walkthrough",
    category: "interior",
    orientation: "landscape",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-modern-and-bright-living-room-43301-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&auto=format&fit=crop",
    duration: "1:15",
    description: "Wide lens glide showing modern living layout, ambient light, and interior details."
  },
  {
    id: "int-l-2",
    title: "Marble Kitchen Aesthetics",
    category: "interior",
    orientation: "landscape",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-modern-minimalist-kitchen-interior-43305-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=600&auto=format&fit=crop",
    duration: "1:00",
    description: "Clean geometry & lighting design showcase in modular high-end kitchens."
  },
  {
    id: "int-l-3",
    title: "Penthouse Balcony & Sunset",
    category: "interior",
    orientation: "landscape",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-modern-and-bright-living-room-43301-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&auto=format&fit=crop",
    duration: "1:45",
    description: "Sunset sky reflection inside glass balcony structure of luxury penthouses."
  },
  // Portrait
  {
    id: "int-p-1",
    title: "Aesthetic Kitchen Spaces",
    category: "interior",
    orientation: "portrait",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-modern-minimalist-kitchen-interior-43305-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=600&auto=format&fit=crop",
    duration: "0:15",
    description: "Quick details showcase of modular marble kitchen countertops and warm lighting."
  },
  {
    id: "int-p-2",
    title: "Living Room Cozy Details",
    category: "interior",
    orientation: "portrait",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-modern-and-bright-living-room-43301-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&auto=format&fit=crop",
    duration: "0:20",
    description: "Highlighting premium fabric textures, modular seating arrangements, and lighting."
  },
  {
    id: "int-p-3",
    title: "Smart Lighting Ambience",
    category: "interior",
    orientation: "portrait",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-modern-minimalist-kitchen-interior-43305-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&auto=format&fit=crop",
    duration: "0:25",
    description: "Dynamic RGB integration and smart dimmer transitions in modern apartments."
  },

  // ==================== POLITICAL PROMO ====================
  // Landscape
  {
    id: "pol-l-1",
    title: "Leadership Campaign Trailer",
    category: "political",
    orientation: "landscape",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-close-up-of-a-man-speaking-at-a-podium-42861-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=600&auto=format&fit=crop",
    duration: "2:00",
    description: "Cinematic political promo featuring rally clips, podium speech, and crowd sync."
  },
  {
    id: "pol-l-2",
    title: "Patriotic Flag Waving",
    category: "political",
    orientation: "landscape",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-flag-flapping-in-the-wind-43063-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1508138221679-760a23a2285b?w=600&auto=format&fit=crop",
    duration: "1:20",
    description: "Slow-motion drone capture of hoisting giant flags at heritage parks."
  },
  {
    id: "pol-l-3",
    title: "City Infrastructure Progress",
    category: "political",
    orientation: "landscape",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-close-up-of-a-man-speaking-at-a-podium-42861-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=600&auto=format&fit=crop",
    duration: "1:40",
    description: "Development milestones, highways construction, and futuristic clean city vision."
  },
  // Portrait
  {
    id: "pol-p-1",
    title: "Patriotic Flag Reveal",
    category: "political",
    orientation: "portrait",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-flag-flapping-in-the-wind-43063-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1508138221679-760a23a2285b?w=600&auto=format&fit=crop",
    duration: "0:15",
    description: "Slow motion patriotic flag details with dramatic cinematic sound effects."
  },
  {
    id: "pol-p-2",
    title: "Press Meet Snippets",
    category: "political",
    orientation: "portrait",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-close-up-of-a-man-speaking-at-a-podium-42861-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=600&auto=format&fit=crop",
    duration: "0:30",
    description: "Highlighting direct statements, speed transitions, and micro-editing styles."
  },
  {
    id: "pol-p-3",
    title: "Youth Wave Campaign",
    category: "political",
    orientation: "portrait",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-flag-flapping-in-the-wind-43063-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&auto=format&fit=crop",
    duration: "0:20",
    description: "Energetic rally walks, youth mobilization highlights, and portrait filters."
  },

  // ==================== OTHERS ====================
  // Landscape
  {
    id: "oth-l-1",
    title: "Ocean Wave Aerial Film",
    category: "other",
    orientation: "landscape",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-waves-crashing-on-rocks-from-above-41926-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=600&auto=format&fit=crop",
    duration: "1:40",
    description: "4K drone video showing waves crushing on rocks, color graded in DaVinci."
  },
  {
    id: "oth-l-2",
    title: "Mystic Woods Drone Glide",
    category: "other",
    orientation: "landscape",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=600&auto=format&fit=crop",
    duration: "2:05",
    description: "Gliding through misty forest canopies at dawn with deep teal and golden grading."
  },
  {
    id: "oth-l-3",
    title: "Photographer's Perspective",
    category: "other",
    orientation: "landscape",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-waves-crashing-on-rocks-from-above-41926-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&auto=format&fit=crop",
    duration: "1:10",
    description: "Capturing behind the lens, lens flare elements, and camera rigging in action."
  },
  // Portrait
  {
    id: "oth-p-1",
    title: "Golden Beach Walk",
    category: "other",
    orientation: "portrait",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-woman-walking-on-the-beach-at-sunset-1216-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop",
    duration: "0:25",
    description: "Sunset aesthetic reel showing silhouettes walking along golden beach sands."
  },
  {
    id: "oth-p-2",
    title: "Cinematographer BTS",
    category: "other",
    orientation: "portrait",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-man-dancing-under-neon-lights-42289-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&auto=format&fit=crop",
    duration: "0:15",
    description: "Aesthetic vertical edits showing active gimbal work during video shoots."
  },
  {
    id: "oth-p-3",
    title: "Neon Studio Vibe",
    category: "other",
    orientation: "portrait",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-man-dancing-under-neon-lights-42289-large.mp4",
    thumbnail: "https://images.unsplash.com/photo-1500485035595-cbe6f645feb1?w=600&auto=format&fit=crop",
    duration: "0:20",
    description: "Abstract lighting transitions, camera movements, and retro style grading."
  }
];

export const Projects = () => {
  const [activeCategory, setActiveCategory] = useState<typeof CATEGORIES[number]["id"]>("car-delivery");
  const [orientation, setOrientation] = useState<"landscape" | "portrait">("landscape");
  const [playingVideo, setPlayingVideo] = useState<VideoProject | null>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [videos, setVideos] = useState<VideoProject[]>(SHOWCASE_VIDEOS);

  // Fetch projects dynamically on mount
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch("/api/projects");
        const json = await res.json();
        if (json.success && json.data && json.data.length > 0) {
          setVideos(json.data);
        }
      } catch (err) {
        console.error("Failed to load showcase videos from API, using local mock data:", err);
      }
    };
    fetchProjects();
  }, []);

  // Filter videos based on category AND orientation
  const filteredVideos = videos.filter(
    (video) => video.category === activeCategory && video.orientation === orientation
  );

  // Reset scroll position when category or orientation changes
  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.scrollLeft = 0;
    }
  }, [activeCategory, orientation]);

  const scroll = (direction: "left" | "right") => {
    if (!sliderRef.current) return;
    // Card width (400 for landscape, 280 for portrait) + gap (24px)
    const cardWidth = orientation === "landscape" ? 400 : 280;
    const gap = 24;
    const scrollAmount = cardWidth + gap;
    
    sliderRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="portfolio"
      className="flex flex-col items-center justify-center py-20 w-full relative overflow-hidden select-none"
    >
      {/* Background blobs */}
      <div className="absolute top-[20%] right-[-10%] w-[30vw] h-[30vw] rounded-full bg-cyan-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[30vw] h-[30vw] rounded-full bg-purple-600/5 blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="w-full flex flex-col items-center justify-center mb-8 px-4 text-center z-10">
        <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Cinematic Project Showcase
        </h2>
        <p className="cursive text-base md:text-lg text-gray-300 mt-2 max-w-lg">
          Filter our work by niche and orientation to see high-end production results.
        </p>
      </div>

      <div className="w-full max-w-6xl px-6 z-10 flex flex-col gap-8 items-center">
        
        {/* Niche Categories Filter Pills */}
        <div className="w-full flex overflow-x-auto py-2 px-1 gap-3 scrollbar-hide snap-x justify-start md:justify-center">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`snap-center shrink-0 px-5 py-2.5 rounded-full text-xs font-bold transition duration-300 border ${
                activeCategory === cat.id
                  ? "bg-white/10 text-white border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.25)]"
                  : "bg-white/5 text-gray-400 border-white/5 hover:bg-white/10 hover:text-white"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Orientation Toggle Selector (Landscape / Portrait Switch) */}
        <div className="flex items-center gap-4 bg-black/40 border border-white/10 p-1 rounded-2xl backdrop-blur-md shadow-inner">
          <button
            onClick={() => setOrientation("landscape")}
            className={`px-5 py-2 rounded-xl text-xs font-extrabold tracking-wide uppercase transition-all duration-300 flex items-center gap-1.5 ${
              orientation === "landscape"
                ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <span>🖥️ Landscape (16:9)</span>
          </button>
          <button
            onClick={() => setOrientation("portrait")}
            className={`px-5 py-2 rounded-xl text-xs font-extrabold tracking-wide uppercase transition-all duration-300 flex items-center gap-1.5 ${
              orientation === "portrait"
                ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <span>📱 Portrait (9:16)</span>
          </button>
        </div>

        {/* Swipeable Video Slider Container */}
        <div className="relative w-full flex items-center justify-center group mt-4">
          
          {/* Left Arrow Button */}
          <button
            onClick={() => scroll("left")}
            className="absolute -left-2 md:-left-6 z-30 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 hover:border-white/20 hover:text-cyan-400 shadow-xl transition-all duration-300 active:scale-95 relative overflow-hidden backdrop-blur-md"
            aria-label="Scroll Left"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none rounded-full" />
            <FaChevronLeft className="text-xs" />
          </button>

          {/* Slider Content */}
          <div
            ref={sliderRef}
            className="w-full flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory py-4 px-2 scroll-smooth items-stretch"
          >
            {filteredVideos.length > 0 ? (
              filteredVideos.map((video) => (
                <div
                  key={video.id}
                  onClick={() => setPlayingVideo(video)}
                  className={`snap-center shrink-0 rounded-3xl overflow-hidden liquid-glass border border-white/10 hover:border-white/20 transition-all duration-300 transform hover:-translate-y-2 cursor-pointer shadow-xl flex flex-col justify-between ${
                    orientation === "landscape" ? "w-[340px] md:w-[400px]" : "w-[240px] md:w-[280px]"
                  }`}
                >
                  {/* Thumbnail and Play Icon */}
                  <div className={`relative w-full overflow-hidden bg-black/40 ${
                    orientation === "landscape" ? "aspect-video" : "aspect-[9/16]"
                  }`}>
                    {/* Gloss Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none z-10" />
                    
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105 select-none"
                      draggable={false}
                    />

                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center z-10">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-lg transition-transform duration-300 hover:scale-110">
                        <FaPlay className="text-sm translate-x-0.5" />
                      </div>
                    </div>

                    {/* Duration badge */}
                    <span className="absolute bottom-3 right-3 z-10 text-[9px] bg-black/60 backdrop-blur border border-white/10 px-2 py-0.5 rounded text-white font-extrabold shadow">
                      {video.duration}
                    </span>
                  </div>

                  {/* Info details */}
                  <div className="p-5 flex flex-col gap-2 bg-black/20 flex-1 justify-between">
                    <div className="flex flex-col gap-1">
                      <h3 className="text-md md:text-lg font-bold text-white tracking-wide leading-snug">
                        {video.title}
                      </h3>
                      <p className="text-[11px] text-gray-300 font-medium leading-relaxed mt-1 line-clamp-2">
                        {video.description}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-start text-[9px] text-purple-400 font-extrabold tracking-widest uppercase gap-1">
                      <span>Watch in 4K</span>
                      <span>→</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              // Empty State
              <div className="w-full py-16 flex flex-col items-center justify-center text-gray-400 gap-3">
                <FaSync className="text-2xl animate-spin text-cyan-400" />
                <p className="text-xs font-bold uppercase tracking-wider">No videos added yet for this filter</p>
              </div>
            )}
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={() => scroll("right")}
            className="absolute -right-2 md:-right-6 z-30 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 hover:border-white/20 hover:text-cyan-400 shadow-xl transition-all duration-300 active:scale-95 relative overflow-hidden backdrop-blur-md"
            aria-label="Scroll Right"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none rounded-full" />
            <FaChevronRight className="text-xs" />
          </button>
        </div>

      </div>

      {/* Cinematic Fullscreen Lightbox Player */}
      <AnimatePresence>
        {playingVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-lg p-4"
            onClick={() => setPlayingVideo(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setPlayingVideo(null)}
              className="absolute top-4 right-4 z-50 p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/15 transition active:scale-95"
            >
              <XMarkIcon className="w-6 h-6" />
            </button>

            {/* Video Container Box */}
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative bg-zinc-950 border border-white/10 rounded-[32px] overflow-hidden shadow-2xl flex items-center justify-center max-h-[85vh] ${
                playingVideo.orientation === "landscape" ? "w-full max-w-4xl aspect-video" : "h-[80vh] aspect-[9/16]"
              }`}
            >
              <video
                src={playingVideo.videoUrl}
                poster={playingVideo.thumbnail}
                controls
                autoPlay
                loop
                playsInline
                className="w-full h-full object-contain"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-[9px] font-extrabold uppercase text-cyan-400 tracking-wider backdrop-blur-md">
                {playingVideo.orientation === "landscape" ? "Landscape 16:9 Showcase" : "Portrait 9:16 Reel"}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
