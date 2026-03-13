"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PropertyCard } from '../ui/PropertyCard';
import { Button } from '../ui/Button';

const properties = [
  {
    id: '1',
    title: 'The Camellias DLF 5',
    location: 'Sector 42, Gurgaon',
    price: '₹40 Cr',
    bhk: '4 BHK',
    area: '7,361 sq.ft.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'PREMIUM' as const,
    type: 'Residential'
  },
  {
    id: '2',
    title: 'M3M Golfestate',
    location: 'Sector 65, Gurgaon',
    price: '₹8.5 Cr',
    bhk: '3 BHK',
    area: '3,800 sq.ft.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    type: 'Residential'
  },
  {
    id: '3',
    title: 'Emaar MGF Digital Greens',
    location: 'Sector 61, Gurgaon',
    price: '₹15 Cr',
    bhk: 'Office',
    area: '5,000 sq.ft.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'HOT' as const,
    type: 'Commercial'
  },
  {
    id: '4',
    title: 'Central Park Resorts',
    location: 'Sector 48, Gurgaon',
    price: '₹6.2 Cr',
    bhk: '4 BHK',
    area: '4,200 sq.ft.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    type: 'Residential'
  },
  {
    id: '5',
    title: 'DLF Cyber City Office',
    location: 'DLF Phase 2, Gurgaon',
    price: '₹22 Cr',
    bhk: 'Retail/Office',
    area: '8,500 sq.ft.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    type: 'Commercial'
  },
  {
    id: '6',
    title: 'Yamuna Expressway Plot',
    location: 'Yamuna Expressway',
    price: '₹2.5 Cr',
    bhk: 'Plot',
    area: '500 sq.yd.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'NEW' as const,
    type: 'Plots'
  }
];

const tabs = ['All', 'Residential', 'Commercial', 'Plots'];

export function FeaturedProperties() {
  const [activeTab, setActiveTab] = useState('All');

  const filtered = properties.filter(p => activeTab === 'All' || p.type === activeTab);

  return (
    <section className="py-24 bg-brand-surface relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header & Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <span className="font-mono text-brand-gold text-sm tracking-widest uppercase mb-4 block">
              Curated Selection
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-brand-midnight">
              Handpicked Properties
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 md:gap-4">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-none font-mono text-xs uppercase tracking-wider transition-all duration-300 border ${
                  activeTab === tab 
                    ? 'bg-brand-midnight text-brand-surface border-brand-midnight' 
                    : 'bg-transparent text-brand-midnight border-brand-midnight/20 hover:border-brand-gold hover:text-brand-gold'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Container */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[500px]">
          <AnimatePresence mode="popLayout">
            {filtered.map((property) => (
              <motion.div
                key={property.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <PropertyCard {...property} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16 text-center">
          <Button variant="outline" size="lg">
            View All Properties
          </Button>
        </div>

      </div>
    </section>
  );
}
