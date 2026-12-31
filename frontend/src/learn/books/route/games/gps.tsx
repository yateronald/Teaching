// Chapter 7: the screen of the GPS. Every small word given back takes the car one stop further.
import type { Given } from '../../inside/types';
import { C, n } from '../art/ink';
import { cx, Game } from '../ui';
import { Lit, Panel, useTurns, wins, type Round } from './shared';

const P: [number, number][] = [[26, 92], [52, 70], [84, 82], [104, 52], [92, 28], [130, 22], [158, 46], [150, 82], [190, 92], [218, 62], [262, 34]];
const route = (to: number) => `M${P.slice(0, to + 1).map(q => q.join(' ')).join('L')}`;
const Map = () => <><path d="M0 0H300V116H0Z" fill="#e9eddc" /><path d="M0 0H70L52 40L0 56ZM116 64L144 60L136 116H88ZM180 0H226L236 40L196 52Z" fill="#cfe0a8" /><path d="M240 0Q226 30 250 52T246 116H300V0Z" fill="#a9d5ec" /><path d="M0 100Q40 108 70 100T128 40T176 14L182 0" fill="none" stroke="#a9d5ec" strokeWidth="6" /><path d="M0 30L300 98M40 0L78 116M170 0L206 116M0 78L150 0M120 116L240 20" stroke="#fff" strokeWidth="3.500" /><path d="M20 14h9v8h-9ZM34 18h7v7h-7ZM62 46h8v8h-8ZM186 66h9v9h-9ZM200 74h7v7h-7ZM128 90h9v8h-9ZM108 8h8v8h-8Z" fill="#c9cdbf" /></>;
const Screen = ({ k, won }: { k: number; won?: boolean }) => { const [x, y] = P[k], [a, b] = P[Math.min(k + 1, 10)], [c, d] = P[Math.max(0, Math.min(k, 9))], r = Math.atan2(b - d, a - c) * 180 / Math.PI + 90; return (
  <svg viewBox="-8 -8 316 132" aria-hidden="true"><path d="M-8 -8H308V124H-8Z" fill={C.tar0} /><path d="M-3 -3H303V119H-3Z" fill="#0b0d10" /><Map />
    <path d={route(10)} fill="none" stroke="#7d8da6" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" /><path d={route(10)} fill="none" stroke="#fff" strokeWidth="4.500" strokeLinejoin="round" strokeLinecap="round" />{k > 0 && <path d={route(k)} fill="none" stroke={C.blue} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />}
    {P.slice(1, 10).map(([p, q], i) => <circle key={p} cx={p} cy={q} r="4" fill={i < k ? C.yellow : '#fff'} stroke={C.ink} strokeWidth="1.600" />)}<path d="M262 34V14H280L275 20L280 26H264" fill={C.red} stroke={C.ink} strokeWidth="1.200" />
    <g className="cg-roll" style={{ transform: `translate(${n(x)}px, ${n(y)}px)` }}><circle r="12.500" fill="#fff" /><circle r="11" fill={won ? C.green : C.car} /><path d="M0 -7.500L5.500 6L0 3L-5.500 6Z" fill="#fff" transform={`rotate(${n(r)})`} /></g></svg>
); };
export function Gps({ data }: Given) {
  const { ex, g, r, take, mark, note } = useTurns<{ words: string[]; rounds: Round[] }>(data, 'Recalculating. What is it: a town, a country, a person, a way of travelling?'), { words } = ex.data;
  return (
    <Game g={g} title={ex.title} how={ex.how} className="cg-gps" bravo="Vous êtes arrivés !" after={<div className="cg-stage"><Screen k={10} won /></div>}>
      <div className="cg-stage"><Screen k={wins(g)} won={g.won} /></div>
      <Panel q={r.q} word={String(r.ok)} won={g.won} en={r.en} />
      <div className="cg-plates cg-gps-words" role="group" aria-label="Words">{words.map(w => <button key={w} type="button" lang="fr" data-c={w} className={cx(mark(w))} onClick={() => take(w)}>{w}</button>)}</div>
      <Lit note={note} idle="Ten stops. She never loses her temper." />
    </Game>
  );
}
