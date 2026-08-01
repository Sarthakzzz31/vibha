"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaSearch, FaDice, FaTimes, FaHeart } from "react-icons/fa";
import { reasonsData, ReasonItem } from "@/data/reasons";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";

export function ReasonsSection() {
  const [searchTerm, setSearchTerm] = useState("");
  const [randomReason, setRandomReason] = useState<ReasonItem | null>(null);

  const filteredReasons = reasonsData.filter((r) =>
    r.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const pickRandomReason = () => {
    const randomIndex = Math.floor(Math.random() * reasonsData.length);
    setRandomReason(reasonsData[randomIndex]);
  };

  return (
    <section id="reasons" className="relative py-20 sm:py-28 overflow-hidden select-none">
      <Container size="xl">
        <SectionTitle
          tagline="My Confessions"
          title="100 Reasons I Love You"
          subtitle="A collection of 100 precious reasons why my heart belongs to you."
        />

        {/* Controls: Search Bar & Random Button */}
        <div className="mb-12 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto">
          {/* Search Input */}
          <div className="relative w-full sm:w-96">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 text-sm" />
            <input
              type="text"
              placeholder="Search reasons..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-full bg-[#18181B] border border-white/10 pl-11 pr-4 py-3 text-sm text-white placeholder-white/40 focus:border-[#FF4D8D] focus:outline-none focus:ring-2 focus:ring-[#FF4D8D]/30 transition-all"
            />
          </div>

          {/* Random Reason Button */}
          <Button
            onClick={pickRandomReason}
            variant="secondary"
            size="md"
            icon={<FaDice className="text-[#FF4D8D]" />}
            className="w-full sm:w-auto"
          >
            Pick a Random Reason 🎲
          </Button>
        </div>

        {/* 100 Reasons Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {filteredReasons.slice(0, 24).map((item, index) => (
            <GlassCard
              key={item.id}
              className="flex flex-col justify-between border-white/10 hover:border-[#FF4D8D]/50 p-6 group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-serif text-sm font-bold text-[#FF4D8D]">
                    #{item.id}
                  </span>
                  <FaHeart size={14} className="text-[#FF4D8D]/40 group-hover:text-[#FF4D8D] transition-colors" />
                </div>
                <p className="text-sm font-sans text-white/90 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>

        {filteredReasons.length > 24 && (
          <p className="mt-8 text-center text-xs text-[#FFD6E7]/60">
            Showing 24 of {filteredReasons.length} reasons. Use search to explore all 100!
          </p>
        )}
      </Container>

      {/* Random Reason Modal */}
      <AnimatePresence>
        {randomReason && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 select-none">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative w-full max-w-lg rounded-3xl bg-[#18181B] border border-[#FF4D8D]/40 p-8 text-center shadow-2xl"
            >
              <button
                onClick={() => setRandomReason(null)}
                className="absolute top-4 right-4 text-white/60 hover:text-white"
              >
                <FaTimes size={18} />
              </button>

              <span className="font-serif text-lg font-bold text-[#FF4D8D] uppercase tracking-wider">
                Reason #{randomReason.id}
              </span>

              <p className="mt-4 font-serif text-xl sm:text-2xl font-semibold text-white leading-relaxed">
                "{randomReason.description}"
              </p>

              <div className="mt-8">
                <Button
                  onClick={pickRandomReason}
                  variant="romantic"
                  size="md"
                  icon={<FaDice />}
                >
                  Draw Another Reason 🎲
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
