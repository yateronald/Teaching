// The inks of « Bonjour, Montréal ! »: a travel poster printed in a few flat colours, with
// a street, a sky and a season built out of the same pieces.
import { memo, type ReactNode } from 'react';
import { seeded } from '../../art/geometry';

export const P = {
  ink: '#1c2a45', night: '#22365f', dusk: '#3b5a8c', sky: '#a9cbd9', ice: '#d9e8ec', snow: '#f6f3ea', cream: '#f8ecd6', paper: '#fffaf0',
  brick: '#b5482f', brickD: '#8d3522', stone: '#cbbfa8', stoneD: '#a59677', slate: '#5d6b80',
  gold: '#eda92b', lamp: '#ffd36b', coral: '#e4674a', red: '#c23a2b', rose: '#eaaba0', plum: '#6b3c5f',
  teal: '#2d7a78', green: '#4c7d49', leaf: '#8cab58', forest: '#2c5443', wood: '#b67c46', woodD: '#7f5230', steel: '#9fb0bd',
} as const;

const n = (x: number) => x.toFixed(1);

/** Snow that falls: two sheets of it, one behind the other. */
const flakes = (seed: number, count: number, w: number, h: number) => {
  const r = seeded(seed);
  return Array.from({ length: count }, () => [r() * w, r() * h, 0.9 + r() * 1.7] as const);
};
const NEAR = flakes(41, 46, 300, 320), FAR = flakes(97, 60, 300, 320);
export const Snow = memo(function Snow({ w = 300, h = 320, few = false }: { w?: number; h?: number; few?: boolean }) {
  const sheet = (list: typeof NEAR, k: number) => [0, -1].map(up => list.slice(0, few ? 24 : undefined).map(([x, y, s], i) => <circle key={`${up}.${i}`} cx={n((x / 300) * w)} cy={n((y / 320) * h + up * h)} r={n(s * k)} />));
  return (
    <g fill="#fff" className="mt-snow" style={{ ['--fall' as string]: `${h}px` }}>
      <g className="mt-fall is-far" opacity=".6">{sheet(FAR, 0.7)}</g><g className="mt-fall">{sheet(NEAR, 1.1)}</g>
    </g>
  );
});

/** Rain, all in one direction. */
export const Rain = memo(function Rain({ w = 300, h = 320, ink = '#fff' }: { w?: number; h?: number; ink?: string }) {
  const r = seeded(63);
  const drops = Array.from({ length: 70 }, () => [r() * w * 1.1, r() * h, 7 + r() * 9]);
  const d = [0, -h].map(up => drops.map(([x, y, l]) => `M${n(x)} ${n(y + up)}l${n(-l * 0.22)} ${n(l)}`).join('')).join('');
  return <g className="mt-snow" style={{ ['--fall' as string]: `${h}px` }}><path className="mt-fall is-rain" d={d} stroke={ink} strokeWidth="1" opacity=".55" /></g>;
});

/** Leaves that drift down. */
export const Leaves = memo(function Leaves({ x = 0, y = 0, w = 300, h = 300, count = 16, seed = 5 }: { x?: number; y?: number; w?: number; h?: number; count?: number; seed?: number }) {
  const r = seeded(seed), inks = [P.red, P.gold, P.coral, '#d2832b'];
  return <g>{Array.from({ length: count }, (_, i) => <MapleLeaf key={i} x={x + r() * w} y={y + r() * h} s={0.5 + r() * 0.6} turn={r() * 360} fill={inks[i % 4]} />)}</g>;
});
const LEAF = 'M0 -12L3 -6 8 -8 7 -2 12 0 5 4 6 7 1 6 0 12 -1 6 -6 7 -5 4 -12 0 -7 -2 -8 -8 -3 -6Z';
export const MapleLeaf = ({ x, y, s = 1, turn = 0, fill }: { x: number; y: number; s?: number; turn?: number; fill: string }) => <path d={LEAF} fill={fill} transform={`translate(${n(x)} ${n(y)}) rotate(${n(turn)}) scale(${n(s)})`} />;

/** A window: dark, or lit from inside. `sash`: its bars. */
export function Pane({ x, y, w = 22, h = 34, lit, frame = P.cream, children }: { x: number; y: number; w?: number; h?: number; lit?: boolean; frame?: string; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M-2 -2H${w + 2}V${h + 2}H-2Z`} fill={frame} /><path d={`M0 0H${w}V${h}H0Z`} fill={lit ? P.lamp : P.night} className={lit ? 'mt-lit' : undefined} />
      {children}
      {!children && lit && <path d={`M0 0H${w * 0.34}Q${w * 0.3} ${h * 0.6} 0 ${h * 0.7}ZM${w} 0H${w * 0.66}Q${w * 0.7} ${h * 0.6} ${w} ${h * 0.7}Z`} fill="#fff" opacity=".45" />}
      {!children && !lit && <path d={`M${w * 0.1} ${h * 0.5}L${w * 0.55} ${h * 0.04}H${w * 0.85}L${w * 0.1} ${h * 0.82}Z`} fill="#fff" opacity=".1" />}
      <path d={`M${w / 2} 0V${h}M0 ${h * 0.42}H${w}`} stroke={frame} strokeWidth="1.5" fill="none" />
    </g>
  );
}
export function Door({ x, y, w = 24, h = 50, fill = P.teal, glow }: { x: number; y: number; w?: number; h?: number; fill?: string; glow?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M-3 -3H${w + 3}V${h}H-3Z`} fill={P.cream} /><path d={`M0 0H${w}V${h}H0Z`} fill={fill} />
      <path d={`M4 5H${w - 4}V${h * 0.5}H4Z`} fill={glow ? P.lamp : P.night} opacity={glow ? 1 : 0.75} /><path d={`M4 ${h * 0.6}H${w - 4}V${h - 5}H4Z`} fill="#000" opacity=".16" /><circle cx={w - 4} cy={h * 0.56} r="1.5" fill={P.gold} />
    </g>
  );
}

/** The outside staircase of Montréal: it turns as it goes up. */
export function Stair({ x, y, w = 60, h = 70, steps = 11, ink = P.ink, snow }: { x: number; y: number; w?: number; h?: number; steps?: number; ink?: string; snow?: boolean }) {
  const at = (t: number): [number, number] => [x + w * (1 - Math.cos(t * Math.PI * 0.5)) * 0.5 + w * t * 0.5, y - h * t];
  const pts = Array.from({ length: steps + 1 }, (_, i) => at(i / steps));
  const line = (dy: number) => pts.map(([px, py], i) => `${i ? 'L' : 'M'}${n(px)} ${n(py + dy)}`).join('');
  return (
    <g fill="none" stroke={ink} strokeLinecap="round" strokeLinejoin="round">
      <path d={line(3)} strokeWidth="2.6" />
      <path d={pts.map(([px, py]) => `M${n(px - 5)} ${n(py)}h10`).join('')} strokeWidth="2.2" />
      {snow && <path d={pts.map(([px, py]) => `M${n(px - 4.4)} ${n(py - 1.8)}h8.6`).join('')} strokeWidth="2.2" stroke="#fff" />}
      <path d={line(-17)} strokeWidth="1.8" /><path d={pts.map(([px, py]) => `M${n(px)} ${n(py)}V${n(py - 17)}`).join('')} strokeWidth=".8" />
    </g>
  );
}
export function Balcony({ x, y, w, ink = P.ink, snow, h = 15 }: { x: number; y: number; w: number; ink?: string; snow?: boolean; h?: number }) {
  const bars = Array.from({ length: Math.floor(w / 4.2) }, (_, i) => `M${n(x + 2 + i * 4.2)} ${y}v${-h}`).join('');
  return <g stroke={ink} fill="none"><path d={`M${x - 2} ${y + 1.5}h${w + 4}`} strokeWidth="4" /><path d={bars} strokeWidth=".9" /><path d={`M${x} ${y - h}h${w}`} strokeWidth="2" strokeLinecap="round" />{snow && <path d={`M${x} ${y - h - 2}h${w}`} strokeWidth="2.6" stroke="#fff" strokeLinecap="round" />}</g>;
}

/** Bricks, only a few of them: the eye does the rest. */
export function Brick({ x, y, w, h, fill = P.brick, line = P.brickD, seed = 3 }: { x: number; y: number; w: number; h: number; fill?: string; line?: string; seed?: number }) {
  const r = seeded(seed + Math.round(w * 7 + h));
  const marks = Array.from({ length: Math.round((w * h) / 210) }, () => { const row = Math.floor((r() * (h - 6)) / 5); return `M${n(x + 3 + r() * (w - 16))} ${n(y + 5 + row * 5)}h${n(6 + r() * 4)}`; }).join('');
  return <g><path d={`M${x} ${y}h${w}v${h}h${-w}Z`} fill={fill} /><path d={marks} stroke={line} strokeWidth="1.5" opacity=".62" /></g>;
}

/** A tree of the street, through the year. */
export function Tree({ x, y, s = 1, look }: { x: number; y: number; s?: number; look: 'bare' | 'bud' | 'full' | 'red' }) {
  const crown = look === 'full' ? [P.green, P.leaf] : look === 'red' ? [P.red, P.coral] : null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {crown && <g fill={crown[0]}><circle cx="-17" cy="-74" r="21" /><circle cx="16" cy="-78" r="23" /><circle cx="0" cy="-98" r="24" /></g>}
      <path d="M-3.6 0L-2.4 -46Q-3 -62 -20 -78M-1 -40Q2 -66 18 -84M0 -56Q0 -84 -4 -106M-12 -70L-27 -70M9 -72L25 -70M-1 -82L9 -98M3.6 0L2.4 -46" stroke={P.woodD} strokeWidth="3" fill="none" strokeLinecap="round" /><path d="M-3.4 0L-2 -48H2L3.4 0Z" fill={P.woodD} />
      {crown && <g fill={crown[1]}><circle cx="-21" cy="-82" r="10" /><circle cx="11" cy="-90" r="12" /><circle cx="-4" cy="-108" r="9" /><circle cx="24" cy="-70" r="7" /></g>}
      {look === 'bud' && <g fill={P.leaf}>{[[-20, -80], [-28, -71], [18, -86], [26, -71], [-4, -108], [10, -99], [-13, -92], [7, -76], [-9, -64], [16, -66]].map(([a, b]) => <circle key={`${a}`} cx={a} cy={b} r="4.4" />)}</g>}
      {look === 'bare' && <path d="M-21 -80Q-14 -76 -9 -70M19 -86Q12 -78 9 -72M-28 -72H-16" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />}
    </g>
  );
}
export const Lamp = ({ x, y, h = 90, on }: { x: number; y: number; h?: number; on?: boolean }) => (
  <g transform={`translate(${x} ${y})`}>{on && <g><circle cy={-h - 4} r="24" fill="#6f93cf" opacity=".22" /><circle cy={-h - 4} r="14" fill={P.lamp} opacity=".3" /></g>}<path d={`M0 0V${-h + 4}`} stroke={P.ink} strokeWidth="3" /><path d="M-5 0H5L3 -8H-3Z" fill={P.ink} /><circle cy={-h - 3} r="6.5" fill={on ? P.lamp : P.cream} /><path d={`M-5 ${-h + 3}H5`} stroke={P.ink} strokeWidth="3" /></g>
);
/** The mountain in the middle of the town, and the towers at its foot. */
export function Skyline({ y, hill, tower, lit, x = 0 }: { y: number; hill: string; tower: string; lit?: string; x?: number }) {
  const T: [number, number, number][] = [[168, 20, 58], [190, 15, 82], [207, 22, 66], [231, 14, 94], [247, 24, 60], [273, 16, 74]];
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-10 0V-34Q34 -84 82 -78Q132 -72 176 -28L200 0Z" fill={hill} /><path d="M64 -80V-92M60 -88H68" stroke={hill} strokeWidth="2" />
      {T.map(([tx, w, h]) => <path key={tx} d={`M${tx} 0V${-h}H${tx + w}V0Z`} fill={tower} />)}<path d="M232 -94L238 -106L244 -94Z" fill={tower} />
      {lit && <path d={T.map(([tx, w, h], i) => Array.from({ length: 5 }, (_, k) => ((k * 7 + i * 3) % 4 ? `M${tx + 3 + ((k * 5) % (w - 6))} ${-h + 8 + k * 9}v3.4` : '')).join('')).join('')} stroke={lit} strokeWidth="2.6" />}
    </g>
  );
}
export const Cloud = ({ x, y, s = 1, fill = '#fff' }: { x: number; y: number; s?: number; fill?: string }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M-26 6Q-34 6 -34 0Q-33 -7 -25 -7Q-22 -18 -9 -17Q0 -26 12 -18Q24 -18 25 -8Q35 -8 35 0Q34 6 26 6Z" fill={fill} />;
/** A striped awning. */
export const Awning = ({ x, y, w, h = 20, a = P.red, b = P.cream, n: count = 9 }: { x: number; y: number; w: number; h?: number; a?: string; b?: string; n?: number }) => {
  const s = w / count;
  return <g transform={`translate(${x} ${y})`}>{Array.from({ length: count }, (_, i) => <path key={i} d={`M${n(i * s)} 0H${n((i + 1) * s)}V${h}A${n(s / 2)} ${n(s / 2)} 0 0 1 ${n(i * s)} ${h}Z`} fill={i % 2 ? b : a} />)}<path d={`M0 0H${w}V3H0Z`} fill={P.ink} opacity=".18" /></g>;
};
export const Box = ({ x, y, w = 34, h = 26, label }: { x: number; y: number; w?: number; h?: number; label?: string }) => <g transform={`translate(${x} ${y})`}><path d={`M0 0H${w}V${-h}H0Z`} fill={P.wood} /><path d={`M${w * 0.42} 0V${-h}H${w * 0.58}V0Z`} fill={P.woodD} opacity=".35" />{label && <text x={w / 2} y={-h * 0.36} textAnchor="middle" className="mt-hand" fontSize={h * 0.38} fill={P.ink}>{label}</text>}</g>;
export const Pot = ({ x, y, s = 1, flower = P.coral }: { x: number; y: number; s?: number; flower?: string }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -12Q-3 -22 -8 -26M0 -12Q2 -24 7 -29M0 -12V-32" stroke={P.green} strokeWidth="2" fill="none" /><g fill={flower}><circle cx="-8" cy="-27" r="4" /><circle cx="7" cy="-30" r="4" /><circle cy="-34" r="4.4" /></g><path d="M-9 -13H9L7 0H-7Z" fill={P.brick} /><path d="M-10 -15H10V-11H-10Z" fill={P.brickD} /></g>;
