"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { wedding } from "@/data/wedding";
import { CornerFloral, OrnamentalDivider } from "@/components/floral-ornaments";

interface HeroSectionProps {
  animateEntrance: boolean;
}

/**
 * Full-screen luxury wedding editorial cover hero section.
 */
export function HeroSection({ animateEntrance }: HeroSectionProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  const reveal = (delay: number) => ({
    initial: prefersReducedMotion
      ? { opacity: 1, y: 0 }
      : { opacity: 0, y: 18 },
    animate: animateEntrance
      ? { opacity: 1, y: 0 }
      : prefersReducedMotion
        ? { opacity: 1, y: 0 }
        : { opacity: 0, y: 18 },
    transition: {
      delay: prefersReducedMotion ? 0 : delay,
      duration: prefersReducedMotion ? 0.15 : 0.75,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  const handleScrollToDetails = () => {
    const target = document.getElementById("countdown");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="paper-texture relative flex items-center overflow-hidden bg-ivory py-16 sm:py-24"
    >
      {/* Subtle radial glow & editorial gold frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 25% 30%, rgba(196, 154, 85, 0.1) 0%, transparent 55%), radial-gradient(circle at 80% 75%, rgba(123, 128, 103, 0.08) 0%, transparent 50%)",
        }}
      />
      <CornerFloral
        position="top-left"
        className="pointer-events-none absolute left-2 top-2 h-24 w-24 opacity-65 sm:left-5 sm:top-5 sm:h-36 sm:w-36"
      />
      <CornerFloral
        position="bottom-right"
        className="pointer-events-none absolute bottom-2 right-2 h-24 w-24 opacity-65 sm:bottom-5 sm:right-5 sm:h-36 sm:w-36"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-14">
        {/* Editorial Typography Column */}
        <div className="text-center lg:col-span-7 lg:text-left">
          <motion.p
            {...reveal(0.05)}
            className="text-[11px] font-medium uppercase tracking-[0.3em] text-champagne-dark sm:text-xs"
          >
            {wedding.hero.eyebrow}
          </motion.p>

          <motion.h1
            {...reveal(0.18)}
            className="mt-5 font-script text-6xl leading-[1.08] text-espresso sm:text-7xl lg:text-8xl"
          >
            {wedding.couple.bride}{" "}
            <span className="font-serif text-4xl italic text-champagne sm:text-5xl lg:text-6xl">
              &amp;
            </span>{" "}
            {wedding.couple.groom}
          </motion.h1>

          <motion.div
            {...reveal(0.3)}
            className="mt-6 flex justify-center lg:justify-start"
          >
            <OrnamentalDivider />
          </motion.div>

          <motion.p
            {...reveal(0.4)}
            className="mt-6 text-xs font-medium uppercase tracking-[0.28em] text-sage sm:text-sm"
          >
            {wedding.hero.tagline}
          </motion.p>

          <motion.div
            {...reveal(0.5)}
            className="mt-6 flex flex-col items-center gap-1.5 lg:items-start"
          >
            <p className="font-serif text-2xl tracking-[0.12em] text-espresso sm:text-3xl">
              {wedding.formattedDate}
            </p>
            <p className="text-sm tracking-[0.14em] text-espresso/75 uppercase">
              {wedding.venue.name} &middot; New York
            </p>
          </motion.div>

          <motion.div
            {...reveal(0.62)}
            className="mt-9 flex justify-center lg:justify-start"
          >
            <button
              type="button"
              onClick={handleScrollToDetails}
              className="group inline-flex items-center gap-2.5 rounded-full border border-champagne bg-espresso px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory shadow-[0_12px_28px_rgba(59,42,32,0.14)] transition-all duration-300 hover:bg-champagne-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
            >
              <span>{wedding.hero.ctaLabel}</span>
              <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>
          </motion.div>
        </div>

        {/* Framed Couple Portrait Column */}
        <motion.div
          {...reveal(0.28)}
          className="relative mx-auto w-full max-w-[360px] sm:max-w-[400px] lg:col-span-5 lg:max-w-none"
        >
          <div className="relative rounded-t-[180px] rounded-b-2xl border border-champagne/45 bg-beige/40 p-3 shadow-[0_24px_60px_rgba(59,42,32,0.12)] sm:p-4">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[168px] rounded-b-xl">
              <Image
                src={wedding.hero.image}
                alt={`${wedding.couple.fullNames} wedding portrait`}
                fill
                priority
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 42vw, 460px"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/15 via-transparent to-transparent"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
