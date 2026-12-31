// How everything in « Le jour et la nuit » is drawn: cut-out shapes, no outline, and names
// instead of colours. A name has two values, one by day and one by night (.jn-day and
// .jn-night in contraires.css): a picture is drawn once and lit twice.
import { createContext, useContext, type ReactNode } from 'react';

const NAMES: Record<string, string> = {
  p: '--jp', k: '--jk', a: '--ja', b: '--jb', c: '--jc', d: '--jd', e: '--je', w: '--jw', y: '--jy', l: '--jl', g: '--jg', t: '--jt', u: '--ju', v: '--jv', r: '--jr', s1: '--s1', s2: '--s2', s3: '--s3', s4: '--s4',
};
/** p: the paper, which is also the sky; k: the ink; a, b, c: three tints between them; d: always dark; e: dark clothes; w: always light;
    y: the sun; l: a window, dull by day and lit by night; g: the light on things near a lamp; t: the ink of the chapter, u: the
    same one lighter, v: darker; r: wood; s1–s4: skins. */
export const ink = (f: string) => (f === 'n' ? 'none' : NAMES[f] ? `var(${NAMES[f]})` : f);

/** 1: it is night in this picture. */
export const Night = createContext<0 | 1>(0);
export const useNight = () => useContext(Night);
/** The picture is seen in a mirror: what is written in it must not be. */
const Mirror = createContext(false);

interface Paint { f?: string; s?: string; w?: number; o?: number; cap?: 'butt'; dash?: string }
const paint = ({ f = 'k', s, w = 2, o, cap, dash }: Paint) => ({ fill: ink(f), ...(s ? { stroke: ink(s), strokeWidth: w, strokeLinecap: cap ?? ('round' as const), strokeLinejoin: 'round' as const, strokeDasharray: dash } : {}), ...(o !== undefined ? { opacity: o } : {}) });
export const P = ({ d, ...x }: Paint & { d: string }) => <path d={d} {...paint(x)} />;
export const R = ({ x, y, w, h, r, f, o }: { x: number; y: number; w: number; h: number; r?: number; f?: string; o?: number }) => <rect x={x} y={y} width={w} height={h} rx={r} fill={ink(f ?? 'k')} opacity={o} />;
export const O = ({ x = 0, y = 0, r, ry, ...p }: Paint & { x?: number; y?: number; r: number; ry?: number }) => <ellipse cx={x} cy={y} rx={r} ry={ry ?? r} {...paint(p)} />;
/** A line: a stroke, and nothing in it. */
export const L = ({ d, s = 'k', w = 2, o, cap, dash }: { d: string; s?: string; w?: number; o?: number; cap?: 'butt'; dash?: string }) => <P d={d} f="n" s={s} w={w} o={o} cap={cap} dash={dash} />;
export const At = ({ x = 0, y = 0, s = 1, r = 0, flip, className, children }: { x?: number; y?: number; s?: number; r?: number; flip?: boolean; className?: string; children: ReactNode }) => (
  <g className={className} transform={`translate(${x} ${y})${r ? ` rotate(${r})` : ''}${s !== 1 || flip ? ` scale(${flip ? -s : s} ${s})` : ''}`}>{children}</g>
);
/** Letters in a picture. */
export function Letters({ x, y, size, children, f = 'k', w = 800, serif }: { x: number; y: number; size: number; children: string; f?: string; w?: number; serif?: boolean }) {
  const back = useContext(Mirror);
  return <text transform={`translate(${x} ${y})${back ? ' scale(-1 1)' : ''}`} textAnchor="middle" fontSize={size} fontWeight={serif ? 400 : w} fill={ink(f)} style={{ fontFamily: serif ? "'Bk Display', Georgia, serif" : "'Plus Jakarta Sans', sans-serif" }}>{children}</text>;
}

interface PicProps { children: ReactNode; n?: 0 | 1; view?: string; at?: string; flip?: boolean; className?: string }
/** A picture, by day or by night. */
export function Pic({ children, n = 0, view = '0 0 300 300', at = 'xMidYMid meet', flip, className = '' }: PicProps) {
  const [x, , w] = view.split(' ').map(Number);
  return (
    <Night.Provider value={n}><Mirror.Provider value={!!flip}>
      <svg viewBox={view} preserveAspectRatio={at} className={`jn-pic ${n ? 'jn-night' : 'jn-day'} ${className}`} aria-hidden="true">{flip ? <g transform={`translate(${2 * x + w} 0) scale(-1 1)`}>{children}</g> : children}</svg>
    </Mirror.Provider></Night.Provider>
  );
}

/* ── Things that come back in many pictures ───────────────────────────────── */

export const seeded = (seed: number) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
/** A few stars: always at the same places. */
export function Stars({ n = 18, seed = 7, w = 300, h = 66, y = 28 }: { n?: number; seed?: number; w?: number; h?: number; y?: number }) {
  const rnd = seeded(seed), night = useNight();
  if (!night) return null;
  return <g>{Array.from({ length: n }, (_, i) => { const a = rnd() * w, b = y + rnd() * h, r = 0.7 + rnd() * 1.1; return <circle key={i} cx={+a.toFixed(1)} cy={+b.toFixed(1)} r={+r.toFixed(2)} fill={ink('w')} opacity={i % 3 ? 0.55 : 1} />; })}</g>;
}
/** The sun; at night, the moon at the same place. */
export function Sky({ x, y, r, full }: { x: number; y: number; r: number; full?: boolean }) {
  const n = useNight();
  if (!n) return <O x={x} y={y} r={r} f="y" />;
  return full ? <O x={x} y={y} r={r} f="w" /> : <path d={`M${x + r * 0.34} ${y - r * 0.94}A${r} ${r} 0 1 0 ${x + r * 0.94} ${y + r * 0.34}A${r * 0.8} ${r * 0.8} 0 0 1 ${x + r * 0.34} ${y - r * 0.94}Z`} fill={ink('w')} />;
}
export const Cloud = ({ x, y, s = 1, f = 'a' }: { x: number; y: number; s?: number; f?: string }) => <At x={x} y={y} s={s}><P d="M-34 0Q-38 -12 -24 -14Q-20 -28 -4 -24Q8 -34 18 -20Q34 -20 32 0Z" f={f} /></At>;

/** The cat of the house: white on one side, black on the other. Seen from the front, both. */
export function Cat({ x = 0, y = 0, s = 1, flip, side, tail = true }: { x?: number; y?: number; s?: number; flip?: boolean; /** Walking, seen from one side: `w` white, `d` black. */ side?: 'w' | 'd'; tail?: boolean }) {
  if (side) {
    const eye = side === 'd' ? 'y' : 'd';
    return (
      <At x={x} y={y} s={s} flip={flip}>
        <L d="M-17 -15Q-30 -17 -29 -31Q-28 -38 -22 -36" s={side} w={4.4} />
        <P d="M-18 -21Q-6 -25 8 -22L15 -24Q12 -30 14 -40L20 -35.5H26L32 -40Q35 -29 31 -23Q27 -18 20 -18Q17 -10 16 0H11L10 -9Q0 -7 -8 -9L-11 0H-16L-17 -8Q-22 -14 -18 -21Z" f={side} />
        <O x={21} y={-29} r={1.5} f={eye} /><O x={27.6} y={-29} r={1.5} f={eye} /><P d="M23 -25.4H26L24.5 -23.8Z" f="t" />
      </At>
    );
  }
  return (
    <At x={x} y={y} s={s} flip={flip}>
      {tail && <L d="M10 -4Q26 -3 25 -17" s="d" w={5} />}
      <P d="M0 0H-14Q-17 -14 -9 -25Q-14 -30 -12 -46L-5 -40.5H0Z" f="w" /><P d="M0 0H14Q17 -14 9 -25Q14 -30 12 -46L5 -40.5H0Z" f="d" />
      <O x={-4.6} y={-32} r={1.7} f="d" /><O x={4.6} y={-32} r={1.7} f="y" /><P d="M-1.8 -28H1.8L0 -25.8Z" f="t" /><L d="M-4 -23.5Q-1.8 -22 0 -24Q1.8 -22 4 -23.5" s="b" w={0.9} /><L d="M-6 0V-8M6 0V-8" s="b" w={0.9} />
    </At>
  );
}
