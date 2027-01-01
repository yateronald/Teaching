// 4. Six doors, six people: tu or vous?
import { Rich } from '../../inside/Text';
import { typo } from '../../inside/typo';
import type { Given } from '../../inside/types';
import { HOUR } from '../art/hours';
import { C, mix } from '../art/ink';
import { L, P } from '../art/kit';
import { Figure } from '../art/figures';
import type { Who } from '../art/people';
import { cx, Game } from '../ui';
import { Answers, Note, useTurns, type Round } from './shared';

interface Data { rounds: (Round & { who: Who; two?: Who; tag: string; options: string[] })[] }
const H = HOUR.arrivee, W = 150, F = [C.deep, C.coralD, C.woodD, C.dusk, C.coral, C.night], WALL = ['#fdf1e8', '#e4f1ea', '#f3c25f', '#d6e8f4', '#e4f1ea', '#e9e2f3'];
/** A corridor, and the camera that goes from one door to the next. 300 × 128. */
function Corridor({ rounds, at, n, bad }: { rounds: Data['rounds']; at: number; n: number; bad: boolean }) {
  return (
    <svg viewBox="0 0 300 128" aria-hidden="true">
      <P d="M0 0H300V128H0Z" f={H.back} /><P d="M0 74H300V112H0Z" f={H.dado![0]} /><P d="M0 112H300V128H0Z" f={H.floor} />
      <g className="bu-slide" style={{ transform: `translateX(${75 - at * W}px)` }}>
        <L d={Array.from({ length: 34 }, (_, i) => `M${-80 + i * 32} 112L${-92 + i * 32} 128`).join('')} s={H.line} w={0.8} />
        {rounds.map((r, i) => { const x = i * W + 75, on = i < n, open = i === at || on; return (
          <g key={r.who} transform={`translate(${x} 0)`}>
            <P d="M-34 20H34V113H-34Z" f={C.ink2} /><P d="M-30 24H30V113H-30Z" f={open ? WALL[i] : F[i]} />
            {open ? <><P d="M-30 84H30V113H-30Z" f={mix(WALL[i], F[i], 0.4)} />{r.two && <Figure who={r.two} pose="stand" x={15} y={112} s={0.47} flip />}<Figure who={r.who} pose={r.who === 'vasseur' || r.who === 'helene' ? 'folded' : 'stand'} mood={i === at && bad ? 'stern' : on ? 'smile' : r.who === 'vasseur' ? 'stern' : 'calm'} x={r.two ? -11 : 0} y={113} s={0.49} /><g className="bu-door"><P d="M-30 24L-52 18V121L-30 113Z" f={F[i]} /><P d="M-34 34L-47 31V66L-34 65Z" f={mix(F[i], '#ffffff', 0.3)} /></g></> : <><P d="M-20 34H20V66H-20Z" f={mix(F[i], '#ffffff', 0.28)} /><circle cx="22" cy="74" r="2.600" fill={C.lampL} /></>}
            {on && <P d="M-7 14L-34 60H34L7 14Z" f={C.lampL} o={0.45} />}<P d="M-1 0H1V5H-1Z" /><path d="M-9 14C-9 7 -4 4 0 4S9 7 9 14Z" fill={on ? C.lamp : C.ink2} />
            <P d="M52 58H70V84H52Z" f={C.white} o={i % 2 ? 0 : 1} />{i % 2 === 0 && <P d="M55 61H67V81H55Z" f={[C.coralL, C.cel, C.lampL][i / 2]} />}
          </g>); })}
      </g>
    </svg>
  );
}
export function Portes({ data }: Given) {
  const { ex, g, r, take, mark, note } = useTurns<Data>(data, 'A silence, in the doorway. It is not the right distance.');
  const d = ex.data;
  return (
    <Game g={g} title={ex.title} how={ex.how} className="bu-portes" of="arrivee" bravo="Vous… tu… bravo !" after={<div className="bu-scenery"><Corridor rounds={d.rounds} at={2} n={6} bad={false} /></div>}>
      <div className={cx('bu-scenery', g.bad.length > 0 && !g.won && 'is-bad')}><Corridor rounds={d.rounds} at={g.at} n={g.at + (g.won ? 1 : 0)} bad={!g.won && g.bad.length > 0} /></div>
      <p className="bu-tag"><Rich text={r.tag} /></p>
      <Answers list={r.options.map(typo)} mark={mark} take={take} off={g.won} bad={g.bad} />
      <Note note={note} idle="Look who is there, then choose your sentence." />
    </Game>
  );
}
