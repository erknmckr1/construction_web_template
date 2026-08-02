'use client';

import React from 'react';

export default function ClientMarquee() {
  return (
    <section className="py-10 md:py-14 bg-slate-950 border-b border-slate-900 overflow-hidden select-none">
      
      {/* Subtitle */}
      <div className="max-w-7xl mx-auto px-4 mb-8 sm:mb-12 text-center">
        <p className="text-xs sm:text-sm font-normal text-slate-400 font-sans tracking-wide">
          Birlikte inşa ettiğimiz güçlü yapılar, kalıcı değerler
        </p>
      </div>

      {/* Marquee Logo Carousel Container */}
      <div className="relative w-full overflow-hidden">
        <div className="flex animate-marquee opacity-85 hover:opacity-100 transition-opacity duration-300">
          
          {[1, 2, 3].map((setIndex) => (
            <div key={setIndex} className="flex items-center gap-12 sm:gap-16 md:gap-24 shrink-0 pr-12 sm:pr-16 md:pr-24">
              
              {/* Partner 1: AKPINAR YAPI TASARIM & MÜHENDİSLİK */}
              <div className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors cursor-default">
                <div className="w-6 h-6 rounded bg-slate-900 border border-slate-800 flex items-center justify-center font-bold text-xs text-amber-500 font-mono">
                  A
                </div>
                <div className="flex flex-col">
                  <span className="font-extrabold text-xs sm:text-sm tracking-wider uppercase font-sans text-slate-100">
                    AKPINAR YAPI
                  </span>
                  <span className="text-[8px] sm:text-[9px] tracking-[0.2em] text-slate-400 uppercase -mt-0.5">
                    TASARIM & MÜHENDİSLİK
                  </span>
                </div>
              </div>

              {/* Partner 2: USD ASANSÖR */}
              <div className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors cursor-default">
                <svg className="w-6 h-6 text-slate-200" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 22h5l5-10 5 10h5L12 2z" />
                </svg>
                <div className="flex flex-col">
                  <span className="font-extrabold text-xs sm:text-sm tracking-[0.2em] uppercase font-sans text-slate-100">
                    USD ASANSÖR
                  </span>
                  <span className="text-[8px] tracking-[0.25em] text-slate-400 uppercase -mt-0.5">
                    MONTAJ & MODERNİZASYON
                  </span>
                </div>
              </div>

              {/* Partner 3: ŞAHİNLİFE İNŞAAT */}
              <div className="flex items-center text-slate-300 hover:text-white transition-colors cursor-default">
                <span className="font-black text-sm sm:text-lg tracking-[0.25em] uppercase font-mono text-slate-100">
                  ŞAHİNLİFE
                </span>
              </div>

              {/* Partner 4: BORNEWA */}
              <div className="flex items-center text-slate-300 hover:text-white transition-colors cursor-default">
                <span className="font-black text-xs sm:text-sm tracking-[0.25em] uppercase font-mono text-slate-100">
                  BORNEWA
                </span>
              </div>

            </div>
          ))}

        </div>
      </div>

    </section>
  );
}
