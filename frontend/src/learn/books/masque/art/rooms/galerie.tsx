// 8. La galerie des demi-masques: ten medallions with two pictures each. In silver, the word is a friend;
// in pink, it wears its mask. 100 by 124.
import type { ReactNode } from 'react';
import { Folk, FolkHead, type FolkProps } from '../folk';
import { At, bars, C, Clip, dots, O, P, S, star } from '../kit';
import { Tag } from '../letters';
import { Car } from '../bands/kit';
import type { RoomArt } from './kit';

const Bust = ({ x = 50, y = 50, s = 0.5, flip, ...f }: { x?: number; y?: number; s?: number; flip?: boolean } & FolkProps) => <At x={x} y={y + 272 * s} s={s} flip={flip}><Folk legs={false} {...f} /></At>;
const Ground = ({ f = 'k', y = 88 }: { f?: string; y?: number }) => <P d={`M0 ${y}H100V124H0Z`} f={f} />;
const Note = ({ x, y, f = 'p', s = 1 }: { x: number; y: number; f?: string; s?: number }) => <g transform={`translate(${x} ${y}) scale(${s})`}><O x={0} y={0} r={4} ry={3} f={f} /><P d="M2.500 0V-14L10 -11V-7L4 -10V0Z" f={f} /></g>;
const OVAL = 'M50 9C78 9 93 34 93 62S78 115 50 115S7 90 7 62S22 9 50 9Z';
/** [ground, the friend], [ground, the mask] */
const PICS: Record<string, [[string, () => ReactNode], [string, () => ReactNode]]> = {
  important: [
    ['#cfdbe6', () => <><S d="M22 40H78V84H22Z" f="i" sh={2} /><path d="M22 40L50 64L78 40" fill="none" stroke={C.k} strokeWidth="2" /><O x={50} y={64} r={10} f="r" sh={1.500} /><P d="M48.500 58H51.500L51 66H49ZM48.500 68H51.500V70.500H48.500Z" f="i" /><P d={star(30, 28, 4, 5) + star(50, 23, 5, 5) + star(70, 28, 4, 5)} f="x" /></>],
    ['#ffd0dc', () => <><Ground f="w" y={90} />{[[24, 5], [39, 8], [54, 11], [69, 7]].map(([x, n]) => Array.from({ length: n }, (_, i) => <g key={`${x}${i}`}><P d={`M${x} ${92 - i * 5}h14v5h-14Z`} f={i % 2 ? 'x' : 'l'} /><P d={`M${x} ${92 - i * 5}h14v1h-14Z`} f="#fff3c4" /></g>))}<At x={46} y={98} s={0.13}><Folk skin="d" hair="crop" top="m" low="p" low2="n" look="oh" l={[[-48, -210], [-60, -260]]} r={[[48, -210], [60, -260]]} lh="open" rh="open" /></At></>],
  ],
  experience: [
    ['#cfdbe6', () => <><P d="M14 88H86V94H14Z" f="x" /><P d="M14 94H86V124H14Z" f="d" /><Bust x={48} y={46} s={0.46} skin="c" hair="bald" hc="i" top="y" look="calm" l={[[-42, -196], [-8, -164]]} r={[[44, -196], [16, -158]]} lh="hold" rh="hold"><P d="M-20 -200H20L24 -130H-24Z" f="d" /></Bust><g transform="translate(50 88)"><S d="M-10 0Q-14 -16 -5 -20V-25H5V-20Q14 -16 10 0Z" f="h" sh={1} /><P d="M-9 -8H9V-5H-9Z" f="l" /></g><P d={star(80, 34, 4, 5) + star(20, 34, 4, 5)} f="x" /></>],
    ['#ffd0dc', () => <><P d="M12 88H88V94H12Z" f="p" /><Bust x={36} y={46} s={0.42} skin="b" hair="curly" hc="k" top="i" look="oh" l={[[-40, -192], [-24, -154]]} r={[[46, -206], [70, -206]]} rh="hold"><path d="M-15 -277a6 6 0 1 0 12 0a6 6 0 1 0 -12 0M3 -277a6 6 0 1 0 12 0a6 6 0 1 0 -12 0M-3 -277H3" fill="none" stroke={C.n} strokeWidth="2.600" /></Bust><S d="M64 50H76V64L88 88H52L64 64Z" f="#d5edf2" sh={1.500} /><P d="M59.500 74H80.500L88 88H52Z" f="m" /><P d="M62 47H78V51H62Z" f="ml" /><O x={70} y={40} r={4} f="m" /><O x={77} y={30} r={5.500} f="m" /><O x={67} y={24} r={3} f="m" /><O x={66} y={80} r={2} f="ml" /><O x={74} y={83} r={1.600} f="ml" /></>],
  ],
  histoire: [
    ['#cfdbe6', () => <><Ground f="#8ea2b8" y={90} /><S d="M22 90V48H30V90ZM36 90V48H44V90ZM56 90V48H64V90ZM70 90V48H78V90Z" f="i" sh={1} /><S d="M16 48V42H84V48Z" f="i" sh={1} /><P d="M14 42L50 24L86 42Z" f="i" /><P d="M50 24L86 42H50Z" f="k" /><P d="M12 90H88V95H12ZM8 95H92V101H8Z" f="k" /><Tag t="1789" x={50} y={31} h={8} f={C.w} /></>],
    ['#3a1f4c', () => <><P d={star(24, 30, 3, 5) + star(76, 26, 4, 5) + star(66, 42, 2.500, 5) + star(34, 46, 2, 5)} f="l" /><P d="M34 74V54L40 58V50H46V56H54V46H60V56L66 54V74Z" f="b" /><P d="M43 74V65a5 5 0 0 1 10 0V74Z" f="w" /><P d="M57 46L58 38L67 41L58 43Z" f="l" /><S d="M14 96Q32 82 50 92Q68 82 86 96V74Q68 62 50 72Q32 62 14 74Z" f="i" sh={2} /><P d="M50 72Q68 62 86 74V96Q68 82 50 92Z" f="n" o={0.12} /><P d="M20 78Q32 70 44 76V78.500Q32 72.500 20 80.500ZM20 84Q32 76 44 82V84.500Q32 78.500 20 86.500ZM56 76Q68 70 80 78V80.500Q68 72.500 56 78.500ZM56 82Q68 76 80 84V86.500Q68 78.500 56 84.500Z" f="k" /></>],
  ],
  figure: [
    ['#cfdbe6', () => <><S d="M18 88L38 46L58 88Z" f="h" sh={2} /><S d="M50 34H78V62H50Z" f="y" sh={2} /><O x={68} y={82} r={14} f="l" sh={2} /><path d="M20 26L80 26M24 22V30M76 22V30" stroke={C.p} strokeWidth="1.800" /></>],
    ['#ffd0dc', () => <><At x={50} y={62} s={1.05}><FolkHead skin="a" hair="tail" hc="d" look="shut" /></At><g>{[[34, 70, 9], [44, 78, 8], [56, 78, 9], [66, 70, 8], [38, 60, 5], [63, 59, 5]].map(([x, y, r]) => <g key={`${x}${y}`}><O x={x} y={y} r={r} f="#fff" /><O x={x - r * 0.3} y={y - r * 0.3} r={r * 0.3} f="z" o={0.5} /></g>)}</g><path d="M14 108Q22 88 32 78M86 108Q78 88 68 78" fill="none" stroke="#f7c9a6" strokeWidth="11" strokeLinecap="round" /><O x={78} y={34} r={4} f="#fff" /><O x={85} y={44} r={2.600} f="#fff" /><O x={20} y={40} r={3} f="#fff" /></>],
  ],
  direction: [
    ['#cfdbe6', () => <><Ground f="#8ea2b8" /><P d="M47 26H53V94H47Z" f="d" /><S d="M36 32H70L80 40L70 48H36Z" f="h" sh={1.500} /><S d="M64 52H30L20 60L30 68H64Z" f="l" sh={1.500} /><P d="M42 38H66V42H42ZM36 58H58V62H36Z" f="i" /><O x={50} y={25} r={4} f="d" /></>],
    ['#ffd0dc', () => <><S d="M24 26H76V104H24Z" f="w" sh={0} /><P d="M29 31H71V104H29Z" f="r" /><P d="M35 58H65V98H35Z" f="w" /><S d="M32 36H68V50H32Z" f="l" sh={1.500} /><Tag t="DIRECTION" x={50} y={39.500} h={7} f={C.p} /><O x={65} y={72} r={2.600} f="l" /><P d="M12 102H88V124H12Z" f="p" /><At x={84} y={104} s={0.17}><Folk skin="b" hair="crop" top="z" look="oh" l={[[-40, -200], [-20, -180]]} lh="hold" r={[[38, -190], [28, -150]]} /></At></>],
  ],
  ancien: [
    ['#cfdbe6', () => <><P d="M18 92H82V98H18Z" f="k" /><S d="M40 30H60V35Q58 42 66 50Q76 62 66 78Q60 88 60 92H40Q40 88 34 78Q24 62 34 50Q42 42 40 35Z" f="x" sh={2} /><P d="M50 30H60V35Q58 42 66 50Q76 62 66 78Q60 88 60 92H50Z" f="n" o={0.18} /><path d="M40 36Q26 36 32 52M60 36Q74 36 68 52" fill="none" stroke={C.x} strokeWidth="3.600" /><P d="M30 60H70V74H30Z" f="p" /><path d="M31 70l3 -6h4v4h4v-4h4v4h4v-4h4v4h4v-4h4v4h4v-3" fill="none" stroke={C.l} strokeWidth="1.600" /></>],
    ['#ffd0dc', () => <><Bust y={50} s={0.52} skin="a" hair="bald" hc="i" top="n" coat look="sad" scarf="i" /><g transform="translate(50 88) rotate(-14)"><S d="M-52 -9H52V9H-52Z" f="h" sh={1.500} /><Tag t="EX-PATRON" x={0} y={-6} h={12} f={C.i} /></g></>],
  ],
  populaire: [
    ['#2f3b52', () => <><P d="M50 10L20 124H80Z" f="l" o={0.25} /><Bust y={42} s={0.36} skin="d" hair="curly" top="h" look="oh" l={[[-36, -214], [-2, -238]]} lh="hold" r={[[52, -228], [70, -270]]} rh="open" /><P d="M41 45L47 42L49 46L43 49Z" f="k" />{[14, 27, 40, 53, 66, 79].map((x, i) => <g key={x}><O x={x + 4} y={100 + (i % 2) * 4} r={6} f="n" /><path d={`M${x - 2} 116L${x - 4 + (i % 3) * 3} ${86 + (i % 2) * 5}M${x + 10} 116L${x + 11 - (i % 2) * 3} ${88 - (i % 3) * 3}`} stroke={C.n} strokeWidth="3.600" strokeLinecap="round" /></g>)}</>],
    ['#ffd9a0', () => <><Ground f="k" y={96} /><S d="M12 98V44H42V98Z" f="r" sh={0} /><S d="M58 98V34H90V98Z" f="w" sh={0} /><P d="M12 44H42V47H12ZM58 34H90V37H58Z" f="n" o={0.3} /><P d="M17 51h7v9h-7ZM30 51h7v9h-7ZM17 66h7v9h-7ZM30 66h7v9h-7ZM64 42h7v9h-7ZM77 42h7v9h-7ZM64 58h7v9h-7ZM77 58h7v9h-7ZM64 74h7v9h-7Z" f="l" /><path d="M42 50Q50 56 58 48M42 64Q50 71 58 62" fill="none" stroke={C.d} strokeWidth="1" /><P d="M44 53h5v8h-5Z" f="i" /><P d="M51 52h5v6h-5Z" f="h" /><P d="M44 67h4v9h-4ZM50 67h6v7h-6Z" f="m" /><At x={36} y={106} s={0.13}><Folk skin="c" hair="long" hc="y" top="m" skirt="p" /></At><At x={50} y={107} s={0.13}><Folk skin="a" hair="crop" top="y" /></At><At x={66} y={106} s={0.13}><Folk skin="b" hair="bun" top="l" low="p" /></At></>],
  ],
  grave: [
    ['#cfdbe6', () => <><Ground f="#8ea2b8" /><S d="M16 44H60V84H16Z" f="#fff" sh={0} /><S d="M60 54H74L84 68V84H60Z" f="#fff" sh={0} /><P d="M64 58H72L79 68H64Z" f="z" /><P d="M16 74H84V78H16Z" f="r" /><P d="M34 50H42V56H48V64H42V70H34V64H28V56H34Z" f="r" /><S d="M40 38H50V44H40Z" f="h" sh={0} /><P d={star(45, 34, 9, 8, 0.4)} f="h" o={0.6} /><O x={30} y={86} r={7} f="n" /><O x={72} y={86} r={7} f="n" /><O x={30} y={86} r={3} f="k" /><O x={72} y={86} r={3} f="k" /></>],
    ['#ffd0dc', () => <><Bust x={36} y={48} s={0.5} skin="c" hair="crop" top="n" coat look="oh" scarf="i" l={[[-40, -196], [-20, -160]]} r={[[42, -196], [28, -158]]} />{[[58, 40, 0.8], [68, 56, 1], [77, 76, 1.250]].map(([x, y, s]) => <Note key={x} x={x} y={y} s={s} f="w" />)}<path d="M84 34V92M84 92l-4 -6M84 92l4 -6" fill="none" stroke={C.r} strokeWidth="2.600" /></>],
  ],
  circulation: [
    ['#cfdbe6', () => <><S d="M50 88Q22 66 24 48Q28 34 40 38Q48 41 50 50Q52 41 60 38Q72 34 76 48Q78 66 50 88Z" f="h" sh={2} /><P d="M50 50Q52 41 60 38Q72 34 76 48Q78 66 50 88Z" f="r" /><path d="M18 62A33 33 0 0 1 40 28M82 62A33 33 0 0 1 60 95" fill="none" stroke={C.y} strokeWidth="4.500" strokeLinecap="round" /><P d="M38 21L48 27L39 34ZM62 102L52 96L61 89Z" f="y" /></>],
    ['#ffd0dc', () => <><P d="M0 52H100V124H0Z" f="q" /><P d="M0 72H100V73.500H0ZM0 94H100V95.500H0Z" f="b" />{[[28, 68, 'l'], [70, 70, 'm'], [16, 90, 'i'], [56, 92, 'h'], [88, 90, 'z'], [36, 112, 'x'], [78, 112, 'r']].map(([x, y, f]) => <At key={`${x}${y}`} x={x as number} y={y as number} s={0.34}><Car f={f as string} g="n" /></At>)}<g transform="translate(76 36)"><P d="M-1.500 0H1.500V22H-1.500Z" f="n" /><S d="M-6 -20H6V4H-6Z" f="n" sh={0} /><O y={-14} r={3.400} f="r" /><O y={-7} r={3.400} f="d" /><O y={0} r={3.400} f="md" /></g></>],
  ],
  correspondance: [
    ['#cfdbe6', () => <>{[0, 1, 2, 3].map(i => <g key={i} transform={`translate(${48 + (i % 2) * 3} ${84 - i * 9}) rotate(${i % 2 ? 3 : -3})`}><S d="M-28 0L-20 -13H24L30 0Z" f={['i', 'c', 'i', 'ml'][i]} sh={2} /></g>)}<S d="M20 56L30 36H72L80 56Z" f="i" sh={1} /><path d="M20 56L50 48L80 56M30 36L50 48L72 36" fill="none" stroke={C.k} strokeWidth="1.600" /><P d="M46 34H54V90H46Z" f="h" /><path d="M50 34Q36 20 34 30Q36 38 50 34Q64 20 66 30Q64 38 50 34Z" fill={C.h} stroke={C.w} strokeWidth="1.200" /></>],
    ['#ffd0dc', () => <><P d="M0 90H100V124H0Z" f="q" /><P d="M0 90H100V93H0Z" f="l" /><S d="M52 44H104V86H52Q46 86 48 78Q48 48 52 44Z" f="y" sh={0} /><P d="M52 52H66V66H50ZM72 52H86V66H72Z" f="l" /><P d="M48 74H104V77H48Z" f="i" /><P d={bars(6, 50, 34, 1.500, 40, 26) + 'M10 60H34V61.500H10ZM4 70H30V71.500H4Z'} f="w" o={0.5} /><At x={30} y={112} s={0.235} flip><Folk skin="b" hair="long" hc="d" top="r" coat low="n" low2="n" look="oh" l={[[-48, -214], [-66, -256]]} lh="open" r={[[42, -188], [44, -140]]} rh="hold"><S d="M22 -138H66V-92H22Z" f="x" /></Folk></At></>],
  ],
};
/** One of the two pictures in its frame. */
export const Medal = ({ of }: { of: string }) => {
  const [id, k] = of.split('.'), [bg, Pic] = PICS[id][k === 'b' ? 1 : 0], rim = k === 'b' ? ['#ff97b0', '#c2245f', '#ffd0dc'] : ['#c9d6e4', '#7e93ab', '#f2f7fb'];
  return (
    <>
      <path d="M50 1C84 1 101 31 101 62S84 123 50 123S-1 93 -1 62S16 1 50 1Z" fill={C.n} opacity=".35" transform="translate(0 4)" /><path d="M50 1C84 1 101 31 101 62S84 123 50 123S-1 93 -1 62S16 1 50 1Z" fill={rim[0]} /><path d="M50 1C84 1 101 31 101 62S84 123 50 123Z" fill={rim[1]} opacity=".35" /><path d="M50 5C81 5 97 33 97 62S81 119 50 119S3 91 3 62S19 5 50 5Z" fill="none" stroke={rim[1]} strokeWidth="1.500" />
      <P d={OVAL} f={bg} /><Clip d={OVAL}><Pic /><path d="M50 9C78 9 93 34 93 62S78 115 50 115S7 90 7 62S22 9 50 9Z" fill="none" stroke={C.n} strokeOpacity=".25" strokeWidth="5" /></Clip>
      {k === 'b' ? <g transform="translate(50 3) scale(.5)"><S d="M0 -8Q12 -20 28 -16Q42 -12 36 4Q30 16 14 12Q4 10 0 4Q-4 10 -14 12Q-30 16 -36 4Q-42 -12 -28 -16Q-12 -20 0 -8Z" f="h" sh={2} /><P d="M8 -4Q16 -11 26 -4Q18 5 8 -4ZM-8 -4Q-16 -11 -26 -4Q-18 5 -8 -4Z" f="n" /></g> : <g transform="translate(50 3)"><S d="M-9 3Q-12 -7 0 -9Q12 -7 9 3Q0 7 -9 3Z" f="#f2f7fb" sh={1} /><P d={star(0, -2, 4, 5)} f="#7e93ab" /></g>}
    </>
  );
};
const spots: [number, number, number, number][][] = [
  [[14, 56, 134, 166], [234, 56, 134, 166], [452, 56, 134, 166], [124, 210, 134, 166], [342, 210, 134, 166]],
  [[14, 56, 134, 166], [234, 56, 134, 166], [452, 56, 134, 166], [124, 210, 134, 166], [342, 210, 134, 166]],
];
export const GALERIE: RoomArt = {
  box: [600, 396], view: '-3 -3 106 131', at: spots,
  back: side => (
    <>
      <P d="M-10 -10H610V410H-10Z" f="#3d4c66" /><P d={dots(0, 60, 610, 330, 34, 2.200)} f="#4c5d7a" />
      <P d={side ? 'M-10 60L250 410H60L-10 320ZM-10 -10H120L430 410H300L-10 0Z' : 'M610 60L350 410H540L610 320ZM610 -10H480L170 410H300L610 0Z'} f="#b9cbe0" o={0.14} /><P d="M-10 384H610V410H-10Z" f="#222c40" /><P d="M-10 384H610V387H-10Z" f="#c9d6e4" />
      {spots[side].map(([x, y, w], i) => <path key={i} d={`M${x + w / 2} 40V${y + 4}`} stroke="#c9d6e4" strokeWidth="1.600" opacity=".7" />)}
    </>
  ),
  things: Object.fromEntries(Object.keys(PICS).map(id => [id, { a: () => <Medal of={`${id}.a`} />, b: () => <Medal of={`${id}.b`} /> }])),
};
