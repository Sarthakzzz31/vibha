"use client";

import React from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { useRelationshipCounter } from "@/hooks/useRelationshipCounter";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";

export function CounterSection() {
  const timeElapsed = useRelationshipCounter(siteConfig.anniversaryDate);

  const counterItems = [
    { label: "Years", value: timeElapsed.years },
    { label: "Months", value: timeElapsed.months },
    { label: "Days", value: timeElapsed.days },
    { label: "Hours", value: timeElapsed.hours },
    { label: "Minutes", value: timeElapsed.minutes },
    { label: "Seconds", value: timeElapsed.seconds },
  ];

  return (
    <section id="counter" className="relative py-20 sm:py-28 overflow-hidden select-none">
      <Container>
        <SectionTitle
          tagline="Live Counter"
          title="Our Journey So Far"
          subtitle="Every second spent with you is a second I fall deeper in love."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {counterItems.map((item, idx) => (
            <GlassCard
              key={item.label}
              glow={item.label === "Seconds"}
              className="flex flex-col items-center justify-center p-6 text-center group border-white/10 hover:border-[#FF4D8D]/50"
            >
              <motion.div
                key={item.value}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-[#FFD6E7]"
              >
                {String(item.value).padStart(2, "0")}
              </motion.div>
              <span className="mt-2 text-xs uppercase tracking-widest text-[#FF4D8D] font-semibold">
                {item.label}
              </span>
            </GlassCard>
          ))}
        </div>

        {/* Romantic Caption underneath counter */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 text-center text-sm sm:text-base text-[#FFD6E7]/70 font-sans italic"
        >
          "...and counting forever ❤️"
        </motion.p>
      </Container>
    </section>
  );
}
