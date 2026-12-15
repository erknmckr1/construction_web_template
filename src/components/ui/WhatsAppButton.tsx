'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';

interface WhatsAppButtonProps {
  phoneNumber?: string;
  defaultMessage?: string;
}

export default function WhatsAppButton({
  phoneNumber = '905550907860',
  defaultMessage = 'Merhaba Şahinlife İnşaat, projeleriniz ve teklifler hakkında bilgi almak istiyorum.',
}: WhatsAppButtonProps) {
  const [tooltipOpen, setTooltipOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 select-none">
      
      {/* Tooltip Box */}
      <AnimatePresence>
        {tooltipOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="bg-slate-900 border border-emerald-500/30 text-white px-4 py-3 rounded-2xl shadow-2xl backdrop-blur-md max-w-xs flex items-start gap-3"
          >
            <div className="flex-1 space-y-1">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-bold text-emerald-400">Şahinlife Canlı Destek</span>
              </div>
              <p className="text-xs text-slate-300 leading-snug">
                Merhaba! Projeleriniz veya teklif talepleriniz için WhatsApp&apos;tan hemen mesaj gönderebilirsiniz.
              </p>
            </div>
            <button
              onClick={() => setTooltipOpen(false)}
              className="text-slate-400 hover:text-white p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        onMouseEnter={() => setTooltipOpen(true)}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-xl shadow-emerald-950/60 border border-emerald-400/40 transition-colors group cursor-pointer"
        aria-label="WhatsApp Canlı Destek"
      >
        <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-25" />
        <MessageCircle className="w-7 h-7 text-white group-hover:rotate-12 transition-transform duration-300 relative z-10" />
        <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-emerald-300 border-2 border-emerald-700 rounded-full z-20" />
      </motion.a>

    </div>
  );
}
