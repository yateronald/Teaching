// 11. The scales: what one says, against what it costs.
import { typo } from '../../inside/typo';
import type { Given } from '../../inside/types';
import { Scales } from '../art/c11';
import { HOUR } from '../art/hours';
import { C } from '../art/ink';
import { P } from '../art/kit';
import { Outside } from '../art/outside';
import { Bust, type Mood } from '../art/people';
import { Fr, Game } from '../ui';
import { Answers, Note, useTurns, type Round } from './shared';

interface Data { rounds: (Round & { qen: string; options: string[] })[] }
const H = HOUR.bilan, BOX = [C.coral, C.lamp, '#ffffff', C.cel, C.woodL, C.deep], MOODS: Mood[] = ['stern', 'stern', 'calm', 'calm', 'calm', 'smirk', 'smile'];
/** `n`: how many boxes on the side of Priya. 300 × 132. */
function Weigh({ n, bad }: { n: number; bad: boolean }) {
  return (
    <svg viewBox="0 0 300 132" aria-hidden="true">
      <P d="M0 0H300V132H0Z" f={H.back} /><P d="M0 88H300V132H0Z" f={H.dado![0]} /><P d="M42 6H258V84H42Z" f={C.ink2} /><svg x="46" y="10" width="208" height="70" viewBox="20 8 250 84" preserveAspectRatio="xMidYMid slice"><Outside h={H} trees={false} /></svg><P d="M114 10H118V80H114ZM182 10H186V80H182Z" f={C.ink2} />
      <g transform="translate(150 122)"><Scales s={0.92} tilt={16 - n * 5.4 + (bad ? 5 : 0)} left={<>{BOX.slice(0, n).map((f, i) => <P key={f} d={`M${-20 + (i % 2) * 5} ${-i * 9}h34v-8.400h-34Z`} f={f} />)}</>} right={<>{[0, 1, 2, 3].map(i => <g key={i}><path d={`M-14 ${-i * 6}V${-6 - i * 6}H14V${-i * 6}Q0 ${3 - i * 6} -14 ${-i * 6}Z`} fill="#d9a441" /><ellipse cy={-6 - i * 6} rx="14" ry="3" fill={C.lamp} /></g>)}</>} /></g>
      <P d="M0 122H300V132H0Z" f={C.woodD} />
      <g transform="translate(30 98) scale(.78)"><Bust who="priya" mood={bad ? 'worry' : n > 4 ? 'smile' : n > 1 ? 'talk' : 'calm'} /></g><g transform="translate(270 98) scale(-.78 .78)"><Bust who="helene" mood={bad ? 'stern' : MOODS[n]} /></g><P d="M0 124H300V132H0Z" f={C.woodD} />
    </svg>
  );
}
export function Balance({ data }: Given) {
  const { ex, g, r, take, mark, note } = useTurns<Data>(data, 'The scales have not moved. It weighs nothing: try something else.');
  return (
    <Game g={g} title={ex.title} how={ex.how} className="bu-balance" of="bilan" bravo="Vous faites le poids" after={<div className="bu-scenery"><Weigh n={6} bad={false} /></div>}>
      <div className="bu-scenery"><Weigh n={g.at + (g.won ? 1 : 0)} bad={!g.won && g.bad.length > 0} /></div>
      <p className="bu-ask"><Fr s={{ fr: r.q, en: r.qen }} /></p>
      <Answers list={r.options.map(typo)} mark={mark} take={take} off={g.won} bad={g.bad} />
      <Note note={note} idle="Choose the argument that weighs." />
    </Game>
  );
}
