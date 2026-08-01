"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
}

export function CursorGlow() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    let lastTime = 0;

    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });

      const now = Date.now();
      if (now - lastTime > 120) {
        lastTime = now;
        const newParticle: Particle = {
          id: now + Math.random(),
          x: e.clientX,
          y: e.clientY,
          size: Math.random() * 12 + 8,
        };

        setParticles((prev) => [...prev.slice(-12), newParticle]);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      {/* Soft Cursor Ambient Glow */}
      <div
        className="pointer-events-none fixed z-50 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF4D8D]/15 blur-2xl transition-transform duration-75 ease-out"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
        }}
      />

      {/* Floating Hearts Following Cursor */}
      <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
        <AnimatePresence>
          {particles.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0.9, scale: 0.5, x: p.x - 8, y: p.y - 8 }}
              animate={{ opacity: 0, scale: 1.4, y: p.y - 45 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute text-[#FF4D8D] filter drop-shadow-[0_0_6px_rgba(255,77,141,0.8)]"
              style={{ fontSize: `${p.size}px` }}
            >
              ❤️
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
