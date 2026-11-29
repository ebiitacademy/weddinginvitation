"use client";

import { motion, type MotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollRodProps {
  position: "top" | "bottom";
  rotation?: MotionValue<number>;
  className?: string;
}

/**
 * Rolled ivory parchment cylinder with antique champagne-gold finials.
 */
export function ScrollRod({ position, rotation, className }: ScrollRodProps) {
  return (
    <div
      className={cn(
        "relative z-30 flex w-full items-center justify-center",
        className
      )}
    >
      {/* Left gold finial */}
      <div aria-hidden="true" className="flex shrink-0 items-center">
        <span className="h-4 w-2.5 rounded-l-full border border-champagne-dark/40 bg-gradient-to-b from-[#EBD5A7] via-[#C49A55] to-[#8C672A] shadow-sm sm:h-5 sm:w-3" />
        <span className="h-6 w-2 rounded-sm border border-champagne-dark/40 bg-gradient-to-b from-[#F0DCB3] via-[#C49A55] to-[#8C672A] sm:h-7 sm:w-2.5" />
      </div>

      {/* Rolled parchment cylinder */}
      <div
        aria-hidden="true"
        className="relative h-8 flex-1 overflow-hidden rounded-full border border-champagne/55 shadow-[0_8px_20px_rgba(59,42,32,0.16)] sm:h-10"
        style={{
          background:
            position === "top"
              ? "linear-gradient(180deg, #E8DBC5 0%, #FAF5EC 42%, #EFE4D1 82%, #D7C4A3 100%)"
              : "linear-gradient(180deg, #D7C4A3 0%, #FAF5EC 38%, #F2E8D6 78%, #DFCDAE 100%)",
        }}
      >
        <motion.div
          style={rotation ? { rotate: rotation } : undefined}
          className="h-full w-full opacity-25"
        >
          <div className="h-px w-full translate-y-3 bg-champagne/50 sm:translate-y-3.5" />
          <div className="h-px w-full translate-y-5 bg-espresso/15 sm:translate-y-6" />
        </motion.div>
      </div>

      {/* Right gold finial */}
      <div aria-hidden="true" className="flex shrink-0 items-center">
        <span className="h-6 w-2 rounded-sm border border-champagne-dark/40 bg-gradient-to-b from-[#F0DCB3] via-[#C49A55] to-[#8C672A] sm:h-7 sm:w-2.5" />
        <span className="h-4 w-2.5 rounded-r-full border border-champagne-dark/40 bg-gradient-to-b from-[#EBD5A7] via-[#C49A55] to-[#8C672A] shadow-sm sm:h-5 sm:w-3" />
      </div>
    </div>
  );
}
