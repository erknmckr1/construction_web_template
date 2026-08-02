'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useHeroSlides } from '../../hooks/useProjects';

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { data: slides = [], isLoading } = useHeroSlides();

  useEffect(() => {
    if (slides.length === 0 || isLoading) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides, isLoading]);

  const handleNext = () => {
    if (slides.length === 0) return;
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    if (slides.length === 0) return;
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const slide = slides[currentSlide] || slides[0];

  if (isLoading) {
    return (
      <section className="relative w-full h-screen min-h-[650px] max-h-[1080px] bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 bg-slate-900 animate-pulse" />
      </section>
    );
  }

  if (!slide) return null;

  return (
    <section className="relative w-full h-screen min-h-[650px] max-h-[1080px] bg-black overflow-hidden select-none hero-section">
      
      {/* Fullscreen Background Image Carousel with Dark Overlay */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          {/* Subtle Dark Vignette & Gradient for High Text Contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-950/40" />
          <div className="absolute inset-0 bg-black/30" />
        </motion.div>
      </AnimatePresence>

      {/* Main Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto h-full px-6 lg:px-12 flex flex-col justify-between pt-36 pb-16">
        
        {/* Content Box */}
        <div className="max-w-3xl my-auto space-y-6 pt-12">
          
          {/* Category Badge */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`cat-${slide.id}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block px-3 py-1 bg-amber-500/20 border border-amber-500/40 text-amber-400 font-extrabold text-xs tracking-widest uppercase rounded-md backdrop-blur-md">
                {slide.category}
              </span>
            </motion.div>
          </AnimatePresence>

          {/* Main Title */}
          <AnimatePresence mode="wait">
            <motion.h1
              key={`title-${slide.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-black force-white tracking-tight uppercase leading-[1.1]"
            >
              {slide.title}
            </motion.h1>
          </AnimatePresence>

          {/* Description */}
          <AnimatePresence mode="wait">
            <motion.p
              key={`desc-${slide.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm sm:text-base lg:text-lg text-slate-200 force-white leading-relaxed max-w-2xl font-light"
            >
              {slide.description}
            </motion.p>
          </AnimatePresence>

          {/* Details CTA Link */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`link-${slide.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="pt-2"
            >
              <Link
                href={slide.link || '/hizmetler'}
                className="inline-flex items-center gap-2 font-bold text-xs sm:text-sm tracking-wider uppercase text-amber-400 hover:text-amber-300 transition-colors group"
              >
                <span>Detaylı İncele</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </AnimatePresence>

        </div>

        {/* Bottom Bar: Indicators & Circular Navigation Arrows */}
        <div className="flex items-center justify-between border-t border-white/20 pt-6">
          
          {/* Horizontal Slide Pill Indicators */}
          <div className="flex items-center gap-3">
            {slides.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                  currentSlide === idx ? 'w-10 bg-amber-400' : 'w-4 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>

          {/* Circular Arrow Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              aria-label="Önceki Slayt"
              className="w-11 h-11 rounded-full border border-white/30 hover:border-amber-400 bg-black/40 hover:bg-amber-500 text-white force-white hover:text-slate-950 flex items-center justify-center transition-all duration-300 backdrop-blur-md cursor-pointer group"
            >
              <ArrowLeft className="w-5 h-5 text-white force-white group-hover:text-slate-950" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Sonraki Slayt"
              className="w-11 h-11 rounded-full border border-white/30 hover:border-amber-400 bg-black/40 hover:bg-amber-500 text-white force-white hover:text-slate-950 flex items-center justify-center transition-all duration-300 backdrop-blur-md cursor-pointer group"
            >
              <ArrowRight className="w-5 h-5 text-white force-white group-hover:text-slate-950" />
            </button>
          </div>

        </div>

      </div>

      {/* 90-Degree Rotated Clickable "Bizi Takip Edin" Link with Official Instagram SVG Logo */}
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noreferrer"
        className="absolute right-6 top-1/2 -translate-y-1/2 hidden xl:flex items-center gap-3 rotate-90 origin-right text-xs font-bold tracking-widest text-slate-300 force-white uppercase transition-colors group cursor-pointer pointer-events-auto z-30 hover:text-amber-400"
      >
        <span className="w-8 h-px bg-white/40 group-hover:bg-amber-400 transition-colors" />
        <svg className="w-4 h-4 text-amber-400 -rotate-90 group-hover:scale-110 transition-transform shrink-0" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
        <span className="force-white group-hover:text-amber-400">Bizi Takip Edin</span>
      </a>

    </section>
  );
}
