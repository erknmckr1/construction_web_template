'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, CheckCircle2, AlertCircle, Clock, User, ArrowUpRight } from 'lucide-react';
import { submitContactForm } from '../../services/projectService';
import { ContactFormData } from '../../types/project';

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>({
    full_name: '',
    email: '',
    phone: '',
    service_type: 'Kentsel Dönüşüm',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage(null);

    const result = await submitContactForm(formData);
    setIsSubmitting(false);

    if (result.success) {
      setStatusMessage({ type: 'success', text: result.message });
      setFormData({
        full_name: '',
        email: '',
        phone: '',
        service_type: 'Kentsel Dönüşüm',
        message: '',
      });
    } else {
      setStatusMessage({ type: 'error', text: result.message });
    }
  };

  return (
    <div className="pt-28 pb-16 bg-slate-950 text-slate-100 min-h-screen transition-colors duration-300">
      
      {/* Main Unified Form & Corporate Contact Info Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Contact Form with High-Contrast Input Styling for Light/Dark Mode */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-900 border border-slate-800 p-8 sm:p-12 rounded-none space-y-6 shadow-2xl"
            >
              <div className="space-y-2">
                <span className="text-xs font-bold tracking-widest text-amber-500 uppercase block">
                  ONLINE TEKLİF FORMU
                </span>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">Proje Teklifi Alın</h1>
                <p className="text-xs text-slate-400">
                  Form verileriniz Şahinlife İnşaat yetkililerine iletilecektir. En kısa sürede sizinle iletişime geçilecektir.
                </p>
              </div>

              {statusMessage && (
                <div
                  className={`p-4 rounded-none text-xs flex items-center gap-3 ${
                    statusMessage.type === 'success'
                      ? 'bg-emerald-950 border border-emerald-500/40 text-emerald-300'
                      : 'bg-red-950 border border-red-500/40 text-red-300'
                  }`}
                >
                  {statusMessage.type === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
                  )}
                  <span>{statusMessage.text}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-slate-700 dark:text-slate-300 font-bold block">Ad Soyad *</label>
                  <input
                    type="text"
                    name="full_name"
                    required
                    value={formData.full_name}
                    onChange={handleChange}
                    placeholder="Örn: Emre Yılmaz"
                    className="w-full px-4 py-3 rounded-none bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>

                {/* Email & Phone Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-slate-700 dark:text-slate-300 font-bold block">E-Posta Adresi *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="info@sahinlifeinsaat.com"
                      className="w-full px-4 py-3 rounded-none bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-700 dark:text-slate-300 font-bold block">Telefon Numarası</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+90 555 090 78 60"
                      className="w-full px-4 py-3 rounded-none bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Service Type Dropdown */}
                <div className="space-y-1.5">
                  <label className="text-slate-700 dark:text-slate-300 font-bold block">Hizmet / Konu Başlığı *</label>
                  <select
                    name="service_type"
                    value={formData.service_type}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-none bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500 transition-colors"
                  >
                    <option value="Kentsel Dönüşüm">Kentsel Dönüşüm</option>
                    <option value="Tadilat & Dekorasyon">Tadilat & Dekorasyon</option>
                    <option value="Restorasyon">Restorasyon</option>
                    <option value="Konut Projeleri">Konut Projeleri</option>
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-slate-700 dark:text-slate-300 font-bold block">Mesajınız / Proje Detayları *</label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Projenizin konumu, projenizin türü ve taleplerinizi açıklayabilirsiniz..."
                    className="w-full px-4 py-3 rounded-none bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-none bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 disabled:opacity-50 shadow-md transition-colors cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>Gönderiliyor...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>PROJE TEKLİFİ ALIN</span>
                    </>
                  )}
                </button>

              </form>
            </motion.div>
          </div>

          {/* Right Column: Corporate Office Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* General Info Box */}
            <div className="bg-slate-900 border border-slate-800 p-8 sm:p-10 rounded-none space-y-6 shadow-2xl">
              <h2 className="text-xl font-bold text-white">İletişim Bilgileri</h2>

              <div className="space-y-5 text-xs text-slate-300">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-none bg-slate-950 border border-slate-800 text-amber-500 shrink-0">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold block text-slate-100 text-sm">Firma Yetkilisi</span>
                    <span className="text-slate-400 text-xs">Emre Şahin</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-none bg-slate-950 border border-slate-800 text-amber-500 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold block text-slate-100 text-sm">Ofis Adresi</span>
                    <span className="text-slate-400 text-xs leading-relaxed">Nef12 - Maltepe, Eski Çırpıcı Yolu, 34010 Bahçelievler / İstanbul</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-none bg-slate-950 border border-slate-800 text-amber-500 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold block text-slate-100 text-sm">Telefon</span>
                    <a href="tel:+905550907860" className="text-slate-400 hover:text-amber-400 text-xs transition-colors font-mono">+90 555 090 78 60</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-none bg-slate-950 border border-slate-800 text-amber-500 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold block text-slate-100 text-sm">E-Posta Adresi</span>
                    <a href="mailto:info@sahinlifeinsaat.com" className="text-slate-400 hover:text-amber-400 text-xs transition-colors">info@sahinlifeinsaat.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-none bg-slate-950 border border-slate-800 text-amber-500 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold block text-slate-100 text-sm">Çalışma Saatleri</span>
                    <span className="text-slate-400 text-xs">Pazartesi - Cumartesi: 09:00 - 18:00 (Pazar: Kapalı)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Action Box */}
            <div className="p-6 rounded-none bg-amber-500/10 border border-amber-500/30 text-amber-500 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider block">Doğrudan İletişim</span>
              <p className="text-xs text-slate-300 leading-relaxed">
                WhatsApp üzerinden anında kentsel dönüşüm ve kat karşılığı projeleriniz için ön değerlendirme talep edebilirsiniz.
              </p>
              <a
                href="https://wa.me/905550907860"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-extrabold text-amber-400 hover:text-white transition-colors pt-1"
              >
                <span>WhatsApp İle Ulaşın</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>
      </div>

      {/* 3. Full-Width Interactive Google Maps Location Section */}
      <section className="w-full h-96 lg:h-[450px] relative border-t border-slate-800 bg-slate-950">
        <iframe
          title="Şahinlife İnşaat Harita Konumu"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3010.598282361704!2d28.89248447656689!3d41.01213191919864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cabb31969a531d%3A0xb30e8c8959d282ef!2sEski%20%C3%87%C4%B1rp%C4%B1c%C4%B1%20Yolu%2C%20Bah%C3%A7elievler%2F%C4%B0stanbul!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str"
          width="100%"
          height="100%"
          style={{ border: 0, filter: 'grayscale(0.5) contrast(1.1)' }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full"
        />
      </section>

    </div>
  );
}
