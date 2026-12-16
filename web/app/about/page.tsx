import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { Lit, PageHead, CtaBand, ProcessSteps, at, of } from '@/components/Blocks';
import { Photo } from '@/components/Pic';
import { Arrow } from '@/components/Icons';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { WHY } from '@/lib/content/home';
import { LANGUAGES, IN_PERSON, ADDRESS, listOf } from '@/lib/site';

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
          <div className="r prose">
            <Lit text="Most businesses have already paid for it once. One company built the website, another the app, a third set up billing, and nobody owns the Google listing." />
            <p>Each piece works on its own terms; none of them talk to each other. The same order is typed twice, the price online is behind the price at the counter, and when something breaks every vendor is sure the problem is on someone else’s side.</p>
            <p>Planorah exists because that gap is where the real cost sits. Design, web, mobile and systems work sit in one team, so every screen reads from the same source, and there is one number to call.</p>
          </div>
        </div>
      </section>

      <section className="section tone-white" aria-labelledby="small-h">
        <div className="wrap split">
          <div className="l">
            <h2 id="small-h" data-rv>Small on purpose.</h2>
            <ul className="points" role="list" data-scroll="enter" style={{ ...of(4), marginTop: 32 }}>
              <li style={at(0)}>The people who scope your project are the people who build it and train your team at handover.</li>
              <li style={at(1)}>A written scope and a fixed price before work starts; changes are re-quoted in writing first.</li>
              <li style={at(2)}>No hourly meter for agreed work, and no lock-in: code, hosting and accounts are yours.</li>
              <li style={at(3)}>We work in {listOf(LANGUAGES)}, and meet in person around {listOf(IN_PERSON)} when a project needs it.</li>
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
          <div className="shead"><h2 id="proc-h" data-rv>How a project runs</h2><p className="lead muted" data-rv>Six stages. Each ends in something you can see, use or approve.</p></div>
          <ProcessSteps />
        </div>
      </section>

      <section className="section tone-white" aria-labelledby="princ-h">
        <div className="wrap">
          <div className="shead"><h2 id="princ-h" data-rv>What you can hold us to</h2></div>
          <ul className="why" role="list">{WHY.map((w, i) => <li key={w.title} data-rv style={{ ['--d' as string]: i % 3 }}><h3>{w.title}</h3><p>{w.text}</p></li>)}</ul>
        </div>
      </section>

      <section className="section tone-grey" aria-labelledby="map-h">
        <div className="wrap split">
          <div className="l">
            <h2 id="map-h" data-rv>From Ludhiana, for businesses across India.</h2>
            <p className="lead" style={{ marginTop: 24 }} data-rv>Ludhiana has made things for more than a century, from hosiery and bicycles to machine tools. We build the software that helps businesses like these sell, operate and grow.</p>
          </div>
          <figure className="r photo mask pan" data-scroll="through">
            <div><Photo src="/assets/img/ludhiana-district-map-1891" w={1920} h={1936} alt="A map of Ludhiana district from 1891" sizes="(max-width: 900px) 100vw, 45vw" /></div>
            <figcaption>Ludhiana district, 1891.</figcaption>
          </figure>
        </div>
      </section>

      <CtaBand title="Work with the people who build it." text="Tell us about the business and what needs to change. You will hear back from the team that would do the work." />
    </>
  );
}
