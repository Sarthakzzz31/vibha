"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaStar, FaTimes } from "react-icons/fa";
import { wishesData, WishItem } from "@/data/wishes";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function WishJarSection() {
  const [drawnIds, setDrawnIds] = useState<string[]>([]);
  const [currentWish, setCurrentWish] = useState<WishItem | null>(null);

  const drawWish = () => {
    const remainingWishes = wishesData.filter((w) => !drawnIds.includes(w.id));

    if (remainingWishes.length === 0) {
      // Reset drawn list if all drawn
      const firstWish = wishesData[Math.floor(Math.random() * wishesData.length)];
      setDrawnIds([firstWish.id]);
      setCurrentWish(firstWish);
      return;
    }

    const nextWish = remainingWishes[Math.floor(Math.random() * remainingWishes.length)];
    setDrawnIds((prev) => [...prev, nextWish.id]);
    setCurrentWish(nextWish);
  };

  return (
    <section id="wishes" className="relative py-20 sm:py-28 overflow-hidden select-none">
      <Container size="md">
        <SectionTitle
          tagline="Future Promises"
          title="The Magical Wish Jar"
          subtitle="Tap the glowing glass jar to draw a randomized wish for our future."
        />

        <div className="flex flex-col items-center justify-center">
          {/* Glass Jar Animation Container */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={drawWish}
            className="relative cursor-pointer h-64 w-48 rounded-b-3xl rounded-t-lg bg-gradient-to-b from-white/10 via-white/5 to-[#FF4D8D]/20 border-2 border-white/20 backdrop-blur-xl p-6 flex flex-col items-center justify-center shadow-2xl shadow-[#FF4D8D]/20 group"
          >
            {/* Wooden Cork Top */}
            <div className="absolute -top-4 h-6 w-32 rounded-t-md bg-amber-800 border border-amber-900 shadow-md" />

            {/* Glowing Wish Capsules Floating Inside Jar */}
            <div className="relative flex flex-wrap gap-2 justify-center items-center">
              {wishesData.map((_, idx) => (
                <motion.div
                  key={idx}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 2 + (idx % 3), repeat: Infinity, ease: "easeInOut" }}
                  className="h-6 w-10 rounded-full bg-gradient-to-r from-[#FF4D8D] to-[#f59e0b] opacity-80 shadow-sm"
                />
              ))}
            </div>

            <span className="mt-6 text-xs uppercase tracking-widest text-[#FFD6E7] font-semibold text-center group-hover:text-[#FF4D8D] transition-colors">
              Tap Jar to Draw
            </span>
          </motion.div>

          <p className="mt-4 text-xs text-[#FFD6E7]/60">
            Wishes Drawn: {drawnIds.length} / {wishesData.length}
          </p>
        </div>
      </Container>

      {/* Wish Reveal Modal */}
      <AnimatePresence>
        {currentWish && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 select-none">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative w-full max-w-md rounded-3xl bg-[#18181B] border border-[#FF4D8D]/40 p-8 text-center shadow-2xl"
            >
              <button
                onClick={() => setCurrentWish(null)}
                className="absolute top-4 right-4 text-white/60 hover:text-white"
              >
                <FaTimes size={18} />
              </button>

              <span className="text-xs uppercase tracking-widest text-[#FF4D8D] font-semibold bg-[#FF4D8D]/10 px-3 py-1 rounded-full border border-[#FF4D8D]/30 inline-block mb-4">
                ✨ {currentWish.category} Wish
              </span>

              <h3 className="font-serif text-2xl font-bold text-white leading-relaxed mb-6">
                "{currentWish.wish}"
              </h3>

              <Button onClick={drawWish} variant="romantic" size="md" icon={<FaStar />}>
                Draw Another Wish ✨
              </Button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
