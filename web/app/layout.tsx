import type { Metadata, Viewport } from 'next';
import { Instrument_Sans, Instrument_Serif } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';
import JsonLd from '@/components/JsonLd';
import { business } from '@/lib/seo';
import { GA_ID, SITE } from '@/lib/site';

/* the two typefaces, served from this site rather than from Google, so they never block the first paint */
const sans = Instrument_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  icons: {
    icon: [{ url: '/assets/favicon.ico', sizes: '16x16 32x32 48x48 64x64' }, { url: '/assets/favicon-192.png', type: 'image/png', sizes: '192x192' }],
    apple: '/assets/apple-touch-icon.png',
  },
};

export const viewport: Viewport = { themeColor: '#2D3142' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        {/* motion classes before the first paint, as the plain-HTML site did */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js','motion')" }} />
      </head>
      <body>
        <JsonLd graph={[business()]} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="ga" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
        </Script>
      </body>
    </html>
  );
}
