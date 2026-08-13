import { promises as fs } from "fs";
import { join } from "path";
import { existsSync, mkdirSync } from "fs";

const DATA_DIR = join(process.cwd(), "data");
const DB_PATH = join(DATA_DIR, "db.json");

// Default initial database content
const DEFAULT_PROJECTS = [
  // ==================== CAR DELIVERY ====================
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

const DEFAULT_PACKAGES = [
  {
    id: "pkg-basic",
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
    id: "pkg-standard",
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
    id: "pkg-premium",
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

const DEFAULT_STATS = [
  { id: "stat-1", label: "Experience", value: "5+ Years" },
  { id: "stat-2", label: "Completed Shoots", value: "500+" },
  { id: "stat-3", label: "Happy Clients", value: "150+" },
  { id: "stat-4", label: "Success Rate", value: "99%" }
];

// Helper to check if file exists and read/write
async function readDb() {
  if (!existsSync(DATA_DIR)) {
    mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!existsSync(DB_PATH)) {
    const initialData = {
      projects: DEFAULT_PROJECTS,
      packages: DEFAULT_PACKAGES,
      bookings: [],
      stats: DEFAULT_STATS,
    };
    await fs.writeFile(DB_PATH, JSON.stringify(initialData, null, 2), "utf-8");
    return initialData;
  }

  try {
    const content = await fs.readFile(DB_PATH, "utf-8");
    const parsed = JSON.parse(content);
    if (!parsed.stats) {
      parsed.stats = DEFAULT_STATS;
    }
    return parsed;
  } catch (error) {
    console.error("Failed reading database, returning initial schema:", error);
    return {
      projects: DEFAULT_PROJECTS,
      packages: DEFAULT_PACKAGES,
      bookings: [],
      stats: DEFAULT_STATS,
    };
  }
}

async function writeDb(data: any) {
  if (!existsSync(DATA_DIR)) {
    mkdirSync(DATA_DIR, { recursive: true });
  }
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
}

// Export database operations
export const db = {
  async getProjects() {
    const data = await readDb();
    return data.projects || [];
  },

  async saveProjects(projects: any[]) {
    const data = await readDb();
    data.projects = projects;
    await writeDb(data);
  },

  async addProject(project: any) {
    const data = await readDb();
    data.projects.push(project);
    await writeDb(data);
    return project;
  },

  async updateProject(id: string, updatedFields: any) {
    const data = await readDb();
    data.projects = data.projects.map((proj: any) =>
      proj.id === id ? { ...proj, ...updatedFields } : proj
    );
    await writeDb(data);
  },

  async deleteProject(id: string) {
    const data = await readDb();
    data.projects = data.projects.filter((proj: any) => proj.id !== id);
    await writeDb(data);
  },

  async getPackages() {
    const data = await readDb();
    return data.packages || [];
  },

  async savePackages(packages: any[]) {
    const data = await readDb();
    data.packages = packages;
    await writeDb(data);
  },

  async addPackage(pkg: any) {
    const data = await readDb();
    data.packages.push(pkg);
    await writeDb(data);
    return pkg;
  },

  async updatePackage(id: string, updatedFields: any) {
    const data = await readDb();
    data.packages = data.packages.map((pkg: any) =>
      pkg.id === id ? { ...pkg, ...updatedFields } : pkg
    );
    await writeDb(data);
  },

  async deletePackage(id: string) {
    const data = await readDb();
    data.packages = data.packages.filter((pkg: any) => pkg.id !== id);
    await writeDb(data);
  },

  async getBookings() {
    const data = await readDb();
    return data.bookings || [];
  },

  async addBooking(booking: any) {
    const data = await readDb();
    if (!data.bookings) {
      data.bookings = [];
    }
    data.bookings.push({
      id: "book-" + Date.now(),
      createdAt: new Date().toISOString(),
      ...booking,
    });
    await writeDb(data);
  },

  async deleteBooking(id: string) {
    const data = await readDb();
    data.bookings = data.bookings.filter((book: any) => book.id !== id);
    await writeDb(data);
  },

  async getStats() {
    const data = await readDb();
    return data.stats || DEFAULT_STATS;
  },

  async saveStats(stats: any[]) {
    const data = await readDb();
    data.stats = stats;
    await writeDb(data);
  }
};
