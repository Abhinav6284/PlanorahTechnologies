import Link from 'next/link';
import type { ReactNode } from 'react';
import Crumbs from './Crumbs';
import { Scene, SCENES, type SceneName } from './Pic';
import { Arrow } from './Icons';
import { serviceBySlug } from '@/lib/content/services';
import { WA_DISCUSS, inr } from '@/lib/site';

type Crumb = { label: string; href: string };

/* Pictures for page heads: our own products on real devices, always captioned as ours. Never client work. */
export type Plate = 'software' | 'website' | 'phones';
const SCENE: Record<Plate, SceneName> = { software: 'factory', website: 'office', phones: 'bakery' };

export function Show({ plate, priority }: { plate: Plate; priority?: boolean }) {
  const name = SCENE[plate];
  return (
    <figure className="plate">
      <Scene name={name} sizes="(max-width: 900px) 100vw, 46vw" priority={priority} />
      <figcaption>{SCENES[name].caption}</figcaption>
    </figure>
  );
}

/** Page head used by every inner page: breadcrumb, h1, lead, actions and an optional picture. */
export function PageHead({ crumbs, current, path, title, lead, plate, children, side }:
  { crumbs: Crumb[]; current: string; path: string; title: string; lead?: string; plate?: Plate; children?: ReactNode; side?: ReactNode }) {
  const pic = side ?? (plate ? <Show plate={plate} priority /> : null);
  return (
    <section className={'phead tone-white' + (pic ? ' phead--pic' : '')}>
      <div className="wrap">
        <Crumbs items={crumbs} current={current} path={path} />
        <div className="phead-grid">
          <div className="phead-main">
            <h1>{title}</h1>
            {lead && <p className="lead">{lead}</p>}
            {children && <div className="acts">{children}</div>}
          </div>
          {pic && <div className="phead-side">{pic}</div>}
        </div>
      </div>
    </section>
  );
}

/** Services as rows: name, one sentence, starting price where the business has set one. */
export function ServiceRows({ slugs }: { slugs: string[] }) {
  return (
    <ul className="svcs" role="list">
      {slugs.map((slug) => {
        const s = serviceBySlug(slug)!;
        return (
          <li key={slug}>
            <Link className="svc-row" href={`/services/${slug}/`} data-event="service_cta_click" data-label={slug}>
              <b>{s.name}</b><small>{s.priceFrom ? `from ${inr(s.priceFrom)}` : 'Quoted per project'}</small>
              <span>{s.meta.description.split('. ')[0].replace(/\.$/, '')}.</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Closing call to action used at the foot of inner pages. */
export function CtaBand({ title, text, href = '/contact/', label = 'Get a quote', zone = 'cta_band' }:
  { title: string; text: string; href?: string; label?: string; zone?: string }) {
  return (
    <section className="section tone-white cta-sec" data-zone={zone}>
      <div className="wrap"><div className="cta-band">
        <h2 data-rv>{title}</h2>
        <div className="r" data-rv style={{ ['--d' as string]: 1 }}>
          <p className="lead">{text}</p>
          <div className="acts">
            <Link className="btn" href={href} data-event="service_cta_click" data-label={zone}>{label} <Arrow /></Link>
            <a className="arrow-link" href={WA_DISCUSS} target="_blank" rel="noopener">WhatsApp us</a>
          </div>
        </div>
      </div></div>
    </section>
  );
}
