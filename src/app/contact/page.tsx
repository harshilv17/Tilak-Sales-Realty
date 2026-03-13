"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, MessageCircle, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/Button';

type FormData = {
  name: string;
  phone: string;
  email: string;
  interest: string;
  message: string;
};

const faqs = [
  {
    q: 'Do you charge a consultation fee?',
    a: 'Our initial consultations are entirely complimentary. We believe in understanding your vision before proposing solutions. Fees are only applicable upon successful transaction closures, maintaining complete transparency.'
  },
  {
    q: 'What areas do you cover in Delhi NCR?',
    a: 'We specialize in premium corridors including Golf Course Road, DLF Phase 1-5 in Gurgaon, South Delhi luxury enclaves, Noida Expressway, and emerging high-growth zones like the Yamuna Expressway.'
  },
  {
    q: 'Can you assist with home loans and financing?',
    a: 'Yes, we have strategic tie-ups with leading private and foreign banks to facilitate seamless, bespoke financing solutions for high-net-worth individuals and NRIs.'
  },
  {
    q: 'How does your NRI property management work?',
    a: 'Our NRI desk offers a turnkey solution: from property acquisition, legal representation via POA, interior curation, to finding corporate tenants and ensuring consistent rental yield management.'
  }
];

export default function ContactPage() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const onSubmit = (data: FormData) => {
    console.log(data);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      reset();
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-brand-ivory pt-[72px] md:pt-[88px]">
      
      {/* Header */}
      <section className="bg-brand-midnight py-20 px-6 md:px-12 text-center relative overflow-hidden">
        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="font-display text-4xl md:text-6xl text-brand-surface mb-6">
            Get in Touch
          </h1>
          <p className="font-sans text-brand-surface/70 text-lg">
            Whether you&apos;re looking to invest, sell, or simply explore the NCR luxury market, our consultants are at your service.
          </p>
        </div>
      </section>

      {/* Main Split Content */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-brand-surface p-8 md:p-12 shadow-2xl border-t-4 border-brand-gold relative"
          >
            <h2 className="font-display text-3xl text-brand-midnight mb-8">Send a Message</h2>
            
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center h-[400px] text-center">
                <div className="w-16 h-16 bg-brand-gold/20 rounded-full flex items-center justify-center mb-6">
                  <span className="text-brand-gold text-2xl">✓</span>
                </div>
                <h3 className="font-display text-2xl text-brand-midnight mb-2">Message Received</h3>
                <p className="font-sans text-brand-text-muted">A senior consultant will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-transparent font-sans">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-brand-text-muted mb-2">Full Name</label>
                  <input 
                    {...register('name', { required: true })}
                    className="w-full bg-transparent border-b border-brand-midnight/20 py-3 focus:outline-none focus:border-brand-gold text-brand-midnight transition-colors"
                  />
                  {errors.name && <span className="text-red-500 text-xs mt-1">This field is required</span>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-widest text-brand-text-muted mb-2">Phone</label>
                    <input 
                      type="tel"
                      {...register('phone', { required: true })}
                      className="w-full bg-transparent border-b border-brand-midnight/20 py-3 focus:outline-none focus:border-brand-gold text-brand-midnight transition-colors"
                    />
                    {errors.phone && <span className="text-red-500 text-xs mt-1">This field is required</span>}
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-widest text-brand-text-muted mb-2">Email</label>
                    <input 
                      type="email"
                      {...register('email', { required: true })}
                      className="w-full bg-transparent border-b border-brand-midnight/20 py-3 focus:outline-none focus:border-brand-gold text-brand-midnight transition-colors"
                    />
                    {errors.email && <span className="text-red-500 text-xs mt-1">This field is required</span>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-brand-text-muted mb-2">Interested In</label>
                  <select 
                    {...register('interest')}
                    className="w-full bg-transparent border-b border-brand-midnight/20 py-3 focus:outline-none focus:border-brand-gold text-brand-midnight transition-colors appearance-none cursor-pointer"
                  >
                    <option value="Buying">Buying Property</option>
                    <option value="Selling">Selling Property</option>
                    <option value="Investment">Investment Advisory</option>
                    <option value="NRI Services">NRI Services</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-brand-text-muted mb-2">Message</label>
                  <textarea 
                    {...register('message', { required: true })}
                    rows={4}
                    className="w-full bg-transparent border-b border-brand-midnight/20 py-3 focus:outline-none focus:border-brand-gold text-brand-midnight transition-colors resize-none"
                  />
                  {errors.message && <span className="text-red-500 text-xs mt-1">This field is required</span>}
                </div>

                <Button type="submit" variant="solid" size="lg" className="w-full pt-4">
                  Submit Enquiry
                </Button>
              </form>
            )}
          </motion.div>

          {/* Right: Info & Map */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col"
          >
            <div className="mb-12 space-y-8">
              <div>
                <span className="font-mono text-brand-gold text-sm tracking-widest uppercase mb-4 block">Head Office</span>
                <h3 className="font-display text-3xl text-brand-midnight mb-6">Delhi NCR</h3>
                
                <div className="space-y-6 font-sans text-brand-text-muted">
                  <div className="flex items-start">
                    <MapPin className="w-5 h-5 text-brand-gold mr-4 shrink-0 mt-1" />
                    <p>123 Luxury Lane, Connaught Place<br />New Delhi, DL 110001, India</p>
                  </div>
                  <div className="flex items-center">
                    <Phone className="w-5 h-5 text-brand-gold mr-4 shrink-0" />
                    <a href="tel:+919876543210" className="hover:text-brand-midnight transition-colors">+91 98765 43210</a>
                  </div>
                  <div className="flex items-center">
                    <Mail className="w-5 h-5 text-brand-gold mr-4 shrink-0" />
                    <a href="mailto:info@tilaksales.com" className="hover:text-brand-midnight transition-colors">info@tilaksales.com</a>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-brand-midnight/10">
                <a 
                  href="https://wa.me/919876543210" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 border border-brand-midnight text-brand-midnight font-mono text-sm tracking-widest uppercase hover:bg-brand-midnight hover:text-brand-surface transition-colors w-full sm:w-auto"
                >
                  <MessageCircle className="w-5 h-5 mr-3" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-64 md:h-full min-h-[300px] bg-brand-surface border border-brand-midnight/10 relative overflow-hidden grayscale contrast-125">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d14008.114827184206!2d77.21595011702534!3d28.628901718047915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd37b741d057%3A0xcdef8ef7939bce0e!2sConnaught%20Place%2C%20New%20Delhi%2C%20Delhi%20110001!5e0!3m2!1sen!2sin!4v1690000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute inset-0 bg-brand-gold/10 mix-blend-color pointer-events-none" />
            </div>
          </motion.div>

        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 bg-brand-midnight">
        <div className="max-w-3xl mx-auto px-6 md:px-12 text-center mb-16">
          <span className="font-mono text-brand-gold text-sm tracking-widest uppercase mb-4 block">FAQ</span>
          <h2 className="font-display text-4xl text-brand-surface">Common Questions</h2>
        </div>

        <div className="max-w-3xl mx-auto px-6 md:px-12 space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className="border border-brand-surface/10 bg-brand-surface/5 overflow-hidden transition-colors hover:bg-brand-surface/10"
            >
              <button 
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 md:p-8 text-left focus:outline-none"
              >
                <span className="font-display text-xl text-brand-surface pr-8">{faq.q}</span>
                {openFaq === idx ? (
                  <Minus className="w-5 h-5 text-brand-gold shrink-0" />
                ) : (
                  <Plus className="w-5 h-5 text-brand-gold shrink-0" />
                )}
              </button>
              
              <AnimatePresence>
                {openFaq === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 md:px-8 pb-8 font-sans text-brand-surface/60 leading-relaxed border-t border-brand-surface/5 pt-6">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
