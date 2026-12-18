import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import QueryProvider from '../providers/QueryProvider';
import { ThemeProvider } from '../providers/ThemeProvider';
import ConditionalLayout from '../components/layout/ConditionalLayout';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const googleTagManagerId = process.env.GTM_ID;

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
        {googleTagManagerId && (
          <>
            <Script id="google-tag-manager" strategy="afterInteractive">
              {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${googleTagManagerId}');`}
            </Script>
            <noscript>
              <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${googleTagManagerId}`}
                height="0"
                width="0"
                style={{ display: 'none', visibility: 'hidden' }}
                title="Google Tag Manager"
              />
            </noscript>
          </>
        )}
        <ThemeProvider>
          <QueryProvider>
            <ConditionalLayout>{children}</ConditionalLayout>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
