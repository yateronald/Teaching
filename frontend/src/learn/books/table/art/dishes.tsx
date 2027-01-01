// The twelve dishes, small: on the cover, in the contents, at the end. Each one is about 24 in
// radius around 0,0. This file goes with the cover: it borrows only the hand that draws (pen.ts).
import type { ReactNode } from 'react';
import { blob, circle, flecks, inDisc, line, loop, moon, soft, spots, sweep, type Pt } from './pen';

const S = '#241a4d';
const rot = (l: Pt[], a: number, x = 0, y = 0): Pt[] => l.map(([u, v]) => [x + u * Math.cos(a) - v * Math.sin(a), y + u * Math.sin(a) + v * Math.cos(a)]);
/** A plate or a bowl, empty: `c` plain, shade, hollow; `line`: a painted ring. */
export const Dish = ({ c = ['#fdfcf7', '#dcdde8', '#c0c4d6'], ring, r = 24, well = 0.72, h = 4, children }: { c?: string[]; ring?: string; r?: number; well?: number; h?: number; children?: ReactNode }) => (
  <><path d={sweep(r, h)} fill={S} opacity=".27" /><circle r={r} fill={c[1]} /><circle cx="-.5" cy="-.5" r={r - 0.8} fill={c[0]} />{ring && <circle r={r * 0.9} fill="none" stroke={ring} strokeWidth="1.5" />}<circle r={r * well} fill={c[1]} /><path d={moon(r * well, r * 0.16, 'light')} fill={c[2]} />{children}</>
);
const fan = (r: number, a: number, b: number): Pt[] => [[0, 0], ...Array.from({ length: 6 }, (_, i): Pt => { const t = a + ((b - a) * i) / 5; return [Math.cos(t) * r, Math.sin(t) * r]; })];
const wedge = (x: number, y: number, r: number, turn: number) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`}><path d={`M${fan(r, -0.72, 0.72).map(p => p.map(v => v.toFixed(1)).join(' ')).join('L')}Z`} transform="translate(1.6 1.2)" fill={S} opacity=".3" /><path d={`M${fan(r, -0.72, 0.72).map(p => p.map(v => v.toFixed(1)).join(' ')).join('L')}Z`} fill="#b3661f" /><path d={`M${fan(r * 0.93, -0.72, 0.68).map(p => p.map(v => v.toFixed(1)).join(' ')).join('L')}Z`} fill="#f7d083" /><path d={`M${fan(r * 0.83, -0.71, 0.62).map(p => p.map(v => v.toFixed(1)).join(' ')).join('L')}Z`} fill="#eeb452" /><path d={flecks(4, 16, k => { const t = k(-0.45, 0.4), q = r * k(0.35, 0.72); return [Math.cos(t) * q, Math.sin(t) * q, t + 1.6]; }, [0.2, 1.8])} stroke="#b3661f" strokeWidth="1.1" strokeLinecap="round" /></g>
);
const leaf = (x: number, y: number, r: number, t: number): string => loop(rot([[-r, 0], [-r * 0.2, -r * 0.45], [r, 0], [-r * 0.2, r * 0.45]], t, x, y));

const crepes = <Dish ring="#1f4fb0">{wedge(-9, -2, 21, -18)}{wedge(-8, 3, 21, 38)}<circle cx="-7" cy="-11" r="4.6" fill="#f0b414" /><circle cx="-7.3" cy="-11.3" r="3.7" fill="#fbe98f" /><path d="M-10 -11.3H-4.6M-7.3 -14V-8.6" stroke="#f0b414" strokeWidth=".7" /></Dish>;
const soupe = (
  <><path d="M-29 -6H29V6H-29Z" transform="translate(4 5)" fill={S} opacity=".27" /><path d="M-24 -5.5H-28Q-30.5 -5.5 -30.5 0T-28 5.5H-24ZM24 -5.5H28Q30.5 -5.5 30.5 0T28 5.5H24Z" fill="#6d3a1c" />
    <Dish c={['#8a4a24', '#5a2d14', '#3d1d0c']} h={8} well={0.84}><path d={blob(5, 19.4, { wob: 0.03, n: 12 })} fill="#c57a24" /><path d={blob(9, 17.6, { wob: 0.07, n: 9 })} fill="#f3c25d" /><path d={spots(3, 9, inDisc(13), [1.6, 4.4], 0.7)} fill="#dd9433" /><path d={spots(8, 9, inDisc(15), [0.8, 2.3], 0.7)} fill="#a3561c" /><path d="M-11 -6Q-8 -12 -1 -12.5M4 8Q9 6 10.5 1" stroke="#fdeab0" strokeWidth="1.7" strokeLinecap="round" fill="none" /></Dish></>
);
const alloco = (
  <Dish c={['#1f6f8f', '#134c66', '#0e3a50']} well={0.8}>
    {([[-9, -8, 0.5], [2, -10.5, 1.1], [11, -5, 0.2], [-12, 2, 1.7], [-1, 0, 0.6], [9.5, 5, 1.2], [-6, 10.5, 0.1]] as [number, number, number][]).map(([x, y, t], i) => <g key={i}><path d={loop(rot([[-7, 0], [-4, -4], [4, -4], [7, 0], [4, 4], [-4, 4]], t, x + 1, y + 1.4))} fill="#0b2634" opacity=".45" /><path d={loop(rot([[-7, 0], [-4, -4], [4, -4], [7, 0], [4, 4], [-4, 4]], t, x, y))} fill="#9a4a12" /><path d={loop(rot([[-5.8, 0], [-3.4, -3], [3.4, -3], [5.8, 0], [3.4, 3], [-3.4, 3]], t, x - 0.3, y - 0.4))} fill="#f0a62b" /><path d={line(rot([[-3, 0.3], [0, 0.8], [3, 0.2]], t, x, y))} stroke="#c96f16" strokeWidth="1.3" strokeLinecap="round" fill="none" /><path d={line(rot([[-3.5, -1.6], [-1, -2]], t, x, y))} stroke="#ffe09a" strokeWidth="1" strokeLinecap="round" fill="none" /></g>)}
    <circle cx="6" cy="13" r="4.8" fill="#fdfcf7" /><circle cx="6" cy="13" r="3.7" fill="#c9281a" /><path d="M4.5 12.2h0M7 14h0M6.8 11.6h0" stroke="#ffb07a" strokeWidth="1" strokeLinecap="round" />
  </Dish>
);
const yassa = (
  <Dish c={['#f2f0e6', '#cfd0c4', '#b2b6ab']} ring="#c8385a" well={0.86}>
    <path d={blob(3, 18.5, { wob: 0.05, n: 11 })} fill="#e4dfcd" /><path d={blob(3, 17.5, { wob: 0.05, n: 11 })} fill="#fffdf3" /><path d={flecks(2, 60, inDisc(17), [1, 1.8])} stroke="#ddd6bf" strokeWidth=".8" strokeLinecap="round" />
    <path d={blob(12, 11.5, { x: 1, y: 1, wob: 0.12, n: 9 })} fill="#d9951f" />
    <path d={loop([[-9, -5], [-2, -9], [5, -6], [6, 0], [0, 3], [-7, 1], [-13, -1.5], [-14, -4]])} fill="#8d4512" /><path d={loop([[-9, -5.6], [-2, -9.2], [4, -6.6], [4.6, -1], [-1, 1.4], [-7, -0.4]])} fill="#c8742a" /><path d="M-6 -5.6Q-2 -8 1.5 -6.2" stroke="#f0b063" strokeWidth="1.5" strokeLinecap="round" fill="none" /><circle cx="-14" cy="-2.7" r="1.9" fill="#fff6e2" />
    <path d={[[4, 4, 0.4], [-4, 6, 2.6], [9, -2, 1.2], [0, 9, 0.1]].map(([x, y, t]) => line(rot([[-5, 0], [0, -2.6], [5, 0]], t, x, y))).join('')} stroke="#fbe3a0" strokeWidth="1.7" strokeLinecap="round" fill="none" /><path d={[[9.5, 6], [-9, 8], [11, -8]].map(([x, y]) => circle(2.2, x, y)).join('')} fill="#5d7a24" />
  </Dish>
);
const couscous = (
  <Dish c={['#c8622d', '#94421a', '#712f10']} well={0.86} h={6}>
    <path d={blob(6, 18.5, { wob: 0.03, n: 12 })} fill="#d59a3a" /><path d={blob(6, 17.3, { wob: 0.03, n: 12 })} fill="#f3cd74" /><path d={flecks(7, 90, inDisc(16.5), [0, 0.1])} stroke="#d59a3a" strokeWidth="1" strokeLinecap="round" />
    {Array.from({ length: 7 }, (_, i) => { const t = (i / 7) * 2 * Math.PI, c = [['#b84c10', '#ee7a21'], ['#47691a', '#83a83a'], ['#b9a9b4', '#f6eef0']][i % 3]; return <g key={i}><path d={loop(rot([[4, 0], [8, -2.7], [15.5, -1.7], [16.5, 0], [15.5, 1.9], [8, 2.9]], t, 0.5, 0.6))} fill={c[0]} /><path d={loop(rot([[4.5, 0], [8, -2.2], [15, -1.3], [15, 1], [8, 1.9]], t))} fill={c[1]} /></g>; })}
    <path d={blob(2, 5.6, { wob: 0.12, n: 7, x: 0.6, y: 0.6 })} fill="#713415" /><path d={blob(2, 4.6, { wob: 0.12, n: 7 })} fill="#a75a2a" /><path d={flecks(5, 11, inDisc(15, 0, 0, 6), [0, 0.1])} stroke="#e8b95a" strokeWidth="3" strokeLinecap="round" />
  </Dish>
);
const bits: [number, number, number, number][] = [[-9, -9, 0, 0.3], [1, -12, 1, 1], [10, -8, 2, 0.2], [-13, 1, 3, 0.8], [-3, -3, 2, 0.6], [6, 0, 0, 1.3], [13, 3, 1, 0.1], [-8, 9, 1, 0.9], [1, 8, 3, 0.4], [9, 11, 0, 0.7], [-1, 15, 2, 1.1], [-14, -5, 2, 0.5]];
const ratatouille = (
  <Dish ring="#3d7598" well={0.84} h={6}><path d={blob(4, 18.5, { wob: 0.04, n: 11 })} fill="#a92a12" /><path d={blob(4, 17.2, { wob: 0.05, n: 11 })} fill="#cf4420" />
    {bits.map(([x, y, i, t], n) => { const c = [['#4a2350', '#f0dfae', '#7a3b83'], ['#2f5a1d', '#cfe08c', '#578a2c'], ['#b81f12', '#ee5a35', '#ffa07a'], ['#c98a08', '#fcd043', '#fff0a8']][i]; return <g key={n}><path d={soft(rot([[-4.6, -3.6], [4.4, -3.8], [4.8, 3.8], [-4.2, 4]], t, x + 0.5, y + 0.7))} fill={c[0]} /><path d={soft(rot([[-3.8, -3], [3.6, -3.2], [3.8, 2.8], [-3.6, 3]], t, x - 0.2, y - 0.2))} fill={c[1]} /><path d={line(rot([[-2, -1.5], [1.2, -1.7]], t, x, y))} stroke={c[2]} strokeWidth="1.1" strokeLinecap="round" fill="none" /></g>; })}
    <path d={leaf(3, -3, 4.6, 0.6) + leaf(-1.5, 0, 4.2, 2.4) + leaf(4.5, 2, 3.8, -0.9)} fill="#2f6a1d" /><path d="M0 -4.5L6 -1" stroke="#8fc25a" strokeWidth=".7" />
  </Dish>
);
const colombo = (
  <Dish c={['#fdf6e6', '#dccfb4', '#c2b18e']} ring="#d8321f" well={0.86}>
    <path d={blob(8, 18.5, { wob: 0.05, n: 11 })} fill="#a97a08" /><path d={blob(8, 17.4, { wob: 0.05, n: 11 })} fill="#dfae1c" /><path d={loop([[-18, -2], [-13, -12], [-3, -17], [0, -9], [-6, 0], [-11, 8], [-16, 6]])} fill="#e4dfcd" /><path d={loop([[-17, -2], [-12, -11.5], [-3, -16], [-1, -9], [-7, -0.5], [-11, 6.5], [-15.5, 5]])} fill="#fffdf3" /><path d={flecks(2, 26, k => { const [x, y] = inDisc(6)(k); return [x - 9.5, y * 1.3 - 5]; }, [1, 1.8])} stroke="#d8d0b8" strokeWidth=".8" strokeLinecap="round" />
    {([[5, -8, 0.3], [11, 0, 1], [3, 3, 0.7], [9, 9, 0.2], [-1, 12, 1.2]] as [number, number, number][]).map(([x, y, t], i) => <g key={i}><path d={soft(rot([[-4.5, -4], [4.5, -3.6], [4.8, 4], [-4, 4.4]], t, x + 0.5, y + 0.8))} fill={i % 2 ? '#4f7a20' : '#7b3f10'} /><path d={soft(rot([[-3.8, -3.4], [3.6, -3.1], [3.7, 3], [-3.5, 3.3]], t, x - 0.2, y - 0.3))} fill={i % 2 ? '#b8cf6b' : '#b86d28'} /></g>)}
    <path d="M-3 -5Q5 -14 14 -12" stroke="#c9281a" strokeWidth="3.2" strokeLinecap="round" fill="none" /><path d="M1 -9.3Q6 -13 11 -12.7" stroke="#ff8a68" strokeWidth=".9" strokeLinecap="round" fill="none" /><path d="M13.5 -12L17 -13.5" stroke="#3c6a1c" strokeWidth="1.8" strokeLinecap="round" />
  </Dish>
);
const scales = (() => { const l: [number, number][] = []; for (let j = -3; j <= 3; j++) for (let i = -4; i <= 4; i++) { const x = i * 7 + (j % 2 ? 3.5 : 0), y = j * 5; if ((x / 25) ** 2 + (y / 17) ** 2 < 0.93) l.push([x, y]); } return l; })();
const gratin = (
  <><path d="M-29 0A29 21 0 0 1 29 0A29 21 0 0 1 -29 0Z" transform="translate(5 5)" fill={S} opacity=".27" /><path d="M-31 -5H-26V5H-31ZM26 -5H31V5H26Z" fill="#8f3417" /><ellipse rx="28.5" ry="20.5" fill="#8f3417" /><ellipse cx="-.6" cy="-.6" rx="27.7" ry="19.7" fill="#c8562b" /><ellipse rx="25.5" ry="17.7" fill="#6e240e" /><ellipse cx=".4" cy=".4" rx="24.8" ry="17" fill="#e6a53a" />
    {scales.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="4.9" fill="#b96a1f" /><circle cx={x - 0.2} cy={y - 0.5} r="4.3" fill={['#f8d988', '#f3c766', '#fbe6a8'][(i * 7) % 3]} /></g>)}<path d={flecks(5, 34, k => { const [x, y] = inDisc(16)(k); return [x * 1.45, y, k(-0.4, 0.4)]; }, [0.1, 2.6])} stroke="#a9581a" strokeWidth="1.3" strokeLinecap="round" opacity=".85" /></>
);
const gaufres = (() => {
  const o = loop([[-20, -10], [-8, -18], [7, -17], [19, -11], [21, 2], [17, 13], [3, 18], [-13, 16], [-21, 5]]), holes: string[] = [];
  for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { if (Math.abs(i) + Math.abs(j) > 3) continue; const x = i * 7.3 + (j % 2) * 0.3, y = j * 6.5; holes.push(soft([[x - 2.9, y - 2.7], [x + 2.9, y - 2.7], [x + 2.9, y + 2.7], [x - 2.9, y + 2.7]])); }
  return <><path d="M-26 -16L22 -24L27 17L-20 25Z" transform="translate(2 2)" fill={S} opacity=".25" /><path d="M-26 -16L22 -24L27 17L-20 25Z" fill="#f7f3e8" /><path d="M-22 -9L14 -15M-21 -4L20 -11M22 9L-14 16M21 14L-6 19" stroke="#c9c4b6" strokeWidth="1.1" /><path d={o} transform="translate(2.6 3)" fill={S} opacity=".3" /><path d={o} fill="#9c4f16" /><path d={o} transform="translate(-.6 -.7) scale(.95)" fill="#e0993c" /><path d={holes.join('')} fill="#a85a1b" /><path d={holes.join('')} transform="translate(.7 .8) scale(.97)" fill="#c97b2a" /><path d="M-15 -11Q-8 -15 2 -14.5M-17 -4V2" stroke="#fbd48a" strokeWidth="1.6" strokeLinecap="round" fill="none" /><path d={flecks(6, 22, inDisc(16), [0, 0.2])} stroke="#fffdf5" strokeWidth="1.9" strokeLinecap="round" /></>;
})();
const tourtiere = (() => {
  const n = 26, edge = loop(Array.from({ length: n * 2 }, (_, i): Pt => { const t = (i / (n * 2)) * 2 * Math.PI, r = i % 2 ? 21.7 : 23.4; return [Math.cos(t) * r, Math.sin(t) * r]; }));
  const cut = Array.from({ length: 5 }, (_, i) => leaf(Math.cos(i * 1.257 - 1.57) * 7.5, Math.sin(i * 1.257 - 1.57) * 7.5, 5, i * 1.257 - 1.57)).join('');
  return <><path d={sweep(25.5, 5)} fill={S} opacity=".27" /><circle r="25.5" fill="#7f8ca0" /><circle cx="-.5" cy="-.5" r="24.8" fill="#c3cddb" /><path d={edge} fill="#a65a1c" /><path d={edge} transform="translate(-.4 -.5) scale(.96)" fill="#e9ad53" /><circle r="17.6" fill="#c47a2c" /><circle cx=".4" cy=".5" r="16.9" fill="#f1bf68" /><path d={spots(11, 13, inDisc(15), [1, 3.4], 0.6)} fill="#dc9438" opacity=".8" /><path d={cut} fill="#6d3110" /><path d={cut} transform="translate(.7 .8) scale(.93)" fill="#8f4a1c" /><path d={flecks(3, 40, k => { const t = k(0, 6.3), r = k(19, 22); return [Math.cos(t) * r, Math.sin(t) * r, t]; }, [0.5, 1.6])} stroke="#b86c24" strokeWidth=".9" strokeLinecap="round" /><path d="M-11 -9Q-6 -13.5 1 -14" stroke="#fde3a6" strokeWidth="1.7" strokeLinecap="round" fill="none" /></>;
})();
const fondue = (
  <><path d="M20 -4H36Q39 -4 39 0T36 4H20Z" transform="rotate(38) translate(6 1)" fill={S} opacity=".27" /><path d="M20 -4H36Q39 -4 39 0T36 4H20Z" transform="rotate(38)" fill="#8f1d12" />
    <Dish c={['#d63322', '#8f1d12', '#6b120a']} well={0.86} h={9} r={23}><path d={blob(3, 18.3, { wob: 0.02, n: 12 })} fill="#e3b64c" /><path d={blob(3, 17.4, { wob: 0.02, n: 12, x: 0.4, y: 0.4 })} fill="#fbe39a" /><path d="M-12 3Q-8 11 1 11.5T12 5M-7 -9Q1 -13 8 -8" stroke="#fff5cf" strokeWidth="1.7" strokeLinecap="round" fill="none" /><path d="M-9 1Q-3 7 5 4T8 -5" stroke="#efc965" strokeWidth="1.5" strokeLinecap="round" fill="none" /><path d={flecks(9, 10, inDisc(14), [0, 0.1])} stroke="#6f6a52" strokeWidth=".9" strokeLinecap="round" /></Dish>
    {([[3, 1, -52, '#1f4fb0'], [-5, 3, -150, '#f7c92f']] as [number, number, number, string][]).map(([x, y, t, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${t})`}><path d="M3 0H26" stroke={S} strokeWidth="1.5" opacity=".28" transform="translate(1 3)" /><path d="M2 0H24" stroke="#8d99ab" strokeWidth="1.5" /><path d="M22 0H33" stroke={c} strokeWidth="2.8" strokeLinecap="round" /><path d={soft([[-6, -4.5], [4.5, -4.5], [4.5, 4.5], [-6, 4.5]])} fill="#a9672a" /><path d={soft([[-5.3, -3.9], [3.3, -3.9], [3.3, 3.4], [-5.3, 3.4]])} fill="#fdeec2" /></g>)}</>
);
const tatin = (
  <Dish c={['#fdfcf7', '#dcdde8', '#c0c4d6']} ring="#7a2f63"><circle cx="1.3" cy="1.3" r="20" fill={S} opacity=".25" /><path d={blob(2, 19.8, { wob: 0.02, n: 14 })} fill="#a65a1c" /><path d={blob(2, 18.7, { wob: 0.03, n: 14 })} fill="#7c300c" />
    {[...Array.from({ length: 9 }, (_, i) => [12.2, (i / 9) * 2 * Math.PI, 1]), ...Array.from({ length: 4 }, (_, i) => [4.6, (i / 4) * 2 * Math.PI + 0.4, 0.78])].map(([r, t, z], i) => { const p: Pt[] = [[-5.3 * z, 1.5 * z], [-3.6 * z, -3.7 * z], [0, -5 * z], [3.6 * z, -3.7 * z], [5.3 * z, 1.5 * z], [0, 3.6 * z]], x = Math.cos(t) * r, y = Math.sin(t) * r; return <g key={i}><path d={loop(rot(p, t + 1.57, x, y))} fill="#a64a10" /><path d={loop(rot(p.map(([u, v]): Pt => [u * 0.8, v * 0.78]), t + 1.57, x - 0.4, y - 0.4))} fill={i % 2 ? '#e58c26' : '#ee9f36'} /><path d={line(rot([[-2 * z, -2 * z], [1.6 * z, -2.3 * z]], t + 1.57, x, y))} stroke="#ffe2a0" strokeWidth="1.3" strokeLinecap="round" fill="none" /></g>; })}
  </Dish>
);
/** The dishes, in the order of the chapters. */
export const DISHES: ReactNode[] = [crepes, soupe, alloco, yassa, couscous, ratatouille, colombo, gratin, gaufres, tourtiere, fondue, tatin];
