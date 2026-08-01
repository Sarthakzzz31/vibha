"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlay, FaPause, FaMusic, FaVolumeMute, FaVolumeUp } from "react-icons/fa";
import { siteConfig } from "@/config/site";

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    return () => audio.removeEventListener("timeupdate", handleTimeUpdate);
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().catch(() => {
        // Fallback handled
      });
      setIsPlaying(true);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;

    const newTime = (parseFloat(e.target.value) / 100) * audio.duration;
    audio.currentTime = newTime;
    setProgress(parseFloat(e.target.value));
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    if (audioRef.current) {
      audioRef.current.volume = newVol;
      setIsMuted(newVol === 0);
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    if (isMuted) {
      audioRef.current.volume = volume || 0.8;
      setIsMuted(false);
    } else {
      audioRef.current.volume = 0;
      setIsMuted(true);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center select-none">
      <audio
        ref={audioRef}
        src={siteConfig.musicFile}
        loop
        preload="metadata"
      />

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="mr-3 flex items-center gap-3 rounded-2xl bg-[#18181B]/90 backdrop-blur-xl border border-white/10 p-4 shadow-2xl shadow-[#FF4D8D]/10"
          >
            {/* Spinning Album Artwork */}
            <div
              className={`relative h-11 w-11 rounded-full bg-gradient-to-tr from-[#FF4D8D] to-[#f59e0b] flex items-center justify-center shadow-md overflow-hidden ${
                isPlaying ? "animate-spin" : ""
              }`}
              style={{ animationDuration: "8s" }}
            >
              <FaMusic className="text-white text-xs" />
            </div>

            {/* Song Info & Controls */}
            <div className="flex flex-col w-36 sm:w-44">
              <span className="text-xs font-semibold text-white truncate">
                {siteConfig.musicTitle}
              </span>
              <span className="text-[10px] text-[#FFD6E7]/70 truncate">
                {siteConfig.musicArtist}
              </span>

              {/* Progress Slider */}
              <input
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={handleSeek}
                className="mt-1.5 h-1 w-full accent-[#FF4D8D] cursor-pointer bg-white/20 rounded-lg"
              />
            </div>

            {/* Mute/Volume Toggle */}
            <button
              onClick={toggleMute}
              className="text-[#FFD6E7]/70 hover:text-white p-1 transition-colors"
            >
              {isMuted ? <FaVolumeMute size={14} /> : <FaVolumeUp size={14} />}
            </button>

            {/* Mini Volume Bar */}
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="w-12 h-1 accent-[#FF4D8D] cursor-pointer hidden sm:block"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => {
          if (!isExpanded) {
            setIsExpanded(true);
          } else {
            togglePlay();
          }
        }}
        onDoubleClick={() => setIsExpanded(!isExpanded)}
        className={`relative flex h-14 w-14 items-center justify-center rounded-full border border-white/20 text-white shadow-xl backdrop-blur-md transition-all duration-300 ${
          isPlaying
            ? "bg-gradient-to-tr from-[#FF4D8D] to-[#e11d48] shadow-[#FF4D8D]/40"
            : "bg-[#18181B]/80 hover:bg-[#242429]"
        }`}
      >
        <span className="sr-only">Toggle Music Player</span>
        {isPlaying ? (
          <FaPause className="text-base" />
        ) : (
          <FaPlay className="text-base ml-0.5" />
        )}

        {isPlaying && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF4D8D] opacity-75" />
            <span className="relative inline-flex rounded-full h-4 w-4 bg-[#FF4D8D]" />
          </span>
        )}
      </motion.button>
    </div>
  );
}
