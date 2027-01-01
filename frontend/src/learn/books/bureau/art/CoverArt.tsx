// The cover: the building of the Lampes Verrier, cut in two like a doll's house. It has twelve rooms: a
// chapter that is finished lights its own, and the lift goes up. The dots of the title are two lamps.
// The library loads this file for everybody: it borrows nothing from the pages.
import { memo, type ReactNode } from 'react';
import './cover.css';
import { C, mix, n1 } from './ink';
import { space, type P3 } from './space';

/* ── The letters of the title: a line for each, 100 high from the baseline to the top of an « e » ── */
const LETTERS: Record<string, [d: string, width: number]> = {
  P: ['M14 0V-142M14 -128H46A31 31 0 0 1 46 -66H14', 91], r: ['M14 0V-100M14 -50C14 -76 28 -88 54 -86', 55], i: ['M14 0V-100', 28],
  e: ['M20 -47H86M86 -47A36 36.500 0 1 0 77 -25', 100], m: ['M14 0V-100M14 -52A27.500 34 0 0 1 69 -52V0M69 -52A27.500 34 0 0 1 124 -52V0', 138],
  j: ['M14 -100V8Q14 28 -8 26', 28], o: ['M50 -86.500A36.500 36.500 0 1 0 50.100 -86.500Z', 100], u: ['M14 -100V-46A29.500 33 0 0 0 73 -46V-100M73 0V-100', 87],
};
export function Word({ text, x, y, s, f }: { text: string; x: number; y: number; s: number; f: string }) {
  let at = 0;
  return <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={f} strokeWidth="28">{[...text].map((c, i) => { const [d, w] = LETTERS[c], here = at; at += w + 9; return <path key={i} d={d} transform={here ? `translate(${here} 0)` : undefined} />; })}</g>;
}
/** A lamp for a dot: its rim at `y`. */
export const Dot = ({ x, y, r, top = 0, f = C.ink }: { x: number; y: number; r: number; top?: number; f?: string }) => <><path d={`M${x} ${top}V${n1(y - r)}`} stroke={f} strokeWidth={n1(r * 0.13)} /><path d={`M${x - r} ${y}C${x - r} ${n1(y - r * 0.8)} ${n1(x - r * 0.5)} ${n1(y - r)} ${x} ${n1(y - r)}S${x + r} ${n1(y - r * 0.8)} ${x + r} ${y}Z`} fill={f} /><path d={`M${n1(x - r * 0.18)} ${n1(y - r * 0.9)}V${n1(y - r * 1.24)}H${n1(x + r * 0.18)}V${n1(y - r * 0.9)}Z`} fill={f} /><ellipse cx={x} cy={y} rx={r} ry={n1(r * 0.26)} fill={C.lampL} /><ellipse cx={x} cy={y} rx={n1(r * 0.5)} ry={n1(r * 0.12)} fill="#fff" /></>;

/* ── The building ─────────────────────────────────────────────────────────── */

const H = 25.500, FLOOR = 396, X0 = 97, A = 188, B = 209, X1 = 306, S = space(198, 330, 150);
/** Somebody: standing, or sitting (`sit`). 0 0 is the floor. */
const Man = ({ x, y, f, sit, h = C.ink }: { x: number; y: number; f: string; sit?: 1 | -1; h?: string }) => <g transform={`translate(${x} ${y})${sit ? ` scale(${sit} 1)` : ''}`}><circle cy={sit ? -11.500 : -14.600} r="1.900" fill={h} /><path d={sit ? 'M-2.200 -4C-2.600 -8 -1.800 -9.600 0 -9.600S2.300 -8.600 2.400 -6.500L5.600 -6L5.500 -5L2 -5V-4H5.500V0H4V-2.600H-2Z' : 'M-2.400 -7C-2.700 -11 -2 -12.700 0 -12.700S2.700 -11 2.400 -7L1.900 0H.400L0 -5.500L-.400 0H-1.900Z'} fill={f} /></g>;
const box = (x: number, y: number, z: number, w: number, h: number, d: number, f: string) => { const b = S.box(x, y, z, w, h, d); return <><path d={b.side + b.under} fill={mix(f, C.ink, 0.35)} /><path d={b.top} fill={mix(f, '#ffffff', 0.4)} /><path d={b.front} fill={f} /></>; };
/** What there is in each room: `x` its left side, `y` its floor. */
const IN: ((x: number, y: number) => ReactNode)[] = [
  (x, y) => <><Man x={x + 62} y={y - 1} f={C.deep} h="#c9cdc6" />{box(x + 48, y, 4, 34, 8, 8, C.wood)}<path d={`M${x + 52} ${y - 9}v-3q-3 0 -3 -3q3 0 3 3`} fill="none" stroke={C.dusk} /></>,
  (x, y) => <>{box(x + 52, y, 18, 36, 17, 6, C.cream)}<path d={`M${x + 50} ${y - 10}h28M${x + 50} ${y - 6}h28M${x + 57} ${y - 14}v12M${x + 64} ${y - 14}v12M${x + 71} ${y - 14}v12`} stroke={C.deep} strokeWidth=".8" /><Man x={x + 38} y={y} f={C.white} /></>,
  (x, y) => <><Man x={x + 32} y={y} f={C.cel} sit={1} h="#e9e6dc" />{box(x + 38, y - 5, 3, 18, 1.2, 8, C.wood)}<path d={`M${x + 41} ${y - 5}v5M${x + 53} ${y - 5}v5`} stroke={C.ink} strokeWidth=".8" /><Man x={x + 62} y={y} f={C.coral} sit={-1} /></>,
  (x, y) => <><path d={`M${x + 8} ${y - 15}h22M${x + 12} ${y - 15}v8M${x + 20} ${y - 15}v7`} stroke={C.woodD} strokeWidth="1.500" /><path d={`M${x + 17} ${y - 14}h5v8h-5z`} fill={C.coral} /><Man x={x + 46} y={y} f={C.dusk} /><Man x={x + 56} y={y} f={C.white} /><Man x={x + 70} y={y} f={C.wood} h="#a9502c" /></>,
  (x, y) => <>{[10, 36, 62].map((a, i) => <g key={a}><Man x={x + a + 2} y={y} f={[C.wood, C.white, C.dusk][i]} sit={1} />{box(x + a + 7, y - 6, 2, 13, 1.2, 6, C.white)}<path d={`M${x + a + 10} ${y - 13}h6v5h-6z`} fill={C.ink} /><path d={`M${x + a + 9} ${y - 5}v5M${x + a + 18} ${y - 5}v5`} stroke={C.ink} strokeWidth=".7" /></g>)}</>,
  (x, y) => <>{box(x + 56, y, 16, 26, 16, 5, C.deep)}<Man x={x + 22} y={y} f={C.coral} /><path d={`M${x + 24} ${y - 15}q14 -6 22 1`} fill="none" stroke={C.ink} strokeWidth=".6" /><Man x={x + 48} y={y} f={C.cream} h="#8a5a34" /></>,
  (x, y) => <>{[18, 30, 42, 54, 66].map((a, i) => <Man key={a} x={x + a} y={y - 1} f={[C.cel, C.coral, C.dusk, C.white, C.wood][i]} h={i ? C.ink : '#e9e6dc'} />)}{box(x + 12, y - 5, 3, 62, 1.500, 10, C.wood)}<path d={`M${x + 18} ${y - 4}v4M${x + 68} ${y - 4}v4`} stroke={C.ink} /></>,
  (x, y) => <><path d={`M${x + 14} ${y - 21}v5M${x + 28} ${y - 21}v8M${x + 42} ${y - 21}v4`} stroke={C.ink} strokeWidth=".6" /><path d={`M${x + 10} ${y - 13}l2.500 -3h3l2.500 3zM${x + 23} ${y - 10}a5 4 0 0 1 10 0zM${x + 38.500} ${y - 14}h7v-3h-7z`} fill={C.coral} /><Man x={x + 60} y={y} f={C.coral} /><Man x={x + 76} y={y} f={C.ink2} h="#a7a89f" /></>,
  (x, y) => <>{box(x + 12, y, 8, 11, 15, 7, C.ink2)}<path d={`M${x + 13} ${y - 11}h8v4h-8z`} fill={C.lampL} /><Man x={x + 34} y={y} f={C.wood} h="#a9502c" /><Man x={x + 43} y={y} f={C.coral} /><Man x={x + 64} y={y} f={C.deep} sit={-1} /></>,
  (x, y) => <>{box(x + 46, y, 14, 14, 13, 8, C.wood)}{box(x + 60, y, 14, 12, 8, 8, C.woodL)}{box(x + 74, y, 14, 12, 15, 8, C.wood)}<Man x={x + 34} y={y} f={C.dusk} />{box(x + 8, y - 5, 4, 20, 1.500, 8, C.woodD)}</>,
  (x, y) => <>{box(x + 44, y - 5, 3, 22, 1.500, 9, C.wood)}<path d={`M${x + 47} ${y - 4}v4M${x + 63} ${y - 4}v4`} stroke={C.ink} /><Man x={x + 72} y={y} f={C.cel} sit={-1} h="#e9e6dc" /><Man x={x + 38} y={y} f={C.coral} sit={1} />{box(x + 10, y, 16, 16, 12, 5, C.deep)}</>,
];
const poly = (f: string, ...p: P3[]) => <path d={S.poly(...p)} fill={f} />;
function Room({ i, on }: { i: number; on?: boolean }) {
  const left = i % 2 === 0, x0 = left ? X0 + 3 : B, x1 = left ? A : X1 + 8, y1 = FLOOR - Math.floor(i / 2) * H, y0 = y1 - H + 3, z = 34, roof = i === 10;
  const wall = on ? '#ffd968' : '#e3f0e8', dark = mix(wall, on ? C.wood : C.deep, 0.32), lx = left ? 142 : 256;
  return (
    <g>
      {roof ? <path d={`M${x0} ${y1}V${y0 - 12}L${x0 + 30} ${y0 + 1}V${y0 - 12}L${x0 + 60} ${y0 + 1}V${y0 - 12}L${x1} ${y0}V${y1}Z`} fill={wall} /> : poly(wall, [x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z])}
      {!roof && poly(mix(wall, C.ink, 0.22), [x0, y0, 0], [x1, y0, 0], [x1, y0, z], [x0, y0, z])}
      {poly(on ? C.lamp : C.woodL, [x0, y1, 0], [x1, y1, 0], [x1, y1, z], [x0, y1, z])}
      {poly(dark, [x0, y0, 0], [x0, y0, z], [x0, y1, z], [x0, y1, 0])}{poly(dark, [x1, y0, 0], [x1, y0, z], [x1, y1, z], [x1, y1, 0])}
      {on && <path d={`M${lx - 4} ${y0 + 5}h8L${lx + 30} ${y1}H${lx - 30}Z`} fill="#fff3c4" opacity=".8" />}<path d={`M${lx} ${roof ? y0 - 1 : y0}v3M${lx - 4.500} ${y0 + 5.500}q0 -3.500 4.500 -3.500t4.500 3.500z`} stroke={C.ink} strokeWidth=".7" fill={C.ink} />
      {IN[i](left ? x0 : x0 - 2, y1)}
    </g>
  );
}

/** Priya, on the pavement, her folder under her arm; she looks up. */
const Priya = () => (
  <g transform="translate(56 396) scale(.62)">
    <path d="M-15 -4L-13 -14H-3L-2 -1H-15ZM4 -14H14L16 -5C21 -4 24 -2 24 0H4Z" fill={C.woodD} /><path d="M-14 -58H16L14 -12H4L1 -46L-3 -12H-14Z" fill={C.ink} />
    <path d="M-10 -143C-19 -141 -23 -136 -23 -128L-18 -101L-28 -42C-10 -37 12 -37 29 -43L18 -101L23 -128C22 -137 17 -141 10 -143Z" fill={C.coral} /><path d="M-10 -143C-19 -141 -23 -136 -23 -128L-18 -101L-28 -42C-22 -40 -16 -39 -10 -38.500L-8 -101Z" fill={C.coralD} /><path d="M-6 -142L2 -104L9 -142Z" fill={C.white} /><path d="M-11 -145L1 -104L-7 -103L-18 -134ZM11 -145L3 -104L10 -103L20 -134Z" fill={C.coralL} /><path d="M-19 -103H19L20 -97H-19.500Z" fill={C.coralD} />
    <path d="M10 -112L46 -118L50 -92L14 -86Z" fill={C.cel1} /><path d="M10 -112L46 -118L46.600 -114L10.600 -108Z" fill={C.white} /><path d="M10 -112L14 -86L10 -85L6 -111Z" fill={C.deep} />
    <path d="M12 -141C20 -140 25 -134 26 -126L31 -103C31 -95 26 -91 20 -92L4 -94L5 -103L18 -104L13 -122Z" fill={C.coral} /><path d="M6 -103L4 -94L-3 -93C-6 -94 -8 -96 -7 -99C-6 -102 0 -104 6 -103Z" fill="#b0744f" />
    <path d="M-19 -134C-25 -128 -27 -112 -26 -92L-17 -92L-13 -118Z" fill={mix(C.coralD, C.ink, 0.15)} /><path d="M-26 -93H-17C-16 -86 -18 -80 -22 -80S-27 -86 -26 -93Z" fill="#83513a" />
    <g transform="translate(1 -160) rotate(-13)"><path d="M-6 6L-5 22Q1 25 6 21L5 8Z" fill="#83513a" /><path d="M3 -16C-6 -17 -12 -11 -11 -3C-11 3 -10 8 -5 12L4 4Z" fill="#1c1f22" /><path d="M-7 -3C-7 -11 -3 -14 2 -14C7 -14 9.500 -10.500 9.500 -6C9.500 -4 9 -3 9 -2C9.500 0 9.800 1 9.300 3C8.800 6 7.500 9.500 6 11.500C4.500 13.300 1.500 13.500 -1 12C-5 9 -7 4 -7 -3Z" fill="#b0744f" /><path d="M-7 -3C-7 4 -5 9 -1 12C0 12.600 1 13 2 13C-1.500 10 -3.500 5 -3 -4Z" fill="#83513a" /><path d="M4 -15C-3 -18 -9.500 -15 -10.500 -8C-11 -3 -10 2 -7 5C-6 0 -4 -6 3 -10C6 -10 8.500 -8 9.800 -4C11 -11 8 -16.500 4 -15Z" fill="#1c1f22" /><path d="M-.500 -1.500Q1.300 -3 3.200 -1.700M5.700 -1.900Q7.200 -3 8.400 -1.900M1.800 7.200Q4.800 9.800 7.600 6.900" fill="none" stroke={C.ink} strokeWidth=".95" strokeLinecap="round" /><circle cx="1.500" cy="-.600" r="1" fill={C.ink} /><circle cx="6.900" cy="-.800" r=".9" fill={C.ink} /><path d="M5.200 -1.600C5.500 0 7.400 2 7.300 3.200C7 4.200 5.500 4.300 4.500 3.900Z" fill="#83513a" /></g>
    <path d="M-10 -153C-15 -149 -15 -143 -11 -141C-15 -137 -14 -131 -10 -129C-13 -125 -11 -119 -7 -117L-5 -121C-3 -125 -3 -128 -5 -131C-2 -135 -3 -139 -6 -142C-3 -146 -4 -151 -6 -154Z" fill="#1c1f22" />
  </g>
);

export const CoverArt = memo(function CoverArt({ won }: { won: boolean[] }) {
  const n = won.filter(Boolean).length, lift = Math.min(5, Math.floor(n / 2)), ly = FLOOR - lift * H;
  return (
    <svg className="bk-cover-art" viewBox="0 0 305.5 431" preserveAspectRatio="none" aria-hidden="true">
      {/* what the two lamps light */}
      <path d="M186 38L112 236H262L204 38Z" fill={C.cel1} opacity=".5" /><path d="M23 117L-20 396H110L49 117Z" fill={C.cel1} opacity=".62" />
      <path d={`M0 ${FLOOR}H306V431H0Z`} fill={C.ink} />
      {/* the section */}
      <path d={`M${X0} ${FLOOR + 1}V${FLOOR - 6 * H - 14}L${X0 + 33} ${FLOOR - 6 * H + 1}V${FLOOR - 6 * H - 14}L${X0 + 63} ${FLOOR - 6 * H + 1}V${FLOOR - 6 * H - 14}L${A + 1} ${FLOOR - 6 * H}V${FLOOR - 6 * H - 10}H${B + 2}V${FLOOR - 5 * H}H306V${FLOOR + 1}Z`} fill={C.ink} />
      {IN.map((_, i) => <Room key={i} i={i} on={won[i]} />)}
      {/* the roof: the twelfth */}
      <g transform={`translate(0 ${FLOOR - 5 * H})`}><path d="M211 -8H306V-6.500H211ZM216 -8V0M232 -8V0M248 -8V0M264 -8V0M280 -8V0M296 -8V0" stroke={C.ink} strokeWidth="1" /><path d="M212 -22Q236 -11 258 -22T306 -21" fill="none" stroke={C.ink} strokeWidth=".7" />{[220, 230, 240, 249, 266, 276, 287, 298].map((x, i) => <circle key={x} cx={x} cy={[-18.300, -15.500, -15.400, -17.500, -21.500, -20.300, -18.600, -18.600][i]} r={won[11] ? 2.600 : 1.900} fill={won[11] ? C.lamp : C.white} />)}<Man x={242} y={0} f={C.dusk} /><Man x={251} y={0} f={C.white} h="#a9502c" /><path d="M282 0L283 -5H293L294 0ZM288 -5V-12M288 -8Q282 -10 281 -14Q287 -14 288 -8Q290 -13 295 -13Q294 -8 288 -7" fill={C.dusk} stroke={C.dusk} /></g>
      {/* the lift */}
      <path d={`M${A + 2.500} ${FLOOR}V${FLOOR - 6 * H - 6}H${B - 3}V${FLOOR}Z`} fill={C.dusk} /><path d={`M198 ${FLOOR - 6 * H - 6}V${n1(ly - 21)}`} stroke={C.cel} strokeWidth=".8" /><path d={`M${A + 4} ${ly - 0.500}V${ly - 21}H${B - 4.500}V${ly - 0.500}Z`} fill={C.lamp} /><path d={`M${A + 6} ${ly - 2}V${ly - 19}H${B - 6.500}V${ly - 2}Z`} fill={C.lampL} /><path d={`M197.800 ${ly - 19}V${ly - 2}`} stroke={C.ink} strokeWidth=".7" />
      <Dot x={195} y={39} r={9.600} /><Dot x={36} y={117} r={14.500} />
      <Word text="Premier" x={24} y={97} s={0.426} f={C.ink} /><Word text="jour" x={25.500} y={208} s={0.76} f={C.ink} />
      <g transform="translate(76 292)"><path d="M0 0C4 14 -5 24 1 40" fill="none" stroke={C.white} strokeWidth=".9" /><path d="M0 0C-8 -5 -13 -13 -13 -21C-13 -29 -7.500 -35 0 -35S13 -29 13 -21C13 -13 8 -5 0 0Z" fill={C.coral} /><path d="M0 0C-8 -5 -13 -13 -13 -21C-13 -27 -10 -32 -5 -34C-10 -24 -8 -10 0 0Z" fill={C.coralD} /></g>
      <Priya />
      <text x="24" y="418.500" className="bu-cover-t" fontSize="13.500" fill={C.white}>Le français au travail</text>
      <text x="284" y="418" className="bk-cover-caps" fontSize="5" textAnchor="end" fill={C.cel1}>Learn French with Natives</text>
    </svg>
  );
});

/** The spine is the shaft of the lift. */
export const SpineArt = memo(function SpineArt() {
  return (
    <svg className="bk-cover-art" viewBox="0 0 46 431" preserveAspectRatio="none" aria-hidden="true">
      <g transform="translate(12.500 26) rotate(90)"><Word text="Premier" x={0} y={0} s={0.2} f={C.ink} /><Word text="jour" x={142} y={0} s={0.2} f={C.ink} /><circle cx="99.500" cy="-25.500" r="3.500" fill={C.white} /><circle cx="144.800" cy="-25.500" r="3.500" fill={C.white} /></g>
      <path d="M0 262H46V431H0Z" fill={C.ink} /><path d="M11 262V431H35V262Z" fill={C.dusk} /><path d="M23 262V338" stroke={C.cel} strokeWidth="1.200" /><path d="M13 338H33V372H13Z" fill={C.lamp} /><path d="M15 341H31V369H15Z" fill={C.lampL} /><path d="M23 341V369" stroke={C.ink} /><path d="M0 298H11M35 298H46M0 338H11M35 338H46M0 378H11M35 378H46M0 418H11M35 418H46" stroke={C.cel} strokeWidth="1.500" />
    </svg>
  );
});
