// 12. Le dernier invité: the little scenes of its exercises, at sunrise.
import { At, bars, C, O, P, S, star } from '../kit';
import { FolkHead } from '../folk';
import { Tag } from '../letters';
import { BarnabeFigure, FatouFigure, GUEST_HEADS, GuestFigure, OliveFigure, type Guest } from '../people';
import { Friend, IDS } from '../rooms/amis';
import { Go, Man, type BandArt } from './kit';

const HALF = 'M-24 -4Q-24 -16 -10 -13Q0 -8 10 -13Q24 -16 24 -4Q22 11 9 9Q2 7 0 3Q-2 7 -9 9Q-22 11 -24 -4Z', EYES = 'M-17 -3Q-12 -9 -5 -3Q-11 3 -17 -3ZM17 -3Q12 -9 5 -3Q11 3 17 -3Z';
/** The mask that broke at midnight is being glued together. */
const Repair: BandArt = ({ n, total, all }) => { const k = 1 - n / total; return (
  <>
    <S d="M120 212H480V222H120Z" f="d" sh={0} /><P d="M138 222H148V262H138ZM452 222H462V262H452Z" f="d" />
    <g transform="translate(300 176) scale(2.2)">{all ? <><S d={HALF} f="h" sh={2} /><P d={EYES} f="i" /><P d={star(0, -13, 6, 5)} f="l" /></> : <><g transform={`translate(${-16 * k} ${3 * k}) rotate(${-16 * k})`}><S d="M-24 -4Q-24 -16 -10 -13L-4 -11L-7 -4L-2 1L-9 9Q-22 11 -24 -4Z" f="h" sh={2} /><P d="M-17 -3Q-13 -8 -7 -4L-8 -1Q-13 2 -17 -3Z" f="i" /></g><g transform={`translate(${16 * k} ${3 * k}) rotate(${14 * k})`}><S d="M24 -4Q24 -16 10 -13Q2 -10 -4 -11L-7 -4L-2 1L-9 9Q-3 8 0 3Q2 7 9 9Q22 11 24 -4Z" f="h" sh={2} /><P d="M17 -3Q12 -9 5 -3Q11 3 17 -3Z" f="i" /></g></>}</g>
    <S d="M402 188H424V212H402Z" f="y" sh={0} /><P d="M407 176H419V188H407Z" f="l" /><P d="M405 194H421V204H405Z" f="i" />
    <At x={92} y={256} s={0.56}><BarnabeFigure mood={all ? 'laugh' : 'calm'} l={[[-46, -194], [-34, -154]]} r={[[52, -200], [92, -176]]} rh="hold"><path d="M90 -178L122 -170" stroke={C.d} strokeWidth="4" strokeLinecap="round" /></BarnabeFigure></At><At x={532} y={256} s={0.56}><OliveFigure mood={all ? 'laugh' : 'smile'} l={[[-52, -200], [-84, -180]]} r={[[44, -192], [34, -154]]} lh="open" /></At>
  </>
); };
/** The true friends climb on the wall, one after the other. */
const Wall: BandArt = ({ n, total }) => (
  <>
    <P d="M0 236H600V262H0Z" f="#9c3553" /><P d="M0 232H600V239H0Z" f="#ffbf85" /><P d={bars(10, 241, 590, 21, 46, 2)} f="#7a2b48" />
    {Array.from({ length: total }, (_, i) => { const x = 40 + i * (490 / Math.max(total - 1, 1)); return <Go key={i} x={x} y={i < n ? 172 : 206} t={0.6}><g transform="scale(.6)"><Friend id={IDS[i % IDS.length]} masked={i >= n} /></g></Go>; })}
    <P d="M0 236H600V262H0Z" f="#9c3553" /><P d="M0 232H600V239H0Z" f="#ffbf85" /><P d={bars(10, 241, 590, 21, 46, 2)} f="#7a2b48" />
  </>
);
const ENDS = ['TION', 'IQUE', 'EUR', 'ABLE', 'TÉ', 'EUX'];
/** The factory of the words that look alike: a stamp, and off they go. */
const Factory: BandArt = ({ n, total, all }) => (
  <>
    <P d="M0 218H600V230H0Z" f="n" />{Array.from({ length: 13 }, (_, i) => <O key={i} x={22 + i * 46} y={238} r={9} f="p" />)}{Array.from({ length: 13 }, (_, i) => <O key={i} x={22 + i * 46} y={238} r={3} f="l" />)}
    {Array.from({ length: total }, (_, i) => <Go key={i} x={i < n ? 326 + (n - 1 - i) * 62 : 160 - (i - n) * 62} y={218} t={0.7}><S d="M-26 -36H26V0H-26Z" f={i < n ? 'l' : 'k'} sh={0} /><P d="M-26 -36H26V-31H-26Z" f="n" o={0.12} />{i < n && <Tag t={ENDS[i % 6]} x={0} y={-24} h={14} f={C.r} />}</Go>)}
    <S d="M196 84H292V130H196Z" f="r" sh={0} /><P d="M196 84H292V92H196Z" f="h" /><P d="M210 100H234V120H210Z" f="l" /><O x={262} y={110} r={11} f="i" /><path d={`M262 110L${262 + 8 * Math.cos(-2.4 + (n / total) * 3.4)} ${110 + 8 * Math.sin(-2.4 + (n / total) * 3.4)}`} stroke={C.n} strokeWidth="2.500" /><P d="M232 130H256V166H232Z" f="#8b9ab5" /><S d="M218 162H270V176H218Z" f="p" sh={0} /><P d="M200 130H208V218H200ZM280 130H288V218H280Z" f="w" /><P d="M212 84V66H224V84ZM264 84V56H276V84Z" f="w" /><O x={270} y={all ? 40 : 46} r={7} f="#f7c9c4" />
    <Man x={60} s={0.42} skin="d" hair="crop" top="y" low="n" look={all ? 'smile' : 'calm'} l={[[-42, -190], [-32, -150]]} r={[[48, -206], [72, -230]]} rh="hold" y={218} />
  </>
);
const CROWD: Guest[] = ['theiere', 'coq', 'citron', 'renard', 'zebre', 'lune', 'hibou'];
/** The first coach of the morning. Everybody gets on. */
const Coach: BandArt = ({ n, total, all }) => (
  <>
    <P d="M0 250H600V262H0Z" f="#7a2b48" />
    <Go x={all ? -30 : 0} y={0} t={1.2}><S d="M150 100Q150 90 160 90H552Q576 90 580 116L588 176V236H150Z" f="h" sh={0} /><P d="M150 176H588V236H150Z" f="r" /><P d="M150 172H588V178H150Z" f="i" /><P d="M530 104H556Q564 104 566 118L572 160H530Z" f="#d6eefa" />{Array.from({ length: 6 }, (_, i) => { const x = 164 + i * 60, on = i < n, H = GUEST_HEADS[CROWD[i % 7]]; return <g key={i}><P d={`M${x} 104h50v56h-50Z`} f={on ? '#ffe9bd' : '#d6eefa'} />{on && i < total && <g transform={`translate(${x + 25} 134) scale(.52)`}><H /></g>}</g>; })}<Tag t="LE CAR DE 6 H" x={330} y={196} h={16} f={C.i} />{[230, 490].map(x => <g key={x}><O x={x} y={236} r={24} f="n" /><O x={x} y={236} r={11} f="k" /><O x={x} y={236} r={4} f="n" /></g>)}</Go>
    <At x={74} y={256} s={0.56}><FatouFigure mood="smile" l={[[-46, -192], [-36, -154]]} r={[[52, -222], [68, -266]]} rh="open" /></At>
  </>
);
/** The dictionary sells at last: a queue, and a pile that goes down. */
const Signing: BandArt = ({ n, total, all }) => (
  <>
    <S d="M60 206H262V216H60Z" f="d" sh={0} /><P d="M70 216H252V262H70Z" f="#c0566b" /><P d={bars(78, 216, 176, 46, 22, 9)} f="#9c3553" />
    <At x={120} y={252} s={0.5}><GuestFigure who="carpe" /></At><S d="M60 206H262V216H60Z" f="d" sh={0} /><P d="M70 216H252V262H70Z" f="#c0566b" /><P d={bars(78, 216, 176, 46, 22, 9)} f="#9c3553" />
    {Array.from({ length: total - n }, (_, i) => <g key={i}><S d={`M${200 + (i % 2) * 3} ${206 - (i + 1) * 13}h48v12h-48Z`} f={['y', 'm', 'x'][i % 3]} sh={0} /><P d={`M${206 + (i % 2) * 3} ${209 - (i + 1) * 13}h38v5h-38Z`} f="i" /></g>)}{all && <><S d="M196 176H252V200H196Z" f="i" sh={1} t="rotate(-4 224 188)" /><Tag t="ÉPUISÉ" x={224} y={183} h={11} f={C.r} /></>}
    {([['a', 'curly', 'r', 'm'], ['d', 'short', 'n', 'l'], ['b', 'long', 'd', 'y'], ['c', 'bun', 'n', 'h'], ['a', 'crop', 'x', 'p'], ['d', 'curly', 'n', 'z']] as const).slice(0, total).map(([skin, hair, hc, top], i) => { const on = i < n; return <g key={i} transform={`translate(${312 + i * 52} 258)`}><Man x={0} y={0} s={0.52} skin={skin} hair={hair} hc={hc} top={top} low={i % 2 ? 'n' : 'p'} look={on ? 'smile' : 'calm'} flip l={[[-44, -192], [-20, -172]]} r={[[44, -192], [20, -172]]} lh="flat" rh="flat">{on && <><S d="M-26 -198H26V-164H-26Z" f={['y', 'm', 'x'][i % 3]} sh={2} /><P d={`M0 -190Q-9 -198 -13 -192Q-15 -184 0 -174Q15 -184 13 -192Q9 -198 0 -190Z`} f="i" /></>}</Man></g>; })}
  </>
);
/** Two who have understood each other. */
const Hello: BandArt = () => (
  <>
    <P d="M254 250A46 46 0 0 1 346 250Z" f="#ffe9bd" /><P d="M267 250A33 33 0 0 1 333 250Z" f="l" /><P d="M0 250H600V262H0Z" f="#9c3553" /><P d="M0 247H600V252H0Z" f="#ffbf85" />
    <Man x={232} y={250} s={0.44} skin="c" hair="long" hc="n" top="y" skirt="n" look="smile" l={[[-44, -194], [-34, -154]]} r={[[50, -200], [92, -190]]} rh="flat" /><Man x={368} y={250} s={0.44} skin="a" hair="short" hc="d" top="m" low="p" look="smile" l={[[-50, -200], [-92, -190]]} r={[[44, -194], [34, -154]]} lh="flat" />
    {[96, 504].map((x, i) => <g key={x} transform={`translate(${x} 0)`}><P d="M-3 170H3V250H-3Z" f="d" /><O x={0} y={150} r={30} f="m" /><O x={i ? -20 : 20} y={166} r={20} f="md" /></g>)}
  </>
);
/** Breakfast is ready, in the kitchen. */
const Kitchen: BandArt = () => (
  <>
    <S d="M60 208H540V218H60Z" f="#fff4e6" sh={0} /><P d="M76 218H86V262H76ZM514 218H524V262H514Z" f="d" /><P d="M60 214H540V228H60Z" f="#f7b9ae" />
    {[130, 236, 372, 470].map((x, i) => <g key={x} transform={`translate(${x} 208)`}><S d="M-20 -26H20V-8Q20 0 10 0H-10Q-20 0 -20 -8Z" f={['h', 'y', 'm', 'x'][i]} sh={0} /><P d="M-20 -20H20V-16H-20Z" f="i" /><path d={i % 2 ? 'M20 -22Q32 -22 30 -13Q28 -5 18 -6' : 'M-20 -22Q-32 -22 -30 -13Q-28 -5 -18 -6'} fill="none" stroke={C[(['h', 'y', 'm', 'x'] as const)[i]]} strokeWidth="5" /><path d="M-7 -34q-5 -6 0 -12q5 -5 0 -11M7 -34q-5 -6 0 -12q5 -5 0 -11" fill="none" stroke="#d9a9a4" strokeWidth="2.800" strokeLinecap="round" /></g>)}
    <S d="M270 206Q266 176 304 172Q342 176 338 206Z" f="x" sh={0} /><path d="M284 180l8 12M300 176l4 14M318 178l-2 14" stroke={C.d} strokeWidth="3" /><g transform="translate(560 172) scale(.9)"><FolkHead skin="b" hair="bun" hc="n" look="shut" /></g><P d="M536 194Q560 184 588 200V262H540Z" f="y" />
  </>
);
export const BANDS12: Record<string, BandArt> = { repair: Repair, climb: Wall, factory: Factory, coach: Coach, signing: Signing, hello: Hello, kitchen: Kitchen };
