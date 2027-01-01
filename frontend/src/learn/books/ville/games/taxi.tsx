// The taxi: the passenger says the way, one touches the place where it leads, and the taxi drives.
import type { CSSProperties } from 'react';
import type { Given } from '../../inside/types';
import { useRounds } from '../../inside/rounds';
import { typo } from '../../inside/typo';
import { useScene } from '../art';
import type { Said } from '../types';
import { bareOf, cx, GameFrame, Hear, speak } from '../ui';
import type { Play } from '.';

/** The places on the map, in hundredths of the picture; where it starts, and which way it looks (0 = to the right, 90 = down). */
export interface TaxiData { spots: Record<string, [number, number]>; start: [string, number]; asks: (Said & { at: string; to: number; why: string })[] }
const TOP = 90, HIGH = 500;
export function Taxi({ data }: Given) {
  const ex = data as Play, d = ex.data as TaxiData, g = useRounds(ex.id, ex.total, i => speak(d.asks[i])), a = d.asks[Math.min(g.at, g.total - 1)], F = useScene('plan');
  const done = g.over ? g.total : g.at + (g.won ? 1 : 0), here = done ? d.asks[done - 1].at : d.start[0], turn = done ? d.asks[done - 1].to : d.start[1], [x, y] = d.spots[here];
  const Map = (
    <div className="mv-place-room mv-map">
      <svg viewBox={`0 ${TOP} 500 ${HIGH}`} className="mv-ax" aria-hidden="true">{F && <F />}
        <g className="mv-cab" style={{ transform: `translate(${x}px, ${y}px)` } as CSSProperties}><g transform="scale(1 .8)"><g className="mv-cab-in" style={{ transform: `rotate(${turn}deg)` } as CSSProperties}>
          <path d="M-20 -10Q-22 -10 -22 -8V8Q-22 10 -20 10H18Q23 9 23 0Q23 -9 18 -10Z" className="f" fill="#ffc83d" style={{ strokeWidth: 2 }} /><path d="M8 -8Q13 0 8 8L2 6V-6ZM-16 -7L-11 -5V5L-16 7Z" className="f" fill="#a9dcf0" /><path d="M-8 -4H0V4H-8Z" className="f" fill="#ffffff" />
        </g></g></g>
      </svg>
      {!g.over && !g.won && Object.entries(d.spots).filter(([k]) => k !== here).map(([k, [u, w]], i) => <button key={k} type="button" disabled={g.bad.includes(k)} className={cx('mv-place-spot', g.bad.length > 2 && k === a.at && 'is-help')} style={{ left: `${u / 5}%`, top: `${((w - TOP) / HIGH) * 100}%` }} onClick={() => { if (k === a.at) g.win(); else g.miss(k); }} aria-label={`Place ${i + 1}`}><span /></button>)}
    </div>
  );
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="mv-taxi" after={<><ul className="mv-colis-said">{d.asks.map(q => <li key={q.fr} lang="fr">{typo(bareOf(q))}<small>{typo(q.en)}</small></li>)}</ul></>}>
      <Hear s={a} id={ex.id} open={g.won} />
      {Map}
      <p className="mv-why" role="status">{g.won ? typo(a.en) : g.bad.length ? typo(a.why) : `${g.at + 1} of ${g.total}`}</p>
    </GameFrame>
  );
}
