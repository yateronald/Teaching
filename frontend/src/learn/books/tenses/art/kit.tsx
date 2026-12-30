// The inks of the pictures, and what comes back from one to the next: clocks, snow, houses.
import { onDial, seeded, ticks } from '../../art/geometry';

export const INK = '#14244b';
export const NIGHT = '#1b2e5d';
export const BLUE = '#34549b';
export const RED = '#a3202d';
export const GOLD = '#dba545';
export const LIGHT = '#f7dc9a';
export const PAPER = '#f4e8cc';
export const SNOW = '#f5efe0';

export function Clock({ x, y, r, h, m, face = PAPER, ink = INK, rim = GOLD }: { x: number; y: number; r: number; h: number; m: number; face?: string; ink?: string; rim?: string }) {
  const [hx, hy] = onDial(x, y, r * 0.5, h + m / 60);
  const [mx, my] = onDial(x, y, r * 0.74, m / 5);
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={face} stroke={rim} strokeWidth={r * 0.16} />
      <path d={ticks(x, y, r * 0.76, r * 0.88, 12)} stroke={ink} strokeWidth={r * 0.05} />
      <path d={`M${x} ${y}L${hx} ${hy}M${x} ${y}L${mx} ${my}`} stroke={ink} strokeWidth={r * 0.1} strokeLinecap="round" />
    </g>
  );
}

export function Flakes({ w, h, n, seed, className }: { w: number; h: number; n: number; seed: number; className?: string }) {
  const rnd = seeded(seed);
  return (
    <g className={className} fill={SNOW}>
      {Array.from({ length: n }, (_, i) => <circle key={i} cx={(rnd() * w).toFixed(1)} cy={(rnd() * h).toFixed(1)} r={(0.7 + rnd() * 1.5).toFixed(1)} />)}
    </g>
  );
}

/** A row of houses against the sky: [x, width, top, height of the roof]. */
export function Houses({ row, base, fill, lit, seed }: { row: [number, number, number, number][]; base: number; fill: string; lit: string; seed: number }) {
  const rnd = seeded(seed);
  return (
    <g>
      {row.map(([x, w, top, roof], i) => (
        <g key={i}>
          <path d={`M${x} ${base}V${top}L${x + w * 0.16} ${top - roof}H${x + w * 0.84}L${x + w} ${top}V${base}Z`} fill={fill} />
          <path d={`M${x + w * 0.62} ${top - roof * 0.4}V${top - roof - 9}H${x + w * 0.74}V${top - roof * 0.4}Z`} fill={fill} />
          {Array.from({ length: Math.floor((base - top) / 24) }, (_, line) =>
            Array.from({ length: Math.max(1, Math.floor(w / 17)) }, (_, c) => {
              const wx = x + 6 + c * 17;
              return wx + 8 < x + w && <rect key={`${line}-${c}`} x={wx} y={top + 7 + line * 24} width="7.5" height="12" fill={rnd() > 0.72 ? lit : '#ffffff14'} />;
            }))}
        </g>
      ))}
    </g>
  );
}
