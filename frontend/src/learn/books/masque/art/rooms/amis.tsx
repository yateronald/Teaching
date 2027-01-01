// 12. Dix vrais amis, at five in the morning: things that wear a mask for fun. They take it off, and nothing has changed.
// 110 by 120, standing on y 100.
import type { ReactNode } from 'react';
import { bars, C, O, P, S, star } from '../kit';
import type { RoomArt } from './kit';

const HALF = 'M-24 -4Q-24 -16 -10 -13Q0 -8 10 -13Q24 -16 24 -4Q22 11 9 9Q2 7 0 3Q-2 7 -9 9Q-22 11 -24 -4Z', EYES = 'M-17 -3Q-12 -9 -5 -3Q-11 3 -17 -3ZM17 -3Q12 -9 5 -3Q11 3 17 -3Z';
/** The drawing, and where its face is: x, y, how large. */
const FRIENDS: Record<string, [() => ReactNode, number, number, number]> = {
  orange: [() => <><O x={55} y={64} r={35} f="x" sh={3} /><P d="M55 29A35 35 0 0 1 55 99A44 44 0 0 0 55 29Z" f="d" o={0.7} /><P d="M55 31Q58 16 76 16Q74 30 55 31Z" f="md" />{[[36, 84], [46, 90], [70, 86], [34, 48], [76, 46]].map(([x, y]) => <O key={x} x={x} y={y} r={1.400} f="d" />)}</>, 55, 60, 0.95],
  lampe: [() => <><O x={55} y={44} r={46} f="#ffdf9a" o={0.45} /><S d="M52 66H58V92H52Z" f="d" sh={0} /><S d="M34 92H76V100H34Z" f="d" sh={0} /><S d="M36 16H74L90 68H20Z" f="h" sh={3} /><P d="M55 16H74L90 68H55Z" f="r" /><P d="M20 63H90L91.500 69H18.500Z" f="l" /></>, 55, 45, 0.9],
  tigre: [() => <><path d="M82 92Q104 92 100 66" fill="none" stroke={C.x} strokeWidth="8" strokeLinecap="round" /><path d="M99 74l4 -8" stroke={C.n} strokeWidth="8" /><S d="M26 100Q24 60 55 58Q86 60 84 100Z" f="x" sh={2} /><P d="M44 100Q42 74 55 72Q68 74 66 100Z" f="i" /><P d="M26 82L38 86L26 90ZM84 82L72 86L84 90Z" f="n" /><O x={32} y={18} r={9} f="x" sh={1} /><O x={78} y={18} r={9} f="x" sh={1} /><O x={32} y={18} r={4.500} f="b" /><O x={78} y={18} r={4.500} f="b" /><S d="M24 42Q24 12 55 12Q86 12 86 42Q86 70 55 70Q24 70 24 42Z" f="x" sh={2} /><P d="M50 12H60L55 26ZM36 15L44 14L43 24ZM74 15L66 14L67 24ZM24 46L36 48L25 53ZM86 46L74 48L85 53Z" f="n" /><O x={55} y={58} r={11} ry={9} f="i" /><P d="M50 52H60L55 58Z" f="n" /></>, 55, 38, 0.98],
  cactus: [() => <><S d="M34 76H76L70 100H40Z" f="#c0573a" sh={2} /><P d="M55 76H76L70 100H55Z" f="#8a3a28" /><S d="M31 70H79V78H31Z" f="#e08a5f" sh={1} /><path d="M36 50H24Q18 50 18 42V32M74 46H86Q92 46 92 38V30" fill="none" stroke={C.md} strokeWidth="11" strokeLinecap="round" /><S d="M35 70V32Q35 10 55 10Q75 10 75 32V70Z" f="m" sh={2} /><P d="M55 10Q75 10 75 32V70H55Z" f="md" o={0.75} /><path d="M44 22v5M55 60v5M66 22v5M43 58v5M67 58v5" stroke={C.i} strokeWidth="2" /><P d={star(55, 9, 9, 6, 0.55)} f="b" /><O x={55} y={9} r={3} f="l" /></>, 55, 42, 0.78],
  carotte: [() => <><P d="M55 30Q38 20 40 2Q52 10 55 24Q58 10 70 2Q72 20 55 30Z" f="m" /><P d="M55 28Q50 10 55 -4Q60 10 55 28Z" f="md" /><S d="M32 36Q34 26 55 26Q76 26 78 36Q76 70 55 101Q34 70 32 36Z" f="#f08a3c" sh={3} /><P d="M55 26Q76 26 78 36Q76 70 55 101Z" f="#c9641d" o={0.75} /><path d="M36 66H46M64 74H72M48 86H56" stroke="#c9641d" strokeWidth="2.500" strokeLinecap="round" /></>, 55, 46, 0.86],
  tomate: [() => <><S d="M18 66Q16 34 44 34Q55 38 66 34Q94 34 92 66Q90 100 55 100Q20 100 18 66Z" f="h" sh={3} /><P d="M55 36Q60 37 66 34Q94 34 92 66Q90 100 55 100Q74 70 55 36Z" f="r" o={0.7} /><P d={star(55, 34, 20, 6, 0.32)} f="md" /><path d="M55 34Q54 22 62 16" fill="none" stroke={C.md} strokeWidth="5" strokeLinecap="round" /></>, 55, 66, 0.95],
  piano: [() => <><S d="M14 30Q14 20 24 20H86Q96 20 96 30V88H14Z" f="p" sh={3} /><P d="M55 20H86Q96 20 96 30V88H55Z" f="n" o={0.5} /><S d="M10 64H100V76H10Z" f="i" sh={2} /><P d={[17, 25, 39, 47, 55, 69, 77, 91].map(x => `M${x} 64h5v7h-5Z`).join('')} f="n" /><P d={bars(16, 64, 80, 12, 8, 0.800)} f="n" o={0.4} /><P d="M18 88H26V100H18ZM84 88H92V100H84Z" f="d" /><P d="M22 25H88V27H22Z" f="x" /></>, 55, 45, 0.92],
  dragon: [() => <><S d="M78 92Q106 92 100 66Q98 58 104 52Q92 52 90 64Q90 78 74 78Z" f="md" sh={1} /><S d="M62 54Q84 26 98 34Q90 40 92 46Q84 46 84 54Q76 54 74 64Z" f="h" sh={1} /><S d="M22 100Q24 60 50 56Q82 60 82 100Z" f="m" sh={2} /><P d="M34 100Q36 74 48 72Q62 74 62 100Z" f="ml" /><path d="M36 84H60M35 92H61" stroke={C.m} strokeWidth="2" /><P d="M26 16L32 2L40 14ZM62 14L70 2L76 16Z" f="l" /><S d="M18 40Q18 10 50 10Q82 10 82 40Q82 66 50 66Q18 66 18 40Z" f="m" sh={2} /><P d="M50 10L56 -2L60 11ZM40 10L44 0L48 10Z" f="h" /><O x={42} y={56} r={2.400} f="md" /><O x={58} y={56} r={2.400} f="md" /></>, 50, 36, 0.95],
  pyramide: [() => <><P d="M2 100H108V102H2Z" f="d" /><S d="M55 10L104 100H6Z" f="l" sh={3} /><P d="M55 10L104 100H66Z" f="x" /><path d="M46 27H64M36 45H74M26 63H84M17 81H94M55 27V45M44 45V63M66 45V63M36 63V81M55 63V81M76 63V81M26 81V100M46 81V100M66 81V100M86 81V100" stroke={C.d} strokeWidth="1.500" opacity=".6" /></>, 55, 66, 0.86],
  village: [() => <><P d="M2 100Q30 78 55 84Q84 78 108 100Z" f="m" /><S d="M10 62H42V96H10Z" f="i" sh={1} /><S d="M4 64L26 42L48 64Z" f="r" sh={1} /><P d="M16 72H24V80H16ZM30 72H37V80H30Z" f="y" /><S d="M66 66H102V96H66Z" f="k" sh={1} /><S d="M60 68L84 46L108 68Z" f="h" sh={1} /><P d="M72 76H80V84H72ZM88 76H96V84H88Z" f="y" /><S d="M38 34H72V98H38Z" f="i" sh={2} /><P d="M55 34H72V98H55Z" f="n" o={0.1} /><S d="M34 36L55 0L76 36Z" f="p" sh={2} /><P d="M54 -10H56V2H54ZM50 -7H60V-5H50Z" f="d" /><P d="M48 98V82Q48 76 55 76Q62 76 62 82V98Z" f="d" /></>, 55, 54, 0.66],
};
const Face = ({ x, y, s }: { x: number; y: number; s: number }) => <g transform={`translate(${x} ${y}) scale(${s})`}><O x={-10} y={-3} r={5} f="#fff" /><O x={10} y={-3} r={5} f="#fff" /><O x={-9} y={-3} r={2.600} f="n" /><O x={11} y={-3} r={2.600} f="n" /><path d="M-7 8Q0 15 7 8" fill="none" stroke={C.n} strokeWidth="2.600" strokeLinecap="round" /></g>;
const Mask = ({ x, y, s, f, g }: { x: number; y: number; s: number; f: string; g: string }) => <g transform={`translate(${x} ${y}) scale(${s})`}><S d={HALF} f={f} sh={3} /><P d={EYES} f="i" /><O x={-10} y={-3} r={2.600} f="n" /><O x={12} y={-3} r={2.600} f="n" /><P d={star(0, -12, 6, 5)} f={g} /></g>;
const COLORS = [['p', 'l'], ['y', 'i'], ['z', 'p'], ['h', 'l'], ['p', 'b'], ['y', 'l'], ['h', 'i'], ['p', 'x'], ['z', 'h'], ['h', 'l']];
export const IDS = Object.keys(FRIENDS);
export const Friend = ({ id, masked }: { id: string; masked?: boolean }) => { const [D, x, y, s] = FRIENDS[id], c = COLORS[IDS.indexOf(id)]; return <><D />{masked ? <Mask x={x} y={y} s={s} f={c[0]} g={c[1]} /> : <Face x={x} y={y} s={s} />}</>; };
const spots: [number, number, number, number][] = [[34, 76, 132, 144], [234, 76, 132, 144], [434, 76, 132, 144], [128, 246, 132, 144], [340, 246, 132, 144]];
export const AMIS: RoomArt = {
  box: [600, 410], view: '0 -12 110 120', at: [spots, spots],
  back: side => (
    <>
      <P d="M-10 -10H610V424H-10Z" f="#e98a93" /><P d={bars(-10, -10, 620, 240, 38, 17)} f="#f09ba1" />
      {/* The first light, through a window that one does not see */}
      <P d={side ? 'M-10 40L250 -10H470L-10 230Z' : 'M130 -10H350L610 200V330Z'} f="#ffd9b0" o={0.55} />
      <S d="M-10 205H610V219H-10Z" f="#8a4a2e" sh={5} /><P d="M-10 205H610V209H-10Z" f="#c0744a" /><P d="M40 219H54L47 238ZM300 219H314L307 238ZM546 219H560L553 238Z" f="#6b3420" />
      <S d="M-10 374H610V424H-10Z" f="#fff4e6" sh={0} /><P d="M-10 374H610V379H-10Z" f="#ffd9b0" /><P d={bars(4, 392, 610, 40, 40, 20)} f="#f7b9ae" o={0.6} />
      {side ? <><S d="M22 332H72V366Q72 374 62 374H32Q22 374 22 366Z" f="#fff" sh={0} /><path d="M72 340Q88 340 86 352Q84 364 70 362" fill="none" stroke="#fff" strokeWidth="6" /><P d="M22 346H72V350H22Z" f="h" /><path d="M38 324q-6 -7 0 -14q6 -6 0 -13M54 324q-6 -7 0 -14q6 -6 0 -13" fill="none" stroke="#fff" strokeWidth="3.500" strokeLinecap="round" opacity=".8" /></> : <><S d="M508 374Q500 340 528 334Q560 328 580 346Q592 356 588 374Q572 358 552 362Q528 362 508 374Z" f="x" sh={0} /><path d="M530 335Q526 350 534 362M556 332Q554 348 558 361M576 343Q574 352 578 364" fill="none" stroke={C.d} strokeWidth="3" /></>}
    </>
  ),
  things: Object.fromEntries(IDS.map(id => [id, { a: () => <Friend id={id} masked />, b: () => <Friend id={id} /> }])),
};
