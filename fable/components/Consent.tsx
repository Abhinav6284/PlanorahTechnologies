'use client';
import Link from 'next/link';
import Script from 'next/script';
import { useEffect, useState } from 'react';
import { GA_ID, GTM_ID } from '@/lib/site';

/**
 * Consent-aware analytics.
 * Google Consent Mode v2 starts with everything denied. GA4 / GTM load after the page is interactive and
 * receive only cookieless signals until the visitor accepts; a choice is remembered in localStorage.
 * NEXT_PUBLIC_CONSENT_MODE:
 *   banner (default) - Consent Mode v2 "advanced": tags load, cookieless until the visitor accepts.
 *   strict           - no Google script is requested at all until the visitor accepts.
 *   off              - no banner, consent granted (only where no consent is legally required).
 */
const MODE = process.env.NEXT_PUBLIC_CONSENT_MODE || 'banner';
const KEY = 'pl_consent_ads'; // a new key: the older choice (pl_consent) covered analytics only, so everyone is asked again

/* The consent default is queued first by an inline script in app/layout.tsx, so updates always follow it. */
function update(granted: boolean) {
  window.dataLayer = window.dataLayer || [];
  // gtag() expects the Arguments object, not an array
  // eslint-disable-next-line prefer-rest-params
  (function gtag(..._a: unknown[]) { window.dataLayer!.push(arguments); })('consent', 'update', {
    analytics_storage: granted ? 'granted' : 'denied', ad_storage: granted ? 'granted' : 'denied', ad_user_data: granted ? 'granted' : 'denied',
    ad_personalization: 'denied', // we measure ads; we do not follow people around with them
  });
}

export default function Consent() {
  const [ask, setAsk] = useState(false);
  const [granted, setGranted] = useState(false);
  // Google's tag (~200 KB, ~600 ms of main-thread work on a mid-range phone) waits for the first interaction,
  // or 10 s, so it never competes with the first render or the first tap. Trade-off: a visitor who leaves
  // within 10 s without scrolling or tapping is not counted.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const go = () => setReady(true);
    const evs = ['pointerdown', 'keydown', 'scroll', 'touchstart'] as const;
    evs.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }));
    const t = window.setTimeout(go, 10000);
    return () => { evs.forEach((e) => window.removeEventListener(e, go)); window.clearTimeout(t); };
  }, []);
  useEffect(() => {
    if (!GA_ID && !GTM_ID) return;
    let saved: string | null = null;
    try { saved = localStorage.getItem(KEY); } catch { /* ignore */ }
    if (MODE === 'off' || saved === 'granted') { update(true); setGranted(true); }
    else if (!saved) setAsk(true);
  }, []);

  const choose = (granted: boolean) => {
    try { localStorage.setItem(KEY, granted ? 'granted' : 'denied'); } catch { /* ignore */ }
    update(granted); setGranted(granted); setAsk(false);
  };

  if (!GA_ID && !GTM_ID) return null;
  const load = ready && (MODE !== 'strict' || granted);
  return (
    <>
      {load && GA_ID && <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />}
      {load && GTM_ID && (
        <Script id="gtm" strategy="lazyOnload">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      )}
      {ask && (
        <div className="consent" role="region" aria-label="Cookie consent">
          <p>We use cookies to see which pages and ads bring people here. Your name, number and message are never sent to Google. <Link href="/privacy-policy/">Privacy policy</Link></p>
          <div className="acts">
            <button className="btn btn--dark" type="button" onClick={() => choose(true)}>Accept cookies</button>
            <button className="btn btn--light" type="button" onClick={() => choose(false)}>Decline</button>
          </div>
        </div>
      )}
    </>
  );
}
