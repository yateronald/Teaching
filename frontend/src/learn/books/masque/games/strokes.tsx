// Les douze coups: one mask for each hour of the clock. A right answer, the bell rings, and the mask falls.
import { useRounds } from '../../inside/rounds';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { dots, O, P, S, star } from '../art/kit';
import type { StrokeRound } from '../types';
import { cx, GameFrame } from '../ui';
import { Tell } from './unmask';

type Play = Extract<Exercise, { kind: 'play' }>;
const HALF = 'M-24 -4Q-24 -16 -10 -13Q0 -8 10 -13Q24 -16 24 -4Q22 11 9 9Q2 7 0 3Q-2 7 -9 9Q-22 11 -24 -4Z', EYES = 'M-17 -3Q-12 -9 -5 -3Q-11 3 -17 -3ZM17 -3Q12 -9 5 -3Q11 3 17 -3Z';
const LOOKS = ['h', 'ml', 'l', 'b', 'i', 'r'];
/** The clock, after `n` strokes: from eleven o’clock to midnight. */
const Clock = ({ n, still }: { n: number; still?: boolean }) => (
  <svg viewBox="0 0 600 262" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <P d="M0 0H600V262H0Z" f="#241769" /><P d={dots(6, 10, 600, 210, 44, 1.400)} f="#c9bff5" /><P d={star(74, 60, 9, 4, 0.28) + star(530, 84, 9, 4, 0.28) + star(118, 176, 6, 4, 0.28) + star(488, 196, 6, 4, 0.28)} f="#fff" /><P d="M0 262V226H70V206H128V232H196V214H250V262ZM350 262V218H410V236H470V208H528V228H600V262Z" f="#150f3f" />
    <O x={300} y={131} r={122} f="#ffe27a" o={0.16} /><O x={300} y={131} r={92} f="#ffe27a" /><P d="M300 39A92 92 0 0 1 300 223A108 108 0 0 0 300 39Z" f="#f5c94f" />
    <g className="mq-hand" style={{ transform: `rotate(${n * 30}deg)` }}><P d="M296.500 131L298 66L300 58L302 66L303.500 131Z" f="#31218a" /></g><g className="mq-hand" style={{ transform: `rotate(${(n * 30) / 12 - 30}deg)` }}><P d="M296 131L297 90L300 82L303 90L304 131Z" f="#150f3f" /></g><O x={300} y={131} r={7} f="#150f3f" /><O x={300} y={131} r={2.600} f="#ffe27a" />
    {Array.from({ length: 12 }, (_, i) => {
      const a = ((i + 1) / 12) * 2 * Math.PI, x = 300 + Math.sin(a) * 106, y = 131 - Math.cos(a) * 106, off = i < n;
      return (
        <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
          <P d={star(0, 0, 11, 8, 0.55)} f="m" /><P d={star(0, 0, 5, 8, 0.55)} f="#eafff9" />
          <g className={cx('mq-stroke', off && 'is-off', still && 'is-still')}><g transform="scale(.92)"><S d={HALF} f={LOOKS[i % 6]} sh={2.500} /><P d={EYES} f="#150f3f" />{i % 3 === 1 && <P d="M-4 -10Q-10 -24 0 -30Q10 -24 4 -10Z" f={LOOKS[(i + 3) % 6]} />}{i % 3 === 2 && <P d={star(0, -11, 5, 5)} f={LOOKS[(i + 2) % 6]} />}</g></g>
        </g>
      );
    })}
  </svg>
);
export function Strokes({ data }: Given) {
  const ex = data as Play, { rounds } = ex.data as { rounds: StrokeRound[] };
  const g = useRounds(ex.id, rounds.length), at = Math.min(g.at, rounds.length - 1), r = rounds[at], last = rounds[g.at - 1];
  return (
    <GameFrame g={g} of={ex.id} title={ex.title} how={ex.how} bravo="Minuit ! Bas les masques !" className="mq-strokes" after={<><div className="mq-strokes-sky is-end"><Clock n={12} still /></div><ul className="mq-strokes-all">{rounds.map(x => <li key={x.en}><i>{typo(x.en)}</i><b lang="fr">{typo(x.options[x.ok])}</b></li>)}</ul></>}>
      <div className="mq-strokes-sky"><Clock n={at + (g.won ? 1 : 0)} /></div>
      <p className="mq-strokes-q">{typo(r.en)}</p>
      <div className="mq-strokes-says" role="group" aria-label="In French">
        {r.options.map((o, i) => <button key={`${at}${i}`} type="button" lang="fr" className={cx(g.bad.includes(String(i)) && 'is-bad', g.won && i === r.ok && 'is-won')} onClick={() => (i === r.ok ? void g.win({ fr: o }) : g.miss(i))}>{typo(o)}</button>)}
      </div>
      <Tell bad={!g.won && g.bad.length > 0} text={g.won || g.bad.length ? (g.won ? r.why : 'The bell stays silent. Somebody in that sentence is still wearing a mask.') : last ? last.why : 'The hands are waiting for you.'} />
    </GameFrame>
  );
}
