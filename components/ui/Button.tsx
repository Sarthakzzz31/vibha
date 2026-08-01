"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "romantic";
  size?: "sm" | "md" | "lg";
  className?: string;
  icon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, variant = "primary", size = "md", className, icon, ...props }, ref) => {
    const baseStyles =
      "relative inline-flex items-center justify-center font-medium transition-all duration-300 rounded-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FF4D8D]/50 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group";

    const variants = {
      primary:
        "bg-gradient-to-r from-[#FF4D8D] to-[#e11d48] text-white shadow-lg shadow-[#FF4D8D]/25 hover:shadow-xl hover:shadow-[#FF4D8D]/40 border border-white/20",
      secondary:
        "bg-[#18181B] text-[#FFD6E7] border border-white/10 hover:border-[#FF4D8D]/40 hover:bg-[#242429]",
      outline:
        "bg-transparent text-[#FFD6E7] border border-[#FF4D8D]/50 hover:bg-[#FF4D8D]/10 hover:border-[#FF4D8D]",
      ghost:
        "bg-transparent text-white/80 hover:text-white hover:bg-white/5",
      romantic:
        "bg-gradient-to-r from-[#FF4D8D] via-[#ec4899] to-[#f59e0b] text-white font-semibold shadow-lg shadow-[#FF4D8D]/30 hover:scale-105 active:scale-95 border border-white/30",
    };

    const sizes = {
      sm: "px-4 py-2 text-xs gap-1.5",
      md: "px-6 py-3 text-sm gap-2",
      lg: "px-8 py-4 text-base gap-3",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-full blur-md" />
        {icon && <span className="relative z-10">{icon}</span>}
        <span className="relative z-10">{children}</span>
      </motion.button>
    );
  }
);

Button.displayName = "Button";
