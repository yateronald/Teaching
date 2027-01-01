// The faces of the book, as portraits: cut out of two papers, one in the light, one in the
// shade, which meet along the nose. 0 0 is between the eyes; a head is about 200 high.
import type { ReactNode } from 'react';
import { C, Clip, dots, ink, L, O, P, S, SKIN, star, Sym, type Skin } from './kit';

export type Mood = 'calm' | 'smile' | 'oh' | 'doubt' | 'laugh';
export type Cast = 'olive' | 'barnabe' | 'fatou';

interface FaceProps { skin: Skin; /** Half of the outline, from the middle line. */ d: string; /** The line where the light stops. */ nose: string; mood: Mood; iris: string; lip: string; lip2: string; brow: string; /** Thick or thin. */ bw?: number; /** Where the mouth is. */ my?: number; ex?: number; lash?: boolean; age?: boolean; eye?: number }
function Eye({ x, open, iris, skin, lash, side, s }: { x: number; open: number; iris: string; skin: readonly string[]; lash?: boolean; side: 1 | -1; s: number }) {
  // `open`: 1 wide open, 0.55 half shut, 0 shut.
  const h = 13 * open, d = `M-20 1Q-9 ${-h - 2} 3 ${-h}Q15 ${-h + 1} 20 -2Q12 ${h * 0.72 + 1} -1 ${h * 0.75 + 1}Q-13 ${h * 0.66 + 1} -20 1Z`;
  return (
    <g transform={`translate(${x} 0) scale(${side * s} ${s})`}>
      <path d={`M-24 0Q-10 ${-h - 15} 6 ${-h - 13}Q20 ${-h - 9} 26 -4Q14 ${-h - 2} 3 ${-h - 1}Q-12 ${-h - 2} -24 0Z`} fill={skin[2]} opacity=".55" />
      {open > 0.1 ? <><path d={d} fill="#fffaf0" /><Clip d={d}><g className="mq-look" style={{ ['--far' as string]: side * 0.9 }}><circle cy={-1.5} r="8.800" fill={ink(iris)} /><circle cy={-1.5} r="4.200" fill={C.n} /><circle cx={side * 2.8} cy="-4.800" r="1.900" fill="#fff" /></g></Clip></> : null}
      <path d={`M-22 3Q-11 ${-h - 4} 3 ${-h - 3}Q16 ${-h - 1} ${lash ? 27 : 22} ${lash ? -9 : -3}Q18 ${-h + 5} 3 ${-h + 1.5}Q-10 ${-h + 1} -22 3Z`} fill={C.n} />
      {lash && open <= 0.1 && <path d="M-12 4L-15 10M0 5V12M12 3L16 9" stroke={C.n} strokeWidth="2.600" strokeLinecap="round" />}
    </g>
  );
}
function Mouth({ mood, y, lip, lip2 }: { mood: Mood; y: number; lip: string; lip2: string }) {
  const a = ink(lip), b = ink(lip2);
  return (
    <g transform={`translate(0 ${y})`}>
      {mood === 'oh' ? <><path d="M-12 0Q-10 -12 0 -11Q10 -12 12 0Q11 14 0 14Q-11 14 -12 0Z" fill={a} /><path d="M-7 1Q-6 -6 0 -6Q6 -6 7 1Q6 8 0 8Q-6 8 -7 1Z" fill={C.n} /></>
        : mood === 'laugh' ? <><path d="M-27 -6Q-12 -9 0 -5Q12 -9 27 -6Q22 20 0 21Q-22 20 -27 -6Z" fill={a} /><path d="M-22 -3Q0 0 22 -3L20 4Q0 8 -20 4Z" fill="#fffaf0" /><path d="M-12 14Q0 9 12 14Q6 18 0 18Q-6 18 -12 14Z" fill={b} /></>
          : mood === 'smile' ? <><path d="M-25 -5Q-11 -7 -5 -6Q0 -3 5 -6Q11 -7 25 -5Q14 4 0 4Q-14 4 -25 -5Z" fill={a} /><path d="M-25 -5Q-13 2 0 2Q13 2 25 -5Q16 14 0 14Q-16 14 -25 -5Z" fill={b} /></>
            : mood === 'doubt' ? <><path d="M-20 3Q-8 -4 -3 -4Q2 -2 6 -5Q14 -8 23 -6Q12 1 0 2Q-10 4 -20 3Z" fill={a} /><path d="M-20 3Q-8 3 0 1Q12 -1 23 -6Q18 8 2 10Q-12 11 -20 3Z" fill={b} /></>
              : <><path d="M-22 0Q-9 -6 -4 -6Q0 -3 4 -6Q9 -6 22 0Q12 2 0 1.500Q-12 2 -22 0Z" fill={a} /><path d="M-22 0Q-10 2 0 1.500Q10 2 22 0Q14 10 0 10Q-14 10 -22 0Z" fill={b} /></>}
    </g>
  );
}
function Face({ skin, d, nose, mood, iris, lip, lip2, brow, bw = 7, my = 60, ex = 31, lash, age, eye = 1 }: FaceProps) {
  const k = SKIN[skin], open = { calm: 0.8, smile: 0.72, oh: 1.12, doubt: 0.6, laugh: 0.34 }[mood] * eye, up = { calm: 0, smile: -2, oh: -9, doubt: 0, laugh: -5 }[mood];
  const Brow = ({ side }: { side: 1 | -1 }) => { const y = -32 + up + (mood === 'doubt' ? (side < 0 ? -9 : 5) : 0), lean = mood === 'doubt' ? (side < 0 ? -6 : 5) : mood === 'oh' ? -4 : 0; return <path d={`M-22 ${2 + bw / 2}Q-4 ${-bw - 3} 24 ${1 + lean / 3}L23 ${4 + lean / 3}Q-2 ${-bw * 0.2} -21 ${2 + bw * 1.2}Z`} transform={`translate(${side * (ex + 1)} ${y}) scale(${side} 1) rotate(${lean})`} fill={ink(brow)} />; };
  return (
    <>
      <S d={`${d}${mirror(d)}`} f={k[0]} sh={0} e={0} />
      <Clip d={`${d}${mirror(d)}`}><path d={nose} fill={k[1]} /></Clip>
      {/* The foot of the nose, and the side of it that is in the light */}
      <path d="M-11 32Q-4 39 4 36Q10 36 14 31L15 27Q8 32 2 31.500Q-6 33 -10 29Z" fill={k[2]} />
      {mood === 'smile' || mood === 'laugh' ? <Sym><path d="M28 34Q35 44 32 56Q33 44 25 37Z" fill={k[2]} opacity=".75" /></Sym> : null}
      {age && <><Sym><path d="M26 30Q38 42 36 60Q34 44 23 33ZM50 12Q56 16 57 22Q53 17 48 14ZM17 17Q31 25 44 17Q31 29 17 17Z" fill={k[2]} opacity=".6" /></Sym><path d="M-30 -62Q0 -70 30 -62Q0 -66 -30 -62ZM-24 -74Q0 -81 24 -74Q0 -77.500 -24 -74Z" fill={k[2]} opacity=".6" /></>}
      <Sym><ellipse cx="43" cy="30" rx="13" ry="9" fill={C.h} opacity={skin === 'd' ? 0.16 : 0.24} /></Sym>
      <Eye x={-ex} open={open} iris={iris} skin={k} lash={lash} side={-1} s={1} /><Eye x={ex} open={mood === 'doubt' ? open * 1.25 : open} iris={iris} skin={k} lash={lash} side={1} s={1} />
      <Brow side={-1} /><Brow side={1} />
      <Mouth mood={mood} y={my} lip={lip} lip2={lip2} />
    </>
  );
}
/** The other half of an outline that is folded down the middle: the x of every point changes its sign. */
export function mirror(d: string) {
  let i = 0;
  return d.replace(/([a-zA-Z])|(-?\d*\.?\d+)/g, (m, c) => { if (c) { i = 0; if (c === 'H') return c; return c; } i++; return i % 2 ? String(-Number(m)) : m; });
}
const NOSE = 'M10 -130L7 -60Q3 -34 6 -18L18 24Q19 31 9 34L3 38Q7 46 4 52Q8 62 5 72Q10 84 6 120H120V-130Z';

function Olive({ mood }: { mood: Mood }) {
  return (
    <>
      {/* Bob, behind */}
      <S d="M0 -118C64 -120 96 -74 92 -10C90 34 92 58 78 92L36 84H-36L-78 92C-92 58 -90 34 -92 -10C-96 -74 -64 -120 0 -118Z" f="n" sh={4} />
      <P d="M-20 70H20V130H-20Z" f={SKIN.b[1]} /><P d="M-20 84Q0 106 20 84V98Q0 120 -20 98Z" f={SKIN.b[2]} o={0.6} />
      {/* Coat and scarf */}
      <S d="M-28 116Q-88 124 -110 160L-122 232H122L110 160Q88 124 28 116L0 150Z" f="x" sh={4} /><P d="M0 150L28 116Q88 124 110 160L122 232H0Z" f="d" o={0.42} /><S d="M-30 114L-62 128L-54 172L-8 232L0 176Z" f="l" sh={3} /><S d="M30 114L62 128L54 172L8 232L0 176Z" f="x" sh={3} />
      <S d="M-38 104Q0 128 38 104L44 128Q0 156 -44 128Z" f="h" sh={3} /><S d="M-12 134L18 138L30 200L6 206L-8 164Z" f="h" sh={3} /><P d="M-42 114Q0 142 42 114L43 120Q0 149 -43 120ZM8 196L29 191L30 195L9 200Z" f="i" />
      <Face skin="b" mood={mood} iris="d" lip="r" lip2="h" brow="n" bw={6} lash d="M0 -104C46 -104 68 -66 66 -20C65 30 38 76 0 92Z" nose={NOSE} my={58} />
      {/* Freckles */}
      <path d={[[-46, 18], [-39, 23], [-51, 26], [-33, 17], [-44, 32], [38, 20], [46, 25], [52, 18], [44, 32]].map(([x, y]) => `M${x - 1.5} ${y}a1.500 1.500 0 1 0 3 0a1.500 1.500 0 1 0 -3 0Z`).join('')} fill={SKIN.b[2]} opacity=".75" />
      {/* The fringe, cut straight */}
      <S d="M-70 -8C-84 -70 -52 -112 0 -112C52 -112 84 -70 70 -8L60 6Q62 -22 54 -42Q0 -58 -54 -42Q-62 -22 -60 6Z" f="n" sh={3} />
      <P d="M-44 -46L-40 -88L-36 -48ZM-22 -51L-18 -98L-14 -52ZM2 -53L4 -102L10 -52.500ZM26 -50L26 -96L34 -48.500ZM-64 -14L-62 -60L-57 -34ZM64 -14L62 -60L57 -34Z" f="q" /><P d="M-60 -74Q-34 -106 6 -104Q-30 -98 -52 -66Z" f="v" />
      <Sym><O x={74} y={52} r={7} f="l" sh={2} /></Sym>
      {/* A pencil: she is a journalist */}
      <g transform="translate(76 -34) rotate(-62)"><S d="M-46 -5H26L38 0L26 5H-46Z" f="h" sh={2} /><P d="M26 -5L38 0L26 5Z" f="i" /><P d="M33 -2L38 0L33 2Z" f="n" /><P d="M-46 -5H-38V5H-46Z" f="l" /></g>
    </>
  );
}
function Fatou({ mood }: { mood: Mood }) {
  const cap = 'M-66 -20C-74 -84 -40 -116 0 -116C40 -116 74 -84 66 -20L60 -26Q58 -56 42 -66Q0 -76 -42 -66Q-58 -56 -60 -26Z';
  return (
    <>
      <P d="M-19 60H19V130H-19Z" f={SKIN.d[1]} /><P d="M-19 84Q0 104 19 84V98Q0 118 -19 98Z" f={SKIN.d[2]} />
      <S d="M-24 118Q-86 126 -106 158L-118 232H118L106 158Q86 126 24 118Z" f="q" sh={4} /><P d="M0 118H24Q86 126 106 158L118 232H0Z" f="p" /><S d="M-32 106Q0 120 32 106L34 130Q0 146 -34 130Z" f="r" sh={3} /><P d="M0 113Q18 112 32 106L34 130Q18 138 0 138Z" f="w" />
      <L d="M0 140V232" s="n" w={2} />{[158, 184, 210].map(y => <O key={y} x={-12} y={y} r={5} f="l" sh={2} />)}<Sym><S d="M52 128L104 152L108 170L50 142Z" f="r" sh={2} /><P d="M54 134L104 157L105 161L53 138Z" f="l" /></Sym>
      {/* Her number: 1 */}
      <S d="M34 172H78V200H34Z" f="x" sh={2} /><O x={40} y={186} r={2.5} f="p" /><P d="M57 177H65V195H58V184L53 186V180Z" f="p" />
      <Sym><O x={64} y={4} r={9} ry={14} f={SKIN.d[1]} /></Sym>
      <Face skin="d" mood={mood} iris="n" lip="w" lip2="r" brow="n" bw={5} lash age={false} eye={0.86} d="M0 -106C44 -106 64 -74 64 -22C66 10 60 34 44 60C30 80 16 90 0 92Z" nose={NOSE} my={59} />
      <Sym><path d="M50 14Q46 34 34 46Q50 40 58 16Z" fill={SKIN.d[2]} opacity=".5" /><path d="M27 34Q36 44 34 58Q33 46 24 37Z" fill={SKIN.d[2]} opacity=".7" /></Sym>
      <S d={cap} f="#dcd6e0" sh={3} /><Clip d={cap}><P d={dots(-78, -118, 156, 104, 12, 3.4)} f="#b8aec4" /><P d="M12 -120H90V0H40Z" f="n" o={0.14} /></Clip>
      <Sym><path d="M66 22a17 17 0 1 0 .1 0ZM66 30a10 10 0 1 1 -.1 0Z" fill={C.n} opacity=".3" transform="translate(0 3)" fillRule="evenodd" /><path d="M66 22a17 17 0 1 0 .1 0ZM66 30a10 10 0 1 1 -.1 0Z" fill={C.l} fillRule="evenodd" /></Sym>
    </>
  );
}
function Barnabe({ mood }: { mood: Mood }) {
  return (
    <>
      {/* Tufts, behind the ears */}
      <Sym><S d="M50 -34L88 -52L78 -34L98 -26L82 -14L94 2L74 6L78 22L56 18Z" f="i" sh={3} /></Sym>
      <P d="M-17 60H17V130H-17Z" f={SKIN.a[1]} />
      <S d="M-26 120Q-84 128 -100 158L-110 232H110L100 158Q84 128 26 120L0 176Z" f="h" sh={4} /><P d="M0 176L26 120Q84 128 100 158L110 232H0Z" f="r" /><P d="M-22 116H22L0 190Z" f="i" /><P d="M0 116H22L0 190Z" f="j" />
      <S d="M-28 116Q-60 126 -62 150L-4 232L0 190Z" f="p" sh={3} /><S d="M28 116Q60 126 62 150L4 232L0 190Z" f="n" sh={3} />
      <Sym><O x={58} y={8} r={10} ry={17} f={SKIN.a[1]} sh={2} /><path d="M58 0Q64 6 59 16Q60 8 56 4Z" fill={SKIN.a[2]} /></Sym>
      <Face skin="a" mood={mood === 'laugh' ? 'smile' : mood} iris="y" lip="r" lip2="b" brow="i" bw={13} age eye={0.86} d="M0 -118C40 -118 58 -88 58 -40C60 12 52 60 34 86C22 100 10 104 0 104Z" nose="M10 -130L7 -60Q3 -34 6 -18L22 30Q23 38 10 40L4 44Q8 50 4 56Q8 66 5 74Q10 84 6 130H120V-130Z" my={64} />
      <path d="M-14 38Q-4 46 6 43Q14 42 20 36L21 31Q10 38 2 37.500Q-8 39 -13 33Z" fill={SKIN.a[2]} />
      {/* The beard, in a point */}
      <S d="M-54 24Q-46 62 -26 74Q0 84 26 74Q46 62 54 24Q58 70 40 102L0 158L-40 102Q-58 70 -54 24Z" f="i" sh={3} /><P d="M6 80Q28 76 40 62Q50 48 54 24Q58 70 40 102L0 158Z" f="j" /><P d="M-22 90L-6 142L-12 92ZM-38 66L-28 100L-31 68ZM12 92L6 142L22 90ZM31 68L28 100L38 66Z" f="k" o={0.8} />
      <Mouth mood={mood} y={70} lip="r" lip2="b" />
      <Sym><S d="M0 46Q22 44 32 56Q42 68 62 56Q54 80 32 74Q14 70 0 58Z" f="i" sh={2.5} /><path d="M6 52Q24 52 32 64" fill="none" stroke={C.k} strokeWidth="2.200" /></Sym>
      <S d="M-34 124L0 138L34 124V152L0 142L-34 152Z" f="i" sh={3} /><S d="M-7 131H7V146H-7Z" f="k" sh={1.5} />
      {/* A monocle would have been too much: a small moon on the lapel */}
      <P d={star(-42, 168, 9, 8, 0.5)} f="l" />
    </>
  );
}
const HEADS: Record<Cast, (p: { mood: Mood }) => ReactNode> = { olive: Olive, fatou: Fatou, barnabe: Barnabe };
/** Head and shoulders. */
export const Head = ({ who, mood = 'calm' }: { who: Cast; mood?: Mood }) => { const H = HEADS[who]; return <H mood={mood} />; };
