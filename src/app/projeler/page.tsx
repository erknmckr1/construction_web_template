import React from 'react';
import AnimatedProjectGrid from '../../components/sections/AnimatedProjectGrid';
import ContactCTA from '../../components/sections/ContactCTA';

export const metadata = {
  title: 'Projelerimiz | Şahinlife İnşaat',
  description: 'Şahinlife İnşaat tarafından hayata geçirilen kentsel dönüşüm, restorasyon, tadilat ve lüks konut projeleri.',
};

export default function ProjectsPage() {
  return (
    <div className="pt-24 space-y-0 bg-slate-950">
      
      {/* Project Catalog & Filters */}
      <AnimatedProjectGrid showFilters={true} hideHeader={true} />

      {/* Consultation CTA */}
      <ContactCTA />

    </div>
  );
}
