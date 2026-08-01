"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  glow?: boolean;
}

export function GlassCard({
  children,
  className,
  hoverEffect = true,
  glow = false,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={
        hoverEffect
          ? { y: -6, transition: { duration: 0.3 } }
          : undefined
      }
      className={cn(
        "relative rounded-2xl bg-[#18181B]/80 backdrop-blur-xl border border-white/10 p-6 transition-all duration-300 shadow-xl overflow-hidden",
        hoverEffect && "hover:border-[#FF4D8D]/40 hover:shadow-2xl hover:shadow-[#FF4D8D]/10",
        glow && "border-[#FF4D8D]/30 shadow-[#FF4D8D]/15",
        className
      )}
      {...props}
    >
      {/* Subtle top reflection glow */}
      <div className="pointer-events-none absolute -left-20 -top-20 h-40 w-40 rounded-full bg-[#FF4D8D]/10 blur-3xl group-hover:bg-[#FF4D8D]/20 transition-all duration-500" />
      {children}
    </motion.div>
  );
}
