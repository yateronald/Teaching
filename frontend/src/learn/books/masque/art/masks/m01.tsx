// Chapter 1. Twelve masks: each looks like the English word that one believes one sees.
// All of them are 200 by 200 around 0 0, with their eyes near y = 0.
import type { ReactNode } from 'react';
import { At, bars, C, Clip, dots, EyeHole, Fan, L, O, P, rows, S, star, Sym } from '../kit';

const ring = (r: number) => `M${-r} 0a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const ALMOND = 'M-21 3Q-10 -15 6 -13Q18 -11 22 -4Q14 12 -2 13Q-15 13 -21 3Z';
/** The shade on the right half of a face that was folded down the middle. */
const Shade = ({ d, o = 0.13 }: { d: string; o?: number }) => <P d={d} f="n" o={o} />;

/** Actually: somebody who knows better, and says so. */
function Actually() {
  const face = 'M0 -72Q46 -74 58 -40Q64 4 50 38Q36 70 0 80Z', hair = 'M0 -60L-2 -92Q56 -98 70 -52Q72 -28 60 -8Q58 -40 40 -52Q20 -60 0 -60Z';
  return (
    <>
      <Sym><O x={58} y={6} r={11} ry={15} f="b" sh={2} /><S d={face} f="c" /></Sym><Shade d={face} />
      <S d={hair} f="p" /><S d="M8 -60L6 -93Q-58 -98 -70 -52Q-72 -28 -60 -8Q-58 -40 -40 -54Q-20 -62 8 -60Z" f="q" /><L d="M-10 -88Q-46 -84 -60 -50M-2 -80Q-34 -78 -50 -56" s="v" w={2.4} /><L d="M20 -86Q48 -80 60 -50" s="q" w={2.4} />
      {/* One eyebrow up */}
      <S d="M-50 -46Q-32 -66 -10 -54L-11 -46Q-30 -56 -47 -39Z" f="n" sh={1.5} /><S d="M9 -35Q30 -41 51 -34L50 -27Q30 -33 10 -28Z" f="n" sh={1.5} />
      <Sym><S d={`${ring(25)}M-19 0a19 19 0 1 1 38 0a19 19 0 1 1 -38 0Z`} t="translate(28 -5)" f="x" even /></Sym>
      <EyeHole x={-28} y={-5} d={ring(19)} r={7.500} iris="y" /><EyeHole x={28} y={-5} d={ring(19)} r={7.500} iris="y" lid="M-20 -20H20V-6Q0 -10 -20 -6Z" />
      <S d="M-7 -11Q0 -17 7 -11L6 -6Q0 -10 -6 -6Z" f="l" sh={1} /><P d="M-20 -14L-12 -20L-6 -20L-19 -8ZM36 -14L44 -20L47 -17L38 -9Z" f="#fff" o={0.75} />
      <S d="M-3 6L-8 26Q0 31 9 26L4 6Z" f="b" sh={1.5} />
      <Sym><S d="M0 34Q12 27 24 33Q34 37 38 26Q46 42 32 47Q14 52 0 42Z" f="p" sh={2} /></Sym>
      <O x={0} y={56} r={9} ry={6} f="w" /><P d="M-7 52.500Q0 50 7 52.500L6 55Q0 53 -6 55Z" f="i" /><S d="M-9 66Q0 62 9 66L0 94Z" f="p" sh={2} />
      {/* « Actually… » */}
      <At x={76} y={74} r={8}>
        <S d="M-17 26L-14 8H16L19 26Z" f="r" /><S d="M-14 10Q-20 -12 -8 -20V-58Q-7 -65 -1 -65Q5 -65 5 -58V-24Q18 -26 19 -12Q20 2 14 11Z" f="i" /><P d="M5 -24L5.500 -8L7 -8L7 -24ZM12 -23.500L12 -9L13.500 -9L13.500 -23Z" f="k" /><P d="M-13 -6Q-2 -12 8 -4L7 -2Q-3 -9 -12 -3Z" f="k" /><P d="M-4.500 -61Q-1 -64 2.500 -61V-54H-4.500Z" f="c" />
      </At>
    </>
  );
}

/** Library: an owl made of books, that wants silence. */
function Library() {
  const page = 'M0 -30Q26 -62 88 -72L92 -34Q46 -34 22 -14L0 6Z';
  return (
    <>
      {/* The books it stands on */}
      <S d="M-62 74H60V94H-62Z" f="w" /><P d="M-50 74H-44V94H-50ZM42 74H48V94H42Z" f="l" /><S d="M-54 54H66V75H-54Z" f="y" /><P d="M-42 60H52V63H-42ZM-42 67H52V70H-42Z" f="z" /><S d="M-60 34H56V55H-60Z" f="x" /><P d="M-14 38H14V51H-14Z" f="i" /><P d="M-9 42H9V44H-9ZM-6 46H6V48H-6Z" f="d" /><P d="M-52 34H-46V55H-52ZM44 34H50V55H44Z" f="d" />
      {/* An open book: the head and its two tufts */}
      <Sym><S d="M0 -40Q28 -72 94 -84L98 -38Q80 -36 70 -30Q72 26 40 42Q20 50 0 50Z" f="w" /><S d={page} f="j" /><S d="M0 -34Q24 -66 82 -80L86 -42Q42 -40 20 -20L0 0Z" f="i" /><P d="M22 -45Q46 -60 74 -66L74.500 -63Q46 -57 23 -42ZM24 -37Q46 -51 75 -57L75.500 -54Q46 -48 25 -34ZM30 -30Q50 -42 76 -48L76.500 -45Q51 -39 31 -27Z" f="k" /></Sym>
      <L d="M0 -34V2" s="k" w={1.6} />
      <Sym><O x={31} y={2} r={31} f="d" sh={3} /><O x={31} y={2} r={27} f="l" /><P d={bars(4, -26, 56, 56, 7, 1.6)} f="x" o={0} /></Sym>
      <Sym>{Array.from({ length: 14 }, (_, i) => <path key={i} d="M-1.400 -26L0 -18.500L1.400 -26Z" fill={C.d} transform={`translate(31 2) rotate(${i * 25.7})`} />)}</Sym>
      <EyeHole x={-31} y={2} d={ring(17)} r={11} iris="l" white="n" /><EyeHole x={31} y={2} d={ring(17)} r={11} iris="l" white="n" />
      <Sym><P d="M31 -26Q54 -25 59 -4L46 -6Q32 -12 16 -8L12 -12Q18 -25 31 -26Z" f="w" /></Sym>
      <S d="M0 10L10 22L0 42L-10 22Z" f="x" /><P d="M0 10L10 22H-10Z" f="l" />
      {/* Its bookmark */}
      <S d="M30 50H42V88L36 81L30 88Z" f="h" />
    </>
  );
}

/** Assist: two helping hands. */
function Assist() {
  const finger = (x: number, y: number, r: number, l: number, w = 8.500, k = 'i') => <S key={x} d={`M${-w} 6V${-l + w}a${w} ${w} 0 0 1 ${2 * w} 0V6Z`} t={`translate(${x} ${y}) rotate(${r})`} f={k} sh={2} />;
  const Hand = ({ dark }: { dark?: boolean }) => {
    const k = dark ? 'j' : 'i';
    return (
      <>
        <S d="M8 66L70 60L78 96H6Z" f="h" /><P d="M9 72L71.500 66L72.500 71L8.500 77Z" f="w" /><O x={41} y={84} r={5} f="l" sh={1.5} />
        {[[18, -22, -7, 52], [35, -26, 2, 62], [53, -22, 12, 56], [68, -10, 24, 42]].map(([x, y, r, l]) => finger(x, y, r, l, 8.500, k))}
        <S d="M8 -24Q40 -36 76 -14Q80 20 70 62Q40 72 10 68Q-1 40 8 -24Z" f={k} />
        <S d="M22 58Q-3 46 -5 14Q-5 4 2 3Q9 4 10 14Q14 30 30 38Z" f={k} sh={2} />
        <P d="M26 52Q44 58 64 48L64 50Q44 61 25 54Z" f="k" /><P d="M60 -14Q72 -8 74 6L72 6Q69 -6 59 -12Z" f="k" />
      </>
    );
  };
  return (
    <>
      <At x={0}><Hand /></At><g transform="scale(-1 1)"><Hand dark /></g>
      <EyeHole x={-42} y={8} d={ALMOND} rim="b" r={8} iris="d" /><g transform="scale(-1 1)"><EyeHole x={-42} y={8} d={ALMOND} rim="b" r={8} iris="d" look={-1} /></g>
      <Sym><L d="M24 -10L18 -16M36 -14L34 -22M50 -14L53 -22" s="n" w={2.4} cap="round" /></Sym>
    </>
  );
}

/** Attend: the best pupil of the class, always there. */
function Attend() {
  const face = 'M0 -46H56Q62 14 48 52Q30 78 0 82Z';
  return (
    <>
      <Sym><S d={face} f="i" /></Sym><Clip d={`${face}M0 -46H-56Q-62 14 -48 52Q-30 78 0 82Z`}><P d={rows(-70, -34, 140, 120, 11, 1.4)} f="z" o={0.75} /><P d="M-40 -60H-38V90H-40Z" f="h" /></Clip><Shade d={face} o={0.08} />
      <EyeHole x={-25} y={2} d="M-17 0Q-16 -19 0 -19Q16 -19 17 0Q16 17 0 17Q-16 17 -17 0Z" rim="p" r={8} iris="y" /><EyeHole x={25} y={2} d="M-17 0Q-16 -19 0 -19Q16 -19 17 0Q16 17 0 17Q-16 17 -17 0Z" rim="p" r={8} iris="y" />
      <Sym><O x={44} y={30} r={9} f="b" /></Sym>
      <P d="M-24 38Q0 48 24 38Q20 64 0 64Q-20 64 -24 38Z" f="w" /><P d="M-22 40Q0 49 22 40L20 47Q0 55 -20 47Z" f="#fff" /><P d="M-1 45H1V53H-1Z" f="k" /><S d="M-12 57Q0 50 12 57Q8 64 0 64Q-8 64 -12 57Z" f="h" sh={0} />
      <P d="M-4 20Q0 26 5 20L4 28Q0 31 -4 28Z" f="k" />
      {/* The square hat */}
      <S d="M-50 -58V-34Q0 -14 50 -34V-58Z" f="q" /><P d="M0 -58H50V-34Q26 -24 0 -24Z" f="p" />
      <S d="M0 -98L98 -66L0 -34L-98 -66Z" f="p" sh={4} /><P d="M0 -98L98 -66L0 -66Z" f="q" /><P d="M0 -98L-98 -66L0 -66Z" f="v" /><O y={-67} r={4.5} ry={3} f="l" sh={1.5} />
      <L d="M0 -67L70 -58V-18" s="x" w={3} /><S d="M63 -20H77L80 14H60Z" f="x" /><P d={bars(62, -10, 15, 24, 4.500, 1.4)} f="d" /><S d="M62 -24H78V-15H62Z" f="l" sh={1} />
      <S d="M-72 48L-60 62L-34 28L-27 34L-59 77L-79 54Z" f="r" sh={1.5} />
    </>
  );
}

/** Rest: a pillow that has fallen asleep first. */
function Rest() {
  const pillow = 'M-90 -44Q-46 -30 0 -32Q46 -30 90 -44Q78 14 90 76Q44 64 0 66Q-44 64 -90 76Q-78 14 -90 -44Z';
  return (
    <>
      <S d={pillow} f="i" sh={4} /><Clip d={pillow}><P d={bars(-94, -60, 190, 150, 22, 9)} f="z" o={0.55} /><P d="M0 -60H100V90H0Z" f="n" o={0.1} /><P d="M-90 -44Q-60 -10 -66 16Q-62 44 -90 76Z" f="#fff" o={0.4} /></Clip>
      <Sym><O x={78} y={-34} r={4} f="h" sh={1} /><O x={78} y={64} r={4} f="h" sh={1} /></Sym>
      {/* Eyes shut */}
      <Sym><S d="M10 6Q30 -14 56 4Q34 26 10 6Z" f="c" sh={2} /><P d="M8 5Q32 27 58 3L60 7Q32 34 7 9Z" f="p" /><L d="M16 14L10 23M26 20L23 30M38 21L39 31M50 16L55 25" s="p" w={3} cap="round" /></Sym>
      <Sym><L d="M16 -16Q32 -26 50 -18" s="v" w={4} cap="round" /></Sym>
      <O y={42} r={9} ry={11} f="w" sh={0} /><O y={46} r={6} ry={6} f="h" />
      {/* The nightcap */}
      <S d="M-62 -36Q-54 -88 -8 -98Q46 -104 72 -62Q86 -36 84 -4L70 0Q68 -26 54 -36Q0 -52 -62 -36Z" f="y" /><Clip d="M-62 -36Q-54 -88 -8 -98Q46 -104 72 -62Q86 -36 84 -4L70 0Q68 -26 54 -36Q0 -52 -62 -36Z">{[[-40, -56], [-18, -78], [-10, -52], [14, -86], [22, -58], [44, -74], [56, -48], [74, -30]].map(([x, y]) => <P key={x} d={star(x, y, 6)} f="l" />)}</Clip>
      <S d="M-70 -44Q0 -62 64 -44L62 -28Q0 -46 -68 -28Z" f="i" /><O x={78} y={6} r={13} f="h" sh={3} /><P d={star(78, 6, 12, 9, 0.6)} f="b" />
      <g fill={C.x}><path d="M-82 -64H-62L-74 -46H-62V-41H-84L-71 -59H-82Z" /><path d="M-96 -88H-82L-90 -76H-82V-72H-98L-89 -84H-96Z" /></g>
    </>
  );
}

/** Demand: a king who has never said please. */
function Demand() {
  const face = 'M0 -44H62Q72 -10 62 30Q48 76 0 88Z';
  return (
    <>
      <S d="M-66 -46L-78 -96L-42 -70L-24 -100L0 -72L24 -100L42 -70L78 -96L66 -46Q0 -62 -66 -46Z" f="x" sh={3.5} /><P d="M0 -72L24 -100L42 -70L78 -96L66 -46Q34 -54 0 -54Z" f="d" o={0.45} /><P d="M-66 -46Q0 -62 66 -46L64 -38Q0 -53 -64 -38Z" f="l" />{[[-78, -96], [-24, -100], [24, -100], [78, -96]].map(([x, y]) => <O key={x} x={x} y={y} r={5.5} f="h" sh={1.5} />)}<Sym><S d="M34 -68L42 -58L34 -50L26 -58Z" f="h" sh={1} /></Sym><S d="M0 -72L9 -60L0 -49L-9 -60Z" f="i" sh={1} />
      <Sym><S d={face} f="r" /></Sym><Shade d={face} o={0.2} />
      <Sym>
        <P d="M12 -14L54 -28L50 6Q30 14 12 0Z" f="w" />
        <S d="M2 -8L60 -42L64 -26L14 -2Z" f="n" sh={2.5} /><S d="M8 24Q40 18 56 34Q66 42 78 34Q72 58 52 54Q24 50 0 40V28Z" f="n" sh={2.5} />
      </Sym>
      <EyeHole x={-31} y={-6} d="M-17 -5L18 8Q4 16 -10 10Z" r={5.500} iris="l" rim="w" /><EyeHole x={31} y={-6} d="M17 -5L-18 8Q-4 16 10 10Z" r={5.500} iris="l" rim="w" />
      <S d="M-12 -4H12L16 24Q0 34 -16 24Z" f="h" /><P d="M0 -4H12L16 24Q8 29 0 29Z" f="r" />
      <P d="M-32 48Q0 38 32 48L26 78Q0 86 -26 78Z" f="n" /><P d="M-29 48.500Q0 40 29 48.500L27 52L21 60L15 50L8 59L0 49L-8 59L-15 50L-21 60L-27 52Z" f="i" /><P d="M-23 78L-19 68L-13 77L-7 69L0 78L7 69L13 77L19 68L23 78Q0 85 -23 78Z" f="i" />
      <S d="M-20 80Q0 88 20 80L0 104Z" f="n" sh={2} />
    </>
  );
}

/** Bless: an angel, from the halo to the wings. */
function Bless() {
  const face = 'M0 -56Q48 -56 52 -8Q54 48 0 74Z';
  return (
    <>
      <Sym><g transform="translate(40 22)"><Fan n={6} a={28} b={112} l={62} w={24} f={['i', 'j']} rib="k" /></g></Sym>
      <S d="M-52 -84a52 13 0 1 1 104 0a52 13 0 1 1 -104 0ZM-41 -84a41 7.500 0 1 0 82 0a41 7.500 0 1 0 -82 0Z" f="l" even sh={4} />
      <Sym><S d={face} f="c" /></Sym><Shade d={face} o={0.1} />
      <Sym><S d="M0 -62Q58 -66 62 -14Q70 0 60 14Q62 -2 52 -12Q50 -34 28 -42Q12 -46 0 -40Z" f="x" /><P d="M4 -58Q46 -58 54 -24L51 -24Q42 -54 4 -54ZM6 -50Q34 -50 44 -34L41 -33Q32 -46 6 -46Z" f="d" o={0.6} /></Sym>
      <Sym><S d="M10 4Q26 -12 44 2Q28 18 10 4Z" f="b" sh={1.5} /><P d="M8 3Q27 20 46 1L48 5Q27 26 7 7Z" f="w" /><L d="M14 12L10 18M24 16L22 23M36 15L38 22" s="w" w={2.4} cap="round" /><L d="M14 -14Q28 -22 42 -13" s="d" w={3.4} cap="round" /><O x={36} y={28} r={9} f="b" /></Sym>
      <S d="M-3 8L-7 26Q0 31 7 26L3 8Z" f="b" sh={1} /><P d="M-14 42Q0 48 14 42Q8 54 0 54Q-8 54 -14 42Z" f="r" /><P d="M-14 42Q-6 38 0 42Q6 38 14 42Q0 48 -14 42Z" f="w" />
      <S d="M0 68L10 80L0 98L-10 80Z" f="h" /><P d="M0 68L10 80H-10Z" f="b" />
    </>
  );
}

/** Journey: a globe that has been everywhere. */
function Journey() {
  return (
    <>
      <S d="M-34 98Q0 78 34 98Z" f="d" /><S d="M-5 72H5V90H-5Z" f="x" />
      <path d="M-44 -76A84 84 0 0 0 50 72" fill="none" stroke={C.n} strokeWidth="9" opacity=".25" transform="translate(0 3)" /><path d="M-44 -76A84 84 0 0 0 50 72" fill="none" stroke={C.x} strokeWidth="9" /><path d="M-41 -72A80 80 0 0 0 46 69" fill="none" stroke={C.l} strokeWidth="2.500" />
      <O r={68} f="y" sh={5} /><Clip d={ring(68)}>
        <P d="M-70 -34Q-52 -60 -26 -58Q-6 -58 -8 -44Q-20 -38 -18 -26Q-34 -22 -36 -8Q-50 -6 -52 6L-72 2ZM-40 18Q-20 14 -8 26Q-14 38 -22 44Q-24 60 -32 66L-44 46Q-50 28 -40 18ZM4 -62Q34 -66 60 -40L70 -14Q58 -8 52 -18Q40 -14 30 -24Q18 -18 10 -30Q0 -44 4 -62ZM8 6Q34 -2 46 14Q58 16 60 28Q42 38 40 56Q28 66 22 48Q24 34 10 30Q0 18 8 6Z" f="i" />
        <L d="M-68 0H68M0 -68V68" s="z" w={1.4} o={0.7} /><path d="M0 -68Q-46 0 0 68M0 -68Q46 0 0 68M-62 -28Q0 -14 62 -28M-62 28Q0 42 62 28" fill="none" stroke={C.z} strokeWidth="1.400" opacity=".7" /><P d="M0 -70A70 70 0 0 1 0 70Q46 40 46 0Q46 -40 0 -70Z" f="n" o={0.16} />
      </Clip>
      <Sym><O x={27} y={-2} r={22} f="x" sh={2} /><P d={star(27, -2, 22, 12, 0.8)} f="d" /></Sym><EyeHole x={-27} y={-2} d={ring(15)} r={7.500} iris="r" /><EyeHole x={27} y={-2} d={ring(15)} r={7.500} iris="r" />
      <P d="M-16 38Q2 48 22 36L23 40Q2 53 -17 42Z" f="n" />
      {/* The way, and the plane */}
      <path d="M-62 -26Q-52 -74 0 -80Q36 -84 62 -66" fill="none" stroke={C.h} strokeWidth="4" strokeDasharray="8 6" /><O x={-62} y={-24} r={6} f="h" sh={1.5} />
      <At x={74} y={-60} r={24}><S d="M-20 -4L24 0L-20 4L-14 0Z" f="i" /><S d="M-4 -1L-14 -24H-8L10 -1ZM-4 1L-14 24H-8L10 1Z" f="i" sh={1.5} /><P d="M-20 -4L-26 -13H-21L-14 -2Z" f="h" /></At>
    </>
  );
}

/** Money: a piggy bank, and its fan. */
function Money() {
  const note = (a: number, i: number) => (
    <g key={a} transform={`rotate(${a})`}><S d="M-19 -98H19V-24H-19Z" f={i % 2 ? 'z' : 'i'} /><path d="M-15.500 -94.500H15.500V-28H-15.500Z" fill="none" stroke={i % 2 ? C.p : C.y} strokeWidth="1.200" /><O y={-76} r={10} f={i % 2 ? 'p' : 'y'} /><path d="M4.500 -71H-4.500Q-1.500 -74 -2 -77H-4.500M-2 -77Q-4 -83 1 -83Q4.500 -82.500 4.500 -79.500M-2 -77H2.500" fill="none" stroke={C.i} strokeWidth="1.800" /></g>
  );
  return (
    <>
      {[-66, 66, -44, 44, -22, 22, 0].map((a, i) => note(a, [0, 0, 1, 1, 0, 0, 1][i]))}
      <Sym><S d="M34 -40L74 -58Q80 -24 58 -6Z" f="h" /><P d="M44 -36L68 -48Q70 -28 56 -16Z" f="r" /></Sym>
      <O y={24} r={66} ry={60} f="b" sh={5} /><Clip d="M-66 24a66 60 0 1 0 132 0a66 60 0 1 0 -132 0Z"><P d="M0 -40H70V90H0Z" f="r" o={0.16} /><P d={dots(-66, -36, 132, 120, 13, 1.5)} f="h" o={0.6} /></Clip>
      {/* The slot, and what goes in */}
      <O y={-34} r={15} f="x" sh={2} /><O y={-34} r={11.500} f="l" /><P d="M4.500 -30H-4.500Q-1.500 -33 -2 -36H-4.500V-37.500H-2Q-4 -43 1 -43Q4.500 -42.500 4.500 -39.500H2Q1.500 -41 0 -40Q-1 -39 -.5 -37.500H3V-36H0Q0 -33 -.8 -32H4.500Z" f="d" /><P d="M-24 -28H24V-16Q0 -22 -24 -16Z" f="b" /><P d="M-22 -28Q0 -31 22 -28L22 -24Q0 -27 -22 -24Z" f="n" />
      <EyeHole x={-31} y={8} d={ALMOND} rim="h" r={7.500} iris="d" /><g transform="scale(-1 1)"><EyeHole x={-31} y={8} d={ALMOND} rim="h" r={7.500} iris="d" look={-1} /></g>
      <O y={42} r={27} ry={20} f="h" sh={3} /><O y={40} r={24} ry={16.500} f="b" /><Sym><O x={9} y={41} r={4.5} ry={7} f="w" /></Sym><P d="M-20 68Q0 78 20 68L19 72Q0 83 -19 72Z" f="w" />
    </>
  );
}

/** Chance: the wheel turns, the dice roll. */
function Chance() {
  const Die = () => (
    <>
      <S d="M-36 -30Q-36 -37 -29 -37H27Q34 -37 34 -30V28Q34 35 27 35H-29Q-36 35 -36 28Z" f="r" sh={4} /><P d="M34 -30V28Q34 35 27 35H-29L27 29Q29 29 29 24V-34Q34 -35 34 -30Z" f="w" />
      {[[-22, -23], [20, -23], [-22, 21], [20, 21]].map(([x, y]) => <O key={`${x}${y}`} x={x} y={y} r={6} f="i" />)}
    </>
  );
  return (
    <>
      <g transform="translate(0 6)">{Array.from({ length: 13 }, (_, i) => { const a = (-90 + i * 13.846) * Math.PI / 180, b = a + 13.846 * Math.PI / 180, p = (r: number, t: number) => `${(r * Math.sin(t)).toFixed(1)} ${(-r * Math.cos(t)).toFixed(1)}`; return <g key={i}><P d={`M${p(40, a)}L${p(96, a)}A96 96 0 0 1 ${p(96, b)}L${p(40, b)}Z`} f={i === 6 ? 'x' : i % 2 ? 'h' : 'p'} /><O x={82 * Math.sin((a + b) / 2)} y={-82 * Math.cos((a + b) / 2)} r={4.5} f="i" /></g>; })}
        <path d="M-96 0A96 96 0 0 1 96 0" fill="none" stroke={C.x} strokeWidth="6" /><path d="M-68 0A68 68 0 0 1 68 0" fill="none" stroke={C.l} strokeWidth="2" /></g>
      <O x={-56} y={-62} r={8} f="i" sh={2.5} />
      <At x={-40} y={12} r={-9} s={1.06}><Die /></At><At x={41} y={14} r={7} s={1.06}><Die /></At>
      <EyeHole x={-41} y={11} d={ring(14)} r={7} iris="x" /><EyeHole x={40} y={13} d={ring(14)} r={7} iris="x" />
      <S d="M0 34L12 52L0 76L-12 52Z" f="x" /><P d="M0 34L12 52H-12Z" f="l" />
      <S d="M-30 68Q0 88 30 68Q22 96 0 98Q-22 96 -30 68Z" f="p" /><P d="M-25 74Q0 91 25 74L22 81Q0 95 -22 81Z" f="i" />
    </>
  );
}

/** Sensible: hat, tie and umbrella, even in July. */
function Sensible() {
  const face = 'M0 -40H48V34Q46 66 0 74Z';
  return (
    <>
      <S d="M-16 66H16L22 100H-22Z" f="i" /><S d="M-7 68H7L5 78L12 100H-12L-5 78Z" f="y" sh={1.5} /><P d="M-6 82L7 88V92L-7 86ZM-8 91L8 98V100H2L-9 95Z" f="z" />
      <Sym><O x={50} y={6} r={8} ry={13} f="k" sh={1.5} /><S d={face} f="j" /></Sym><Shade d={face} o={0.12} />
      <Sym><S d="M48 -42V8L40 2V-24L34 -42Z" f="q" sh={1.5} /></Sym>
      <S d="M-52 -42Q-60 -98 0 -98Q60 -98 52 -42Z" f="p" /><P d="M0 -98Q60 -98 52 -42H0Z" f="n" o={0.4} /><P d="M-40 -56Q-42 -82 -20 -89L-18 -84Q-34 -78 -32 -56Z" f="v" /><S d="M-53 -52H53V-40H-53Z" f="r" sh={1.5} /><S d="M-86 -38Q-60 -30 0 -32Q60 -30 86 -38Q82 -22 62 -20Q0 -26 -62 -20Q-82 -22 -86 -38Z" f="p" sh={3.5} /><P d="M-84 -36Q-60 -27 0 -29Q60 -27 84 -36L83 -33Q60 -24 0 -26Q-60 -24 -83 -33Z" f="v" />
      <EyeHole x={-23} y={6} d="M-15 0Q0 -12 15 0Q0 11 -15 0Z" r={6} iris="y" lid="M-16 -14H16V-1H-16Z" /><EyeHole x={23} y={6} d="M-15 0Q0 -12 15 0Q0 11 -15 0Z" r={6} iris="y" lid="M-16 -14H16V-1H-16Z" />
      <Sym><path d="M7 6H40V10Q38 24 23 24Q8 24 7 10Z" fill="none" stroke={C.x} strokeWidth="2.800" /><P d="M10 -9H38V-5H10Z" f="p" /></Sym><L d="M-7 7H7M40 7L48 5M-40 7L-48 5" s="x" w={2.8} />
      <S d="M-4 8L-7 32H8L4 8Z" f="k" sh={1} />
      {/* The umbrella under the nose */}
      <S d="M-60 44L-46 38Q0 34 40 41V49Q0 55 -46 50Z" f="p" sh={2.5} /><P d="M-46 44.500Q0 41 40 45L40 46Q0 43 -46 46Z" f="v" /><L d="M40 45H62Q70 45 70 53Q70 60 63 60Q58 60 58 55" s="x" w={4} cap="round" /><P d="M-2 36.500H5V52H-2Z" f="r" />
      <L d="M-12 62H12" s="d" w={3} cap="round" />
    </>
  );
}

/** Deception: one half of it is a lamb. */
function Deception() {
  const wool = (x: number, y: number, r: number) => <O key={`${x}.${y}`} x={x} y={y} r={r} f="i" sh={2} />;
  return (
    <>
      {/* The fox */}
      <S d="M0 -46L26 -52L82 -98L84 -30L62 10L30 56L0 92Z" f="x" sh={4} /><P d="M34 -46L74 -80L75 -38Z" f="p" /><P d="M42 -46L68 -68L69 -42Z" f="w" /><S d="M84 -30L62 10L30 56L0 92V48Q26 40 38 14Q56 8 84 -30Z" f="i" sh={0} /><P d="M0 -46L14 -49L10 -6L0 30Z" f="d" o={0.55} /><P d="M52 -36L74 -20L58 -16Z" f="d" o={0.55} />
      {/* The lamb */}
      <S d="M0 -46Q-50 -40 -48 6Q-42 60 0 92Z" f="c" sh={4} /><S d="M-46 -14Q-92 -22 -96 12Q-74 26 -44 10Z" f="c" /><P d="M-52 -6Q-78 -10 -86 8Q-68 14 -50 6Z" f="b" />
      {[[-10, -52, 17], [-34, -46, 17], [-52, -28, 14], [-22, -70, 16], [-44, -66, 14], [-4, -78, 12], [-60, -46, 11]].map(([x, y, r]) => wool(x, y, r))}{[[-10, -52], [-34, -46], [-22, -70], [-44, -66]].map(([x, y]) => <path key={x} d={`M${x - 7} ${y + 2}a7 7 0 1 1 9 5`} fill="none" stroke={C.k} strokeWidth="2.200" />)}
      <EyeHole x={-25} y={0} d="M-14 0Q-13 -16 0 -16Q13 -16 14 0Q13 14 0 14Q-13 14 -14 0Z" r={8} iris="z" rim="b" />
      <EyeHole x={33} y={-8} d="M-19 10L-6 -2L22 -10Q18 8 2 13Q-10 15 -19 10Z" r={6.500} iris="l" rim="d" /><S d="M10 -10L36 -30L62 -34L38 -20Z" f="d" sh={1.5} />
      <O x={-32} y={26} r={8} f="b" />
      {/* One nose, one seam */}
      <S d="M0 66L-15 56Q-14 48 0 48Q18 46 20 54Z" f="p" sh={2} /><P d="M0 78Q-14 84 -20 74L-17 72Q-11 78 0 74ZM0 78Q18 78 30 62L27 60Q16 73 0 74Z" f="n" /><P d="M10 74L13 84L18 70ZM22 65L25 74L28 61Z" f="#fff" />
      <L d="M0 -88V44" s="n" w={1.6} />{[-66, -48, -30, -12, 6, 24].map(y => <L key={y} d={`M-6 ${y - 3}L6 ${y + 3}`} s="n" w={2.6} cap="round" />)}
    </>
  );
}

export const MASKS1: Record<string, () => ReactNode> = {
  actuellement: Actually, librairie: Library, assister: Assist, attendre: Attend, rester: Rest, demander: Demand,
  blesser: Bless, journee: Journey, monnaie: Money, chance: Chance, sensible: Sensible, deception: Deception,
};
