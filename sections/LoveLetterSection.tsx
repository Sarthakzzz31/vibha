"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaEnvelope, FaHeart, FaTimes } from "react-icons/fa";
import { loveLetterData } from "@/data/loveLetter";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Container } from "@/components/ui/Container";

export function LoveLetterSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="letter" className="relative py-20 sm:py-28 overflow-hidden select-none">
      <Container size="md">
        <SectionTitle
          tagline="Handwritten Confession"
          title="Digital Love Letter"
          subtitle="Tap the wax seal to unseal a private letter written just for you."
        />

        {/* Interactive Envelope Container */}
        <div className="flex flex-col items-center justify-center">
          {!isOpen ? (
            <motion.div
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setIsOpen(true)}
              className="relative cursor-pointer w-72 sm:w-96 h-48 sm:h-64 rounded-2xl bg-gradient-to-br from-[#240612] via-[#18181B] to-[#3c0a1f] border-2 border-[#FF4D8D]/40 p-6 flex flex-col items-center justify-center text-center shadow-2xl shadow-[#FF4D8D]/20 group"
            >
              {/* Wax Seal */}
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-[#FF4D8D] to-[#e11d48] text-white shadow-lg shadow-[#FF4D8D]/50 border-2 border-amberGold-400 group-hover:rotate-12 transition-transform duration-300">
                <FaHeart size={24} className="animate-pulse" />
              </div>

              <span className="mt-4 font-serif text-lg font-bold text-white">
                Tap to Open Letter
              </span>
              <span className="text-xs text-[#FFD6E7]/60 mt-1 font-sans">
                Sealed with Love ❤️
              </span>
            </motion.div>
          ) : (
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20 }}
                className="relative w-full max-w-2xl rounded-3xl bg-[#fffdfa] text-zinc-900 p-8 sm:p-12 shadow-2xl border-4 border-roseGold-300 font-serif leading-relaxed"
                style={{
                  backgroundImage: "radial-gradient(#f472b6 0.5px, transparent 0.5px)",
                  backgroundSize: "24px 24px",
                }}
              >
                {/* Close Button */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-800 p-2"
                >
                  <FaTimes size={20} />
                </button>

                {/* Date */}
                <div className="text-right text-xs font-sans text-pink-600 font-semibold mb-6">
                  {loveLetterData.date}
                </div>

                {/* Salutation */}
                <h3 className="text-2xl font-bold text-rose-900 mb-4">
                  {loveLetterData.salutation}
                </h3>

                {/* Body Paragraphs */}
                <div className="space-y-4 text-base sm:text-lg text-zinc-800 font-serif font-light leading-relaxed">
                  {loveLetterData.bodyParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {/* Closing */}
                <div className="mt-8 text-right">
                  <p className="text-sm font-sans text-rose-800 font-medium">
                    {loveLetterData.closing}
                  </p>
                  {/* Handwritten Signature */}
                  <span className="font-handwriting text-3xl sm:text-4xl text-[#FF4D8D] font-bold block mt-1">
                    {loveLetterData.signature}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </Container>
    </section>
  );
}
