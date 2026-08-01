"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCalendarAlt, FaMapMarkerAlt, FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { timelineData, TimelineItem } from "@/data/timeline";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1200&auto=format&fit=crop";

export function TimelineSection() {
  const [selectedItem, setSelectedItem] = useState<TimelineItem | null>(null);

  const openModal = (item: TimelineItem) => {
    setSelectedItem(item);
  };

  const closeModal = () => {
    setSelectedItem(null);
  };

  const handleNext = () => {
    if (!selectedItem) return;
    const currentIndex = timelineData.findIndex((i) => i.id === selectedItem.id);
    const nextIndex = (currentIndex + 1) % timelineData.length;
    setSelectedItem(timelineData[nextIndex]);
  };

  const handlePrev = () => {
    if (!selectedItem) return;
    const currentIndex = timelineData.findIndex((i) => i.id === selectedItem.id);
    const prevIndex = (currentIndex - 1 + timelineData.length) % timelineData.length;
    setSelectedItem(timelineData[prevIndex]);
  };

  return (
    <section id="timeline" className="relative py-20 sm:py-28 overflow-hidden select-none">
      <Container size="xl">
        <SectionTitle
          tagline="Sarthak & Vibha's Chapters"
          title="Our Relationship Timeline"
          subtitle="Click on any milestone to open our private memory vault."
        />

        {/* Desktop View: Horizontal Cards */}
        <div className="hidden lg:grid lg:grid-cols-5 gap-6 max-w-7xl mx-auto items-stretch">
          {timelineData.map((item) => (
            <GlassCard
              key={item.id}
              onClick={() => openModal(item)}
              className="cursor-pointer group flex flex-col h-full border-white/10 hover:border-[#FF4D8D]/60 transition-all p-5"
            >
              <div className="relative h-44 w-full rounded-xl overflow-hidden mb-4">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = FALLBACK_IMAGE;
                  }}
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#18181B] via-transparent to-transparent opacity-80" />
                <span className="absolute bottom-2 left-2 text-[11px] font-semibold text-[#FFD6E7] bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md">
                  {item.date}
                </span>
              </div>

              <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#FF4D8D] transition-colors mb-2 line-clamp-1">
                {item.title}
              </h3>
              <p className="text-xs text-[#FFD6E7]/70 font-sans line-clamp-3 leading-relaxed flex-grow">
                {item.description}
              </p>
              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-[#FF4D8D] font-medium">
                <span>View Details</span>
                <span>→</span>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Mobile View: Vertical Timeline */}
        <div className="lg:hidden relative border-l-2 border-[#FF4D8D]/30 ml-4 sm:ml-8 pl-6 flex flex-col gap-8">
          {timelineData.map((item) => (
            <div key={item.id} className="relative">
              <div className="absolute -left-[31px] top-4 h-4 w-4 rounded-full bg-[#FF4D8D] border-4 border-[#09090B] shadow-[0_0_10px_rgba(255,77,141,0.8)]" />

              <GlassCard
                onClick={() => openModal(item)}
                className="cursor-pointer border-white/10 hover:border-[#FF4D8D]/50 p-5"
              >
                <div className="relative h-40 w-full rounded-xl overflow-hidden mb-3">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = FALLBACK_IMAGE;
                    }}
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="text-xs font-semibold text-[#FF4D8D]">{item.date}</span>
                <h3 className="font-serif text-lg font-bold text-white mt-1 mb-2">{item.title}</h3>
                <p className="text-xs text-[#FFD6E7]/80 line-clamp-2">{item.description}</p>
              </GlassCard>
            </div>
          ))}
        </div>
      </Container>

      {/* Modal Popup for Event Details */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6 select-none">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-2xl rounded-3xl bg-[#18181B] border border-[#FF4D8D]/40 p-6 sm:p-8 text-white shadow-2xl overflow-hidden"
            >
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-[#FF4D8D] transition-colors"
              >
                <FaTimes size={16} />
              </button>

              <button
                onClick={handlePrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-[#FF4D8D] transition-colors"
              >
                <FaChevronLeft size={16} />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-[#FF4D8D] transition-colors"
              >
                <FaChevronRight size={16} />
              </button>

              <div className="relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden mb-6 shadow-inner">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = FALLBACK_IMAGE;
                  }}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#18181B] via-transparent to-transparent opacity-80" />
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-[#FF4D8D] font-semibold mb-3">
                <span className="flex items-center gap-1.5 bg-[#FF4D8D]/15 px-3 py-1 rounded-full border border-[#FF4D8D]/30">
                  <FaCalendarAlt size={12} />
                  {selectedItem.date}
                </span>
                {selectedItem.location && (
                  <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full text-[#FFD6E7]">
                    <FaMapMarkerAlt size={12} />
                    {selectedItem.location}
                  </span>
                )}
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-3">
                {selectedItem.title}
              </h3>
              <p className="text-sm text-[#FFD6E7]/80 font-sans leading-relaxed">
                {selectedItem.description}
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
