// The documents of a reading paper: a message, a notice, an article, a table, a set of short
// texts or of graphs. French only: an exam document is never translated.
import { Fragment, useId, type ReactNode } from 'react';
import { Rich } from '../../player/common';
import type { Chart, PaperDoc } from './types';

/** A line of text; a gap « ____ (1) » shows its number. */
export function Line({ text }: { text: string }) {
  const parts = text.split(/(_{3,}(?:[\s\u00a0]*\(\d+\))?)/g);
  if (parts.length === 1) return <Rich text={text} />;
  return <>{parts.map((p, i) => (/^_{3,}/.test(p) ? <b key={i} className="sx-blank">{/\d+/.exec(p)?.[0] ?? ''}</b> : p ? <Rich key={i} text={p} /> : null))}</>;
}

function Body({ text }: { text: string }) {
  return (
    <div className="sx-text">
      {text.split(/\n\s*\n/).map((para, i) => {
        const out: ReactNode[] = [];
        let list: string[] = [];
        const flush = () => {
          if (!list.length) return;
          const items = list;
          out.push(<ul key={`u${out.length}`}>{items.map((x, k) => <li key={k}><Line text={x} /></li>)}</ul>);
          list = [];
        };
        let plain: string[] = [];
        const flushPlain = () => {
          if (!plain.length) return;
          const rows = plain;
          out.push(<p key={`p${out.length}`}>{rows.map((x, k) => <Fragment key={k}>{k > 0 && <br />}<Line text={x} /></Fragment>)}</p>);
          plain = [];
        };
        for (const line of para.split('\n')) {
          if (/^\s*•/.test(line)) { flushPlain(); list.push(line.replace(/^\s*•\s*/, '')); } else { flush(); plain.push(line); }
        }
        flush();
        flushPlain();
        return <Fragment key={i}>{out}</Fragment>;
      })}
    </div>
  );
}

/** Round steps for the axis of a graph. */
function scale(values: number[], zero: boolean) {
  const max = Math.max(...values), min = zero ? Math.min(0, ...values) : Math.min(...values);
  const raw = (max - min || Math.abs(max) || 1) / 3;
  const unit = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map(k => k * unit).find(k => k >= raw)!;
  const lo = Math.floor(min / step) * step;
  const ticks: number[] = [];
  for (let v = lo; ; v += step) { ticks.push(Number(v.toFixed(6))); if (v >= max) break; }
  return ticks;
}

const number = (v: number) => String(v).replace('.', ',');

function ChartView({ chart, title }: { chart: Chart; title: string }) {
  const id = useId();
  const W = 340, H = 196, left = 38, right = 12, top = 14, bottom = 26;
  const ticks = scale(chart.values, chart.type === 'bars' || Math.min(...chart.values) <= Math.max(...chart.values) / 2);
  const lo = ticks[0], hi = ticks[ticks.length - 1];
  const y = (v: number) => top + (H - top - bottom) * (1 - (v - lo) / (hi - lo));
  const n = chart.values.length;
  const slot = (W - left - right) / n;
  const x = (i: number) => left + slot * (i + 0.5);
  const unit = chart.unit ? ` ${chart.unit}` : '';
  // « 20 % » on the axis; a longer unit stands above it.
  const short = chart.unit && chart.unit.length <= 2 ? chart.unit : '';
  // On a narrow graph with many dates, one label out of two.
  const every = n > 8 ? 2 : 1;
  return (
    <figure className="sx-chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={id}>
        <title id={id}>{`${title} : ${chart.labels.map((l, i) => `${l}, ${number(chart.values[i])}${unit}`).join(' ; ')}`}</title>
        {ticks.map(t => (
          <g key={t}>
            <line x1={left} x2={W - right} y1={y(t)} y2={y(t)} className={t === lo ? 'is-base' : ''} />
            <text x={left - 7} y={y(t) + 3.5} textAnchor="end">{number(t)}{short && t === ticks[ticks.length - 1] ? `\u00a0${short}` : ''}</text>
          </g>
        ))}
        {chart.unit && !short && <text x={0} y={9}>{chart.unit}</text>}
        {chart.type === 'bars'
          ? chart.values.map((v, i) => { const w = Math.min(26, slot * 0.6); return <rect key={i} x={x(i) - w / 2} width={w} y={y(v)} height={Math.max(0, y(lo) - y(v))} rx="3" />; })
          : (
            <>
              <polyline points={chart.values.map((v, i) => `${x(i)},${y(v)}`).join(' ')} />
              {chart.values.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r="3.4" />)}
            </>
          )}
        {chart.labels.map((l, i) => (i % every === 0 ? <text key={i} x={x(i)} y={H - 8} textAnchor="middle">{l}</text> : null))}
      </svg>
    </figure>
  );
}

export function DocView({ doc }: { doc: PaperDoc }) {
  if (doc.kind === 'set') {
    return (
      <div className="sx-set" lang="fr">
        {doc.docs.map(d => (
          <article key={d.title} className="sx-doc is-small">
            <h3>{d.title}</h3>
            {d.chart ? <ChartView chart={d.chart} title={d.title} /> : <Body text={d.text ?? ''} />}
          </article>
        ))}
      </div>
    );
  }
  if (doc.kind === 'table') {
    return (
      <article className="sx-doc is-table" lang="fr">
        {doc.title && <h3><Rich text={doc.title} /></h3>}
        <div className="sx-table">
          <table>
            <thead><tr>{doc.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
            <tbody>{doc.rows.map((r, i) => <tr key={i}>{r.map((c, k) => (k === 0 ? <th key={k} scope="row"><Rich text={c} /></th> : <td key={k}><Rich text={c} /></td>))}</tr>)}</tbody>
          </table>
        </div>
        {doc.note && <p className="sx-note"><Rich text={doc.note} /></p>}
        {doc.source && <footer>{doc.source}</footer>}
      </article>
    );
  }
  return (
    <article className={`sx-doc is-${doc.look}`} lang="fr">
      {doc.meta && doc.meta.length > 0 && <header>{doc.meta.map((m, i) => <p key={i}>{m}</p>)}</header>}
      {doc.title && <h3><Rich text={doc.title} /></h3>}
      <Body text={doc.text} />
      {doc.source && <footer>{doc.source}</footer>}
    </article>
  );
}
