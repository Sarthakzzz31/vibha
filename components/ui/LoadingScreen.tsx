"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaHeart } from "react-icons/fa";

interface LoadingScreenProps {
  onComplete?: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsFinished(true);
            onComplete?.();
          }, 400);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 80);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#09090B] text-white select-none"
        >
          {/* Animated Glowing Heart */}
          <div className="relative mb-8 flex items-center justify-center">
            <motion.div
              animate={{
                scale: [1, 1.25, 1, 1.25, 1],
              }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="text-[#FF4D8D] filter drop-shadow-[0_0_25px_rgba(255,77,141,0.9)]"
            >
              <FaHeart className="h-20 w-20 sm:h-24 sm:w-24" />
            </motion.div>
            <div className="absolute inset-0 h-24 w-24 rounded-full bg-[#FF4D8D]/20 blur-2xl animate-pulse" />
          </div>

          {/* Loading Title & Message */}
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2"
          >
            For Her ❤️
          </motion.h1>

          <p className="text-sm sm:text-base text-[#FFD6E7]/80 font-sans font-light tracking-wide mb-6">
            Loading something made with love...
          </p>

          {/* Progress Bar Container */}
          <div className="relative h-1.5 w-64 sm:w-80 rounded-full bg-white/10 overflow-hidden shadow-inner">
            <motion.div
              className="h-full bg-gradient-to-r from-[#FF4D8D] via-[#e11d48] to-[#f59e0b] rounded-full shadow-[0_0_12px_rgba(255,77,141,0.8)]"
              style={{ width: `${progress}%` }}
              transition={{ ease: "easeOut", duration: 0.2 }}
            />
          </div>

          {/* Percentage */}
          <span className="mt-3 text-xs tracking-widest text-[#FF4D8D] font-mono">
            {progress}%
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
