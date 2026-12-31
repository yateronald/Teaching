// Chapter 13: everybody at the same table, and the cards in the air. The game is complete.
import { Cat, Dog, Swan } from '../beasts';
import { Stag } from '../cards/c05';
import { Giraffe } from '../cards/c07';
import { COUNT } from '../cards/c08';
import { Pan } from '../cards/c10';
import { Hen, Nest } from '../cards/c11';
import { Cake } from '../cards/c12';
import { A, C, F, L, Ty, X } from '../ink';
import { Cloud, Sea } from '../kit';
import { Person, VERNET } from '../people';
import { Worm } from '../worm';

export const SPOTS13: Record<string, [number, number, number, number]> = { a: [-2, 84, 70, 102], b: [74, 116, 52, 70], c: [130, 112, 50, 74], d: [226, 44, 70, 142], e: [180, 116, 50, 70], f: [14, 200, 88, 42] };
/** A card in the air: its letters, or its back. */
const Fly = ({ x, y, r, w, f = 'r', s = 1 }: { x: number; y: number; r: number; w?: string; f?: string; s?: number }) => <A x={x} y={y} r={r} s={s}><X d="M-11 -15.4H11Q13 -15.4 13 -13.4V13.4Q13 15.4 11 15.4H-11Q-13 15.4 -13 13.4V-13.4Q-13 -15.4 -11 -15.4Z" f="w" />{w ? <Ty x={0} y={w.length > 3 ? 3.2 : 4.4} s={w.length > 3 ? 9 : 13} f={f}>{w}</Ty> : <><X d="M-9.4 -11.8H9.4V11.8H-9.4Z" f={f} p="ck" w={0.9} /><X d="M0 -6L5 0L0 6L-5 0Z" f="w" w={0.9} /></>}</A>;
export function S13() {
  return (
    <>
      <F d="M-200 -200H520V170H-200Z" f="bl" /><Sea y={132} /><Cloud x={64} y={52} s={0.9} /><Cloud x={-60} y={30} s={1} /><Cloud x={210} y={92} s={0.7} /><Cloud x={360} y={60} s={1} />
      {/* The flags */}
      <L w={1.8} d="M-200 -30Q-80 40 40 6Q150 -20 230 6Q330 30 520 -20" />{[[-30, 9, 'r'], [2, 14, 'y'], [34, 8, 'g'], [68, 0, 'b'], [102, -4, 'r'], [136, -6, 'y'], [170, -4, 'g'], [204, 0, 'b'], [238, 7, 'r'], [272, 13, 'y'], [306, 15, 'g']].map(([x, y, f]) => <X key={x} d={`M${+x - 11} ${y}L${+x + 11} ${+y}L${x} ${+y + 20}Z`} f={f as string} />)}
      {/* The cards in the air */}
      <Fly x={26} y={48} r={-22} w="vert" f="g" /><Fly x={92} y={56} r={14} /><Fly x={140} y={38} r={-9} w="mer" f="b" /><Fly x={176} y={80} r={24} w="pain" f="od" s={0.9} /><Fly x={208} y={50} r={-16} f="b" /><Fly x={70} y={88} r={36} w="fil" f="v" s={0.84} /><Fly x={-24} y={84} r={12} f="g" /><Fly x={116} y={86} r={-30} f="g" s={0.8} />
      {/* The guests */}
      <A x={264} y={118} s={0.96}><Giraffe long={74} /></A>
      <X d="M2 188Q4 164 26 158L36 168L46 158Q68 164 70 188Z" f="k" /><X d="M26 158L36 186L46 158L36 164Z" f="w" /><A x={36} y={150} s={0.9}><Stag bow /></A>
      <A x={100} y={150} s={0.86}><Person {...VERNET.bruno} face={{ ...VERNET.bruno.face, eyes: 'open', mouth: 'grin' }} /></A>
      <A x={156} y={150} s={0.86}><Person {...(COUNT as object as typeof VERNET.bruno)} /></A>
      <A x={208} y={182} s={0.98}><Swan hi /></A>
      {/* The table */}
      <F d="M-200 186H520V330H-200Z" f="r" p="ck" /><F d="M-200 250H520V330H-200Z" p="h" /><L d="M-200 186H520M-200 250H520" />
      <X d={`M-200 250${Array.from({ length: 30 }, () => 'q12 16 24 0').join('')}V244H-200Z`} f="w" />
      <A x={44} y={222} s={0.8}><Pan /></A><A x={206} y={240} s={0.76}><Cake /></A><A x={262} y={232} s={0.84}><Hen f="w" /></A><A x={262} y={237} s={0.86}><Nest /></A>
      {/* The worm in its glass */}
      <A x={126} y={243} s={1.14}><F d="M-22 2Q0 10 30 2Q20 -2 0 -2Z" p="hh" /><F d="M-20 -58H20L15.6 0Q0 5 -15.6 0Z" f="w" /><F d="M-18 -30Q0 -26 18 -30L15.6 0Q0 5 -15.6 0Z" f="gl" /><C y={-58} r={20} ry={5} f="n" /><A x={1} y={-3} s={0.94}><Worm tail={false} /></A><F d="M4 -27.4L18 -30L15.6 0L3.4 2.6Z" p="h" /><L w={1} d="M-18 -30Q0 -26 18 -30" /><L d="M-20 -58L-15.6 0Q0 5 15.6 0L20 -58M-20 -58Q0 -51 20 -58" /></A>
      <F d="M-200 306H520V520H-200Z" f="od" p="hz" /><L d="M-200 306H520" /><A x={46} y={312} s={0.98}><Cat f="k" /></A><A x={236} y={312} s={0.92} flip><Dog /></A>
    </>
  );
}
