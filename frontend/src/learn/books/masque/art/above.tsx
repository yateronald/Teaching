// The ballroom is seen from the ceiling: skirts are wheels, and heads are buttons. Everybody looks up the page (−y).
import type { ReactNode } from 'react';
import { At, C, Clip, Fan, O, P, S, scales, SKIN, star, Sym, type Skin } from './kit';

const n1 = (v: number) => Math.round(v * 10) / 10;
const at = (a: number, r: number) => `${n1(r * Math.cos(a))} ${n1(r * Math.sin(a))}`;
/** Every second pleat of a round skirt; `twist` makes it turn. */
export const pleats = (r: number, n: number, twist = 0.3, r0 = 0, share = 0.5) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI, b = a + (share * 2 * Math.PI) / n; return `M${at(a, r0)}Q${at(a + twist * 0.25, (r + r0) / 2)} ${at(a + twist, r)}L${at(b + twist, r)}Q${at(b + twist * 0.25, (r + r0) / 2)} ${at(b, r0)}Z`; }).join('');
/** Its edge: a circle with a wave at every pleat. */
export const wheel = (r: number, n: number, turn = 0) => { const p = Array.from({ length: n + 1 }, (_, i) => at((i / n) * 2 * Math.PI + turn, r)), q = n1((Math.PI * r) / n); return `M${p[0]}${p.slice(1).map(x => `A${q} ${q} 0 0 1 ${x}`).join('')}Z`; };
export interface SkirtLook { f?: string; g?: string; h?: string; n?: number; twist?: number; pat?: ReactNode }
export const Skirt = ({ r = 62, f = 'h', g = 'r', h = 'b', n = 20, twist = 0.35, pat }: SkirtLook & { r?: number }) => (
  <><P d={wheel(r, n, twist)} f="n" o={0.3} t="translate(7 12)" /><P d={wheel(r, n, twist)} f={h} /><P d={wheel(r * 0.95, n, twist)} f={f} /><P d={pleats(r * 0.95, n, twist)} f={g} />{pat}</>
);
const Hair = ({ f, bun }: { f: string; bun?: boolean }) => <><O x={1.500} y={3} r={12.500} f="n" o={0.35} />{bun && <O x={0} y={10} r={7} f={f} />}<O r={12} f={f} /><P d="M0 -12A12 12 0 0 1 0 12Z" f="n" o={0.2} />{bun && <O x={0} y={10} r={3} f="n" o={0.25} />}</>;

/* ── The heads of the guests, from above ── */
export const TOPS: Record<string, () => ReactNode> = {
  hibou: () => <><O x={2} y={3} r={15} f="n" o={0.3} /><P d="M-13 -4L-21 -17L-6 -13ZM13 -4L21 -17L6 -13Z" f="d" /><O r={15} f="d" /><P d="M0 -15A15 15 0 0 1 0 15Z" f="n" o={0.18} /><O x={-6.500} y={-12} r={5} f="l" /><O x={6.500} y={-12} r={5} f="l" /><O x={-6.500} y={-13.500} r={2} f="n" /><O x={6.500} y={-13.500} r={2} f="n" /><P d="M-3 -15L0 -23L3 -15Z" f="i" /></>,
  zebre: () => <><P d="M-10 14Q-15 -2 -8 -14Q-8 -28 0 -29Q8 -28 8 -14Q15 -2 10 14Z" f="n" o={0.3} t="translate(3 4)" /><P d="M-9 4L-17 -3L-8 -6ZM9 4L17 -3L8 -6Z" f="n" /><P d="M-10 14Q-15 -2 -8 -14Q-8 -28 0 -29Q8 -28 8 -14Q15 -2 10 14Z" f="i" /><P d="M-12 3L-3 1V-2L-12 -2ZM12 3L3 1V-2L12 -2ZM-9 -9L-2 -7V-10L-8 -13ZM9 -9L2 -7V-10L8 -13ZM-11 11L-3 7V4L-12 7ZM11 11L3 7V4L12 7Z" f="n" /><P d="M-2.500 16V-6H2.500V16Z" f="n" /><P d="M-7 -19Q-7 -29 0 -29Q7 -29 7 -19Q0 -15 -7 -19Z" f="n" /></>,
  renard: () => <><P d="M-16 6L0 -26L16 6Q0 17 -16 6Z" f="n" o={0.3} t="translate(3 4)" /><P d="M-14 2L-20 -12L-5 -8ZM14 2L20 -12L5 -8Z" f="d" /><P d="M-16 6L0 -26L16 6Q0 17 -16 6Z" f="x" /><P d="M0 -26L16 6Q8 12 0 12Z" f="d" o={0.6} /><P d="M-16 6L-5 -15L-3 2ZM16 6L5 -15L3 2Z" f="i" /><O y={-24} r={3.500} f="n" /></>,
  coq: () => <><g transform="translate(0 16)"><Fan n={7} a={130} b={230} l={34} w={9} f={['md', 'y', 'w']} /></g><O x={2} y={3} r={13} f="n" o={0.3} /><P d="M-4 -11L0 -22L4 -11Z" f="l" /><O r={13} f="i" /><path d="M0 -13q6 4 0 8q-6 4 0 8q6 4 0 9" fill="none" stroke={C.r} strokeWidth="5" strokeLinecap="round" /></>,
  lune: () => <><O r={20} f="n" o={0.25} x={2} y={3} /><P d="M-19 6A20 20 0 1 1 19 6A15 15 0 1 0 -19 6Z" f="l" /><O y={4} r={11} f="z" /><P d={star(0, 4, 6, 5)} f="i" /></>,
  theiere: () => <><P d="M-4 -14L-3 -28H5L5 -14Z" f="i" /><path d="M-7 15Q-9 31 0 31Q9 31 7 15" fill="none" stroke={C.i} strokeWidth="4.500" /><O x={2} y={4} r={19} f="n" o={0.3} /><O r={18.500} f="i" /><P d={star(-10, -8, 4, 5) + star(11, 7, 4, 5) + star(-8, 11, 3, 5)} f="y" /><O r={11.500} f="y" /><O r={9.500} f="z" /><O r={4} f="r" sh={1.500} /></>,
  citron: () => <><P d="M0 -23Q4 -19 9 -15Q17 -8 16 1Q15 12 7 16L0 22L-7 16Q-15 12 -16 1Q-17 -8 -9 -15Q-4 -19 0 -23Z" f="n" o={0.3} t="translate(3 4)" /><P d="M0 -23Q4 -19 9 -15Q17 -8 16 1Q15 12 7 16L0 22L-7 16Q-15 12 -16 1Q-17 -8 -9 -15Q-4 -19 0 -23Z" f="l" /><P d="M0 -23Q4 -19 9 -15Q17 -8 16 1Q15 12 7 16L0 22Z" f="x" o={0.55} /><P d="M0 14Q12 6 20 14Q12 24 0 14Z" f="md" /></>,
  carpe: () => { const B = 'M0 -27Q15 -20 15 -2Q14 16 5 23L12 36L0 31L-12 36L-5 23Q-14 16 -15 -2Q-15 -20 0 -27Z'; return <><P d={B} f="n" o={0.3} t="translate(3 5)" /><P d="M-14 0L-24 10L-12 11ZM14 0L24 10L12 11Z" f="w" /><P d={B} f="h" /><Clip d={B}><P d="M-20 -30H20V-8Q0 -2 -20 -8Z" f="b" /><P d={scales(-18, -4, 36, 40, 8, 1.4)} f="w" /><P d="M0 -30H20V40H0Z" f="n" o={0.16} /></Clip><P d="M-2 -6Q0 -10 2 -6L3 22L0 27L-3 22Z" f="w" /><Sym><O x={12} y={-13} r={5} f="i" /><O x={13.500} y={-14} r={2.600} f="n" /></Sym><path d="M-4 -25Q-14 -30 -16 -22M4 -25Q14 -30 16 -22" fill="none" stroke={C.w} strokeWidth="2" strokeLinecap="round" /></>; },
  olive: () => <><O x={2} y={3} r={15} f="n" o={0.3} /><P d="M-15 6Q-18 -15 0 -15Q18 -15 15 6L12 13Q0 17 -12 13Z" f="n" /><P d="M2 -14Q-9 -10 -10 4L-7 5Q-5 -7 4 -12Z" f="y" /><P d="M8 -18L12 -20L16 8L13 9Z" f="h" /></>,
  barnabe: () => <><O x={2} y={3} r={14} f="n" o={0.3} /><Sym><P d="M10 -6L19 -9L17 -2L22 2L16 5L17 12L8 11Z" f="i" /></Sym><O r={13} f={SKIN.a[0]} /><P d="M0 -13A13 13 0 0 1 0 13Z" f={SKIN.a[1]} /><O x={-4} y={-4} r={3.500} f="#fff" o={0.55} /></>,
};
export const Tails = ({ f = 'n', g = 'p' }: { f?: string; g?: string }) => <><P d="M-27 0Q-26 -12 0 -13Q26 -12 27 0Q24 10 10 11L15 37L2 15H-2L-15 37L-10 11Q-24 10 -27 0Z" f="n" o={0.3} t="translate(4 6)" /><P d="M-27 0Q-26 -12 0 -13Q26 -12 27 0Q24 10 10 11L15 37L2 15H-2L-15 37L-10 11Q-24 10 -27 0Z" f={f} /><P d="M0 -13Q26 -12 27 0Q24 10 10 11L15 37L2 15H0Z" f={g} /></>;
/** Someone alone, from above. */
export const Alone = ({ x, y, r = 0, s = 1, who, f, g, l = [[-34, -12], [-20, -30]], h = [[34, -12], [20, -30]], glove = 'i', children }: { x: number; y: number; r?: number; s?: number; who?: string; f?: string; g?: string; l?: number[][]; h?: number[][]; glove?: string; children?: ReactNode }) => {
  const T = who ? TOPS[who] : null, d = (k: number, e: number[][]) => `M${k * 22} -1Q${e[0]} ${e[1]}`;
  return <At x={x} y={y} r={r} s={s}><Tails f={f} g={g} /><path d={d(-1, l) + d(1, h)} fill="none" stroke={f && f in C ? C[f as 'n'] : f ?? C.n} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" /><O x={l[1][0]} y={l[1][1]} r={5} f={glove} /><O x={h[1][0]} y={h[1][1]} r={5} f={glove} />{children}{T ? <T /> : <Hair f="d" />}</At>;
};
export interface CoupleProps extends SkirtLook { x: number; y: number; s?: number; r?: number; her?: string; him?: string; hair?: string; hat?: string; skin?: Skin; skin2?: Skin; coat?: string; coat2?: string; bodice?: string; size?: number }
/** A couple in a waltz: his back is at the top, and her skirt follows her. */
export const Couple = ({ x, y, s = 1, r = 0, her, him, hair = 'd', hat = 'n', skin = 'b', skin2 = 'a', coat = 'n', coat2 = 'p', bodice, size = 62, ...skirt }: CoupleProps) => {
  const Her = her ? TOPS[her] : null, Him = him ? TOPS[him] : null, top = bodice ?? skirt.g ?? 'r';
  return (
    <At x={x} y={y} s={s} r={r}>
      <g transform="translate(-4 24)"><Skirt r={size} {...skirt} /></g>
      <g transform="translate(0 -36) rotate(180)"><Tails f={coat} g={coat2} /></g>
      <path d="M22 -34Q50 -36 52 -16" fill="none" stroke={coat in C ? C[coat as 'n'] : coat} strokeWidth="10" strokeLinecap="round" /><path d="M-22 -34Q-40 -20 -22 2" fill="none" stroke={coat in C ? C[coat as 'n'] : coat} strokeWidth="10" strokeLinecap="round" /><O x={-19} y={4} r={5} f="i" />
      <path d="M17 2Q40 4 50 -12" fill="none" stroke={SKIN[skin][0]} strokeWidth="8" strokeLinecap="round" /><path d="M-15 0Q-26 -14 -20 -30" fill="none" stroke={SKIN[skin][0]} strokeWidth="8" strokeLinecap="round" /><O x={52} y={-14} r={6} f={SKIN[skin2][0]} />
      <P d="M-20 3Q-18 -9 0 -10Q18 -9 20 3Q16 15 0 16Q-16 15 -20 3Z" f="n" o={0.3} t="translate(3 4)" /><P d="M-20 3Q-18 -9 0 -10Q18 -9 20 3Q16 15 0 16Q-16 15 -20 3Z" f={top} /><P d="M0 -10Q18 -9 20 3Q16 15 0 16Z" f="n" o={0.18} />
      <g transform="translate(0 2)">{Her ? <Her /> : <Hair f={hair} bun />}</g><g transform="translate(0 -36) rotate(180)">{Him ? <Him /> : <Hair f={hat} />}</g>
    </At>
  );
};
/** A thief with wings, and what it throws on the floor. */
export const Flying = ({ x, y, s = 1, r = 0 }: { x: number; y: number; s?: number; r?: number }) => {
  const W = 'M0 -10Q18 -26 44 -22L62 -10L54 -8L58 2L46 2L46 10L30 8Q12 12 4 14L3 26L6 62L0 66L-6 62L-3 26L-4 14Q-12 12 -30 8L-46 10L-46 2L-58 2L-54 -8L-62 -10L-44 -22Q-18 -26 0 -10Z';
  return <At x={x} y={y} s={s} r={r}><P d={W} f="n" o={0.22} t="translate(22 34)" /><P d={W} f="n" /><Sym><P d="M12 -14Q26 -20 40 -16L50 -8L44 -7L46 0L36 0Q20 2 10 2Z" f="i" /><P d="M12 -14L50 -8L44 -7L12 -8Z" f="k" o={0.5} /></Sym><P d="M-3 26L-6 62L0 66L6 62L3 26Z" f="y" /><O y={-14} r={8} f="n" /><P d="M-3 -21L0 -31L3 -21Z" f="q" /><g transform="translate(0 -34) rotate(-14)"><S d="M-9 -20L-5 -25H5L9 -20V2H-9Z" f="i" sh={2} /><O y={-20} r={1.800} f="r" /></g></At>;
};
