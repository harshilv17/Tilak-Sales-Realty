"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from './Button';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Properties', href: '/properties' },
  { name: 'Services', href: '/services' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);



  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out px-6 md:px-12",
          isScrolled 
            ? "py-4 bg-brand-surface/90 backdrop-blur-md shadow-sm" 
            : "py-6 bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group relative inline-block">
            <span className={cn(
              "font-display text-2xl md:text-3xl font-bold tracking-wider",
              isScrolled ? "text-brand-midnight" : "text-brand-surface"
            )}>
              TILAK SALES
            </span>
            <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-brand-gold origin-left scale-x-100 transition-transform duration-300 group-hover:scale-x-100" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className={cn(
                    "relative text-sm font-mono tracking-wide transition-colors duration-200 group uppercase",
                    isScrolled 
                      ? isActive ? "text-brand-gold" : "text-brand-midnight hover:text-brand-gold" 
                      : isActive ? "text-brand-gold" : "text-brand-surface hover:text-brand-gold"
                  )}
                >
                  {link.name}
                  <span className={cn(
                    "absolute -bottom-1 left-0 w-full h-[1px] bg-brand-gold origin-left transition-transform duration-300 ease-out",
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  )} />
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right */}
          <div className="hidden md:flex items-center space-x-6">
            <span className={cn(
              "font-mono text-sm tracking-wider",
              isScrolled ? "text-brand-midnight" : "text-brand-surface"
            )}>
              +91 98765 43210
            </span>
            <Button variant={isScrolled ? "solid" : "champagne"} size="sm">
              Consultation
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className={cn("w-6 h-6", isScrolled ? "text-brand-midnight" : "text-brand-surface")} />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[60] bg-brand-midnight flex flex-col justify-center items-center px-6"
          >
            <button 
              className="absolute top-6 right-6 p-2 text-brand-surface hover:text-brand-gold transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>
            
            <Link href="/" className="mb-12 group" onClick={() => setIsMobileMenuOpen(false)}>
              <span className="font-display text-4xl font-bold tracking-wider text-brand-surface border-b border-brand-gold pb-2 group-hover:text-brand-gold transition-colors">
                TILAK SALES
              </span>
            </Link>

            <nav className="flex flex-col items-center space-y-8 mb-12">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className="font-display text-3xl text-brand-surface hover:text-brand-gold transition-colors uppercase tracking-widest"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <div className="flex flex-col items-center space-y-6 mt-8 border-t border-brand-surface/20 pt-12 w-full max-w-xs">
              <span className="font-mono text-lg text-brand-gold tracking-wider">
                +91 98765 43210
              </span>
              <Button variant="champagne" size="lg" className="w-full">
                Book Visit
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
