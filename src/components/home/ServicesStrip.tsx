"use client";

import { motion, Variants } from 'framer-motion';
import { Home, HandCoins, Building2, Scale } from 'lucide-react';

const services = [
  { icon: Home, title: 'Property Search', desc: 'Curated selection of premium residences tailored to discerning tastes.' },
  { icon: HandCoins, title: 'Investment Advisory', desc: 'Data-driven insights for high-yield NCR property investments.' },
  { icon: Building2, title: 'Site Visits', desc: 'Accompanied tours of exclusive neighborhoods and properties.' },
  { icon: Scale, title: 'Legal Assistance', desc: 'End-to-end legal due diligence and transparent documentation.' },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export function ServicesStrip() {
  return (
    <section className="bg-brand-midnight py-20 px-6 md:px-12 border-t border-brand-gold/20 relative z-10">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
      >
        {services.map((service, idx) => (
          <motion.div key={idx} variants={itemVariants} className="group relative">
            <div className="mb-6 w-12 h-12 flex items-center justify-center border border-brand-gold/30 rounded-full bg-brand-surface/5 group-hover:bg-brand-gold transition-all duration-300">
              <service.icon className="w-5 h-5 text-brand-gold group-hover:text-brand-midnight transition-colors" />
            </div>
            <h3 className="font-display text-2xl text-brand-surface mb-3 tracking-wide">
              {service.title}
            </h3>
            <p className="font-sans text-brand-surface/60 text-sm leading-relaxed mb-6">
              {service.desc}
            </p>
            {/* Gold Accent Line */}
            <div className="h-[1px] w-full bg-brand-surface/10 relative">
              <div className="absolute top-0 left-0 h-full bg-brand-gold w-0 group-hover:w-full transition-all duration-500 ease-in-out" />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
