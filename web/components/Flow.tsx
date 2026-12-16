/** How information moves through a system we build: where it comes in, what the system does, who gets it. */
export type FlowData = { from: string[]; hub: string; does: string[]; to: [string, string][] };

function Lines({ out }: { out?: boolean }) {
  const ys = [50, 150, 250];
  const d = (y: number) => (out ? `M0 150 C50 150 50 ${y} 100 ${y}` : `M0 ${y} C50 ${y} 50 150 100 150`);
  return (
    <svg className="flow-lines" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">
      {ys.map((y) => <path key={y} d={d(y)} />)}
      {ys.map((y, i) => <path key={'p' + y} className="pk" style={{ ['--i' as string]: i + (out ? 1.5 : 0) }} d={d(y)} pathLength={100} />)}
    </svg>
  );
}

export default function Flow({ d }: { d: FlowData }) {
  return (
    <div className="flow">
      <ul className="flow-col" role="list">{d.from.map((x) => <li key={x}><b>{x}</b></li>)}</ul>
      <Lines />
      <div className="flow-hub"><b>{d.hub}</b><ul role="list">{d.does.map((x) => <li key={x}>{x}</li>)}</ul></div>
      <Lines out />
      <ul className="flow-col" role="list">{d.to.map(([a, b]) => <li key={a}><b>{a}</b><span>{b}</span></li>)}</ul>
    </div>
  );
}
