"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface AnimatedGradientProps {
  className?: string;
}

export function AnimatedGradient({ className }: AnimatedGradientProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden z-0 opacity-40",
        className
      )}
    >
      <div className="absolute -top-[20%] -left-[10%] h-[500px] w-[500px] rounded-full bg-gradient-to-tr from-[#FF4D8D]/30 to-[#e11d48]/10 blur-[140px] animate-pulse-glow" />
      <div className="absolute top-[40%] -right-[15%] h-[600px] w-[600px] rounded-full bg-gradient-to-br from-[#f59e0b]/20 to-[#FF4D8D]/20 blur-[160px] animate-float-slow" />
      <div className="absolute -bottom-[20%] left-[20%] h-[550px] w-[550px] rounded-full bg-gradient-to-t from-[#be123c]/20 to-[#FFD6E7]/10 blur-[150px] animate-pulse-glow" />
    </div>
  );
}
