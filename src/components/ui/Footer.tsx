import Link from 'next/link';
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-brand-midnight text-brand-surface border-t border-brand-gold/30 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div className="space-y-6">
          <Link href="/" className="inline-block relative group">
            <span className="font-display text-3xl font-bold tracking-wider text-brand-surface group-hover:text-brand-gold transition-colors">
              TILAK SALES
            </span>
          </Link>
          <p className="text-brand-surface/70 font-sans text-sm leading-relaxed pr-4">
            Tilak Sales — Your Property. Our Priority. Premium real estate consultancy in Delhi NCR.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="p-2 bg-brand-surface/5 rounded-full hover:bg-brand-gold hover:text-brand-midnight transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 bg-brand-surface/5 rounded-full hover:bg-brand-gold hover:text-brand-midnight transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 bg-brand-surface/5 rounded-full hover:bg-brand-gold hover:text-brand-midnight transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 bg-brand-surface/5 rounded-full hover:bg-brand-gold hover:text-brand-midnight transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-mono text-brand-gold text-sm tracking-widest uppercase mb-6">Quick Links</h4>
          <ul className="space-y-4">
            <li><Link href="/" className="text-brand-surface/70 hover:text-brand-gold transition-colors font-sans text-sm">Home</Link></li>
            <li><Link href="/about" className="text-brand-surface/70 hover:text-brand-gold transition-colors font-sans text-sm">About Us</Link></li>
            <li><Link href="/properties" className="text-brand-surface/70 hover:text-brand-gold transition-colors font-sans text-sm">Properties</Link></li>
            <li><Link href="/contact" className="text-brand-surface/70 hover:text-brand-gold transition-colors font-sans text-sm">Contact</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-mono text-brand-gold text-sm tracking-widest uppercase mb-6">Services</h4>
          <ul className="space-y-4">
            <li><Link href="/services" className="text-brand-surface/70 hover:text-brand-gold transition-colors font-sans text-sm">Property Search</Link></li>
            <li><Link href="/services" className="text-brand-surface/70 hover:text-brand-gold transition-colors font-sans text-sm">Investment Advisory</Link></li>
            <li><Link href="/services" className="text-brand-surface/70 hover:text-brand-gold transition-colors font-sans text-sm">Legal Assistance</Link></li>
            <li><Link href="/services" className="text-brand-surface/70 hover:text-brand-gold transition-colors font-sans text-sm">NRI Services</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-mono text-brand-gold text-sm tracking-widest uppercase mb-6">Contact Info</h4>
          <ul className="space-y-4 text-brand-surface/70 font-sans text-sm">
            <li>123 Luxury Lane, Connaught Place</li>
            <li>New Delhi, DL 110001, India</li>
            <li className="pt-2"><a href="tel:+919876543210" className="hover:text-brand-gold transition-colors">+91 98765 43210</a></li>
            <li><a href="mailto:info@tilaksales.com" className="hover:text-brand-gold transition-colors">info@tilaksales.com</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-brand-surface/10 pt-8 flex flex-col md:flex-row justify-between items-center">
        <p className="text-brand-surface/50 text-xs font-sans mb-4 md:mb-0">
          © {new Date().getFullYear()} Tilak Sales. All Rights Reserved.
        </p>
        <p className="text-brand-surface/50 text-xs font-mono tracking-widest">
          RERA REGISTERED · DELHI NCR
        </p>
      </div>
    </footer>
  );
}
