"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { FaTimes, FaHeart as HeartIcon } from "react-icons/fa";

export function EasterEggs() {
  const [showKonamiModal, setShowKonamiModal] = useState(false);

  useEffect(() => {
    const konamiSequence = [
      "ArrowUp",
      "ArrowUp",
      "ArrowDown",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ArrowLeft",
      "ArrowRight",
      "b",
      "a",
    ];
    let currentIndex = 0;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Check Konami Code
      if (e.key.toLowerCase() === konamiSequence[currentIndex].toLowerCase()) {
        currentIndex++;
        if (currentIndex === konamiSequence.length) {
          setShowKonamiModal(true);
          confetti({ particleCount: 150, spread: 90, origin: { y: 0.6 } });
          currentIndex = 0;
        }
      } else {
        currentIndex = 0;
      }

      // Check 'H' key for Heart Rain
      if (e.key.toLowerCase() === "h" && !showKonamiModal) {
        triggerHeartRain();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showKonamiModal]);

  const triggerHeartRain = () => {
    const end = Date.now() + 3000;
    const colors = ["#FF4D8D", "#e11d48", "#FFD6E7"];

    const interval: NodeJS.Timeout = setInterval(() => {
      if (Date.now() > end) {
        clearInterval(interval);
        return;
      }
      confetti({
        particleCount: 8,
        angle: 90,
        spread: 120,
        origin: { y: -0.1 },
        colors: colors,
        shapes: ["star"],
      });
    }, 200);
  };

  return (
    <>
      {/* Konami Secret Modal */}
      <AnimatePresence>
        {showKonamiModal && (
          <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 select-none">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative w-full max-w-md rounded-3xl bg-[#18181B] border border-[#FF4D8D]/40 p-8 text-center shadow-2xl"
            >
              <button
                onClick={() => setShowKonamiModal(false)}
                className="absolute top-4 right-4 text-white/60 hover:text-white"
              >
                <FaTimes size={18} />
              </button>

              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FF4D8D]/20 text-[#FF4D8D]">
                <HeartIcon size={32} className="animate-bounce" />
              </div>

              <h3 className="font-serif text-2xl font-bold text-white mb-2">
                🎮 Cheat Code Unlocked!
              </h3>
              <p className="text-sm text-[#FFD6E7]/80 font-sans leading-relaxed mb-6">
                You found the secret gamer code! You have unlocked unlimited love, 1,000,000 extra hugs, and eternal happiness forever ❤️
              </p>

              <button
                onClick={() => setShowKonamiModal(false)}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#FF4D8D] to-[#e11d48] text-white font-medium text-sm shadow-lg shadow-[#FF4D8D]/30 hover:scale-105"
              >
                Claim Reward 🥰
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
