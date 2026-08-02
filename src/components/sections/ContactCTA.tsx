'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, PhoneCall } from 'lucide-react';

export default function ContactCTA() {
  return (
    <section className="py-20 bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-none bg-slate-900 border border-slate-800 p-8 sm:p-14 space-y-6 shadow-2xl relative overflow-hidden"
        >
          <span className="text-xs font-bold tracking-widest text-amber-500 uppercase block">
            İLETİŞİME GEÇİN
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-2xl">
            Geleceğin Yapılarını Birlikte İnşa Etmeye Hazır mısınız?
          </h2>

          <p className="text-slate-300 text-sm max-w-2xl leading-relaxed font-light">
            Arsa analizi, kat karşılığı taahhüt, mimari proje geliştirme veya kentsel dönüşüm talepleriniz için uzman mühendis kadromuzla iletişime geçin.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2 relative z-10">
            <Link
              href="/iletisim"
              className="inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-none bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs tracking-wider uppercase transition-colors shadow-md"
            >
              <PhoneCall className="w-4 h-4" />
              <span>ÜCRETSİZ TEKLİF ALIN</span>
            </Link>

            <Link
              href="/projeler"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-none bg-slate-950 hover:bg-slate-800 border border-slate-800 text-white font-bold text-xs tracking-wider transition-colors force-white"
            >
              <span className="force-white">PROJELERİ İNCELE</span>
              <ArrowUpRight className="w-4 h-4 text-white force-white" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
