"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Calendar,
  Clock,
  Heart,
  MapPin,
  Sparkles,
  Sun,
  Wine,
  ExternalLink,
} from "lucide-react";
import type { EventIconName, WeddingEvent } from "@/data/wedding";
import { cn } from "@/lib/utils";

const EVENT_ICONS: Record<EventIconName, typeof Heart> = {
  sparkles: Sparkles,
  sun: Sun,
  heart: Heart,
  wine: Wine,
};

interface EventCardProps {
  event: WeddingEvent;
  index: number;
}

/**
 * Individual luxury wedding event card with special visual emphasis for
 * the primary Wedding Ceremony.
 */
export function EventCard({ event, index }: EventCardProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const Icon = EVENT_ICONS[event.icon];
  const isFeatured = Boolean(event.featured);

  return (
    <motion.article
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: prefersReducedMotion ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        "relative flex flex-col justify-between rounded-2xl border p-7 transition-shadow duration-300 sm:p-8",
        isFeatured
          ? "paper-texture border-champagne bg-ivory shadow-[0_20px_50px_rgba(196,154,85,0.16)] ring-1 ring-champagne/30"
          : "border-champagne/30 bg-white/80 shadow-[0_10px_30px_rgba(59,42,32,0.05)] hover:shadow-[0_14px_36px_rgba(59,42,32,0.08)]"
      )}
    >
      {isFeatured && (
        <span className="absolute -top-3 left-7 rounded-full border border-champagne bg-champagne px-3.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.22em] text-ivory">
          Main Ceremony
        </span>
      )}

      <div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-champagne-dark">
              {event.subtitle}
            </p>
            <h3 className="mt-1.5 font-serif text-3xl font-normal text-espresso">
              {event.name}
            </h3>
          </div>
          <div
            aria-hidden="true"
            className={cn(
              "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border",
              isFeatured
                ? "border-champagne bg-champagne/15 text-champagne-dark"
                : "border-champagne/35 bg-ivory text-champagne-dark"
            )}
          >
            <Icon className="h-5 w-5" />
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-espresso/80">
          {event.description}
        </p>

        <dl className="mt-6 space-y-2.5 border-t border-champagne/20 pt-5 text-sm text-espresso/85">
          <div className="flex items-center gap-3">
            <Calendar className="h-4 w-4 shrink-0 text-champagne-dark" />
            <dt className="sr-only">Date</dt>
            <dd>
              {event.day}, {event.date}
            </dd>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="h-4 w-4 shrink-0 text-champagne-dark" />
            <dt className="sr-only">Time</dt>
            <dd>{event.time}</dd>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne-dark" />
            <dt className="sr-only">Venue and Address</dt>
            <dd>
              <span className="block font-medium text-espresso">
                {event.venue}
              </span>
              <span className="block text-xs text-espresso/70">
                {event.address}
              </span>
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-champagne/20 pt-5">
        <span className="text-[11px] uppercase tracking-[0.18em] text-sage">
          Attire: {event.dressCode}
        </span>

        <a
          href={event.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne",
            isFeatured
              ? "bg-espresso text-ivory hover:bg-champagne-dark"
              : "border border-champagne/50 bg-ivory text-espresso hover:border-champagne hover:bg-beige/60"
          )}
        >
          <span>Directions</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </motion.article>
  );
}
