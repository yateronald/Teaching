// The pictures of the first and the last pages.
import { Mille } from './mille';
import type { ReactNode } from 'react';
import { C, view, type P3 } from './axo';
import { COLOURS, House } from './CoverArt';
import { far, rowsOf } from './far';
import { Around, LitCtx } from './it';
import { Person, WHO } from './people';
import { blot, box, face, G, line, mark, put, R, rod, RR, shade, words } from './solid';
import { CASE } from './marks';
import * as T from './things';
import { bricks, bush, Pigeon, streetLamp } from './town';

const Few = ({ n, children }: { n: number; children: ReactNode }) => <LitCtx.Provider value={{ has: () => false, n }}>{children}</LitCtx.Provider>;

/* ── The title page: the last carriage of the night train, and the name of the station ── */
const V = view(20, 17, 60, 46, 402);
const at = (x: number, y: number, z = 0) => { const [a, b] = V.p(x, y, z); return { x: a, y: b }; };
const TOWN = rowsOf({ w: 500, from: 214, rows: 6, seed: 12, skip: (_x, y) => y > 420 });
const carriage = (() => {
  const x = 4.25, w = 9, y = -2.0, d = 1.75, h = 2.35, f: P3 = [x, y + d, h];
  return G(
    box(V, x + 0.3, y + 0.2, -0.6, w, d - 0.4, 0.5, '#5a6480'), box(V, x, y, -0.14, w, d, h + 0.14, C.deep),
    put(V, 'f', [x, y + d, 0.86], R(0, 0, w * 100, 34), C.coral), put(V, 'f', f, R(0, 0, w * 100, 12), '#ffffff'),
    put(V, 'r', [x + w, y + d, h], R(0, 0, d * 100, 100), C.deep),
    ...[0.35, 2.35, 3.55, 4.75].map((a, i) => (i === 0 ? G(put(V, 'f', [x + 0.42, y + d, 2.02], RR(0, 0, 92, 206, 8), C.deep), put(V, 'f', [x + 0.55, y + d, 1.86], RR(0, 0, 66, 78, 8), '#ffe08a'), mark(V, 'f', [x + 0.42, y + d, 2.02], 'M46 0L46 206M38 110L38 122M54 110L54 122', 1.1)) : G(put(V, 'f', [x + a - 0.6, y + d, 1.86], RR(0, 0, 92, 78, 8), '#ffe08a'), mark(V, 'f', [x + a - 0.6, y + d, 1.86], 'M0 24L92 24')))),
  );
})();
const Station = () => (
  <>
    {far({ w: 500, h: 720, town: TOWN, sea: 168, sun: [120, 168, 66], clouds: [[412, 82, 0.95], [66, 78, 0.7]], boats: [[232, 180, 0.9, C.coral], [30, 184, 0.8, C.leaf]] })}
    <Around>
      {face(V.poly([[-3, -3.4, -0.85], [13, -3.4, -0.85], [13, 0.3, -0.85], [-3, 0.3, -0.85]]), 't', '#e6e9f0')}
      {[-1.65, -0.6].map(y => <g key={y}>{rod(V, [-3, y, -0.78], [13, y, -0.78], 0.06, C.stone)}</g>)}{line(V.on('g', [-3, -2.0, -0.84], Array.from({ length: 30 }, (_, i) => `M${i * 48} 0L${i * 48} 170`).join('')), 1.6)}
    </Around>
    <g>{carriage}</g>
    <Around>
      {face(V.poly([[-3, 0.3, 0], [13, 0.3, 0], [13, 0.3, -0.85], [-3, 0.3, -0.85]]), 'f', C.stone)}
      {face(V.poly([[-3, 0.3, 0], [13, 0.3, 0], [13, 18, 0], [-3, 18, 0]]), 't', '#f2f0ea')}
      {line(V.on('g', [-3, 0.95, 0], Array.from({ length: 18 }, (_, i) => `M0 ${i * 90}L1600 ${i * 90}`).join('') + Array.from({ length: 238 }, (_, i) => { const r = i % 17, u = Math.floor(i / 17) * 120 + (r % 2 ? 60 : 0); return `M${u} ${r * 90}L${u} ${r * 90 + 90}`; }).join('')))}
    </Around>
    {put(V, 'g', [-3, 0.62, 0.005], R(0, 0, 1600, 16), C.sun)}
    {/* The name of the station */}
    {[0.55, 6.75].map(x => <g key={x}>{blot(V, x, 1.5, 0, 0.09, 0.8)}{rod(V, [x, 1.5, 0], [x, 1.5, 5.2], 0.11, C.deep)}</g>)}
    {box(V, 0.3, 1.52, 3.02, 6.75, 0.1, 2.35, '#1d4f9c')}{mark(V, 'f', [0.3, 1.62, 5.37], RR(9, 9, 657, 217, 6), 3)}
    <g className="mv-white-line"><path d={V.on('f', [0.3, 1.62, 5.37], RR(10, 10, 655, 215, 6))} fill="none" stroke="#fff" strokeWidth="2.6" /></g>
    {words(V, 'f', [0.3 + 3.37, 1.63, 4.2], 'La ville', 122, '#ffffff', { cls: 'mv-sign', spacing: -3 })}
    {words(V, 'f', [0.3 + 3.37, 1.63, 3.38], 'aux mille mots', 88, '#ffffff', { cls: 'mv-sign', spacing: -2 })}
    {box(V, 1.35, 1.55, 2.4, 4.7, 0.06, 0.5, '#ffffff')}{words(V, 'f', [1.35 + 2.35, 1.62, 2.54], 'Les 1 000 premiers mots', 36, '#1b2a5c', { cls: 'mv-sign' })}
    {/* The platform */}
    <Around>{(() => { const x = 5.0, y = 2.75; return G(shade(V, x, y, 0, 1.9, 0.5, 0.4), ...[0.12, 1.7].map(a => G(box(V, x + a, y + 0.04, 0, 0.08, 0.4, 0.44, C.deep))), box(V, x, y, 0.78, 1.9, 0.05, 0.12, C.wood), box(V, x, y, 0.58, 1.9, 0.05, 0.12, C.wood), box(V, x, y, 0.44, 1.9, 0.48, 0.06, C.wood)); })()}</Around>
    <Person look={WHO.zelie} {...at(2.75, 4.55)} high={176} mood="oh" pose={{ n: [1, -83], h: [0, -49], a: [[-12, -68], [-17, -54]], ha: 'fist', b: [[14, -76], [10, -90]], hb: 'flat', head: [0.6, -9.3], tilt: -12 }} near={CASE} />
    <Pigeon {...at(6.1, 1.57, 5.37)} s={1.5} flip />
  </>
);
export const TitleArt = () => <Few n={2}><svg viewBox="9 0 491 688" preserveAspectRatio="xMinYMin slice" className="mv-ax" aria-hidden="true"><Station /></svg></Few>;

/* ── The bookplate: a wall, the lamp of the street, a climbing rose ── */
const B = view(14, 12, 64, 26, 520);
export const WallArt = () => (
  <Few n={0}><svg viewBox="0 0 500 700" preserveAspectRatio="xMidYMid slice" className="mv-ax" aria-hidden="true">
    <Around>
      {face(B.poly([[-2, 0, -1], [10, 0, -1], [10, 0, 9], [-2, 0, 9]]), 'f', C.cream)}
      {bricks(B, 'f', [-2, 0, 9], 1200, 900, 9, 90)}
      {put(B, 'f', [-2, 0, 0.7], R(0, 0, 1200, 70), C.sand)}{line(B.on('f', [-2, 0, 0.7], Array.from({ length: 10 }, (_, i) => `M${i * 120 + 40} 0L${i * 120 + 40} 70`).join('')))}
      {face(B.poly([[-2, 0, 0], [10, 0, 0], [10, 8, 0], [-2, 8, 0]]), 't', '#e6e9f0')}{line(B.on('g', [-2, 0.9, 0], 'M0 0L1200 0M0 90L1200 90M0 180L1200 180M0 270L1200 270'))}
    </Around>
    <g>{T.door(B, 0.5, 0, 0, C.sea, { w: 1.3, h: 2.9, glass: true, beyond: '#e4f5fb' })}{box(B, 0.3, 0, 0, 1.7, 0.4, 0.12, '#ffffff')}</g>
    <Around>{bush(B, 3.1, 0.35, 0, 0.42, C.leaf, 4, C.coral)}{streetLamp(B, 6.35, 0.8, 0, 4.6)}</Around>
    <Person look={WHO.lucien} {...(() => { const [x, y] = B.p(4.55, 1.35, 0); return { x, y }; })()} high={172} flip mood="smile" pose="hip" />
  </svg></Few>
);

/* ── Two portraits, for the page that explains ── */
export const Duo = () => (
  <svg viewBox="0 0 220 128" className="mv-ax" aria-hidden="true"><path d="M-40 122L260 122" className="o" /><Person look={WHO.zelie} x={70} y={121} high={112} mood="laugh" pose="wave" /><Person look={WHO.lucien} x={148} y={121} high={112} flip mood="smile" pose="hip" /><Pigeon x={200} y={122} s={1.05} flip /></svg>
);
/** The letter that a chapter paints on the cover. */
const PARTS = ['LA', 'V', 'I', 'L', 'L', 'E', 'AUX', 'M', 'I', 'L', 'L', 'E', 'MO', 'TS'], WIDE: Record<string, number> = { L: 3.1, A: 3.9, V: 3.9, I: 1.5, E: 3.1, U: 3.7, X: 3.9, M: 4.5, O: 3.9, T: 3.6, S: 3.4 };
export function Letter({ n, lit, className }: { n: number; lit: boolean; className?: string }) {
  const text = PARTS[n] ?? '', w = [...text].reduce((a, c) => a + WIDE[c], 0) * 16.9;
  let x = 0;
  return <svg viewBox={`14 ${18} ${w + 14} ${84 + w * 0.15}`} className={className} aria-hidden="true">{[...text].map((ch, i) => { const g = <House key={i} ch={ch} x={x} y={0} z={0} c={lit ? COLOURS[n] : '#ffffff'} door={lit ? '#ffffff' : COLOURS[n]} />; x += WIDE[ch]; return g; })}</svg>;
}
/** The pigeon, big: white until the last word. */
export const BigBird = ({ on }: { on: boolean }) => <svg viewBox="0 0 220 170" className="mv-ax mv-bird" aria-hidden="true"><path d="M-300 160L520 160" className="o" /><g transform="translate(-8 -14) scale(.745)" style={{ '--k': 1 } as React.CSSProperties} className={on ? undefined : 'w'}><Mille /></g></svg>;
