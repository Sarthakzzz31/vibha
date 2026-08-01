"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaExpand, FaTimes, FaChevronLeft, FaChevronRight, FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";
import { galleryData } from "@/data/gallery";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Container } from "@/components/ui/Container";

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1200&auto=format&fit=crop";

export function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % galleryData.length);
  };

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + galleryData.length) % galleryData.length);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex]);

  const currentItem = lightboxIndex !== null ? galleryData[lightboxIndex] : null;

  return (
    <section id="gallery" className="relative py-20 sm:py-28 overflow-hidden select-none">
      <Container size="xl">
        <SectionTitle
          tagline="Sarthak & Vibha's Memories"
          title="Our Photo Gallery"
          subtitle="Click any photo to view in high definition lightbox."
        />

        {/* Pinterest Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => openLightbox(index)}
              className="relative group cursor-pointer overflow-hidden rounded-2xl bg-[#18181B] border border-white/10 break-inside-avoid shadow-lg"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = FALLBACK_IMAGE;
                }}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-xs text-[#FF4D8D] font-semibold flex items-center gap-1.5 mb-1">
                  <FaCalendarAlt size={10} /> {item.date}
                </span>
                <p className="text-sm font-serif font-bold text-white leading-snug">
                  {item.caption}
                </p>
                <div className="mt-2 flex items-center justify-between text-xs text-white/70">
                  <span className="flex items-center gap-1">
                    <FaMapMarkerAlt size={10} /> {item.location}
                  </span>
                  <FaExpand className="text-[#FF4D8D]" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {currentItem && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 sm:p-8 select-none">
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#FF4D8D] transition-colors"
            >
              <FaTimes size={20} />
            </button>

            <button
              onClick={handlePrev}
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#FF4D8D] transition-colors"
            >
              <FaChevronLeft size={20} />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#FF4D8D] transition-colors"
            >
              <FaChevronRight size={20} />
            </button>

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative max-w-4xl max-h-[85vh] flex flex-col items-center justify-center overflow-hidden rounded-3xl bg-[#18181B] border border-white/20 p-4 sm:p-6 shadow-2xl"
            >
              <img
                src={currentItem.src}
                alt={currentItem.alt}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = FALLBACK_IMAGE;
                }}
                className="max-h-[60vh] w-auto object-contain rounded-xl shadow-md"
              />

              <div className="mt-4 text-center max-w-xl">
                <p className="font-serif text-lg sm:text-xl font-bold text-white">
                  {currentItem.caption}
                </p>
                <div className="mt-2 flex items-center justify-center gap-4 text-xs text-[#FFD6E7]/80">
                  <span className="flex items-center gap-1">
                    <FaCalendarAlt size={12} className="text-[#FF4D8D]" /> {currentItem.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaMapMarkerAlt size={12} className="text-[#FF4D8D]" /> {currentItem.location}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
