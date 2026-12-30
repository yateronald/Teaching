// Cut paper: the colours of the sheets, the letters cut with scissors, and the few
// shapes that come back in every picture. Everything is drawn with code.
import { memo, type ReactNode } from 'react';
import { seeded } from '../../art/geometry';

export const C = {
  ink: '#22304f', red: '#e0492f', orange: '#ee8a2b', yellow: '#f8c230', green: '#3a9457', leaf: '#86bf5c', teal: '#1d8285',
  blue: '#3c86c8', sky: '#b7e1f0', night: '#2a3966', pink: '#f6aeb0', rose: '#e76f8d', violet: '#7a5ba3', brown: '#85553a',
  tan: '#dba66b', sand: '#f3dba8', cream: '#fff3d9', white: '#fffdf7', grey: '#8f9aa9', slate: '#66718a', gold: '#d99a1d',
} as const;

/* ── Letters ──────────────────────────────────────────────────────────────── */

/** Each letter is a wide stroke: [its width, its line], in a box 100 high. */
const P = 'M14 100V11H40Q62 11 62 33Q62 56 40 56H14';
const O = 'M44 11Q75 11 75 50Q75 89 44 89Q13 89 13 50Q13 11 44 11Z';
const LETTERS: Record<string, [number, string]> = {
  A: [84, 'M9 100L42 6L75 100M24 70H60'], B: [76, 'M14 100V0M4 11H36Q58 11 58 30Q58 48 36 48H14M36 48Q64 48 64 69Q64 89 36 89H4'],
  C: [76, 'M71 26Q60 11 42 11Q13 11 13 50Q13 89 42 89Q60 89 71 74'], D: [80, 'M14 100V0M4 11H32Q67 11 67 50Q67 89 32 89H4'],
  E: [64, 'M62 11H14V89H62M14 49H54'], F: [62, 'M62 11H14V100M14 51H52'], G: [82, 'M70 26Q59 11 42 11Q13 11 13 50Q13 89 42 89Q69 89 69 55H42'],
  H: [80, 'M14 0V100M66 0V100M14 49H66'], I: [28, 'M14 0V100'], J: [58, 'M44 0V64Q44 89 25 89Q9 89 4 73'], K: [78, 'M14 0V100M71 1L18 55M35 41L72 99'],
  L: [62, 'M14 0V89H62'], M: [100, 'M14 100V12L50 66L86 12V100'], N: [82, 'M14 100V6L68 94V0'], O: [88, O], P: [70, P], Q: [92, `${O}M52 62L84 98`],
  R: [74, `${P}M36 56L68 100`], S: [70, 'M62 23Q51 11 34 11Q12 11 12 29Q12 45 34 49Q59 53 59 71Q59 89 34 89Q17 89 6 75'], T: [72, 'M0 11H72M36 11V100'],
  U: [80, 'M14 0V58Q14 89 40 89Q66 89 66 58V0'], V: [84, 'M8 0L42 92L76 0'], W: [112, 'M7 0L30 88L56 20L82 88L105 0'], X: [80, 'M8 1L72 99M72 1L8 99'], Y: [80, 'M7 0L40 52L73 0M40 50V100'], Z: [72, 'M4 11H60L11 89H68'],
  '?': [64, 'M7 27Q14 11 32 11Q54 11 54 30Q54 43 41 50Q31 55 31 69M31 81V100'], '!': [28, 'M14 0V66M14 80V100'], '’': [24, 'M15 -2L9 26'], ',': [24, 'M15 82L8 112'], '-': [44, 'M4 52H40'],
  0: [88, O], 1: [48, 'M4 28L30 10V100'], 2: [70, 'M9 30Q12 11 34 11Q57 11 57 32Q57 48 12 89H66'], 3: [68, 'M8 24Q16 11 33 11Q55 11 55 29Q55 47 28 47Q58 47 58 69Q58 89 33 89Q14 89 6 75'],
  4: [78, 'M56 100V12L10 70H76'], 5: [70, 'M60 11H18L15 46Q24 40 35 40Q58 40 58 64Q58 89 33 89Q16 89 7 77'], 6: [74, 'M56 10Q14 24 14 62Q14 89 38 89Q61 89 61 65Q61 44 38 44Q22 44 15 58'],
  7: [68, 'M3 11H58L26 100'], 8: [72, 'M36 11Q56 11 56 29Q56 47 36 47Q16 47 16 29Q16 11 36 11ZM36 47Q61 47 61 69Q61 89 36 89Q11 89 11 69Q11 47 36 47Z'], 9: [74, 'M18 90Q60 76 60 38Q60 11 36 11Q13 11 13 35Q13 56 36 56Q52 56 59 42'],
};
const ACCENTS: Record<string, string> = { '\u0300': 'M-15 -30L11 -14', '\u0301': 'M15 -30L-11 -14', '\u0302': 'M-20 -12L0 -30L20 -12', '\u0308': 'M-16 -24V-10M16 -24V-10' };

interface Laid { ch: string; x: number; w: number; d: string; accent?: string }
/** The letters of a line, one after the other. */
function lay(text: string, gap: number): { list: Laid[]; width: number } {
  const list: Laid[] = [];
  let x = 0;
  for (const ch of text.toUpperCase().replace(/Œ/g, 'OE').normalize('NFD')) {
    if (ACCENTS[ch]) { list[list.length - 1].accent = ACCENTS[ch]; continue; }
    if (ch === ' ') { x += 34; continue; }
    if (ch === '\u0327') { list[list.length - 1].accent = 'M4 96Q14 104 0 114'; continue; }
    const [w, d] = LETTERS[ch] ?? [0, ''];
    if (w) { list.push({ ch, x, w, d }); x += w + gap; }
  }
  return { list, width: x - gap };
}

/** Letters cut out of coloured paper, each a little askew. Drawn inside a picture: `x`, `y` is the top left corner. */
export const Cut = memo(function Cut({ text, x = 0, y = 0, size = 100, inks, gap = 12, thick = 23, seed = 7, shade = '#22304f', depth = 5, middle }: {
  text: string; x?: number; y?: number; size?: number; inks: readonly string[]; gap?: number; thick?: number; seed?: number; shade?: string | null; depth?: number; middle?: boolean;
}) {
  const rnd = seeded(seed);
  const { list, width } = lay(text, gap);
  const k = size / 100;
  return (
    <g transform={`translate(${x - (middle ? (width * k) / 2 : 0)} ${y}) scale(${k})`} fill="none" strokeWidth={thick} strokeLinejoin="bevel">
      {list.map((l, i) => {
        const turn = (rnd() - 0.5) * 7, up = (rnd() - 0.5) * 7;
        const accent = l.accent && <path d={l.accent} transform={`translate(${l.w / 2} 0)`} strokeWidth={thick * 0.68} />;
        return (
          <g key={i} transform={`translate(${l.x} ${up.toFixed(1)}) rotate(${turn.toFixed(1)} ${l.w / 2} 50)`}>
            {shade && <g stroke={shade} opacity=".22" transform={`translate(${depth * 0.6} ${depth})`}><path d={l.d} />{accent}</g>}
            <g stroke={inks[i % inks.length]}><path d={l.d} />{accent}</g>
          </g>
        );
      })}
    </g>
  );
});

/** A title in cut letters, on one line or several. */
export function CutTitle({ lines, inks, className, thick, seed = 5 }: { lines: string[]; inks: readonly string[]; className?: string; thick?: number; seed?: number }) {
  const widths = lines.map(l => lay(l, 12).width);
  const w = Math.max(...widths) + 24, step = 142;
  return (
    <svg className={className} viewBox={`-12 -38 ${w} ${lines.length * step + 8}`} role="img" aria-label={lines.join(' ')}>
      {lines.map((l, i) => <Cut key={l} text={l} x={w / 2 - 12} y={i * step} middle inks={[...inks.slice(i), ...inks.slice(0, i)]} seed={seed + i * 11} thick={thick} />)}
    </svg>
  );
}

/* ── Shapes that come back ────────────────────────────────────────────────── */

export const Cloud = ({ x, y, s = 1, fill = C.white, className }: { x: number; y: number; s?: number; fill?: string; className?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path className={className} d="M-30 10Q-42 9 -40 -2Q-37 -12 -25 -10Q-20 -25 -4 -22Q6 -30 17 -20Q30 -21 31 -9Q43 -8 41 3Q39 11 28 10Z" fill={fill} /></g>
);

export const Sun = ({ x, y, r = 24 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className="kd-spin">{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-r * 0.2} ${-r * 1.24}L${r * 0.02} ${-r * 1.75}L${r * 0.22} ${-r * 1.22}Z`} transform={`rotate(${i * 36})`} fill={i % 2 ? C.orange : C.yellow} />)}</g>
    <circle r={r} fill={C.yellow} /><path d={`M${-r * 0.7} ${r * 0.7}A${r} ${r} 0 0 0 ${r} 0A${r * 1.25} ${r * 1.25} 0 0 1 ${-r * 0.7} ${r * 0.7}Z`} fill={C.orange} opacity=".35" />
  </g>
);

export const Tree = ({ x, y, s = 1, fill = C.green, dark = '#2c7747' }: { x: number; y: number; s?: number; fill?: string; dark?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-6 0L-4 -46H5L8 0Z" fill={C.brown} />
    <path d="M0 -118Q30 -114 32 -88Q46 -70 30 -54Q18 -36 -4 -42Q-34 -36 -38 -62Q-46 -84 -28 -96Q-22 -116 0 -118Z" fill={fill} />
    <path d="M32 -88Q46 -70 30 -54Q18 -36 -4 -42Q18 -50 22 -66Q34 -74 32 -88Z" fill={dark} opacity=".55" />
  </g>
);

export const Flower = ({ x, y, s = 1, fill = C.red, eye = C.yellow, stem = 18 }: { x: number; y: number; s?: number; fill?: string; eye?: string; stem?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M0 0V${-stem}`} stroke="#2c7747" strokeWidth="2.4" /><path d={`M0 ${-stem * 0.3}Q9 ${-stem * 0.3 - 9} 11 ${-stem * 0.3 - 1}Q7 ${-stem * 0.3 + 4} 0 ${-stem * 0.3}Z`} fill={C.green} />
    {[0, 72, 144, 216, 288].map(a => <ellipse key={a} cx="0" cy={-stem - 6.5} rx="4.6" ry="6" fill={fill} transform={`rotate(${a} 0 ${-stem})`} />)}
    <circle cx="0" cy={-stem} r="3.6" fill={eye} />
  </g>
);

/** The red balloon that Filou has run off with. `x`, `y`: where its string is held. */
export const Balloon = ({ x, y, s = 1, fill = C.red, string = 46, className = 'kd-float' }: { x: number; y: number; s?: number; fill?: string; string?: number; className?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><g className={className}>
    <path d={`M0 0Q7 ${-string * 0.35} 0 ${-string * 0.6}T0 ${-string}`} fill="none" stroke={C.ink} strokeWidth="1.3" />
    <path d={`M-4 ${-string + 4}L0 ${-string - 3}L4 ${-string + 4}Z`} fill={fill} />
    <path d={`M0 ${-string}Q-21 ${-string - 15} -20 ${-string - 34}Q-18 ${-string - 54} 0 ${-string - 54}Q18 ${-string - 54} 20 ${-string - 34}Q21 ${-string - 15} 0 ${-string}Z`} fill={fill} />
    <path d={`M-11 ${-string - 30}Q-12 ${-string - 43} -3 ${-string - 47}`} fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" opacity=".6" />
  </g></g>
);

export const Star = ({ x, y, r, fill = C.yellow }: { x: number; y: number; r: number; fill?: string }) => (
  <path transform={`translate(${x} ${y}) scale(${r / 10})`} d="M0 -10L2.8 -3.4L9.8 -3L4.4 1.6L6.2 8.6L0 4.8L-6.2 8.6L-4.4 1.6L-9.8 -3L-2.8 -3.4Z" fill={fill} />
);

/** The print of a paw: what Filou leaves where he has been. */
export const Paw = ({ x = 0, y = 0, s = 1, turn = 0, fill = C.ink }: { x?: number; y?: number; s?: number; turn?: number; fill?: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`} fill={fill}>
    <path d="M0 -1Q6 -1 9 6Q11 12 5 12.4Q0 11 -5 12.4Q-11 12 -9 6Q-6 -1 0 -1Z" /><ellipse cx="-10" cy="-2" rx="3" ry="4.2" transform="rotate(-22 -10 -2)" /><ellipse cx="-3.8" cy="-7.6" rx="3.1" ry="4.5" transform="rotate(-6 -4 -8)" /><ellipse cx="3.8" cy="-7.6" rx="3.1" ry="4.5" transform="rotate(6 4 -8)" /><ellipse cx="10" cy="-2" rx="3" ry="4.2" transform="rotate(22 10 -2)" />
  </g>
);

export const Drawing = ({ box, className, label, children, fill = false }: { box: string; className?: string; label?: string; children: ReactNode; /** Fills its place: what is outside is cut. */ fill?: boolean }) => (
  <svg viewBox={box} className={className} preserveAspectRatio={fill ? 'xMidYMax slice' : 'xMidYMid meet'} {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}>{children}</svg>
);
