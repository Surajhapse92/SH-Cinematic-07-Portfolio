"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  PlayCircleIcon, 
  XMarkIcon, 
  ArrowTopRightOnSquareIcon, 
  ArrowPathIcon,
  InformationCircleIcon
} from "@heroicons/react/24/solid";
import { FaInstagram, FaHeart, FaEye, FaSync } from "react-icons/fa";

type ReelItem = {
  id: string;
  caption: string;
  media_url: string;
  permalink: string;
  thumbnail_url: string;
  timestamp: string;
  views: string;
  likes: string;
};

export const Reels = () => {
  const [reels, setReels] = useState<ReelItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState<string>("mock");
  const [username, setUsername] = useState<string>("sh_cinematic_07");
  const [selectedReel, setSelectedReel] = useState<ReelItem | null>(null);
  const [showConfigGuide, setShowConfigGuide] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  const fetchReels = async () => {
    try {
      setRefreshing(true);
      const res = await fetch("/api/instagram");
      const json = await res.json();
      if (json.success) {
        setReels(json.data);
        setSource(json.source);
        setUsername(json.username);
      }
    } catch (err) {
      console.error("Failed to load Instagram reels:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchReels();
  }, []);

  const handleOpenReel = (reel: ReelItem) => {
    setSelectedReel(reel);
  };

  const handleCloseReel = () => {
    setSelectedReel(null);
  };

  return (
    <section
      id="gallery"
      className="flex flex-col items-center justify-center py-20 relative overflow-hidden w-full select-none"
    >
      {/* Background Liquid blobs */}
      <div className="absolute top-[30%] right-[-10%] w-[30vw] h-[30vw] rounded-full bg-purple-600/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[35vw] h-[35vw] rounded-full bg-cyan-600/10 blur-[130px] pointer-events-none" />

      {/* Profile Header */}
      <div className="w-full max-w-6xl px-6 z-10 flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full p-1 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 shadow-xl">
            <div className="w-full h-full rounded-full bg-black flex items-center justify-center overflow-hidden border border-black">
              <img
                src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=200&auto=format&fit=crop"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Live syncing indicator */}
            <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-green-500 border border-black flex items-center justify-center shadow">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl md:text-2xl font-black text-white tracking-tight">
                @{username}
              </h2>
              <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${
                source === "live" 
                  ? "bg-green-500/10 border-green-500/20 text-green-400" 
                  : "bg-purple-500/10 border-purple-500/20 text-purple-400"
              }`}>
                {source === "live" ? "Live Feed" : "Cinematic Demo"}
              </span>
            </div>
            <p className="text-xs md:text-sm text-gray-400 mt-1 font-semibold">
              Official Instagram Reels & Videography Portfolio
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Refresh Button */}
          <button
            onClick={fetchReels}
            disabled={refreshing}
            className="p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition active:scale-95 disabled:opacity-50"
            title="Refresh Feed"
          >
            <ArrowPathIcon className={`w-5 h-5 ${refreshing ? "animate-spin" : ""}`} />
          </button>

          {/* Token config button */}
          <button
            onClick={() => setShowConfigGuide(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-gray-300 hover:bg-white/10 hover:text-white transition active:scale-95"
          >
            <InformationCircleIcon className="w-4 h-4" />
            <span>Sync Your Account</span>
          </button>

          {/* Follow Instagram Button */}
          <a
            href={`https://instagram.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-yellow-500 via-pink-500 to-purple-600 text-xs font-bold text-white shadow-lg shadow-pink-500/10 hover:shadow-pink-500/25 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <FaInstagram className="text-sm" />
            <span>Follow</span>
          </a>
        </div>
      </div>

      {/* Main Reels Grid */}
      <div className="w-full max-w-6xl px-6 z-10">
        {loading ? (
          // Shimmer Loading Grid
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="aspect-[9/16] w-full rounded-3xl bg-white/5 border border-white/10 animate-pulse flex flex-col justify-end p-5 gap-3"
              >
                <div className="h-4 w-3/4 rounded bg-white/10" />
                <div className="h-3 w-1/2 rounded bg-white/10" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {reels.slice(0, 4).map((reel, idx) => (
              <motion.div
                key={reel.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ y: -6, scale: 1.02 }}
                onClick={() => handleOpenReel(reel)}
                className="group relative aspect-[9/16] w-full rounded-[24px] overflow-hidden cursor-pointer shadow-2xl border border-white/10 bg-black/40 backdrop-blur-sm"
              >
                {/* Sheen gloss overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none z-10" />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 z-10" />

                {/* Thumbnail Image */}
                <img
                  src={reel.thumbnail_url}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 select-none"
                  draggable={false}
                />

                {/* Hover Play Button */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                  <PlayCircleIcon className="w-16 h-16 text-white/90 drop-shadow-lg scale-90 group-hover:scale-100 transition-transform duration-300" />
                </div>

                {/* Metric Badges (Views & Likes) */}
                <div className="absolute top-4 left-4 z-20 flex gap-2">
                  <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 border border-white/10 text-[10px] font-extrabold text-white backdrop-blur-md">
                    <FaEye className="text-cyan-400" />
                    <span>{reel.views}</span>
                  </span>
                  <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 border border-white/10 text-[10px] font-extrabold text-white backdrop-blur-md">
                    <FaHeart className="text-pink-500" />
                    <span>{reel.likes}</span>
                  </span>
                </div>

                {/* Caption Detail Footer */}
                <div className="absolute bottom-0 left-0 right-0 p-5 z-20 flex flex-col gap-1.5">
                  <p className="text-xs text-white font-semibold line-clamp-2 leading-relaxed drop-shadow">
                    {reel.caption || "No caption"}
                  </p>
                  <span className="text-[9px] text-cyan-400 font-extrabold uppercase tracking-wider block">
                    {new Date(reel.timestamp).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox / Video Player Modal */}
      <AnimatePresence>
        {selectedReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-lg p-4"
            onClick={handleCloseReel}
          >
            {/* Close Button */}
            <button
              onClick={handleCloseReel}
              className="absolute top-4 right-4 z-50 p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/15 transition active:scale-95"
            >
              <XMarkIcon className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-zinc-950/80 border border-white/10 rounded-[32px] overflow-hidden flex flex-col md:flex-row shadow-2xl aspect-video md:aspect-auto max-h-[85vh]"
            >
              {/* Left Side: Video Player */}
              <div className="relative flex-1 bg-black flex items-center justify-center md:h-[75vh] aspect-[9/16] max-w-sm mx-auto md:max-w-none">
                <video
                  ref={modalVideoRef}
                  src={selectedReel.media_url}
                  poster={selectedReel.thumbnail_url}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="w-full h-full object-contain"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-[9px] font-extrabold uppercase text-cyan-400 tracking-wider backdrop-blur-md">
                  4K Cinematic Playback
                </span>
              </div>

              {/* Right Side: Details / Metadata */}
              <div className="w-full md:w-[320px] p-6 md:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/10 shrink-0 bg-zinc-950/90 backdrop-blur-md">
                <div className="flex flex-col gap-5">
                  {/* Instagram Username Header */}
                  <div className="flex items-center gap-3 pb-4 border-b border-white/5">
                    <div className="w-10 h-10 rounded-full p-0.5 bg-gradient-to-tr from-yellow-400 to-purple-600">
                      <div className="w-full h-full rounded-full bg-black overflow-hidden flex items-center justify-center">
                        <img
                          src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=100&auto=format&fit=crop"
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-white leading-none">@{username}</h4>
                      <span className="text-[9px] text-gray-400 font-bold mt-1 block">Suraj Hapse Agency</span>
                    </div>
                  </div>

                  {/* Caption */}
                  <div className="flex flex-col gap-2">
                    <span className="text-[9px] text-gray-400 font-extrabold uppercase tracking-wider">Caption</span>
                    <p className="text-xs text-gray-300 leading-relaxed font-semibold max-h-[200px] overflow-y-auto pr-1">
                      {selectedReel.caption || "No caption provided."}
                    </p>
                  </div>

                  {/* Date and stats */}
                  <div className="grid grid-cols-2 gap-4 mt-2 bg-white/5 p-3 rounded-2xl border border-white/5">
                    <div>
                      <span className="text-[8px] text-gray-400 font-bold uppercase block">Views</span>
                      <span className="text-xs text-white font-black mt-0.5 block">{selectedReel.views}</span>
                    </div>
                    <div>
                      <span className="text-[8px] text-gray-400 font-bold uppercase block">Likes</span>
                      <span className="text-xs text-pink-500 font-black mt-0.5 block">{selectedReel.likes}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 mt-6">
                  {/* Action Button: View on Instagram */}
                  <a
                    href={selectedReel.permalink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl bg-gradient-to-r from-yellow-500 via-pink-500 to-purple-600 text-xs font-bold text-white shadow-lg hover:shadow-pink-500/20 hover:scale-[1.02] active:scale-95 transition-all duration-300"
                  >
                    <FaInstagram />
                    <span>View on Instagram</span>
                    <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sync / Access Token Configuration Guide Modal */}
      <AnimatePresence>
        {showConfigGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
            onClick={() => setShowConfigGuide(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-zinc-950 border border-white/10 rounded-[32px] p-6 md:p-8 flex flex-col gap-5 shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowConfigGuide(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition"
              >
                <XMarkIcon className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 flex items-center justify-center text-white">
                  <FaSync className="animate-spin" style={{ animationDuration: '6s' }} />
                </div>
                <div>
                  <h3 className="text-md md:text-lg font-black text-white tracking-tight">Sync Live Instagram Feed</h3>
                  <p className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider mt-0.5">Real-time Automatic Updates</p>
                </div>
              </div>

              <div className="flex flex-col gap-4 text-xs font-semibold text-gray-300 leading-relaxed border-t border-b border-white/5 py-4">
                <p>
                  To sync your actual Instagram Reels automatically, you can add an Instagram Basic Display Access Token to your environment configuration:
                </p>
                <ol className="list-decimal list-inside flex flex-col gap-2 text-gray-400">
                  <li>Go to <a href="https://developers.facebook.com" target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline">developers.facebook.com</a> and create an app.</li>
                  <li>Configure the <strong>Instagram Basic Display API</strong>.</li>
                  <li>Generate a <strong>User Access Token</strong> for <code className="text-white bg-white/5 px-1 py-0.5 rounded">@{username}</code>.</li>
                  <li>Create a file named <code className="text-white bg-white/5 px-1 py-0.5 rounded">.env.local</code> in the project root folder.</li>
                  <li>Add the following line:</li>
                </ol>
                <pre className="bg-black/80 border border-white/5 p-3 rounded-xl text-white font-mono text-[10px] overflow-x-auto select-all">
                  INSTAGRAM_ACCESS_TOKEN=your_generated_access_token_here
                </pre>
                <p className="text-[10px] text-gray-500 leading-normal italic">
                  Note: The server will automatically validate your token and fetch your uploaded Reels dynamically. As long as no token is set, it displays this optimized 4K cinematic demo portfolio feed.
                </p>
              </div>

              <button
                onClick={() => setShowConfigGuide(false)}
                className="w-full py-3 rounded-2xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white border border-white/10 active:scale-95 transition"
              >
                Done
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
