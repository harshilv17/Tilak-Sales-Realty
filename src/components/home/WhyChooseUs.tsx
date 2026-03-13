"use client";

import { motion } from 'framer-motion';

const reasons = [
  {
    num: '01',
    title: 'Local Market Mastery',
    desc: 'Unmatched insights into Delhi NCR’s premium real estate landscape, ensuring you make informed investment decisions.'
  },
  {
    num: '02',
    title: 'End-to-End Support',
    desc: 'From initial search to final handover and legal documentation, our concierge team handles every detail seamlessly.'
  },
  {
    num: '03',
    title: 'Zero Hidden Fees',
    desc: 'Absolute transparency in every transaction. No unexpected costs, just clear, honest consultancy you can trust.'
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-brand-ivory relative border-t border-brand-midnight/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16 max-w-2xl mx-auto pl-4 border-l-2 border-brand-gold md:border-l-0 md:pl-0">
          <h2 className="font-display text-4xl md:text-5xl text-brand-midnight mb-6">
            Why Tilak Sales?
          </h2>
          <p className="font-sans text-brand-text-muted text-lg">
            A reputation built on integrity, expertise, and a commitment to surpassing client expectations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {reasons.map((reason, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.2, ease: "easeOut" }}
              className="relative group"
            >
              <div className="font-serif text-7xl lg:text-8xl text-brand-gold/20 font-bold mb-4 group-hover:text-brand-gold/40 transition-colors duration-500">
                {reason.num}
              </div>
              <div className="relative z-10 -mt-10 lg:-mt-12">
                <h3 className="font-display text-2xl text-brand-midnight mb-4">
                  {reason.title}
                </h3>
                <p className="font-sans text-brand-text-muted leading-relaxed">
                  {reason.desc}
                </p>
              </div>
              
              {/* Animated bottom border */}
              <div className="h-[2px] w-0 bg-brand-gold mt-8 group-hover:w-full transition-all duration-700 ease-in-out" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
