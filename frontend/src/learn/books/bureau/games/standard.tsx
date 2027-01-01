// 6. The switchboard: a cable goes from the caller to the right person.
import type { Given } from '../../inside/types';
import { C } from '../art/ink';
import { L, P } from '../art/kit';
import { Portrait, type Mood, type Who } from '../art/people';
import { cx, Fr, Game } from '../ui';
import { Note, useTurns, type Round } from './shared';

interface Data { rounds: Round[] }
const TO: [Who, string, string][] = [['odette', 'Accueil', '#ffe7a8'], ['karim', 'Atelier', '#e7b384'], ['solene', 'Compta', '#f7d3c7'], ['bruno', 'Stock', '#d8e6d8'], ['lin', 'Site', '#cfe3f0'], ['helene', 'Direction', '#c6dcd2']];
const X = (i: number) => 25 + i * 50;
/** The board: the lamps of the calls, the plugs, the cable. 300 × 96. */
function Board({ at, total, won, to, bad }: { at: number; total: number; won: boolean; to: number; bad: number }) {
  const x0 = 150, k = won ? to : bad, x1 = k >= 0 ? X(k) : 150;
  return (
    <svg viewBox="0 0 300 96" aria-hidden="true">
      <P d="M0 0H300V96H0Z" f={C.woodD} /><P d="M0 0H300V5H0ZM0 91H300V96H0Z" f="#74472f" /><P d="M10 12H290V84H10Z" f={C.ink} /><P d="M10 12H290V14H10Z" f={C.night} />
      {Array.from({ length: total }, (_, i) => { const x = 150 + (i - (total - 1) / 2) * 24, on = i < at || (i === at && won); return <g key={i} className={i === at && !won ? 'bu-call' : undefined}><circle cx={x} cy="28" r="6.500" fill={on ? C.cel : i === at ? C.lamp : '#31564d'} /><circle cx={x - 2} cy="26" r="1.800" fill="#fff" opacity=".5" /></g>; })}
      {TO.map(([who], i) => <g key={who}><circle cx={X(i)} cy="74" r="6" fill="#d3ddd2" /><circle cx={X(i)} cy="74" r="3" fill={C.ink} /></g>)}
      <circle cx={x0} cy="46" r="6" fill={C.lampL} /><circle cx={x0} cy="46" r="3" fill={C.ink} />
      {k >= 0 ? <g className={won ? 'bu-cable' : 'bu-cable is-out'}><path d={`M${x0} 46C${x0} 74 ${x1} 34 ${x1} 72`} fill="none" stroke={C.coral} strokeWidth="4" strokeLinecap="round" /><P d={`M${x1 - 3} 64H${x1 + 3}V76H${x1 - 3}Z`} f="#fff" /></g> : <><path d="M150 46C150 66 164 58 170 66" fill="none" stroke={C.coral} strokeWidth="4" strokeLinecap="round" /><g transform="translate(170 66) rotate(-40)"><P d="M-3 -2H3V10H-3Z" f="#fff" /></g></>}
      {won && <L d={`M${x1 - 11} 66L${x1 - 15} 62M${x1 + 11} 66L${x1 + 15} 62`} s={C.lamp} w={2} />}
    </svg>
  );
}
export function Standard({ data }: Given) {
  const { ex, g, r, take, mark, note } = useTurns<Data>(data, 'The cable falls out. A voice says “Allô ?”, and then another one.');
  const at = g.at, last = g.bad.length ? TO.findIndex(([w]) => w === g.bad[g.bad.length - 1]) : -1, to = TO.findIndex(([w]) => w === r.ok);
  return (
    <Game g={g} title={ex.title} how={ex.how} className="bu-standard" of="telephone" bravo="Tout le monde est en ligne" after={<div className="bu-scenery"><Board at={8} total={ex.total} won={false} to={-1} bad={-1} /></div>}>
      <p className="bu-ask is-call"><Fr s={r} /></p>
      <div className="bu-scenery"><Board at={at} total={ex.total} won={g.won} to={to} bad={last} /></div>
      <div className="bu-lines">{TO.map(([who, place, bg]) => { const on = g.won && r.ok === who, bad = g.bad.includes(who), mood: Mood = on ? 'talk' : bad ? 'stern' : 'calm'; return <button key={who} type="button" data-c={who} lang="fr" className={cx(mark(who))} disabled={g.won || bad} onClick={() => take(who)}><Portrait who={who} mood={mood} bg={bg} /><span>{place}</span></button>; })}</div>
      <Note note={note} idle="Who can help? One cable, six people." />
    </Game>
  );
}
