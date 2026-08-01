import React from "react";
import { FaHeart } from "react-icons/fa";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#09090B] py-8 text-center text-sm text-[#FFD6E7]/60 font-sans">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center justify-center gap-2">
        <p className="flex items-center gap-1.5 font-medium text-white/90">
          Made with <FaHeart className="text-[#FF4D8D] animate-pulse" /> by{" "}
          <span className="text-[#FF4D8D] font-semibold">{siteConfig.yourName}</span> for{" "}
          <span className="text-[#FF4D8D] font-semibold">{siteConfig.herName}</span>
        </p>
        <p className="text-xs text-white/40">
          © {new Date().getFullYear()} {siteConfig.siteName}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
