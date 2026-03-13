"use client";

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/Button';

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 w-full h-full -z-10"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1600607687959-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')" 
          }}
        />
        {/* Semi-transparent dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-midnight/90 via-brand-midnight/60 to-brand-midnight/90" />
      </motion.div>

      {/* Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-10 text-center px-6 max-w-5xl mx-auto flex flex-col items-center mt-16"
      >
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl md:text-7xl lg:text-8xl text-brand-surface font-medium leading-tight mb-6"
        >
          Find Your Place in <br className="hidden md:block"/> Delhi NCR
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-brand-gold text-xl md:text-2xl italic tracking-wide mb-12"
        >
          Premium Properties. Trusted Guidance. Since 2012.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto"
        >
          <Button size="lg" className="w-full sm:w-auto min-w-[200px]">
            Explore Properties
          </Button>
          <Button variant="outline" size="lg" className="w-full sm:w-auto min-w-[200px] text-brand-surface border-brand-surface hover:bg-brand-surface/10">
            Book a Consultation
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
