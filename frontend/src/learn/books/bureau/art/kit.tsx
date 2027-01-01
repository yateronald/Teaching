// What the rooms of the building are made of: the light, the lamps, the floors, the walls, and the
// things that come back from floor to floor (the balloon, the cutting of Odette).
import { useId, type ReactNode } from 'react';
import { C, mix, n1, seeded } from './ink';
import type { Lamp, P2, Space } from './space';

export const P = ({ d, f = C.ink, o }: { d: string; f?: string; o?: number }) => <path d={d} fill={f} opacity={o} />;
export const L = ({ d, s = C.ink, w = 1, o, cap = 'round', dash }: { d: string; s?: string; w?: number; o?: number; cap?: 'round' | 'butt'; dash?: string }) => <path d={d} fill="none" stroke={s} strokeWidth={w} strokeLinecap={cap} strokeLinejoin="round" opacity={o} strokeDasharray={dash} />;
export const At = ({ x = 0, y = 0, s = 1, r = 0, flip, className, children }: { x?: number; y?: number; s?: number; r?: number; flip?: boolean; className?: string; children: ReactNode }) => <g className={className} transform={`translate(${n1(x)} ${n1(y)})${r ? ` rotate(${r})` : ''}${s !== 1 || flip ? ` scale(${flip ? -s : s} ${s})` : ''}`}>{children}</g>;
/** Letters in a picture. */
export const T = ({ x, y, size, children, f = C.ink, w = 800, at = 'middle', len, sp = '-.03em', hand }: { x: number; y: number; size: number; children: string | number; f?: string; w?: number; at?: 'start' | 'middle' | 'end'; len?: number; sp?: string; hand?: boolean }) => <text x={x} y={y} fontSize={size} fontWeight={w} fill={f} textAnchor={at} textLength={len} lengthAdjust={len ? 'spacingAndGlyphs' : undefined} style={{ fontFamily: hand ? "'Caveat', cursive" : "'Plus Jakarta Sans', 'Inter', sans-serif", letterSpacing: sp }}>{children}</text>;

/** A room: from `x0` to `x1`, from the ceiling `y0` to the floor `y1`, `z` deep. */
export interface Room { x0: number; x1: number; y0: number; y1: number; z: number }
interface Skin { back: string; left?: string; right?: string; floor: string; ceil: string; /** The lower part of the walls: its colour and its height. */ dado?: [string, number] }
export function Walls({ s, r, c }: { s: Space; r: Room; c: Skin }) {
  const { x0, x1, y0, y1, z } = r, side = mix(c.back, C.ink, 0.12);
  const wall = (x: number, f: string) => <><P d={s.poly([x, y0, 0], [x, y0, z], [x, y1, z], [x, y1, 0])} f={f} />{c.dado && <P d={s.poly([x, y1 - c.dado[1], 0], [x, y1 - c.dado[1], z], [x, y1, z], [x, y1, 0])} f={mix(c.dado[0], C.ink, 0.12)} />}</>;
  return (
    <>
      <P d={s.poly([x0, y0, 0], [x1, y0, 0], [x1, y0, z], [x0, y0, z])} f={c.ceil} />
      <P d={s.poly([x0, y1, 0], [x1, y1, 0], [x1, y1, z], [x0, y1, z])} f={c.floor} />
      {wall(x0, c.left ?? side)}{wall(x1, c.right ?? side)}
      <P d={s.poly([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z])} f={c.back} />
      {c.dado && <P d={s.poly([x0, y1 - c.dado[1], z], [x1, y1 - c.dado[1], z], [x1, y1, z], [x0, y1, z])} f={c.dado[0]} />}
    </>
  );
}
/** The boards of a floor, which go away from the reader. */
export function Boards({ s, r, step, c, w = 0.6 }: { s: Space; r: Room; step: number; c: string; w?: number }) {
  const d: string[] = [], rnd = seeded(5);
  for (let x = r.x0 + step; x < r.x1; x += step) d.push(s.line([x, r.y1, 0], [x, r.y1, r.z]));
  for (let x = r.x0; x < r.x1; x += step) for (let z = rnd() * r.z * 0.4; z < r.z; z += r.z * (0.28 + rnd() * 0.2)) d.push(s.line([x, r.y1, z], [Math.min(r.x1, x + step), r.y1, z]));
  return <L d={d.join('')} s={c} w={w} cap="butt" />;
}
/** Tiles, one light and one dark. */
export function Tiles({ s, r, step, c }: { s: Space; r: Room; step: number; c: string }) {
  const d: string[] = []; let i = 0;
  for (let z = 0; z < r.z; z += step, i++) for (let x = r.x0 + (i % 2) * step; x < r.x1; x += step * 2) d.push(s.poly([x, r.y1, z], [Math.min(r.x1, x + step), r.y1, z], [Math.min(r.x1, x + step), r.y1, Math.min(r.z, z + step)], [x, r.y1, Math.min(r.z, z + step)]));
  return <P d={d.join('')} f={c} />;
}
/** A box with its three tones: the front in `f`, the top lighter, the side darker. */
export function Box({ s, at: [x, y, z], w, h, d, f, top, side }: { s: Space; at: [number, number, number]; w: number; h: number; d: number; f: string; top?: string; side?: string }) {
  const b = s.box(x, y, z, w, h, d);
  return <>{b.under && <P d={b.under} f={mix(f, C.ink, 0.4)} />}{b.side && <P d={b.side} f={side ?? mix(f, C.ink, 0.28)} />}{b.top && <P d={b.top} f={top ?? mix(f, '#ffffff', 0.34)} />}<P d={b.front} f={f} /></>;
}
export function Drum({ s, at: [x, y, z], r, h, f, r2 }: { s: Space; at: [number, number, number]; r: number; h: number; f: string; r2?: number }) {
  const b = s.drum(x, y, z, r, h, r2);
  return <><P d={b.body} f={f} /><P d={b.half} f={C.ink} o={0.18} />{y - h > s.vy && <ellipse cx={n1(b.top.x)} cy={n1(b.top.y)} rx={n1(b.top.rx)} ry={n1(b.top.ry)} fill={mix(f, '#ffffff', 0.3)} />}</>;
}

/* ── The light ────────────────────────────────────────────────────────────── */

/** The dark put over a room, with what the lamps take away from it. `day`: how much light there is without them (1: none is needed). */
export function Dusk({ s, r, lamps, children, night = C.night, half = '#a9cfc6', view, glow = 1, pool = 0.26, day }: { /** How yellow the floor is under a lamp. */ pool?: number;  s: Space; r: Room; lamps: Lamp[]; children: ReactNode; night?: string; half?: string; /** x y w h of the picture. */ view: [number, number, number, number]; glow?: number; day?: boolean }) {
  const id = useId().replace(/[^a-z0-9]/gi, ''), [x, y, w, h] = view, box = `M${x} ${y}h${w}v${h}h${-w}Z`;
  const floor = s.poly([r.x0, r.y1, 0], [r.x1, r.y1, 0], [r.x1, r.y1, r.z], [r.x0, r.y1, r.z]);
  const lit = (l: Lamp, k: number) => ({ cone: s.cone(l, r.y1, k), pool: s.pool(l, r.y1, k), wall: s.scallop(l, r.z, r.y1, k), l: s.side(l, r.x0, r.z, r.y1, k), r: s.side(l, r.x1, r.z, r.y1, k) });
  const hole = (k: number) => lamps.map((l, i) => { const q = lit(l, k); return <g key={i} fill="#000">{[q.cone, q.wall, q.l, q.r].filter(Boolean).map((d, j) => <path key={j} d={d} />)}<path d={q.pool} clipPath={`url(#${id}f)`} /></g>; });
  if (day) return <>{children}</>;
  if (!lamps.length) return <g style={{ isolation: 'isolate' }}>{children}<path d={box} fill={night} style={{ mixBlendMode: 'multiply' }} /></g>;
  return (
    <g style={{ isolation: 'isolate' }}>
      <defs>
        <clipPath id={`${id}f`}><path d={floor} /></clipPath>
        <mask id={`${id}a`} maskUnits="userSpaceOnUse" x={x} y={y} width={w} height={h}><path d={box} fill="#fff" />{hole(1.22)}</mask>
        <mask id={`${id}b`} maskUnits="userSpaceOnUse" x={x} y={y} width={w} height={h}><path d={box} fill="#fff" />{hole(1)}</mask>
      </defs>
      {children}
      <g style={{ mixBlendMode: 'multiply' }}><path d={box} fill={night} mask={`url(#${id}a)`} /></g>
      <g style={{ mixBlendMode: 'multiply' }}><path d={box} fill={half} mask={`url(#${id}b)`} /></g>
      {lamps.map((l, i) => { const q = lit(l, 1); return <g key={i} fill={C.lamp}>{[q.wall, q.l, q.r].filter(Boolean).map((d, j) => <path key={j} d={d} opacity={0.2 * glow} />)}<path d={q.pool} clipPath={`url(#${id}f)`} opacity={pool * glow} /><path d={q.cone} opacity={0.13 * glow} /></g>; })}
    </g>
  );
}

/** A lamp that hangs: its cable from `top`, its shade, and the light one sees in it from below. */
export function Pendant({ s, l, top, on = true, kind = 'dome', f = C.ink }: { s: Space; l: Lamp; top: number; on?: boolean; kind?: 'dome' | 'cone' | 'globe' | 'drum'; f?: string }) {
  const [x, y] = s.at(l.x, l.y, l.z), q = s.k(l.z), r = l.r * q, [, t] = s.at(l.x, top, l.z), ry = Math.max(0.8, Math.abs(s.at(l.x, l.y, l.z - l.r)[1] - s.at(l.x, l.y, l.z + l.r)[1]) / 2), below = l.y < s.vy;
  const h = r * (kind === 'cone' ? 1.05 : kind === 'drum' ? 0.8 : 0.86), d = mix(f, C.ink, 0.45), c = on ? C.lampL : mix(f, '#ffffff', 0.18);
  const body = kind === 'cone' ? `M${n1(x - r)} ${n1(y)}L${n1(x - r * 0.18)} ${n1(y - h)}H${n1(x + r * 0.18)}L${n1(x + r)} ${n1(y)}Z` : kind === 'drum' ? `M${n1(x - r)} ${n1(y)}V${n1(y - h)}H${n1(x + r)}V${n1(y)}Z` : `M${n1(x - r)} ${n1(y)}C${n1(x - r)} ${n1(y - h * 0.8)} ${n1(x - r * 0.4)} ${n1(y - h)} ${n1(x)} ${n1(y - h)}S${n1(x + r)} ${n1(y - h * 0.8)} ${n1(x + r)} ${n1(y)}Z`;
  if (kind === 'globe') return <><L d={`M${n1(x)} ${n1(t)}V${n1(y - r)}`} w={Math.max(0.5, q)} /><circle cx={n1(x)} cy={n1(y)} r={n1(r)} fill={on ? C.lampL : C.cel1} /><path d={`M${n1(x)} ${n1(y - r)}A${n1(r)} ${n1(r)} 0 0 1 ${n1(x)} ${n1(y + r)}A${n1(r * 1.5)} ${n1(r * 1.5)} 0 0 0 ${n1(x)} ${n1(y - r)}Z`} fill={on ? C.lamp : C.cel} /></>;
  return (
    <>
      <L d={`M${n1(x)} ${n1(t)}V${n1(y - h)}`} w={Math.max(0.5, q)} />
      <path d={`M${n1(x - r * 0.16)} ${n1(y - h + 0.5)}V${n1(y - h - r * 0.22)}H${n1(x + r * 0.16)}V${n1(y - h + 0.5)}Z`} fill={d} />
      <path d={body} fill={f} /><path d={`M${n1(x - r)} ${n1(y)}C${n1(x - r)} ${n1(y - h * 0.8)} ${n1(x - r * 0.4)} ${n1(y - h)} ${n1(x)} ${n1(y - h)}Q${n1(x - r * 0.62)} ${n1(y - h * 0.6)} ${n1(x - r * 0.55)} ${n1(y)}Z`} fill={d} opacity={kind === 'dome' ? 1 : 0} />
      <ellipse cx={n1(x)} cy={n1(y)} rx={n1(r)} ry={n1(ry)} fill={below ? c : d} />{on && below && <ellipse cx={n1(x)} cy={n1(y)} rx={n1(r * 0.42)} ry={n1(ry * 0.5)} fill="#fff" />}
    </>
  );
}

/* ── What comes back ──────────────────────────────────────────────────────── */

/** The balloon that somebody lost in the street. 0 0 is its knot. */
export const Balloon = ({ x, y, s = 1, r = 0, tail = 40, className }: { x: number; y: number; s?: number; r?: number; tail?: number; className?: string }) => (
  <At x={x} y={y} s={s} r={r}><g className={className}><L d={`M0 2C5 ${tail * 0.3} -6 ${tail * 0.6} 1 ${tail}`} s={C.white} w={0.7} /><path d="M0 0C-9 -6 -15 -15 -15 -24C-15 -33 -8.500 -40 0 -40S15 -33 15 -24C15 -15 9 -6 0 0Z" fill={C.coral} /><path d="M0 0C-9 -6 -15 -15 -15 -24C-15 -31 -11 -36.500 -5.500 -39C-11 -28 -9 -12 0 0Z" fill={C.coralD} /><path d="M5 -35C9 -33 11 -29 11 -25" fill="none" stroke={C.coralL} strokeWidth="2" strokeLinecap="round" /><path d="M-2.500 2.500L0 -.500L2.500 2.500Z" fill={C.coralD} /></g></At>
);
/** The cutting that Odette has put in a glass, then in a pot: `age` from 0 (one leaf) to 11 (a small tree). 0 0 is the foot of the pot. */
export function Plant({ x = 0, y = 0, s = 1, age = 0, pot = C.wood }: { x?: number; y?: number; s?: number; age?: number; pot?: string }) {
  const leaf = (px: number, py: number, a: number, l: number, f: string) => <path key={`${px}.${py}.${a}`} transform={`translate(${n1(px)} ${n1(py)}) rotate(${a})`} d={`M0 0C${l * 0.3} ${-l * 0.34} ${l * 0.8} ${-l * 0.3} ${l} 0C${l * 0.75} ${l * 0.22} ${l * 0.3} ${l * 0.26} 0 0Z`} fill={f} />;
  const h = 10 + age * 7, w = 7 + age * 0.9, n = 1 + Math.round(age * 1.7);
  return (
    <At x={x} y={y} s={s}>
      <L d={`M0 -9C1 ${-9 - h * 0.4} -2 ${-9 - h * 0.7} 0 ${-9 - h}`} s={C.dusk} w={1 + age * 0.12} />
      {Array.from({ length: n }, (_, i) => { const t = n === 1 ? 1 : (i + 1) / n, side = i % 2 ? 1 : -1; return leaf(0, -9 - h * t, side > 0 ? -34 - t * 30 : 214 + t * 30, 9 + (1 - t) * 6 + age * 0.35, i % 3 === 1 ? C.deep : C.dusk); })}
      <path d={`M${-w} -11H${w}L${w * 0.72} 0H${-w * 0.72}Z`} fill={pot} /><path d={`M${-w} -11H${-w * 0.2}L${-w * 0.15} 0H${-w * 0.72}Z`} fill={C.ink} opacity=".2" /><path d={`M${-w - 0.8} -12.500H${w + 0.8}V-9.500H${-w - 0.8}Z`} fill={mix(pot, '#ffffff', 0.24)} />
    </At>
  );
}
/** Rain: short lines, all with the same slope. */
export function Rain({ x, y, w, h, n = 60, seed = 3, o = 0.5, len = 15, className }: { x: number; y: number; w: number; h: number; n?: number; seed?: number; o?: number; len?: number; className?: string }) {
  const rnd = seeded(seed), d = Array.from({ length: n }, () => { const a = x + rnd() * w, b = y + rnd() * h, q = len * (0.6 + rnd() * 0.7); return `M${n1(a)} ${n1(b)}l${n1(-q * 0.2)} ${n1(q)}`; }).join('');
  return <g className={className}><L d={d + (className ? d.replace(/M([-\d.]+) ([-\d.]+)/g, (_, a, b) => `M${a} ${n1(+b - h)}`) : '')} s={C.white} w={0.55} o={o} /></g>;
}
/** The lines of an earth that has been cut. */
export const Earth = ({ id, c = C.dusk }: { id: string; c?: string }) => <pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><path d="M0 0H6V6H0Z" fill={C.ink} /><path d="M0 3H6" stroke={c} strokeWidth=".7" /></pattern>;
export const pts = (p: P2[]) => p.map(([x, y]) => `${n1(x)} ${n1(y)}`).join('L');
