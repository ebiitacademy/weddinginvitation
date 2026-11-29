"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ScrollIntroView,
  type ScrollStage,
} from "@/components/scroll-invitation";
import { ScrollRod } from "@/components/scroll-rod";
import { HeroSection } from "@/components/hero-section";
import { Footer } from "@/components/footer";

interface WeddingExperienceProps {
  children: ReactNode;
}

/**
 * Coordinates the click-to-unroll scroll experience. Once unrolled, ALL wedding
 * content (Hero, Countdown, Events, Gallery, Venue, Footer) lives inside the
 * unrolled parchment scroll framed by top and bottom gold-tipped scroll rods.
 */
export function WeddingExperience({ children }: WeddingExperienceProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [stage, setStage] = useState<ScrollStage>("closed");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const completed = window.sessionStorage.getItem(
          "wedding_intro_completed"
        );
        if (completed === "true") {
          setStage("revealed");
        }
      } catch {
        // Ignore storage access errors in restricted environments
      }
    });
    return () => {
      window.cancelAnimationFrame(frame);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleUnroll = () => {
    if (stage !== "closed") return;
    setStage("opening");

    const revealDelay = prefersReducedMotion ? 220 : 880;
    timerRef.current = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem("wedding_intro_completed", "true");
      } catch {
        // Ignore storage restrictions
      }
      setStage("revealed");
    }, revealDelay);
  };

  const handleSkip = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    try {
      window.sessionStorage.setItem("wedding_intro_completed", "true");
    } catch {
      // Ignore storage restrictions
    }
    setStage("revealed");
  };

  const handleReplayIntro = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    try {
      window.sessionStorage.removeItem("wedding_intro_completed");
    } catch {
      // Ignore storage restrictions
    }
    window.scrollTo({ top: 0, behavior: "auto" });
    setStage("closed");
  };

  const isRevealed = stage === "revealed";

  return (
    <>
      {!isRevealed && (
        <ScrollIntroView
          stage={stage}
          onUnroll={handleUnroll}
          onSkip={handleSkip}
          reducedMotion={prefersReducedMotion}
        />
      )}

      {isRevealed && (
        <div className="min-h-screen bg-[#EDE2CE] py-8 sm:py-14">
          {/* Full-Website Unrolled Parchment Scroll */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 18 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.15 : 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mx-auto flex w-full max-w-6xl flex-col items-center px-2 sm:px-6"
          >
            {/* Top Scroll Cylinder & Gold Finials */}
            <ScrollRod position="top" />

            {/* Continuous Parchment Body holding all sections */}
            <main className="paper-texture relative z-10 w-[94%] border-x border-champagne/45 bg-ivory shadow-[0_24px_80px_rgba(59,42,32,0.16)] sm:w-[95%]">
              {/* Top & bottom rolled-cylinder inner depth shadows */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-10 bg-gradient-to-b from-espresso/10 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 bg-gradient-to-t from-espresso/10 to-transparent"
              />

              {/* Subtle inner gold stationery border along the scroll edges */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-2.5 right-2.5 z-20 border-x border-champagne/20 sm:left-4 sm:right-4"
              />

              <HeroSection animateEntrance={isRevealed} />
              {children}
              <Footer onReplayIntro={handleReplayIntro} />
            </main>

            {/* Bottom Scroll Cylinder & Gold Finials */}
            <ScrollRod position="bottom" />
          </motion.div>
        </div>
      )}
    </>
  );
}
