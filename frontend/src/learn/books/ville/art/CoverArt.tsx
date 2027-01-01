// The cover of « La ville aux mille mots »: the title is the town. Its letters are houses that
// climb the hill, white until their chapter is finished. The library loads this file for
// everybody: it borrows nothing from the pages but the view and the colours (axo.ts).
import { memo, type ReactNode } from 'react';
import { seeded, tone, view, type P2, type P3 } from './axo';
import './cover.css';

const INK = '#1b2a5c', S = 17.2, V = view(17, 27, S, 17, 90), H = 4.1, D = 1.25;
const at = (x: number, y: number, z = 0) => V.p(x, y, z);
const P = (pts: P3[]) => V.poly(pts);
/* ── The letters: their outline, a hole, their windows (x, z), their door (x) ── */
interface Glyph { w: number; o: P2[]; hole?: P2[]; win?: P2[]; door?: number }
const t = 1.1;
const G: Record<string, Glyph> = {
  L: { w: 2.8, o: [[0, 0], [2.8, 0], [2.8, t], [t, t], [t, H], [0, H]], win: [[0.33, 3.1], [0.33, 2.1]], door: 1.75 },
  I: { w: 1.2, o: [[0, 0], [1.2, 0], [1.2, H], [0, H]], win: [[0.38, 3.1], [0.38, 2.1]], door: 0.36 },
  E: { w: 2.8, o: [[0, 0], [2.8, 0], [2.8, 1], [t, 1], [t, 1.58], [2.5, 1.58], [2.5, 2.54], [t, 2.54], [t, 3.12], [2.8, 3.12], [2.8, H], [0, H]], win: [[0.33, 2.9], [1.5, 1.82], [0.33, 1.8], [1.7, 3.36]], door: 0.34 },
  V: { w: 3.8, o: [[1.3, 0], [2.5, 0], [3.8, H], [2.62, H], [1.9, 1.7], [1.18, H], [0, H]], win: [[0.62, 3.1], [2.78, 3.1]], door: 1.66 },
  A: { w: 3.8, o: [[0, 0], [1.14, 0], [1.4, 0.86], [2.4, 0.86], [2.66, 0], [3.8, 0], [2.52, H], [1.28, H]], hole: [[1.66, 1.76], [2.14, 1.76], [1.9, 2.72]], win: [[1.68, 3.2]] },
  U: { w: 3.4, o: [[0.6, 0], [2.8, 0], [3.4, 0.6], [3.4, H], [2.3, H], [2.3, 1.1], [1.1, 1.1], [1.1, H], [0, H], [0, 0.6]], win: [[0.34, 3.1], [0.34, 2.1], [2.64, 3.1], [2.64, 2.1]], door: 1.46 },
  X: { w: 3.8, o: [[0, 0], [1.24, 0], [1.9, 1.24], [2.56, 0], [3.8, 0], [2.54, 2.1], [3.7, H], [2.5, H], [1.9, 2.96], [1.3, H], [0.1, H], [1.26, 2.1]], win: [[1.7, 1.86]] },
  M: { w: 4.2, o: [[0, 0], [1.05, 0], [1.05, 2.3], [1.75, 1.1], [2.45, 1.1], [3.15, 2.3], [3.15, 0], [4.2, 0], [4.2, H], [3.15, H], [2.1, 2.36], [1.05, H], [0, H]], win: [[0.3, 2.9], [3.46, 2.9], [3.46, 1.8], [0.3, 1.8]], door: 0.3 },
  O: { w: 3.6, o: [[0.9, 0], [2.7, 0], [3.6, 0.9], [3.6, 3.2], [2.7, H], [0.9, H], [0, 3.2], [0, 0.9]], hole: [[1.36, 1.1], [2.24, 1.1], [2.5, 1.36], [2.5, 2.74], [2.24, 3], [1.36, 3], [1.1, 2.74], [1.1, 1.36]], win: [[0.34, 1.9], [2.84, 1.9]] },
  T: { w: 3.4, o: [[1.15, 0], [2.25, 0], [2.25, 3.04], [3.4, 3.04], [3.4, H], [0, H], [0, 3.04], [1.15, 3.04]], win: [[0.4, 3.32], [2.6, 3.32], [1.5, 2.2]], door: 1.48 },
  S: { w: 3.2, o: [[0.5, 0], [2.7, 0], [3.2, 0.5], [3.2, 2.05], [2.7, 2.56], [1.08, 2.56], [1.08, 3.1], [3.2, 3.1], [3.2, 3.6], [2.7, H], [0.5, H], [0, 3.6], [0, 2.05], [0.5, 1.54], [2.12, 1.54], [2.12, 1], [0, 1], [0, 0.5]], win: [[1.5, 3.36], [1.36, 1.8]] },
};
/** They are drawn 4.1 high, and stand a little lower. */
const K = 0.9;
const F = ({ d, c, w = 1.1 }: { d: string; c: string; w?: number }) => <path d={d} fill={c} stroke={INK} strokeWidth={w} strokeLinejoin="round" />;
const rect = (x: number, y: number, z: number, w: number, h: number) => P([[x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]]);
/** A letter that is a house. White, but for its door and its panes. */
export function House({ ch, x, y, z, c, door }: { ch: string; x: number; y: number; z: number; c: string; door: string }) {
  const g = G[ch], sides: { d: string; c: string; z: number; x: number }[] = [];
  const add = (o: P2[], inner: boolean) => o.forEach(([ax, az], i) => {
    const [bx, bz] = o[(i + 1) % o.length], s = inner ? -1 : 1, nx = (bz - az) * s, nz = (ax - bx) * s;
    if (nx * 0.26 + nz * 0.454 <= 0.01) return;
    sides.push({ d: P([[x + ax, y, z + az * K], [x + bx, y, z + bz * K], [x + bx, y - D, z + bz * K], [x + ax, y - D, z + az * K]]), c: tone(c, nz > Math.abs(nx) * 0.7 ? 't' : 'r'), z: Math.min(az, bz), x: Math.min(ax, bx) });
  });
  add(g.o, false);
  if (g.hole) add(g.hole, true);
  sides.sort((a, b) => a.z - b.z || a.x - b.x);
  const poly = (o: P2[]) => P(o.map(([a, b]) => [x + a, y, z + b * K] as P3));
  return (
    <g>
      {sides.map((q, i) => <F key={i} d={q.d} c={c === '#ffffff' ? (q.c === tone(c, 'r') ? '#c5d6e8' : '#fff') : q.c} w={0.8} />)}
      <path d={poly(g.o) + (g.hole ? poly(g.hole) : '')} fillRule="evenodd" fill={c} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      {g.win?.map(([a, b], i) => <F key={`w${i}`} d={rect(x + a, y, z + b * K, 0.42, 0.5)} c="#8fd0ea" w={0.8} />)}
      {g.door !== undefined && <F d={rect(x + g.door, y, z, 0.5, 0.78)} c={door} w={0.8} />}
    </g>
  );
}
/* ── The streets, one above the other ── */
interface Street { word: string; from: number; gap: number; y: number; z: number; won: number[]; wall: string }
const STEP = 2.9, UP = 2.86, line = (n: number) => ({ y: n * STEP, z: -n * UP });
const ROWS: Street[] = [
  { word: 'LA', from: 0.2, gap: 0.4, ...line(0), won: [0, 0], wall: '#f7e2b8' },
  { word: 'VILLE', from: 1.0, gap: 0.42, ...line(1), won: [1, 2, 3, 4, 5], wall: '#f8bdb5' },
  { word: 'AUX', from: 2.5, gap: 0.4, ...line(2), won: [6, 6, 6], wall: '#a9d98a' },
  { word: 'MILLE', from: 2.45, gap: 0.42, ...line(3), won: [7, 8, 9, 10, 11], wall: '#f7e2b8' },
  { word: 'MOTS', from: 3.3, gap: 0.45, ...line(4), won: [12, 12, 13, 13], wall: '#f8bdb5' },
];
export const COLOURS = ['#f0644b', '#ffc83d', '#46a86c', '#f0644b', '#2f8fc4', '#ffc83d', '#b9a1dc', '#2f8fc4', '#f0644b', '#ffc83d', '#46a86c', '#f8bdb5', '#ffc83d', '#f0644b'], DOORS = ['#46a86c', '#2f8fc4', '#ffc83d', '#f0644b'];
const Tree = ({ x, y, z, r = 9, c = '#46a86c' }: { x: number; y: number; z: number; r?: number; c?: string }) => { const [a, b] = at(x, y, z); return <g stroke={INK} strokeWidth="1.1"><path d={`M${a} ${b}V${b - r}`} strokeWidth="2.2" /><path d={`M${a - r} ${b - r * 1.6}a${r * 0.62} ${r * 0.62} 0 0 1 ${r * 0.5} ${-r * 0.9}a${r * 0.66} ${r * 0.66} 0 0 1 ${r} 0a${r * 0.62} ${r * 0.62} 0 0 1 ${r * 0.5} ${r * 0.9}a${r * 0.5} ${r * 0.5} 0 0 1 ${-r * 0.4} ${r * 0.8}H${a - r * 0.6}a${r * 0.5} ${r * 0.5} 0 0 1 ${-r * 0.4} ${-r * 0.8}Z`} fill={c} strokeLinejoin="round" /></g>; };
/** Somebody, from far away: 22 units high. */
const Who = ({ x, y, z, skin, hair, top, legs, k = 1, arm = 'M-3 -13L-5 -7M3 -13L5 -7', kids }: { x: number; y: number; z: number; skin: string; hair: string; top: string; legs: string; k?: number; arm?: string; kids?: ReactNode }) => {
  const [a, b] = at(x, y, z);
  return <g transform={`translate(${a} ${b}) scale(${k})`} stroke={INK} strokeWidth="1" strokeLinejoin="round" strokeLinecap="round"><path d={arm} fill="none" strokeWidth="3.6" /><path d={arm} fill="none" stroke={top} strokeWidth="1.8" /><path d="M-3 -8L-2.6 0H-0.4L0 -6L0.4 0H2.6L3 -8Z" fill={legs} /><path d="M-3 -15H3L3.6 -6H-3.6Z" fill={top} /><circle cx="0" cy="-18.4" r="3.1" fill={skin} /><path d={hair} fill={hair.startsWith('M-4 -20L') ? '#fff' : '#2b2233'} />{kids}</g>;
};
const Cloud = ({ x, y, k }: { x: number; y: number; k: number }) => <path transform={`translate(${x} ${y}) scale(${k})`} d="M-40 10A12 12 0 0 1 -33 -10A17 17 0 0 1 -4 -19A15 15 0 0 1 23 -11A12 12 0 0 1 36 10Z" fill="#fff" stroke={INK} strokeWidth="1.2" />;
const Boat = ({ x, y, c }: { x: number; y: number; c: string }) => <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth="1" strokeLinejoin="round"><path d="M-9 0H10L7 5H-6Z" fill={c} /><path d="M1 -1V-18L11 -2Z" fill="#fff" /><path d="M-1 -1V-15L-8 -2Z" fill="#fff" /></g>;

/** From one street down to the next. */
const Steps = ({ x, y, z }: { x: number; y: number; z: number }) => { const p = (i: number) => z - (UP * i) / 7; return <g strokeLinejoin="round">{Array.from({ length: 7 }, (_, i) => <path key={i} d={P([[x, y + i * 0.05, p(i)], [x + 1.5, y + i * 0.05, p(i)], [x + 1.5, y + i * 0.05, p(i + 1)], [x, y + i * 0.05, p(i + 1)]])} fill={i % 2 ? '#dfe6f0' : '#ffffff'} stroke={INK} strokeWidth="0.8" />)}</g>; };
const Bird = ({ x, y, z, k = 1, flip }: { x: number; y: number; z: number; k?: number; flip?: boolean }) => { const [a, b] = at(x, y, z); return <g transform={`translate(${a} ${b}) scale(${flip ? -k : k} ${k})`}><path d="M-6 .4Q-7 -6.6 0 -7Q1 -11 4 -10.4Q6 -10 6 -8L8 -7L6 -6.2Q6 -.6 0 .4L-9 1.4Z" fill="#fff" stroke={INK} strokeWidth=".9" strokeLinejoin="round" /><circle cx="4.2" cy="-8.4" r=".7" fill={INK} /></g>; };
/** A line of washing between two letters. */
const Wash = ({ a, b }: { a: P3; b: P3 }) => { const [x, y] = at(...a), [u, v] = at(...b), w = u - x, h = v - y; return <g stroke={INK} strokeWidth=".9" strokeLinejoin="round"><path d={`M${x} ${y}Q${x + w / 2} ${y + h / 2 + 4} ${u} ${v}`} fill="none" />{['#f0644b', '#ffc83d', '#fff', '#2f8fc4'].map((c, i) => { const t = 0.14 + i * 0.2, px = x + w * t, py = y + h * t + 8 * t * (1 - t); return <path key={c} d={i % 2 ? `M${px} ${py}h5.4l.6 7h-6.4z` : `M${px} ${py}h6l1.6 2.4l-1.8 1v5h-5.6v-5l-1.8 -1z`} fill={c} />; })}</g>; };
const rnd = seeded(7);
/** Stones of the walls, the same at every visit. */
const STONES = ROWS.slice(0, 4).map(r => Array.from({ length: 16 }, () => { const x = -1 + rnd() * 24, z = r.z - 0.5 - rnd() * 2, [a, b] = at(x, r.y + STEP - D, z); return `M${a.toFixed(1)} ${b.toFixed(1)}l7 1`; }).join(''));

const FAR = -6, LONG = 30;
function Street({ r, n, won }: { r: Street; n: number; won: boolean[] }) {
  const last = n === ROWS.length - 1, front = r.y + STEP - D + (last ? 0.9 : 0), low = r.z - UP;
  let x = r.from;
  const wall = P([[FAR, front, r.z], [LONG, front, r.z], [LONG, front, last ? r.z - 12 : low], [FAR, front, last ? r.z - 12 : low]]);
  return (
    <g>
      <path d={P([[FAR, r.y - D, r.z], [LONG, r.y - D, r.z], [LONG, front, r.z], [FAR, front, r.z]])} fill={last ? '#eef0f6' : '#fff3d9'} stroke={INK} strokeWidth="1" />
      {[...r.word].map((ch, i) => { const g = <House key={i} ch={ch} x={x} y={r.y} z={r.z} c={won[r.won[i]] ? COLOURS[r.won[i]] : '#ffffff'} door={DOORS.filter(d => d !== COLOURS[r.won[i]])[(i + n) % 3]} />; x += G[ch].w + r.gap; return g; })}
      <path d={wall} fill={last ? INK : r.wall} stroke={INK} strokeWidth="1.1" />{!last && <><path d={STONES[n]} stroke={INK} strokeWidth="0.8" fill="none" strokeLinecap="round" /><Steps x={16.2 + n * 0.88} y={front} z={r.z} /></>}
    </g>
  );
}
export const CoverArt = memo(function CoverArt({ won }: { won: boolean[] }) {
  const last = ROWS[4], ground = last.z;
  return (
    <svg className="bk-cover-art" viewBox="0 0 305.5 431" preserveAspectRatio="none" aria-hidden="true">
      <rect width="305.5" height="431" fill="#bfe4f2" />
      <circle cx="226" cy="74" r="47" fill="#ffc83d" stroke={INK} strokeWidth="1.4" />
      <Cloud x={262} y={38} k={0.72} /><Cloud x={150} y={26} k={0.5} />
      <path d="M0 84H305.5V200H0Z" fill="#62b3da" stroke={INK} strokeWidth="1.2" />
      <path d="M150 98q5 -4 10 0t10 0M262 104q5 -4 10 0t10 0M206 110q5 -4 10 0t10 0" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
      <Boat x={182} y={95} c="#f0644b" /><Boat x={282} y={92} c="#46a86c" />
      {ROWS.map((r, n) => (
        <g key={r.word}>
          <Street r={r} n={n} won={won} />
          {n === 0 && <><Tree x={8.6} y={0.2} z={r.z} /><Tree x={9.8} y={0.5} z={r.z} r={7} c="#7fbf6a" /><Tree x={15.4} y={0.2} z={r.z} r={10} /></>}
          {n === 1 && <><Wash a={[r.from + 6.5, r.y, r.z + 3.3]} b={[r.from + 9.3, r.y, r.z + 3.1]} /><Bird x={r.from + 13.4} y={r.y - 0.4} z={r.z + 3.7} flip /></>}
          {n === 3 && <><Wash a={[r.from + 6.9, r.y, r.z + 3.3]} b={[r.from + 9.7, r.y, r.z + 3.1]} /></>}
          {n === 0 && <Who x={13.2} y={0.7} z={r.z} skin="#c98d62" hair="M-3.4 -19a3.6 4 0 1 1 6.8 0Z" top="#f0644b" legs="#2c5fae" arm="M-3 -13L-6 -17M3 -13L5 -7" />}
          {n === 2 && <><Tree x={15.4} y={r.y - 0.2} z={r.z} r={13} /><Tree x={17.4} y={r.y + 0.5} z={r.z} r={9} c="#7fbf6a" /></>}
        </g>
      ))}
      <Who x={last.from + 9.05} y={last.y + 0.75} z={ground} k={1.22} skin="#8d5a3b" hair="M-4.8 -17.4a5 5.2 0 1 1 9.6 0l-1.4 -2.2h-6.6Z" top="#ffc83d" legs="#2c5fae" arm="M-3 -13L-6 -8M3 -13L6.4 -17" kids={<path d="M-13 -8H-5.4V1H-13ZM-10.6 -8V-10H-7.6V-8" fill="#f0644b" />} />
      <Bird x={last.from + 9.2} y={last.y - 0.5} z={ground + 3.72} k={1.15} />
      {/* The painter, at the end of the title */}
      {(() => { const x = last.from + 16.1, [a, b] = at(x, last.y + 0.6, ground), [c, d] = at(x - 0.25, last.y, ground + 4.6); return <g stroke={INK} strokeLinejoin="round" strokeLinecap="round"><path d={`M${a} ${b}L${c} ${d}M${a + 10} ${b + 1.4}L${c + 9} ${d + 1.2}`} strokeWidth="3.2" fill="none" /><path d={`M${a} ${b}L${c} ${d}M${a + 10} ${b + 1.4}L${c + 9} ${d + 1.2}${Array.from({ length: 9 }, (_, i) => { const t = (i + 0.8) / 10; return `M${a + (c - a) * t} ${b + (d - b) * t}l${10 - t} 1.3`; }).join('')}`} strokeWidth="1.5" fill="none" stroke="#dfa566" /></g>; })()}
      <Who x={last.from + 16.35} y={last.y + 0.45} z={ground + 1.7} k={1.2} skin="#f4c9a8" hair="M-4 -20L4 -20L2 -24.4L0 -26L-2 -24.4Z" top="#ffffff" legs="#3b7cc4" arm="M-3 -13L-8 -18M3 -13L5 -8" kids={<><path d="M-3 -11H3V-6H-3Z" fill="#3b7cc4" /><path d="M-8 -18L-10.5 -23" strokeWidth="2" /><path d="M-9.4 -21.6L-12 -20.6L-13.4 -24.6L-10.8 -25.6Z" fill="#f0644b" /><path d="M-2.6 -17.2Q0 -19 2.6 -17.2" stroke="#8a93a8" strokeWidth="1.6" /></>} />
      <g transform={V.matrix('f', [last.from + 0.1, last.y + STEP - D + 0.9, ground - 0.42])}><path d="M0 0H960V104H0Z" fill="#1d4f9c" stroke="#fff" strokeWidth="7" /><text x="480" y="76" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="69" fontWeight="800" fill="#fff">Les 1 000 premiers mots</text></g>
    </svg>
  );
});

export const SpineArt = memo(function SpineArt() {
  return (
    <svg className="bk-cover-art" viewBox="0 0 46 431" preserveAspectRatio="none" aria-hidden="true">
      <rect width="46" height="431" fill="#bfe4f2" /><path d="M0 74H46V200H0Z" fill="#62b3da" stroke={INK} strokeWidth="1.2" /><path d="M0 150L46 138V431H0Z" fill="#a9d98a" stroke={INK} strokeWidth="1.1" />
      {/* One tall house, with the title on its wall */}
      <path d="M9 58L34 58V404H9Z" fill="#fff" stroke={INK} strokeWidth="1.5" /><path d="M34 58L40 53V399L34 404Z" fill="#c5d6e8" stroke={INK} strokeWidth="1.1" /><path d="M6 58L21.5 40L37 58Z" fill="#f0644b" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" /><path d="M21.5 40L28 36L43 53L37 58Z" fill="#bd5143" stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M13 66H19V76H13ZM24 66H30V76H24Z" fill="#8fd0ea" stroke={INK} /><path d="M17 384H26V404H17Z" fill="#ffc83d" stroke={INK} strokeWidth="1.1" />
      <text transform="translate(13.4 88) rotate(90)" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="23.4" fontWeight="800" letterSpacing="-.5" fill={INK} >{'La ville aux mille mots'}</text>
      <path d="M0 404H46V431H0Z" fill={INK} />
      <path d="M14 40.4q-1 -7 6 -7.4q1 -4 4 -3.4q2 .4 2 2.4l2 1l-2 .8q0 5.6 -6 6.6Z" fill="#fff" stroke={INK} strokeLinejoin="round" /><circle cx="24.2" cy="32" r=".7" fill={INK} />
    </svg>
  );
});
