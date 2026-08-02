'use client';

import React from 'react';
import { ExternalLink } from 'lucide-react';

interface Partner {
  id: string;
  name: string;
  sub: string;
  link?: string;
  badge: string;
}

const PARTNERS: Partner[] = [
  {
    id: 'march',
    name: 'MARCH PROJE MİMARLIK',
    sub: 'PROJE & MİMARİ TASARIM',
    link: 'https://www.marchprojemimarlik.com/',
    badge: 'M',
  },
  {
    id: 'emsa',
    name: 'EMSA MİMARLIK',
    sub: 'İÇ MİMARLIK & UYGULAMA',
    link: 'https://www.instagram.com/emsa_mimarlik?igsh=MXB2aWRkajgwd2RhZg==',
    badge: 'E',
  },
  {
    id: 'akpinar',
    name: 'AKPINAR YAPI',
    sub: 'TASARIM & MÜHENDİSLİK',
    badge: 'A',
  },
  {
    id: 'usd',
    name: 'USD ASANSÖR',
    sub: 'MONTAJ & MODERNİZASYON',
    badge: 'U',
  },
  {
    id: 'bornewa',
    name: 'BORNEWA',
    sub: 'GAYRİMENKUL & MİMARİ',
    badge: 'B',
  },
];

export default function ClientMarquee() {
  return (
    <section className="py-10 md:py-14 bg-slate-950 border-b border-slate-900 overflow-hidden select-none">
      
      {/* Subtitle Header */}
      <div className="max-w-7xl mx-auto px-4 mb-8 sm:mb-10 text-center">
        <span className="text-[10px] sm:text-xs font-bold tracking-widest text-amber-500 uppercase block mb-1">
          ÇÖZÜM ORTAKLARIMIZ & PARTNERLERİMİZ
        </span>
        <p className="text-xs sm:text-sm font-light text-slate-400 font-sans tracking-wide">
          Birlikte inşa ettiğimiz güçlü yapılar, kalıcı değerler ve mimari iş birlikleri
        </p>
      </div>

      {/* Marquee Logo Carousel Container */}
      <div className="relative w-full overflow-hidden">
        <div className="flex animate-marquee opacity-90 hover:opacity-100 transition-opacity duration-300">
          
          {[1, 2, 3].map((setIndex) => (
            <div key={setIndex} className="flex items-center gap-10 sm:gap-14 md:gap-20 shrink-0 pr-10 sm:pr-14 md:pr-20">
              {PARTNERS.map((partner) => {
                const isClickable = Boolean(partner.link);
                const Tag = isClickable ? 'a' : 'div';
                const extraProps = isClickable
                  ? {
                      href: partner.link,
                      target: '_blank',
                      rel: 'noreferrer',
                      title: `${partner.name} Web / Instagram Sayfasını Aç`,
                    }
                  : {};

                return (
                  <Tag
                    key={`${partner.id}-${setIndex}`}
                    {...extraProps}
                    className={`flex items-center gap-3 text-slate-300 transition-all duration-300 group ${
                      isClickable ? 'cursor-pointer hover:scale-105' : 'cursor-default'
                    }`}
                  >
                    {/* Badge Icon */}
                    <div className="w-8 h-8 rounded-none bg-slate-900 border border-slate-800 flex items-center justify-center font-bold text-xs text-amber-400 font-mono group-hover:border-amber-500/60 group-hover:bg-slate-950 transition-colors shrink-0 shadow-sm">
                      {partner.badge}
                    </div>

                    {/* Name & Subtitle */}
                    <div className="flex flex-col">
                      <div className="flex items-center gap-1.5">
                        <span className="font-black text-xs sm:text-sm tracking-wider uppercase font-sans text-slate-100 group-hover:text-amber-400 transition-colors">
                          {partner.name}
                        </span>
                        {isClickable && (
                          <ExternalLink className="w-3 h-3 text-amber-500 opacity-60 group-hover:opacity-100 transition-opacity shrink-0" />
                        )}
                      </div>
                      <span className="text-[8px] sm:text-[9px] tracking-[0.2em] text-slate-400 uppercase -mt-0.5 font-light">
                        {partner.sub}
                      </span>
                    </div>
                  </Tag>
                );
              })}
            </div>
          ))}

        </div>
      </div>

    </section>
  );
}
