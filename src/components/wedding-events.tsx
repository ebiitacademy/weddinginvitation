"use client";

import { motion, useReducedMotion } from "framer-motion";
import { wedding } from "@/data/wedding";
import { EventCard } from "@/components/event-card";
import { OrnamentalDivider } from "@/components/floral-ornaments";

/**
 * Section displaying the wedding celebration itinerary across events.
 */
export function WeddingEvents() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section
      id="events"
      className="relative border-t border-champagne/20 bg-beige/30 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-champagne-dark sm:text-xs">
            The Celebrations
          </p>
          <h2 className="mt-3 font-serif text-4xl font-normal text-espresso sm:text-5xl">
            Wedding Events
          </h2>
          <OrnamentalDivider className="mt-5" />
          <p className="mt-6 text-sm leading-relaxed text-espresso/80 sm:text-base">
            Three days of joyful gatherings, timeless traditions, and evening
            celebrations leading up to our vows.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:gap-8">
          {wedding.events.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
