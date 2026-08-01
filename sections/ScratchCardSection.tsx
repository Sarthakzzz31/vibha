"use client";

import React, { useRef, useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { siteConfig } from "@/config/site";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Container } from "@/components/ui/Container";

export function ScratchCardSection() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = (canvas.width = 340);
    const height = (canvas.height = 180);

    // Fill cover overlay with romantic gradient
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "#FF4D8D");
    gradient.addColorStop(0.5, "#e11d48");
    gradient.addColorStop(1, "#f59e0b");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Overlay text
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 16px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Scratch Here to Reveal Surprise! ✨", width / 2, height / 2 + 5);

    let isDrawing = false;

    const scratch = (x: number, y: number) => {
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();
      checkScratchPercentage();
    };

    const checkScratchPercentage = () => {
      if (isRevealed) return;
      const imageData = ctx.getImageData(0, 0, width, height);
      const pixels = imageData.data;
      let clearPixels = 0;

      for (let i = 3; i < pixels.length; i += 4) {
        if (pixels[i] === 0) clearPixels++;
      }

      const percentage = (clearPixels / (pixels.length / 4)) * 100;
      if (percentage > 40 && !isRevealed) {
        setIsRevealed(true);
        confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
      }
    };

    const getCoords = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      if ("touches" in e) {
        return {
          x: e.touches[0].clientX - rect.left,
          y: e.touches[0].clientY - rect.top,
        };
      }
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const handleStart = (e: MouseEvent | TouchEvent) => {
      isDrawing = true;
      const { x, y } = getCoords(e);
      scratch(x, y);
    };

    const handleMove = (e: MouseEvent | TouchEvent) => {
      if (!isDrawing) return;
      const { x, y } = getCoords(e);
      scratch(x, y);
    };

    const handleEnd = () => {
      isDrawing = false;
    };

    canvas.addEventListener("mousedown", handleStart);
    canvas.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseup", handleEnd);

    canvas.addEventListener("touchstart", handleStart);
    canvas.addEventListener("touchmove", handleMove);
    window.addEventListener("touchend", handleEnd);

    return () => {
      canvas.removeEventListener("mousedown", handleStart);
      canvas.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", handleEnd);
      canvas.removeEventListener("touchstart", handleStart);
      canvas.removeEventListener("touchmove", handleMove);
      window.removeEventListener("touchend", handleEnd);
    };
  }, [isRevealed]);

  return (
    <section id="scratch" className="relative py-20 sm:py-28 overflow-hidden select-none">
      <Container size="md">
        <SectionTitle
          tagline="Hidden Reward"
          title="Scratch Card Surprise"
          subtitle="Use your finger or cursor to scratch off the foil overlay!"
        />

        <div className="flex flex-col items-center justify-center">
          <div className="relative h-[180px] w-[340px] rounded-2xl bg-[#18181B] border-2 border-[#FF4D8D]/50 shadow-2xl flex flex-col items-center justify-center p-6 text-center overflow-hidden">
            {/* Hidden Message Layer Underneath */}
            <p className="font-serif text-base sm:text-lg font-bold text-white leading-snug px-2">
              {siteConfig.scratchReward}
            </p>

            {/* Canvas Scratch Foil Layer */}
            {!isRevealed && (
              <canvas
                ref={canvasRef}
                className="absolute inset-0 cursor-pointer touch-none"
              />
            )}
          </div>

          {isRevealed && (
            <p className="mt-4 text-xs text-[#FF4D8D] font-semibold animate-bounce">
              🎉 Surprise Unlocked! Show this ticket anytime!
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
