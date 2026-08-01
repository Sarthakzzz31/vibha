"use client";

import React, { useState } from "react";
import { useLenis } from "@/hooks/useLenis";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { Navigation } from "@/components/ui/Navigation";
import { Footer } from "@/components/ui/Footer";
import { FloatingBackground } from "@/components/ui/FloatingBackground";
import { AnimatedGradient } from "@/components/ui/AnimatedGradient";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { MusicPlayer } from "@/components/ui/MusicPlayer";
import { EasterEggs } from "@/components/ui/EasterEggs";
import { AnimatedDivider } from "@/components/ui/AnimatedDivider";

import { HeroSection } from "@/sections/HeroSection";
import { CounterSection } from "@/sections/CounterSection";
import { TimelineSection } from "@/sections/TimelineSection";
import { GallerySection } from "@/sections/GallerySection";
import { ReasonsSection } from "@/sections/ReasonsSection";
import { LoveLetterSection } from "@/sections/LoveLetterSection";
import { QuizSection } from "@/sections/QuizSection";
import { ScratchCardSection } from "@/sections/ScratchCardSection";
import { WishJarSection } from "@/sections/WishJarSection";
import { SecretSection } from "@/sections/SecretSection";
import { VideoSection } from "@/sections/VideoSection";
import { CinematicEndingSection } from "@/sections/CinematicEndingSection";

export default function Home() {
  useLenis();

  const [isLoading, setIsLoading] = useState(true);
  const [isSecretOpen, setIsSecretOpen] = useState(false);
  const [triggerExplosion, setTriggerExplosion] = useState(false);

  return (
    <>
      {/* Opening Loading Screen */}
      <LoadingScreen onComplete={() => setIsLoading(false)} />

      {!isLoading && (
        <div className="relative min-h-screen bg-[#09090B] text-white">
          {/* Cursor Floating Hearts Glow */}
          <CursorGlow />

          {/* Interactive Background Canvas */}
          <FloatingBackground showLanterns={true} triggerExplosion={triggerExplosion} />

          {/* Background Ambient Gradients */}
          <AnimatedGradient />

          {/* Navigation Bar */}
          <Navigation onOpenSecret={() => setIsSecretOpen(true)} />

          {/* Easter Eggs Listener */}
          <EasterEggs />

          {/* Floating Audio / Music Player */}
          <MusicPlayer />

          {/* Password Protected Secret Vault Modal */}
          <SecretSection isOpen={isSecretOpen} onClose={() => setIsSecretOpen(false)} />

          {/* Main Cinematic Scroll Sections */}
          <main className="relative z-10">
            <HeroSection />
            <AnimatedDivider />

            <CounterSection />
            <AnimatedDivider />

            <TimelineSection />
            <AnimatedDivider />

            <GallerySection />
            <AnimatedDivider />

            <ReasonsSection />
            <AnimatedDivider />

            <LoveLetterSection />
            <AnimatedDivider />

            <QuizSection />
            <AnimatedDivider />

            <ScratchCardSection />
            <AnimatedDivider />

            <WishJarSection />
            <AnimatedDivider />

            <VideoSection />
            <AnimatedDivider />

            <CinematicEndingSection
              onTriggerExplosion={() => setTriggerExplosion(true)}
            />
          </main>

          {/* Footer */}
          <Footer />
        </div>
      )}
    </>
  );
}
