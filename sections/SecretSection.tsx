"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { FaLock, FaUnlock, FaTimes, FaHeart } from "react-icons/fa";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";

interface SecretSectionProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SecretSection({ isOpen, onClose }: SecretSectionProps) {
  const [password, setPassword] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.trim().toLowerCase() === siteConfig.secretPassword.toLowerCase()) {
      setIsUnlocked(true);
      setErrorMsg("");
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.5 } });
    } else {
      setErrorMsg("Incorrect secret code! (Hint: 'xephy') ❤️");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 select-none">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-full max-w-2xl rounded-3xl bg-[#18181B] border border-[#FF4D8D]/40 p-6 sm:p-10 shadow-2xl overflow-hidden text-white"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white/60 hover:text-white"
            >
              <FaTimes size={20} />
            </button>

            {!isUnlocked ? (
              /* Password Gatekeeper Form */
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FF4D8D]/20 text-[#FF4D8D]">
                  <FaLock size={28} />
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-2">
                  Secret Vault Protected
                </h3>
                <p className="text-sm text-[#FFD6E7]/80 max-w-md mb-6 font-sans">
                  Enter our secret passkey to unlock hidden polaroids and a private note for Vibha.
                </p>

                <form onSubmit={handleSubmit} className="w-full max-w-sm flex flex-col gap-4">
                  <input
                    type="password"
                    placeholder="Enter secret password..."
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-full bg-[#09090B] border border-white/20 px-5 py-3 text-center text-sm text-white placeholder-white/40 focus:border-[#FF4D8D] focus:outline-none focus:ring-2 focus:ring-[#FF4D8D]/30"
                  />

                  {errorMsg && (
                    <p className="text-xs text-rose-400 font-semibold">{errorMsg}</p>
                  )}

                  <Button variant="romantic" size="md" icon={<FaUnlock />}>
                    Unlock Vault
                  </Button>
                </form>
              </div>
            ) : (
              /* Unlocked Secret Content */
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                  <FaHeart size={28} className="animate-pulse" />
                </div>

                <h3 className="font-serif text-3xl font-bold text-white mb-3">
                  Welcome to Our Secret Sanctuary ❤️
                </h3>

                <p className="text-base text-[#FFD6E7]/90 font-sans leading-relaxed max-w-lg mb-6">
                  Vibha, you found our private corner of the universe. Here is my solemn promise to you: I will love you through every season, cherish every smile, and hold your hand forever.
                </p>

                {/* Secret Polaroid Gallery */}
                <div className="grid grid-cols-2 gap-4 w-full mb-6">
                  <div className="rounded-2xl overflow-hidden bg-black/40 border border-white/10 p-2">
                    <img
                      src="/images/WhatsApp Image 2026-08-01 at 3.23.09 PM.jpeg"
                      alt="Secret 1"
                      className="h-36 w-full object-cover rounded-xl"
                    />
                    <span className="text-[11px] font-serif text-[#FFD6E7] block mt-2">
                      Our Secret Sunset
                    </span>
                  </div>
                  <div className="rounded-2xl overflow-hidden bg-black/40 border border-white/10 p-2">
                    <img
                      src="/images/WhatsApp Image 2026-08-01 at 3.23.10 PM.jpeg"
                      alt="Secret 2"
                      className="h-36 w-full object-cover rounded-xl"
                    />
                    <span className="text-[11px] font-serif text-[#FFD6E7] block mt-2">
                      Forever Yours, Sarthak
                    </span>
                  </div>
                </div>

                <Button onClick={onClose} variant="secondary" size="md">
                  Close Secret Vault
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
