import React from 'react';
import { ShieldCheck, Target, Award, Users } from 'lucide-react';
import ContactCTA from '../../components/sections/ContactCTA';

export const metadata = {
  title: 'Hakkımızda | Şahinlife İnşaat',
  description: 'İnşaat, kentsel dönüşüm, tadilat, dekorasyon ve restorasyon alanlarında güvenilir hizmet. Şahinlife İnşaat ile modern yaşam alanları inşa edin.',
};

export default function CorporatePage() {
  return (
    <div className="pt-24 space-y-0 bg-slate-950 dark:bg-slate-950 text-slate-100 dark:text-slate-100 transition-colors duration-300">
      
      {/* Main Corporate Story */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <span className="text-xs font-bold tracking-widest text-amber-500 uppercase block">
              KURUMSAL PROFİL
            </span>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              Kalite, Estetik ve Güvenle Geleceğe Değer Katıyoruz
            </h1>

            <p className="text-sm text-slate-300 leading-relaxed font-light">
              Şahinlife İnşaat olarak yurtiçi ve yurtdışında hayata geçirdiğimiz konut projelerinde, kentsel dönüşüm, tadilat, dekorasyon ve restorasyon uygulamalarında estetik, kalite ve güveni ön planda tutuyoruz.
            </p>

            <p className="text-sm text-slate-400 leading-relaxed font-light">
              Amacımız sadece binalar inşa etmek değil; insanların huzurla yaşayacağı, mimari fonksiyonelliği yüksek ve geleceğe kalıcı değerler katan güvenli yaşam alanları oluşturmaktır. Kaliteli işçilik, modern mimari ve sağlam altyapı ilkesiyle hareket ediyoruz.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-900 text-xs">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-none bg-slate-900 border border-slate-800 text-amber-500 shadow-sm">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-bold block text-slate-100">Kaliteli İşçilik</span>
                  <span className="text-slate-400">Modern Yapı Standartları</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-none bg-slate-900 border border-slate-800 text-amber-500 shadow-sm">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-bold block text-slate-100">500+ Mutlu Aile</span>
                  <span className="text-slate-400">Güvenli Yaşam Alanı</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative h-96 sm:h-[450px] rounded-none overflow-hidden shadow-2xl border border-slate-800">
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80"
                alt="Şahinlife İnşaat Proje Yönetimi"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-slate-950/20" />
            </div>

            <div className="absolute -bottom-6 -left-6 bg-slate-900 p-6 rounded-none border border-slate-800 max-w-xs shadow-2xl hidden sm:block">
              <div className="text-2xl font-extrabold text-amber-400">500+ Daire</div>
              <div className="text-xs text-slate-300 mt-1">Teslim Edilen Güvenli Yuva</div>
            </div>
          </div>

        </div>
      </div>

      {/* Vision & Mission Cards with Sharp Architectural Corners (rounded-none) */}
      <div className="bg-slate-900/60 border-y border-slate-900 py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            <div className="bg-slate-900 border border-slate-800 p-8 rounded-none space-y-4 shadow-sm">
              <div className="w-12 h-12 rounded-none bg-slate-950 border border-slate-800 flex items-center justify-center text-amber-500">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Vizyonumuz</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                Modern mimari, sağlam altyapı ve çevreye saygılı inşaat anlayışı ile Türkiye genelinde ve uluslararası alanda örnek gösterilen güvenilir bir marka olmak.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-8 rounded-none space-y-4 shadow-sm">
              <div className="w-12 h-12 rounded-none bg-slate-950 border border-slate-800 flex items-center justify-center text-amber-500">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Misyonumuz</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                Depreme dayanıklı kentsel dönüşüm binaları, özgün dekorasyon ve restorasyon çözümleriyle müşterilerimize hayal ettikleri estetik ve konforlu yaşam alanlarını sunmak.
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <ContactCTA />

    </div>
  );
}
