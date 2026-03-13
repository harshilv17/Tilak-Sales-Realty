"use client";

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Tilak Sales transformed our property journey. Their understanding of the Gurgaon luxury market helped us secure a family home that exceeded all our expectations, with complete transparency.",
    name: "Rajesh S.",
    location: "DLF Phase 5, Gurgaon"
  },
  {
    quote: "The team's professionalism is unmatched. We were looking for a high-yield commercial space in Noida, and their data-driven insights made the investment decision effortlessly secure.",
    name: "Aarti M.",
    location: "Sector 132, Noida"
  },
  {
    quote: "From the very first site visit to the final registration, the concierge-level service was impeccable. They truly set the gold standard for premium real estate consultancy in Delhi NCR.",
    name: "Vikram K.",
    location: "Vasant Vihar, Delhi"
  }
];

export function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-brand-midnight overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <span className="font-mono text-brand-gold text-sm tracking-widest uppercase mb-4 block">
          Client Experiences
        </span>
        <h2 className="font-display text-4xl md:text-5xl text-brand-surface">
          Words of Trust
        </h2>
      </div>

      <motion.div 
        style={{ x }} 
        className="flex gap-8 px-6 md:px-12 w-max"
      >
        {testimonials.map((t, idx) => (
          <div 
            key={idx} 
            className="w-[85vw] md:w-[600px] bg-brand-surface/5 border-l-2 border-brand-gold p-8 md:p-12 shrink-0 group hover:bg-brand-surface/10 transition-colors duration-500"
          >
            <Quote className="w-10 h-10 text-brand-gold/30 mb-8" />
            <p className="font-serif text-xl md:text-2xl text-brand-surface leading-relaxed mb-8 italic">
              &quot;{t.quote}&quot;
            </p>
            <div>
              <p className="font-mono text-sm text-brand-gold uppercase tracking-widest mb-1">
                {t.name}
              </p>
              <p className="font-sans text-xs text-brand-surface/50">
                {t.location}
              </p>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
