import Link from 'next/link';
import { Fragment, type CSSProperties, type ReactNode } from 'react';
import Crumbs from './Crumbs';
import FlutedLight from './home/FlutedLight';
import LoopFilm from './home/LoopFilm';
import { Scene, SCENES, type SceneName } from './Pic';
import { Arrow } from './Icons';
import { PROCESS } from '@/lib/content/home';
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

/** A headline whose words rise out of a mask, one after another (section 42; only under html.motion). */
export function Words({ text }: { text: string }) {
  return text.split(' ').map((w, i) => (
    <Fragment key={i}>{i > 0 && ' '}<span className="w"><span style={{ '--l': i } as CSSProperties}>{w}</span></span></Fragment>
  ));
}

/** Inline custom properties for the scroll effects: --i is an item's place in its list, --n the length of the list. */
export const at = (i: number) => ({ '--i': i }) as CSSProperties;
export const of = (n: number) => ({ '--n': n }) as CSSProperties;

/** A paragraph that lights up word by word as it rises to the middle of the screen (section 43; plain text without html.motion). */
export function Lit({ text }: { text: string }) {
  const words = text.split(' ');
  return (
    <p className="lead lit" data-scroll="enter" style={of(words.length)}>
      {words.map((w, i) => <Fragment key={i}>{i > 0 && ' '}<span style={at(i)}>{w}</span></Fragment>)}
    </p>
  );
}

/** The one process, the same on the home page, About and every service page (lib/content/home.ts). */
export function ProcessSteps() {
  return (
    <ol className="line hx-line" role="list" data-scroll="enter" style={of(PROCESS.length)}>
      {PROCESS.map((p, i) => <li key={p.name} style={at(i)}><span aria-hidden="true">{i + 1}</span><h3>{p.name}</h3><p>{p.text}</p><p><b>You receive:</b> {p.receive}</p></li>)}
    </ol>
  );
}

/** Page head used by every inner page: the fluted light, breadcrumb, h1, lead, actions and an optional picture. */
export function PageHead({ crumbs, current, path, title, lead, plate, children, side, film }:
  { crumbs: Crumb[]; current: string; path: string; title: string; lead?: string; plate?: Plate; children?: ReactNode; side?: ReactNode; film?: { src: string; poster: string } }) {
  const pic = side ?? (plate ? <Show plate={plate} priority /> : null);
  return (
    <section className={'phead hx-top' + (pic ? ' phead--pic' : '')} data-scroll="leave">
      {film ? <LoopFilm {...film} /> : <FlutedLight fx={pic ? 0.6 : 0.78} fy={pic ? 0.66 : 0.5} />}
      <div className="wrap">
        <Crumbs items={crumbs} current={current} path={path} />
        <div className="phead-grid">
          <div className="phead-main">
            <h1><Words text={title} /></h1>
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
export function ServiceRows({ slugs, extra }: { slugs: string[]; extra?: { href: string; label: string; text: string } }) {
  return (
    <ul className="svcs" role="list">
      {extra && <li><a className="svc-row" href={extra.href}><b>{extra.label}</b><small>Quoted per project</small><span>{extra.text}.</span></a></li>}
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
      <div className="wrap"><div className="cta-band" data-scroll="enter">
        <FlutedLight fx={0.82} fy={0.42} />
        <h2 data-rv>{title}</h2>
        <div className="r" data-rv style={{ ['--d' as string]: 1 }}>
          <p className="lead">{text}</p>
          <div className="acts">
            <Link className="btn" href={href} data-quote={href === '/contact/' || undefined} data-event="service_cta_click" data-label={zone}>{label} <Arrow /></Link>
            <a className="arrow-link" href={WA_DISCUSS} target="_blank" rel="noopener">WhatsApp us</a>
          </div>
        </div>
      </div></div>
    </section>
  );
}
