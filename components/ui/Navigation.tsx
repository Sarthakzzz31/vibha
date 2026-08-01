"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaHeart, FaBars, FaTimes, FaLock } from "react-icons/fa";
import { siteConfig } from "@/config/site";

interface NavigationProps {
  onOpenSecret: () => void;
}

export function Navigation({ onOpenSecret }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Our Story", href: "#counter" },
    { label: "Timeline", href: "#timeline" },
    { label: "Gallery", href: "#gallery" },
    { label: "100 Reasons", href: "#reasons" },
    { label: "Love Letter", href: "#letter" },
    { label: "Quiz", href: "#quiz" },
    { label: "Surprise", href: "#scratch" },
    { label: "Wish Jar", href: "#wishes" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-[#09090B]/80 backdrop-blur-md border-b border-white/10 py-3 shadow-lg"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#hero"
          className="flex items-center gap-2 font-serif text-xl sm:text-2xl font-bold text-white group"
        >
          <FaHeart className="text-[#FF4D8D] text-lg transition-transform duration-300 group-hover:scale-125" />
          <span>{siteConfig.siteName}</span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs uppercase tracking-wider text-white/80 hover:text-[#FF4D8D] transition-colors font-medium"
            >
              {link.label}
            </a>
          ))}

          {/* Secret Page Vault Button */}
          <button
            onClick={onOpenSecret}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FF4D8D]/15 border border-[#FF4D8D]/30 text-xs font-semibold text-[#FFD6E7] hover:bg-[#FF4D8D]/30 transition-all"
          >
            <FaLock size={10} className="text-[#FF4D8D]" />
            <span>Secret Vault</span>
          </button>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-white/90 hover:text-white p-2"
        >
          {mobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#09090B]/95 backdrop-blur-xl border-b border-white/10 px-6 py-6"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-medium text-white/90 hover:text-[#FF4D8D] transition-colors py-1"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSecret();
                }}
                className="mt-2 flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#FF4D8D] text-white text-sm font-semibold"
              >
                <FaLock size={12} />
                <span>Open Secret Vault</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
