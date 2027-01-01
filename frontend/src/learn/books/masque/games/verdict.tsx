// Who is the thief? The seven clues one last time: one guest goes with each of them, and somebody is left.
import { useRounds } from '../../inside/rounds';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Magpie, star } from '../art/kit';
import { GuestFigure } from '../art/people';
import type { VerdictRound } from '../types';
import { GameFrame, Spoken } from '../ui';
import { Lineup } from './clue';
import { Tell } from './unmask';

type Play = Extract<Exercise, { kind: 'play' }>;
/** The one who is left, on the small stage. */
const Thief = () => (
  <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" className="mq-verdict-thief" aria-hidden="true">
    <path d="M0 0H400V300H0Z" fill="#431c33" /><path d="M150 0H250L316 262H84Z" fill="#ffe9bd" opacity=".9" /><path d="M0 258H400V300H0Z" fill="#8a4a2e" /><ellipse cx="200" cy="268" rx="126" ry="18" fill="#fff6dc" />
    <path d={[[44, 60, 9], [92, 120, 6], [58, 190, 7], [350, 70, 8], [308, 130, 6], [352, 196, 9]].map(([x, y, r], i) => star(x, y, r, 5, 0.42, i)).join('')} fill="#ffbf85" />
    <g transform="translate(200 272) scale(.74)"><GuestFigure who="carpe" /></g><g transform="translate(292 268) scale(.9)"><Magpie x={0} y={0} flip /></g>
    <path d="M0 0H62Q74 120 40 272H0ZM400 0H338Q326 120 360 272H400Z" fill="#9c3553" /><path d="M0 0H30Q40 120 20 272H0ZM400 0H370Q360 120 380 272H400Z" fill="#7a2b48" />
  </svg>
);
export function Verdict({ data }: Given) {
  const ex = data as Play, { rounds } = ex.data as { rounds: VerdictRound[] };
  const g = useRounds(ex.id, rounds.length), i = Math.min(g.at, rounds.length - 1), r = rounds[i], last = i === rounds.length - 1, gone = rounds.slice(0, i).map(x => x.out);
  return (
    <GameFrame g={g} of={ex.id} title={ex.title} how={ex.how} bravo="C’était lui !" className="mq-verdict" after={<><Thief /><p className="mq-verdict-why">{typo(rounds[rounds.length - 1].why)}</p></>}>
      <blockquote className="mq-verdict-quote" key={i}><b aria-hidden="true">{last ? '?' : i + 1}</b><div><p lang="fr"><Spoken s={r.line} /></p><small>{typo(r.line.en)}</small></div></blockquote>
      <Lineup gone={gone} bad={g.bad} won={g.won ? r.out : undefined} pick={who => (who === r.out ? void g.win() : g.miss(who))} />
      <Tell bad={!g.won && g.bad.length > 0} text={g.won ? r.why : g.bad.length ? 'Not that one. This guest does what the sentence says, and is still a suspect.' : i ? rounds[i - 1].why : 'One guest does not fit the sentence at all: that one can go to bed.'} />
    </GameFrame>
  );
}
