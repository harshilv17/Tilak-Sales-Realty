"use client";

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, MapPin, Maximize, BedDouble, Calendar, FileCheck2, Phone, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';

// Mock Data
const propertyInfo = {
  id: '1',
  title: 'The Camellias DLF 5',
  location: 'Sector 42, Gurgaon, Delhi NCR',
  price: '₹40,00,00,000',
  images: [
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&w=1200&q=80',
    'https://images.unsplash.com/photo-1600607687959-ce8a6c25118c?ixlib=rb-4.0.3&w=1200&q=80',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&w=1200&q=80',
  ],
  highlights: {
    bhk: '4 BHK',
    area: '7,361 sq.ft.',
    floor: '18th Floor',
    possession: 'Ready to Move',
    rera: 'HRERA-123456',
  },
  overview: "Experience unparalleled luxury at The Camellias, DLF 5. This ultra-premium residence offers panoramic views of the golf course, bespoke interiors, and world-class amenities designed for the global elite. Every corner reflects architectural brilliance and uncompromising quality.",
  amenities: [
    'Clubhouse (130,000 sq.ft.)', 'Private Elevator', 'Golf Course View', 'Chef On Call', 'Spa & Wellness Center', 'Concierge Service', 'Olympic Size Pool', 'Smart Home Automation'
  ]
};

const tabs = ['Overview', 'Amenities', 'Location Map', 'Floor Plan'];

export default function PropertyDetailPage() {
  const [activeTab, setActiveTab] = useState('Overview');
  return (
    <div className="min-h-screen bg-brand-surface pt-[72px] md:pt-[88px]">
      
      {/* Breadcrumbs */}
      <div className="bg-brand-ivory border-b border-brand-midnight/10 py-4 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-brand-text-muted">
          <Link href="/" className="hover:text-brand-gold">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/properties" className="hover:text-brand-gold">Properties</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-brand-midnight">{propertyInfo.title}</span>
        </div>
      </div>

      {/* Hero Gallery */}
      <div className="w-full h-[50vh] md:h-[70vh] flex">
        <div className="w-full md:w-2/3 h-full relative cursor-pointer group">
          <Image 
            src={propertyInfo.images[0]} 
            alt="Main" 
            fill 
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-brand-midnight/10" />
        </div>
        <div className="hidden md:flex w-1/3 h-full flex-col">
          <div className="w-full h-1/2 relative cursor-pointer group overflow-hidden">
            <Image 
              src={propertyInfo.images[1]} 
              alt="Sec" 
              fill 
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="w-full h-1/2 relative cursor-pointer group overflow-hidden border-t-4 border-brand-surface border-l-4">
            <Image 
              src={propertyInfo.images[2]} 
              alt="Third" 
              fill 
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-brand-midnight/40 flex items-center justify-center transition-colors group-hover:bg-brand-midnight/20">
              <span className="text-brand-surface font-mono text-sm tracking-widest uppercase border border-brand-surface/50 px-6 py-2 backdrop-blur-sm">
                View Gallery
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 lg:grid-cols-3 gap-16 relative">
        
        {/* Left Content */}
        <div className="lg:col-span-2">
          
          {/* Header Title */}
          <div className="mb-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-4">
              <div>
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-brand-midnight mb-4 leading-tight">
                  {propertyInfo.title}
                </h1>
                <div className="flex items-center text-brand-text-muted font-sans text-sm md:text-base">
                  <MapPin className="w-4 h-4 mr-2 text-brand-gold" />
                  {propertyInfo.location}
                </div>
              </div>
              <div className="text-left md:text-right">
                <p className="font-mono text-xs uppercase tracking-widest text-brand-text-muted mb-1">Asking Price</p>
                <p className="font-display text-3xl md:text-4xl text-brand-gold">{propertyInfo.price}</p>
              </div>
            </div>
          </div>

          {/* Highlights Bar */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 py-8 border-y border-brand-midnight/10 mb-12">
            <div>
               <p className="font-mono text-[10px] uppercase tracking-widest text-brand-text-muted mb-2 flex items-center gap-1.5"><BedDouble className="w-3 h-3 text-brand-gold"/> Type</p>
               <p className="font-sans text-brand-midnight font-medium">{propertyInfo.highlights.bhk}</p>
            </div>
            <div>
               <p className="font-mono text-[10px] uppercase tracking-widest text-brand-text-muted mb-2 flex items-center gap-1.5"><Maximize className="w-3 h-3 text-brand-gold"/> Area</p>
               <p className="font-sans text-brand-midnight font-medium">{propertyInfo.highlights.area}</p>
            </div>
            <div>
               <p className="font-mono text-[10px] uppercase tracking-widest text-brand-text-muted mb-2 flex items-center gap-1.5"><Calendar className="w-3 h-3 text-brand-gold"/> Floor</p>
               <p className="font-sans text-brand-midnight font-medium">{propertyInfo.highlights.floor}</p>
            </div>
            <div>
               <p className="font-mono text-[10px] uppercase tracking-widest text-brand-text-muted mb-2 flex items-center gap-1.5"><FileCheck2 className="w-3 h-3 text-brand-gold"/> Status</p>
               <p className="font-sans text-brand-midnight font-medium">{propertyInfo.highlights.possession}</p>
            </div>
            <div>
               <p className="font-mono text-[10px] uppercase tracking-widest text-brand-text-muted mb-2">RERA ID</p>
               <p className="font-sans text-brand-midnight font-medium text-sm">{propertyInfo.highlights.rera}</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-8 border-b border-brand-midnight/10 mb-8 overflow-x-auto hide-scrollbar">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 font-mono text-sm uppercase tracking-widest whitespace-nowrap relative transition-colors ${
                  activeTab === tab ? 'text-brand-midnight' : 'text-brand-text-muted hover:text-brand-midnight'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div 
                    layoutId="activeTabProperty"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-gold"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="min-h-[300px]">
            <AnimatePresence mode="wait">
              {activeTab === 'Overview' && (
                <motion.div
                  key="Overview"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="font-display text-2xl text-brand-midnight mb-6">About the Property</h3>
                  <p className="font-sans text-brand-text-muted leading-relaxed text-lg">
                    {propertyInfo.overview}
                  </p>
                </motion.div>
              )}

              {activeTab === 'Amenities' && (
                <motion.div
                  key="Amenities"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="font-display text-2xl text-brand-midnight mb-8">Premium Amenities</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8">
                    {propertyInfo.amenities.map(amenity => (
                      <div key={amenity} className="flex items-center text-brand-text-muted font-sans text-lg">
                        <div className="w-5 h-5 rounded-full bg-brand-gold/10 flex items-center justify-center mr-4 shrink-0">
                          <Check className="w-3 h-3 text-brand-gold" />
                        </div>
                        {amenity}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Placeholders for others */}
              {(activeTab === 'Location Map' || activeTab === 'Floor Plan') && (
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-[400px] bg-brand-ivory flex items-center justify-center border border-brand-midnight/5"
                >
                  <p className="font-mono text-brand-text-muted uppercase tracking-widest">{activeTab} Placeholder</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Right Sidebar - Sticky Contact Form */}
        <div className="lg:col-span-1">
          <div className="sticky top-[120px] bg-brand-ivory border border-brand-gold/20 p-8 shadow-2xl">
            <div className="flex items-center gap-4 mb-8 pb-8 border-b border-brand-midnight/10">
              <div className="w-16 h-16 bg-brand-midnight rounded-full overflow-hidden relative">
                <Image 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" 
                  alt="Agent" 
                  fill 
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-display text-xl text-brand-midnight">Rohan Sharma</p>
                <p className="font-mono text-xs text-brand-gold uppercase tracking-widest">Senior Consultant</p>
              </div>
            </div>

            <h4 className="font-display text-2xl text-brand-midnight mb-6">Schedule a Tour</h4>
            
            <form className="space-y-4 font-sans">
              <div>
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full bg-transparent border-b border-brand-midnight/20 py-3 focus:outline-none focus:border-brand-gold text-brand-midnight placeholder:text-brand-text-muted/60 transition-colors"
                />
              </div>
              <div>
                <input 
                  type="tel" 
                  placeholder="Phone Number" 
                  className="w-full bg-transparent border-b border-brand-midnight/20 py-3 focus:outline-none focus:border-brand-gold text-brand-midnight placeholder:text-brand-text-muted/60 transition-colors"
                />
              </div>
              <div>
                <textarea 
                  placeholder="Message (Optional)" 
                  rows={3}
                  className="w-full bg-transparent border-b border-brand-midnight/20 py-3 focus:outline-none focus:border-brand-gold text-brand-midnight placeholder:text-brand-text-muted/60 transition-colors resize-none"
                />
              </div>
              
              <Button type="button" variant="solid" className="w-full mt-4">
                Request Details
              </Button>
            </form>

            <div className="mt-8 pt-8 border-t border-brand-midnight/10 text-center">
              <p className="font-mono text-xs text-brand-text-muted uppercase tracking-widest mb-2">Or call us directly</p>
              <a href="tel:+919876543210" className="font-display text-2xl text-brand-midnight hover:text-brand-gold transition-colors flex justify-center items-center gap-2">
                <Phone className="w-5 h-5 text-brand-gold" />
                +91 98765 43210
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
