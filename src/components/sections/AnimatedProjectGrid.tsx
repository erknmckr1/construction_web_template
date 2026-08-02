'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Calendar, Maximize2, ArrowUpRight, X, Loader2 } from 'lucide-react';
import { useProjects } from '../../hooks/useProjects';
import { ProjectCategory, Project } from '../../types/project';

const CATEGORIES: ProjectCategory[] = ['Tümü', 'Konut', 'Ticari', 'İç Mimari & Taahhüt', 'Kentsel Dönüşüm'];

interface ProjectGridProps {
  title?: string;
  subtitle?: string;
  limit?: number;
  showFilters?: boolean;
  hideHeader?: boolean;
}

export default function AnimatedProjectGrid({
  title,
  subtitle,
  limit,
  showFilters = true,
  hideHeader = false,
}: ProjectGridProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Tümü');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const { data: projects = [], isLoading, isError } = useProjects(activeCategory);

  const filteredProjects = projects
    .filter((p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .slice(0, limit);

  return (
    <section className="py-12 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Optional Title Header (Hidden if hideHeader is true) */}
        {!hideHeader && (title || subtitle) && (
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div className="space-y-2 max-w-2xl">
              {title && (
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="text-slate-400 text-sm">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Category Tabs & Search Bar Header */}
        {showFilters && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-4 border-b border-slate-900">
            {/* Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-4 py-2 rounded-none text-xs font-bold whitespace-nowrap transition-colors ${
                    activeCategory === cat
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-64 shrink-0">
              <input
                type="text"
                placeholder="Proje veya konum ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 pl-10 rounded-none bg-slate-900 border border-slate-800 text-slate-200 text-xs placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
              />
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-2.5" />
            </div>
          </div>
        )}

        {/* Loading */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400 gap-3">
            <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
            <span className="text-xs font-medium">Projeler yükleniyor...</span>
          </div>
        )}

        {/* Error */}
        {isError && (
          <div className="py-12 text-center text-red-400 text-sm">
            Projeler yüklenirken bir sorun oluştu.
          </div>
        )}

        {/* Project Grid with Sharp Architectural Corners (rounded-none) */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-slate-900 border border-slate-800 animate-pulse h-[400px] w-full" />
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="py-16 text-center text-slate-400 text-sm">
            Aradığınız kriterlere uygun proje bulunamadı.
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="bg-slate-900 border border-slate-800 rounded-none overflow-hidden group flex flex-col justify-between"
                >
                  {/* Card Image */}
                  <div className="relative h-64 overflow-hidden bg-slate-950">
                    <img
                      src={project.cover_image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-slate-950/40" />
                    
                    {/* Badges */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                      <span className="px-3 py-1 rounded-none bg-slate-950/90 text-amber-400 text-[10px] font-bold tracking-wider uppercase">
                        {project.category}
                      </span>
                      <span className="px-3 py-1 rounded-none bg-slate-950/90 text-white force-white text-[10px] font-bold">
                        {project.status}
                      </span>
                    </div>

                    <button
                      onClick={() => setSelectedProject(project)}
                      className="absolute bottom-4 right-4 p-2.5 rounded-none bg-slate-950/80 hover:bg-amber-500 text-white force-white hover:text-slate-950 transition-all opacity-0 group-hover:opacity-100"
                      title="Hızlı Önizleme"
                    >
                      <Maximize2 className="w-4 h-4 text-white force-white" />
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>{project.location}</span>
                        <span className="text-slate-700">•</span>
                        <Calendar className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>{project.year}</span>
                      </div>

                      <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-1">
                        {project.title}
                      </h3>

                      <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                      {project.area ? (
                        <span className="text-slate-400 font-mono flex items-center gap-1">
                          <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5" />
                          </svg>
                          {project.area}
                        </span>
                      ) : (
                        <span />
                      )}
                      <Link
                        href={`/projeler/${project.slug}`}
                        className="inline-flex items-center gap-1 font-bold text-amber-400 hover:text-white transition-colors"
                      >
                        <span>İncele</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-900 border border-slate-800 rounded-none overflow-hidden max-w-3xl w-full shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-none bg-slate-950 text-white force-white"
              >
                <X className="w-5 h-5 text-white force-white" />
              </button>

              <div className="relative h-80 bg-slate-950">
                <img
                  src={selectedProject.cover_image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-none bg-amber-500 text-slate-950 text-xs font-bold">
                    {selectedProject.category}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-500" /> {selectedProject.location}
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-white">{selectedProject.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {selectedProject.long_description || selectedProject.description}
                </p>

                <div className="flex justify-end pt-2">
                  <Link
                    href={`/projeler/${selectedProject.slug}`}
                    className="px-5 py-2.5 rounded-none bg-amber-500 text-slate-950 text-xs font-bold flex items-center gap-2"
                  >
                    <span>Tüm Detayları Gör</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
