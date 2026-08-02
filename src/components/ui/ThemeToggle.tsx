'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../providers/ThemeProvider';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleTheme}
      className="p-2 text-amber-400 hover:text-amber-300 transition-colors flex items-center justify-center cursor-pointer select-none"
      aria-label="Koyu / Açık Tema Değiştir"
      title={theme === 'dark' ? 'Koyu Mod Aktif (Açık Moda Geç)' : 'Açık Mod Aktif (Koyu Moda Geç)'}
    >
      {theme === 'dark' ? (
        <Moon className="w-5 h-5 text-amber-400" />
      ) : (
        <Sun className="w-5 h-5 text-amber-500" />
      )}
    </motion.button>
  );
}
