import React from 'react';
import HeroSlider from '../components/sections/HeroSlider';
import ClientMarquee from '../components/sections/ClientMarquee';
import StatsCounter from '../components/sections/StatsCounter';
import BeforeAfterSection from '../components/sections/BeforeAfterSection';
import AnimatedProjectGrid from '../components/sections/AnimatedProjectGrid';
import ServicesSection from '../components/sections/ServicesSection';
import ContactCTA from '../components/sections/ContactCTA';

export default function Home() {
  return (
    <div className="space-y-0 bg-slate-950">
      {/* 1. Fullscreen Hero Slider */}
      <HeroSlider />

      {/* 2. Continuous Partner Logos Marquee */}
      <ClientMarquee />

      {/* 3. Open Minimalist Stats Counter */}
      <StatsCounter />

      {/* 4. Interactive Before & After Transformation Slider */}
      <BeforeAfterSection />

      {/* 5. Featured Projects Gallery */}
      <AnimatedProjectGrid />

      {/* 6. Core Services Section */}
      <ServicesSection />

      {/* 7. Consultation CTA */}
      <ContactCTA />
    </div>
  );
}
