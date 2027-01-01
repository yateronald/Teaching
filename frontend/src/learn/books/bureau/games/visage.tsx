// 3. Six questions. The answers change her face, and the frost on the window.
import { typo } from '../../inside/typo';
import type { Given } from '../../inside/types';
import { HOUR } from '../art/hours';
import { C } from '../art/ink';
import { At, L, P, Plant } from '../art/kit';
import { Outside } from '../art/outside';
import { Bust, type Mood } from '../art/people';
import { Small } from '../art/hands';
import { Fr, Game } from '../ui';
import type { Said } from '../types';
import { Answers, Note, useTurns, type Round } from './shared';

interface Data { rounds: (Round & { ask: Said; options: string[] })[] }
const FACE: Mood[] = ['stern', 'stern', 'calm', 'calm', 'smirk', 'smile', 'smile'], H = HOUR.entretien, A = HOUR.arrivee;
/** Her window, and herself. `n`: how many good answers. 300 × 124. */
function Office({ n, bad }: { n: number; bad: boolean }) {
  const h = n > 3 ? { ...A, snow: undefined } : { ...H, sky: n > 1 ? ['#d3e6ee', '#e8f2f2', '#fff3d6'] : H.sky };
  return (
    <svg viewBox="0 0 300 124" aria-hidden="true">
      <P d="M0 0H300V124H0Z" f={n > 3 ? A.back : '#e9efee'} /><P d="M0 92H300V124H0Z" f={n > 3 ? A.dado![0] : H.dado![0]} />
      <P d="M18 8H190V94H18Z" f="#8fa9ad" /><svg x="22" y="12" width="164" height="78" viewBox="46 6 200 95" preserveAspectRatio="xMidYMid slice"><Outside h={h} /></svg><P d="M61 12H64V90H61ZM103 12H106V90H103ZM145 12H148V90H145ZM22 50H186V53H22Z" f="#8fa9ad" />
      {[[22, 12, 39, 38], [64, 12, 39, 38], [106, 12, 39, 38], [148, 12, 38, 38], [22, 53, 39, 37], [64, 53, 39, 37], [106, 53, 39, 37], [148, 53, 38, 37]].map(([x, y, w, k], i) => n < 5 && <path key={i} className="bu-frost" style={{ opacity: Math.max(0, 0.95 - n * 0.24) }} d={`M${x} ${y}H${x + w}V${y + k}H${x}ZM${x + 5} ${y + k * 0.7}L${x + 12} ${y + 6}L${x + w * 0.66} ${y + 4}L${x + w - 4} ${y + k * 0.4}L${x + w * 0.8} ${y + k - 5}L${x + w * 0.3} ${y + k - 3}Z`} fill="#fff" fillRule="evenodd" />)}
      <P d="M200 34H290V37H200Z" f={C.woodL} />{[214, 245, 276].map((x, i) => <At key={x} x={x} y={34} s={0.52}><Small f={[C.coral, C.lamp, C.deep][i]} on={n > i * 2} /></At>)}
      <g className={bad ? 'bu-face is-bad' : 'bu-face'}><g transform="translate(150 60) scale(-1.02 1.02)"><Bust who="helene" mood={bad ? 'stern' : FACE[n]} look={bad ? -0.6 : 0.2} /></g></g>
      <P d="M0 112H300V124H0Z" f="#fff" /><P d="M0 112H300V113.500H0Z" f="#8fa9ad" /><At x={258} y={113} s={0.62}><Plant age={2 + n} pot={C.coral} /></At><P d="M50 116L92 114L96 120L54 122Z" f={C.cel1} /><L d="M58 118.500L88 116.700" s={C.dusk} w={0.8} />
    </svg>
  );
}
export function Visage({ data }: Given) {
  const { ex, g, r, take, mark, note } = useTurns<Data>(data, 'She writes something down, and does not look up. Say it another way.');
  return (
    <Game g={g} title={ex.title} how={ex.how} className="bu-visage" of="entretien" bravo="Elle a souri !" after={<div className="bu-scenery"><Office n={6} bad={false} /></div>}>
      <div className="bu-scenery" key={g.bad.length}><Office n={g.at + (g.won ? 1 : 0)} bad={!g.won && g.bad.length > 0} /></div>
      <p className="bu-ask"><Fr s={r.ask} /></p>
      <Answers list={r.options.map(typo)} mark={mark} take={take} off={g.won} bad={g.bad} />
      <Note note={note} idle="Three answers. Only one of them warms the room." />
    </Game>
  );
}
