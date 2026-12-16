import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { PageHead, CtaBand } from '@/components/Blocks';
import { Photo } from '@/components/Pic';
import { Arrow } from '@/components/Icons';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { PROCESS, WHY } from '@/lib/content/home';
import { LANGUAGES, IN_PERSON, ADDRESS } from '@/lib/site';

const info: PageInfo = {
  path: '/about/',
  title: 'About Planorah Technologies: A Software Studio in Ludhiana, Punjab',
  description: 'Planorah Technologies is a small software studio in Ludhiana, Punjab. One team for websites, apps, CRM and automation, with written scopes, fixed prices and full handover.',
};
export const metadata: Metadata = pageMeta(info);

export default function About() {
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <PageHead crumbs={[{ label: 'Home', href: '/' }]} current="About" path={info.path} plate="software"
        title="One team. No gaps between vendors."
        lead="Planorah Technologies is a software studio in Ludhiana, Punjab, working with businesses across India. We build the website, the app and the systems behind them, so nothing falls between suppliers.">
        <Link className="btn" href="/contact/">Talk to us <Arrow /></Link>
        <Link className="arrow-link" href="/work/">See our work</Link>
      </PageHead>

      <section className="section tone-grey" aria-labelledby="why-exist-h">
        <div className="wrap split">
          <h2 id="why-exist-h" className="l" data-rv>Software that half works is the most expensive kind.</h2>
          <div className="r prose" data-rv style={{ ['--d' as string]: 1 }}>
            <p className="lead">Most businesses have already paid for software that half works. One company built the website, another the app, a third set up billing, and nobody owns the Google listing.</p>
            <p>Each piece works on its own terms; none of them talk to each other. The same order is typed twice, the price online is behind the price at the counter, and when something breaks every vendor is sure the problem is on someone else’s side.</p>
            <p>Planorah exists because that gap is where the real cost sits. Design, web, mobile and systems work sit in one team, so every screen reads from the same source, and there is one number to call.</p>
          </div>
        </div>
      </section>

      <section className="section tone-white" aria-labelledby="small-h">
        <div className="wrap split">
          <div className="l">
            <h2 id="small-h" data-rv>Small on purpose.</h2>
            <ul className="points" role="list" style={{ marginTop: 32 }} data-rv>
              <li>The people who scope your project are the people who build it and train your team at handover.</li>
              <li>A written scope and a fixed price before work starts; changes are re-quoted in writing first.</li>
              <li>No hourly meter for agreed work, and no lock-in: code, hosting and accounts are yours.</li>
              <li>We work in {LANGUAGES.join(', ')}, and meet in person around {IN_PERSON.join(', ')} when a project needs it.</li>
            </ul>
          </div>
          <figure className="r photo mask">
            <Photo src="/assets/img/ludhiana-skyline" w={1600} h={1096} alt="Rooftops of Ludhiana stretching to the horizon under a cloudy sky" />
            <figcaption style={{ color: 'var(--ink-2)' }}>Ludhiana, where the studio is. {ADDRESS}.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section tone-tint" id="process" aria-labelledby="proc-h">
        <div className="wrap">
          <div className="shead"><h2 id="proc-h" data-rv>How a project runs</h2><p className="lead muted" data-rv>Six stages, each ending in something you can see, use or approve.</p></div>
          <ol className="steps steps--3" role="list">
            {PROCESS.map((p) => <li key={p.name} data-rv><h3>{p.name}</h3><p className="muted">{p.text}</p><p style={{ marginTop: 12 }}><b>You receive:</b> {p.receive}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="section tone-white" aria-labelledby="princ-h">
        <div className="wrap">
          <div className="shead"><h2 id="princ-h" data-rv>What you can hold us to</h2></div>
          <ul className="why" role="list">{WHY.map((w) => <li key={w.title} data-rv><h3>{w.title}</h3><p>{w.text}</p></li>)}</ul>
        </div>
      </section>

      <section className="section tone-grey" aria-labelledby="map-h">
        <div className="wrap split">
          <div className="l">
            <h2 id="map-h" data-rv>From Ludhiana, for businesses across India.</h2>
            <p className="lead" style={{ marginTop: 24 }} data-rv>Ludhiana has made things for more than a century, from hosiery and bicycles to machine tools. We build the software that helps businesses like these sell, operate and grow.</p>
          </div>
          <figure className="r photo mask">
            <Photo src="/assets/img/ludhiana-district-map-1891" w={1920} h={1936} alt="A map of Ludhiana district from 1891" sizes="(max-width: 900px) 100vw, 45vw" />
            <figcaption>Ludhiana district, 1891.</figcaption>
          </figure>
        </div>
      </section>

      <CtaBand title="Work with the people who build it." text="Tell us about the business and what needs to change. You will hear back from the team that would do the work." />
    </>
  );
}
