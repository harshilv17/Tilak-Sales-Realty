import Image from 'next/image';
import Link from 'next/link';
import { MapPin, BedDouble, Maximize } from 'lucide-react';

export interface PropertyCardProps {
  id: string;
  title: string;
  location: string;
  price: string;
  bhk: string;
  area: string;
  image: string;
  badge?: 'NEW' | 'HOT' | 'PREMIUM';
  type: string;
}

export function PropertyCard({ id, title, location, price, bhk, area, image, badge, type }: PropertyCardProps) {
  return (
    <div className="group relative block bg-brand-surface border border-transparent hover:border-brand-gold/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl overflow-hidden cursor-pointer">
      {/* Image Container */}
      <div className="relative h-64 w-full overflow-hidden">
        <Image 
          src={image} 
          alt={title} 
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-midnight/80 to-transparent" />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {badge && (
            <span className="bg-brand-gold text-brand-midnight text-xs font-mono font-bold px-3 py-1 uppercase tracking-wider">
              {badge}
            </span>
          )}
          <span className="bg-brand-midnight/80 backdrop-blur-sm text-brand-surface text-xs font-mono px-3 py-1 uppercase tracking-wider border border-brand-surface/20">
            {type}
          </span>
        </div>

        {/* Price Overlay */}
        <div className="absolute bottom-4 left-4">
          <p className="text-brand-gold font-mono text-xl md:text-2xl tracking-wide">
            {price}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-display text-2xl text-brand-midnight mb-2 line-clamp-1 group-hover:text-brand-gold transition-colors">
          {title}
        </h3>
        <div className="flex items-center text-brand-text-muted mb-6">
          <MapPin className="w-4 h-4 mr-2 text-brand-gold/70" />
          <span className="font-sans text-sm">{location}</span>
        </div>

        <div className="flex items-center justify-between border-t border-brand-midnight/10 pt-4">
          <div className="flex items-center gap-4 text-brand-midnight/80 text-sm font-sans tracking-wide">
            <span className="flex items-center gap-1.5">
              <BedDouble className="w-4 h-4 text-brand-gold" />
              {bhk}
            </span>
            <span className="flex items-center gap-1.5 border-l border-brand-midnight/20 pl-4">
              <Maximize className="w-4 h-4 text-brand-gold" />
              {area}
            </span>
          </div>
          <Link href={`/properties/${id}`} className="font-mono text-xs uppercase tracking-widest text-brand-gold group-hover:text-brand-midnight transition-colors relative">
            View Details
            <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-brand-gold origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
          </Link>
        </div>
      </div>
    </div>
  );
}
