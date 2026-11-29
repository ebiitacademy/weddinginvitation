"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Expand } from "lucide-react";
import { wedding } from "@/data/wedding";
import { OrnamentalDivider } from "@/components/floral-ornaments";
import { Lightbox } from "@/components/lightbox";
import { cn } from "@/lib/utils";

/**
 * Editorial wedding photo gallery with responsive masonry-style grid and
 * full-screen lightbox.
 */
export function PhotoGallery() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => setSelectedIndex(null), []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + wedding.gallery.length) % wedding.gallery.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % wedding.gallery.length
    );
  }, []);

  return (
    <section id="gallery" className="relative bg-ivory py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-champagne-dark sm:text-xs">
            Captured Moments
          </p>
          <h2 className="mt-3 font-serif text-4xl font-normal text-espresso sm:text-5xl">
            Photo Gallery
          </h2>
          <OrnamentalDivider className="mt-5" />
          <p className="mt-6 text-sm leading-relaxed text-espresso/80 sm:text-base">
            A glimpse into the quiet details, florals, and atmosphere of our
            celebration.
          </p>
        </motion.div>

        <div className="mt-14 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {wedding.gallery.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: prefersReducedMotion ? 0 : index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Open photo: ${photo.caption}`}
                className="group relative block w-full overflow-hidden rounded-2xl border border-champagne/30 bg-beige/30 text-left shadow-[0_10px_28px_rgba(59,42,32,0.06)] focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              >
                <div
                  className={cn(
                    "relative w-full overflow-hidden",
                    photo.orientation === "portrait"
                      ? "aspect-[3/4]"
                      : "aspect-[4/3]"
                  )}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 360px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="font-serif text-base italic">
                      {photo.caption}
                    </span>
                    <Expand className="h-4 w-4 shrink-0 text-champagne-light" />
                  </div>
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <Lightbox
        photos={wedding.gallery}
        currentIndex={selectedIndex}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
