// 12. Le toit: an evening in June, the sun behind the hill, and somebody who gives back her keys.
import { Figure, type PoseName } from './figures';
import { niche, plate, scene, strip, wide, type Art } from './frames';
import { inHand, type Held } from './hands';
import type { Mood, Who } from './heads';
import { HOUR, type Hour } from './hours';
import { C, mix, n1 } from './ink';
import { At, Balloon, L, P, Plant, T } from './kit';
import { Outside } from './outside';
import type { Stage } from './stage';

const H = HOUR.toit, IN = 'priyaIn', BRICK = '#a9554f';
/** Indoors, the same evening: the sun comes in flat. */
const IND: Hour = { ...H, night: undefined, half: undefined, back: '#fde0c4', side: '#f5b99b', dado: ['#c9705f', 92], ceil: '#f3c6ae', floor: '#c98a5c', line: '#a36a41', sun: '#ffd27a' };
/** The sky and the deck of the roof; the parapet stands at `y`. */
const roof = (y: number, w: number, box: string, from = -10, deck = H.floor) => () => <><P d={`M-14 -10H${w + 14}V${y + 10}H-14Z`} f={H.sky[0]} /><svg x="-14" y={from} width={w + 28} height={y - from} viewBox={box} preserveAspectRatio="xMidYMax slice"><Outside h={H} trees={false} /></svg><P d={`M-14 ${y}H${w + 14}V430H-14Z`} f={deck} /></>;
/** Boards, and the low wall at the end. */
const Deck = ({ st, w, z = 200, wall = 80 }: { st: Stage; w: number; z?: number; wall?: number }) => <><L d={Array.from({ length: Math.ceil(w / 34) + 9 }, (_, i) => st.line([-140 + i * 34, 0, 0], [-140 + i * 34, 0, z])).join('')} s={H.line} w={0.7} />{st.box(-160, z, w + 320, wall, 12, BRICK)}{st.box(-164, z - 3, w + 328, 7, 18, '#e2a07c', wall)}</>;
/** Bulbs on a wire, from post to post. */
export function Garland({ pts, r = 2.4, sag = 14, n = 7, on = true }: { pts: [number, number][]; r?: number; sag?: number; n?: number; on?: boolean }) {
  const wire: string[] = [], bulb: string[] = [], halo: string[] = [], dot = (x: number, y: number, q: number) => `M${n1(x - q)} ${n1(y)}a${q} ${q} 0 1 0 ${n1(q * 2)} 0a${q} ${q} 0 1 0 ${n1(-q * 2)} 0Z`;
  for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [c, d] = pts[i]; wire.push(`M${a} ${b}Q${(a + c) / 2} ${(b + d) / 2 + sag * 2} ${c} ${d}`); for (let k = 0; k < n; k++) { const t = (k + 0.5) / n, x = a + (c - a) * t, y = b + (d - b) * t + 4 * sag * t * (1 - t) + r * 1.3; bulb.push(dot(x, y, r)); halo.push(dot(x, y, r * 2.5)); } }
  return <><L d={wire.join('')} s={C.ink} w={n1(r * 0.36)} />{on && <P d={halo.join('')} f="#ffe08a" o={0.4} />}<P d={bulb.join('')} f={on ? '#fff3bf' : C.white} /></>;
}
/** The name of the firm, from behind: from up here, one reads it backwards. */
const Sign = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <g transform={`translate(${x} ${y}) scale(${s})`}><L d="M-84 0V-14M-28 0V-14M28 0V-14M84 0V-14M-96 -14H96M-84 0L-56 -14L-28 0L0 -14L28 0L56 -14L84 0" s={C.ink} w={2} /><g transform="scale(-1 1)"><T x={0} y={-17} size={45} f="#ffe08a" sp="-.02em">VERRIER</T><T x={2} y={-16} size={45} f="#4a2748" sp="-.02em">VERRIER</T></g></g>;
/** The sheds of the workshop: they are lit from below. */
const Sheds = ({ st, x, n, z = 190, w = 74, h = 66 }: { st: Stage; x: number; n: number; z?: number; w?: number; h?: number }) => <>{Array.from({ length: n }, (_, i) => { const a = x + i * w; return <g key={i}><P d={st.poly([a, 0, z], [a + w, 0, z], [a + w, 60, z], [a, 60 + h, z])} f="#7a3f52" /><P d={st.poly([a + 5, 64, z - 1], [a + w - 12, 64, z - 1], [a + 5, 52 + h, z - 1])} f="#ffd36e" /><L d={st.line([a + 24, 64, z - 2], [a + 24, 38 + h, z - 2])} s="#7a3f52" w={1.4} /></g>; })}</>;

export const P12 = plate(H, { day: true, bare: roof(290, 300, '52 0 168 146') }, st => <>
  <Sheds st={st} x={-60} n={2} z={214} w={96} h={80} /><Deck st={st} w={364} z={200} wall={72} />{st.box(-20, 150, 8, 330, 8, C.ink2)}{st.box(366, 150, 8, 330, 8, C.ink2)}
  <Garland pts={[[-8, 122], [150, 112], [312, 122]]} sag={16} n={8} r={3.2} /><Garland pts={[[-8, 122], [90, 146], [312, 122]]} sag={11} n={9} r={2.4} />
  {st.plant(318, 116, 11, 0, C.coral, 1.5)}{st.balloon(133, 250, 96, 0.98, 118)}
  {st.who('odette', 'give', 72, 66, { mood: 'smile', k: 1.1, wear: 'odette' })}{st.who('priya', 'toast', 232, 60, { wear: 'priya', flip: true, mood: 'laugh', has: 'glass', k: 1.1 })}
</>);

/* ── The scenes ───────────────────────────────────────────────────────────── */
/** One week before: she is filling a box, and the cutting has become a tree. */
const Juin = scene(IND, { day: true }, st => <>
  {st.window(34, 84, 150, 114, 3, 2, C.ink2, { x: 120, y: 20, w: 150 })}{st.sun(34, 84, 150, 114, 3, 0.8, 1, '#ffd27a')}{st.on(226, 206, <><P d="M0 0H112V84H0Z" f={C.woodD} /><P d="M5 5H107V79H5Z" f={C.wood} />{[0, 1, 2, 3, 4].map(i => <g key={i} transform={`translate(${18 + i * 19} 18)`}><circle r="2" fill={C.ink} />{i !== 2 && <><circle cy="11" r="6" fill="none" stroke={[C.lamp, C.deep, '', C.white, C.coral][i]} strokeWidth="3" /><path d="M0 17V38M0 31H5M0 37H6" stroke={[C.lamp, C.deep, '', C.white, C.coral][i]} strokeWidth="3" /></>}</g>)}</>)}{st.clock(376, 176, 8, 40)}
  {st.plant(470, 96, 11, 0, C.coral, 1.5)}{st.who('priya', 'think', 124, 46, { wear: IN, mood: 'oh' })}{st.who('odette', 'give', 236, 74, { mood: 'calm' })}
  {st.box(214, 40, 232, 82, 44, C.deep, 0, { side: C.dusk })}{st.box(208, 34, 244, 10, 54, C.woodL, 82)}{st.carton(290, 46, 74, 36, 40, 92, C.wood)}{st.poly && <P d={st.poly([290, 128, 46], [364, 128, 46], [376, 140, 40], [280, 142, 40])} f={C.woodL} />}{st.g(312, 128, 60, <P d="M-8 0V-20H8V0ZM12 0V-14H22V0Z" f={C.coral} />)}{st.lamp(420, 56, 92, C.lamp, true, 0.9)}
</>);
/** Two people, one balloon, and all the town. */
const Ballon = scene(H, { day: true, open: true, bare: roof(118, 300, '0 26 300 108') }, st => <>
  <Deck st={st} w={530} />{st.box(24, 160, 7, 250, 7, C.ink2)}{st.box(506, 160, 7, 250, 7, C.ink2)}<Garland pts={[[16, 24], [150, 14], [286, 24]]} sag={9} n={8} r={2.6} />
  {st.box(330, 90, 116, 44, 40, C.woodD)}{st.box(326, 86, 124, 6, 48, C.wood, 44)}{st.thing('glass', 352, 50, 100)}{st.thing('glass', 420, 50, 104)}
  {st.balloon(262, 196, 80, 0.86, 70)}{st.who('priya', 'think', 176, 52, { wear: IN, mood: 'oh' })}{st.who('odette', 'point', 352, 52, { flip: true, mood: 'smirk' })}{st.plant(486, 90, 11, 0, C.coral, 1.2)}
</>);
/** The Monday: 8.55, the same hall, somebody else. */
const M: Hour = { ...HOUR.arrivee, blossom: undefined, leaf: '#5fa07a', back: '#fdf3df', side: '#f3dcb4', dado: ['#9bc9b4', 92] };
const Daniel = scene(M, { day: true, bulbs: [{ x: 262, y: 178, z: 110, r: 32, f: C.coral }] }, st => <>
  {st.door(28, C.deep, '#fff3cf', 96)}<P d={st.poly([28, 0, 219], [124, 0, 219], [196, 0, 30], [44, 0, 30])} f="#fff1bd" o={0.8} />{st.window(152, 90, 86, 106, 2, 2, C.ink2, { x: 80, w: 120 })}{st.text(420, 196, 219, 26, 'Lampes Verrier', C.deep)}
  {st.who('daniel', 'walk', 118, 52, { mood: 'smile', has: 'bag', at: 'n' })}{st.who('priya', 'give', 232, 60, { wear: IN, flip: true, mood: 'smile', has: 'badge' })}
  {st.who('theo', 'lean', 404, 104, { flip: true, mood: 'smile' })}{st.box(326, 60, 160, 82, 50, C.deep, 0, { side: C.dusk })}{st.box(320, 54, 172, 10, 60, C.woodL, 82)}{st.lamp(460, 76, 92, C.coral, true, 0.9)}{st.plant(346, 80, 5, 92, C.white, 0.6)}
</>);
/** The speech: 600 across. */
const Parole = wide(H, { day: true, open: true, bare: roof(118, 600, '0 34 300 58') }, st => <>
  <Sheds st={st} x={-30} n={3} z={206} w={86} h={74} /><Deck st={st} w={1010} />{st.box(26, 150, 7, 250, 7, C.ink2)}{st.box(500, 176, 7, 250, 7, C.ink2)}{st.box(964, 150, 7, 250, 7, C.ink2)}
  <Sign x={412} y={92} s={0.62} /><Garland pts={[[16, 20], [150, 12], [300, 22], [450, 12], [586, 20]]} sag={10} n={8} r={2.7} />
  {st.who('awa', 'toast', 40, 120, { mood: 'smile', has: 'glass', wear: 'b' })}{st.who('luc', 'wait', 96, 132, { mood: 'smile' })}{st.who('lin', 'toast', 420, 130, { flip: true, mood: 'laugh', has: 'glass' })}{st.who('bruno', 'blow', 352, 132, { flip: true, mood: 'worry' })}
  {st.box(168, 56, 74, 22, 60, C.wood)}{st.who('priya', 'speak', 202, 66, { wear: 'priya', y: 22, mood: 'talk' })}{st.on(262, 170, <g className="bu-fly"><P d="M0 0L26 -8L32 18L7 26Z" f="#fff" /><L d="M7 4L24 -1M9 10L26 5M11 17L22 13" s="#b9c3bd" w={1.4} /></g>, 60)}{st.who('theo', 'sorry', 330, 48, { flip: true, mood: 'worry', wear: 'a' })}{st.who('karim', 'toast', 428, 46, { flip: true, mood: 'laugh', has: 'glass', wear: 'karim' })}
  {st.chair(620, 74, 1, C.coral)}{st.who('odette', 'sit', 618, 74, { mood: 'smirk', has: 'cup' })}{st.box(666, 60, 60, 46, 40, C.woodD)}{st.lamp(696, 76, 46, C.lamp, true, 1.1)}
  {st.who('solene', 'folded', 560, 126, { mood: 'smile' })}{st.who('karim', 'shrug', 776, 50, { flip: true, mood: 'oh' })}{st.who('echarpe', 'lean', 828, 124, { mood: 'laugh' })}{st.who('casque', 'lean', 878, 122, { flip: true, mood: 'laugh' })}{st.who('helene', 'toast', 930, 52, { flip: true, mood: 'laugh', has: 'glass', wear: 'b' })}{st.plant(990, 130, 11, 0, C.coral, 1.3)}
</>);

/* ── Across the lessons ───────────────────────────────────────────────────── */
const Carte = strip(IND, { day: true }, st => <>
  {st.window(40, 78, 120, 96, 2, 2, C.ink2, { x: 120, y: 24, w: 130 })}{st.sun(40, 78, 120, 96, 2, 0.8, 1, '#ffd27a')}
  {st.who('awa', 'note', 250, 60, { mood: 'smile', has: 'pen', wear: 'b' })}{st.who('lin', 'ask', 356, 84, { flip: true, mood: 'smile' })}{st.who('bruno', 'give', 500, 60, { mood: 'smile', hold: <g transform="translate(52 -110)"><P d="M-18 -12H18V12H-18Z" f={C.lampL} /><path d="M-18 -12L0 3L18 -12" fill="none" stroke={C.woodD} strokeWidth="2" /></g> })}{st.who('luc', 'wait', 610, 60, { flip: true, mood: 'calm' })}
  {st.box(268, 40, 120, 76, 46, C.woodD)}{st.poly && <P d={st.poly([288, 77, 46], [356, 77, 46], [362, 77, 80], [296, 77, 80])} f="#fff" />}{st.plant(700, 90, 5, 0, C.coral, 1)}
</>);
/** Five steps up to a small stage. */
const Marches5 = strip(H, { day: true, open: true, bare: roof(64, 300, '0 30 300 62', 0) }, st => <>
  <Deck st={st} w={760} z={160} wall={56} /><Garland pts={[[2, 10], [100, 6], [200, 10], [298, 6]]} sag={5} n={8} r={1.8} />
  {['Bonsoir', 'Je', 'Elle', 'Merci', 'Santé !'].map((t, i) => <g key={t}>{st.box(90 + i * 118, 40, 116, 27 + i * 14, 60, [C.woodD, C.wood, C.coral, C.deep, C.lamp][i])}{st.text(148 + i * 118, (27 + i * 14) / 2 - 9, 40, i ? 27 : 24, t, i === 2 || i === 3 ? '#fff' : C.ink)}</g>)}{st.who('priya', 'walk', 262, 66, { y: 41, wear: 'priya', mood: 'calm', k: 0.8 })}
</>);
/** A new plate on a door. */
const Plaque = strip(IND, { day: true }, st => <>
  {st.door(300, C.deep, undefined, 104)}{st.on(318, 172, <><P d="M0 0H68V26H0Z" f={C.lamp} /></>, 168)}{st.on(420, 176, <><P d="M-3 -3H193V69H-3Z" f={C.woodD} /><P d="M0 0H190V66H0Z" f="#fff" /><T x={95} y={29} size={28} f={C.coralD}>Location</T><T x={95} y={56} size={23}>P. Nair</T></>)}
  {st.who('helene', 'give', 184, 56, { mood: 'smile', has: 'key' })}{st.who('priya', 'give', 292, 56, { wear: IN, flip: true, mood: 'oh' })}{st.who('theo', 'wave', 640, 66, { flip: true, mood: 'laugh' })}{st.plant(66, 100, 9, 0, C.coral, 1)}
</>);
const Accueil = strip(M, { day: true }, st => <>
  {st.flat(306, 0, 128, 190, C.ink2)}{st.flat(314, 0, 112, 182, C.lampL)}{st.flat(369, 0, 3, 182, C.ink2)}{st.who('priya', 'point', 236, 50, { wear: IN, mood: 'talk' })}{st.who('daniel', 'wait', 150, 56, { mood: 'smile' })}
  {st.window(500, 74, 190, 96, 4, 2, C.ink2, { x: 60, w: 180 })}{st.who('solene', 'folded', 520, 70, { flip: true, mood: 'calm' })}{st.who('karim', 'wave', 610, 60, { flip: true, mood: 'smile' })}{st.plant(46, 90, 5, 0, C.coral, 1)}
</>);

/* ── Over the exercises ───────────────────────────────────────────────────── */
const top = roof(60, 120, '60 20 180 76', 0);
export const N12: Record<string, Art> = {
  'toit-carte': niche(IND, { day: true }, st => <>{st.on(130, 170, <g transform="rotate(4)"><P d="M0 0H56V92H0Z" f={C.lampL} /><P d="M56 0H112V92H56Z" f="#fff" /><circle cx="28" cy="34" r="16" fill={C.coral} /><path d="M28 50V80" stroke={C.woodD} strokeWidth="2.500" /><L d="M64 18H102M64 32H96M64 46H104M64 60H90M64 74H100" s={C.dusk} w={3} /></g>)}{st.who('awa', 'note', 84, 46, { mood: 'smile', has: 'pen', wear: 'b' })}</>),
  'toit-discours': niche(H, { day: true, bare: top }, st => <><Deck st={st} w={312} z={120} wall={64} /><Garland pts={[[3, 14], [117, 12]]} sag={5} n={7} r={2} />{st.who('priya', 'read', 112, 40, { wear: 'priya', mood: 'talk', has: 'paper' })}{st.who('theo', 'wait', 214, 40, { flip: true, mood: 'smile' })}</>),
  'toit-merci': niche(H, { day: true, bare: top }, st => <><Deck st={st} w={312} z={120} wall={64} /><Garland pts={[[3, 14], [117, 12]]} sag={5} n={7} r={2} />{st.who('priya', 'give', 100, 40, { wear: 'priya', mood: 'smile', has: 'flowers' })}{st.who('odette', 'give', 212, 40, { flip: true, mood: 'laugh' })}</>),
  'toit-promotion': niche(IND, { day: true }, st => <>{[['avant', C.cel], ['', C.lamp], ['après', C.coral]].map(([, f], i) => <g key={i}>{st.box(112 + i * 56, 60, 54, 22 + i * 26, 40, f)}</g>)}{st.who('priya', 'walk', 190, 70, { y: 48, wear: IN, mood: 'smile', k: 0.72 })}{st.who('helene', 'point', 62, 46, { mood: 'smile' })}</>),
  'toit-cles': niche(IND, { day: true }, st => <>{st.on(132, 180, <><P d="M0 0H140V96H0Z" f={C.woodD} />{[0, 1, 2].map(i => <g key={i} transform={`translate(${28 + i * 42} 16)`}><circle cy="16" r="11" fill="none" stroke={[C.lamp, C.white, C.cel][i]} strokeWidth="6" /><path d="M0 27V68M0 54H11M0 66H13" stroke={[C.lamp, C.white, C.cel][i]} strokeWidth="6" /></g>)}</>)}{st.who('odette', 'point', 76, 46, { mood: 'calm' })}</>),
  'toit-accueillir': niche(M, { day: true }, st => <>{st.door(120, C.deep, '#fff3cf', 80)}{st.who('daniel', 'wait', 160, 100, { mood: 'smile', has: 'bag', at: 'n' })}{st.who('priya', 'give', 250, 46, { wear: IN, flip: true, mood: 'smile', has: 'badge' })}{st.plant(48, 60, 6, 0, C.coral, 1.1)}</>),
  'toit-ecrire': niche(H, { day: true, bare: top }, st => <><Deck st={st} w={312} z={120} wall={64} /><Garland pts={[[3, 14], [117, 12]]} sag={5} n={7} r={2} />{st.chair(118, 56, 1, C.coral)}{st.who('priya', 'note', 116, 56, { wear: 'priya', mood: 'calm', has: 'pen' })}{st.box(146, 36, 90, 74, 40, C.woodD)}{st.lamp(212, 56, 74, C.lamp, true, 0.9)}</>),
};

/* ── The whole roof: 600 × 300 ────────────────────────────────────────────── */
const one = (who: Who, pose: PoseName, x: number, y: number, s: number, flip: boolean, mood: Mood, has?: Held, wear?: string, half?: boolean) => <>{!half && <ellipse cx={x} cy={y} rx={27 * s} ry={3.6 * s} fill={C.ink} opacity=".22" />}<Figure who={who} wear={wear} pose={pose} mood={mood} x={x} y={y} s={s} flip={flip} hold={has && inHand(has, pose)} half={half} /></>;
export function Terrasse({ half }: { half?: 0 | 1 }) {
  const V: [number, number] = [300, 112];
  return (
    <>
      <svg x="0" y="0" width="600" height="180" viewBox="0 6 300 90" preserveAspectRatio="xMidYMid slice"><Outside h={H} trees={false} near={false} /></svg>
      <P d="M0 196H600V300H0Z" f={H.floor} /><L d={Array.from({ length: 27 }, (_, i) => { const x = -480 + i * 60, t = (196 - V[1]) / (300 - V[1]); return `M${x} 300L${n1(V[0] + (x - V[0]) * t)} 196`; }).join('')} s={H.line} w={0.9} />
      {half !== 1 && [0, 1, 2].map(i => <g key={i}><P d={`M${i * 48 - 8} 196V142L${i * 48 + 40} 174V196Z`} f="#7a3f52" /><P d={`M${i * 48 - 4} 172V150L${i * 48 + 28} 172Z`} f="#ffd36e" /></g>)}
      <P d="M0 170H600V197H0Z" f={BRICK} /><L d="M0 179H600M0 188H600" s="#8d4440" w={0.8} /><P d="M0 165H600V172H0Z" f="#e2a07c" />
      {half !== 0 && <Sign x={432} y={166} s={0.92} />}
      <P d="M22 60H26V200H22ZM574 60H578V200H574ZM298 52H302V198H298Z" f={C.ink} /><Garland pts={[[24, 62], [160, 48], [300, 54], [440, 48], [576, 62]]} sag={12} n={9} r={3.1} /><Garland pts={[[24, 62], [300, 54], [576, 62]]} sag={26} n={11} r={2.3} />
      {half !== 1 && <>
        {one('awa', 'toast', 158, 214, 0.42, false, 'smile', 'glass', 'b')}{one('lin', 'toast', 200, 214, 0.42, true, 'laugh', 'glass')}
        {one('solene', 'shrug', 46, 268, 0.53, false, 'smirk')}{one('bruno', 'give', 108, 268, 0.53, false, 'smile')}
        <P d="M14 226H150V233H14Z" f="#fff" /><P d="M16 233H148V274H16Z" f="#fbe0d6" /><path d="M16 233H148V239Q137 247 126 239T104 239T82 239T60 239T38 239T16 239Z" fill={C.coral} />
        <P d="M58 226V212H92V226ZM64 212V202H86V212Z" f="#fff" /><P d="M58 219H92V222H58ZM64 206H86V209H64Z" f={C.coral} /><path d="M75 202V194" stroke={C.deep} strokeWidth="2" /><circle cx="75" cy="192" r="2.400" fill={C.lamp} /><P d="M22 226L20 214H32L30 226ZM124 226L122 214H134L132 226ZM138 226L136 214H148L146 226Z" f={C.cel1} /><P d="M34 226Q36 219 45 219T56 226Z" f={C.lamp} />
        <L d="M196 290L218 172M238 290L222 172M199 272H235M203 252H232M207 232H229M211 212H226" s={C.woodD} w={3} /><Figure who="karim" wear="karim" pose="up" mood="stern" x={218} y={244} s={0.52} />
        {one('theo', 'wave', 272, 290, 0.56, true, 'laugh', undefined, 'a')}<g transform="translate(160 288)"><P d="M-26 0H26V-22H-26Z" f={C.woodD} /><circle cx="-12" cy="-11" r="7.500" fill={C.ink} /><circle cx="12" cy="-11" r="7.500" fill={C.ink} /><circle cx="-12" cy="-11" r="2.600" fill={C.coral} /><circle cx="12" cy="-11" r="2.600" fill={C.coral} /><P d="M-20 -22H20V-27H-20Z" f={C.ink2} /><path d="M34 -30V-44L44 -47V-33M34 -30a3 2.400 0 1 1 -.1 -1M44 -33a3 2.400 0 1 1 -.1 -1" fill="none" stroke={C.ink} strokeWidth="2" /></g>
      </>}
      {half !== 0 && <>
        {one('luc', 'wait', 340, 216, 0.42, true, 'calm')}{one('vasseur', 'toast', 552, 238, 0.47, true, 'smile', 'glass')}
        {one('echarpe', 'give', 356, 288, 0.56, false, 'laugh')}{one('casque', 'give', 408, 288, 0.56, true, 'smile', undefined, 'c')}
        <g><P d="M448 276H498V236H448ZM444 276V212H456V276ZM492 276H500V282H492ZM446 276H454V282H446Z" f={C.coralD} /><P d="M454 250H500V258H454Z" f={C.coral} /></g><Figure who="odette" pose="sit" mood="smirk" x={472} y={282} s={0.55} hold={inHand('cup', 'sit')} /><At x={428} y={234} s={0.62}><Plant age={11} pot={C.coral} /></At>
        {one('helene', 'toast', 530, 290, 0.56, true, 'smile', 'glass', 'b')}
      </>}
    </>
  );
}
/* ── The board of the keys: 300 × 300 ─────────────────────────────────────── */
const Key = ({ f, k }: { f: string; k: number }) => k === 0 ? <><circle cy="11" r="8" fill="none" stroke={f} strokeWidth="4" /><path d="M0 19V48M0 37H8M0 46H10" stroke={f} strokeWidth="4" fill="none" /></> : k === 1 ? <><P d="M-9 4Q-9 0 -5 0H5Q9 0 9 4V18H-9ZM-3 5V9H3V5Z" f={f} /><P d="M-4 18H4V42L0 47L-4 42Z" f={mix(f, C.ink, 0.15)} /><L d="M4 24L1.500 26L4 28L1.500 31L4 34" s={C.ink} w={1} /></> : k === 2 ? <><path d="M0 3L9 11L0 19L-9 11Z" fill="none" stroke={f} strokeWidth="3.600" /><path d="M0 19V46M0 32H7V39M0 45H9" stroke={f} strokeWidth="3.600" fill="none" /></> : <><P d="M-7 0H7V22H-7Z" f={f} /><circle cy="7" r="2.600" fill={C.ink} /><P d="M-5 22H5V36H-5Z" f="#dfe5e2" /><P d="M-2.500 26H-.5V32H-2.500ZM.8 26H2.800V32H.8Z" f={C.ink} /></>;
export function Clefs() {
  const K: [string, number, string][] = [['hall', 0, C.lamp], ['bureaux', 1, C.cel1], ['passe', 2, C.lamp], ['atelier', 0, C.coral], ['cave', 0, C.cel], ['toit', 1, C.coralL], ['', 3, C.white], ['?', 2, C.woodL]];
  return (
    <>
      <P d="M0 0H300V300H0Z" f="#7a4468" /><P d="M0 0H300V14H0Z" f="#5a3152" /><path d="M150 26L-10 300H310Z" fill="#c67a78" /><path d="M150 26L52 200H248Z" fill="#f0ab84" opacity=".55" />
      <P d="M18 36H282V170H18Z" f="#5d3820" /><P d="M22 40H278V166H22Z" f={C.wood} /><L d="M22 102H278M86 40V166M150 40V166M214 40V166" s={C.woodD} w={1.2} />
      {K.map(([t, k, f], i) => { const x = 45 + (i % 4) * 64, y = i < 4 ? 47 : 109; return <g key={i} transform={`translate(${x} ${y})`}><g className="bu-key" style={{ animationDelay: `${i * 0.35}s` }}><g transform="translate(-12 3) rotate(5)"><Key f={f} k={k} /></g>{t && <g transform="translate(9 14)"><L d="M-9 -12L2 0" s={C.ink} w={0.8} /><P d="M-6 0H30V16H-6L-10 8Z" f="#fff" /><circle cx="-5" cy="8" r="1.300" /><T x={13} y={11.500} size={t.length > 6 ? 7.600 : 9.500}>{t}</T></g>}</g><circle r="2.400" fill={C.ink} /></g>; })}
      <P d="M148.500 0H151.500V14H148.500Z" f={C.ink} /><path d="M124 30C124 18 136 12 150 12S176 18 176 30Z" fill={C.coral} /><ellipse cx="150" cy="30" rx="26" ry="3.600" fill="#fff3bf" />
      <Figure who="odette" pose="give" mood="smile" x={92} y={332} s={0.8} hold={<g transform="translate(56 -112)"><circle r="12" fill="none" stroke={C.ink} strokeWidth="3" />{[-34, -8, 18, 42].map((a, i) => <g key={a} transform={`rotate(${a}) translate(0 10) scale(.62)`}><Key f={[C.lamp, C.white, C.coral, C.cel][i]} k={i % 3} /></g>)}</g>} /><Figure who="priya" wear="priyaIn" pose="give" mood="oh" x={226} y={332} s={0.8} flip />
      <P d="M0 284H300V300H0Z" f={C.deep} /><P d="M0 278H300V286H0Z" f={C.woodL} />
    </>
  );
}
export const G12 = { terrasse: Terrasse, clefs: Clefs };
export const PICS12 = { juin: Juin, parole: Parole, ballon: Ballon, daniel: Daniel }, STRIPS12 = { pot2: Carte, marches5: Marches5, plaque: Plaque, accueil2: Accueil };
/* ── The last page of the book: a year later, somebody waters the tree ────── */
const LASTING = plate(H, { day: true, bare: roof(286, 300, '40 0 180 146') }, st => <>
  <Sheds st={st} x={150} n={2} z={214} w={96} h={80} /><Deck st={st} w={364} z={200} wall={72} />{st.box(-14, 140, 8, 330, 8, C.ink2)}{st.box(352, 140, 8, 330, 8, C.ink2)}
  {st.plant(166, 112, 11, 0, C.coral, 2.1)}
  {st.box(50, 46, 78, 30, 60, C.woodD)}{st.box(46, 42, 86, 7, 68, C.wood, 30)}{st.who('priya', 'up', 88, 62, { wear: 'priya', y: 37, mood: 'smile', k: 1.04 })}
  {st.who('daniel', 'give', 286, 52, { flip: true, mood: 'smile', k: 1.08, hold: <g transform="translate(50 -119)"><path d="M-10 2C-12 -16 12 -18 14 0" fill="none" stroke={C.deep} strokeWidth="3.400" /><P d="M-14 2H16L13 32H-11Z" f={C.cel} /><P d="M-14 2H-7L-5 32H-11Z" f={C.deep} /><P d="M14 24L42 2L46 6L15 31Z" f={C.deep} /><P d="M38 -4L51 7L47 11L36 1Z" f={C.ink} /><L d="M48 14C52 18 55 25 56 33M44 12C47 17 49 24 49 32M52 12C58 17 62 24 63 32" s="#d8f0f2" w={1.6} dash="3 4" /></g> })}
</>);
/** Twelve bulbs, one for each room: those that are lit are yours. */
export function LastArt({ n }: { n: number }) {
  const at = Array.from({ length: 12 }, (_, i) => { const t = (i + 0.5) / 12, x = -4 + 308 * t; return [n1(x), n1(128 + 72 * t * (1 - t) + 4)] as const; });
  return (
    <>
      <LASTING /><Balloon x={236} y={92} s={0.62} r={10} tail={46} className="bu-tug" /><L d="M-6 128Q150 164 306 128" s={C.ink} w={1.3} />
      {at.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><P d="M-2 -4H2V1H-2Z" f={C.ink} />{i < n && <><circle cy="5" r="13" fill="#ffe08a" opacity=".28" /><circle cy="5" r="8.500" fill="#ffe08a" opacity=".45" /></>}<circle cy="5" r="4.600" fill={i < n ? '#fff6cf' : '#7b5a86'} /></g>)}
    </>
  );
}
