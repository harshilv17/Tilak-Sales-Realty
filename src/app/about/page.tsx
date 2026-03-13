"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ShieldCheck, Gem, Eye } from 'lucide-react';

const values = [
  { icon: ShieldCheck, title: 'Trust', desc: 'A legacy built on unwavering integrity and absolute transparency in every deal.' },
  { icon: Gem, title: 'Expertise', desc: 'Over a decade of deep market knowledge translating into exceptional ROI for our clients.' },
  { icon: Eye, title: 'Vision', desc: 'Identifying tomorrow’s premium real estate hotspots before they become obvious.' },
];

const team = [
  { name: 'Vikram Singh', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&w=400&q=80' },
  { name: 'Priya Ahuja', role: 'Director, Luxury Sales', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&w=400&q=80' },
  { name: 'Rahul Verma', role: 'Head of Commercial', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&w=400&q=80' },
  { name: 'Neha Kapoor', role: 'Legal Advisor', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&w=400&q=80' },
];

const timeline = [
  { year: '2012', title: 'Foundation', desc: 'Tilak Sales established with a small office in Gurgaon.' },
  { year: '2016', title: 'Commercial Expansion', desc: 'Expanded portfolio to include premium commercial spaces.' },
  { year: '2020', title: 'Luxury Milestone', desc: 'Crossed ₹500 Cr in luxury residential transactions.' },
  { year: '2023', title: 'Industry Leaders', desc: 'Recognized as Top Channel Partner by leading developers.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-brand-surface pt-16">
      
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-brand-midnight">
        <Image 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Architecture" 
          fill 
          className="object-cover opacity-30 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-midnight to-transparent" />
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-display text-5xl md:text-7xl text-brand-surface mb-6"
          >
            Curators of <br /> Extraordinary Spaces
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="w-24 h-[1px] bg-brand-gold mx-auto"
          />
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <span className="font-mono text-brand-gold text-sm tracking-widest uppercase">Who We Are</span>
            <h2 className="font-display text-4xl md:text-5xl text-brand-midnight leading-tight">
              Redefining Real Estate <br /> in Delhi NCR
            </h2>
            <div className="font-sans text-brand-text-muted space-y-4 text-lg leading-relaxed">
              <p>
                Founded in 2012, Tilak Sales emerged from a simple observation: the luxury real estate market lacked true consultancy. Buyers were sold to, rather than advised.
              </p>
              <p>
                We shifted the paradigm by focusing exclusively on the client&apos;s vision. Whether it&apos;s a sprawling villa in Gurgaon, a high-yield commercial floor in Delhi, or an expansive plot on the Yamuna Expressway — we secure assets that appreciate in both value and lifestyle.
              </p>
              <p>
                Our team acts as your private real estate concierge, offering end-to-end support from initial shortlisting to legal due diligence.
              </p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square lg:aspect-[4/5] w-full"
          >
            <div className="absolute inset-4 border border-brand-gold/30 z-0 translate-x-4 translate-y-4" />
            <Image 
              src="https://images.unsplash.com/photo-1542361345-89e58247f2d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Our Office" 
              fill 
              className="object-cover z-10"
            />
          </motion.div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 bg-brand-ivory border-y border-brand-midnight/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <span className="font-mono text-brand-gold text-sm tracking-widest uppercase mb-4 block">Our DNA</span>
          <h2 className="font-display text-4xl md:text-5xl text-brand-midnight mb-16">Core Values</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {values.map((v, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-brand-surface p-12 border border-brand-gold/10 hover:border-brand-gold transition-colors duration-500 group"
              >
                <div className="w-16 h-16 bg-brand-ivory rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-brand-midnight transition-colors duration-500">
                  <v.icon className="w-8 h-8 text-brand-gold" />
                </div>
                <h3 className="font-display text-2xl text-brand-midnight mb-4">{v.title}</h3>
                <p className="font-sans text-brand-text-muted leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl text-brand-midnight mb-4">Leadership</h2>
          <p className="font-sans text-brand-text-muted">The minds behind NCR&apos;s most trusted property consultancy.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] mb-6 overflow-hidden">
                <Image src={member.image} alt={member.name} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-brand-midnight/20 group-hover:bg-transparent transition-colors duration-700" />
              </div>
              <h4 className="font-display text-xl text-brand-midnight">{member.name}</h4>
              <p className="font-mono text-xs text-brand-gold uppercase tracking-widest mt-1">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-brand-midnight text-brand-surface">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <h2 className="font-display text-4xl md:text-5xl text-center mb-16">Our Journey</h2>
          
          <div className="relative border-l border-brand-gold/30 ml-4 md:ml-0 md:left-1/2">
            {timeline.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`relative mb-12 pl-8 md:pl-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12 md:-left-1/2 md:text-right' : 'md:pl-12 md:left-1/2'}`}
              >
                {/* Dot */}
                <div className={`absolute top-0 w-4 h-4 bg-brand-gold rounded-full -left-[8px] md:left-auto ${i % 2 === 0 ? 'md:-right-[8px]' : 'md:-left-[8px]'}`} />
                
                <span className="font-mono text-2xl text-brand-gold mb-2 block">{item.year}</span>
                <h4 className="font-display text-2xl mb-3">{item.title}</h4>
                <p className="font-sans text-brand-surface/70 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
