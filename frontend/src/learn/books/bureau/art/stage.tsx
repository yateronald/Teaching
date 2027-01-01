// A room and what is in it, in centimetres: x from the left, y from the floor up, z from the cut
// to the wall at the back. `stage` gives the pieces of furniture; `Set` paints the room, its light
// and its lamps around them.
import type { ReactNode } from 'react';
import { Figure, type FigureProps, type Pose, type PoseName } from './figures';
import { inHand, Thing, type Held } from './hands';
import type { Who } from './heads';
import type { Hour } from './hours';
import { C, mix, n1, seeded } from './ink';
import { At, Balloon, Boards, Dusk, L, P, Pendant, Plant, T, Tiles, Walls, type Room } from './kit';
import { Outside } from './outside';
import { path, space, type Lamp, type P2 } from './space';

type Q = [x: number, y: number, z: number];
export interface StageProps { h: Hour; /** Units for one centimetre. */ u: number; /** The floor of the room, in the picture. */ y: number; /** Its left and right sides, in the picture. */ x0: number; x1: number; /** Its height and its depth, in centimetres. */ high: number; deep: number; /** The vanishing point, in the picture. */ vx: number; vy: number; d?: number }
export interface Bulb { x: number; /** Height of its rim. */ y: number; z: number; r?: number; a?: number; kind?: 'dome' | 'cone' | 'globe' | 'drum'; f?: string; off?: true; /** Its light only: the lamp is drawn by hand. */ ghost?: true }
type WhoMore = Omit<FigureProps, 'who' | 'pose' | 'x' | 'y' | 's' | 'hold'> & { y?: number; k?: number; has?: Held; at?: 'n' | 'f' | 'b'; hold?: ReactNode };

export function stage(o: StageProps) {
  const { h, u, high, deep } = o, s = space(o.vx, o.vy, o.d ?? 300), X = (x: number) => o.x0 + x * u, Y = (y: number) => o.y - y * u, Z = (z: number) => z * u;
  const room: Room = { x0: o.x0, x1: o.x1, y0: Y(high), y1: o.y, z: Z(deep) };
  const at = (x: number, y: number, z = 0): P2 => s.at(X(x), Y(y), Z(z));
  const k = (z: number) => u * s.k(Z(z));
  const poly = (...p: Q[]) => path(p.map(q => at(...q))), line = (...p: Q[]) => path(p.map(q => at(...q)), true);
  /** A box: its left side, its front, its size; `y`: what it stands on. */
  const box = (x: number, z: number, w: number, hh: number, d: number, f: string, y = 0, more: { top?: string; side?: string } = {}) => {
    const b = s.box(X(x), Y(y), Z(z), w * u, hh * u, d * u);
    return <>{b.under && <P d={b.under} f={mix(f, C.ink, 0.4)} />}{b.side && <P d={b.side} f={more.side ?? mix(f, C.ink, 0.26)} />}{b.top && <P d={b.top} f={more.top ?? mix(f, '#ffffff', 0.32)} />}<P d={b.front} f={f} /></>;
  };
  /** Something flat on the wall at the back; `y`: its foot. `z`: in front of the wall. */
  const flat = (x: number, y: number, w: number, hh: number, f: string, z = deep) => <P d={poly([x, y, z], [x + w, y, z], [x + w, y + hh, z], [x, y + hh, z])} f={f} />;
  /** On the wall at the left (`l`) or at the right (`r`). */
  const side = (w: 'l' | 'r', z: number, y: number, d: number, hh: number, f: string, off = 0) => { const x = w === 'l' ? off : (o.x1 - o.x0) / u - off; return <P d={poly([x, y, z], [x, y, z + d], [x, y + hh, z + d], [x, y + hh, z])} f={f} />; };
  const g = (x: number, y: number, z: number, node: ReactNode, size = 1, flip?: boolean) => { const [a, b] = at(x, y, z), q = k(z) * size; return <g transform={`translate(${n1(a)} ${n1(b)}) scale(${flip ? -Math.round(q * 1000) / 1000 : Math.round(q * 1000) / 1000} ${Math.round(q * 1000) / 1000})`}>{node}</g>; };
  const legs = (x: number, z: number, w: number, d: number, hh: number, f: string, t = 5) => <>{box(x + 4, z + d - t - 3, t, hh, t, mix(f, C.ink, 0.35))}{box(x + w - t - 4, z + d - t - 3, t, hh, t, mix(f, C.ink, 0.35))}{box(x + 4, z + 3, t, hh, t, f)}{box(x + w - t - 4, z + 3, t, hh, t, f)}</>;
  const text = (x: number, y: number, z: number, size: number, t: string, f: string = C.ink, more: { at?: 'start' | 'middle' | 'end'; hand?: boolean; w?: number } = {}) => { const [a, b] = at(x, y, z); return <T x={a} y={b} size={n1(size * k(z))} f={f} {...more}>{t}</T>; };
  const drum = (x: number, z: number, r: number, hh: number, f: string, y = 0, r2?: number) => { const b = s.drum(X(x), Y(y), Z(z), r * u, hh * u, r2 === undefined ? undefined : r2 * u); return <><P d={b.body} f={f} /><P d={b.half} o={0.18} />{Y(y + hh) > s.vy && <ellipse cx={n1(b.top.x)} cy={n1(b.top.y)} rx={n1(b.top.rx)} ry={n1(b.top.ry)} fill={mix(f, '#ffffff', 0.3)} />}</>; };
  return {
    o, h, s, room, at, k, poly, line, box, flat, side, g, text, drum, u,
    /** Somebody, their feet at `x`, `z`; `has`: what they hold; `k`: bigger or smaller than life. */
    who: (who: Who, pose: PoseName | Pose, x: number, z: number, { y = 0, k: size = 1, has, at: where, hold, ...m }: WhoMore = {}) => {
      const [a, b] = at(x, y, z);
      return <>{!m.half && y === 0 && <ellipse cx={n1(a)} cy={n1(b)} rx={n1(26 * k(z))} ry={n1(3.4 * k(z))} fill={C.ink} opacity=".2" />}<Figure who={who} pose={pose} x={a} y={b} s={Math.round(k(z) * size * 1000) / 1000} {...m} hold={has ? inHand(has, pose, where) : hold} /></>;
    },
    thing: (what: Held, x: number, y: number, z: number, size = 1) => { const [a, b] = at(x, y, z); return <Thing what={what} x={a} y={b} s={k(z) * size} />; },
    shadow: (x: number, z: number, w: number, d: number, a = 0.18) => <P d={poly([x, 0, z], [x + w, 0, z], [x + w + d * 0.3, 0, z + d], [x + d * 0.3, 0, z + d])} o={a} />,
    table: (x: number, z: number, w: number, d = 70, f: string = C.wood, leg: string = C.ink2, hh = 74) => <>{legs(x, z, w, d, hh - 4, leg)}{box(x, z, w, 4, d, f, hh - 4)}</>,
    /** A round table on one foot. */
    round: (x: number, z: number, r = 40, hh = 105, f: string = C.white) => <><P d={s.disc(X(x), Y(0), Z(z), 20 * u)} f={C.ink2} />{drum(x, z, 3, hh - 3, C.ink2)}{drum(x, z, r, 3, f, hh - 3)}</>,
    /** `dir`: where one looks when one sits on it. `x`, `z`: the middle of the seat. */
    chair: (x: number, z: number, dir: 1 | -1, f: string = C.deep) => { const l = x - 21, back = dir > 0 ? l - 1 : l + 38; return <>{box(l + 2, z + 14, 3, 44, 3, mix(C.ink2, C.ink, 0.4))}{box(l + 36, z + 14, 3, 44, 3, mix(C.ink2, C.ink, 0.4))}{box(back, z - 18, 5, 40, 36, f, 48)}{box(l, z - 19, 42, 5, 38, f, 43)}{box(l + 2, z - 17, 3, 43, 3, C.ink2)}{box(l + 36, z - 17, 3, 43, 3, C.ink2)}</>; },
    stool: (x: number, z: number, f: string = C.wood, hh = 60) => <>{box(x - 14, z + 8, 3, hh, 3, C.ink)}{box(x + 11, z + 8, 3, hh, 3, C.ink)}{box(x - 14, z - 10, 3, hh, 3, C.ink2)}{box(x + 11, z - 10, 3, hh, 3, C.ink2)}{drum(x, z, 18, 5, f, hh - 2)}</>,
    /** A chair on wheels. */
    desk: (x: number, z: number, w: number, f: string = C.white, d = 66, panel?: string) => <>{legs(x, z, w, d, 70, C.ink2, 4)}{panel && box(x + 8, z + d - 8, w - 16, 44, 3, panel, 26)}{box(x, z, w, 4, d, f, 70)}</>,
    /** A screen on a table, seen from the front or, `back`, from behind. */
    screen: (x: number, z: number, w = 52, f: string = C.cel1, y = 74, lines = 4) => { const hh = w * 0.6; return <>{box(x + w / 2 - 4, z + 2, 8, 12, 4, C.ink2, y)}{box(x + w / 2 - 12, z, 24, 2, 14, C.ink2, y)}{box(x, z, w, hh, 4, C.ink, y + 10)}<P d={poly([x + 2.500, y + 12.500, z], [x + w - 2.500, y + 12.500, z], [x + w - 2.500, y + 7.500 + hh, z], [x + 2.500, y + 7.500 + hh, z])} f={f} />{lines > 0 && <L d={Array.from({ length: lines }, (_, i) => line([x + 7, y + 3 + hh - i * (hh - 9) / lines, z], [x + w - (i % 2 ? 22 : 10), y + 3 + hh - i * (hh - 9) / lines, z])).join('')} s={mix(f, C.ink, 0.55)} w={Math.max(0.5, 1.6 * k(z))} />}</>; },
    laptop: (x: number, z: number, y = 74, f: string = C.cel1) => <>{box(x, z, 34, 1.600, 22, C.night, y)}<P d={poly([x, y + 1, z + 22], [x + 34, y + 1, z + 22], [x + 34, y + 23, z + 29], [x, y + 23, z + 29])} f={C.ink} /><P d={poly([x + 2, y + 3, z + 22], [x + 32, y + 3, z + 22], [x + 32, y + 21, z + 28], [x + 2, y + 21, z + 28])} f={f} /></>,
    /** Sheets of paper on a table. */
    sheets: (x: number, z: number, y = 74, n = 1, f = '#ffffff') => <>{Array.from({ length: n }, (_, i) => <P key={i} d={poly([x + i * 9, y + 0.3, z + (i % 2) * 7], [x + 21 + i * 9, y + 0.3, z + (i % 2) * 7], [x + 22 + i * 9, y + 0.3, z + 28 + (i % 2) * 7], [x + 1 + i * 9, y + 0.3, z + 28 + (i % 2) * 7])} f={i % 2 ? mix(f, C.ink, 0.08) : f} />)}</>,
    /** A window in the wall at the back: the town behind it. */
    window: (x: number, y: number, w: number, hh: number, n = 3, rows = 2, frame: string = C.ink2, look?: { x?: number; y?: number; w?: number; trees?: boolean; blind?: number; blindF?: string }) => {
      const [a, b] = at(x, y + hh, deep), [c, e] = at(x + w, y, deep), t = 5 * k(deep), vw = look?.w ?? 170, bars: string[] = [];
      for (let i = 1; i < n; i++) { const q = a + ((c - a) * i) / n; bars.push(`M${n1(q)} ${n1(b)}V${n1(e)}`); }
      for (let i = 1; i < rows; i++) { const q = b + ((e - b) * i) / rows; bars.push(`M${n1(a)} ${n1(q)}H${n1(c)}`); }
      return (
        <>
          <P d={`M${n1(a - t)} ${n1(b - t)}H${n1(c + t)}V${n1(e + t)}H${n1(a - t)}Z`} f={frame} />
          <svg x={n1(a)} y={n1(b)} width={n1(c - a)} height={n1(e - b)} viewBox={`${look?.x ?? 60} ${look?.y ?? 10} ${vw} ${n1((vw * (e - b)) / (c - a))}`} preserveAspectRatio="xMidYMid slice" overflow="hidden"><Outside h={h} trees={look?.trees} /></svg>
          {look?.blind && <><P d={`M${n1(a)} ${n1(b)}H${n1(c)}V${n1(b + (e - b) * look.blind)}H${n1(a)}Z`} f={look.blindF ?? C.white} /><L d={Array.from({ length: Math.floor(look.blind * 12) }, (_, i) => `M${n1(a)} ${n1(b + ((e - b) * (i + 1)) / 12.5)}H${n1(c)}`).join('')} s={mix(look.blindF ?? C.white, C.ink, 0.22)} w={0.5} cap="butt" /></>}
          <L d={bars.join('')} s={frame} w={n1(3.4 * k(deep))} cap="butt" />{flat(x - 8, y - 9, w + 16, 5, mix(frame, '#ffffff', 0.2))}
        </>
      );
    },
    /** The light of such a window on the floor: `j` to the right, `f` how far. */
    sun: (x: number, y: number, w: number, hh: number, n = 3, j = 0.5, f = 0.9, c = h.sun ?? '#fff4c9') => { const q = (a: number, v: number): Q => [a + v * j, 0, Math.max(0, deep - v * f)], out: string[] = []; for (let i = 0; i < n; i++) { const a = x + (w / n) * i + 4, b = x + (w / n) * (i + 1) - 4; out.push(poly(q(a, y + 5), q(b, y + 5), q(b, y + hh / 2 - 4), q(a, y + hh / 2 - 4)), poly(q(a, y + hh / 2 + 4), q(b, y + hh / 2 + 4), q(b, y + hh - 4), q(a, y + hh - 4))); } return <P d={out.join('')} f={c} o={0.8} />; },
    door: (x: number, f: string = C.deep, open?: string, w = 84, label?: string) => <>{flat(x - 7, 0, w + 14, 212, mix(f, C.ink, 0.45))}{flat(x, 0, w, 204, open ?? f)}{open ? <P d={poly([x, 0, deep], [x - 34, 0, deep - 62], [x - 34, 204, deep - 62], [x, 204, deep])} f={mix(f, '#ffffff', 0.12)} /> : <>{flat(x + 12, 112, w - 24, 78, mix(f, '#ffffff', 0.28))}{flat(x + w - 14, 94, 7, 12, C.lampL)}</>}{label && text(x + w / 2, 216, deep, 15, label, C.white)}</>,
    frame: (x: number, y: number, w: number, hh: number, f: string, inside?: ReactNode, edge: string = C.woodD) => { const [a, b] = at(x, y + hh, deep), q = k(deep); return <>{flat(x - 3, y - 3, w + 6, hh + 6, edge)}{flat(x, y, w, hh, f)}{inside && <g transform={`translate(${n1(a)} ${n1(b)}) scale(${Math.round(q * 1000) / 1000})`}>{inside}</g>}</>; },
    clock: (x: number, y: number, hh: number, mm: number, r = 15) => { const [a, b] = at(x, y, deep), q = r * k(deep), p = (t: number, l: number) => `L${n1(a + Math.sin(t * Math.PI * 2) * l * q)} ${n1(b - Math.cos(t * Math.PI * 2) * l * q)}`; return <><circle cx={n1(a)} cy={n1(b)} r={n1(q)} fill="#fff" stroke={C.ink} strokeWidth={n1(q * 0.16)} /><L d={`M${n1(a)} ${n1(b)}${p((hh + mm / 60) / 12, 0.5)}M${n1(a)} ${n1(b)}${p(mm / 60, 0.75)}`} w={n1(q * 0.12)} /></>; },
    /** Shelves full of binders and boxes. */
    shelf: (x: number, z: number, w: number, hh: number, rows: number, f: string = C.woodD, seed = 3, d = 34, tones: string[] = [C.coral, C.deep, C.white, C.lamp, C.dusk, C.cel1]) => {
      const rnd = seeded(seed), step = hh / rows, by: Record<string, string[]> = {}, tags: string[] = [];
      for (let r = 0; r < rows; r++) for (let a = x + 6; a < x + w - 12;) { const ww = 7 + rnd() * 6; if (rnd() > 0.16) { const t = tones[Math.floor(rnd() * tones.length)], q = step * (0.62 + rnd() * 0.2), y = r * step + 4; (by[t] ??= []).push(poly([a, y, z + 3], [a + ww, y, z + 3], [a + ww, y + q, z + 3], [a, y + q, z + 3])); if (t !== C.white) tags.push(poly([a + 1.500, y + q * 0.45, z + 3], [a + ww - 1.500, y + q * 0.45, z + 3], [a + ww - 1.500, y + q * 0.75, z + 3], [a + 1.500, y + q * 0.75, z + 3])); } a += ww + 0.8; }
      return <>{box(x, z, w, hh, d, mix(f, C.ink, 0.35))}{Object.entries(by).map(([t, p]) => <P key={t} d={p.join('')} f={t} />)}<P d={tags.join('')} f="#fff" o={0.75} />{Array.from({ length: rows + 1 }, (_, i) => <P key={i} d={poly([x, i * step, z], [x + w, i * step, z], [x + w, i * step + 4, z], [x, i * step + 4, z])} f={f} />)}<P d={poly([x, 0, z], [x + 4, 0, z], [x + 4, hh + 4, z], [x, hh + 4, z]) + poly([x + w - 4, 0, z], [x + w, 0, z], [x + w, hh + 4, z], [x + w - 4, hh + 4, z])} f={f} /></>;
    },
    drawers: (x: number, z: number, n = 3, f: string = C.deep, w = 46) => <>{box(x, z, w, n * 34, 50, f)}{Array.from({ length: n }, (_, i) => <P key={i} d={poly([x + 3, i * 34 + 3, z], [x + w - 3, i * 34 + 3, z], [x + w - 3, i * 34 + 31, z], [x + 3, i * 34 + 31, z])} f={mix(f, '#ffffff', 0.18)} />)}<P d={Array.from({ length: n }, (_, i) => poly([x + w / 2 - 7, i * 34 + 20, z], [x + w / 2 + 7, i * 34 + 20, z], [x + w / 2 + 7, i * 34 + 24, z], [x + w / 2 - 7, i * 34 + 24, z])).join('')} f={C.ink} /></>,
    carton: (x: number, z: number, w = 44, hh = 34, d = 34, y = 0, f: string = C.wood) => <>{box(x, z, w, hh, d, f, y)}<P d={poly([x + w * 0.42, y, z], [x + w * 0.58, y, z], [x + w * 0.58, y + hh, z], [x + w * 0.42, y + hh, z])} f={mix(f, '#ffffff', 0.35)} /><P d={poly([x + 4, y + 5, z], [x + 13, y + 5, z], [x + 13, y + 13, z], [x + 4, y + 13, z])} f="#fff" /></>,
    /** The lamps of the firm, standing on something. */
    lamp: (x: number, z: number, y: number, f: string = C.coral, on = true, size = 1) => { const [a, b] = at(x, y, z), q = k(z) * size; return <g transform={`translate(${n1(a)} ${n1(b)}) scale(${Math.round(q * 1000) / 1000})`}><P d="M-10 0C-10 -3 10 -3 10 0ZM-1.300 -2V-33H1.300V-2Z" f={C.ink2} /><P d="M-15 -30C-15 -42 -8 -48 0 -48S15 -42 15 -30Z" f={f} /><P d="M-15 -30C-15 -42 -8 -48 0 -48C-6 -44 -9 -38 -9 -30Z" f={mix(f, C.ink, 0.28)} /><ellipse cy="-30" rx="15" ry="2.600" fill={on ? C.lampL : mix(f, C.ink, 0.45)} />{on && <ellipse cy="-30" rx="6" ry="1.200" fill="#fff" />}</g>; },
    /** A tall lamp on the floor. */
    tall: (x: number, z: number, f: string = C.dusk, on = true, hh = 160) => { const [a, b] = at(x, 0, z), q = k(z); return <g transform={`translate(${n1(a)} ${n1(b)}) scale(${Math.round(q * 1000) / 1000})`}><P d={`M-15 0C-15 -4 15 -4 15 0ZM-1.500 -2V${-hh}H1.500V-2Z`} f={C.ink2} /><P d={`M-28 ${-hh}H28L16 ${-hh - 34}H-16Z`} f={on ? mix(f, C.lampL, 0.35) : f} /><P d={`M-28 ${-hh}H-12L-8 ${-hh - 34}H-16Z`} f={mix(f, C.ink, 0.22)} /></g>; },
    plant: (x: number, z: number, age: number, y = 0, pot: string = C.white, size = 1) => { const [a, b] = at(x, y, z); return <Plant x={a} y={b} s={Math.round(k(z) * size * 1000) / 1000} age={age} pot={pot} />; },
    balloon: (x: number, y: number, z: number, size = 1, tail = 60) => { const [a, b] = at(x, y, z); return <Balloon x={a} y={b} s={Math.round(k(z) * size * 1000) / 1000} tail={tail} className="bu-tug" />; },
    /** The leaves of a board, a map, posters: anything flat drawn in centimetres, its top left corner on the wall. */
    on: (x: number, y: number, node: ReactNode, z = deep) => { const [a, b] = at(x, y, z), q = Math.round(k(z) * 1000) / 1000; return <g transform={`translate(${n1(a)} ${n1(b)}) scale(${q})`}>{node}</g>; },
    fan: (x: number, z: number, y = 74, f: string = C.ink2) => { const [a, b] = at(x, y, z), q = Math.round(k(z) * 1000) / 1000; return <g transform={`translate(${n1(a)} ${n1(b)}) scale(${q})`}><P d="M-9 0H9V-3H-9ZM-1.300 -3V-14H1.300V-3Z" f={f} /><circle cy="-28" r="15" fill="none" stroke={f} strokeWidth="1.800" /><g className="bu-spin" style={{ transformOrigin: '0px -28px' }}><path d="M0 -28C-3 -40 6 -42 7 -38S3 -30 0 -28C12 -31 14 -22 10 -21S2 -26 0 -28C3 -16 -6 -14 -7 -18S-3 -26 0 -28C-12 -25 -14 -34 -10 -35S-2 -30 0 -28Z" fill={mix(f, '#ffffff', 0.35)} /></g><circle cy="-28" r="2.600" fill={f} /></g>; },
  };
}
export type Stage = ReturnType<typeof stage>;

/** The room, its light, its lamps. `bulbs`: in centimetres. `day`: no evening over it. `cut`: the ink around it. */
export function Set({ st, bulbs = [], view, day, children, front, ceil, bare, wall }: { st: Stage; bulbs?: Bulb[]; view: [number, number, number, number]; day?: boolean; children: ReactNode; /** In front of the evening: what has its own light. */ front?: ReactNode; /** Where the cables come from, in centimetres: the ceiling. */ ceil?: number; /** No wall: a street, a roof. */ bare?: ReactNode; wall?: string }) {
  const { s, room: r, h, u, o } = st, X = (x: number) => o.x0 + x * u, Y = (y: number) => o.y - y * u;
  const lamps: Lamp[] = bulbs.map(b => ({ x: X(b.x), y: Y(b.y), z: b.z * u, r: (b.r ?? 22) * u, a: b.a ?? 34 }));
  const dark = !day && !!h.night;
  return (
    <>
      <Dusk s={s} r={r} lamps={lamps.filter((_, i) => !bulbs[i].off)} view={view} night={h.night} half={h.half} glow={h.glow} pool={0.14} day={!dark}>
        {bare ?? <><Walls s={s} r={r} c={{ back: wall ?? h.back, left: h.side, right: h.side && mix(h.side, C.ink, 0.06), floor: h.floor, ceil: h.ceil, dado: h.dado && [h.dado[0], h.dado[1] * u] }} />{h.tiles ? <Tiles s={s} r={r} step={34 * u} c={h.line} /> : <Boards s={s} r={r} step={26 * u} c={h.line} w={0.6} />}</>}
        {children}
      </Dusk>
      {lamps.map((l, i) => bulbs[i].ghost ? null : <Pendant key={i} s={s} l={l} top={Y(ceil ?? o.high)} kind={bulbs[i].kind} f={bulbs[i].f ?? C.dusk} on={!bulbs[i].off} />)}
      {front}
    </>
  );
}
export { At, C, L, P, T, mix };
