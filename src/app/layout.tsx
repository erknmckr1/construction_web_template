import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import QueryProvider from '../providers/QueryProvider';
import { ThemeProvider } from '../providers/ThemeProvider';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import WhatsAppButton from '../components/ui/WhatsAppButton';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'Şahinlife İnşaat | Kentsel Dönüşüm, Tadilat, Restorasyon & Dekorasyon',
  description:
    'İnşaat, kentsel dönüşüm, tadilat, dekorasyon ve restorasyon alanlarında güvenilir hizmet. Şahinlife İnşaat ile modern yaşam alanları inşa edin.',
  keywords: [
    'şahinlife',
    'şahinlife inşaat',
    'kentsel dönüşüm',
    'tadilat dekorasyon',
    'restorasyon',
    'konut projeleri',
  ],
  icons: {
    icon: [
      { url: '/sahinlife.webp', type: 'image/webp' },
      { url: '/icon.png', type: 'image/png' },
    ],
    shortcut: '/sahinlife.webp',
    apple: '/sahinlife.webp',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="light scroll-smooth">
      <head>
        <link rel="icon" href="/sahinlife.webp" type="image/webp" />
        <link rel="shortcut icon" href="/sahinlife.webp" type="image/webp" />
        <link rel="apple-touch-icon" href="/sahinlife.webp" />
      </head>
      <body className={`${inter.variable} bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 antialiased selection:bg-amber-500 selection:text-slate-950 flex flex-col min-h-screen transition-colors duration-300`}>
        <ThemeProvider>
          <QueryProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <WhatsAppButton />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
