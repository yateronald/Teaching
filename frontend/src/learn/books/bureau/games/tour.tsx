// 12. The lift, somebody new in it, and the reader who shows the way.
import { typo } from '../../inside/typo';
import type { Given } from '../../inside/types';
import { Figure } from '../art/figures';
import { inHand } from '../art/hands';
import { C } from '../art/ink';
import { P, T } from '../art/kit';
import { RoomArt, RoofArt } from '../art/rooms';
import { HOUR } from '../art/hours';
import { Fr, Game } from '../ui';
import { Answers, Note, useTurns, type Round } from './shared';

interface Data { rounds: (Round & { qen: string; place: string; room: number; options: string[] })[] }
/** 300 × 116: the shaft on the left, the floor on the right; the doors open when the answer is right. */
function Lift({ at, room, place, open }: { at: number; room: number; place: string; open: boolean }) {
  const roof = room === 11;
  return (
    <svg viewBox="0 0 300 116" aria-hidden="true">
      <P d="M0 0H300V116H0Z" f={C.ink} />
      <g key={room} className="bu-floor"><svg x="58" y="18" width="240" height="76" viewBox="0 0 240 76" overflow="hidden">{roof ? <><P d="M0 0H240V76H0Z" f={HOUR.toit.sky[2]} /><P d="M0 40H240V76H0Z" f={HOUR.toit.sky[3]} /><RoofArt on /></> : <RoomArt i={room} on />}</svg></g>
      <P d="M4 4H54V112H4Z" f={C.ink2} /><P d="M7 18H51V94H7Z" f="#fff1c4" /><P d="M7 18H51V30H7Z" f={C.lamp} /><T x={29} y={27.500} size={9.500}>{roof ? 'Toit' : String([0, 1, 2, 3, 4][at])}</T>
      <Figure who="daniel" pose="wait" mood={open ? 'smile' : 'oh'} x={29} y={93} s={0.33} hold={inHand('bag', 'wait', 'n')} />
      <g className={`bu-doors${open ? ' is-open' : ''}`}><P d="M7 30H29V94H7Z" f={C.cel} /><P d="M29 30H51V94H29Z" f={C.cel1} /></g><P d="M28 4H30V18H28Z" f={C.woodD} />
      <T x={66} y={108} size={9.500} at="start" f="#fff">{place}</T>
    </svg>
  );
}
export function Tour({ data }: Given) {
  const { ex, g, r, take, mark, note } = useTurns<Data>(data, 'The doors stay shut. Think of your own first day, and try again.'), last = ex.data.rounds[5];
  return (
    <Game g={g} title={ex.title} how={ex.how} className="bu-tour" of="toit" bravo="La visite est finie" after={<div className="bu-scenery"><Lift at={5} room={11} place={last.place} open /></div>}>
      <div className="bu-scenery"><Lift at={g.at} room={r.room} place={r.place} open={g.won} /></div>
      <p className="bu-ask"><Fr s={{ fr: r.q, en: r.qen }} /></p>
      <Answers list={r.options.map(typo)} mark={mark} take={take} off={g.won} bad={g.bad} />
      <Note note={note} idle="Daniel is waiting: what do you tell him?" />
    </Game>
  );
}
