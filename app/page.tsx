"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IntroLoader } from "@/components/main/intro-loader";
import { Encryption } from "@/components/main/encryption";
import { Hero } from "@/components/main/hero";
import { Projects } from "@/components/main/projects";
import { Skills } from "@/components/main/skills";
import { Offers } from "@/components/main/offers";
import { Reviews } from "@/components/main/reviews"; // Corrected case-sensitive import path
import { Reels } from "@/components/main/reels";
import { Booking } from "@/components/main/booking";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <IntroLoader onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>
      
      <main className="h-full w-full">
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={loading ? {} : { opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="flex flex-col gap-20"
          style={{ display: loading ? "none" : "flex" }}
        >
          <Hero />
          <Skills />
          <Encryption />
          <Projects />
          <Reels />
          <Offers />
          <Reviews />
          <Booking />
        </motion.div>
      </main>
    </>
  );
}
