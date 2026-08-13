"use client";

import { useRef, useState } from "react";
import { PlayCircleIcon, XMarkIcon, ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";
import { motion, AnimatePresence } from "framer-motion";

const galleryItems = [
  { type: "image", src: "/gallery/photo1.jpg", alt: "Photo 1" },
  { type: "video", src: "/gallery/video1.mp4", alt: "Video 1" },
  { type: "image", src: "/gallery/photo2.jpg", alt: "Photo 2" },
  { type: "video", src: "/gallery/video2.mp4", alt: "Video 2" },
  { type: "image", src: "/gallery/photo3.jpg", alt: "Photo 3" },
];

export const Gallery = () => {
  const [modal, setModal] = useState<null | { idx: number; type: string }>(null);
  const [filter, setFilter] = useState<"all" | "image" | "video">("all");
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const filteredItems =
    filter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.type === filter);

  const modalIdx = modal
    ? filteredItems.findIndex(
        (item) =>
          item.src === galleryItems[modal.idx].src &&
          item.type === galleryItems[modal.idx].type
      )
    : -1;

  const openModal = (idx: number, type: string) => {
    setModal({ idx, type });
    if (type === "video" && videoRefs.current[idx]) {
      videoRefs.current[idx]?.play();
    }
  };

  const closeModal = () => {
    if (modal?.type === "video" && videoRefs.current[modal.idx]) {
      videoRefs.current[modal.idx]?.pause();
      videoRefs.current[modal.idx]!.currentTime = 0;
    }
    setModal(null);
  };

  const goTo = (direction: "prev" | "next") => {
    if (modal === null || modalIdx === -1) return;
    let newIdx =
      direction === "prev"
        ? (modalIdx - 1 + filteredItems.length) % filteredItems.length
        : (modalIdx + 1) % filteredItems.length;
    const originalIdx = galleryItems.findIndex(
      (item) =>
        item.src === filteredItems[newIdx].src &&
        item.type === filteredItems[newIdx].type
    );
    setModal({ idx: originalIdx, type: filteredItems[newIdx].type });
    if (filteredItems[newIdx].type === "video" && videoRefs.current[originalIdx]) {
      videoRefs.current[originalIdx]?.play();
    }
  };

  return (
    <section
      id="gallery"
      className="flex flex-col items-center justify-center py-20 bg-transparent w-full"
    >
      <h2 className="text-[32px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-10 drop-shadow-lg">
        Photo & Video Gallery
      </h2>
      {/* Filter Option */}
      <div className="flex gap-4 mb-8">
        <button
          className={`px-4 py-2 rounded-full font-semibold transition ${
            filter === "all"
              ? "bg-gradient-to-r from-purple-400 to-cyan-400 text-white shadow"
              : "bg-gray-800 text-gray-300 hover:bg-gray-700"
          }`}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={`px-4 py-2 rounded-full font-semibold transition ${
            filter === "image"
              ? "bg-gradient-to-r from-yellow-400 to-orange-400 text-white shadow"
              : "bg-gray-800 text-gray-300 hover:bg-gray-700"
          }`}
          onClick={() => setFilter("image")}
        >
          Images
        </button>
        <button
          className={`px-4 py-2 rounded-full font-semibold transition ${
            filter === "video"
              ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-white shadow"
              : "bg-gray-800 text-gray-300 hover:bg-gray-700"
          }`}
          onClick={() => setFilter("video")}
        >
          Videos
        </button>
      </div>
      {/* 3D horizontal scroll gallery */}
      <div className="relative w-full max-w-6xl overflow-x-auto">
        <div className="flex gap-8 px-4 pb-4 items-center justify-center">
          {galleryItems
            .filter((item) => filter === "all" || item.type === filter)
            .map((item, idx) => (
              <motion.div
                key={idx}
                className="relative rounded-xl shadow-xl overflow-hidden w-80 h-56 flex-shrink-0 bg-black cursor-pointer group transition-all duration-300 hover:scale-105"
                style={{
                  boxShadow: "0 8px 32px 0 rgba(31,38,135,0.37)",
                  border: "2px solid #06b6d4",
                }}
                onClick={() => openModal(galleryItems.findIndex(i => i.src === item.src && i.type === item.type), item.type)}
              >
                {item.type === "image" ? (
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="object-cover w-full h-full group-hover:blur-[2px] transition"
                  />
                ) : (
                  <>
                    <video
                      ref={el => (videoRefs.current[idx] = el)}
                      src={item.src}
                      className="object-cover w-full h-full group-hover:blur-[2px] transition"
                      muted
                      loop
                      preload="metadata"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-100">
                      <PlayCircleIcon className="w-16 h-16 text-white/80" />
                    </div>
                  </>
                )}
              </motion.div>
            ))}
        </div>
      </div>
      {/* Modal/Lightbox */}
      <AnimatePresence>
        {modal !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              className="relative bg-black rounded-xl shadow-2xl flex items-center justify-center"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={e => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                className="absolute top-2 right-2 z-10 bg-black/60 rounded-full p-2 hover:bg-black/90"
                onClick={closeModal}
              >
                <XMarkIcon className="w-7 h-7 text-white" />
              </button>
              {/* Left/Right Navigation */}
              <button
                className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full p-2 shadow-lg hover:scale-110 transition"
                onClick={() => goTo("prev")}
              >
                <ChevronLeftIcon className="w-7 h-7 text-white" />
              </button>
              <button
                className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full p-2 shadow-lg hover:scale-110 transition"
                onClick={() => goTo("next")}
              >
                <ChevronRightIcon className="w-7 h-7 text-white" />
              </button>
              {/* Main Content */}
              {galleryItems[modal.idx].type === "image" ? (
                <img
                  src={galleryItems[modal.idx].src}
                  alt={galleryItems[modal.idx].alt}
                  className="max-w-[90vw] max-h-[80vh] rounded-xl"
                />
              ) : (
                <video
                  ref={el => (videoRefs.current[modal.idx] = el)}
                  src={galleryItems[modal.idx].src}
                  controls
                  autoPlay
                  className="max-w-[90vw] max-h-[80vh] rounded-xl bg-black"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};