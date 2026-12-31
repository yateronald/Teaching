// Chapter 10: four boxes for one day, and the tablets that go in them.
import { useState } from 'react';
import { useRounds } from '../../inside/rounds';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { dark } from '../art/ink';
import type { Who } from '../art/people';
import type { Said } from '../types';
import { cx, Rounded } from '../ui';
import { Ask } from './ask';

type Play<T> = Omit<Extract<Exercise, { kind: 'play' }>, 'data'> & { data: T };
interface Data { boxes: string[]; rounds: (Said & { who: Who; ink: string; ok: number[]; word: string })[] }
/** A small heap, from the bottom up. */
const PLACE = [[-10.500, -12], [10.500, -12], [0, -29], [-9, -46]];
const Pill = ({ ink, x = 0, y = 0, s = 1 }: { ink: string; x?: number; y?: number; s?: number }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy="1.600" r="9.500" fill={dark(ink === '#ffffff' ? '#c9d3da' : ink, 0.2)} /><circle r="9.500" fill={ink} /><path d="M-5.500 0H5.500" stroke={ink === '#ffffff' ? '#b9c6cf' : '#ffffffb0'} strokeWidth="1.800" /></g>;
/** The sky over each box: sunrise, noon, evening, night. */
const SKY = [
  <g key={0}><path d="M0 0H60V26H0Z" fill="#fbd3a0" /><circle cx="30" cy="25" r="10" fill="#f7bb3f" /></g>,
  <g key={1}><path d="M0 0H60V26H0Z" fill="#8fd0de" /><circle cx="30" cy="12" r="7.500" fill="#f7bb3f" /></g>,
  <g key={2}><path d="M0 0H60V26H0Z" fill="#ee9468" /><circle cx="30" cy="26" r="10" fill="#d63f2c" /></g>,
  <g key={3}><path d="M0 0H60V26H0Z" fill="#1c3a5c" /><circle cx="31" cy="13" r="7.500" fill="#fdf3d0" /><circle cx="27.500" cy="11" r="7.500" fill="#1c3a5c" /><path d="M12 8h.1M49 7h.1M44 19h.1M9 20h.1" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></g>,
];

export function Pilulier({ data }: Given) {
  const ex = data as Play<Data>, { boxes, rounds } = ex.data;
  const g = useRounds(ex.id, ex.total);
  const n = Math.min(g.at, ex.total - 1), r = rounds[n];
  const [pick, setPick] = useState<{ n: number; on: number[] }>({ n: 0, on: [] });
  const on = pick.n === n ? pick.on : [];
  const inside = (b: number) => rounds.map((x, i) => ({ ...x, i })).filter(x => (g.over || x.i < n ? x.ok.includes(b) : x.i === n && (g.won ? x.ok : on).includes(b)));
  const toggle = (b: number) => { if (!g.won) setPick({ n, on: on.includes(b) ? on.filter(x => x !== b) : [...on, b].sort() }); };
  const close = () => { if (on.join() === r.ok.join()) g.win({ fr: r.word }); else g.miss(on.join('') || 'none'); };
  const tray = (
    <div className="vy-boxes">{boxes.map((name, b) => (
      <button key={name} type="button" data-b={b} disabled={g.over} aria-pressed={on.includes(b)} className={cx(on.includes(b) && 'is-on', g.won && r.ok.includes(b) && 'is-ok')} onClick={() => toggle(b)}>
        <svg viewBox="0 0 60 26" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{SKY[b]}</svg>
        <b lang="fr">{typo(name)}</b>
        <svg viewBox="-24 -60 48 62" preserveAspectRatio="xMidYMax meet" aria-hidden="true">{inside(b).map((x, i) => <Pill key={x.i} ink={x.ink} x={PLACE[i][0]} y={PLACE[i][1]} />)}</svg>
      </button>
    ))}</div>
  );
  return (
    <Rounded g={g} title={ex.title} how={ex.how} className="vy-pills" bravo="À votre santé !" after={tray}>
      <Ask who={r.who} line={r} g={g} word={r.word} />
      <div className="vy-pill"><svg viewBox="-14 -12 28 26" aria-hidden="true"><Pill ink={r.ink} /></svg><span>{g.won ? 'The lid is closed.' : g.bad.length ? 'Not quite. Change the boxes, and close again.' : 'Touch the boxes where it goes. Touch again to take it out.'}</span></div>
      {tray}
      <button type="button" className="vy-shut" disabled={g.won} onClick={close}>Close the lid</button>
    </Rounded>
  );
}
