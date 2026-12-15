'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ZoomIn, X } from 'lucide-react';
import { useProjectBySlug, useProjects } from '../../../hooks/useProjects';

export default function ProjectDetailPage() {
  const params = useParams();
  const slug = typeof params?.slug === 'string' ? params.slug : '';
  const { data: project, isLoading, isError } = useProjectBySlug(slug);
  const { data: allProjects = [] } = useProjects('Tümü');

  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  if (isLoading) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center justify-center bg-slate-950 text-slate-400 gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-amber-500 border-t-transparent animate-spin" />
        <span className="text-xs font-medium">Proje detayları getiriliyor...</span>
      </div>
    );
  }

  if (isError || !project) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center justify-center bg-slate-950 text-slate-200 p-4">
        <h2 className="text-2xl font-bold mb-2">Proje Bulunamadı</h2>
        <p className="text-xs text-slate-400 mb-6">İstediğiniz proje mevcut değil veya kaldırılmış olabilir.</p>
        <Link
          href="/projeler"
          className="px-6 py-2.5 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs"
        >
          Tüm Projelere Dön
        </Link>
      </div>
    );
  }

  const otherProjects = allProjects.filter((p) => p.id !== project.id).slice(0, 3);

  return (
    <div className="bg-slate-950 min-h-screen pt-16">
      
      {/* 1. Hero Cover Banner Section with Floating Absolute Back Link */}
      <section className="relative w-full hero-section">
        
        {/* Floating Absolute Back Button (Takes zero layout height) */}
        <div className="absolute top-6 left-6 sm:left-10 lg:left-[63px] z-30">
          <Link
            href="/projeler"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-950/60 hover:bg-slate-950/90 border border-white/20 text-white hover:text-white text-xs font-bold backdrop-blur-md transition-all shadow-lg force-white"
          >
            <ArrowLeft className="w-4 h-4 text-white force-white" />
            <span className="force-white">PROJELERE DÖN</span>
          </Link>
        </div>

        <div className="relative w-full h-[520px] lg:h-[680px] bg-slate-950 overflow-hidden">
          <img
            src={project.cover_image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          {/* Subtle vignette overlays */}
          <div className="absolute inset-0 bg-slate-950/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

          {/* Hero Bottom Content Bar */}
          <div className="absolute inset-x-0 bottom-12 lg:bottom-16 z-10">
            <div className="mx-auto w-full max-w-[1314px] px-6 sm:px-10 lg:px-[63px]">
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                
                <div className="flex flex-col gap-3 max-w-[815px]">
                  <h1 className="text-white font-bold leading-[1.2] text-2xl sm:text-4xl lg:text-[54px] force-white tracking-tight">
                    {project.title}
                  </h1>
                  <p className="text-slate-200 font-light text-sm sm:text-base max-w-[657px] leading-relaxed force-white">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-row justify-between items-baseline lg:flex-col lg:items-end gap-1 text-white shrink-0">
                  <span className="text-xs font-bold tracking-wider uppercase text-amber-400">LOKASYON</span>
                  <span className="text-lg font-medium lg:text-2xl text-white force-white">{project.location}</span>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Specs Grid Section */}
      <section className="py-12 lg:py-16 border-b border-slate-900">
        <div className="mx-auto w-full max-w-[1314px] px-6 sm:px-10 lg:px-[63px]">
          <div className="flex flex-col gap-10">
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-8">
              
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold tracking-wider uppercase text-slate-400">
                  TESLİM TARİHİ
                </span>
                <span className="text-base sm:text-xl font-light text-white">
                  {project.year}
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold tracking-wider uppercase text-slate-400">
                  PROJE TÜRÜ
                </span>
                <span className="text-base sm:text-xl font-light text-white">
                  {project.category}
                </span>
              </div>

              {project.area && (
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold tracking-wider uppercase text-slate-400">
                    TOPLAM ALAN
                  </span>
                  <span className="text-base sm:text-xl font-light text-white">
                    {project.area}
                  </span>
                </div>
              )}
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold tracking-wider uppercase text-slate-400">
                  DURUM
                </span>
                <span className="text-base sm:text-xl font-light text-amber-400">
                  {project.status}
                </span>
              </div>

              {project.scope && (
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold tracking-wider uppercase text-slate-400">
                    İŞ KAPSAMI
                  </span>
                  <span className="text-base sm:text-xl font-light text-white">
                    {project.scope}
                  </span>
                </div>
              )}
              {project.client && (
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold tracking-wider uppercase text-slate-400">
                    İŞVEREN
                  </span>
                  <span className="text-base sm:text-xl font-light text-white">
                    {project.client}
                  </span>
                </div>
              )}
              {project.role && (
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold tracking-wider uppercase text-slate-400">
                    FİRMA ROLÜ
                  </span>
                  <span className="text-base sm:text-xl font-light text-white">
                    {project.role}
                  </span>
                </div>
              )}
              {project.architect && (
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold tracking-wider uppercase text-slate-400">
                    MİMARİ OFİS
                  </span>
                  <span className="text-base sm:text-xl font-light text-white">
                    {project.architect}
                  </span>
                </div>
              )}
            </div>

            <div className="pt-6 border-t border-slate-900">
              <p className="text-slate-300 text-base sm:text-lg font-light leading-relaxed whitespace-pre-line max-w-4xl">
                {project.long_description || project.description}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Photo Gallery */}
      {project.gallery && project.gallery.length > 0 && (
        <section className="py-16 border-b border-slate-900">
          <div className="mx-auto w-full max-w-[1314px] px-6 sm:px-10 lg:px-[63px]">
            <h3 className="text-xl font-bold text-white mb-8">Proje Görselleri</h3>

            <div className="grid sm:grid-cols-2 gap-6">
              {project.gallery.map((imgUrl, idx) => (
                <div
                  key={idx}
                  onClick={() => setLightboxImage(imgUrl)}
                  className="relative overflow-hidden rounded-xl aspect-[16/10] bg-slate-900 cursor-pointer group"
                >
                  <img
                    src={imgUrl}
                    alt={`${project.title} Görsel ${idx + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                    <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Other Projects Carousel Section */}
      {otherProjects.length > 0 && (
        <section className="py-16">
          <div className="mx-auto w-full max-w-[1314px] px-6 sm:px-10 lg:px-[63px]">
            <div className="flex flex-col gap-3 mb-8">
              <h2 className="text-white text-2xl sm:text-3xl font-semibold">Diğer Projeler</h2>
              <div className="h-px w-full bg-slate-800" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProjects.map((other) => (
                <Link
                  key={other.id}
                  href={`/projeler/${other.slug}`}
                  className="relative shrink-0 aspect-[16/10] overflow-hidden group rounded-2xl bg-slate-900 border border-slate-800"
                >
                  <img
                    src={other.cover_image}
                    alt={other.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-slate-950/50 group-hover:bg-slate-950/30 transition-colors" />
                  <div className="absolute inset-0 flex flex-col items-center justify-end text-center p-6 gap-1">
                    <h3 className="text-white text-xl font-semibold">{other.title}</h3>
                    <p className="text-slate-300 text-xs font-light">{other.location}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Image Lightbox Dialog */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
            onClick={() => setLightboxImage(null)}
          >
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-slate-900 text-white hover:bg-amber-500 hover:text-slate-950 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={lightboxImage}
              alt="Büyük Görsel"
              className="max-w-5xl max-h-[85vh] object-contain rounded-lg shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
