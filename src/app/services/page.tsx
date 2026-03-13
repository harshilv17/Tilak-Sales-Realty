"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Search, TrendingUp, Map, FileSignature, Globe2, KeyRound, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Search,
    title: 'Property Search & Shortlisting',
    desc: 'We curate a bespoke selection of premium properties that align perfectly with your lifestyle, vision, and budget. Our exhaustive search process ensures you only view properties that meet our stringent quality standards.',
    image: 'https://images.unsplash.com/photo-1628611225249-6c4caf51434c?ixlib=rb-4.0.3&w=1000&q=80',
  },
  {
    icon: TrendingUp,
    title: 'Investment & ROI Consulting',
    desc: 'Maximize your capital with data-driven insights. We identify emerging hotspots in NCR, analyze market trends, and secure properties with the highest potential for appreciation and rental yield.',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&w=1000&q=80',
  },
  {
    icon: Map,
    title: 'Site Visit Coordination',
    desc: 'Experience properties firsthand with our concierge-level site visit service. We arrange private tours, negotiate with developers for priority access, and provide expert on-site evaluation.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&w=1000&q=80',
  },
  {
    icon: FileSignature,
    title: 'Legal Due Diligence Support',
    desc: 'Navigate the complexities of real estate transactions with complete peace of mind. Our team assists with title verification, RERA compliance checks, and seamless documentation processing.',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66cb85?ixlib=rb-4.0.3&w=1000&q=80',
  },
  {
    icon: Globe2,
    title: 'NRI Property Services',
    desc: 'A dedicated service desk for our global clients. We handle end-to-end property acquisition, legal representation, tax compliance, and remote management for non-resident investors.',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&w=1000&q=80',
  },
  {
    icon: KeyRound,
    title: 'Resale & Rental Management',
    desc: 'Complete asset lifecycle management. Whether you’re looking to exit an investment at a premium or secure top-tier corporate tenants, our network ensures swift and profitable execution.',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?ixlib=rb-4.0.3&w=1000&q=80',
  }
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-brand-surface pt-[72px] md:pt-[88px]">
      
      {/* Hero Header */}
      <section className="bg-brand-midnight py-24 px-6 md:px-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&w=2000&q=80')] bg-cover bg-center opacity-10" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-mono text-brand-gold text-sm tracking-widest uppercase mb-4 block"
          >
            What We Do
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-6xl text-brand-surface mb-6 leading-tight"
          >
            Comprehensive <br className="hidden md:block" /> Property Solutions
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-sans text-brand-surface/70 text-lg max-w-2xl mx-auto"
          >
            From your very first search to the final handover of keys, we provide a sophisticated, concierge-level experience tailored exclusively for the premium real estate market.
          </motion.p>
        </div>
      </section>

      {/* Alternating Service Blocks */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-32">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className={`flex flex-col gap-12 lg:gap-24 items-center ${
                idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'
              }`}
            >
              
              {/* Image Block */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="w-full lg:w-1/2 relative"
              >
                <div className={`absolute ${idx % 2 !== 0 ? '-left-6' : '-right-6'} -bottom-6 w-full h-full border border-brand-gold/30 z-0`} />
                <div className="relative aspect-[4/3] w-full z-10 shadow-2xl">
                  <Image 
                    src={service.image} 
                    alt={service.title} 
                    fill 
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-brand-midnight/10 mix-blend-multiply" />
                </div>
              </motion.div>

              {/* Text Block */}
              <motion.div 
                initial={{ opacity: 0, x: idx % 2 !== 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="w-full lg:w-1/2 max-w-xl"
              >
                <div className="mb-8 w-16 h-16 flex items-center justify-center bg-brand-midnight text-brand-gold rounded-full shadow-lg">
                  <service.icon className="w-8 h-8" />
                </div>
                
                <h2 className="font-display text-3xl md:text-4xl text-brand-midnight mb-6">
                  {service.title}
                </h2>
                
                <div className="w-16 h-1 bg-brand-gold mb-8" />
                
                <p className="font-sans text-brand-text-muted text-lg leading-relaxed mb-8">
                  {service.desc}
                </p>
                
                <Link 
                  href="/contact" 
                  className="inline-flex items-center font-mono text-sm uppercase tracking-widest text-brand-midnight hover:text-brand-gold transition-colors group"
                >
                  Learn More 
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-2" />
                </Link>
              </motion.div>
              
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
