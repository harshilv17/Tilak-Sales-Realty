import { Button } from '../ui/Button';

export function CtaBanner() {
  return (
    <section className="py-20 md:py-32 bg-brand-midnight relative overflow-hidden border-t border-brand-surface/10">
      {/* Decorative background circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-brand-gold/5 opacity-50 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-brand-gold/10 opacity-50 pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="font-display text-4xl md:text-6xl text-brand-surface mb-6 leading-tight">
          Ready to Invest in <br className="hidden sm:block" /> Your Future?
        </h2>
        <p className="font-sans text-brand-surface/70 text-lg mb-10 max-w-2xl mx-auto">
          Connect with our expert consultants today to discover premium properties across Delhi NCR that perfectly align with your vision and lifestyle.
        </p>
        <Button variant="champagne" size="lg">
          Book a Consultation
        </Button>
      </div>
    </section>
  );
}
