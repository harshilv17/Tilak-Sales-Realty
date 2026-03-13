"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { AnimatedCounter } from '../ui/AnimatedCounter';

const stats = [
  { value: 500, suffix: '+', label: 'Properties' },
  { value: 12, suffix: '+', label: 'Years Experience' },
  { prefix: '₹', value: 800, suffix: 'Cr+', label: 'Deals Closed' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
];

export function AboutSnapshot() {
  return (
    <section className="py-24 md:py-32 bg-brand-ivory relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
        
        {/* Left: Image & Floating Card */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          {/* Gold Frame Accent */}
          <div className="absolute -inset-4 md:-inset-6 border border-brand-gold/30 rounded-sm z-0" />
          
          <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:mx-0 lg:w-full lg:max-w-none z-10">
            <Image 
              src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Premium Real Estate"
              fill
              className="object-cover rounded-sm shadow-2xl"
            />
            {/* Overlay Gradient for tone */}
            <div className="absolute inset-0 bg-brand-midnight/10 mix-blend-multiply" />
          </div>

          {/* Floating Stat Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="absolute -bottom-8 -right-4 md:-right-12 bg-brand-surface p-6 md:p-8 shadow-xl border-l-2 border-brand-gold z-20 max-w-[200px]"
          >
            <p className="font-display text-4xl text-brand-midnight mb-2">
              <AnimatedCounter value={10} suffix="K+" delay={0.6} />
            </p>
            <p className="font-sans text-xs text-brand-text-muted uppercase tracking-widest leading-relaxed">
              Happy Families Found Their Home
            </p>
          </motion.div>
        </motion.div>

        {/* Right: Content & Counters */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="lg:pl-8"
        >
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-brand-midnight leading-tight mb-8">
            Delhi NCR&apos;s Trusted <br className="hidden md:block"/> Property Partner
          </h2>
          
          <div className="space-y-6 text-brand-text-muted font-sans text-base md:text-lg mb-12">
            <p>
              We believe that acquiring a premium property is more than a transaction — it is the realization of a vision. At Tilak Sales, we bridge the gap between extraordinary homes and the individuals who belong in them.
            </p>
            <p>
              With deep-rooted expertise in the NCR region, our approach is defined by unwavering transparency, bespoke consultancy, and a commitment to curating spaces that reflect true architectural elegance.
            </p>
          </div>

          {/* Grid of Counters */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-t border-brand-gold/20 pt-10">
            {stats.map((stat, idx) => (
              <div key={idx}>
                <p className="font-display text-4xl md:text-5xl text-brand-gold mb-2">
                  <AnimatedCounter 
                    value={stat.value} 
                    prefix={stat.prefix} 
                    suffix={stat.suffix} 
                    delay={0.4 + (idx * 0.1)} 
                  />
                </p>
                <p className="font-mono text-xs text-brand-midnight uppercase tracking-widest">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
