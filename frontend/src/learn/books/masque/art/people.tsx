// Everybody who is at the ball, from head to foot. Feet on 0 0, about 300 high, seen from the
// front: the left half in the light, the right half in the shade.
import type { ReactNode } from 'react';
import { Head, type Cast, type Mood } from './heads';
import { At, bars, C, Clip, dots, ink, L, limb, O, P, S, scales, SKIN, star, Sym, type Skin } from './kit';

type XY = [number, number];
export type Pose = 'rest' | 'hold' | 'open' | 'point' | 'flat';
/** A hand; the wrist on 0 0, the fingers down. */
export function Hand({ skin, pose = 'rest', flip, glove }: { skin: Skin; pose?: Pose; flip?: boolean; glove?: string }) {
  const [a, , c] = glove ? [ink(glove), '', C.k] : SKIN[skin];
  const slit = (d: string) => <path d={d} fill="none" stroke={c} strokeWidth="1" strokeLinecap="round" opacity=".8" />;
  return (
    <g transform={flip ? 'scale(-1 1)' : undefined}>
      {pose === 'hold' ? <><path d="M-6 -3Q-8 6 -6 11Q-2 16 5 14Q9 11 8 4L6 -3Z" fill={a} />{slit('M-5 6Q0 4 7.500 5.500M-5.500 9.500Q0 8 7.500 9')}<path d="M-6 1Q-10 5 -7 9Q-3 11 2 8L1 4Q-3 6 -3 1Z" fill={a} />{slit('M2 8Q-3 11 -7 9')}</>
        : pose === 'open' ? <><path d="M-5 -3Q-8 4 -7 9L-13 4L-15.500 7L-7 15Q-8 22 -5 23Q-3 22 -3 16L-1.500 26Q1.500 27 1.500 16L4 25Q7 25 5.500 15L10 21Q12 19 8.500 9Q8 2 5 -3Z" fill={a} />{slit('M-3 16V13M1.500 16L1.500 12M5.500 15L5 12')}</>
          : pose === 'point' ? <><path d="M-6 -3Q-8 6 -5 11L-3 27Q0 29 2 27L2 14Q8 13 8 6L6 -3Z" fill={a} />{slit('M2 14Q3 9 1 7M7.500 7Q4 7 2.500 9')}<path d="M-6 0Q-11 5 -8 10L-3 9L-3 3Z" fill={a} /></>
            : pose === 'flat' ? <><path d="M-5 -3L-7 8Q-7 20 -2 23Q4 24 7 18L7 6L5 -3Z" fill={a} />{slit('M-2 21L-1.500 10M2.500 21.500L2.500 10')}<path d="M-6 3L-13 11Q-13 15 -9 14L-4 9Z" fill={a} /></>
              : <><path d="M-5 -3Q-8 6 -6 14Q-4 21 1 21Q6 19 7 11Q7 3 5 -3Z" fill={a} />{slit('M-1.500 20L-1.500 12M3 19L3 12')}<path d="M-5 1Q-11 6 -9 13Q-7 14 -4 9Z" fill={a} /></>}
    </g>
  );
}
interface ArmProps { s: XY; e: XY; w: XY; f: string; skin: Skin; hand?: Pose; flip?: boolean; glove?: string; cuff?: string; wd?: [number, number, number]; r?: number; sh?: number }
/** From the shoulder by the elbow to the wrist, with its hand. */
export function Arm({ s, e, w, f, skin, hand, flip, glove, cuff, wd = [10.5, 8.5, 6.5], r = 0, sh = 2 }: ArmProps) {
  const a = Math.atan2(w[1] - e[1], w[0] - e[0]) * 180 / Math.PI - 90;
  return <><g transform={`translate(${w[0]} ${w[1]}) rotate(${(a + r).toFixed(1)})`}><Hand skin={skin} pose={hand} flip={flip} glove={glove} /></g><S d={limb(s, e, w, ...wd)} f={f} sh={sh} />{cuff && <g transform={`translate(${w[0]} ${w[1]}) rotate(${a.toFixed(1)})`}><P d={`M${-wd[2] - 1} -7H${wd[2] + 1}V0H${-wd[2] - 1}Z`} f={cuff} /></g>}</>;
}
/** Two legs and two shoes. `f`: in the light, `g`: in the shade. */
export function Legs({ f, g, shoe = 'n', wide = 0, sole, stripe }: { f: string; g: string; shoe?: string; wide?: number; sole?: string; stripe?: string }) {
  const x = 12 + wide, leg = (k: number) => limb([k * (x - 2), -150], [k * x, -78], [k * (x + 1), -9], 13 + wide * 0.4, 10, 8);
  const boot = (k: number) => <g transform={`translate(${k * (x + 1)} -9) scale(${k} 1)`}><S d={sole ? 'M-9 -4H8Q10 1 19 3Q23 5 22 9H-9Z' : 'M-8 -2H8Q12 3 20 5Q23 7 21 9H-8Z'} f={shoe} sh={1} />{sole && <><P d="M-9 6H22.500V10H-9Z" f={sole} /><P d="M-1 -4L4 6H9L4 -4Z" f={sole} /></>}</g>;
  return <>{boot(-1)}{boot(1)}<S d={leg(-1)} f={f} sh={1} /><S d={leg(1)} f={g} sh={1} />{stripe && <><P d={limb([-x - 9, -146], [-x - 7.5, -78], [-x - 6.5, -9], 2, 2, 2)} f={stripe} /><P d={limb([x + 7, -146], [x + 7, -78], [x + 6, -9], 2, 2, 2)} f={stripe} /></>}</>;
}
/** The top of a suit. `b`: how broad. */
export function Coat({ f, g, lapel, shirt = 'i', b = 0, hem = -124, children, tie, long }: { f: string; g: string; lapel?: string; shirt?: string; b?: number; hem?: number; children?: ReactNode; tie?: string; /** A long coat, down to `hem`. */ long?: boolean }) {
  const X = (n: number) => n + b, w = long ? 36 : 31;
  const d = `M-9 -247L${-X(31)} -236Q${-X(37)} -206 ${-X(27)} -178L${-X(w)} ${hem}Q0 ${hem + 8} ${X(w)} ${hem}L${X(27)} -178Q${X(37)} -206 ${X(31)} -236L9 -247Z`;
  return (
    <>
      <S d={d} f={f} sh={3} /><Clip d={d}>{children}<P d={`M0 -260H90V20H0Z`} f="n" o={0.24} /></Clip>
      <P d="M-10 -248L0 -178L10 -248Z" f={shirt} /><P d="M0 -248H10L0 -178Z" f="n" o={0.12} />
      {lapel && <><S d="M-10 -249L-19 -226L-13 -220L-16 -216L0 -174L-1 -186Z" f={lapel} sh={1.5} /><S d="M10 -249L19 -226L13 -220L16 -216L0 -174L1 -186Z" f={lapel} sh={1.5} /></>}
      <L d={`M0 -176V${hem + 5}`} s="n" w={1.4} o={0.5} /><O x={-4} y={-166} r={2.2} f="l" /><O x={-4} y={-150} r={2.2} f="l" />
      {tie && <><S d="M0 -240L-13 -247V-231ZM0 -240L13 -247V-231Z" f={tie} sh={1.5} /><O y={-239} r={3} f={tie} /></>}
      <path d={d} fill="none" stroke={ink(g)} strokeWidth="0" />
    </>
  );
}
/** A long dress. `pat`: what is printed on it. */
export function Gown({ f, pat, b = 0, hem = 50, sash, neck = 'M-15 -242Q0 -222 15 -242L9 -248H-9Z', skin, sit }: { f: string; pat?: ReactNode; b?: number; hem?: number; sash?: string; neck?: string; skin: Skin; sit?: boolean }) {
  const X = (n: number) => n + b;
  const top = `M-14 -246L${-X(27)} -236Q${-X(28)} -208 ${-X(18)} -180`, end = `L${X(18)} -180Q${X(28)} -208 ${X(27)} -236L14 -246Z`;
  const d = sit ? `${top}Q${-X(46)} -162 ${-X(46)} -128L${-X(hem)} -66Q${-hem / 2} -56 0 -64Q${hem / 2} -56 ${X(hem)} -66L${X(46)} -128Q${X(46)} -162 ${X(18)} -180${end}` : `${top}Q${-X(26)} -110 ${-X(hem)} -4Q${-hem / 2} 7 0 0Q${hem / 2} 7 ${X(hem)} -4Q${X(26)} -110 ${X(18)} -180${end}`;
  return (
    <>
      <S d={d} f={f} sh={3} /><Clip d={d}>{pat}
        {sit ? <><P d="M-40 -140Q-20 -158 -2 -134L-8 -40H-44Z" f="#fff" o={0.14} /><P d="M-2 -136L-10 -40H4ZM30 -132L26 -40H40Z" f="n" o={0.22} /></> : <P d={`M-14 -176L-24 10H-14ZM6 -176L4 10H18ZM${-hem * 0.7} 10L-18 -150L${-hem * 0.52} 10ZM${hem * 0.62} 10L18 -150L${hem * 0.86} 10Z`} f="n" o={0.18} />}
        <P d="M0 -260H120V20H0Z" f="n" o={0.18} /></Clip>
      <P d={neck} f={SKIN[skin][0]} /><Clip d={neck}><P d="M0 -260H30V-200H0Z" f={SKIN[skin][1]} /></Clip>
      {sash && <S d={`M${-X(19)} -188Q0 -178 ${X(19)} -188L${X(20)} -174Q0 -164 ${-X(20)} -174Z`} f={sash} sh={1.5} />}
    </>
  );
}
const Neck = ({ skin }: { skin: Skin }) => <><P d="M-7 -262H7V-240H-7Z" f={SKIN[skin][0]} /><P d="M0 -262H7V-240H0Z" f={SKIN[skin][1]} /></>;
const Hole = ({ x, y, r = 4.5 }: { x: number; y: number; r?: number }) => <><O x={x} y={y} r={r} ry={r * 1.05} f="n" /><O x={x + 0.8} y={y + 0.6} r={r * 0.5} f="i" /><g className="mq-look" style={{ ['--far' as string]: 0.35 }}><O x={x + 1} y={y + 0.8} r={r * 0.26} f="n" /></g></>;

/* ── The eight guests: a ball where one wears one’s mask over the whole head ── */

export type Guest = 'theiere' | 'carpe' | 'lune' | 'coq' | 'hibou' | 'zebre' | 'citron' | 'renard';
export const GUESTS: Guest[] = ['theiere', 'carpe', 'lune', 'coq', 'hibou', 'zebre', 'citron', 'renard'];

const TEA = <P d={star(-20, -140, 9, 6, 0.4) + star(16, -120, 10, 6, 0.4) + star(-34, -86, 11, 6, 0.4) + star(2, -70, 10, 6, 0.4) + star(36, -60, 11, 6, 0.4) + star(-18, -34, 11, 6, 0.4) + star(24, -22, 10, 6, 0.4) + star(-10, -204, 7, 6, 0.4) + star(12, -192, 6, 6, 0.4) + star(-44, -24, 8, 6, 0.4)} f="y" />;
/** The heads, around 0 0, about 60 high. */
export const GUEST_HEADS: Record<Guest, () => ReactNode> = {
  theiere: () => (
    <>
      <S d="M-26 4Q-44 0 -46 -18L-54 -24L-44 -32L-38 -22Q-36 -10 -24 -10Z" f="i" /><path d="M26 -14Q52 -20 48 2Q44 18 24 14" fill="none" stroke={C.n} strokeWidth="7" opacity=".3" transform="translate(0 2.500)" /><path d="M26 -14Q52 -20 48 2Q44 18 24 14" fill="none" stroke={C.i} strokeWidth="7" /><path d="M26 -14Q52 -20 48 2Q44 18 24 14" fill="none" stroke={C.y} strokeWidth="1.500" />
      <S d="M-24 -22Q-36 -10 -34 6Q-32 24 -14 28H14Q32 24 34 6Q36 -10 24 -22Z" f="i" sh={3} /><P d="M0 -22H24Q36 -10 34 6Q32 24 14 28H0Z" f="z" o={0.35} />
      <S d="M-25 -21Q-20 -35 0 -36Q20 -35 25 -21Q0 -15 -25 -21Z" f="y" /><S d="M-5 -35Q-7 -43 0 -44Q7 -43 5 -35Z" f="h" sh={1.5} />
      <P d={star(0, 14, 7, 6, 0.4)} f="y" /><P d="M-30 -14Q0 -7 30 -14L31 -11Q0 -4 -31 -11Z" f="h" /><Hole x={-12} y={1} r={5.5} /><Hole x={12} y={1} r={5.5} />
    </>
  ),
  carpe: () => {
    const d = 'M-46 2Q-34 -26 -2 -27Q24 -26 34 -8L56 -28Q52 -2 58 22L34 8Q22 24 -4 25Q-32 24 -46 2Z';
    return (
      <>
        <S d="M-10 -24Q2 -44 24 -34L20 -18Z" f="w" /><S d="M-4 20L10 38L22 16Z" f="w" /><S d={d} f="h" sh={3} /><Clip d={d}><P d={scales(-12, -30, 70, 60, 13, 1.8)} f="w" /><P d="M-60 -40H-14Q-6 0 -16 40H-60Z" f="b" /><P d="M-14 -40Q-4 0 -16 40L-13 40Q-1 0 -11 -40Z" f="w" /><P d="M-60 6Q0 20 60 8V40H-60Z" f="n" o={0.16} /></Clip>
        <O x={-27} y={-6} r={9} f="i" sh={1.5} /><O x={-27} y={-6} r={6} f="n" /><g className="mq-look" style={{ ['--far' as string]: 0.5 }}><O x={-28.5} y={-7.5} r={2} f="i" /></g>
        {/* Its mouth is shut */}
        <S d="M-49 -3Q-41 0 -34 5Q-41 10 -48 9Q-52 3 -49 -3Z" f="r" sh={1} /><P d="M-50 3Q-42 3 -34 5L-34 6Q-42 5 -50 4.500Z" f="n" /><path d="M-44 9Q-46 18 -54 20M-39 10Q-38 20 -44 26" fill="none" stroke={C.w} strokeWidth="2.200" strokeLinecap="round" />
      </>
    );
  },
  lune: () => {
    const d = 'M14 -42Q-32 -40 -36 -2Q-36 36 12 40Q-4 28 -8 14L-1 12L-4 6L-1 2L5 0L-4 -12Q-4 -30 14 -42Z';
    return <><S d={d} f="i" sh={3} /><Clip d={d}><P d="M20 -50Q-20 -30 -18 0Q-18 30 16 50H-50V-50Z" f="#fff" o={0.6} /><P d={dots(-36, -38, 40, 80, 11, 1.5)} f="l" /></Clip><O x={-24} y={-20} r={3} f="j" /><O x={-27} y={14} r={4} f="j" /><O x={-16} y={26} r={2.5} f="j" /><Hole x={-13} y={-9} r={4.5} /><P d="M-20 -17Q-13 -20 -7 -16L-8 -14Q-14 -17 -19 -15Z" f="y" /><S d={star(14, -26, 9)} f="l" sh={1.5} /><L d="M14 -41V-35" s="x" w={1.2} /></>;
  },
  coq: () => (
    <>
      <S d="M-22 -18Q-34 -34 -22 -42Q-16 -44 -13 -36Q-12 -52 0 -52Q12 -52 13 -36Q17 -44 23 -41Q34 -34 22 -18Z" f="h" /><P d="M0 -52Q12 -52 13 -36Q17 -44 23 -41Q34 -34 22 -18H0Z" f="r" />
      <S d="M0 -30Q26 -30 27 -6Q28 10 34 18L25 19L28 28L18 25L17 34L8 28L0 36L-8 28L-17 34L-18 25L-28 28L-25 19L-34 18Q-28 10 -27 -6Q-26 -30 0 -30Z" f="i" sh={3} /><P d="M0 -30Q26 -30 27 -6Q28 10 34 18L25 19L28 28L18 25L17 34L8 28L0 36Z" f="j" />
      <Sym><O x={13} y={-9} r={9} f="h" /></Sym><Hole x={-13} y={-9} r={5} /><Hole x={13} y={-9} r={5} /><S d="M-6 13Q-9 28 -2 30Q5 28 1 13ZM6 13Q9 28 3 30" f="r" sh={1.5} /><S d="M0 -8L10 4L0 16L-10 4Z" f="x" /><P d="M0 -8L10 4H-10Z" f="l" />
    </>
  ),
  hibou: () => (
    <>
      <S d="M-30 -38L-10 -30Q0 -33 10 -30L30 -38Q34 -16 30 6Q26 30 0 34Q-26 30 -30 6Q-34 -16 -30 -38Z" f="d" sh={3} /><Clip d="M-30 -38L-10 -30Q0 -33 10 -30L30 -38Q34 -16 30 6Q26 30 0 34Q-26 30 -30 6Q-34 -16 -30 -38Z"><P d={scales(-34, 10, 70, 30, 12, 1.8)} f="x" /><P d="M0 -50H40V40H0Z" f="n" o={0.2} /><P d="M-30 -38L-10 -30L0 -8L10 -30L30 -38L32 -26Q14 -22 0 2Q-14 -22 -32 -26Z" f="x" /></Clip>
      <Sym><O x={13} y={-4} r={13.5} f="n" sh={1.5} /><O x={13} y={-4} r={11.500} f="l" /></Sym><Hole x={-13} y={-4} r={6} /><Hole x={13} y={-4} r={6} /><S d="M0 2L6 10L0 20L-6 10Z" f="i" sh={1.5} />
    </>
  ),
  zebre: () => {
    const d = 'M0 -36Q16 -36 19 -22Q22 0 16 18Q17 38 0 40Q-17 38 -16 18Q-22 0 -19 -22Q-16 -36 0 -36Z';
    return <><Sym><S d="M10 -30Q12 -50 26 -52Q32 -40 20 -24Z" f="i" /><P d="M15 -32Q17 -44 25 -47Q27 -38 19 -28Z" f="b" /></Sym><S d="M-6 -30Q-10 -54 0 -56Q10 -54 6 -30Z" f="n" /><S d={d} f="i" sh={3} /><Clip d={d}><Sym><P d="M0 -34L3 -20L0 -8ZM6 -40L9 -22L24 -34ZM24 -22L8 -14L24 -12ZM24 -4L10 -4L22 4ZM22 10L8 8L18 16Z" f="n" /></Sym><P d="M-20 20Q0 12 20 20V44H-20Z" f="q" /><P d="M0 -40H30V44H0Z" f="n" o={0.14} /></Clip><Hole x={-11} y={-9} r={4.5} /><Hole x={11} y={-9} r={4.5} /><Sym><O x={6} y={27} r={2.6} ry={3.6} f="n" /></Sym><P d="M-8 35Q0 38 8 35L7 37Q0 40 -7 37Z" f="h" /></>;
  },
  citron: () => {
    const d = 'M0 -40Q6 -36 10 -30Q32 -24 32 2Q32 26 10 32Q6 38 0 42Q-6 38 -10 32Q-32 26 -32 2Q-32 -24 -10 -30Q-6 -36 0 -40Z';
    return <><S d={d} f="l" sh={3} /><Clip d={d}><P d={dots(-32, -34, 64, 72, 9, 1)} f="x" /><P d="M0 -50H40V50H0Z" f="x" o={0.6} /></Clip><S d="M2 -38Q12 -56 34 -48Q26 -32 2 -38Z" f="q" /><L d="M4 -39Q16 -46 32 -47" s="v" w={1.4} /><Hole x={-12} y={-4} r={5} /><Hole x={12} y={-4} r={5} /><Sym><O x={20} y={8} r={5} f="b" /></Sym><P d="M-9 13Q0 22 9 13L8 17Q0 25 -8 17Z" f="w" /></>;
  },
  renard: () => (
    <>
      <S d="M0 -24L-12 -26L-32 -48L-34 -14L-24 6L0 36L24 6L34 -14L32 -48L12 -26Z" f="x" sh={3} /><P d="M0 -24L12 -26L32 -48L34 -14L24 6L0 36Z" f="d" o={0.6} /><Sym><P d="M17 -26L29 -39L29.500 -20Z" f="n" /><P d="M34 -14L24 6L0 36V18Q14 14 18 4Q28 -2 34 -14Z" f="i" /></Sym>
      <Sym><P d="M6 -5L20 -12L17 0Q11 3 6 -5Z" f="n" /></Sym><g className="mq-look" style={{ ['--far' as string]: 0.35 }}><O x={-14} y={-5.5} r={2} f="l" /><O x={14} y={-5.5} r={2} f="l" /></g><S d="M-5 28Q0 24 5 28L0 36Z" f="n" sh={1} />
      {/* Goggles: he drives */}
      <S d="M-28 -31Q0 -40 28 -31V-24Q0 -32 -28 -24Z" f="w" sh={1.5} /><Sym><O x={12} y={-30} r={9} f="l" sh={1.5} /><O x={12} y={-30} r={6.500} f="z" /><P d="M7 -31L11 -35L13 -35L8 -29Z" f="#fff" o={0.8} /></Sym>
    </>
  ),
};
const At0 = ({ who }: { who: Guest }) => { const H = GUEST_HEADS[who]; return <g transform="translate(0 -284)"><H /></g>; };
const Ring = ({ x, y }: { x: number; y: number }) => <><circle cx={x} cy={y} r="4" fill="none" stroke={C.l} strokeWidth="2.200" /><P d={`M${x - 5} ${y + 4}L${x} ${y + 1}L${x + 5} ${y + 4}L${x} ${y + 11}Z`} f="h" /></>;

const BODY: Record<Guest, (p: { sit?: boolean }) => ReactNode> = {
  theiere: ({ sit }) => (
    <>
      <Neck skin="a" /><Arm s={[34, -228]} e={[52, -190]} w={[34, -166]} f="y" skin="a" hand="hold" flip /><Gown f="i" pat={TEA} b={9} hem={58} sash="h" skin="a" sit={sit} /><Arm s={[-34, -228]} e={[-56, -194]} w={[-30, -196]} f="y" skin="a" hand="hold" />
      <At x={-20} y={-206}><S d="M-10 -8H12Q12 6 1 6Q-10 6 -10 -8Z" f="i" sh={1.5} /><P d="M-10 -8H12V-5H-10Z" f="h" /><path d="M12 -5q7 0 5 5t-8 3" fill="none" stroke={C.i} strokeWidth="2" /></At><At0 who="theiere" />
    </>
  ),
  carpe: () => (
    <>
      <Legs f="p" g="n" shoe="i" sole="h" /><Neck skin="b" /><Arm s={[28, -228]} e={[42, -184]} w={[36, -140]} f="w" skin="b" hand="rest" flip cuff="i" />
      <Coat f="r" g="w" lapel="p" tie="l" hem={-118}><P d={scales(-44, -236, 90, 130, 14, 1.6)} f="w" /></Coat>
      {/* A coach ticket, in the pocket */}
      <S d="M12 -222L25 -226L29 -208L16 -204Z" f="i" sh={1} /><P d="M14 -218L25 -221.500L25.500 -219.500L14.500 -216Z" f="y" /><P d="M10 -210L32 -214V-202L12 -199Z" f="p" />
      <Arm s={[-28, -228]} e={[-44, -190]} w={[-20, -182]} f="r" skin="b" hand="hold" cuff="i" /><Ring x={-12} y={-186} /><At0 who="carpe" />
    </>
  ),
  lune: () => (
    <>
      <Neck skin="c" /><Arm s={[25, -230]} e={[36, -186]} w={[40, -146]} f={SKIN.c[1]} skin="c" hand="hold" flip wd={[7, 6, 5]} />
      <Gown f="y" pat={<><P d={[[-16, -150, 5], [12, -166, 4], [2, -128, 6], [-28, -104, 5], [20, -96, 6], [-6, -78, 4], [-36, -48, 6], [8, -46, 7], [38, -52, 5], [-18, -20, 5], [28, -14, 5], [-10, -200, 4]].map(([x, y, r]) => star(x, y, r)).join('')} f="l" /></>} hem={54} sash="l" skin="c" neck="M-24 -242Q0 -214 24 -242L9 -250H-9Z" />
      <path d="M36 -138Q44 -156 52 -138" fill="none" stroke={C.x} strokeWidth="3" /><S d="M28 -138H60L64 -108H24Z" f="x" /><P d="M28 -138H60L61 -128Q44 -118 27 -128Z" f="l" /><O x={44} y={-122} r={2.5} f="d" />
      <Arm s={[-25, -230]} e={[-44, -198]} w={[-40, -236]} f={SKIN.c[0]} skin="c" hand="open" wd={[7, 6, 5]} /><At0 who="lune" />
    </>
  ),
  coq: () => (
    <>
      <Legs f="y" g="p" stripe="h" shoe="n" /><Neck skin="a" /><Arm s={[30, -228]} e={[52, -196]} w={[30, -160]} f="j" skin="a" hand="hold" flip cuff="k" wd={[12, 10, 7]} />
      <S d="M-9 -247L-33 -236Q-42 -206 -29 -176L-26 -140H26L29 -176Q42 -206 33 -236L9 -247Z" f="i" /><S d="M-12 -240L-29 -232Q-36 -204 -26 -176L-27 -130L-8 -122L0 -134L8 -122L27 -130L26 -176Q36 -204 29 -232L12 -240L0 -196Z" f="x" sh={2.5} /><Clip d="M-12 -240L-29 -232Q-36 -204 -26 -176L-27 -130L-8 -122L0 -134L8 -122L27 -130L26 -176Q36 -204 29 -232L12 -240L0 -196Z"><P d={bars(-34, -244, 70, 126, 8, 2)} f="d" /><P d="M0 -260H50V-100H0Z" f="n" o={0.2} /></Clip>{[-188, -172, -156, -142].map(y => <O key={y} y={y} r={2.4} f="i" />)}
      {/* Medals */}
      {[-22, -14].map((x, i) => <g key={x}><P d={`M${x - 3} -222h6v8h-6Z`} f={i ? 'y' : 'h'} /><O x={x} y={-210} r={4} f="l" sh={1} /></g>)}
      <Arm s={[-30, -228]} e={[-52, -200]} w={[-28, -164]} f="i" skin="a" hand="hold" cuff="j" wd={[12, 10, 7]} /><At0 who="coq" />
    </>
  ),
  hibou: () => (
    <>
      <Legs f="q" g="p" shoe="n" /><Neck skin="d" /><Arm s={[30, -228]} e={[40, -184]} w={[28, -156]} f="q" skin="d" hand="flat" flip cuff="i" />
      <Coat f="q" g="p" lapel="d" long hem={-62} tie="r"><P d={bars(-50, -250, 110, 200, 9, 1.4)} f="v" /></Coat>
      <Arm s={[-30, -228]} e={[-46, -186]} w={[-26, -170]} f="q" skin="d" hand="hold" cuff="i" />
      {/* A real basket */}
      <path d="M-58 -142Q-36 -196 -14 -142" fill="none" stroke={C.n} strokeWidth="5" opacity=".3" transform="translate(0 2)" /><path d="M-58 -142Q-36 -196 -14 -142" fill="none" stroke={C.k} strokeWidth="4.500" /><S d="M-46 -156L-30 -160L-26 -142H-44Z" f="h" sh={1} /><S d="M-32 -154L-20 -152L-22 -140H-32Z" f="i" sh={1} /><S d="M-64 -146H-8L-16 -108H-56Z" f="k" /><Clip d="M-64 -146H-8L-16 -108H-56Z"><P d={bars(-64, -146, 60, 40, 10, 5)} f="d" o={0.5} /><P d="M-70 -136H0V-132H-70ZM-70 -122H0V-118H-70Z" f="d" o={0.6} /></Clip><P d="M-65 -148H-7V-141H-65Z" f="x" /><Ring x={-18} y={-176} /><At0 who="hibou" />
    </>
  ),
  zebre: () => (
    <>
      <Legs f="p" g="n" shoe="n" wide={7} /><Neck skin="b" /><Arm s={[50, -224]} e={[66, -178]} w={[56, -138]} f="y" skin="b" hand="rest" flip cuff="i" wd={[14, 12, 8]} />
      <Coat f="z" g="y" lapel="y" tie="h" b={21} hem={-116}><P d={bars(-70, -250, 150, 150, 12, 1.4)} f="y" /></Coat><S d="M-36 -214l10 -4l4 8l-10 4Z" f="h" sh={1} />
      <Arm s={[-50, -224]} e={[-70, -186]} w={[-34, -172]} f="z" skin="b" hand="flat" cuff="i" wd={[14, 12, 8]} /><At0 who="zebre" />
    </>
  ),
  citron: () => (
    <>
      <Neck skin="a" /><Arm s={[27, -230]} e={[46, -196]} w={[26, -168]} f="x" skin="a" hand="hold" flip wd={[9, 8, 6]} />
      <Gown f="i" pat={<P d={dots(-60, -244, 130, 250, 20, 5)} f="x" />} hem={48} b={2} sash="r" skin="a" /><Arm s={[-27, -230]} e={[-46, -194]} w={[-22, -186]} f="l" skin="a" hand="hold" wd={[9, 8, 6]} />
      {/* Chips, in English: in French, des frites */}
      {[[-26, -214, -16], [-20, -220, -6], [-13, -222, 3], [-6, -218, 12], [-1, -212, 22]].map(([x, y, r]) => <S key={x} d="M-2.500 0H2.500V26H-2.500Z" t={`translate(${x} ${y}) rotate(${r})`} f="l" sh={1} />)}<S d="M-28 -204L4 -204L-10 -170Z" f="h" sh={1.5} /><P d="M-24 -200L-15 -178L-13 -180L-20 -200ZM-14 -200L-12 -184L-9 -186L-9 -200Z" f="i" /><At0 who="citron" />
    </>
  ),
  renard: () => (
    <>
      <Legs f="w" g="p" shoe="d" /><Neck skin="c" /><Arm s={[31, -228]} e={[46, -186]} w={[38, -150]} f="k" skin="c" hand="hold" flip glove="d" />
      <Coat f="j" g="k" long hem={-88} b={3}><P d="M-60 -200H60V-196H-60ZM-60 -150H60V-146H-60Z" f="k" /></Coat><S d="M-34 -178Q0 -170 34 -178V-166Q0 -158 -34 -166Z" f="d" sh={1} /><P d="M-6 -174H8V-160H-6Z" f="l" />
      <S d="M-18 -252Q0 -236 18 -252L22 -236Q0 -220 -22 -236Z" f="h" /><S d="M-14 -238L2 -234L-10 -160L-28 -164Z" f="h" /><P d="M-25 -176L-7 -172L-8 -167L-26 -171Z" f="i" />
      <Arm s={[-31, -228]} e={[-54, -196]} w={[-50, -232]} f="j" skin="c" hand="hold" glove="d" />
      {/* The key of his car */}
      <circle cx="-49" cy="-252" r="7" fill="none" stroke={C.l} strokeWidth="3" /><S d="M-54 -262L-44 -262L-40 -284L-50 -290L-60 -284Z" f="x" sh={1} /><At0 who="renard" />
    </>
  ),
};
export function GuestFigure({ who, sit }: { who: Guest; sit?: boolean }) { const B = BODY[who]; return <B sit={sit} />; }

/* ── The three of the story, from head to foot ─────────────────────────────── */
const Small = ({ who, mood }: { who: Cast; mood?: Mood }) => <g transform="translate(0 -276) scale(.232)"><Head who={who} mood={mood} /></g>;
export function OliveFigure({ mood, l, r, lh, rh, apron, children }: { mood?: Mood; l?: [XY, XY]; r?: [XY, XY]; lh?: Pose; rh?: Pose; apron?: boolean; children?: ReactNode }) {
  const [le, lw] = l ?? [[-44, -186], [-38, -148]], [re, rw] = r ?? [[44, -186], [38, -148]];
  return (
    <>
      <Legs f="p" g="n" shoe="r" /><Arm s={[28, -226]} e={re} w={rw} f="d" skin="b" hand={rh ?? 'rest'} flip cuff="x" />
      <S d="M-14 -240L-32 -230Q-34 -200 -24 -176L-40 -70Q0 -60 40 -70L24 -176Q34 -200 32 -230L14 -240Z" f="x" sh={3} /><P d="M0 -240H14L32 -230Q34 -200 24 -176L40 -70Q20 -65 0 -65Z" f="d" o={0.45} />
      <S d="M-26 -184Q0 -176 26 -184V-172Q0 -164 -26 -172Z" f="d" sh={1.5} /><P d="M-7 -181H8V-167H-7Z" f="l" /><L d="M0 -166V-66" s="d" w={1.4} /><P d="M-28 -140L-12 -138L-13 -126L-29 -128ZM12 -138L28 -140L29 -128L13 -126Z" f="d" o={0.6} />
      {apron && <><S d="M-18 -222H18L20 -178L32 -84Q0 -74 -32 -84L-20 -178Z" f="i" sh={2} /><P d="M-20 -124H20V-104Q0 -94 -20 -104Z" f="j" /><P d="M-31 -90Q0 -80 31 -90L32 -84Q0 -74 -32 -84Z" f="h" /><L d="M-18 -222L-10 -244M18 -222L10 -244" s="i" w={3} /></>}
      <Small who="olive" mood={mood} /><Arm s={[-28, -226]} e={le} w={lw} f="x" skin="b" hand={lh ?? 'rest'} cuff="l" />{children}
    </>
  );
}
export function BarnabeFigure({ mood = 'smile', l, r, lh, rh, children }: { mood?: Mood; l?: [XY, XY]; r?: [XY, XY]; lh?: Pose; rh?: Pose; children?: ReactNode }) {
  const [le, lw] = l ?? [[-50, -200], [-74, -232]], [re, rw] = r ?? [[50, -200], [74, -232]];
  return (
    <>
      <Legs f="q" g="p" shoe="n" /><Arm s={[28, -226]} e={re} w={rw} f="r" skin="a" hand={rh ?? 'open'} flip cuff="i" />
      <S d="M-14 -240L-31 -232Q-36 -204 -26 -178L-34 -116L-30 -52L-10 -112L0 -122L10 -112L30 -52L34 -116L26 -178Q36 -204 31 -232L14 -240Z" f="h" sh={3} /><P d="M0 -240H14L31 -232Q36 -204 26 -178L34 -116L30 -52L10 -112L0 -122Z" f="r" />
      <P d="M-10 -242L0 -176L10 -242Z" f="i" /><S d="M-12 -243L-20 -222L0 -168L-1 -182Z" f="p" sh={1.5} /><S d="M12 -243L20 -222L0 -168L1 -182Z" f="n" sh={1.5} /><O x={-4} y={-158} r={2.4} f="l" /><O x={-4} y={-142} r={2.4} f="l" />
      <g transform="translate(0 -278) scale(.232)"><Head who="barnabe" mood={mood} /></g><Arm s={[-28, -226]} e={le} w={lw} f="h" skin="a" hand={lh ?? 'open'} cuff="i" />{children}
    </>
  );
}
export function FatouFigure({ mood = 'calm', l, r, lh, rh, children }: { mood?: Mood; l?: [XY, XY]; r?: [XY, XY]; lh?: Pose; rh?: Pose; children?: ReactNode }) {
  const [le, lw] = l ?? [[-46, -190], [-30, -156]], [re, rw] = r ?? [[46, -190], [30, -156]];
  return (
    <>
      <P d="M-14 -60L-15 -8H-6L-4 -60ZM14 -60L15 -8H6L4 -60Z" f={SKIN.d[0]} /><Sym><S d="M4 -10H16L24 2Q25 6 20 6H4Z" f="n" sh={1} /></Sym>
      <S d="M-24 -150L-32 -52Q0 -44 32 -52L24 -150Z" f="p" /><P d="M0 -150H24L32 -52Q16 -48 0 -48Z" f="n" /><Arm s={[28, -226]} e={re} w={rw} f="p" skin="d" hand={rh ?? 'rest'} flip cuff="l" />
      <S d="M-14 -240L-32 -230Q-36 -204 -25 -178L-31 -132Q0 -124 31 -132L25 -178Q36 -204 32 -230L14 -240Z" f="q" sh={3} /><P d="M0 -240H14L32 -230Q36 -204 25 -178L31 -132Q16 -128 0 -128Z" f="p" /><P d="M-30 -138Q0 -130 30 -138L31 -132Q0 -124 -31 -132Z" f="l" />{[-216, -200, -184, -168, -152].map(y => <O key={y} y={y} r={2.300} f="l" />)}
      <Small who="fatou" mood={mood} /><Arm s={[-28, -226]} e={le} w={lw} f="q" skin="d" hand={lh ?? 'rest'} cuff="l" />{children}
    </>
  );
}
