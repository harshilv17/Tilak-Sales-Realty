"use client";

import { motion } from 'framer-motion';

const TickerItems = [
  "Luxury Villas",
  "Premium Plots",
  "Commercial Spaces",
  "Builder Floors",
  "Flats & Apartments",
  "Investment Consulting",
  "NCR's Most Trusted"
];

// Duplicate items to ensure smooth infinite scroll
const TickerItemsDuplicated = [...TickerItems, ...TickerItems, ...TickerItems];

export function Marquee() {
  return (
    <div className="bg-brand-midnight py-4 md:py-6 border-y border-brand-gold/30 overflow-hidden relative flex items-center">
      {/* Gradient Fades for Left and Right edges */}
      <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-brand-midnight to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-brand-midnight to-transparent z-10" />

      <motion.div
        className="flex whitespace-nowrap"
        animate={{
          x: ["0%", "-33.33%"],
        }}
        transition={{
          ease: "linear",
          duration: 30, // Adjust speed here
          repeat: Infinity,
        }}
      >
        {TickerItemsDuplicated.map((item, index) => (
          <div key={index} className="flex items-center mx-4 md:mx-8">
            <span className="font-mono text-brand-gold text-sm md:text-base uppercase tracking-[0.2em]">
              {item}
            </span>
            <span className="mx-4 md:mx-8 text-brand-gold/50">·</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
