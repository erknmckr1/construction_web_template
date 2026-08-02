import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Lock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-12 text-slate-400 text-sm relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-900">
          
          {/* Company Brand Column */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="inline-block">
              <img
                src="/sahinlife.webp"
                alt="Şahinlife İnşaat Logo"
                className="h-16 sm:h-20 max-h-[85px] w-auto object-contain theme-logo transition-transform hover:scale-105"
              />
            </Link>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Şahinlife İnşaat; kentsel dönüşüm, tadilat, dekorasyon, restorasyon ve konut projeleri alanlarında kalite, estetik ve güveni bir arada sunar.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:border-amber-500/50 transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-slate-100 font-bold text-sm tracking-wider uppercase">Kurumsal</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/kurumsal" className="hover:text-amber-400 transition-colors flex items-center gap-1">
                  <span>Hakkımızda</span>
                </Link>
              </li>
              <li>
                <Link href="/kurumsal#vizyon" className="hover:text-amber-400 transition-colors">
                  Vizyon & Misyon
                </Link>
              </li>
              <li>
                <Link href="/projeler" className="hover:text-amber-400 transition-colors">
                  Proje Portföyü
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-3">
            <h4 className="text-slate-100 font-bold text-sm tracking-wider uppercase">Hizmetlerimiz</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/hizmetler#kentsel-donusum" className="hover:text-amber-400 transition-colors">
                  Kentsel Dönüşüm
                </Link>
              </li>
              <li>
                <Link href="/hizmetler#tadilat-dekorasyon" className="hover:text-amber-400 transition-colors">
                  Tadilat & Dekorasyon
                </Link>
              </li>
              <li>
                <Link href="/hizmetler#restorasyon" className="hover:text-amber-400 transition-colors">
                  Restorasyon
                </Link>
              </li>
              <li>
                <Link href="/hizmetler#konut-projeleri" className="hover:text-amber-400 transition-colors">
                  Konut Projeleri
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-slate-100 font-bold text-sm tracking-wider uppercase">Genel Merkez</h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>Çobançeşme Mah. Sanayi Cad. No: 44 Nish Residence C Blok D:147 Bahçelievler / İstanbul</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <span>+90 555 090 78 60</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <span>info@sahinlifeinsaat.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar with Developer Credit Link */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Şahinlife İnşaat A.Ş. Tüm Hakları Saklıdır. | Geliştirici: <a href="https://www.ecakir.dev/" target="_blank" rel="noreferrer" className="font-bold text-amber-500 hover:text-amber-400 transition-colors">ecakir</a></p>
          <div className="flex items-center gap-6">
            <Link href="/gizlilik" className="hover:text-slate-400 transition-colors">
              Gizlilik Politikası
            </Link>
            <Link href="/kvkk" className="hover:text-slate-400 transition-colors">
              KVKK Aydınlatma Metni
            </Link>
            <Link href="/admin" className="hover:text-amber-400 transition-colors flex items-center gap-1 text-slate-400">
              <Lock className="w-3 h-3 text-amber-500" />
              <span>Yönetici Paneli</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
