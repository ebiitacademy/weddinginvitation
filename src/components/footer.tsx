"use client";

import { ArrowUp, RotateCcw } from "lucide-react";
import { wedding } from "@/data/wedding";
import { CornerFloral, OrnamentalDivider } from "@/components/floral-ornaments";

interface FooterProps {
  onReplayIntro: () => void;
}

/**
 * Elegant wedding footer with couple monogram, romantic message,
 * back-to-top link, and envelope replay trigger.
 */
export function Footer({ onReplayIntro }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="paper-texture relative overflow-hidden border-t border-champagne/30 bg-beige/45 py-16 text-center sm:py-20">
      <CornerFloral
        position="bottom-left"
        className="pointer-events-none absolute bottom-0 left-0 h-28 w-28 opacity-55 sm:h-36 sm:w-36"
      />
      <CornerFloral
        position="bottom-right"
        className="pointer-events-none absolute bottom-0 right-0 h-28 w-28 opacity-55 sm:h-36 sm:w-36"
      />

      <div className="relative z-10 mx-auto max-w-3xl px-6">
        <p className="font-script text-4xl text-espresso sm:text-5xl">
          {wedding.couple.bride} &amp; {wedding.couple.groom}
        </p>
        <p className="mt-2 font-serif text-lg tracking-[0.18em] text-champagne-dark">
          {wedding.formattedDate}
        </p>

        <OrnamentalDivider className="mt-5" />

        <p className="mx-auto mt-5 max-w-md text-sm italic text-espresso/75">
          {wedding.footer.message}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-2 rounded-full border border-champagne/50 bg-ivory px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-espresso transition-colors hover:border-champagne hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          >
            <RotateCcw className="h-3.5 w-3.5 text-champagne-dark" />
            <span>{wedding.footer.replayLabel}</span>
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-champagne/35 bg-transparent px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-espresso/80 transition-colors hover:border-champagne hover:text-espresso focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          >
            <ArrowUp className="h-3.5 w-3.5 text-champagne-dark" />
            <span>{wedding.footer.backToTopLabel}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
