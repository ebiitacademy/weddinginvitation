"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Calendar, Clock, ExternalLink, MapPin } from "lucide-react";
import { wedding } from "@/data/wedding";
import { OrnamentalDivider } from "@/components/floral-ornaments";

/**
 * Luxury venue showcase section with architectural photography and Google Maps
 * directions link.
 */
export function VenueSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section
      id="venue"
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
            The Destination
          </p>
          <h2 className="mt-3 font-serif text-4xl font-normal text-espresso sm:text-5xl">
            {wedding.venue.name}
          </h2>
          <OrnamentalDivider className="mt-5" />
        </motion.div>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Venue Photo */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-champagne/40 bg-ivory p-3 shadow-[0_20px_50px_rgba(59,42,32,0.1)] sm:p-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                <Image
                  src={wedding.venue.image}
                  alt={`${wedding.venue.name} wedding ceremony hall`}
                  fill
                  sizes="(max-width: 1024px) 92vw, 640px"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
          </motion.div>

          {/* Venue Details Card */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="paper-texture rounded-2xl border border-champagne/35 bg-ivory p-8 shadow-[0_14px_36px_rgba(59,42,32,0.06)] lg:col-span-5"
          >
            <p className="text-sm leading-relaxed text-espresso/80">
              {wedding.venue.description}
            </p>

            <dl className="mt-7 space-y-4 border-t border-champagne/25 pt-6 text-sm text-espresso/85">
              <div className="flex items-start gap-3">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-champagne-dark" />
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.22em] text-champagne-dark">
                    Wedding Date
                  </dt>
                  <dd className="mt-0.5 font-serif text-lg text-espresso">
                    {wedding.formattedDay}, {wedding.formattedDate}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-champagne-dark" />
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.22em] text-champagne-dark">
                    Ceremony Time
                  </dt>
                  <dd className="mt-0.5 font-serif text-lg text-espresso">
                    {wedding.venue.ceremonyTimeLabel}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne-dark" />
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.22em] text-champagne-dark">
                    Address
                  </dt>
                  <dd className="mt-0.5 text-espresso/85">
                    {wedding.venue.address}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-8">
              <a
                href={wedding.venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-champagne bg-espresso px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-champagne-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Optional embedded map if configured in src/data/wedding.ts */}
        {wedding.venue.embedMapUrl && (
          <div className="mt-10 overflow-hidden rounded-2xl border border-champagne/35 bg-ivory p-2 shadow-sm">
            <iframe
              title={`Map of ${wedding.venue.name}`}
              src={wedding.venue.embedMapUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full rounded-xl border-0 sm:h-80"
            />
          </div>
        )}
      </div>
    </section>
  );
}
