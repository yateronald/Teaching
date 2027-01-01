// The cover of « À table ! »: a tiled table, a big plate that carries the title, twelve dishes around it.
// Each guest whose recipe is cooked puts a hand on the table. The library loads this file for
// everybody: it borrows only the small dishes and the pen, never the pages.
import { memo } from 'react';
import { DISHES } from './dishes';
import { circle, loop, moon, sweep, tube, type Pt } from './pen';
import './cover.css';

const S = '#241a4d';
/** « À », « table », the bar of « ! »: painted with letters.tsx, three times too big, in whole numbers (tmp/table/title.cjs). */
const A = 'm150-226l6 30 8 42 7 42 8 43 8 42 6 29-1 2 0 1-3 2-12 1-22-5-5-4-1-1-5-30-8-42-8-42-7-43-8-42-6-29 0-2 1-1 2-2 13-1 22 5 4 4zm-11 1l-15 32-22 45-21 43-20 41-19 40-14 27-2 3-4 2-6 0-6-3-2-3-1-3 1-2 13-28 20-39 20-41 21-44 21-45 16-31 1-3 5-1 6 0 5 2 3 3 1 3zm-83 139l103-5 6 2 5 3 1 3 0 2-1 3-2 2-5 2-103 4-7-1-4-3-1-3-1-3 2-2 2-3zm66-209l38 33 3 3 0 3-1 2-2 3-6 2-11 0-8-4-37-33-3-4-1-3 1-2 2-3 6-2 11 0z', TABLE = 'm89-189l-4 29-5 39-5 34-3 23-3 18-1 13 0 11 2 6 2 5 2 2-5-1-17-2 2-1 7-5 5-4 5-2 22 1 12 6 2 2 1 2-1 1-1 1-5 4-8 6-11 4-29-2-16-7-7-7-3-7-1-8-1-11 1-14 3-18 3-22 5-34 5-40 4-28 0-1 1-2 8-2 24 3 8 5 1 2zm-64 46l72-4 7 1 4 3 2 3 0 2-1 3-3 2-5 1-72 5-7-1-4-3-2-3 0-3 1-2 3-3zm176 16l-5-3-5-5-2-1 7 2 2 0-3 0-5 2-7 4-6 5-6 6-6 7-5 8-4 9-4 10-2 10-1 9 0 10 0 10 3 8 2 9 4 7 4 5 5 5 3 1-1 0-5-1-2 0 5-1 7-3 6-3 11-2 23 5 5 4 1 2 0 1 0 1-2 2-6 2-10 5-12 3-17 0-20-3-14-5-10-7-7-6-6-8-4-8-3-9-2-9-1-11 0-10 1-10 3-11 3-10 5-9 5-9 6-8 7-7 8-6 9-5 10-3 12-2 17 0 21 5 13 6 8 7 5 4 2 2 1 2-1 1-1 1-5 2-21-1zm57-8l-2 20-4 29-3 23-2 15-2 10 0 8 0 8 2 8 2 4 1 2-7-3-15-1 2-1 7-5 5-4 4-2 20 1 15 6 2 2 0 2 0 1-1 1-5 4-7 6-11 4-26-1-18-7-7-7-4-7-1-8-1-9 1-9 1-10 2-14 3-24 4-28 2-20 1-1 2-2 7-2 24 3 8 5 1 2zm82-96l-4 32-6 44-5 38-3 25-3 19-2 16 0 14 0 12 2 9 3 7 4 4 2 2-4-1 1-1 4 1 21 5 4 4 1 1 0 2-1 1-3 1-13 2-7-1-15-2-18-6-11-7-7-7-4-9-2-11 0-12 0-14 2-16 3-19 3-25 5-39 6-44 4-31 0-1 2-2 7-2 24 3 8 5 2 2zm-22 222l5-1 6-1 6-3 6-4 6-5 5-6 5-8 4-8 4-8 3-10 2-9 1-10 0-9-1-9-1-9-3-7-3-7-4-6-4-4-3-3 0 0 5 2 3 0-1 0-5 2-6 3-5 4-7 7-6 8-4 5-2 2-9 2-23-4-7-5-1-2 0-1 0-1 5-6 6-8 7-8 7-5 8-4 9-4 13-2 17 1 18 5 12 5 8 6 6 7 5 7 4 8 3 8 1 9 1 10 0 10-1 10-2 10-3 9-4 10-5 8-5 8-6 7-7 6-8 6-9 4-10 2-6 1-21-1-13-6-2-2 0-1 0-2 1-1zm166-222l-6 49-9 67-7 52-3 22-1 6 0 5 0 8 2 8 2 4 1 2-7-3-15-1 2-1 7-5 5-4 4-2 20 1 15 6 2 2 0 2 0 1-1 1-5 4-7 6-11 4-26-1-18-7-7-7-4-7-1-8-1-9 0-5 1-7 3-21 7-52 9-68 6-48 0-1 2-2 7-2 24 3 8 5 2 2zm12 148l10-1 14-1 14-2 11-2 10-2 9-3 7-3 5-3 4-3 1-7 0-8-1-7-4-5-4-4-3-2 1 0 6 1 0 0-6 2-8 3-7 5-8 7-7 10-6 10-4 10-3 11-1 11-1 12 1 11 2 11 4 9 5 7 5 6 2 1-3-1-2 0 1-1 5-1 7-3 8-6 8-7 6-6 4-2 18 0 17 6 3 3 0 2 0 0-1 2-6 5-9 8-10 7-9 5-12 3-15 1-18-2-19-5-13-8-8-8-6-9-4-11-3-11-1-12 0-12 2-12 3-11 4-11 7-11 8-10 8-9 10-6 11-5 12-3 16-1 20 3 16 5 10 7 8 7 5 8 2 9 1 9-3 8-5 7-9 4-9 4-12 3-12 3-14 2-15 2-16 2-10 1-24-3-8-5-2-2 0-1 1-1 1-2z', BAR = 'M95-230L92-208L87-178L82-146L76-114L71-82L67-59L67-58L64-56L55-53L31-57L23-62L21-65L21-67L25-89L30-122L35-154L41-185L46-216L50-238L50-239L53-241L62-244L86-240L94-235L95-232Z';

/* ── The tiles ─────────────────────────────────────────────────────────────── */
/** Four tiles make a rose: quarter circles in each corner, a small cross where they meet. */
const tiles = (w: number, h: number, P: number, ox: number, oy: number) => {
  let joint = '', round = '', leaf = '', star = '';
  for (let x = ox; x <= w + P; x += P) joint += `M${x} 0V${h}`;
  for (let y = oy; y <= h + P; y += P) joint += `M0 ${y}H${w}`;
  for (let i = 0, x = ox; x <= w + P; x += P, i++) for (let j = 0, y = oy; y <= h + P; y += P, j++) {
    if ((i + j) % 2) { round += circle(P * 0.62, x, y); star += `M${x} ${y - 6}L${x + 6} ${y}L${x} ${y + 6}L${x - 6} ${y}Z`; }
    else for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) leaf += `M${x + a * 3} ${y + b * 3}q${a * 13} ${b * 1} ${a * 15} ${b * 15}q${-a * 14} ${-b * 2} ${-a * 15} ${-b * 15}Z`;
  }
  return { joint, round, leaf, star };
};
export const Tiles = ({ w, h, x, y, P = 43 }: { w: number; h: number; x: number; y: number; P?: number }) => { const t = tiles(w, h, P, x, y); return <><path d={`M0 0H${w}V${h}H0Z`} fill="#2458b6" /><path d={t.round} stroke="#4a80d8" strokeWidth="2.6" fill="none" /><path d={t.leaf} fill="#5b90e2" /><path d={t.star} fill="#cfe0f8" /><path d={t.joint} stroke="#173f8c" strokeWidth="1.1" /><path d={t.joint} transform="translate(.9 .9)" stroke="#5f92e0" strokeWidth=".5" /></>; };

/* ── The hands ─────────────────────────────────────────────────────────────── */
/** A hand is about 100 high: the wrist at 0,0, the fingers up. */
const BACK: Pt[] = [[-12, 8], [-16, -10], [-21, -26], [-20, -44], [-13, -56], [0, -59], [12, -55], [20, -47], [22, -34], [19, -16], [12, 0], [12, 8]];
const FLAT: Pt[][] = [[[-13, -48], [-18, -68], [-21, -89]], [[-2, -50], [-3, -74], [-4, -98]], [[8, -48], [11, -71], [13, -91]], [[16, -40], [23, -57], [28, -73]], [[-8, -6], [-26, -28], [-40, -50]]];
const PINCH: Pt[][] = [[[-13, -48], [-17, -68], [-13, -83]], [[-2, -50], [0, -72], [6, -90]], [[8, -48], [15, -68], [23, -82]], [[16, -40], [26, -53], [35, -64]], [[-8, -6], [-25, -36], [-19, -73]]];
const whole = (f: Pt[][], thin = 0) => loop(BACK) + f.map((l, i) => tube(l, [13 - thin, 12 - thin, (i === 3 ? 8.5 : 10) - thin], { steps: 3 })).join('') + tube([[0, 0], [0, 40]], [23 - thin, 25 - thin], { steps: 1 });
const PAIR = { flat: [whole(FLAT), whole(FLAT, 1.6), FLAT], pinch: [whole(PINCH), whole(PINCH, 1.6), PINCH] } as const;
const SLEEVE = 'M-17 18Q0 12 17 18L25 150H-25Z';
/** `skin`: plain, shade, nail; `cloth`: plain, shade. */
function Hand({ x, y, turn, s = 0.42, skin, cloth, pose = 'flat', left, plaster }: { x: number; y: number; turn: number; s?: number; skin: string[]; cloth: string[]; pose?: 'flat' | 'pinch'; left?: boolean; plaster?: boolean }) {
  const a = (turn * Math.PI) / 180, m = left ? -1 : 1, off = (d: number) => `translate(${(m * d * (Math.cos(a) + Math.sin(a))).toFixed(1)} ${(d * (Math.cos(a) - Math.sin(a))).toFixed(1)})`, [big, small, f] = PAIR[pose];
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s * m} ${s})`}>
      <g transform={off(9)} fill={S} opacity=".28"><path d={big} /><path d={SLEEVE} /></g>
      <path d={big} fill={skin[1]} /><path d={small} transform={off(-1.3)} fill={skin[0]} />
      <path d={f.map(l => { const [p, q] = [l[2], l[1]], n = Math.hypot(p[0] - q[0], p[1] - q[1]), u = (p[0] - q[0]) / n, v = (p[1] - q[1]) / n; return `M${(p[0] - u * 5).toFixed(1)} ${(p[1] - v * 5).toFixed(1)}l${(u * 4).toFixed(1)} ${(v * 4).toFixed(1)}`; }).join('')} stroke={skin[2]} strokeWidth="5.6" strokeLinecap="round" />
      {plaster && <path d={`M${f[1][1][0] - 7} ${f[1][1][1] - 3}l14 -2.5v9l-14 2.5Z`} fill="#8ec5f0" stroke="#5c9bd0" strokeWidth="1" />}
      <path d={SLEEVE} fill={cloth[1]} /><path d="M-17 18Q0 12 17 18L23 150H-25Z" transform={off(-1.6)} fill={cloth[0]} /><path d="M-18 25Q0 19 18 25M-11 30L-14 140M0 28V140M11 30L14 140" stroke={cloth[1]} strokeWidth="1.8" fill="none" opacity=".75" />
    </g>
  );
}
const ROSY = ['#f4bc98', '#cc7f5c', '#fde6da'], OLIVE = ['#dda571', '#ad6d42', '#f6d9bd'], BROWN = ['#a86e4a', '#774528', '#e0b596'], DARK = ['#754832', '#4a2919', '#cfa288'];
/** Where each dish is (x, y, size), and the hand of the guest who brings it (x, y, turn, skin, sleeve). */
const PLACES: [[number, number, number], [number, number, number, string[], string[], boolean?]][] = [
  [[110, 31, 1.22], [74, 4, 172, ROSY, ['#f3f2ea', '#b9b8ac']]],
  [[299, 304, 1.2], [316, 352, -36, ROSY, ['#7d8794', '#525b67'], true]],
  [[8, 318, 1.24], [-12, 356, 62, DARK, ['#f0781e', '#b34f08']]],
  [[198, 400, 1.24], [232, 429, -18, DARK, ['#fdfcf7', '#c9c8bd'], true]],
  [[264, 39, 1.34], [299, 6, 216, OLIVE, ['#0f6d5b', '#07453a']]],
  [[38, 40, 1.36], [-3, 76, 62, OLIVE, ['#5f9fc4', '#3d7598']]],
  [[44, 392, 1.36], [80, 429, -10, BROWN, ['#d8321f', '#94190c']]],
  [[271, 389, 1.24], [309, 420, -56, ROSY, ['#4f7d2c', '#335a1d'], true]],
  [[6, 124, 1.22], [-10, 172, 58, ROSY, ['#33313a', '#17161f']]],
  [[121, 402, 1.18], [157, 430, 6, OLIVE, ['#b3312b', '#741a16'], true]],
  [[187, 38, 1.2], [226, 5, 182, ROSY, ['#7a3b66', '#4c1f3f'], true]],
  [[301, 126, 1.24], [317, 82, -122, ROSY, ['#8a5a40', '#5b3524']]],
];
const R = 123, CX = 152.7, CY = 214;
/** Around the rim, above: a stroke, a pearl. */
const rim = Array.from({ length: 51 }, (_, i) => { const t = Math.PI * (1.03 + (i / 50) * 0.94), c = Math.cos(t), q = Math.sin(t); return i % 2 ? [`M${(c * 106).toFixed(1)} ${(q * 106).toFixed(1)}h0`, ''] : ['', `M${(c * 101.5).toFixed(1)} ${(q * 101.5).toFixed(1)}L${(c * 111 - q * 4.5).toFixed(1)} ${(q * 111 + c * 4.5).toFixed(1)}`]; });

export const CoverArt = memo(function CoverArt({ won }: { won: boolean[] }) {
  return (
    <svg className="bk-cover-art" viewBox="0 0 305.5 431" preserveAspectRatio="none" aria-hidden="true">
      <defs><path id="rc-rim" d={`M${CX - 106} ${CY}a106 106 0 0 0 212 0`} /></defs>
      <Tiles w={306} h={431} x={24} y={20} />
      {PLACES.map(([[x, y, s]], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{DISHES[i]}</g>)}
      {PLACES.map(([, [x, y, turn, skin, cloth, left]], i) => won[i] && <Hand key={i} {...{ x, y, turn, skin, cloth, left }} />)}
      <g transform={`translate(${CX} ${CY})`}>
        <path d={sweep(R, 7)} fill={S} opacity=".3" /><circle r={R} fill="#d5d8e6" /><circle cx="-1" cy="-1" r={R - 1.7} fill="#fdfcf7" />
        <circle r="118.5" fill="none" stroke="#1f4fb0" strokeWidth="3.2" /><circle r="96" fill="none" stroke="#f7c92f" strokeWidth="2.6" />
        <circle r="93" fill="#e3e5ee" /><path d={moon(93, 7, 'light')} fill="#c3c8da" /><circle cx="1.3" cy="1.3" r="89.5" fill="#fdfcf7" />
        <path d={rim.map(r => r[1]).join('')} stroke="#1f4fb0" strokeWidth="4.6" strokeLinecap="round" /><path d={rim.map(r => r[0]).join('')} stroke="#f7c92f" strokeWidth="5" strokeLinecap="round" />
      </g>
      <text fontFamily="'Bk Display', Georgia, serif" fontSize="14" fontWeight="700" fill="#1f4fb0" textAnchor="middle" dominantBaseline="central"><textPath href="#rc-rim" startOffset="47.5%" textLength="246" lengthAdjust="spacing">Le français en douze recettes</textPath></text>
      <g fill="#d9391f"><path d={A} transform="translate(87 192) scale(.268)" /><path d={TABLE} transform="translate(58 255) scale(.253)" /><path d={BAR} transform="translate(214 250) scale(.275)" /></g>
      <g transform="translate(221 250)"><path d={sweep(6.8, 4)} fill={S} opacity=".28" /><circle r="6.8" fill="#a81f0c" /><circle cx="-.6" cy="-.6" r="6" fill="#e8452a" /><path d="M-3.8 -1.5Q-3.2 -4 -.6 -4.2" stroke="#ffc1ae" strokeWidth="1.5" strokeLinecap="round" fill="none" /></g>
      <Hand x={273} y={240} turn={-99} s={0.5} skin={OLIVE} cloth={['#f7c22f', '#c48c10']} pose="pinch" plaster />
    </svg>
  );
});

export const SpineArt = memo(function SpineArt() {
  return (
    <svg className="bk-cover-art" viewBox="0 0 46 431" preserveAspectRatio="none" aria-hidden="true">
      <Tiles w={46} h={431} x={1.5} y={20} />
      <path d="M0 74H46V222H0Z" fill="#fdfcf7" /><path d="M0 78H46M0 218H46" stroke="#1f4fb0" strokeWidth="1.8" /><path d="M0 82H46M0 214H46" stroke="#f7c92f" strokeWidth="1.4" />
      <g transform="translate(9.5 90) rotate(90)" fill="#d9391f"><path d={A} transform="scale(.12)" /><path d={TABLE} transform="translate(31 0) scale(.12)" /><path d={BAR} transform="translate(107 0) scale(.12)" /><circle cx="109.5" cy="-1.5" r="2.6" /></g>
      {[0, 5, 2, 9].map((n, i) => <g key={n} transform={`translate(23 ${[37, 262, 324, 386][i]}) scale(.8)`}>{DISHES[n]}</g>)}
    </svg>
  );
});
