"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { wedding } from "@/data/wedding";
import { padTimeUnit } from "@/lib/utils";
import { OrnamentalDivider } from "@/components/floral-ornaments";

interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  completed: boolean;
}

const emptySubscribe = () => () => {};

function calculateRemaining(targetIso: string): CountdownTime {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();
  const diff = targetMs - nowMs;

  if (Number.isNaN(targetMs) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, completed: false };
}

/**
 * Live hydration-safe countdown to the wedding ceremony.
 */
export function WeddingCountdown() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [timeLeft, setTimeLeft] = useState<CountdownTime>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    completed: false,
  });

  useEffect(() => {
    const initialTick = window.setTimeout(() => {
      setTimeLeft(calculateRemaining(wedding.ceremonyIso));
    }, 0);

    const interval = window.setInterval(() => {
      setTimeLeft(calculateRemaining(wedding.ceremonyIso));
    }, 1000);

    return () => {
      window.clearTimeout(initialTick);
      window.clearInterval(interval);
    };
  }, []);

  const units = [
    { label: "Days", value: mounted ? String(timeLeft.days) : "--" },
    { label: "Hours", value: mounted ? padTimeUnit(timeLeft.hours) : "--" },
    { label: "Minutes", value: mounted ? padTimeUnit(timeLeft.minutes) : "--" },
    { label: "Seconds", value: mounted ? padTimeUnit(timeLeft.seconds) : "--" },
  ];

  return (
    <section
      id="countdown"
      aria-label="Wedding Countdown"
      className="relative border-y border-champagne/25 bg-beige/35 py-16 sm:py-24"
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-4xl px-6 text-center"
      >
        <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-champagne-dark sm:text-xs">
          Counting Down To Forever
        </p>
        <h2 className="mt-3 font-serif text-3xl font-normal tracking-wide text-espresso sm:text-4xl">
          {wedding.formattedDate} &middot; {wedding.venue.ceremonyTimeLabel}
        </h2>
        <p className="mt-1.5 text-xs tracking-[0.16em] text-espresso/65 uppercase">
          {wedding.timezoneLabel}
        </p>

        <OrnamentalDivider className="mt-6" />

        {mounted && timeLeft.completed ? (
          <p className="mt-10 font-serif text-3xl italic text-espresso sm:text-4xl">
            {wedding.afterWeddingMessage}
          </p>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="paper-texture rounded-2xl border border-champagne/35 bg-ivory/90 px-4 py-6 shadow-[0_8px_24px_rgba(59,42,32,0.05)] sm:py-8"
              >
                <span className="block font-serif text-4xl font-light tracking-wider text-espresso tabular-nums sm:text-5xl">
                  {unit.value}
                </span>
                <span className="mt-2 block text-[10px] font-medium uppercase tracking-[0.26em] text-champagne-dark sm:text-xs">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
}
