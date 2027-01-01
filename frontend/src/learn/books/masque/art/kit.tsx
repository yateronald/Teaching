// How everything in « Sous le masque » is made: pieces of paper, cut and glued. A piece throws a
// small hard shadow straight down on the one below it; its edge catches a hair of light.
import { useId, type ReactNode } from 'react';

/** The papers. `m`, `ml`, `md`: only for the truth. */
export const C = {
  n: '#160c1f', p: '#2a1538', q: '#4a1f55', v: '#6b2f70', w: '#8a1650', r: '#c2245f', h: '#ee3f7f', b: '#ff97b0', c: '#ffc9cf',
  i: '#fff4e0', j: '#ecd9b8', k: '#d3b88c', x: '#d99a2b', l: '#f6c964', d: '#8a5a14', z: '#8f86d8', y: '#5a4fa8',
  m: '#17b79c', ml: '#b5efe0', md: '#0b6a5f',
} as const;
export type Tone = keyof typeof C;
export const ink = (f: string) => (f === 'none' ? f : f in C ? C[f as Tone] : f);
/** Skins: in the light, in the shade, darker still. */
export const SKIN = { a: ['#f7c9a6', '#e2a37e', '#b9694c'], b: ['#d79a6b', '#b87647', '#87492a'], c: ['#9a5f3d', '#77432a', '#4d2717'], d: ['#6d4130', '#512c21', '#331812'] } as const;
export type Skin = keyof typeof SKIN;

interface PieceProps { d: string; f?: string; t?: string; o?: number; even?: boolean }
/** A piece without a shadow: something cut out, or printed on the paper. */
export const P = ({ d, f = 'n', t, o, even }: PieceProps) => <path d={d} fill={ink(f)} transform={t} opacity={o} fillRule={even ? 'evenodd' : undefined} />;
/** A piece that is glued on. `sh`: how far it stands off; `e`: the light on its edge. */
export const S = ({ d, f = 'n', t, sh = 2.4, e = 0.2, even }: PieceProps & { sh?: number; e?: number }) => (
  <g transform={t} fillRule={even ? 'evenodd' : undefined}>
    {sh > 0 && <path d={d} transform={`translate(0 ${sh})`} fill="#160c1f" opacity=".3" />}
    <path d={d} fill={ink(f)} stroke={e ? '#fff' : undefined} strokeOpacity={e || undefined} strokeWidth={e ? 0.9 : undefined} strokeLinejoin="round" />
  </g>
);
/** A line of paper, thin and cut straight. */
export const L = ({ d, s = 'n', w = 2, o, cap = 'butt', t }: { d: string; s?: string; w?: number; o?: number; cap?: 'butt' | 'round'; t?: string }) => <path d={d} fill="none" stroke={ink(s)} strokeWidth={w} opacity={o} strokeLinecap={cap} strokeLinejoin="round" transform={t} />;
export const O = ({ x = 0, y = 0, r, ry, f = 'n', sh = 0, o }: { x?: number; y?: number; r: number; ry?: number; f?: string; sh?: number; o?: number }) => (
  <>{sh > 0 && <ellipse cx={x} cy={y + sh} rx={r} ry={ry ?? r} fill="#160c1f" opacity=".3" />}<ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={ink(f)} opacity={o} /></>
);
export const At = ({ x = 0, y = 0, s = 1, r = 0, flip, className, children }: { x?: number; y?: number; s?: number; r?: number; flip?: boolean; className?: string; children?: ReactNode }) => (
  <g className={className} transform={`translate(${x} ${y})${r ? ` rotate(${r})` : ''}${s !== 1 || flip ? ` scale(${flip ? -s : s} ${s})` : ''}`}>{children}</g>
);
/** Drawn once, cut twice: the sheet was folded down the middle, at x = 0. */
export const Sym = ({ children }: { children: ReactNode }) => <>{children}<g transform="scale(-1 1)">{children}</g></>;
/** What is inside the outline `d` only. */
export function Clip({ d, t, children }: { d: string; t?: string; children: ReactNode }) {
  const id = `mq${useId().replace(/\W/g, '')}`;
  return <g><clipPath id={id}><path d={d} transform={t} clipRule="evenodd" /></clipPath><g clipPath={`url(#${id})`}>{children}</g></g>;
}

const n1 = (n: number) => +n.toFixed(1);
/* ── Papers with a pattern: one path for the whole pattern ─────────────────── */
/** Bars, `gap` apart, in the box; `lean`: how far their foot is from their head. */
export const bars = (x: number, y: number, w: number, h: number, gap: number, wide: number, lean = 0) => Array.from({ length: Math.ceil(w / gap) + 1 }, (_, i) => `M${n1(x + i * gap)} ${y}h${wide}l${lean} ${h}h${-wide}Z`).join('');
export const rows = (x: number, y: number, w: number, h: number, gap: number, high: number) => Array.from({ length: Math.ceil(h / gap) + 1 }, (_, i) => `M${x} ${n1(y + i * gap)}h${w}v${high}h${-w}Z`).join('');
/** Dots in staggered rows. */
export const dots = (x: number, y: number, w: number, h: number, gap: number, r: number) => {
  let d = '';
  for (let j = 0; j * gap * 0.87 <= h; j++) for (let i = 0; i * gap <= w; i++) { const a = x + i * gap + (j % 2 ? gap / 2 : 0), b = y + j * gap * 0.87; d += `M${n1(a - r)} ${n1(b)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`; }
  return d;
};
/** Scales, as on a fish or a roof: rows of half circles, cut as thin moons. */
export const scales = (x: number, y: number, w: number, h: number, gap: number, wide = 1.6) => {
  let d = '';
  const r = gap / 2;
  for (let j = 0; j * r * 1.1 <= h; j++) for (let i = 0; i * gap <= w; i++) { const a = x + i * gap + (j % 2 ? r : 0), b = y + j * r * 1.1; d += `M${n1(a)} ${n1(b)}a${r} ${r} 0 0 0 ${gap} 0h${-wide * 0.6}a${n1(r - wide * 0.6)} ${n1(r - wide)} 0 0 1 ${n1(-gap + wide * 1.2)} 0Z`; }
  return d;
};
export const checks = (x: number, y: number, w: number, h: number, g: number) => { let d = ''; for (let j = 0; j * g < h; j++) for (let i = 0; i * g < w; i++) if ((i + j) % 2) d += `M${x + i * g} ${y + j * g}h${g}v${g}h${-g}Z`; return d; };
/** A star with `n` points. */
export const star = (x: number, y: number, r: number, n = 5, k = 0.42, turn = 0) => `M${Array.from({ length: n * 2 }, (_, i) => { const a = (i / (n * 2)) * 2 * Math.PI - Math.PI / 2 + turn, q = i % 2 ? r * k : r; return `${n1(x + q * Math.cos(a))} ${n1(y + q * Math.sin(a))}`; }).join('L')}Z`;
/** An edge cut in scallops, from x to x + n × w, hanging down from y. `h`: how deep. */
export const scallop = (x: number, y: number, w: number, n: number, h: number, top = 0) => `M${x} ${top}V${y}${`a${w / 2} ${h} 0 0 0 ${w} 0`.repeat(n)}V${top}Z`;
/** Teeth of a saw instead. */
export const zig = (x: number, y: number, w: number, n: number, h: number, top = 0) => `M${x} ${top}V${y}${`l${w / 2} ${h}l${w / 2} ${-h}`.repeat(n)}V${top}Z`;
/** An arm or a leg: from the shoulder, by the elbow, to the wrist; its width at each. */
export function limb([ax, ay]: number[], [bx, by]: number[], [cx, cy]: number[], wa: number, wb: number, wc: number) {
  const nor = (x: number, y: number) => { const l = Math.hypot(x, y) || 1; return [-y / l, x / l]; };
  const [n1x, n1y] = nor(bx - ax, by - ay), [n2x, n2y] = nor(cx - bx, cy - by);
  let mx = n1x + n2x, my = n1y + n2y; const ml = Math.hypot(mx, my) || 1; mx /= ml; my /= ml;
  const k = Math.min(1.35, 1 / Math.max(0.5, mx * n1x + my * n1y));
  const p = (x: number, y: number, dx: number, dy: number, w: number) => `${n1(x + dx * w)} ${n1(y + dy * w)}`;
  return `M${p(ax, ay, n1x, n1y, wa)}Q${p(bx, by, mx, my, wb * k)} ${p(bx + (cx - bx) * 0.12, by + (cy - by) * 0.12, n2x, n2y, wb)}L${p(cx, cy, n2x, n2y, wc)}L${p(cx, cy, -n2x, -n2y, wc)}L${p(bx + (cx - bx) * 0.12, by + (cy - by) * 0.12, -n2x, -n2y, wb)}Q${p(bx, by, -mx, -my, wb * k)} ${p(ax, ay, -n1x, -n1y, wa)}Z`;
}

/* ── Feathers ──────────────────────────────────────────────────────────────── */
/** One feather, standing on 0 0, `l` long: its outline with two cuts, and its rib. */
export const plume = (l: number, w: number) => ({
  d: `M${n1(-w * 0.12)} 0C${n1(-w * 0.35)} ${n1(-l * 0.2)} ${n1(-w * 0.6)} ${n1(-l * 0.45)} ${n1(-w * 0.52)} ${n1(-l * 0.72)}L${n1(-w * 0.34)} ${n1(-l * 0.69)}L${n1(-w * 0.52)} ${n1(-l * 0.78)}Q${n1(-w * 0.46)} ${n1(-l * 0.94)} 0 ${-l}Q${n1(w * 0.46)} ${n1(-l * 0.94)} ${n1(w * 0.52)} ${n1(-l * 0.8)}L${n1(w * 0.3)} ${n1(-l * 0.73)}L${n1(w * 0.54)} ${n1(-l * 0.74)}C${n1(w * 0.6)} ${n1(-l * 0.45)} ${n1(w * 0.35)} ${n1(-l * 0.2)} ${n1(w * 0.12)} 0Z`,
  rib: `M${n1(-w * 0.05)} 0L-.3 ${n1(-l * 0.86)}H.3L${n1(w * 0.05)} 0Z${[0.3, 0.46, 0.62].map((k, i) => { const y = -l * k, a = w * (0.26 + i * 0.05); return [-1, 1].map(q => `M0 ${n1(y)}L${n1(q * a)} ${n1(y - l * 0.11)}L${n1(q * (a - w * 0.06))} ${n1(y - l * 0.125)}L0 ${n1(y - l * 0.045)}Z`).join(''); }).join('')}`,
});
/** A fan of feathers around 0 0: from the angle `a` to the angle `b` (0: upright). */
export function Fan({ n, a, b, l, w, f, rib = 'n', short = 1, tip }: { n: number; a: number; b: number; l: number; w: number; f: string | string[]; rib?: string; /** The length of every second one. */ short?: number; /** An eye at the end of each. */ tip?: [string, string] }) {
  const p = plume(l, w), list = Array.from({ length: n }, (_, i) => i);
  // The ones on the sides first, so that the middle lies on top.
  list.sort((x, y) => Math.abs(y - (n - 1) / 2) - Math.abs(x - (n - 1) / 2));
  return <>{list.map(i => { const s = i % 2 ? short : 1; return (
    <g key={i} transform={`rotate(${n1(a + (b - a) * (n > 1 ? i / (n - 1) : 0.5))})${s !== 1 ? ` scale(${s})` : ''}`}>
      <path d={p.d} fill="#160c1f" opacity=".28" transform="translate(0 2.500)" /><path d={p.d} fill={ink(typeof f === 'string' ? f : f[i % f.length])} stroke="#fff" strokeOpacity=".18" strokeWidth=".8" /><path d={p.rib} fill={ink(rib)} opacity=".55" />
      {tip && <><circle cy={-l * 0.84} r={w * 0.27} fill={ink(tip[0])} /><circle cy={-l * 0.83} r={w * 0.13} fill={ink(tip[1])} /></>}
    </g>); })}</>;
}
/** The hole of an eye, and somebody behind it who follows the pointer. `d`: the hole, around `x` 0. */
export function EyeHole({ x, y, d, rim, look = 1, iris = 'd', white = 'i', r = 6.5, lid }: { x: number; y: number; d: string; rim?: string; look?: number; iris?: string; white?: string; r?: number; lid?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {rim && <path d={d} fill={ink(rim)} stroke={ink(rim)} strokeWidth="5" strokeLinejoin="round" />}
      <path d={d} fill={ink('n')} />
      <Clip d={d}>
        <ellipse cx="0" cy="1.500" rx={r * 2.1} ry={r * 1.25} fill={ink(white)} />
        <g className="mq-look" style={{ ['--far' as string]: look }}><circle r={r} fill={ink(iris)} /><circle r={r * 0.5} fill={ink('n')} /><circle cx={r * 0.32} cy={-r * 0.36} r={r * 0.2} fill="#fff" /></g>
        {lid && <path d={lid} fill={ink('n')} />}
        <path d={d} fill="none" stroke={ink('n')} strokeWidth="4" opacity=".28" transform="translate(0 1.800)" />
      </Clip>
    </g>
  );
}

/* ── The thief who comes back in every picture ─────────────────────────────── */
/** The magpie, facing left, its feet on 0 0; about 100 long. */
export const Magpie = ({ x = 0, y = 0, s = 1, flip, r, holds, dark }: { x?: number; y?: number; s?: number; flip?: boolean; r?: number; /** What it has stolen, at the tip of the beak. */ holds?: ReactNode; dark?: string }) => {
  const k = dark ?? 'n';
  return (
    <At x={x} y={y} s={s} flip={flip} r={r}>
      <g transform="translate(3 -21)">
        <P d="M10 -8L58 12Q62 16 57 19L49 20.500L6 8Z" f={k} /><P d="M20 -1L55 14.500L53 17L16 3Z" f="y" />
        <P d="M-24 -14Q-27 6 -9 13Q6 17 16 7L10 -14Z" f="i" />
        <P d="M-29 -27Q-28 -38 -17 -38Q-7 -37 -3 -27L5 -18L-9 -6Q-16 0 -23 -4Q-27 -13 -24 -20Q-29 -22 -29 -27Z" f={k} /><P d="M-28 -31.500L-43 -26L-27 -23Z" f={k} /><O x={-19} y={-29.5} r={2.2} f="l" />
        <P d="M-6 -27Q12 -23 22 -7L34 11Q17 14 4 6Q-7 -2 -11 -15Z" f={k} /><P d="M-3 -21.500Q10 -17 15 -3Q5 -4 -1 -10Q-5 -16 -3 -21.500Z" f="i" /><P d="M14 2L31 9.500L20 9Z" f="y" />
        <L d="M-6 13L-8 21M3 14V21.500" s={k} w={2.2} />
        {holds && <g transform="translate(-42 -24)">{holds}</g>}
      </g>
    </At>
  );
};
