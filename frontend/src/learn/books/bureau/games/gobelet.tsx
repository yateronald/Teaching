// 9. The machine: coffee if one has understood, soup if not.
import { typo } from '../../inside/typo';
import type { Given } from '../../inside/types';
import { Steam } from '../art/hands';
import { HOUR } from '../art/hours';
import { C, mix } from '../art/ink';
import { L, P, T } from '../art/kit';
import { Outside } from '../art/outside';
import { Bust, type Who } from '../art/people';
import { Fr, Game } from '../ui';
import { Answers, Note, useTurns, type Round } from './shared';

interface Data { rounds: (Round & { who: Who; options: string[] })[] }
const H = HOUR.cafe, SOUP = '#8fae5a', COFFEE = '#6b3f22';
/** The mouth of the machine, who is waiting, and the cups that are served. 300 × 128. */
function Mouth({ who, n, total, state }: { who: Who; n: number; total: number; state: 'wait' | 'good' | 'bad' }) {
  const f = state === 'bad' ? SOUP : COFFEE;
  return (
    <svg viewBox="0 0 300 128" aria-hidden="true">
      <P d="M0 0H300V128H0Z" f={H.back} /><P d="M0 74H300V128H0Z" f={H.dado![0]} /><P d="M150 8H292V70H150Z" f={C.ink2} /><svg x="154" y="12" width="134" height="54" viewBox="40 14 180 72" preserveAspectRatio="xMidYMid slice"><Outside h={H} trees={false} near={false} /></svg><P d="M219 12H223V66H219Z" f={C.ink2} />
      <P d="M12 0H132V128H12Z" f={C.coral} /><P d="M122 0H132V128H122Z" f={C.coralD} /><P d="M20 0H114V16H20Z" f={C.lampL} /><T x={67} y={12} size={12}>{state === 'good' ? 'Bonne pause !' : state === 'bad' ? 'Potage' : 'Café, thé…'}</T>
      <P d="M20 24H86V104H20Z" /><P d="M42 24H64V36H42Z" f="#b9c3bd" /><P d="M48 36H58V41H48Z" f="#8b9a97" /><P d="M20 98H86V104H20Z" f="#b9c3bd" />
      {state !== 'wait' && <g key={`${n}${state}`}><P d="M51 40H55V84H51Z" f={f} />{state === 'good' && <Steam x={53} y={60} s={1.1} />}</g>}<P d="M38 98H68L73 66H33Z" f="#fff" /><P d="M38 98H46L42 66H33Z" f="#dfe5e1" />{state !== 'wait' && <P d="M33.800 71H72.200L73 66H33Z" f={f} />}<P d="M37 90H69L70.800 78H35.200Z" f={C.cel} />
      {[0, 1, 2, 3, 4, 5].map(i => <circle key={i} cx={i % 2 ? 110 : 97} cy={34 + Math.floor(i / 2) * 16} r="5.600" fill={i === (state === 'bad' ? 3 : 4) && state !== 'wait' ? f : '#fff'} />)}<P d="M92 82H115V92H92Z" /><P d="M94 84H113V86H94Z" f={mix(C.ink, '#ffffff', 0.3)} />
      <P d="M132 100H300V128H132Z" f={C.woodD} /><P d="M132 97H300V103H132Z" f={C.woodL} />
      <g transform="translate(258 84) scale(-.74 .74)"><Bust who={who} mood={state === 'good' ? 'smile' : state === 'bad' ? 'worry' : 'talk'} /></g><P d="M216 103H300V128H216Z" f={C.woodD} />
      {Array.from({ length: total }, (_, i) => <g key={i} transform={`translate(${143 + i * 13} 97)`} opacity={i < n ? 1 : 0}><P d="M-4 0H4L5.200 -11H-5.200Z" f="#fff" /><P d="M-4.600 -4H4.600L5 -8H-5Z" f={[C.cel, C.lamp, C.coral][i % 3]} /></g>)}<L d="M132 112H300" s="#7d4a2b" w={0.8} />
    </svg>
  );
}
export function Gobelet({ data }: Given) {
  const { ex, g, r, take, mark, note } = useTurns<Data>(data, 'The machine has understood “soup”. Read the sentence again.');
  return (
    <Game g={g} title={ex.title} how={ex.how} className="bu-gobelet" of="cafe" bravo="Six cafés, et pas une soupe" after={<div className="bu-scenery"><Mouth who="karim" n={6} total={6} state="good" /></div>}>
      <div className="bu-scenery"><Mouth who={r.who} n={g.at + (g.won ? 1 : 0)} total={ex.total} state={g.won ? 'good' : g.bad.length ? 'bad' : 'wait'} /></div>
      <p className="bu-ask"><Fr s={r} /></p>
      <Answers list={r.options.map(typo)} mark={mark} take={take} off={g.won} bad={g.bad} />
      <Note note={note} idle="What does that mean? Choose, and the machine will answer." />
    </Game>
  );
}
