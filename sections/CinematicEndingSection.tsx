"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { FaHeart } from "react-icons/fa";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

interface CinematicEndingSectionProps {
  onTriggerExplosion: () => void;
}

export function CinematicEndingSection({ onTriggerExplosion }: CinematicEndingSectionProps) {
  const [isFadedToBlack, setIsFadedToBlack] = useState(false);

  const handleFinalButtonClick = () => {
    onTriggerExplosion();
    confetti({
      particleCount: 200,
      spread: 120,
      origin: { y: 0.5 },
      colors: ["#FF4D8D", "#e11d48", "#f59e0b", "#FFD6E7", "#ffffff"],
    });

    setTimeout(() => {
      setIsFadedToBlack(true);
    }, 2500);
  };

  const handleReplay = () => {
    setIsFadedToBlack(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="ending" className="relative py-28 sm:py-36 overflow-hidden select-none text-center">
      <Container size="md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative z-10 flex flex-col items-center max-w-3xl mx-auto"
        >
          {/* Glowing Heart Icon */}
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#FF4D8D]/20 text-[#FF4D8D] shadow-[0_0_40px_rgba(255,77,141,0.6)]">
            <FaHeart size={36} className="animate-heart-beat" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Our Forever Begins Now
          </h2>

          <p className="text-base sm:text-xl text-[#FFD6E7]/90 font-sans font-light leading-relaxed mb-10">
            {siteConfig.finalMessage}
          </p>

          <Button
            onClick={handleFinalButtonClick}
            variant="romantic"
            size="lg"
            className="text-lg px-10 py-5 shadow-[0_0_30px_rgba(255,77,141,0.6)]"
          >
            I Love You ❤️
          </Button>
        </motion.div>
      </Container>

      {/* Fade to Black Cinematic End Screen */}
      <AnimatePresence>
        {isFadedToBlack && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-black text-white p-6 select-none"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="text-center"
            >
              <FaHeart className="mx-auto h-12 w-12 text-[#FF4D8D] mb-4 animate-pulse" />
              <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-3">
                {siteConfig.siteName}
              </h1>
              <p className="text-sm sm:text-base text-[#FFD6E7]/80 font-sans tracking-widest uppercase mb-8">
                Made with ❤️ by {siteConfig.yourName}
              </p>

              <button
                onClick={handleReplay}
                className="px-6 py-2.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-white hover:bg-white/20 transition-all"
              >
                Replay Our Journey ↺
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
