// How everything in « Un ver dans un verre » is drawn: the hand of an old card engraver. A fine
// black line, frank flat inks, hatches for the shade, and the stuffs of court cards. A card is
// 100 wide: the same line everywhere, whatever the size of the thing (A keeps it).
import { createContext, memo, useContext, type ReactNode } from 'react';

export const K = '#15171c', W = '#fff';
/** g green, r red, b blue, y yellow, o wood, s steel, v violet; with d: darker, with l: its tint. */
export const INK: Record<string, string> = {
  k: K, w: W, n: 'none', p: '#f1f7f1',
  g: '#17995b', gd: '#0b6239', gl: '#b5dfc2', r: '#df3239', rd: '#a11d28', rl: '#fac6bd', b: '#2b62c0', bd: '#173c80', bl: '#bfd7f4',
  y: '#f8c23c', yd: '#c98912', yl: '#fdeab4', o: '#c47c3e', od: '#8a4f20', ol: '#ecc59a', s: '#c3cdd4', sd: '#7f8d97', sl: '#e6ecef', v: '#7b4ba8', vl: '#dccbee', c: '#f39a90',
  s1: '#fcdcc4', s2: '#f1c29b', s3: '#cd9064', s4: '#8d5a3a',
};
export const ink = (f: string) => INK[f] ?? f;

/** The stuffs and the shades: patterns that every drawing borrows by their name. They are in each page (ui.tsx). */
const V = { visibility: 'visible' } as const;
export const Defs = memo(function Defs() { return <svg width="0" height="0" className="hm-defs" style={{ position: 'absolute' }} aria-hidden="true"><defs><DefsIn /></defs></svg>; });
export function DefsIn() {
  const line = (id: string, gap: number, w: number, c: string, turn = 45) => <pattern id={`hm-${id}`} width={gap} height={gap} patternUnits="userSpaceOnUse" patternTransform={`rotate(${turn})`}><path {...V} d={`M0 0V${gap}`} stroke={c} strokeWidth={w * 2} /></pattern>;
  return (
    <>
      {line('h', 2.3, 0.33, K)}{line('hh', 1.7, 0.42, K)}{line('hv', 2.3, 0.33, K, 0)}{line('hz', 2.3, 0.33, K, 90)}{line('hw', 2.6, 0.42, W)}{line('st', 5, 1.2, W, 0)}{line('sz', 5, 1.2, W, 90)}{line('sk', 5, 1.1, K, 0)}{line('sy', 5, 1.1, INK.y, 0)}
      <pattern id="hm-dw" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle {...V} cx="2.5" cy="2.5" r="1" fill={W} /></pattern>
      <pattern id="hm-dk" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle {...V} cx="2.5" cy="2.5" r=".85" fill={K} /></pattern>
      <pattern id="hm-dy" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle {...V} cx="3" cy="3" r="1.3" fill={INK.y} /></pattern>
      <pattern id="hm-sc" width="8" height="8" patternUnits="userSpaceOnUse"><path {...V} d="M0 0A4 4 0 0 0 8 0M-4 4A4 4 0 0 0 4 4A4 4 0 0 0 12 4" fill="none" stroke={W} strokeWidth=".9" /></pattern>
      <pattern id="hm-sck" width="8" height="8" patternUnits="userSpaceOnUse"><path {...V} d="M0 0A4 4 0 0 0 8 0M-4 4A4 4 0 0 0 4 4A4 4 0 0 0 12 4" fill="none" stroke={K} strokeWidth=".6" /></pattern>
      <pattern id="hm-ch" width="8" height="5" patternUnits="userSpaceOnUse"><path {...V} d="M-1 4.6L4 .8L9 4.6" fill="none" stroke={W} strokeWidth="1.1" /></pattern>
      <pattern id="hm-chy" width="8" height="5" patternUnits="userSpaceOnUse"><path {...V} d="M-1 4.6L4 .8L9 4.6" fill="none" stroke={INK.y} strokeWidth="1.2" /></pattern>
      <pattern id="hm-ck" width="6" height="6" patternUnits="userSpaceOnUse"><path {...V} d="M0 0H3V3H0ZM3 3H6V6H3Z" fill={W} fillOpacity=".75" /></pattern>
      <pattern id="hm-ckr" width="8" height="8" patternUnits="userSpaceOnUse"><path {...V} d="M0 0H4V8H0Z" fill={INK.r} fillOpacity=".45" /><path {...V} d="M0 0H8V4H0Z" fill={INK.r} fillOpacity=".45" /></pattern>
      <pattern id="hm-br" width="10" height="6" patternUnits="userSpaceOnUse"><path {...V} d="M0 0H10M0 3H10M2.5 0V3M7.5 3V6" fill="none" stroke={K} strokeWidth=".55" /></pattern>
      <pattern id="hm-wv" width="12" height="5" patternUnits="userSpaceOnUse"><path {...V} d="M0 2.5Q3 0 6 2.5T12 2.5" fill="none" stroke={W} strokeWidth=".9" /></pattern>
      <pattern id="hm-vair" width="12" height="16" patternUnits="userSpaceOnUse"><path {...V} d="M0 8L3 5.6V2.6L6 0L9 2.6V5.6L12 8ZM-6 16L-3 13.6V10.6L0 8L3 10.6V13.6L6 16L9 13.6V10.6L12 8L15 10.6V13.6L18 16Z" fill={INK.b} stroke={K} strokeWidth=".45" /></pattern>
      <pattern id="hm-back" width="10" height="14" patternUnits="userSpaceOnUse"><path {...V} d="M5 0Q9.5 3.5 5 7T5 14M5 0Q.5 3.5 5 7T5 14M0 3.5H1.4M8.6 3.5H10M0 10.5H1.4M8.6 10.5H10" fill="none" stroke={W} strokeWidth=".55" /><path {...V} d="M5 2.3L6 3.5L5 4.7L4 3.5ZM5 9.3L6 10.5L5 11.7L4 10.5Z" fill={W} /></pattern>
    </>
  );
}

const Size = createContext(1);
/** The thickness of a line here. */
export const useW = (w: number) => +(w / useContext(Size)).toFixed(2);
/** Puts something somewhere, at another size. `flip`: turned to the left. `thin`: 1.5 makes its lines one and a half times thinner. */
export function A({ x = 0, y = 0, s = 1, r = 0, flip, thin = 1, children }: { x?: number; y?: number; s?: number; r?: number; flip?: boolean; thin?: number; children: ReactNode }) {
  const size = useContext(Size);
  return <Size.Provider value={size * s * thin}><g transform={`translate(${x} ${y})${r ? ` rotate(${r})` : ''}${s !== 1 || flip ? ` scale(${flip ? -s : s} ${s})` : ''}`}>{children}</g></Size.Provider>;
}

interface Look { /** Its ink. */ f?: string; /** The stuff, or the shade, over it. */ p?: string; /** Its line; 0: none. */ w?: number; l?: string }
/** A shape: its ink, its stuff, its line. */
export function X({ d, f = 'w', p, w = 1.3, l = 'k' }: Look & { d: string }) {
  const t = useW(w), line = w ? { stroke: ink(l), strokeWidth: t } : {};
  return p ? <><path d={d} fill={ink(f)} /><path d={d} fill={`url(#hm-${p})`} {...line} /></> : <path d={d} fill={ink(f)} {...line} />;
}
export function C({ x = 0, y = 0, r, ry, f = 'w', p, w = 1.3, l = 'k' }: Look & { x?: number; y?: number; r: number; ry?: number }) {
  const t = useW(w), line = w ? { stroke: ink(l), strokeWidth: t } : {}, at = { cx: x, cy: y, rx: r, ry: ry ?? r };
  return p ? <><ellipse {...at} fill={ink(f)} /><ellipse {...at} fill={`url(#hm-${p})`} {...line} /></> : <ellipse {...at} fill={ink(f)} {...line} />;
}
/** A line, and nothing in it. */
export function L({ d, w = 1.3, l = 'k', dash }: { d: string; w?: number; l?: string; dash?: string }) { return <path d={d} fill="none" stroke={ink(l)} strokeWidth={useW(w)} strokeDasharray={dash} />; }
/** Ink, or a shade, without a line. */
export const F = ({ d, f = 'n', p }: { d: string; f?: string; p?: string }) => <>{f !== 'n' && <path d={d} fill={ink(f)} />}{p && <path d={d} fill={`url(#hm-${p})`} />}</>;
/** An arm, a pipe, a rope: a thick stroke with a line on both sides. `w`: its whole thickness. */
export function Tube({ d, w = 6, f = 'w', l = 1.3, cap }: { d: string; w?: number; f?: string; l?: number; cap?: 'butt' }) {
  const t = useW(l);
  return <><path d={d} fill="none" stroke={K} strokeWidth={w} strokeLinecap={cap} /><path d={d} fill="none" stroke={ink(f)} strokeWidth={+(w - 2 * t).toFixed(2)} strokeLinecap={cap} /></>;
}
/** Letters, in the type of the cards. */
export const Ty = ({ x, y, s, f = 'k', a = 'middle', r, children, sans }: { x: number; y: number; s: number; f?: string; a?: 'middle' | 'start' | 'end'; r?: number; children: ReactNode; sans?: boolean }) => (
  <text x={x} y={y} fontSize={s} textAnchor={a} fill={ink(f)} stroke="none" transform={r ? `rotate(${r} ${x} ${y})` : undefined} style={{ fontFamily: sans ? "'Plus Jakarta Sans', sans-serif" : 'var(--bk-display)', fontWeight: sans ? 800 : 400 }}>{children}</text>
);
/** Little strokes around a surprise, a light, a noise. */
export function Rays({ x, y, r1, r2, n = 8, from = 0, to = 360, w = 1.3, l = 'k' }: { x: number; y: number; r1: number; r2: number; n?: number; from?: number; to?: number; w?: number; l?: string }) {
  const step = (to - from) / (to - from === 360 ? n : n - 1);
  return <L w={w} l={l} d={Array.from({ length: n }, (_, i) => { const a = ((from + i * step - 90) * Math.PI) / 180, c = Math.cos(a), t = Math.sin(a); return `M${(x + r1 * c).toFixed(1)} ${(y + r1 * t).toFixed(1)}L${(x + r2 * c).toFixed(1)} ${(y + r2 * t).toFixed(1)}`; }).join('')} />;
}
/** The shadow of a thing that stands: a few flat lines. */
export const Under = ({ x, y, r }: { x: number; y: number; r: number }) => <L w={0.9} d={`M${x - r} ${y}H${x + r}M${x - r * 0.72} ${y + 1.9}H${x + r * 0.8}M${x - r * 0.35} ${y + 3.8}H${x + r * 0.45}`} />;
