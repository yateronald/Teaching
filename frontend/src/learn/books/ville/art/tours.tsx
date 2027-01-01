// The town seen from the front, a little from above: one tower for a chapter, one window for a word.
import { C, view } from './axo';
import { LitCtx } from './it';
import { Mille } from './mille';
import { box, G, line, pushed, R, turned } from './solid';
import { crown } from './town';

export interface Tower { id: string; no: number; name: string; lit: boolean[] }
const S = 14, COLS = 7, HUE = [C.coral, C.sun, C.leaf, C.sea, '#8d6fc4', '#f19a3e', '#e9889f'], WIN = [C.sun, '#ef7a62', '#5fb9dd', '#6cc08a', '#b193e0'];
const at = (x: number, y: number) => view(0, 26, S, x, y);
/** Where they stand: four behind, three in front. */
const PLACE = { l: [[14, 344], [134, 344], [254, 344], [374, 344], [40, 562], [196, 562], [352, 562]], r: [[40, 344], [196, 344], [352, 344], [14, 562], [134, 562], [254, 562], [374, 562]] };
const TREES = { l: [[16, 568, 15], [165, 570, 17], [322, 570, 16], [477, 568, 17], [122, 352, 10], [242, 352, 10], [362, 352, 10]], r: [[18, 352, 14], [165, 354, 15], [322, 354, 15], [474, 352, 16], [122, 568, 11], [242, 568, 11], [362, 568, 11], [486, 568, 12]] };
const LIT = { has: () => true, n: 999 };

function One({ t, x, y, on }: { t: Tower; x: number; y: number; on: boolean }) {
  const v = at(x, y), rows = Math.max(7, Math.ceil(t.lit.length / COLS)), h = rows + 2.3, n = t.lit.filter(Boolean).length, all = !!n && n === t.lit.length, half = n * 2 >= t.lit.length && !!n, c = HUE[(t.no - 1) % 7], wall = all ? c : '#ffffff', roof = half ? '#c9573c' : '#ffffff', top = h * S * v.ce;
  const cells = (list: number[]) => list.map(i => v.on('f', [0, 0, h - 0.5], R((i % COLS) * 100 + 17, Math.floor(i / COLS) * 100 + 8, 66, 74))).join('');
  const kind = t.no % 3, flat = '#e8eef5';
  return <>
    {box(v, 0, -3, 0, COLS, 3, h, wall, { t: kind ? flat : wall })}
    {kind === 0 && G(pushed(v, 'y', [[-0.25, h], [COLS + 0.25, h], [COLS / 2, h + 2.5]], -3.1, 0.15, roof), <circle cx={v.p(COLS / 2, 0, 0)[0]} cy={v.p(0, 0, h + 0.95)[1]} r="6.4" className="f" fill={half ? C.sun : '#ffffff'} />)}
    {kind === 1 && G(box(v, 0.9, -2.4, h, 1.4, 1.4, 1, roof), turned(v, 4.7, -1.4, h + 0.5, [[1.15, 0], [1.15, 1.3], [0, 2]], half ? '#7fb6d4' : '#ffffff'), line([3.9, 5.5].map(q => `M${v.p(q, -1, h).join(' ')}L${v.p(q, -1, h + 0.5).join(' ')}`).join('')))}
    {kind === 2 && G(box(v, 0, -3, h, COLS, 0.35, 0.6, wall), box(v, 2.2, -2, h, 2.6, 1.2, 1.7, half ? C.sun : '#ffffff'), box(v, 0, -0.35, h, COLS, 0.35, 0.6, wall))}
    {WIN.map((w, k) => <path key={w} d={cells(t.lit.flatMap((l, i) => (l && (i * 7 + Math.floor(i / 7)) % 5 === k ? [i] : [])))} className="f" fill={w} style={{ strokeWidth: 1 }} />)}
    <path d={cells(t.lit.length ? t.lit.flatMap((l, i) => (l ? [] : [i])) : Array.from({ length: 49 }, (_, i) => i))} className="f" fill={all ? '#ffffff' : '#f3f7fb'} style={{ strokeWidth: 1 }} />
    <path d={v.on('f', [0, 0, 1.6], R(285, 10, 130, 150))} className="f" fill={half ? C.deep : '#ffffff'} />{line(v.on('f', [0, 0, 1.6], 'M350 10L350 160'))}
    <path d={v.on('f', [0, 0, 1.5], R(40, 0, 150, 90))} className="f" fill="#1f5f95" /><text x={v.p(1.15, 0, 0)[0]} y={v.p(0, 0, 0.72)[1]} textAnchor="middle" fontSize="11" className="mv-drawer" fill="#ffffff">{t.no}</text>
    {on && <g transform={`translate(${x + 22} ${y - top - (kind === 1 ? 50 : 54)}) scale(.17)`} style={{ '--k': 2.6 } as React.CSSProperties}><Mille /></g>}
  </>;
}
export function Tours({ half, towers, on, pick }: { half: 'l' | 'r'; towers: Tower[]; on: string; pick: (id: string) => void }) {
  return (
    <LitCtx.Provider value={LIT}><svg viewBox="0 0 500 700" preserveAspectRatio="xMidYMin slice" className="mv-ax" role="group" aria-label="Mille fenêtres">
      <path d="M0 0H500V590H0Z" className="t n" fill="#fde6d0" />{half === 'r' ? <><circle cx="404" cy="98" r="34" className="f" fill={C.sun} /><path d="M40 62Q48 46 66 52Q78 36 96 48Q116 46 118 62Z" className="f" fill="#ffffff" /></> : <path d="M392 52Q400 36 418 42Q430 26 448 38Q468 36 470 52Z" className="f" fill="#ffffff" />}
      <path d="M0 232Q90 202 190 226T360 214T500 232V590H0Z" className="t" fill="#cfe6b4" /><path d="M0 330H500V590H0Z" className="t n" fill="#dcecc4" />
      <path d="M0 362H500V400H0Z" className="t" fill="#c5cfdc" /><path d="M10 381H500" className="o" style={{ strokeWidth: 2.4, stroke: '#ffffff', strokeDasharray: '16 12' }} /><path d="M0 575H500V700H0Z" className="t" fill="#c5cfdc" />
      {towers.map((t, i) => { const [x, y] = PLACE[half][i], h = Math.max(7, Math.ceil(t.lit.length / COLS)) + 4; return <g key={t.id} role="button" tabIndex={0} className="mv-tour" aria-label={`${t.no}. ${t.name}: ${t.lit.filter(Boolean).length} of ${t.lit.length}`} aria-pressed={on === t.id} onClick={() => pick(t.id)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); pick(t.id); } }}><path d={`M${x - 6} ${y + 4}V${y - h * S * 0.9 - 16}H${x + COLS * S + 6}V${y + 4}Z`} fill="transparent" style={{ stroke: 'none' }} /><One t={t} x={x} y={y} on={on === t.id} /></g>; })}
      <g style={{ pointerEvents: 'none' }}>{TREES[half].map(([x, y, r], i) => <g key={i}><path d={`M${x} ${y}V${y - r * 1.6}`} className="o" style={{ strokeWidth: 4 }} />{crown(x, y - r * 2, r, i % 2 ? C.leaf : '#7cbf6a', i + 2)}</g>)}</g>
    </svg></LitCtx.Provider>
  );
}
