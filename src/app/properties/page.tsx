"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, MapPin } from 'lucide-react';
import { PropertyCard } from '@/components/ui/PropertyCard';
import { Button } from '@/components/ui/Button';

// Extended properties list for the page
const allProperties = [
  { id: '1', title: 'The Camellias DLF 5', location: 'Sector 42, Gurgaon', price: '₹40 Cr', bhk: '4 BHK', area: '7,361 sq.ft.', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&w=800&q=80', badge: 'PREMIUM' as const, type: 'Residential' },
  { id: '2', title: 'M3M Golfestate', location: 'Sector 65, Gurgaon', price: '₹8.5 Cr', bhk: '3 BHK', area: '3,800 sq.ft.', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&w=800&q=80', type: 'Residential' },
  { id: '3', title: 'Emaar MGF Digital Greens', location: 'Sector 61, Gurgaon', price: '₹15 Cr', bhk: 'Office', area: '5,000 sq.ft.', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&w=800&q=80', badge: 'HOT' as const, type: 'Commercial' },
  { id: '4', title: 'Central Park Resorts', location: 'Sector 48, Gurgaon', price: '₹6.2 Cr', bhk: '4 BHK', area: '4,200 sq.ft.', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&w=800&q=80', type: 'Residential' },
  { id: '5', title: 'DLF Cyber City Office', location: 'DLF Phase 2, Gurgaon', price: '₹22 Cr', bhk: 'Retail', area: '8,500 sq.ft.', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&w=800&q=80', type: 'Commercial' },
  { id: '6', title: 'Yamuna Expressway Plot', location: 'Yamuna Expressway', price: '₹2.5 Cr', bhk: 'Plot', area: '500 sq.yd.', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&w=800&q=80', badge: 'NEW' as const, type: 'Plots' },
  { id: '7', title: 'South City Builder Floor', location: 'South City 1, Gurgaon', price: '₹3.8 Cr', bhk: '3 BHK', area: '2,400 sq.ft.', image: 'https://images.unsplash.com/photo-1512845296467-183ccf124347?ixlib=rb-4.0.3&w=800&q=80', type: 'Builder Floors' },
  { id: '8', title: 'Golf Course Extension Villa', location: 'Sector 66, Gurgaon', price: '₹12 Cr', bhk: '5 BHK', area: '5,500 sq.ft.', image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&w=800&q=80', type: 'Residential' },
  { id: '9', title: 'Omaxe Chowk Shop', location: 'Chandni Chowk, Delhi', price: '₹1.5 Cr', bhk: 'Retail', area: '300 sq.ft.', image: 'https://images.unsplash.com/photo-1555626906-fcf10d6851b4?ixlib=rb-4.0.3&w=800&q=80', type: 'Commercial' },
];

const mainFilters = ['All', 'Residential', 'Commercial', 'Plots', 'Builder Floors'];
const locations = ['All Locations', 'Gurgaon', 'Delhi', 'Noida', 'Yamuna Expressway'];
const bhkTypes = ['Any BHK', '1 BHK', '2 BHK', '3 BHK', '4+ BHK'];

export default function PropertiesPage() {
  const [activeTab, setActiveTab] = useState('All');
  const [location, setLocation] = useState('All Locations');
  const [bhk, setBhk] = useState('Any BHK');
  const [loadingMore, setLoadingMore] = useState(false);
  const [itemsToShow, setItemsToShow] = useState(6);

  // Simple filter logic
  const filtered = allProperties.filter(p => {
    const matchType = activeTab === 'All' || p.type === activeTab;
    const matchLocation = location === 'All Locations' || p.location.includes(location);
    const matchBhk = bhk === 'Any BHK' || (bhk === '4+ BHK' && parseInt(p.bhk) >= 4) || p.bhk.includes(bhk.split(' ')[0]);
    return matchType && matchLocation && matchBhk;
  });

  const currentProperties = filtered.slice(0, itemsToShow);

  const handleLoadMore = () => {
    setLoadingMore(true);
    setTimeout(() => {
      setItemsToShow(prev => prev + 3);
      setLoadingMore(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-brand-surface pt-16">
      {/* Page Header */}
      <section className="bg-brand-midnight py-20 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-10" />
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h1 className="font-display text-4xl md:text-6xl text-brand-surface mb-6">
            Exclusive Properties
          </h1>
          <p className="font-sans text-brand-surface/70 text-lg max-w-2xl mx-auto">
            Discover our curated portfolio of premium residential and commercial spaces across Delhi NCR.
          </p>
        </div>
      </section>

      {/* Sticky Filter Bar */}
      <div className="sticky top-[72px] md:top-[88px] z-40 bg-brand-surface/90 backdrop-blur-md border-b border-brand-midnight/10 shadow-sm py-4 px-6 md:px-12 transition-all">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Main Type Tabs */}
          <div className="flex overflow-x-auto hide-scrollbar w-full md:w-auto gap-2 pb-2 md:pb-0">
            {mainFilters.map(tab => (
              <button
                key={tab}
                onClick={() => { setActiveTab(tab); setItemsToShow(6); }}
                className={`px-4 py-2 whitespace-nowrap rounded-none font-mono text-xs uppercase tracking-wider transition-all duration-300 border ${
                  activeTab === tab 
                    ? 'bg-brand-midnight text-brand-surface border-brand-midnight' 
                    : 'bg-transparent text-brand-midnight border-brand-midnight/20 hover:border-brand-gold hover:text-brand-gold'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Secondary Filters */}
          <div className="flex w-full md:w-auto items-center gap-4 border-t md:border-t-0 border-brand-midnight/10 pt-4 md:pt-0">
            <div className="relative inline-block w-full md:w-40">
              <select 
                title="Location Filter"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full appearance-none bg-transparent border border-brand-midnight/20 px-4 py-2 pr-8 font-sans text-sm text-brand-midnight focus:outline-none focus:border-brand-gold cursor-pointer"
              >
                {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
              </select>
              <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold pointer-events-none" />
            </div>
            
            <div className="relative inline-block w-full md:w-32">
              <select
                title="BHK Filter"
                value={bhk}
                onChange={(e) => setBhk(e.target.value)}
                className="w-full appearance-none bg-transparent border border-brand-midnight/20 px-4 py-2 pr-8 font-sans text-sm text-brand-midnight focus:outline-none focus:border-brand-gold cursor-pointer"
              >
                {bhkTypes.map(type => <option key={type} value={type}>{type}</option>)}
              </select>
              <SlidersHorizontal className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Property Grid */}
      <section className="py-16 px-6 md:px-12 bg-brand-surface min-h-[60vh]">
        <div className="max-w-7xl mx-auto">
          
          <div className="mb-8 flex justify-between items-center text-brand-text-muted text-sm font-sans">
            <span>Showing {currentProperties.length} of {filtered.length} properties</span>
            <span className="flex items-center gap-2 cursor-pointer hover:text-brand-gold transition-colors">
              <Search className="w-4 h-4" /> Refine Search
            </span>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {currentProperties.map((property) => (
                <motion.div
                  key={property.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 20 }}
                  transition={{ duration: 0.4 }}
                >
                  <PropertyCard {...property} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-32">
              <h3 className="font-display text-2xl text-brand-midnight mb-4">No properties found</h3>
              <p className="text-brand-text-muted font-sans">Try adjusting your filters to see more results.</p>
              <Button 
                variant="outline" 
                className="mt-8"
                onClick={() => { setActiveTab('All'); setLocation('All Locations'); setBhk('Any BHK'); }}
              >
                Clear Filters
              </Button>
            </div>
          )}

          {currentProperties.length < filtered.length && (
            <div className="mt-16 text-center">
              <Button 
                variant="solid" 
                size="lg" 
                onClick={handleLoadMore}
                disabled={loadingMore}
              >
                {loadingMore ? 'Loading...' : 'Load More'}
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
