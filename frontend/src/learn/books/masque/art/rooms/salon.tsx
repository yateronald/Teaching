// 4. Le grand salon: ten portraits on a wall of velvet. The canvas turns round in its frame: on one
// side what the English eye reads, on the other what is said of them. 110 by 150.
import type { ReactNode } from 'react';
import { At, bars, C, Clip, dots, O, P, S, scallop, SKIN, star, type Skin } from '../kit';
import { FolkHead, type Hair, type Look } from '../folk';
import { Hand } from '../people';
import { Tag } from '../letters';
import type { RoomArt } from './kit';

const CANVAS = 'M13 13H97V137H13Z';
/** The canvas: a paper at the back, and somebody on it. */
const Pic = ({ f, children }: { f: string; children: ReactNode }) => <Clip d={CANVAS}><P d={CANVAS} f={f} />{children}</Clip>;
const BUST = 'M8 142Q8 112 34 106L46 100H64L76 106Q102 112 102 142Z';
interface Sitter { skin?: Skin; hair?: Hair; hc?: string; look?: Look; top?: string; y?: number; s?: number; tilt?: number; collar?: string; bust?: string; children?: ReactNode; under?: ReactNode }
const Sit = ({ skin = 'b', hair, hc, look, top = 'h', y = 72, s = 1.34, tilt = 0, collar, bust = BUST, children, under }: Sitter) => (
  <>
    {under}<P d={`M46 ${y + 18}H64V112H46Z`} f={SKIN[skin][1]} /><S d={bust} f={top} /><Clip d={bust}><P d="M55 90H120V150H55Z" f="n" o={0.18} /></Clip><P d="M45 100Q55 113 65 100Z" f={SKIN[skin][0]} />{collar && <S d="M43 99L55 116L49 121L38 104ZM67 99L55 116L61 121L72 104Z" f={collar} sh={1} />}
    <At x={55} y={y} s={s} r={tilt}><FolkHead skin={skin} hair={hair} hc={hc} look={look} /></At>{children}
  </>
);
const Paw = ({ x, y, r = 0, s = 1, skin = 'b', pose = 'rest', flip, f }: { x: number; y: number; r?: number; s?: number; skin?: Skin; pose?: 'rest' | 'hold' | 'open' | 'point' | 'flat'; flip?: boolean; f: string }) => <At x={x} y={y} r={r} s={s}><P d="M-8 -34H8L7 0H-7Z" f={f} /><Hand skin={skin} pose={pose} flip={flip} /></At>;
const Q = ({ x, y, h, f = 'h', r = 0 }: { x: number; y: number; h: number; f?: string; r?: number }) => <At x={x} y={y} r={r}><Tag t="?" x={0} y={0} h={h} f={C[f as 'h']} /></At>;
const drops = (list: number[][]) => list.map(([x, y]) => <P key={`${x}${y}`} d={`M${x} ${y}q5 8 0 11q-5 -3 0 -11Z`} f="z" />);
const T: Record<string, { a: () => ReactNode; b: () => ReactNode }> = {
  sympathique: {
    a: () => <Pic f="y"><Sit skin="c" hair="long" hc="n" look="sad" top="z" tilt={-8}>{drops([[43, 70], [66, 80]])}<Paw x={74} y={92} r={150} skin="c" pose="hold" f="z" /><P d="M66 76L84 70L88 88L72 92Z" f="i" /><P d="M70 78L82 74L84 84L73 88Z" f="j" /></Sit></Pic>,
    b: () => <Pic f="l"><P d={star(55, 72, 74, 16, 0.6)} f="x" o={0.55} /><Sit skin="c" hair="long" hc="n" look="smile" top="h"><Paw x={90} y={72} r={188} skin="c" pose="open" f="h" /></Sit></Pic>,
  },
  gentil: {
    a: () => <Pic f="c"><Sit skin="a" hair="tail" hc="d" look="shut" top="i"><Paw x={32} y={116} r={-70} skin="a" pose="flat" f="i" /><Paw x={78} y={116} r={70} skin="a" pose="flat" flip f="i" /><O x={55} y={111} r={11} f="l" sh={1.500} /><O x={55} y={98} r={7.500} f="l" /><O x={53} y={97} r={1.300} f="n" /><P d="M47 98L42 100L48 101Z" f="x" /></Sit></Pic>,
    b: () => <Pic f="md"><Sit skin="a" hair="tail" hc="d" look="smile" top="ml"><Paw x={30} y={114} r={-60} skin="a" pose="hold" f="ml" /><P d="M40 118L52 92L58 118Z" f="i" />{[[42, 88, 'h'], [54, 82, 'l'], [64, 90, 'b'], [51, 95, 'r']].map(([x, y, f]) => <g key={x as number}><O x={x as number} y={y as number} r={7} f={f as string} sh={1} /><O x={x as number} y={y as number} r={2.500} f="i" /></g>)}</Sit></Pic>,
  },
  large: {
    a: () => <Pic f="z"><P d="M13 100H97V137H13Z" f="md" /><P d="M18 137V112L26 104L34 112V137ZM76 137V108L85 98L94 108V137Z" f="i" /><P d="M22 118H30V126H22ZM81 116H89V124H81Z" f="y" /><P d="M42 137L45 58H65L68 137H58L55 86L52 137Z" f="w" /><P d="M45 58L38 100H43L49 70ZM65 58L72 100H67L61 70Z" f="h" /><P d="M45 56H65V92H45Z" f="h" /><At x={55} y={38} s={0.72}><FolkHead skin="d" hair="crop" look="calm" /></At></Pic>,
    b: () => <Pic f="r"><Sit skin="d" hair="crop" look="smile" top="y" y={62} s={1.1} bust="M-20 142Q-20 92 30 86L46 82H64L80 86Q130 92 130 142Z" collar="i"><P d="M26 128H84V131H26ZM26 129.500L34 124V135ZM84 129.500L76 124V135Z" f="l" /></Sit></Pic>,
  },
  celibataire: {
    a: () => <Pic f="d"><O x={55} y={56} r={40} f="l" o={0.5} /><path d="M33 26a22 6 0 1 0 44 0a22 6 0 1 0 -44 0Z" fill="none" stroke={C.l} strokeWidth="4" /><Sit skin="b" hair="bald" hc="d" look="shut" top="#6b3f1a" bust="M10 142Q10 108 30 100Q55 124 80 100Q100 108 100 142Z"><P d="M28 100Q55 124 82 100L78 114Q55 130 32 114Z" f="#4a2a10" /><Paw x={46} y={138} r={176} skin="b" pose="flat" f="#6b3f1a" /><Paw x={64} y={138} r={184} skin="b" pose="flat" flip f="#6b3f1a" /></Sit></Pic>,
    b: () => <Pic f="h"><P d={dots(14, 14, 84, 124, 18, 3)} f="b" o={0.6} /><Sit skin="b" hair="short" hc="n" look="smile" top="n" collar="w"><path d="M36 92L58 88" stroke={C.md} strokeWidth="3" /><O x={33} y={92} r={7} f="r" sh={1} /><path d="M30 92q3 -5 6 0q-1 4 -4 2" fill="none" stroke={C.b} strokeWidth="1.500" /><P d="M46 89q5 -8 10 -3q-3 6 -10 3Z" f="m" /></Sit></Pic>,
  },
  excite: {
    a: () => <Pic f="m"><Sit skin="b" hair="bun" hc="w" look="smile" top="l"><Paw x={24} y={70} r={168} pose="open" f="l" /><Paw x={88} y={70} r={192} pose="open" flip f="l" /></Sit><P d={star(28, 32, 6, 5) + star(84, 30, 7, 5) + star(56, 22, 4, 5)} f="i" /><P d="M40 28l6 -4l2 4l-6 4ZM72 44l6 2l-2 5l-6 -3ZM20 48l5 4l-4 4l-4 -4Z" f="h" /></Pic>,
    b: () => <Pic f="w"><P d="M55 72L18 20H34ZM55 72L50 10H62ZM55 72L80 14L94 24ZM55 72L10 56V72ZM55 72L100 52V68Z" f="r" /><Sit skin="a" hair="crop" hc="d" look="oh" top="h" tilt={8}><P d="M34 52L28 34L42 44L44 26L54 40L62 24L68 42L82 32L78 54Q56 40 34 52Z" f="d" /><O x={40} y={80} r={7} f="h" o={0.6} /><O x={70} y={82} r={7} f="h" o={0.6} />{drops([[28, 58], [84, 62], [24, 78]])}</Sit></Pic>,
  },
  confus: {
    a: () => <Pic f="x"><Sit skin="d" hair="short" look="calm" top="y" tilt={10}><Paw x={30} y={82} r={-168} skin="d" pose="point" f="y" /></Sit><Q x={28} y={22} h={24} f="w" r={-12} /><Q x={82} y={20} h={30} f="r" r={12} /><Q x={92} y={64} h={16} f="d" /></Pic>,
    b: () => <Pic f="b"><Sit skin="d" hair="short" look="shut" top="i" collar="r"><O x={39} y={80} r={8} f="h" o={0.75} /><O x={71} y={80} r={8} f="h" o={0.75} /><Paw x={76} y={100} r={150} skin="d" pose="flat" flip f="i" /></Sit><path d="M24 44l-8 -5M27 34l-5 -9M86 44l8 -5M83 34l5 -9" stroke={C.r} strokeWidth="3" strokeLinecap="round" /></Pic>,
  },
  formidable: {
    a: () => <Pic f="#5a1512"><P d="M13 137L36 60L55 100L78 48L97 137Z" f="#8f2409" /><Sit skin="a" hair="long" hc="x" look="calm" top="k" bust="M6 142Q6 110 30 104L46 100H64L80 104Q104 110 104 142Z"><P d={dots(12, 106, 88, 36, 10, 3)} f="d" /><path d="M39 62L52 67M71 62L58 67" stroke={C.n} strokeWidth="3.500" strokeLinecap="round" /><S d="M30 54Q30 26 55 24Q80 26 80 54Q55 44 30 54Z" f="k" /><P d="M55 24Q80 26 80 54Q68 48 55 48Z" f="n" o={0.2} /><P d="M31 46Q10 42 12 16Q20 30 36 32ZM79 46Q100 42 98 16Q90 30 74 32Z" f="i" /></Sit></Pic>,
    b: () => <Pic f="y"><P d={star(55, 70, 80, 12, 0.55)} f="z" /><Sit skin="a" hair="long" hc="x" look="smile" top="w"><P d="M44 104L55 122L66 104H72L58 128H52L38 104Z" f="h" /><O x={55} y={128} r={9} f="l" sh={1.500} /><P d={star(55, 128, 6, 5)} f="x" /></Sit><P d={star(24, 34, 7, 5) + star(88, 44, 6, 5) + star(80, 24, 4, 5)} f="l" /></Pic>,
  },
  mondain: {
    a: () => <Pic f="k"><P d={bars(18, 13, 80, 130, 14, 1.500)} f="d" o={0.35} /><Sit skin="c" hair="crop" look="shut" top="#8d8378" collar="i" tilt={12}><Paw x={76} y={92} r={160} skin="c" pose="hold" flip f="#8d8378" /></Sit><O x={30} y={34} r={13} f="i" sh={1} /><path d="M30 34V26M30 34H36" stroke={C.n} strokeWidth="2" /><Tag t="ZZZ" x={82} y={30} h={9} f={C.d} /></Pic>,
    b: () => <Pic f="q"><P d={dots(16, 16, 80, 60, 20, 2)} f="l" /><Sit skin="c" hair="bun" hc="n" look="smile" top="l" bust="M10 142Q14 120 34 116Q55 128 76 116Q96 120 100 142Z"><P d="M36 104Q55 118 74 104L78 116Q55 128 32 116Z" f={SKIN.c[0]} />{[-16, -10, -4, 4, 10, 16].map(x => <O key={x} x={55 + x} y={109 - Math.abs(x) * 0.28} r={3} f="i" sh={0.500} />)}<O x={32} y={82} r={3} f="i" /><O x={78} y={82} r={3} f="i" /><Paw x={90} y={96} r={176} skin="c" pose="hold" f={SKIN.c[0]} /><S d="M80 62H100Q99 74 91 75V88H96V91H84V88H89V75Q81 74 80 62Z" f="#f6eef2" sh={1} /><P d="M81 66H99Q97 73 90 73Q83 73 81 66Z" f="x" /></Sit></Pic>,
  },
  versatile: {
    a: () => <Pic f="z"><Sit skin="b" hair="curly" hc="w" look="smile" top="h" y={78} s={1.15}><Paw x={24} y={104} r={176} pose="open" f="h" /><Paw x={86} y={104} r={184} pose="open" flip f="h" /></Sit><At x={24} y={58} r={-30}><P d="M-2 -10H2V12H-2ZM-9 -16H9V-9H-9Z" f="n" /></At><At x={40} y={30} r={14}><O r={8} f="i" sh={1} /><O r={3} f="r" /></At><At x={66} y={26} r={24}><P d="M-1.500 0H1.500V14H-1.500ZM-6 -14Q0 -20 6 -14L3 0H-3Z" f="l" /></At><At x={86} y={56} r={20}><P d="M-10 -5H10V7H-10Z" f="w" /><P d="M-7 -3H7V-1H-7ZM-7 1H4V3H-7Z" f="i" /></At></Pic>,
    b: () => <Pic f="ml"><P d="M13 104Q30 92 50 104T97 100V137H13Z" f="m" /><P d="M52 137L54 52H56L58 137Z" f="d" /><path d="M32 104H78M55 92V114" stroke={C.d} strokeWidth="3" /><Tag t="OUI" x={27} y={111} h={9} f={C.md} /><Tag t="NON" x={84} y={111} h={9} f={C.md} /><At x={55} y={52} s={0.86}><FolkHead skin="b" hair="curly" hc="w" look="sad" /></At><path d="M24 44Q55 10 86 44M86 44l2 -12M86 44l-12 -2" fill="none" stroke={C.r} strokeWidth="3.500" strokeLinecap="round" /></Pic>,
  },
  brave: {
    a: () => <Pic f="l"><P d="M13 120H97V137H13Z" f="x" /><Sit skin="b" hair="crop" hc="d" look="calm" top="#b9b6cc" bust="M8 142Q8 112 34 104H76Q102 112 102 142Z"><P d="M55 104H102V142H55Z" f="n" o={0.14} /><S d="M34 58Q34 32 55 30Q76 32 76 58L70 62V96H40V62Z" f="#dcdae8" /><P d="M55 30Q76 32 76 58L70 62V96H55Z" f="n" o={0.16} /><P d="M40 62H70V72H40Z" f="n" /><P d="M45 66a3 3 0 1 0 6 0a3 3 0 1 0 -6 0ZM59 66a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z" f="i" /><P d="M54 74H56V92H54Z" f="n" o={0.5} /><S d="M55 32Q40 8 66 14Q84 20 78 34Q68 22 55 32Z" f="r" sh={1} /><P d="M91 40H96V104H91ZM84 100H103V106H84ZM91 106H96V118H91Z" f="#dcdae8" /></Sit></Pic>,
    b: () => <Pic f="c"><Sit skin="b" hair="bald" hc="i" look="smile" top="md"><P d="M43 84Q55 78 67 84Q69 98 55 102Q41 98 43 84Z" f="i" /><P d="M48 90Q55 95 62 90" f="n" /><P d="M34 52Q34 34 55 32Q76 34 76 50L82 56H34Z" f="x" /><At x={26} y={118} r={-14}><S d="M-6 24V-20Q0 -28 6 -20V24Z" f="#e8b458" /><path d="M-5 -10L5 -14M-5 0L5 -4M-5 10L5 6" stroke={C.d} strokeWidth="2" /></At><g transform="translate(80 124)"><S d="M-13 18Q-16 -4 -4 -8L-10 -16L0 -11L10 -16L6 -6Q14 0 13 18Z" f="i" /><O x={-4} y={-2} r={1.800} f="n" /><O x={5} y={-2} r={1.800} f="n" /><O x={0.5} y={3} r={2.200} f="n" /></g></Sit></Pic>,
  },
};
/** A sitter alone in a small frame, for the game: « brave.a », « brave.b ». */
export const Portrait = ({ of: n, k = 0 }: { of: string; k?: number }) => { const [id, side] = n.split('.'), D = T[id][side as 'a']; return <><D /><Frame k={k} /></>; };
const RING = 'M4 4H106V146H4ZM14 14V136H96V14Z', RING2 = 'M0 12Q12 12 12 0H98Q98 12 110 12V138Q98 138 98 150H12Q12 138 0 138ZM14 14V136H96V14Z';
export const Frame = ({ k = 0 }: { k?: number }) => (
  <>
    <g fillRule="evenodd"><path d={k % 2 ? RING2 : RING} fill="#160c1f" opacity=".35" transform="translate(0 4)" /><path d={k % 2 ? RING2 : RING} fill={C.x} stroke="#fff" strokeOpacity=".35" /></g>
    <P d="M14 14H96V17H14ZM14 14H17V136H14Z" f="n" o={0.35} /><P d={k % 2 ? 'M8 20H10V130H8ZM100 20H102V130H100ZM20 6H90V8H20ZM20 142H90V144H20Z' : 'M8 8H102V10H8ZM8 140H102V142H8ZM8 8H10V142H8ZM100 8H102V142H100Z'} f="l" />
    {k % 2 ? [[6, 6], [104, 6], [6, 144], [104, 144]].map(([x, y]) => <O key={`${x}${y}`} x={x} y={y} r={5} f="l" sh={1} />) : <S d="M43 4Q46 -8 55 -9Q64 -8 67 4Q55 8 43 4Z" f="l" sh={1.500} />}
  </>
);
const DAMASK = (x: number, y: number) => `M${x} ${y - 22}Q${x + 12} ${y - 8} ${x} ${y + 4}Q${x - 12} ${y - 8} ${x} ${y - 22}ZM${x} ${y + 4}Q${x + 18} ${y - 2} ${x + 18} ${y - 14}Q${x + 26} ${y + 6} ${x} ${y + 12}Q${x - 26} ${y + 6} ${x - 18} ${y - 14}Q${x - 18} ${y - 2} ${x} ${y + 4}ZM${x - 2} ${y + 10}H${x + 2}V${y + 22}H${x - 2}Z`;
export const Velvet = ({ y0 = -20, y1 = 290, f = '#8a1c73', g = '#9b2a83' }: { y0?: number; y1?: number; f?: string; g?: string }) => <><P d={`M-20 ${y0}H620V${y1}H-20Z`} f={f} /><P d={Array.from({ length: Math.ceil((y1 - y0) / 30) + 1 }, (_, j) => Array.from({ length: 12 }, (_, i) => DAMASK(i * 60 + (j % 2 ? 30 : 0) - 20, y0 + 10 + j * 30)).join('')).join('')} f={g} /></>;
const at: [number, number, number, number][] = [[14, 72, 104, 142], [130, 92, 104, 142], [248, 72, 104, 142], [366, 92, 104, 142], [482, 72, 104, 142]];
export const SALON: RoomArt = {
  box: [600, 340], view: '0 0 110 150', at: [at], front: (_, i) => <Frame k={i} />,
  back: side => (
    <>
      <Velvet /><P d="M-10 0H610V62H-10Z" f="n" o={0.2} /><S d="M-10 58H610V64H-10Z" f="l" sh={2} />
      {at.map(([x, y], i) => <g key={i}><path d={`M${x + 26} ${y + 4}L${x + 52} 62L${x + 78} ${y + 4}`} fill="none" stroke={C.l} strokeWidth="1.400" /><O x={x + 52} y={61} r={4} f="l" sh={1} /></g>)}
      <S d="M-10 278H610V350H-10Z" f="#5c1250" sh={-3} /><P d="M-10 283H610V286H-10Z" f="l" />{Array.from({ length: 6 }, (_, i) => <g key={i}><P d={`M${8 + i * 100} 296H${92 + i * 100}V350H${8 + i * 100}Z`} f="#46093c" /><P d={`M${14 + i * 100} 302H${86 + i * 100}V350H${14 + i * 100}Z`} f="#5c1250" /></g>)}
      {side ? <g transform="translate(470 340)"><S d="M-90 6V-30Q-90 -52 -60 -52H60Q90 -52 90 -30V6Z" f="h" /><P d="M0 -52H60Q90 -52 90 -30V6H0Z" f="n" o={0.15} />{[-54, -18, 18, 54].map(x => <O key={x} x={x} y={-32} r={3} f="w" />)}</g> : <g transform="translate(66 340)"><P d="M-3 0V-46H3V0Z" f="l" /><S d="M-24 -40L-14 -72H14L24 -40Z" f="b" /><S d={scallop(-25, -41, 7.140, 7, 5, -45)} f="i" sh={1} /></g>}
    </>
  ),
  things: T,
};
