import React from 'react';
import ServicesSection from '../../components/sections/ServicesSection';
import ContactCTA from '../../components/sections/ContactCTA';

export const metadata = {
  title: 'Hizmetlerimiz | Şahinlife İnşaat',
  description: 'Kentsel dönüşüm, tadilat, dekorasyon, restorasyon ve konut projeleri alanında güvenilir inşaat hizmetlerimiz.',
};

export default function ServicesPage() {
  return (
    <div className="pt-24 space-y-0 bg-slate-950">
      
      {/* Detailed Services Section */}
      <ServicesSection showAll={true} />

      {/* Consultation CTA */}
      <ContactCTA />

    </div>
  );
}
