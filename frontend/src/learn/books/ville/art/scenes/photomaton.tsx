// Chapter 5: the photo booth: twelve faces, twelve feelings. 500 x 700.
import type { ReactNode } from 'react';
import { C } from '../axo';
import { f } from '../clothes';
import { heart, man } from '../facade';
import { Around, Clip, It } from '../it';
import { WHO, type Mood, type Pose } from '../people';
import { G, line } from '../solid';
import { Pigeon } from '../town';

interface Shot { id: string; mood: Mood; pose?: Pose; dy?: number; over?: ReactNode; under?: ReactNode }
const tear = (x: number, y: number) => f(`M${x} ${y}q6 9 0 13q-6 -4 0 -13z`, '#5fb7e0');
const W = 136, H = 104, X = [18, 182, 346], Y0 = 104, STEP = 114;
/** Everything is placed from the middle of the face. */
const STRIPS: { who: 'zelie' | 'leo' | 'lucien'; room: string; shots: Shot[] }[] = [
  { who: 'zelie', room: '#8fd0e6', shots: [
    { id: 'heureux', mood: 'laugh', pose: { a: [[-18, -84], [-22, -100]], b: [[18, -84], [22, -100]], ha: 'fist', hb: 'fist' }, over: line('M-52 -34l-6 -7M52 -34l6 -7M-58 -16h-9M58 -16h9', 2) },
    { id: 'triste', mood: 'sad', pose: { tilt: 14 }, over: G(tear(4, 12), tear(16, 24)) },
    { id: 'colere', mood: 'cross', pose: { a: [[-16, -72], [-10, -86]], b: [[16, -72], [12, -86]], ha: 'fist', hb: 'fist', tilt: 4 }, over: line('M-44 -40q-8 -6 -2 -12t-2 -12M44 -40q8 -6 2 -12t2 -12M-30 -46q-6 -4 0 -9', 2) },
    { id: 'surpris', mood: 'oh', pose: { a: [[-16, -78], [-20, -92]], b: [[16, -78], [20, -92]], ha: 'flat', hb: 'flat' }, over: line('M-46 -30l-10 -6M-44 -44l-7 -9M46 -30l10 -6M44 -44l7 -9', 2) },
  ] },
  { who: 'lucien', room: '#ffd873', shots: [
    { id: 'amoureux', mood: 'smile', pose: { a: [[-13, -70], [-2, -72]], b: [[13, -70], [6, -71]], ha: 'flat', hb: 'flat', tilt: -10 }, over: G(heart(-44, -14, 1.7), heart(46, -26, 2.2), heart(38, 14, 1.2)) },
    { id: 'fatigue', mood: 'sleep', pose: { a: [[-16, -74], [-7, -86]], ha: 'fist', tilt: 16 }, over: <text x="28" y="-24" fontSize="20" className="mv-paint" fill={C.ink}>z z</text> },
    { id: 'fier', mood: 'smile', pose: { n: [0, -85], a: [[-17, -70], [-8, -56]], b: [[17, -70], [8, -56]], ha: 'fist', hb: 'fist', head: [0, -9.8], tilt: -14 }, over: G(f('M-4 44L-10 62L-2 58L4 64L6 46Z', C.coral), <circle cx="0" cy="42" r="8" className="f" fill="#ffffff" />, line('M-4 42H4M0 38V46', 1.4)) },
    { id: 'inquiet', mood: 'sad', pose: { a: [[-13, -72], [-1, -82]], b: [[13, -72], [4, -81]], ha: 'fist', hb: 'fist' }, over: G(tear(-24, -22), tear(30, -14)) },
  ] },
  { who: 'leo', room: '#f5a08c', shots: [
    { id: 'drole', mood: 'laugh', pose: { a: [[-16, -76], [-9, -92]], b: [[16, -76], [11, -92]], ha: 'flat', hb: 'flat', tilt: 10 }, over: <path d="M2 21q7 3 12 -1q2 14 -5 15q-7 0 -7 -14z" className="f" fill="#e2558a" /> },
    { id: 'peur', mood: 'oh', pose: { a: [[-14, -76], [-6, -90]], b: [[14, -76], [9, -89]], ha: 'flat', hb: 'flat' }, over: line('M-54 -20q-5 6 0 12t0 12M54 -20q5 6 0 12t0 12', 1.8) },
    { id: 'timide', mood: 'calm', dy: 24, pose: { tilt: 8 }, over: G(f('M-46 26Q0 14 46 26L50 90H-50Z', C.sea), line('M-40 40Q0 28 40 40M-42 54Q0 42 42 54'), <path d="M-30 30q5 -9 12 -4M18 26q6 -8 12 2" className="o" style={{ strokeWidth: 7, stroke: WHO.leo.skin }} />) },
    { id: 'calme', mood: 'sleep', pose: { a: [[-13, -70], [-1, -71]], b: [[13, -70], [3, -71]], ha: 'flat', hb: 'flat' } },
  ] },
];
export const Photomaton = () => G(
  <Around from={3}><path d="M0 0H500V700H0Z" className="t n" fill="#d9cdf0" /></Around>,
  STRIPS.map((s, i) => <g key={s.who}>
    <path d={`M${X[i] - 10} 94h${W + 20}v${4 * STEP + 10}h${-W - 20}z`} className="t" fill="#ffffff" />
    {s.shots.map((q, j) => { const x = X[i], y = Y0 + j * STEP, k = WHO[s.who], high = k.kid ? 246 : 300, foot = y + 60 + high * (k.kid ? 0.952 : 0.924) + (q.dy ?? 0), d = `M${x} ${y}h${W}v${H}h${-W}z`; return (
      <It key={q.id} id={q.id} box={`${x} ${y} ${W} ${H}`}><path d={d} className="t" fill={s.room} /><Clip d={d}>{line([0.12, 0.3, 0.5, 0.7, 0.88].map(t => `M${x + W * t} ${y}V${y + H}`).join(''))}{q.under}{man({ look: s.who === 'leo' ? { ...k, cut: 'shirt', top: C.leaf } : k, x: x + W / 2 - 2, y: foot, high, pose: q.pose, mood: q.mood })}<g transform={`translate(${x + W / 2} ${y + 56 + (q.dy ?? 0) * 0.6})`}>{q.over}</g></Clip><path d={d} className="o" /></It>); })}
  </g>),
  <Pigeon x={420} y={92} s={1.3} flip />,
);
