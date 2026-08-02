'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import ThemeToggle from '../ui/ThemeToggle';
import { useTheme } from '../../providers/ThemeProvider';

const NAV_ITEMS = [
  { name: 'ANASAYFA', href: '/' },
  { name: 'HAKKIMIZDA', href: '/kurumsal' },
  { name: 'HİZMETLERİMİZ', href: '/hizmetler' },
  { name: 'PROJELER', href: '/projeler' },
  { name: 'İLETİŞİM', href: '/iletisim' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdown, setLangDropdown] = useState(false);
  const [activeLang, setActiveLang] = useState('TR');
  const pathname = usePathname();
  const { theme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Light theme navbar only turns white with dark text when scrolled down or on non-hero pages
  const isLightNavScrolled = theme === 'light' && scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isLightNavScrolled
          ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-md header-scrolled-light'
          : scrolled
          ? 'bg-slate-950/95 backdrop-blur-xl border-b border-slate-900 shadow-2xl'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent backdrop-blur-sm header-top-unscrolled'
      }`}
    >
      {/* Prominent Navbar container (h-22 / 88px) for enlarged logo */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-22 flex items-center justify-between">
        
        {/* Enlarged Sahinlife Logo */}
        <Link href="/" className="flex items-center group py-1">
          <img
            src="/sahinlife.webp"
            alt="Şahinlife İnşaat Logo"
            className="h-16 sm:h-20 max-h-[76px] w-auto object-contain theme-logo transition-all duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Navigation Bar */}
        <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`text-xs lg:text-sm font-bold tracking-wider uppercase transition-colors ${
                  isActive
                    ? isLightNavScrolled
                      ? 'text-amber-600 font-extrabold border-b-2 border-amber-600 pb-0.5'
                      : 'text-amber-400 font-extrabold border-b-2 border-amber-400 pb-0.5 force-white'
                    : isLightNavScrolled
                    ? 'text-slate-800 hover:text-amber-600 font-bold'
                    : 'text-white hover:text-amber-400 font-bold force-white'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Right Section: Theme Toggle + Separator + Language Switcher */}
        <div className="hidden md:flex items-center gap-3">
          
          <ThemeToggle />

          <div className={`w-px h-5 ${isLightNavScrolled ? 'bg-slate-300' : 'bg-white/30'}`} />
          
          <div className="relative">
            <button
              onClick={() => setLangDropdown(!langDropdown)}
              className={`flex items-center gap-1.5 text-xs font-bold uppercase transition-colors ${
                isLightNavScrolled ? 'text-slate-800 hover:text-amber-600' : 'text-white hover:text-amber-400 force-white'
              }`}
            >
              <span>{activeLang}</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-80" />
            </button>

            <AnimatePresence>
              {langDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className={`absolute right-0 mt-2 w-20 py-1 rounded-md shadow-xl backdrop-blur-md z-50 border ${
                    isLightNavScrolled
                      ? 'bg-white border-slate-200 text-slate-800'
                      : 'bg-slate-900 border-slate-800 text-slate-200'
                  }`}
                >
                  {['TR', 'EN', 'DE'].map((lang) => (
                    <button
                      key={lang}
                      onClick={() => {
                        setActiveLang(lang);
                        setLangDropdown(false);
                      }}
                      className="w-full text-left px-3 py-1.5 text-xs font-bold hover:bg-amber-500/10 hover:text-amber-500 transition-colors"
                    >
                      {lang}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Hamburger & Frameless Theme Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-lg border transition-colors ${
              isLightNavScrolled
                ? 'bg-slate-100 border-slate-300 text-slate-800'
                : 'bg-slate-950/70 border-white/20 text-white force-white backdrop-blur-md'
            }`}
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? (
              <X className={`w-6 h-6 ${isLightNavScrolled ? 'text-slate-800' : 'text-white force-white'}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isLightNavScrolled ? 'text-slate-800' : 'text-white force-white'}`} />
            )}
          </button>
        </div>

      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden border-b px-6 py-6 overflow-hidden ${
              isLightNavScrolled
                ? 'bg-white border-slate-200 text-slate-900'
                : 'bg-slate-950 border-slate-800 text-slate-100'
            }`}
          >
            <nav className="flex flex-col space-y-4">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-bold hover:text-amber-500 uppercase tracking-wider"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
