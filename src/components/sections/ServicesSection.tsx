'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Compass, ShieldCheck, TrendingUp, CheckCircle2 } from 'lucide-react';
import { MOCK_SERVICES } from '../../services/mockData';

const ICON_MAP: Record<string, React.ElementType> = {
  Building2,
  Compass,
  ShieldCheck,
  TrendingUp,
};

interface ServicesSectionProps {
  showAll?: boolean;
}

export default function ServicesSection({ showAll = true }: ServicesSectionProps) {
  const servicesToDisplay = showAll ? MOCK_SERVICES : MOCK_SERVICES.slice(0, 4);

  return (
    <section className="py-20 bg-slate-950 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold tracking-widest text-amber-500 uppercase block">
            HİZMETLERİMİZ
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Mühendislik Hassasiyeti ile İleri Seviye Çözümler
          </h2>
          <p className="text-slate-400 text-sm">
            Fikir aşamasından anahtar teslim imalata kadar her adımda yüksek standartlar ve sürdürülebilirlik.
          </p>
        </div>

        {/* Services Grid with Sharp Architectural Corners (rounded-none) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {servicesToDisplay.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName] || Building2;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-slate-900 border border-slate-800 p-8 sm:p-10 rounded-none flex flex-col justify-between group hover:border-amber-500/50 transition-colors shadow-2xl"
              >
                <div className="space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-none bg-slate-950 border border-slate-800 flex items-center justify-center text-amber-500 shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">
                        HİZMET #0{idx + 1}
                      </span>
                      <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed font-light">
                    {service.fullDesc}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-slate-800/80">
                    {service.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
