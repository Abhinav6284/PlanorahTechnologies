/**
 * One small working illustration per discipline, played by scrolling. Each step has `.st` and an --at between 0 and 1;
 * the panel's --s (0 to 1) decides how far the story has got (section 41 of globals.css). With motion off --s is 1 and
 * every demo shows its finished state. All names and data are samples, and each caption says so.
 */
import type { CSSProperties, ReactNode } from 'react';

const at = (v: number, extra?: Record<string, string | number>) => ({ '--at': v, ...extra }) as CSSProperties;
const Check = () => <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;

const Web = (
  <div className="dm dm-web">
    <div className="dw-frame">
      <div className="dw-bar"><i /><i /><i /><span>yourbusiness.in</span></div>
      <div className="dw-site">
        <div className="dw-nav st" style={at(0.04)}><b>Your brand</b><span className="dw-links"><i /><i /><i /></span><span className="dw-burger" /></div>
        <div className="dw-hero">
          <div className="dw-copy">
            <p className="dw-h st" style={at(0.1)}>Fresh stock, delivered across Punjab</p>
            <p className="dw-l st" style={at(0.16)}><i /><i /></p>
            <span className="dw-btn st" style={at(0.22)}>Get a quote</span>
          </div>
          <div className="dw-img st" style={at(0.14)} />
        </div>
        <div className="dw-cards">{[0, 1, 2].map((i) => <div key={i} className="dw-card st" style={at(0.26 + i * 0.04)}><i /><b /><span /></div>)}</div>
      </div>
    </div>
    <p className="dm-cap">One site, laid out for every screen size. Sample design.</p>
  </div>
);

const CARDS = [
  { t: 'Clinic, Model Town', r: 'Booking website', c: 1, row: 2 },
  { t: 'Coaching institute', r: 'Admissions CRM', c: 1, row: 3 },
  { t: 'Knitwear exporter', r: 'Dealer ordering app', c: 2, row: 2 },
  { t: 'Hardware store', r: 'Billing and stock', c: 3, row: 2 },
];
const Software = (
  <div className="dm dm-sw">
    <div className="ds-top">
      <b>Enquiries</b>
      <span className="ds-bars" aria-hidden="true">{[0.45, 0.7, 0.55, 0.9, 0.75, 1].map((h, i) => <i key={i} style={{ '--h': h, '--at': 0.05 + i * 0.03 } as CSSProperties} />)}</span>
    </div>
    <div className="ds-board">
      {['New', 'Quoted', 'Won'].map((c, i) => <p key={c} style={{ gridColumn: i + 1 }}>{c}</p>)}
      {CARDS.map((k, i) => (
        <div key={k.t} className={`ds-card ds-card--${i}`} style={{ gridColumn: k.c, gridRow: k.row }}>
          <b>{k.t}</b><span>{k.r}</span>
          {i === 1 && <em className="st" style={at(0.72)}>Follow up today</em>}
        </div>
      ))}
    </div>
    <p className="dm-cap">An enquiry pipeline that keeps itself up to date. Sample data.</p>
  </div>
);

const Ai = (
  <div className="dm dm-ai">
    <div className="da-chat">
      <p className="da-q st" style={at(0.05)}>Can a dealer return unopened stock after 30 days?</p>
      <div className="da-search st" style={at(0.14)}>
        <span>Searching your documents</span>
        <span className="da-src st" style={at(0.2)}>Dealer policy.pdf</span>
        <span className="da-src st" style={at(0.25)}>Price list 2026.xlsx</span>
        <span className="da-src st" style={at(0.3)}>Returns register</span>
      </div>
      <div className="da-a">
        <p className="st" style={at(0.4)}>Yes, within 45 days if the stock is unopened.</p>
        <p className="st" style={at(0.48)}>A 5% restocking charge applies. Damaged goods go through the claims process instead.</p>
        <span className="da-cite st" style={at(0.56)}>Source: Dealer policy, section 4</span>
      </div>
    </div>
    <div className="da-voice st" style={at(0.66)}>
      <span className="da-dot" /><b>Voice agent</b><span>On a call, booking a site visit for Thursday</span>
      <span className="da-eq" aria-hidden="true">{[0, 1, 2, 3, 4, 5, 6].map((i) => <i key={i} style={{ '--i': i } as CSSProperties} />)}</span>
    </div>
    <p className="dm-cap">Answers drawn from your own documents, with the source. Sample conversation.</p>
  </div>
);

const NODES = [
  { t: 'New WhatsApp message', x: 18, y: 50, at: 0.04 },
  { t: 'AI reads the request', x: 58, y: 50, at: 0.18 },
  { t: 'Lead created in the CRM', x: 100, y: 24, at: 0.34 },
  { t: 'Price list sent on WhatsApp', x: 100, y: 76, at: 0.42 },
  { t: 'Sales team gets a task', x: 142, y: 50, at: 0.6 },
];
const EDGES = [
  { d: 'M32 50 H44', at: 0.1 },
  { d: 'M72 50 C79 50 79 24 86 24', at: 0.26 }, { d: 'M72 50 C79 50 79 76 86 76', at: 0.32 },
  { d: 'M114 24 C121 24 121 50 128 50', at: 0.5 }, { d: 'M114 76 C121 76 121 50 128 50', at: 0.52 },
];
const Automation = (
  <div className="dm dm-au">
    <div className="du-canvas">
      <svg viewBox="0 0 160 100" preserveAspectRatio="none" aria-hidden="true">
        {EDGES.map((e) => <path key={e.d} d={e.d} pathLength={1} style={at(e.at)} />)}
      </svg>
      {NODES.map((n) => (
        <div key={n.t} className="du-node st" style={at(n.at, { left: `${((n.x - 14) / 160) * 100}%`, top: `${n.y}%` })}>
          <Check /><span>{n.t}</span>
        </div>
      ))}
    </div>
    <p className="dm-cap">A WhatsApp enquiry handled from the first message to a sales follow-up. Sample flow.</p>
  </div>
);

const Cloud = (
  <div className="dm dm-cl">
    <div className="dc-term">
      <p className="st" style={at(0.04)}><span className="dc-p">$</span> git push origin main</p>
      <p className="dc-dim st" style={at(0.12)}>Pipeline started for commit 4f2a9c1</p>
      <ul className="dc-stages">
        {['Build', 'Test', 'Container image', 'Deploy'].map((x, i) => <li key={x} style={at(0.18 + i * 0.1)}><Check /><span>{x}</span><i /></li>)}
      </ul>
      <p className="dc-ok st" style={at(0.62)}>Live at app.yourbusiness.in</p>
    </div>
    <div className="dc-mon st" style={at(0.7)}>
      <div><b>Uptime monitor</b><span>All checks passing</span></div>
      <svg viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true"><path pathLength={1} d="M0 30 L20 28 L40 31 L60 22 L80 26 L100 18 L120 24 L140 14 L160 19 L180 10 L200 14" /></svg>
      <div><b>Nightly backup</b><span>Restored on a test server</span></div>
    </div>
    <p className="dm-cap">Every change built, tested and released the same way. Sample pipeline.</p>
  </div>
);

const ROWS: { f: string; kept: string; why: string; done: string; v?: [string, string] }[] = [
  { f: 'Name', kept: 'CRM', why: 'Orders', done: 'Consent recorded' },
  { f: 'Phone', kept: 'CRM, WhatsApp', why: 'Updates', done: 'Masked in exports', v: ['98765 43210', '98••• •••10'] },
  { f: 'Email', kept: 'Mailing tool', why: 'Newsletter', done: 'Consent recorded' },
  { f: 'Aadhaar number', kept: 'Paper files', why: 'None found', done: 'No longer collected' },
  { f: 'Address', kept: 'Billing', why: 'Delivery', done: 'Kept for 3 years' },
];
const Security = (
  <div className="dm dm-sec">
    <div className="dx-head"><b>Personal data map</b><span className="dx-bar" aria-hidden="true"><i /></span></div>
    <div className="dx-table" role="table" aria-label="Sample personal data map">
      <div className="dx-row dx-row--h" role="row"><span role="columnheader">Data</span><span role="columnheader">Kept in</span><span role="columnheader">Purpose</span><span role="columnheader">Action</span></div>
      {ROWS.map((r, i) => (
        <div key={r.f} className="dx-row" role="row">
          <span role="cell"><b>{r.f}</b>{r.v && <small className="dx-v"><em className="dx-raw">{r.v[0]}</em><em className="dx-mask">{r.v[1]}</em></small>}</span>
          <span role="cell">{r.kept}</span><span role="cell">{r.why}</span>
          <span role="cell" className="dx-done st" style={at(0.16 + i * 0.11)}><Check />{r.done}</span>
        </div>
      ))}
      <span className="dx-scan" aria-hidden="true" />
    </div>
    <p className="dm-cap">Finding personal data, then keeping only what is needed. Sample DPDP assessment.</p>
  </div>
);

const Growth = (
  <div className="dm dm-gr">
    <div className="dg-prof">
      <div className="dg-map" aria-hidden="true"><span className="dg-pin st" style={at(0.04)} /></div>
      <b>Your business, Ludhiana</b>
      <ul role="list">
        {['Photos added', 'Hours and holidays set', 'Services and products listed', 'Weekly posts scheduled', 'Questions answered'].map((x, i) => (
          <li key={x} className="st" style={at(0.12 + i * 0.08)}><Check />{x}</li>
        ))}
      </ul>
      <span className="dg-meter" aria-hidden="true"><i /></span>
    </div>
    <div className="dg-reel" aria-hidden="true">
      <span className="dg-chip st" style={at(0.5)}>Reel</span>
      <p>{['Fresh', 'batch', 'every', 'morning.'].map((w, i) => <span key={w} className="st" style={at(0.56 + i * 0.06)}>{w}</span>)}</p>
      <span className="dg-cta st" style={at(0.84)}>Order on WhatsApp</span>
    </div>
    <p className="dm-cap">A complete Google profile and content made for it. Sample business.</p>
  </div>
);

const CHIPS = [
  { t: 'Excel sheets', x: '-150%', y: '-190%' }, { t: 'Tally exports', x: '130%', y: '-170%' },
  { t: 'Paper registers', x: '-170%', y: '150%' }, { t: 'WhatsApp groups', x: '140%', y: '170%' },
  { t: 'Old desktop software', x: '0%', y: '-290%' },
];
const Consulting = (
  <div className="dm dm-co">
    <div className="dk-field">
      {CHIPS.map((c) => <span key={c.t} className="dk-chip" style={{ '--x': c.x, '--y': c.y } as CSSProperties}>{c.t}</span>)}
      <b className="dk-core st" style={at(0.48)}>One connected system</b>
    </div>
    <ol className="dk-road" role="list">
      {['Assess', 'Plan', 'Pilot', 'Roll out', 'Support'].map((x, i) => <li key={x} className="st" style={at(0.56 + i * 0.07)}>{x}</li>)}
    </ol>
    <p className="dm-cap">Scattered tools brought into one plan, step by step. Sample roadmap.</p>
  </div>
);

export const DEMOS: Record<string, ReactNode> = {
  web: Web, software: Software, ai: Ai, automation: Automation, cloud: Cloud, security: Security, growth: Growth, consulting: Consulting,
};
