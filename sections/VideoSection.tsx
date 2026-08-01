"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaPlay, FaHeart } from "react-icons/fa";
import { siteConfig } from "@/config/site";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Container } from "@/components/ui/Container";

export function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section id="video" className="relative py-20 sm:py-28 overflow-hidden select-none">
      <Container size="md">
        <SectionTitle
          tagline="Special Message"
          title="A Video Message For You"
          subtitle="Press play to watch a private heartfelt message."
        />

        {/* Video Player Frame with Ambient Glow */}
        <div className="relative max-w-3xl mx-auto rounded-3xl overflow-hidden bg-[#18181B] border-2 border-[#FF4D8D]/40 shadow-2xl shadow-[#FF4D8D]/20 group">
          <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-[#FF4D8D]/15 blur-2xl group-hover:bg-[#FF4D8D]/30 transition-all duration-500" />

          {!isPlaying ? (
            /* Video Cover Frame */
            <div className="relative h-72 sm:h-96 w-full flex flex-col items-center justify-center bg-gradient-to-br from-[#240612] via-[#130309] to-[#09090B]">
              <img
                src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1200&auto=format&fit=crop"
                alt="Video Cover"
                className="absolute inset-0 h-full w-full object-cover opacity-40 group-hover:opacity-50 transition-opacity"
              />

              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsPlaying(true)}
                className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-tr from-[#FF4D8D] to-[#e11d48] text-white shadow-2xl shadow-[#FF4D8D]/50 border-2 border-white/30"
              >
                <FaPlay size={24} className="ml-1" />
              </motion.button>

              <span className="relative z-10 mt-4 text-sm font-serif font-bold text-white tracking-wide">
                Click to Play Video Message ❤️
              </span>
            </div>
          ) : (
            /* Video Player Element */
            <div className="relative aspect-video w-full">
              <video
                src={siteConfig.videoFile}
                controls
                autoPlay
                className="h-full w-full object-cover rounded-3xl"
              >
                Your browser does not support HTML5 video.
              </video>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
