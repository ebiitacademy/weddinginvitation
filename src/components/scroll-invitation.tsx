"use client";

import { useEffect } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { wedding } from "@/data/wedding";
import { CornerFloral, WaxSeal } from "@/components/floral-ornaments";
import { ScrollRod } from "@/components/scroll-rod";

export type ScrollStage = "closed" | "opening" | "revealed";

interface ScrollIntroViewProps {
  stage: "closed" | "opening";
  onUnroll: () => void;
  onSkip: () => void;
  reducedMotion: boolean;
}

const UNROLL_PROGRESS_MAX = 140;

const FLOATING_PETALS = [
  { id: 1, left: "12%", top: "18%", delay: 0, duration: 7.5, size: 10 },
  { id: 2, left: "84%", top: "22%", delay: 1.4, duration: 8.2, size: 8 },
  { id: 3, left: "20%", top: "76%", delay: 2.1, duration: 9, size: 9 },
  { id: 4, left: "78%", top: "72%", delay: 0.7, duration: 7.8, size: 11 },
  { id: 5, left: "48%", top: "12%", delay: 1.9, duration: 8.6, size: 7 },
];

const BURST_PARTICLES = [
  { id: 1, x: -95, y: -40, delay: 0.12 },
  { id: 2, x: 95, y: -45, delay: 0.16 },
  { id: 3, x: -120, y: 35, delay: 0.2 },
  { id: 4, x: 120, y: 30, delay: 0.15 },
  { id: 5, x: -65, y: 95, delay: 0.22 },
  { id: 6, x: 65, y: 95, delay: 0.25 },
];

/**
 * Closed-scroll initial stage. Opens exclusively on click/tap (or keyboard Enter/Space).
 */
export function ScrollIntroView({
  stage,
  onUnroll,
  onSkip,
  reducedMotion,
}: ScrollIntroViewProps) {
  const unrollProgress = useMotionValue(0);
  const isClosed = stage === "closed";

  const sealOpacity = useTransform(unrollProgress, [0, 45], [1, 0], {
    clamp: true,
  });
  const sealScale = useTransform(unrollProgress, [0, 45], [1, 0.72], {
    clamp: true,
  });
  const ribbonScaleX = useTransform(unrollProgress, [0, 55], [1, 1.18], {
    clamp: true,
  });
  const previewHeight = useTransform(
    unrollProgress,
    [0, UNROLL_PROGRESS_MAX],
    [18, 220],
    { clamp: true }
  );
  const rodRotation = useTransform(
    unrollProgress,
    [0, UNROLL_PROGRESS_MAX],
    [0, 360]
  );

  useEffect(() => {
    if (stage === "opening") {
      const controls = animate(unrollProgress, UNROLL_PROGRESS_MAX, {
        duration: reducedMotion ? 0.2 : 0.85,
        ease: [0.22, 1, 0.36, 1],
      });
      return () => controls.stop();
    }
    unrollProgress.set(0);
  }, [stage, unrollProgress, reducedMotion]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Scroll"
      className="paper-texture fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-ivory px-4 py-10 sm:px-6"
    >
      {/* Soft champagne-gold ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(196, 154, 85, 0.14) 0%, rgba(233, 221, 203, 0.2) 38%, rgba(250, 245, 236, 0) 72%)",
        }}
      />

      {/* Delicate outer gold border */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-3 rounded-2xl border border-champagne/30 sm:inset-5"
      />

      {/* Corner botanical decorations */}
      <CornerFloral
        position="top-left"
        className="fixed left-3 top-3 h-28 w-28 opacity-80 sm:left-5 sm:top-5 sm:h-40 sm:w-40"
      />
      <CornerFloral
        position="top-right"
        className="fixed right-3 top-3 h-28 w-28 opacity-80 sm:right-5 sm:top-5 sm:h-40 sm:w-40"
      />
      <CornerFloral
        position="bottom-left"
        className="fixed bottom-3 left-3 h-28 w-28 opacity-80 sm:bottom-5 sm:left-5 sm:h-40 sm:w-40"
      />
      <CornerFloral
        position="bottom-right"
        className="fixed bottom-3 right-3 h-28 w-28 opacity-80 sm:bottom-5 sm:right-5 sm:h-40 sm:w-40"
      />

      {/* Subtle floating petals */}
      {!reducedMotion &&
        FLOATING_PETALS.map((petal) => (
          <motion.span
            key={petal.id}
            aria-hidden="true"
            style={{
              left: petal.left,
              top: petal.top,
              width: petal.size,
              height: petal.size * 1.35,
            }}
            animate={{
              y: [0, -18, 0],
              x: [0, 8, -4, 0],
              rotate: [0, 14, -8, 0],
              opacity: [0.22, 0.45, 0.22],
            }}
            transition={{
              duration: petal.duration,
              delay: petal.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none fixed rounded-full bg-champagne/25 blur-[0.4px]"
          />
        ))}

      {/* Always-available Skip Intro button */}
      <div className="fixed right-6 top-6 z-50 sm:right-9 sm:top-9">
        <button
          type="button"
          onClick={onSkip}
          className="rounded-full border border-champagne/40 bg-ivory/85 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-espresso/80 backdrop-blur-sm transition-colors hover:border-champagne hover:text-espresso focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
        >
          {wedding.invitation.skipButton}
        </button>
      </div>

      {/* Centered Closed Scroll */}
      <div className="relative z-10 mx-auto flex w-full max-w-[520px] flex-col items-center">
        {stage === "opening" &&
          !reducedMotion &&
          BURST_PARTICLES.map((particle) => (
            <motion.span
              key={particle.id}
              aria-hidden="true"
              initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
              animate={{
                opacity: [0, 0.85, 0],
                x: particle.x,
                y: particle.y,
                scale: [0.4, 1, 0.6],
              }}
              transition={{
                duration: 0.9,
                delay: particle.delay,
                ease: "easeOut",
              }}
              className="pointer-events-none absolute left-1/2 top-1/2 z-40 h-2 w-2 rounded-full bg-champagne/75"
            />
          ))}

        <div className="relative flex w-full flex-col items-center">
          <ScrollRod position="top" rotation={rodRotation} />

          {/* Unrolling parchment preview */}
          <motion.div
            style={{ height: previewHeight }}
            className="paper-texture relative z-10 flex w-[88%] flex-col items-center justify-center overflow-hidden border-x border-champagne/45 bg-ivory px-6 text-center shadow-[0_24px_60px_rgba(59,42,32,0.14)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-espresso/10 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-espresso/10 to-transparent"
            />
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-champagne-dark">
              {wedding.invitation.title}
            </p>
            <p className="mt-2 font-script text-4xl text-espresso sm:text-5xl">
              {wedding.couple.bride} &amp; {wedding.couple.groom}
            </p>
            <p className="mt-2 font-serif text-xs tracking-[0.22em] text-espresso/75">
              {wedding.formattedDate}
            </p>
          </motion.div>

          {/* Bottom rod + silk ribbon + wax seal + click target */}
          <div className="relative z-30 flex w-full flex-col items-center">
            <ScrollRod position="bottom" rotation={rodRotation} />

            <motion.div
              style={{ opacity: sealOpacity }}
              className="pointer-events-none absolute -top-9 left-1/2 z-40 flex -translate-x-1/2 flex-col items-center"
            >
              <motion.div
                style={{ scaleX: ribbonScaleX }}
                className="h-14 w-6 rounded-sm border-x border-champagne/60 bg-gradient-to-b from-[#DFC086] via-[#C49A55] to-[#A67C38] shadow-md"
              />
              <motion.div style={{ scale: sealScale }} className="-mt-11">
                <WaxSeal initials={wedding.couple.initials} />
              </motion.div>
            </motion.div>

            {isClosed && (
              <button
                type="button"
                onClick={onUnroll}
                aria-label={`Click to unroll wedding invitation scroll for ${wedding.couple.fullNames}`}
                className="absolute -top-16 inset-x-4 bottom-0 z-50 h-28 cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-4 focus-visible:ring-offset-ivory"
              />
            )}
          </div>
        </div>

        {/* Prompt */}
        <motion.div
          animate={{ opacity: stage === "opening" ? 0 : 1 }}
          transition={{ duration: 0.25 }}
          className="mt-14 flex flex-col items-center text-center sm:mt-16"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-champagne-dark sm:text-xs">
            {wedding.invitation.eyebrow}
          </p>
          <p className="mt-2 font-serif text-lg italic text-espresso/80 sm:text-xl">
            {wedding.invitation.tapPrompt}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
