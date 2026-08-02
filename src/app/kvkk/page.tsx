'use client';

import React from 'react';
import { FileText } from 'lucide-react';
import Link from 'next/link';

export default function KVKKPage() {
  return (
    <div className="pt-28 pb-20 bg-slate-950 text-slate-100 min-h-screen">
      <div className="max-w-4xl mx-auto px-6 lg:px-12 space-y-8">
        
        <div className="space-y-3 border-b border-slate-800 pb-6">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-500 flex items-center justify-center">
            <FileText className="w-6 h-6" />
          </div>
          <h1 className="text-3xl font-extrabold text-white">KVKK Aydınlatma Metni</h1>
          <p className="text-xs text-slate-400">6698 Sayılı Kişisel Verilerin Korunması Kanunu Uyarınca Bilgilendirme</p>
        </div>

        <div className="space-y-6 text-sm text-slate-300 leading-relaxed font-light">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">1. Veri Sorumlusu</h2>
            <p>
              6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca, Şahinlife İnşaat A.Ş. olarak kişisel verilerinizi veri sorumlusu sıfatıyla hukuka ve dürüstlük kurallarına uygun olarak işlemekteyiz.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">2. Kişisel Verilerin İşlenme Amacı</h2>
            <p>
              Toplanan kişisel verileriniz (Ad, Soyad, Telefon, E-Posta, Talep Detayları); kentsel dönüşüm, mimari proje ve taahhüt tekliflerinin sunulması, müşteri ilişkileri yönetimi ve yasal yükümlülüklerin yerine getirilmesi amacıyla işlenmektedir.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">3. Kişisel Verilerin Aktarılması</h2>
            <p>
              Kişisel verileriniz, yasal zorunluluklar dışında üçüncü kişi veya kurumlarla paylaşılmamaktadır. Verileriniz Supabase altyapısında güvenli veritabanı sunucularında muhafaza edilir.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">4. KVKK Kapsamındaki Haklarınız</h2>
            <p>
              KVKK’nın 11. maddesi uyarınca veri sahipleri; kişisel verilerinin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, verilerin düzeltilmesini veya silinmesini isteme hakkına sahiptir.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">5. Başvuru Yolu</h2>
            <p>
              Taleplerinizi <strong className="text-amber-400 font-normal">info@sahinlifeinsaat.com</strong> adresine e-posta göndererek tarafımıza iletebilirsiniz.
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
