'use client';

import React from 'react';
import { ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function GizlilikPage() {
  return (
    <div className="pt-28 pb-20 bg-slate-950 text-slate-100 min-h-screen">
      <div className="max-w-4xl mx-auto px-6 lg:px-12 space-y-8">
        
        <div className="space-y-3 border-b border-slate-800 pb-6">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-500 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="text-3xl font-extrabold text-white">Gizlilik Politikası</h1>
          <p className="text-xs text-slate-400">Son Güncelleme: 2026 - Şahinlife İnşaat A.Ş.</p>
        </div>

        <div className="space-y-6 text-sm text-slate-300 leading-relaxed font-light">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">1. Genel Bilgilendirme</h2>
            <p>
              Şahinlife İnşaat A.Ş. olarak, web sitemizi ziyaret eden kullanıcılarımızın kişisel verilerinin gizliliğine ve güvenliğine büyük önem veriyoruz. Bu Gizlilik Politikası, web sitemiz üzerinden toplanan bilgilerin nasıl kullanıldığını ve korunduğunu açıklamaktadır.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">2. Toplanan Veriler</h2>
            <p>
              İletişim ve teklif formları aracılığıyla kendi rızanızla tarafımıza ilettiğiniz Ad Soyad, E-Posta adresi, Telefon numarası ve proje talepleri veri tabanımızda güvenle saklanmaktadır.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">3. Verilerin Kullanım Amacı</h2>
            <p>
              Toplanan kişisel verileriniz yalnızca tarafınızla iletişime geçmek, mimari proje ve kentsel dönüşüm teklifleri hazırlamak ve hizmet kalitemizi artırmak amacıyla kullanılmaktadır. Üçüncü şahıslarla asla paylaşılmamaktadır.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">4. Çerezler (Cookies)</h2>
            <p>
              Sitemizde kullanıcı deneyimini iyileştirmek ve tema tercihlerinizi (Açık/Koyu mod) hatırlamak için temel teknik çerezler kullanılmaktadır.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">5. İletişim</h2>
            <p>
              Gizlilik politikamız hakkında sorularınız için <strong className="text-amber-400 font-normal">info@sahinlifeinsaat.com</strong> adresi üzerinden bizimle iletişime geçebilirsiniz.
            </p>
          </section>
        </div>

        <div className="pt-6 border-t border-slate-800">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-500 hover:text-amber-400 transition-colors"
          >
            ← ANASAYFAYA DÖN
          </Link>
        </div>

      </div>
    </div>
  );
}
