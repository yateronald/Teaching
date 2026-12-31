// Chapter 7: a price is said, in words; the reader lays the notes and the coins.
import { useState } from 'react';
import { useRounds } from '../../inside/rounds';
import type { Exercise, Given } from '../../inside/types';
import { Thing } from '../art/things';
import type { Said } from '../types';
import { cx, Rounded } from '../ui';
import { Ask } from './ask';

type Play<T> = Omit<Extract<Exercise, { kind: 'play' }>, 'data'> & { data: T };
interface Data { money: number[]; rounds: (Said & { pic: string; sum: number; word: string })[] }
const INK: Record<number, string> = { 200: '#24789c', 100: '#a8683a', 50: '#4c8c4a', 20: '#7b5a94', 10: '#c9a24a', 5: '#c9a24a', 2: '#93a2ac', 1: '#93a2ac' };

/** A note or a coin: no real one looks like this. */
const Cash = ({ v }: { v: number }) => v >= 20
  ? <svg viewBox="0 0 60 32" aria-hidden="true"><path d="M0 0H60V32H0Z" fill={INK[v]} /><path d="M3 3H57V29H3Z" fill="none" stroke="#fff" strokeWidth="1.2" opacity=".6" /><circle cx="46" cy="16" r="8" fill="#fff" opacity=".28" /><text x="21" y="22" textAnchor="middle" fontSize="17" className="vy-poster" fill="#fff">{v}</text></svg>
  : <svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="15.500" fill={INK[v]} /><circle cx="16" cy="16" r="11.500" fill="#fff" opacity=".45" /><text x="16" y="21.500" textAnchor="middle" fontSize="15" className="vy-poster" fill="#12263a">{v}</text></svg>;

export function Souk({ data }: Given) {
  const ex = data as Play<Data>, { rounds, money } = ex.data;
  const g = useRounds(ex.id, ex.total);
  const [laid, setLaid] = useState<number[]>([]);
  const [at, setAt] = useState(0);
  if (at !== g.at) { setAt(g.at); setLaid([]); }
  const r = rounds[Math.min(g.at, ex.total - 1)], sum = laid.reduce((a, b) => a + b, 0), full = laid.length >= 12;
  const wrong = g.bad.includes(String(sum)) && !g.won;
  return (
    <Rounded g={g} title={ex.title} how={ex.how} className="vy-shop" bravo="Marché conclu !" after={<div className="vy-bought">{rounds.map(x => <Thing key={x.pic} id={x.pic} />)}</div>}>
      <Ask who="marchand" line={r} g={g} word={r.word} />
      <div className="vy-stall"><Thing id={r.pic} /><div className={cx('vy-tray', g.won && 'is-ok', wrong && 'is-bad')}>
        <div>{laid.map((v, i) => <button key={i} type="button" className={v >= 20 ? 'is-note' : 'is-coin'} aria-label={`Take back ${v}`} onClick={() => { if (!g.won) setLaid(laid.filter((_, k) => k !== i)); }}><Cash v={v} /></button>)}{!laid.length && <p>The tray is empty.</p>}</div>
        <b>{sum} DH{wrong ? (sum < r.sum ? ' : not enough' : ' : too much') : ''}</b>
      </div></div>
      <div className="vy-purse">{money.map(v => <button key={v} type="button" data-v={v} disabled={full || g.won} className={v >= 20 ? 'is-note' : 'is-coin'} aria-label={`${v} dirhams`} onClick={() => setLaid([...laid, v].sort((a, b) => b - a))}><Cash v={v} /></button>)}</div>
      <div className="vy-pay"><button type="button" className="vy-btn" disabled={!sum || g.won} onClick={() => { if (sum === r.sum) g.win({ fr: r.word }); else g.miss(sum); }}>Voilà !</button><button type="button" className="vy-link" disabled={!sum || g.won} onClick={() => setLaid([])}>Take it all back</button></div>
    </Rounded>
  );
}
