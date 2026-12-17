import Link from 'next/link';
import { EMAIL, PHONE, PHONE_HREF, WA_DISCUSS, INSTAGRAM, ADDRESS, COMPANY } from '@/lib/site';
import { PRIMARY_SERVICES, SERVICES } from '@/lib/content/services';
import { CITIES } from '@/lib/content/cities';
import { INDUSTRIES } from '@/lib/content/industries';
import Credits from './Credits';
import MotionToggle from './MotionToggle';

export default function Footer() {
  const tv = SERVICES.find((s) => s.slug === 'tv-app-development');
  return (
    <footer className="ft">
      {/* A still of the town's first street, so it shows on every device. Retake it from the town if the shop or bicycle changes. */}
      <picture className="ft-sign">
        <source media="(max-width: 819px)" srcSet="/assets/scene/planorah-shop-small.webp" width="820" height="700" />
        <img src="/assets/scene/planorah-shop.webp" width="2400" height="1000" alt="Illustration: a cyclist with the Planorah mark on the delivery box rides past a shop with a Planorah sign." loading="lazy" decoding="async" />
      </picture>
      <div className="wrap">
        <div className="ft-top">
          <div>
            <Link className="hd-brand" href="/" aria-label="Planorah Technologies, home"><img src="/assets/mark.svg" width="30" height="30" alt="" />Planorah</Link>
            <p className="ft-line">Websites, apps and software for businesses worldwide.</p>
          </div>
          <nav aria-label="Services">
            <h3>Services</h3>
            <ul>
              {PRIMARY_SERVICES.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}/`}>{s.name}</Link></li>)}
              {tv && <li><Link href={`/services/${tv.slug}/`}>{tv.name}</Link></li>}
            </ul>
          </nav>
          <nav aria-label="Company">
            <h3>Company</h3>
            <ul>
              <li><Link href="/about/">About</Link></li>
              <li><Link href="/work/">Work</Link></li>
              <li><Link href="/insights/">Insights</Link></li>
              <li><Link href="/industries/">Industries</Link></li>
              {INDUSTRIES.filter((i) => i.page).map((i) => <li key={i.slug}><Link href={`/industries/${i.slug}/`}>{i.short}</Link></li>)}
              <li><Link href="/contact/#faq">FAQ</Link></li>
              <li><a href="/security/">Security &amp; DPDP</a></li>
            </ul>
          </nav>
          <div>
            <h3>Contact</h3>
            <ul>
              <li><a href={WA_DISCUSS} target="_blank" rel="noopener">WhatsApp</a></li>
              <li><a href={PHONE_HREF}>{PHONE}</a></li>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><a href={INSTAGRAM} target="_blank" rel="noopener">Instagram</a></li>
            </ul>
            <address style={{ marginTop: 16 }}>{ADDRESS}</address>
          </div>
        </div>
        <nav className="ft-areas" aria-label="Punjab and North India">
          <h3>Punjab and North India</h3>
          <ul>
            {CITIES.map((c) => <li key={c.slug}><Link href={`/insights/${c.slug}/`}>Website development in {c.place}</Link></li>)}
          </ul>
        </nav>
        <div className="ft-low">
          <p>© {new Date().getFullYear()} {COMPANY}. Ludhiana, Punjab, India.</p>
          <ul role="list">
            <li><Link href="/privacy-policy/">Privacy policy</Link></li>
            <li><Link href="/terms/">Terms</Link></li>
            <li><Link href="/contact/">Contact</Link></li>
            <li><MotionToggle /></li>
          </ul>
        </div>
        <Credits />
      </div>
    </footer>
  );
}
