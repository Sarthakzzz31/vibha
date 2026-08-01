"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";

export function AnimatedDivider() {
  return (
    <div className="relative py-12 flex items-center justify-center w-full max-w-4xl mx-auto overflow-hidden">
      <div className="flex-grow h-[1px] bg-gradient-to-r from-transparent via-[#FF4D8D]/40 to-transparent" />
      <motion.div
        animate={{ scale: [1, 1.25, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className="mx-6 text-[#FF4D8D] filter drop-shadow-[0_0_8px_rgba(255,77,141,0.8)]"
      >
        <FaHeart size={18} />
      </motion.div>
      <div className="flex-grow h-[1px] bg-gradient-to-r from-transparent via-[#FF4D8D]/40 to-transparent" />
    </div>
  );
}
