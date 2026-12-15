'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MoveHorizontal } from 'lucide-react';
import { useBeforeAfterItems } from '../../hooks/useProjects';

export default function BeforeAfterSection() {
  const [selectedProject, setSelectedProject] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [containerWidth, setContainerWidth] = useState(0);
  const { data: projects = [], isLoading } = useBeforeAfterItems();
  const containerRef = useRef<HTMLDivElement>(null);

  const project = projects[selectedProject] || projects[0];

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setContainerWidth(entry.contentRect.width));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 2) percentage = 2;
    if (percentage > 98) percentage = 98;
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging && e.buttons !== 1) return;
    handleMove(e.clientX);
  };

  if (isLoading) {
    return (
      <section className="py-16 md:py-24 bg-slate-950 border-b border-slate-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="w-full h-[500px] sm:h-[600px] lg:h-[700px] bg-slate-900 animate-pulse border border-slate-800" />
        </div>
      </section>
    );
  }

  if (!project) return null;

  return (
    <section className="py-16 md:py-24 bg-slate-950 border-b border-slate-900 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-8">
        
        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-block px-3 py-1 rounded-none bg-amber-500/10 border border-amber-500/30 text-amber-500 text-xs font-bold uppercase tracking-wider">
            DÖNÜŞÜMÜN GÜCÜ
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-50 dark:text-slate-50 tracking-tight">
            Önce & Sonra Dönüşüm
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl">
            Çizgiyi sola veya sağa kaydırarak projelerimizin dönüşüm öncesi ve sonrası farkını doğrudan görün.
          </p>
        </div>

        {/* Interactive Before / After Image Slider with Sharp Architectural Corners (rounded-none) */}
        <div className="space-y-6">
          
          <div
            ref={containerRef}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            className="relative h-[380px] sm:h-[480px] lg:h-[560px] rounded-none overflow-hidden shadow-2xl border border-slate-800 cursor-ew-resize group"
          >
            {/* After Image */}
            <AnimatePresence mode="wait">
              <motion.img
                key={`after-${project.id}`}
                src={project.afterImage}
                alt={`${project.title} Sonraki Hali`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
            
            {/* "SONRA" Absolute Badge Top-Right */}
            <div className="absolute top-3 right-3 sm:top-6 sm:right-6 z-10 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-none bg-slate-950/85 backdrop-blur-md border border-amber-500/40 text-amber-400 text-[10px] sm:text-xs font-extrabold tracking-wider uppercase pointer-events-none before-after-overlay-card">
              SONRA (ŞAHİNLİFE)
            </div>

            {/* "ÖNCE" Absolute Badge Top-Left */}
            <div className="absolute top-3 left-3 sm:top-6 sm:left-6 z-10 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-none bg-slate-950/85 backdrop-blur-md border border-slate-700 text-white force-white text-[10px] sm:text-xs font-extrabold tracking-wider uppercase pointer-events-none before-after-overlay-card before-after-overlay-text">
              ÖNCE (ESKİ HALİ)
            </div>

            {/* Before Image (Clipped Foreground) */}
            <div
              className="absolute top-0 bottom-0 left-0 overflow-hidden z-0"
              style={{ width: `${sliderPosition}%` }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={`before-${project.id}`}
                  src={project.beforeImage}
                  alt={`${project.title} Önceki Hali`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 w-full h-full object-cover max-w-none"
                  style={{ width: containerWidth ? `${containerWidth}px` : '100%' }}
                />
              </AnimatePresence>
            </div>

            {/* Divider Line & Drag Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-amber-400 shadow-2xl z-20"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-950 border-2 border-amber-400 text-amber-400 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                <MoveHorizontal className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
            </div>

            {/* Bottom Caption Overlay */}
            <div className="absolute bottom-3 left-3 right-3 sm:bottom-6 sm:left-6 sm:right-6 z-10 flex items-center justify-between p-3 sm:p-5 rounded-none bg-slate-950/90 backdrop-blur-md border border-slate-800 text-xs before-after-overlay-card">
              <div className="space-y-0.5 max-w-full">
                <span className="font-extrabold text-white force-white text-xs sm:text-sm block line-clamp-2 leading-snug before-after-overlay-text">{project.subtitle}</span>
                <span className="text-slate-200 text-[11px] sm:text-xs font-medium block before-after-overlay-subtext">{project.location}</span>
              </div>
            </div>

          </div>

          {/* Minimalist Circular Thumbnail Selector Buttons */}
          <div className="flex items-center justify-start pt-2">
            <div className="flex items-center gap-3">
              {projects.map((index, i) => (
                <button
                  key={index.id}
                  onClick={() => {
                    setSelectedProject(i);
                    setSliderPosition(50);
                  }}
                  title={index.title}
                  className={`relative w-10 h-10 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                    selectedProject === i
                      ? 'ring-2 ring-amber-400 ring-offset-2 ring-offset-slate-950 scale-110 shadow-lg shadow-amber-500/30'
                      : 'opacity-50 hover:opacity-100'
                  }`}
                >
                  <img
                    src={index.thumbnail || index.afterImage}
                    alt={index.title}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
