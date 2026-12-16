import type { Metadata, Viewport } from 'next';
import { Instrument_Sans } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileBar from '@/components/MobileBar';
import SiteScripts from '@/components/SiteScripts';
import Consent from '@/components/Consent';
import JsonLd from '@/components/JsonLd';
import { organization, website } from '@/lib/seo';
import { MENUS } from '@/lib/content/menus';
import { SITE, SEARCH_CONSOLE_TOKEN, GA_ID } from '@/lib/site';

/* Downloaded at build time and served from this site (next/font): no request to Google. */
// 'swap' with next/font's size-matched fallback: the text never disappears and barely moves.
const text = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  icons: {
    icon: [{ url: '/assets/favicon.ico', sizes: '16x16 32x32 48x48 64x64' }, { url: '/assets/favicon-192.png', type: 'image/png', sizes: '192x192' }],
    apple: '/assets/apple-touch-icon.png',
  },
  ...(SEARCH_CONSOLE_TOKEN ? { verification: { google: SEARCH_CONSOLE_TOKEN } } : {}),
};

export const viewport: Viewport = { themeColor: '#ffffff', colorScheme: 'light' };

/* Before first paint: scroll motion is on unless the device asks for less. ?motion=1 or ?motion=0, or the footer switch, overrides it. */
const MOTION = `(function(d){d.classList.replace('no-js','js');var m=null;try{var q=/[?&]motion=([01])/.exec(location.search);if(q)localStorage.setItem('motion',q[1]);m=localStorage.getItem('motion')}catch(e){}
if(m==='1'||(m!=='0'&&!matchMedia('(prefers-reduced-motion: reduce)').matches))d.classList.add('motion')})(document.documentElement)`;

const CONSENT_DEFAULT = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
gtag('js',new Date());`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ga = GA_ID;
  return (
    <html lang="en-IN" className={`${text.variable} no-js`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION }} />
        <script dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULT + (ga ? `gtag('config','${ga}',{anonymize_ip:true});` : '') }} />
      </head>
      <body>
        <JsonLd graph={[organization(), website()]} />
        <Header menus={MENUS} />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        <SiteScripts />
        <Consent />
      </body>
    </html>
  );
}
