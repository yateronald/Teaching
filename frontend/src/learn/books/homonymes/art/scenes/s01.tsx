// Chapter 1: a green worm goes towards a green glass, on a rainy Sunday.
import { A, C, F, L, Rays, X } from '../ink';
import { C01, Paint, Quill, Tumbler } from '../cards/c01';
import { Wall, Window } from '../kit';
import { Worm } from '../worm';

export const SPOTS01: Record<string, [number, number, number, number]> = { a: [56, 112, 84, 140], b: [160, 84, 106, 168], c: [8, 128, 44, 96], d: [6, 238, 62, 60], e: [118, 256, 76, 42], f: [188, 14, 80, 50] };
export function S01() {
  const Shoe = C01.slipper;
  return (
    <>
      <Wall f="yl" p="n" /><F d="M-200 -200H520V206H-200Z" p="dw" />
      <A x={32} y={12}><Window w={92} h={78} /></A>
      {/* The shelf, and the slipper of the tale */}
      <X d="M176 60H282V66H176Z" f="o" p="hz" /><X d="M188 66L194 77H198V66ZM262 66L268 77H272V66Z" f="o" /><A x={194} y={2} s={0.66}><Shoe /></A>
      {/* The table */}
      <F d="M-200 206H520V520H-200Z" f="w" p="ckr" /><L w={1.6} d="M-200 206H520" />
      {/* The way: an arrow in a pot */}
      <A x={28} y={222}><X d="M-2 -8H2V-66H-2Z" f="o" /><X d="M-19 -88H10L24 -74L10 -60H-19L-12 -74Z" f="r" /><F d="M-15 -68L-12 -74H24L10 -60H-19Z" p="h" /><L l="w" w={2.6} d="M-4 -74H12M6 -80L12 -74L6 -68" /><X d="M-13 -14H13L10 2H-10Z" f="b" p="dw" /></A>
      {/* The glass, much too big for him */}
      <A x={212} y={248} s={2.55} thin={0.62}><F d="M-24 3Q-6 9 26 4Q30 0 20 -1H-20Z" p="hh" /><Tumbler f="g" /><L w={1.4} l="w" d="M-15 -34L-13.4 -10M-2 -8Q0 -9 2 -8M4 -16Q5.4 -17 6.8 -16M-4 -22Q-2.4 -23 -1 -22" /></A>
      <Rays x={158} y={84} r1={4} r2={11} n={8} />
      {/* Monsieur Ver sets off */}
      <F d="M64 248Q100 256 148 246Q130 240 90 240Z" p="hh" /><A x={88} y={246} s={2.06} thin={0.66}><Worm eyes="wide" mouth="smile" /></A>
      <L w={1.6} dash="1 5" d="M14 250Q34 258 52 251" />
      {/* Paint, and a line of a poem */}
      <A x={36} y={292} s={0.98}><Paint /></A>
      <A x={152} y={276} r={-7}><X d="M-30 -14H28L36 16H-24Z" f="w" /><L d="M-20 -7H16M-18 -1H20M-16 5H12" /><L l="r" w={2} d="M-14 11H22" /></A><A x={186} y={283} r={24} s={0.86}><Quill f="b" /></A>
      <C x={92} y={186} r={0} />
    </>
  );
}
