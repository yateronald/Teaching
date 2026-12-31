// How everything in « Poser un lapin » is printed: a blue-black line, a few flat inks laid a
// little out of register, and dots for the shade. The inks are variables (lapin.css): the same
// drawing can be printed in full, or as a line only.
import { createContext, useContext, useId, type ReactNode } from 'react';

const INKS: Record<string, string> = {
  a: 'var(--xa)', al: 'var(--xal)', b: 'var(--xb)', bl: 'var(--xbl)', k: 'var(--xk)', p: 'var(--xp)', g: 'var(--xg)', c: 'var(--xc)', m: 'var(--xm)', r: 'var(--xr)', u: 'var(--xu)', v: 'var(--xv)',
  s1: 'var(--s1)', s2: 'var(--s2)', s3: 'var(--s3)', s4: 'var(--s4)',
};
/** a: the ink of the chapter, al: its tint; b: the second ink, bl: its tint; k: the line; p: the paper; g: grey; c: the cheeks; m: wood; r: red, in the chapters that print it as a third ink; u, v: green and blue, for the chapter of the colours; s1–s4: skins. */
export const ink = (f: string) => INKS[f] ?? f;

/** The size of the group one draws in: a line has the same thickness everywhere, however big the thing is. */
const Size = createContext(1);
const SHIFT = 1.9;

/** Puts something somewhere, at another size. `flip`: turned to the left. */
export function At({ x = 0, y = 0, s = 1, r = 0, flip, thin, children, className }: { x?: number; y?: number; s?: number; r?: number; flip?: boolean; /** Small things, or far away: 1.5 makes the line one and a half times thinner. */ thin?: number; children: ReactNode; className?: string }) {
  const size = useContext(Size);
  return <Size.Provider value={size * s * (thin ?? 1)}><g className={className} transform={`translate(${x} ${y})${r ? ` rotate(${r})` : ''}${s !== 1 || flip ? ` scale(${flip ? -s : s} ${s})` : ''}`}>{children}</g></Size.Provider>;
}

interface Shape { f?: string; /** The thickness of the line. */ w?: number; /** 0: the ink falls exactly inside the line. */ o?: number; l?: string }
/** A shape: its ink, then its line. */
export function S({ d, f = 'p', w = 3, o, l = 'k' }: Shape & { d: string }) {
  const s = useContext(Size), exact = f === 'p' || o === 0, m = (o ?? SHIFT) / s;
  const line = <path d={d} fill={exact ? ink(f) : 'none'} stroke={ink(l)} strokeWidth={+(w / s).toFixed(2)} />;
  return exact ? line : <><path d={d} fill={ink(f)} transform={`translate(${m.toFixed(1)} ${(m * 0.8).toFixed(1)})`} />{line}</>;
}
/** A circle, or an ellipse. */
export function O({ x = 0, y = 0, r, ry, f = 'p', w = 3, o, l = 'k' }: Shape & { x?: number; y?: number; r: number; ry?: number }) {
  const s = useContext(Size), exact = f === 'p' || o === 0, m = (o ?? SHIFT) / s, box = { rx: r, ry: ry ?? r };
  const line = <ellipse cx={x} cy={y} {...box} fill={exact ? ink(f) : 'none'} stroke={ink(l)} strokeWidth={+(w / s).toFixed(2)} />;
  return exact ? line : <><ellipse cx={+(x + m).toFixed(1)} cy={+(y + m * 0.8).toFixed(1)} {...box} fill={ink(f)} />{line}</>;
}
/** A line, and nothing in it. */
export function L({ d, w = 3, l = 'k', dash }: { d: string; w?: number; l?: string; dash?: string }) {
  const s = useContext(Size);
  return <path d={d} stroke={ink(l)} strokeWidth={+(w / s).toFixed(2)} strokeDasharray={dash} />;
}
/** Ink without a line. */
export const F = ({ d, f = 'k' }: { d: string; f?: string }) => <path d={d} fill={ink(f)} />;
export const Dot = ({ x = 0, y = 0, r = 2.6, f = 'k' }: { x?: number; y?: number; r?: number; f?: string }) => <circle cx={x} cy={y} r={r} fill={ink(f)} />;
/** An arm, a leg, a tail, a pipe: a thick stroke with a line on both sides. `w`: its whole thickness. */
export function T({ d, w = 13, f = 'p', l = 3, cap }: { d: string; w?: number; f?: string; l?: number; cap?: 'butt' }) {
  const s = useContext(Size);
  return <><path d={d} stroke={ink('k')} strokeWidth={w} strokeLinecap={cap} /><path d={d} stroke={ink(f)} strokeWidth={+(w - (2 * l) / s).toFixed(2)} strokeLinecap={cap} /></>;
}
/** Shade: the dots of an old printing press. */
export function Dots({ d, f = 'k', r = 1.15, g = 4.6 }: { d: string; f?: string; r?: number; g?: number }) {
  const s = useContext(Size), id = `xd${useId().replace(/\W/g, '')}`;
  return <><pattern id={id} width={g} height={g} patternUnits="userSpaceOnUse" patternTransform={`rotate(45) scale(${(1 / s).toFixed(3)})`}><circle visibility="visible" cx={g / 2} cy={g / 2} r={r} fill={ink(f)} /></pattern><path d={d} fill={`url(#${id})`} /></>;
}
/** The whole background, and the ground: much wider than the drawing, whatever the frame. */
export const Bg = ({ f = 'b' }: { f?: string }) => <path d="M-900 -900H1200V1200H-900Z" fill={ink(f)} />;
export function Floor({ y = 205, f = 'p', line = true }: { y?: number; f?: string; line?: boolean }) {
  const s = useContext(Size);
  return <><path d={`M-900 ${y}H1200V1200H-900Z`} fill={ink(f)} />{line && <path d={`M-900 ${y}H1200`} stroke={ink('k')} strokeWidth={3 / s} />}</>;
}
/** The shade under something that stands. */
export const Under = ({ x, y, r = 40, f = 'k' }: { x: number; y: number; r?: number; f?: string }) => <Dots f={f} d={`M${x - r} ${y + 3}A${r} ${(4 + r * 0.12).toFixed(1)} 0 1 0 ${x + r} ${y + 3}A${r} ${(4 + r * 0.12).toFixed(1)} 0 1 0 ${x - r} ${y + 3}Z`} />;
/** Little strokes around a surprise, a noise, a light. */
export function Rays({ x, y, r1, r2, n = 8, from = 0, to = 360, w = 3, l = 'k' }: { x: number; y: number; r1: number; r2: number; n?: number; from?: number; to?: number; w?: number; l?: string }) {
  const step = (to - from) / (to - from === 360 ? n : n - 1);
  const d = Array.from({ length: n }, (_, i) => { const a = ((from + i * step - 90) * Math.PI) / 180, c = Math.cos(a), t = Math.sin(a); return `M${(x + r1 * c).toFixed(1)} ${(y + r1 * t).toFixed(1)}L${(x + r2 * c).toFixed(1)} ${(y + r2 * t).toFixed(1)}`; }).join('');
  return <L d={d} w={w} l={l} />;
}
/** The frame of a drawing: 300 × 240, and what is around it when there is room. */
export const Print = ({ children, className = '', view = '0 0 300 240', at = 'xMidYMid meet' }: { children: ReactNode; className?: string; view?: string; at?: string }) => (
  <svg viewBox={view} preserveAspectRatio={at} className={`xp-print ${className}`} fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
