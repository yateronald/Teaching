// « Rallume la ville »: one dark front, a window for each hour of the day. A word is said; its window lights up.
import type { Given } from '../../inside/types';
import { useRounds } from '../../inside/rounds';
import { Thing } from '../art/things-of';
import type { Said } from '../types';
import { cx, GameFrame, Hear, Plate, speak } from '../ui';
import type { Play } from '.';
import { order } from './trie';

/** `more`: windows that nobody asks for. */
export interface RallumeData { asks: (Said & { k: 'm' | 'f'; pic: [string, string] })[]; more: [string, string, string][] }
export function Rallume({ data }: Given) {
  const ex = data as Play, { asks, more } = ex.data as RallumeData, g = useRounds(ex.id, ex.total, i => speak(asks[i])), a = asks[Math.min(g.at, g.total - 1)];
  const all = order([...asks.map(x => ({ pic: x.pic, en: x.en })), ...more.map(([s, id, en]) => ({ pic: [s, id] as [string, string], en }))], ex.id), key = (p: [string, string]) => p.join('/');
  const lit = new Set(asks.slice(0, g.won || g.over ? g.at + 1 : g.at).map(x => key(x.pic)));
  const front = <div className="mv-dark"><ul>{all.map(w => { const k = key(w.pic), on = lit.has(k); return <li key={k}><button type="button" data-w={k} disabled={g.won || g.over || on || g.bad.includes(k)} aria-label={on ? `${w.en}, lit` : w.en} className={cx(!on && 'is-night', on && 'is-lit', g.bad.includes(k) && 'is-off')} onClick={() => { if (k === key(a.pic)) g.win(); else g.miss(k); }}><Thing scene={w.pic[0]} id={w.pic[1]} on={on} pad={4} /></button></li>; })}</ul></div>;
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="mv-rallume" bravo="Il fait clair !" after={front}>
      <Hear s={a} id={ex.id} open={g.won} />
      {front}
      <p className="mv-why" role="status">{g.won ? <><Plate w={a} /> {a.en}</> : g.bad.length ? `Not that window: there, one sees ${all.find(w => key(w.pic) === g.bad[g.bad.length - 1])!.en}.` : `${g.at + 1} of ${g.total}`}</p>
    </GameFrame>
  );
}
