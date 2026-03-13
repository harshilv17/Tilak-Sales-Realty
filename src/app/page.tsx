import { Hero } from '@/components/home/Hero';
import { Marquee } from '@/components/home/Marquee';
import { AboutSnapshot } from '@/components/home/AboutSnapshot';
import { ServicesStrip } from '@/components/home/ServicesStrip';
import { FeaturedProperties } from '@/components/home/FeaturedProperties';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { Testimonials } from '@/components/home/Testimonials';
import { CtaBanner } from '@/components/home/CtaBanner';

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <AboutSnapshot />
      <ServicesStrip />
      <FeaturedProperties />
      <WhyChooseUs />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
