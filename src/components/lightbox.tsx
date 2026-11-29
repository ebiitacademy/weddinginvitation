"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryPhoto } from "@/data/wedding";

interface LightboxProps {
  photos: readonly GalleryPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

/**
 * Accessible full-screen photo lightbox with keyboard and touch-swipe support.
 */
export function Lightbox({
  photos,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (currentIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [currentIndex, onClose, onPrev, onNext]);

  const activePhoto = currentIndex !== null ? photos[currentIndex] : null;

  return (
    <AnimatePresence>
      {activePhoto && currentIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo preview: ${activePhoto.caption}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.25 }}
          onClick={onClose}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const diff = touchStartX.current - endX;
            if (Math.abs(diff) > 48) {
              if (diff > 0) onNext();
              else onPrev();
            }
            touchStartX.current = null;
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/92 p-4 backdrop-blur-sm sm:p-8"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label="Close gallery preview"
            className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 bg-espresso/60 text-ivory transition-colors hover:border-champagne hover:bg-espresso sm:right-8 sm:top-8"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Previous Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 bg-espresso/60 text-ivory transition-colors hover:border-champagne hover:bg-espresso sm:left-7"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 bg-espresso/60 text-ivory transition-colors hover:border-champagne hover:bg-espresso sm:right-7"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Image Container */}
          <motion.div
            key={activePhoto.id}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[85vh] w-full max-w-4xl flex-col items-center"
          >
            <div className="relative h-[68vh] w-full overflow-hidden rounded-2xl border border-champagne/35 bg-espresso/40 sm:h-[74vh]">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="(max-width: 768px) 95vw, 900px"
                className="object-contain"
                priority
              />
            </div>

            <div className="mt-4 flex w-full items-center justify-between px-2 text-ivory/90">
              <p className="font-serif text-lg italic sm:text-xl">
                {activePhoto.caption}
              </p>
              <span className="text-xs tracking-[0.2em] text-champagne-light uppercase">
                {currentIndex + 1} / {photos.length}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
