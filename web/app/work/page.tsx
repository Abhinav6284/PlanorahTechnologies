import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { PageHead, CtaBand } from '@/components/Blocks';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { WORK, UNVERIFIED_NOTE } from '@/lib/content/work';

const info: PageInfo = {
  path: '/work/',
  title: 'Work: Websites, CRMs, Apps & Business Software | Planorah Technologies',
  description: 'Projects across retail, healthcare, streaming, logistics, education and hospitality, described by the business problem, what we built and what changed.',
};
export const metadata: Metadata = pageMeta(info);

export default function Work() {
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <PageHead crumbs={[{ label: 'Home', href: '/' }]} current="Work" path={info.path} plate="software"
        title="What changed, project by project."
        lead="The problem each business had, what we built, and how the work ran afterwards. Client names are withheld." />
      <section className="section tone-grey" aria-labelledby="list-h">
        <div className="wrap">
          <h2 id="list-h" className="vh">Projects</h2>
          {WORK.length === 0 ? <p className="lead">Project write-ups are being prepared with our clients’ approval.</p> : (
            <ul className="work-list" role="list">
              {WORK.map((c) => (
                <li key={c.slug}>
                  <Link className="work-row" href={`/work/${c.slug}/`} data-scroll="enter">
                    <p className="meta">{c.sector}<br />{c.weeks} weeks</p>
                    <h3>{c.title}</h3>
                    <div className="ba"><p><b>Before</b>{c.before}</p><p><b>After</b>{c.after}</p></div>
                    <div className="figs">{c.figures.map((f) => <p key={f.label}><b>{f.value}</b><span>{f.label}</span></p>)}</div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {WORK.some((c) => !c.verified) && <p className="work-note">{UNVERIFIED_NOTE}</p>}
        </div>
      </section>
      <CtaBand title="Your project could be next." text="Tell us what the business needs to change. We will reply with questions or a written scope." />
    </>
  );
}
