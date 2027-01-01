// The pages of the lessons that one touches.
import { useRef, type PointerEvent } from 'react';
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useAnswers, useDraft } from '../../store';
import { Ridges, Shelf } from '../art/graphs';
import { ENCRE, Ln, LUEUR, OR, PEAU, Picture, ROUGE, type Drawing } from '../art/kit';
import { SCENES } from '../art';
import { TRAPS } from '../art/traps';
import { ABOUT, CHAPTERS } from '../chapters';
import type { AnatomyData, BoundsData, OrdersData, ProfileData, RouteData, Said } from '../types';
import { cx, Fr, Head, Page, Say, useKey } from '../ui';

/** A picture inside a lesson. */
export function Art({ arg }: Given) { const s = SCENES[arg]; return <div className="eq-art"><Picture box={s.box} draw={s.draw} wavy={s.wavy} /></div>; }
/** French to hear, line after line. */
export const SaidList = ({ data }: Given) => <dl className="eq-said">{(data as { rows: Said[] }).rows.map(s => <div key={s.fr}><Fr s={s} /></div>)}</dl>;

/** The shape of a paper: six stretches, from the easy end to the hard one. */
export function Profile({ data, arg }: Given) {
  const d = data as ProfileData, [at, setAt] = useDraft(`${arg}/${d.side}`, '0'), now = d.stretches[Number(at)], id = useKey('eqr');
  return (
    <Page side={d.side} className="eq-profile">
      <Head fr={d.title} en={d.lead} />
      <div className="eq-relief eq-wide">
        <Picture box="0 0 300 176" at="none" draw={d.side === 'ear' ? Ridges(now.from, now.to, id) : Shelf(now.from, now.to)} wavy={false} />
        <div role="group" aria-label="The six stretches" style={{ gridTemplateColumns: d.stretches.map(s => `${s.to - s.from + 1}fr`).join(' ') }}>{d.stretches.map((s, i) => <button key={s.from} type="button" aria-pressed={String(i) === at} onClick={() => setAt(String(i))} aria-label={`Questions ${s.from} to ${s.to}`}><b>{s.level}</b><small>{s.from}–{s.to}</small></button>)}</div>
      </div>
      <section aria-live="polite">
        <p className="eq-relief-no">Questions {now.from} to {now.to}{now.min && <span>about {now.min} minutes</span>}</p>
        <h4 lang="fr">{typo(now.fr)}</h4>
        <p><Rich text={now.what} /></p>
        <p className="eq-advice"><Rich text={now.how} /></p>
      </section>
      <p className="eq-small">{d.note}</p>
    </Page>
  );
}

/* ── The ruler of the scores ──────────────────────────────────────────────── */

/** The middle of the ruler is wider than its ends: that is where the levels are. */
const KNOTS: [number, number][] = [[100, 0], [320, 14], [560, 90], [699, 100]];
export const along = (v: number) => { const i = Math.max(0, KNOTS.findIndex(([k]) => v <= k) - 1), [a, x] = KNOTS[i], [b, y] = KNOTS[i + 1]; return x + ((v - a) / (b - a)) * (y - x); };
const back = (p: number) => { const i = Math.max(0, KNOTS.findIndex(([, x]) => p <= x) - 1), [a, x] = KNOTS[i], [b, y] = KNOTS[i + 1]; return Math.round(a + ((p - x) / (y - x)) * (b - a)); };
export const level = (list: [number, number][], v: number) => [...list].reverse().find(([from]) => v >= from)?.[1];
export function Bounds({ data, arg }: Given) {
  const d = data as BoundsData, [text, set] = useDraft(`${arg}/score`, '455'), v = Number(text), rule = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent) => { if (e.type === 'pointermove' && !e.buttons) return; const r = rule.current!.getBoundingClientRect(); set(String(back(Math.min(100, Math.max(0.01, ((e.clientX - r.left) / r.width) * 100))))); };
  const row = (list: [number, number][], side: 'ear' | 'eye') => {
    const now = level(list, v);
    return <div className={`eq-scale is-${side}`}>{list.map(([from, n], i) => <span key={n} className={n === now ? 'is-on' : ''} style={{ left: `${along(from)}%`, width: `${along(list[i + 1]?.[0] ?? 699) - along(from)}%` }}><b>{n === 10 ? '10+' : n}</b></span>)}</div>;
  };
  const result = (list: [number, number][], name: string, side: string) => { const n = level(list, v), i = list.findIndex(x => x[1] === n); return <p className={`is-${side}`}><small>{name}</small><b>{n ? `NCLC ${n === 10 ? '10+' : n}` : 'under 4'}</b><span>{n ? `${list[i][0]} to ${(list[i + 1]?.[0] ?? 700) - 1}` : `up to ${list[0][0] - 1}`}</span></p>; };
  return (
    <Page className="eq-bounds">
      <Head fr={d.title} en={d.lead} />
      <div className="eq-ruler">
        <output style={{ left: `${along(v)}%` }}>{v}</output>
        <div ref={rule} className="eq-ruler-in" onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); move(e); }} onPointerMove={move}>
          {row(d.ear, 'ear')}
          <div className="eq-ticks" aria-hidden="true">{Array.from({ length: 60 }, (_, i) => 100 + i * 10).map(k => <i key={k} className={k % 100 === 0 ? 'is-long' : k % 50 === 0 ? 'is-half' : ''} style={{ left: `${along(k)}%` }} />)}{[100, 400, 500, 699].map(k => <small key={k} style={{ left: `${along(k)}%` }}>{k}</small>)}</div>
          {row(d.eye, 'eye')}
          <i className="eq-cursor" style={{ left: `${along(v)}%` }} aria-hidden="true" />
        </div>
        <input type="range" min={100} max={699} value={v} onChange={e => set(e.target.value)} aria-label="Score" className="eq-hidden-range" />
      </div>
      <div className="eq-results">{result(d.ear, 'Listening', 'ear')}{result(d.eye, 'Reading', 'eye')}</div>
      <table className="eq-limits"><thead><tr><th scope="col">NCLC</th>{d.ear.map(([, n]) => <th key={n} scope="col">{n === 10 ? '10+' : n}</th>)}</tr></thead><tbody>{([['Listening', d.ear], ['Reading', d.eye]] as const).map(([name, list]) => <tr key={name}><th scope="row">{name}</th>{list.map(([from, n]) => <td key={n}>{from}</td>)}</tr>)}</tbody></table>
      <p className="eq-small">The first score of each level.</p>
      <ul className="eq-facts">{d.notes.map(x => <li key={x}><Rich text={x} /></li>)}</ul>
    </Page>
  );
}

/* ── The answer sheet with the five rules ─────────────────────────────────── */

const Pencil: Drawing = t => (
  <g>
    <path d="M8 24L250 20L290 30L250 40L8 36Z" fill={ENCRE} opacity=".16" transform="translate(6 9)" />
    <path d="M22 12H244V32H22Z" fill={ROUGE} stroke={ENCRE} strokeWidth="1.200" /><path d="M22 25H244V32H22Z" fill={t('e4')} /><path d="M22 18.500H244M22 25H244" stroke={ENCRE} strokeWidth=".7" /><path d="M24 15.500H242" stroke="#f0a08f" strokeWidth="1.800" />
    <path d="M22 12H12V32H22Z" fill={OR} stroke={ENCRE} strokeWidth="1.200" /><path d="M15 12V32M18.500 12V32" stroke={ENCRE} strokeWidth=".7" /><path d="M12 13H7Q2 13 2 22T7 31H12Z" fill="#d98a7c" stroke={ENCRE} strokeWidth="1.200" />
    <path d="M244 12L286 22L244 32Q250 28.500 244 25.300Q250 22 244 18.700Q250 15.500 244 12Z" fill={PEAU[0]} stroke={ENCRE} strokeWidth="1.200" strokeLinejoin="round" /><path d="M274 19.200L286 22L274 24.800Z" fill={ENCRE} /><path d="M56 20.500H112" stroke={LUEUR} strokeWidth="1.600" />
  </g>
);
export function Rules({ data }: Given) {
  const d = data as { title: string; lead: string; rules: [string, string][] };
  return (
    <Page className="eq-rules">
      <Head fr={d.title} en={d.lead} />
      <ol>{d.rules.map(([t, more], i) => <li key={t}><p className="eq-demo" aria-hidden="true">{['A', 'B', 'C', 'D'].map((l, k) => <i key={l} className={k === [1, 3, 0, 2, 1][i] ? 'is-in' : ''}>{l}</i>)}</p><h4>{t}</h4><p><Rich text={more} /></p></li>)}</ol>
      <Picture box="0 6 296 42" at="xMidYMid meet" draw={Pencil} className="eq-pencil" />
    </Page>
  );
}

export function Orders({ data }: Given) {
  const d = data as OrdersData, s = SCENES.pavillon;
  return (
    <Page className="eq-orders">
      <Head fr={d.title} en={d.lead} />
      <div className="eq-horn eq-wide"><Picture box={s.box} draw={s.draw} wavy at="xMinYMid slice" /></div>
      <dl className="eq-first eq-wide">{d.first.map(x => <div key={x.fr}><Fr s={x} /></div>)}</dl>
      <ul className="eq-asks">{d.rows.map(({ s: x, look }) => <li key={x.fr}><p><Fr s={x} /></p><p><i>Look for</i> <Rich text={look} /></p></li>)}</ul>
    </Page>
  );
}

/* ── One question, taken apart ────────────────────────────────────────────── */

const MOVES: Drawing[] = [
  t => <><path d="M4 30Q30 4 56 30Q30 56 4 30Z" fill="#fffef8" stroke={ENCRE} strokeWidth="2" /><circle cx="30" cy="30" r="12" fill="#86aecf" stroke={ENCRE} strokeWidth="1.600" /><circle cx="30" cy="30" r="12" fill={t('e2')} /><circle cx="30" cy="30" r="5.500" fill={ENCRE} /><circle cx="33" cy="27" r="1.800" fill="#fff" /><Ln d="M4 28Q30 0 56 28M12 14L8 8M22 9L20 2M38 9L40 2M48 14L52 8" k={ENCRE} w={2} /></>,
  t => <><path d="M18 34C10 24 12 6 30 5C48 5 53 22 44 33C39 39 38 42 36 48C33 57 21 57 20 47" fill={PEAU[0]} stroke={ENCRE} strokeWidth="2" /><path d="M18 34C10 24 12 6 30 5C22 14 20 26 24 36C22 42 22 48 24 53C21 52 20 50 20 47Z" fill={t('t3')} /><Ln d="M22 24C21 14 28 11 34 13C42 16 40 26 34 30C30 33 32 38 28 41" k={ENCRE} w={2} /><Ln d="M52 14Q58 22 53 32" k={ROUGE} w={2.200} /></>,
  () => <><Ln d="M6 16H54M6 30H54M6 44H54" k={ENCRE} w={6} /><Ln d="M2 20Q20 12 32 17T58 12M2 48Q20 40 32 45T58 40" k={ROUGE} w={3} /></>,
  () => <>{[12, 30, 48].map((x, i) => <g key={x}><circle cx={x} cy="30" r="8" fill={i === 1 ? ENCRE : '#fffef8'} stroke={ENCRE} strokeWidth="1.800" /></g>)}<path d="M33 27L48 4L55 9L38 31L32 33Z" fill={ROUGE} stroke={ENCRE} strokeWidth="1.600" strokeLinejoin="round" /></>,
];
export function Anatomy({ data }: Given) {
  const d = data as AnatomyData;
  return (
    <Page className="eq-anatomy">
      <Head fr={d.title} en={d.lead} />
      <div className="eq-cut-out">
        <blockquote lang="fr"><Rich text={d.line.fr} /><Say s={d.line} /></blockquote>
        <p className="eq-en">{typo(d.line.en)}</p>
        {d.q && <p className="eq-q"><Fr s={d.q} /></p>}
        <ol>{d.opts.map((o, i) => <li key={o.t} className={o.trap ? 'is-struck' : 'is-kept'}><i>{'ABCD'[i]}</i><p><span lang="fr">{typo(o.t)}</span><em>{o.trap && <b lang="fr">{typo(TRAPS[o.trap].fr)}:</b>} <Rich text={o.note} /></em></p></li>)}</ol>
      </div>
      {d.moves && <ol className="eq-moves">{d.moves.map(([t, more], i) => <li key={t}><Picture box="0 0 60 60" at="xMidYMid meet" draw={MOVES[i]} /><b>{t}</b><span>{more}</span></li>)}</ol>}
      {d.foot && <p className="eq-advice"><Rich text={d.foot} /></p>}
    </Page>
  );
}

/* ── Where to begin: the map of the line ──────────────────────────────────── */

export function Route({ data }: Given) {
  const { tests } = data as RouteData, { go, pageOf } = useNav(), a = [useAnswers(tests[0].id), useAnswers(tests[1].id)];
  const seen = tests.map((t, i) => t.to.every((_, k) => a[i][k] !== undefined));
  // Beside each chapter: the questions that were missed, of those that stand for it.
  const missed = new Set(tests.flatMap((t, i) => t.to.flatMap((list, k) => (a[i][k] === 'help' ? list : []))));
  const right = tests.map((t, i) => t.to.filter((_, k) => a[i][k] === 'right').length);
  const line = (side: 'ear' | 'eye', i: number) => {
    const list = CHAPTERS.filter(c => ABOUT[c.id].side === side && !c.id.startsWith('blanc')), first = seen[i] ? (list.find(c => missed.has(c.id)) ?? list[list.length - 1]).id : undefined;
    return (
      <section className={`eq-line is-${side}`}>
        <h4>{side === 'ear' ? 'Listening' : 'Reading'}{seen[i] ? <small>{right[i]} of {tests[i].to.length}</small> : <button type="button" className="eq-link" onClick={() => go(CHAPTERS[0].id + (i ? '-q-oeil' : '-q-oreille'))}>Take the test</button>}</h4>
        <ol>{list.map(c => <li key={c.id} className={cx(c.id === first && 'is-first', missed.has(c.id) && 'is-missed')}><button type="button" onClick={() => go(c.id)}><i /><span><b lang="fr">{typo(c.name)}</b><small>{c.id === first ? 'Get on here' : missed.has(c.id) ? 'One question missed' : ABOUT[c.id].what}</small></span><em>{pageOf(c.id)}</em></button></li>)}</ol>
      </section>
    );
  };
  const both = seen[0] && seen[1];
  return (
    <Page className="eq-route">
      <Head fr="Où monter dans le train" en={both ? 'Ten questions do not make a score. They do show where to get on.' : 'First the ten questions of the two pages before this one. Then the map shows you where to get on.'} />
      <div className="eq-lines">{line('ear', 0)}{line('eye', 1)}</div>
      <svg className="eq-join" viewBox="0 0 246 60" preserveAspectRatio="none" aria-hidden="true"><path d="M133 0V22Q133 58 110 58H8" stroke="#191b22" /><path d="M8 0V60" stroke="#1d4e86" /></svg>
      <section className="eq-common"><p className="eq-common-name">For everybody, at the end</p><ol>{CHAPTERS.slice(10).map(c => <li key={c.id}><button type="button" onClick={() => go(c.id)}><i /><span><b lang="fr">{typo(c.name)}</b><small>{ABOUT[c.id].what}</small></span></button></li>)}</ol></section>
    </Page>
  );
}
