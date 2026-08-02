'use client';

import React from 'react';

const STATS = [
  {
    id: 1,
    number: '+20',
    unit: 'Yıl',
    label: 'SEKTÖREL DENEYİM',
  },
  {
    id: 2,
    number: '+250.000',
    unit: 'm²',
    label: 'TOPLAM İNŞAAT ALANI',
  },
  {
    id: 3,
    number: '%100',
    unit: '',
    label: 'ZAMANINDA TESLİM BAŞARISI',
  },
  {
    id: 4,
    number: '+300',
    unit: '',
    label: 'TESLİM EDİLEN PRESTİJLİ KONUT',
  },
];

export default function StatsCounter() {
  return (
    <section className="py-10 md:py-14 bg-slate-950 border-b border-slate-900">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        
        {/* Compact, clean and tight statistics grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STATS.map((stat) => (
            <div key={stat.id} className="flex flex-col gap-1 min-w-0">
              
              {/* Compact Refined Number & Unit */}
              <div className="flex items-baseline gap-1 text-white font-normal font-sans">
                <span className="text-2xl sm:text-3xl lg:text-4xl tracking-tight leading-tight font-normal shrink-0">
                  {stat.number}
                </span>
                {stat.unit && (
                  <span className="text-sm sm:text-base text-slate-400 font-normal shrink-0">
                    {stat.unit}
                  </span>
                )}
              </div>

              {/* Tighter Label Typography */}
              <span className="text-[11px] sm:text-xs font-semibold tracking-wider text-slate-400 uppercase leading-snug">
                {stat.label}
              </span>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
