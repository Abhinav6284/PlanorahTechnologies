import type { Metadata } from 'next';
import Link from 'next/link';
import { Arrow } from '@/components/Icons';

export const metadata: Metadata = { title: { absolute: 'Page not found | Planorah Technologies' }, robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="nf tone-white">
      <div className="wrap">
        <p className="kicker-num" style={{ marginBottom: 20 }}>404</p>
        <h1>This page does not exist.</h1>
        <p className="lead">The page may have moved when we rebuilt the site. These will get you back on track:</p>
        <div className="acts">
          <Link className="btn" href="/">Home <Arrow /></Link>
          <Link className="arrow-link" href="/services/">Services</Link>
          <Link className="arrow-link" href="/insights/">Insights</Link>
          <Link className="arrow-link" href="/contact/">Contact</Link>
        </div>
      </div>
    </section>
  );
}
