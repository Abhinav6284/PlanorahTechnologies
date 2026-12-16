import type { Metadata } from 'next';
import Link from 'next/link';
import { Arrow } from '@/components/Icons';
import { Words } from '@/components/Blocks';

export const metadata: Metadata = { title: { absolute: 'Page not found | Planorah Technologies' }, robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="street street--full" data-view>
      <div className="wrap">
        <div className="card">
          <p className="rd-time">404</p>
          <h1><Words text="This part of town is still blank paper." /></h1>
          <p className="lead">There is no page at this address. It may have moved. These roads are built:</p>
          <div className="acts">
            <Link className="btn" href="/">Home <Arrow /></Link>
            <Link className="arrow-link" href="/services/">Services</Link>
            <Link className="arrow-link" href="/contact/">Contact</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
