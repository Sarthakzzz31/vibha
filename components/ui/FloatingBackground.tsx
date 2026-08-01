"use client";

import React, { useEffect, useRef } from "react";

interface FloatingBackgroundProps {
  showLanterns?: boolean;
  triggerExplosion?: boolean;
}

export function FloatingBackground({ showLanterns = false, triggerExplosion = false }: FloatingBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    // Particles: Stars & Fireflies
    const particleCount = Math.min(80, Math.floor(width / 15));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.8 + 0.5,
      alpha: Math.random() * 0.8 + 0.2,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: (Math.random() - 0.5) * 0.4,
      pulseSpeed: Math.random() * 0.02 + 0.005,
    }));

    // Sky Lanterns
    const lanternCount = showLanterns ? 25 : 0;
    const lanterns = Array.from({ length: lanternCount }, () => ({
      x: Math.random() * width,
      y: height + Math.random() * height,
      size: Math.random() * 14 + 10,
      speedY: Math.random() * 0.8 + 0.3,
      swaySpeed: Math.random() * 0.02 + 0.005,
      swayOffset: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.6 + 0.4,
    }));

    // Heart explosion particles
    const explosionHearts: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      alpha: number;
      decay: number;
      color: string;
    }> = [];

    if (triggerExplosion) {
      const colors = ["#FF4D8D", "#e11d48", "#f59e0b", "#FFD6E7", "#ffffff"];
      for (let i = 0; i < 120; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 2;
        explosionHearts.push({
          x: width / 2,
          y: height / 2,
          size: Math.random() * 16 + 8,
          speedX: Math.cos(angle) * speed,
          speedY: Math.sin(angle) * speed,
          alpha: 1,
          decay: Math.random() * 0.015 + 0.008,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw background ambient stars & fireflies
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        p.alpha += p.pulseSpeed;
        if (p.alpha > 0.9 || p.alpha < 0.2) {
          p.pulseSpeed = -p.pulseSpeed;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 214, 231, ${p.alpha})`;
        ctx.shadowBlur = p.radius * 4;
        ctx.shadowColor = "#FF4D8D";
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Draw sky lanterns if enabled
      if (showLanterns) {
        lanterns.forEach((l) => {
          l.y -= l.speedY;
          l.swayOffset += l.swaySpeed;
          const currentX = l.x + Math.sin(l.swayOffset) * 20;

          if (l.y < -50) {
            l.y = height + 50;
            l.x = Math.random() * width;
          }

          ctx.save();
          ctx.translate(currentX, l.y);

          // Glowing lantern body
          const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, l.size * 1.5);
          gradient.addColorStop(0, `rgba(245, 158, 11, ${l.alpha})`);
          gradient.addColorStop(0.5, `rgba(255, 77, 141, ${l.alpha * 0.7})`);
          gradient.addColorStop(1, "rgba(255, 77, 141, 0)");

          ctx.beginPath();
          ctx.arc(0, 0, l.size * 1.5, 0, Math.PI * 2);
          ctx.fillStyle = gradient;
          ctx.fill();

          ctx.fillStyle = `rgba(255, 230, 200, ${l.alpha})`;
          ctx.fillRect(-l.size / 3, -l.size / 2, (l.size * 2) / 3, l.size);
          ctx.restore();
        });
      }

      // Draw explosion hearts
      if (explosionHearts.length > 0) {
        explosionHearts.forEach((h, index) => {
          h.x += h.speedX;
          h.y += h.speedY;
          h.alpha -= h.decay;

          if (h.alpha <= 0) {
            explosionHearts.splice(index, 1);
            return;
          }

          ctx.save();
          ctx.translate(h.x, h.y);
          ctx.scale(h.size / 20, h.size / 20);
          ctx.fillStyle = h.color;
          ctx.globalAlpha = h.alpha;

          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(-10, -10, -20, 5, 0, 15);
          ctx.bezierCurveTo(20, 5, 10, -10, 0, 0);
          ctx.fill();
          ctx.restore();
        });
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [showLanterns, triggerExplosion]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-70"
    />
  );
}
