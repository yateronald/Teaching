// 7. Get a word in: two bubbles share the air of the room.
import { Rich } from '../../inside/Text';
import { typo } from '../../inside/typo';
import type { Given } from '../../inside/types';
import { HOUR } from '../art/hours';
import { C } from '../art/ink';
import { L, P } from '../art/kit';
import { Outside } from '../art/outside';
import { Bust, type Who } from '../art/people';
import { Game } from '../ui';
import { Answers, Note, useTurns, type Round } from './shared';

interface Data { rounds: (Round & { who: Who; tag: string; options: string[] })[] }
const H = HOUR.reunion;
/** The table, somebody who talks, and Priya. `n`: from 0 to 6, how much air is hers. 300 × 132. */
function Air({ who, n, total, bad }: { who: Who; n: number; total: number; bad: boolean }) {
  const mid = 214 - (n / total) * 140, scrawl = (x0: number, x1: number, s: string) => { const out: string[] = []; for (let r = 0; r < 4; r++) { let d = `M${x0 + 10} ${20 + r * 10}`; for (let x = x0 + 10; x < x1 - (r === 3 ? 24 : 14); x += 6) d += `q1.500 -4 3 0t3 0`; out.push(d); } return <L d={out.join('')} s={s} w={1.6} />; };
  return (
    <svg viewBox="0 0 300 132" aria-hidden="true">
      <P d="M0 0H300V132H0Z" f={H.back} /><P d="M0 82H300V132H0Z" f={H.dado![0]} /><svg x="0" y="0" width="300" height="78" viewBox="20 14 250 65" preserveAspectRatio="xMidYMid slice"><Outside h={H} trees={false} near={false} /></svg><P d="M98 0H102V78H98ZM198 0H202V78H198ZM0 76H300V82H0Z" f={C.ink2} />
      <g className="bu-air" style={{ transform: `translateX(${mid - 300}px)` }}><path d="M-300 8H292Q296 8 296 12V56Q296 60 292 60H-300Z" fill={C.dusk} /></g>
      <g className="bu-air" style={{ transform: `translateX(${mid}px)` }}><path d="M4 8H310V60H4Q0 60 0 56V12Q0 8 4 8Z" fill={C.lamp} /></g>
      <path d="M62 58H86L76 74Z" fill={C.dusk} /><path d="M222 58H246L236 74Z" fill={C.lamp} />{scrawl(0, mid - 6, bad ? '#fff' : C.cel)}{scrawl(mid, 306, C.ink)}
      <g transform="translate(62 96) scale(.72)"><Bust who={who} mood={n === total ? 'smile' : bad ? 'talk' : n > 3 ? 'oh' : 'talk'} /></g><g transform="translate(248 96) scale(-.72 .72)"><Bust who="priya" mood={bad ? 'worry' : n === total ? 'smile' : n > 2 ? 'talk' : 'calm'} /></g>
      <P d="M0 122H300V132H0Z" f="#c07a4d" /><P d="M0 130H300V132H0Z" f="#8a4f2e" /><P d="M140 114H160L158 124H142Z" f="#fff" /><P d="M100 121H128L130 125H98Z" f="#fff" />
    </svg>
  );
}
export function Parole({ data }: Given) {
  const { ex, g, r, take, mark, note } = useTurns<Data>(data, 'Nobody has heard it, or everybody has. Try another way.');
  return (
    <Game g={g} title={ex.title} how={ex.how} className="bu-parole" of="reunion" bravo="Vous avez la parole" after={<div className="bu-scenery"><Air who="solene" n={ex.total} total={ex.total} bad={false} /></div>}>
      <div className="bu-scenery"><Air who={r.who} n={g.at + (g.won ? 1 : 0)} total={ex.total} bad={!g.won && g.bad.length > 0} /></div>
      <p className="bu-tag"><Rich text={r.tag} /></p>
      <Answers list={r.options.map(typo)} mark={mark} take={take} off={g.won} bad={g.bad} />
      <Note note={note} idle="Wait for the right second, and choose." />
    </Game>
  );
}
