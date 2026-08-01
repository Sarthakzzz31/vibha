"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { FaHeart, FaChevronDown } from "react-icons/fa";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  const [clickCount, setClickCount] = useState(0);
  const [secretText, setSecretText] = useState("");

  const handleTitleClick = () => {
    const nextCount = clickCount + 1;
    setClickCount(nextCount);

    if (nextCount === 7) {
      setSecretText("💖 Secret Message: You are my whole universe!");
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.4 } });
      setClickCount(0);
    }
  };

  const handleMoonDoubleClick = () => {
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.3 },
      colors: ["#FF4D8D", "#f59e0b", "#ffffff", "#FFD6E7"],
    });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center text-center px-4 pt-20 pb-12 overflow-hidden select-none"
    >
      {/* Moon Element for Double Click Easter Egg */}
      <motion.div
        onDoubleClick={handleMoonDoubleClick}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute top-16 sm:top-24 right-[10%] sm:right-[15%] h-20 w-20 sm:h-28 sm:w-28 rounded-full bg-gradient-to-tr from-[#FFD6E7] via-white to-amber-300 opacity-80 blur-[1px] shadow-[0_0_50px_rgba(255,214,231,0.5)] cursor-pointer group"
        title="Double click me for a star burst! 🌟"
      >
        <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
      </motion.div>

      {/* Center Hero Glow */}
      <div className="pointer-events-none absolute h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-[#FF4D8D]/20 blur-[120px] animate-pulse-glow" />

      {/* Main Hero Card Container */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        {/* Decorative Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs sm:text-sm text-[#FFD6E7]"
        >
          <span className="h-2 w-2 rounded-full bg-[#FF4D8D] animate-ping" />
          <span className="font-medium tracking-wide">A Love Story Written For You</span>
        </motion.div>

        {/* Hero Title (Interactive: Click 7 times) */}
        <motion.h1
          onClick={handleTitleClick}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight leading-none cursor-pointer hover:scale-[1.01] transition-transform"
        >
          Happy Girlfriend's Day{" "}
          <span className="inline-block text-[#FF4D8D] filter drop-shadow-[0_0_20px_rgba(255,77,141,0.8)] animate-heart-beat">
            ❤️
          </span>
        </motion.h1>

        {/* Click 7 Times Feedback */}
        {secretText && (
          <motion.p
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-3 text-sm font-semibold text-[#FF4D8D] bg-[#FF4D8D]/10 px-4 py-1.5 rounded-full border border-[#FF4D8D]/30"
          >
            {secretText}
          </motion.p>
        )}

        {/* Subtitle from siteConfig */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-6 text-base sm:text-xl text-[#FFD6E7]/80 max-w-2xl font-sans font-light leading-relaxed px-4"
        >
          {siteConfig.heroMessage || siteConfig.customHeroMessage}
        </motion.p>

        {/* Call to Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <a href="#counter">
            <Button variant="romantic" size="lg">
              Begin Our Journey ❤️
            </Button>
          </a>
        </motion.div>
      </div>

      {/* Elegant Scroll Indicator */}
      <motion.a
        href="#counter"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{
          opacity: { delay: 1, duration: 1 },
          y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-8 z-10 flex flex-col items-center text-xs text-[#FFD6E7]/60 hover:text-white transition-colors"
      >
        <span className="mb-2 tracking-widest uppercase text-[10px]">Scroll Down</span>
        <FaChevronDown size={14} className="text-[#FF4D8D]" />
      </motion.a>
    </section>
  );
}
