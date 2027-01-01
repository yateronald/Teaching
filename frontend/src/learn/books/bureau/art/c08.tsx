// 8. Comment ça marche: the workshop in October, a furnace, glass, brass and sparks.
import type { ReactNode } from 'react';
import { Figure } from './figures';
import { great, niche, plate, scene, strip, type Art } from './frames';
import { Small } from './hands';
import { HOUR } from './hours';
import { C, mix, n1, seeded } from './ink';
import { L, P, T } from './kit';
import type { Stage } from './stage';

const H = HOUR.expliquer, DAY = { ...H, night: undefined, half: undefined }, IN = 'priyaIn', BRICK = '#8a4630', FIRE = '#ff9d2e';
/** The mouth of the furnace, its foot at 0: 150 wide, 170 high, in centimetres. */
export const Four = ({ hot = true }: { hot?: boolean }) => <><P d="M-75 0H75V-170H-75Z" f={BRICK} /><P d="M-75 0H-48V-170H-75Z" f="#6d3423" /><L d={Array.from({ length: 9 }, (_, i) => `M-75 ${-18 - i * 18}H75${Array.from({ length: 5 }, (_, k) => `M${-60 + k * 30 + (i % 2) * 15} ${-i * 18}v-18`).join('')}`).join('')} s="#6d3423" w={1.6} /><P d="M-82 -170H82V-182H-82Z" f={C.ink2} /><path d="M-44 -40V-88A44 40 0 0 1 44 -88V-40Z" fill={C.ink} />{hot ? <><path d="M-37 -44V-86A37 34 0 0 1 37 -86V-44Z" fill={C.coral} /><path d="M-29 -44V-82A29 27 0 0 1 29 -82V-44Z" fill={FIRE} /><path d="M-20 -44V-78A20 19 0 0 1 20 -78V-44Z" fill={C.lamp} /><path d="M-11 -44V-72A11 11 0 0 1 11 -72V-44Z" fill="#fff4c9" /></> : null}<P d="M-52 -36H52V-44H-52Z" f="#b9c3bd" /></>;
/** Sparks: small squares that fly. */
export const Sparks = ({ x, y, n = 26, r = 60, seed = 5, up = 1 }: { x: number; y: number; n?: number; r?: number; seed?: number; up?: number }) => { const q = seeded(seed), one = (k: number) => Array.from({ length: k }, () => { const a = q() * Math.PI, d = r * (0.2 + q() * 0.8), s = n1(0.7 + q() * 1.3); return `M${n1(x + Math.cos(a) * d)} ${n1(y - Math.sin(a) * d * up)}h${s}v${s}h${-s}Z`; }).join(''); return <g className="bu-sparks"><path d={one(n)} fill={C.lamp} /><path d={one(Math.round(n / 2))} fill="#fff4c9" /><path d={one(Math.round(n / 3))} fill={C.coral} /></g>; };
/** The pipe of a glassblower and what is at its end, from the mouth. */
const Pipe = ({ r = 34, s = 17, f = FIRE, len = 62 }: { r?: number; s?: number; f?: string; len?: number }) => <g transform={`translate(20 -146) rotate(${r})`}><P d={`M0 -1.700H${len}V1.700H0Z`} f={C.ink} /><circle cx={len + s * 0.86} r={s} fill={f} /><circle cx={len + s * 0.86} r={s * 0.66} fill={C.lamp} /><circle cx={len + s * 0.7} cy={-s * 0.3} r={s * 0.26} fill="#fff4c9" /></g>;
const SHADES = [C.lamp, C.coral, C.cel, C.lampL, C.deep, C.coralL, '#fff'];
/** A shelf of shades of glass: from `x`, its boards at each of `ys`. */
const Rack = ({ st, x, w, z, ys, seed = 2 }: { st: Stage; x: number; w: number; z: number; ys: number[]; seed?: number }) => <>{ys.map((y, r) => <g key={y}>{st.box(x, z, w, 4, 26, C.woodD, y)}{Array.from({ length: Math.floor(w / 27) }, (_, i) => <g key={i}>{st.g(x + 15 + i * 27, y + 4, z + 8, <><path d="M-11 0C-11 -14 -6 -19 0 -19S11 -14 11 0Z" fill={SHADES[(i * 3 + r * 2 + seed) % 7]} /><path d="M-11 0C-11 -14 -6 -19 0 -19C-4 -16 -6 -10 -6 0Z" fill={mix(SHADES[(i * 3 + r * 2 + seed) % 7], C.ink, 0.22)} /></>)}</g>)}</g>)}{st.box(x, z, 4, ys[ys.length - 1] + 4, 26, C.woodD)}{st.box(x + w - 4, z, 4, ys[ys.length - 1] + 4, 26, C.woodD)}</>;

export const P8 = plate(H, { bulbs: [{ x: 86, y: 80, z: 118, r: 38, a: 74, ghost: true }, { x: 250, y: 262, z: 96, r: 28, f: C.coral }] }, st => <>
  {st.window(216, 214, 100, 90, 2, 1, C.ink2, { x: 130, y: 10, w: 100 })}{st.balloon(232, 262, 262, 0.6, 24)}
  <Rack st={st} x={214} w={116} z={206} ys={[56, 104, 152]} />{st.g(86, 0, 150, <Four />, 1.25)}{st.box(46, 158, 80, 150, 60, C.ink2, 222)}
  {st.who('karim', 'blow', 158, 58, { wear: 'forge', flip: true, mood: 'calm', k: 1.16, hold: <Pipe r={36} s={19} len={52} /> })}
  {st.who('priya', 'cup', 276, 40, { wear: IN, flip: true, mood: 'oh', k: 1.1, has: 'helmet' })}
</>);

/* ── The scenes ───────────────────────────────────────────────────────────── */
const FourScene = scene(H, { bulbs: [{ x: 100, y: 76, z: 120, r: 40, a: 76, ghost: true }, { x: 372, y: 196, z: 90, r: 24, f: C.coral }] }, st => <>
  <Rack st={st} x={410} w={106} z={176} ys={[54, 100, 146]} seed={4} />{st.g(100, 0, 150, <Four />, 1.05)}{st.box(64, 156, 70, 100, 60, C.ink2, 190)}
  {st.table(270, 80, 120, 60, C.woodD, '#74472f')}{st.g(300, 74, 100, <Small f={C.lamp} on={false} />, 1.1)}{st.g(334, 74, 96, <path d="M-14 0C-14 -18 -7 -24 0 -24S14 -18 14 0Z" fill={C.cel1} />)}
  {st.who('karim', 'blow', 196, 50, { wear: 'forge', flip: true, mood: 'calm', hold: <Pipe r={38} s={16} len={44} /> })}{st.who('priya', 'think', 262, 44, { wear: IN, flip: true, mood: 'oh' })}
</>);
/** A stand at a fair: a lamp that does not come on, and thirty people. */
const Salon = scene({ ...DAY, back: '#fbe3b4', side: '#f0c98a', dado: ['#c9663d', 60], ceil: '#fff0cf' }, { day: true }, st => <>
  {st.flat(60, 60, 400, 150, C.ink2)}{st.text(260, 184, 219, 26, 'Lampes Verrier', C.lampL)}{[84, 118, 402, 436].map((x, i) => <g key={x}>{st.on(x, 214, <><P d="M-0.700 0H0.700V16H-0.700Z" /><path d="M-13 28C-13 18 -7 14 0 14S13 18 13 28Z" fill={[C.coral, C.lamp, C.cel, C.coral][i]} /><ellipse cy="28" rx="13" ry="2.400" fill={C.lampL} /></>)}</g>)}
  {st.box(130, 96, 260, 24, 100, C.woodL)}{st.box(232, 116, 60, 66, 40, C.coral, 24)}{st.lamp(262, 130, 90, C.lamp, false, 1.5)}
  {st.who('priya', 'shrug', 172, 130, { y: 24, k: 0.92, wear: IN, mood: 'worry' })}{st.who('karim', 'point', 356, 130, { y: 24, k: 0.92, flip: true, mood: 'smirk', hold: <path d="M46 -146C60 -120 40 -90 58 -62" stroke={C.ink} strokeWidth="2.600" fill="none" /> })}
  {(['bruno', 'lin', 'vasseur', 'agnes', 'theo', 'awa', 'luc'] as const).map((w, i) => <g key={w}>{st.who(w, i === 2 ? 'folded' : 'stand', 36 + i * 75, 14 + (i % 2) * 14, { half: true, y: -98, flip: i > 3, mood: i === 2 ? 'stern' : 'calm' })}</g>)}
</>);

/* ── Across the lessons ───────────────────────────────────────────────────── */
/** The seven pieces of a lamp, `on` or not, drawn around 0 0 at the size of a hand (60 high). */
export const PIECE: Record<string, ReactNode> = {
  pied: <><path d="M-24 8C-24 0 -10 -3 0 -3S24 0 24 8Z" fill={C.ink2} /><P d="M-24 8H24V13H-24Z" f={C.ink} /><P d="M-4 -9H4V-2H-4Z" f={C.lamp} /></>,
  tige: <><P d="M-3 -30H3V30H-3Z" f="#d9a441" /><P d="M-3 -30H-1V30H-3Z" f="#a8782a" /><P d="M-5 -34H5V-29H-5ZM-5 29H5V34H-5Z" f={C.ink2} /></>,
  cable: <><path d="M-26 6C-26 -20 6 -20 6 0S-18 18 -18 2S20 -22 26 -8" fill="none" stroke={C.ink} strokeWidth="3.400" strokeLinecap="round" /><P d="M22 -18H34V-4H22Z" f="#fff" /><P d="M24 -23H26V-18H24ZM30 -23H32V-18H30Z" f="#8b9a97" /></>,
  douille: <><P d="M-10 -4H10V16H-10Z" f="#d9a441" /><P d="M-10 -4H-4V16H-10Z" f="#a8782a" /><P d="M-13 -12H13V-3H-13Z" f="#fff" /><L d="M-10 2H10M-10 7H10M-10 12H10" s="#a8782a" w={1.4} /></>,
  ampoule: <><path d="M-6 10C-6 2 -17 -2 -17 -14A17 17 0 0 1 17 -14C17 -2 6 2 6 10Z" fill="#fff4c9" /><path d="M-6 10C-6 2 -17 -2 -17 -14A17 17 0 0 1 -4 -30C-10 -20 -8 -4 0 10Z" fill="#f3dc94" /><P d="M-6 10H6V20H-6Z" f="#b9c3bd" /><L d="M-6 13H6M-6 17H6" s="#7d8b86" w={1.3} /></>,
  abat: <><path d="M-30 14C-30 -14 -15 -24 0 -24S30 -14 30 14Z" fill={C.coral} /><path d="M-30 14C-30 -14 -15 -24 0 -24C-11 -18 -16 -6 -16 14Z" fill={C.coralD} /><P d="M-4 -30H4V-23H-4Z" f={C.ink2} /></>,
  bouton: <><rect x="-15" y="-9" width="30" height="18" rx="9" fill="#fff" stroke={C.ink} strokeWidth="2.400" /><circle cx="6.500" r="6" fill={C.deep} /><path d="M-34 0H-15M15 0H34" stroke={C.ink} strokeWidth="3" /></>,
};
const Pieces = strip(DAY, { day: true }, st => <>
  {st.box(20, 60, 720, 60, 60, C.woodD)}{st.box(12, 54, 736, 8, 72, C.woodL, 60)}
  {([['pied', 'le pied', 62], ['tige', 'la tige', 152], ['cable', 'le câble', 246], ['bouton', 'l’interrupteur', 366], ['douille', 'la douille', 488], ['ampoule', 'l’ampoule', 592], ['abat', 'l’abat-jour', 696]] as [string, string, number][]).map(([k, name, x], i) => <g key={k}>{st.g(x, 100, 80, PIECE[k], 1.12)}{st.text(x, i % 2 ? 20 : 164, 80, 29, name, i % 2 ? C.lampL : C.ink)}</g>)}
</>);
/** Théo changes a bulb, in four steps. */
const Ampoule = strip(DAY, { day: true }, st => {
  const hang = (x: number, on: boolean) => st.on(x, 196, <><P d="M-0.800 0H0.800V14H-0.800Z" /><path d="M-15 28C-15 18 -8 13 0 13S15 18 15 28Z" fill={C.dusk} />{on && <><P d="M-15 28H15L44 150H-44Z" f={C.lampL} o={0.42} /><ellipse cy="29" rx="13" ry="3" fill="#fff4c9" /></>}</>, 50);
  return <>{hang(110, false)}{hang(290, false)}{hang(476, false)}{hang(660, true)}{st.who('theo', 'think', 80, 50, { mood: 'calm' })}{st.chair(276, 50, 1, C.coral)}{st.who('theo', 'lean', 220, 50, { mood: 'calm' })}{st.chair(462, 50, 1, C.coral)}{st.who('theo', 'up', 456, 50, { y: 46, k: 0.86, mood: 'worry' })}{st.who('theo', 'folded', 650, 50, { mood: 'smile' })}<L d={[[136, 176], [326, 366], [520, 580]].map(([a, b]) => st.line([a, 96, 50], [b, 96, 50]) + st.line([b - 9, 103, 50], [b, 96, 50], [b - 9, 89, 50])).join('')} s="#fff" w={2.4} /></>;
});
/** A chart made of lamps. */
const Barres = strip(DAY, { day: true }, st => <>
  {st.flat(214, 16, 470, 4, C.ink2, 80)}{[2, 3, 3, 5, 6].map((n, i) => <g key={i}>{Array.from({ length: n }, (_, k) => <g key={k}>{st.box(236 + i * 90, 80, 54, 23, 24, [C.cel, C.lamp, C.coral, C.deep, C.coralD][i], 20 + k * 25)}{st.g(263 + i * 90, 24 + k * 25, 79, <path d="M-9 12C-9 3 -5 0 0 0S9 3 9 12Z" fill="#fff" opacity=".8" />)}</g>)}</g>)}
  {st.who('priya', 'point', 130, 50, { wear: IN, mood: 'smile' })}{st.plant(720, 80, 5, 0, C.coral, 1.2)}
</>);
const Scene8 = strip({ ...DAY, back: '#fbe3b4' }, { day: true }, st => <>
  {st.box(60, 70, 250, 20, 90, C.woodL)}{st.on(190, 186, <><P d="M0 0H110V78H0Z" f="#fff" /><path d="M10 62L36 44L60 50L98 16" fill="none" stroke={C.coral} strokeWidth="5" /></>)}{st.who('priya', 'speak', 130, 100, { y: 20, wear: IN, mood: 'smile' })}
  {(['agnes', 'luc', 'lin', 'vasseur', 'awa', 'theo'] as const).map((w, i) => <g key={w}>{st.chair(390 + i * 62, 50 + (i % 2) * 40, -1, i % 2 ? C.coral : C.cel)}{st.who(w, i === 3 ? 'listen' : i === 4 ? 'ask' : 'sit', 392 + i * 62, 50 + (i % 2) * 40, { flip: true, mood: i === 3 ? 'stern' : 'smile' })}</g>)}
</>);

/* ── Over the exercises ───────────────────────────────────────────────────── */
export const N8: Record<string, Art> = {
  'expliquer-objet': niche(DAY, { day: true }, st => <>{st.box(140, 60, 130, 70, 46, C.woodD)}{st.g(170, 74, 80, PIECE.ampoule)}{st.g(234, 84, 80, PIECE.abat)}{st.who('karim', 'point', 84, 46, { wear: 'forge', mood: 'smile' })}</>),
  'expliquer-etapes': niche(DAY, { day: true }, st => <>{st.g(238, 0, 100, <Four />, 0.8)}{st.who('karim', 'blow', 106, 46, { wear: 'forge', hold: <Pipe r={30} s={15} len={44} /> })}</>),
  'expliquer-notice': niche(DAY, { day: true }, st => <>{st.on(206, 176, <><P d="M-0.800 0H0.800V26H-0.800Z" /><path d="M-17 42C-17 30 -9 25 0 25S17 30 17 42Z" fill={C.dusk} /></>, 50)}{st.chair(206, 50, 1, C.coral)}{st.who('theo', 'up', 200, 50, { y: 46, k: 0.8, mood: 'worry' })}{st.who('solene', 'folded', 84, 46, { mood: 'stern' })}</>),
  'expliquer-chiffres': niche(DAY, { day: true }, st => <>{[40, 66, 92, 130].map((h, i) => <g key={h}>{st.box(150 + i * 34, 70, 24, h, 24, [C.cel, C.lamp, C.coral, C.deep][i])}</g>)}{st.who('priya', 'point', 88, 46, { wear: IN, mood: 'smile' })}</>),
  'expliquer-courbe': niche(DAY, { day: true }, st => <><path d={st.poly([10, 0, 120], [90, 60, 120], [130, 44, 120], [220, 150, 120], [310, 60, 120], [310, 0, 120])} fill={C.coral} /><path d={st.poly([198, 124, 119], [220, 150, 119], [240, 131, 119], [220, 136, 119])} fill="#fff" />{st.who('theo', 'walk', 110, 46, { mood: 'worry', k: 0.8 })}</>),
  'expliquer-emploi': niche(DAY, { day: true }, st => <>{st.box(170, 60, 90, 66, 46, C.woodD)}{st.g(214, 66, 76, <Small f={C.lamp} on />, 1.6)}{st.who('priya', 'give', 98, 46, { wear: IN, mood: 'calm' })}</>),
  'expliquer-presenter': niche({ ...DAY, back: '#fbe3b4' }, { day: true }, st => <>{st.box(20, 60, 140, 22, 60, C.woodL)}{st.who('priya', 'speak', 84, 80, { y: 22, wear: IN, mood: 'talk' })}{st.chair(238, 50, -1, C.coral)}{st.who('agnes', 'ask', 240, 50, { flip: true, mood: 'smile' })}</>),
  'expliquer-ecrire': niche(DAY, { day: true }, st => <><Rack st={st} x={170} w={116} z={90} ys={[40, 84, 128]} />{st.who('priya', 'read', 98, 46, { wear: IN, has: 'clip' })}</>),
};

/* ── From sand to light, over two pages ───────────────────────────────────── */
const Etapes: Art = great(H, { bulbs: [{ x: 74, y: 84, z: 150, r: 40, a: 74, ghost: true }, { x: 268, y: 276, z: 110, r: 30, f: C.coral }, { x: 470, y: 276, z: 110, r: 30, f: C.dusk }, { x: 680, y: 276, z: 110, r: 30, f: C.coral }] }, st => <>
  {st.window(330, 176, 190, 120, 3, 2, C.ink2, { x: 40, y: 10, w: 180 })}{st.flat(560, 200, 200, 70, C.woodD)}{Array.from({ length: 6 }, (_, i) => <g key={i}>{st.g(578 + i * 32, 212 + (i % 2) * 18, 258, <P d={['M-2 0H2V34H-2ZM-7 34H7V44H-7Z', 'M-3 0H3V30L8 44H-8L-3 30Z', 'M-2 0H2V40H10V44H-10V40H-2Z'][i % 3]} f="#d9b98f" />)}</g>)}
  {st.g(74, 0, 190, <Four />, 1.3)}{st.box(34, 196, 80, 180, 60, C.ink2, 236)}
  {st.who('karim', 'give', 150, 90, { wear: 'forge', flip: true, mood: 'calm', k: 1.1, hold: <g transform="translate(40 -118) rotate(8)"><P d="M-20 -1.700H52V1.700H-20Z" f={C.ink} /><circle cx="58" r="9" fill={FIRE} /></g> })}
  {st.who('luc', 'blow', 228, 56, { wear: 'forge', mood: 'calm', k: 1.12, hold: <Pipe r={-6} s={20} len={42} /> })}
  {st.box(322, 176, 170, 84, 70, '#6b7f7a')}{st.flat(334, 20, 146, 50, C.ink, 175)}{[352, 388, 424, 460].map((x, i) => <g key={x}>{st.g(x, 22, 174, <path d="M-14 0C-14 -20 -7 -28 0 -28S14 -20 14 0Z" fill={[C.coral, C.lamp, C.cel1, C.coralL][i]} />)}{st.g(x, 84, 190, <path d="M-14 0C-14 -20 -7 -28 0 -28S14 -20 14 0Z" fill={[C.cel, C.coral, C.lamp, C.cel1][i]} />)}</g>)}
  {st.box(410, 60, 70, 66, 44, C.woodD)}{st.g(424, 92, 80, <><circle r="24" fill="#9aa8a3" /><circle r="24" fill="none" stroke={C.ink} strokeWidth="3" /><circle r="5" fill={C.ink} /></>)}{st.who('awa', 'push', 366, 58, { wear: 'forge', mood: 'calm', k: 1.1, hold: <path d="M36 -116C36 -132 42 -138 49 -138S62 -132 62 -116Z" fill={C.coral} transform="translate(0 8)" /> })}
  {st.table(530, 74, 250, 66, C.woodD, '#74472f')}{st.g(566, 74, 104, <Small f={C.cel} on={false} />, 1.25)}{st.g(640, 74, 104, <Small f={C.lamp} on />, 1.45)}{st.who('priya', 'lean', 508, 58, { wear: IN, mood: 'calm', k: 1.1, has: 'bulb' })}{st.who('theo', 'point', 604, 152, { mood: 'smile', k: 1.1 })}
  {st.carton(700, 44, 56, 40, 40)}{st.carton(706, 100, 50, 36, 40, 74, C.woodL)}{st.who('bruno', 'carry', 676, 40, { mood: 'calm', k: 1.1, hold: <g transform="translate(32 -104)"><Small f={C.coral} on={false} s={0.9} /></g> })}
</>);
/* ── The year of the lamps, as a mountain: 300 × 300 ──────────────────────── */
export function Courbe() {
  const v = [90, 90, 120, 150, 150, 110, 70, 60, 110, 160, 210, 250], X = (i: number) => 22 + i * 22.4, Y = (q: number) => 276 - q * 0.76, line = v.map((q, i) => `${n1(X(i))} ${n1(Y(q))}`).join('L');
  return (
    <>
      {['#f0a94c', '#f6bd62', '#fad07e', '#fde2a4'].map((f, i) => <P key={f} d={`M0 ${i * 58}H300V300H0Z`} f={f} />)}<circle cx="66" cy="66" r="24" fill="#fff4c9" />
      <path d="M0 220L40 176L74 200L130 140L176 190L226 128L300 200V300H0Z" fill="#e59a4b" opacity=".7" />
      <L d={[1, 2, 3, 4, 5].map(i => `M0 ${Y(i * 50)}H300`).join('')} s="#b9683a" w={0.8} dash="2 5" />{[50, 100, 150, 200, 250].map(q => <T key={q} x={4} y={Y(q) - 3} size={9} at="start" f="#8a4630">{q}</T>)}
      <path d={`M0 ${Y(90)}L${line}L300 ${Y(240)}V300H0Z`} fill={C.coral} /><path d={`M${X(2)} ${Y(120)}L${X(3)} ${Y(150)}L${X(4)} ${Y(150)}L${X(3.4)} ${Y(100)}L${X(2.6)} 280H${X(1)}ZM${X(8)} ${Y(110)}L${line.split('L').slice(8).join('L')}L${X(10.6)} ${Y(170)}L${X(10)} ${Y(90)}L${X(9)} 280H${X(7.4)}Z`} fill={C.coralD} opacity=".55" />
      <path d={`M${X(10.2)} ${Y(218)}L${X(11)} ${Y(250)}L300 ${Y(240)}V${Y(214)}L${X(11.2)} ${Y(226)}L${X(10.8)} ${Y(208)}L${X(10.5)} ${Y(222)}Z`} fill="#fff" />
      <L d={`M0 ${Y(90)}L${line}L300 ${Y(240)}`} s={C.ink} w={3.4} />{v.map((q, i) => <circle key={i} cx={X(i)} cy={Y(q)} r="4" fill={C.lamp} stroke={C.ink} strokeWidth="1.800" />)}
      <P d="M0 280H300V300H0Z" />{[...'JFMAMJJASOND'].map((m, i) => <T key={i} x={X(i)} y={294} size={11} f="#fff">{m}</T>)}
      <Figure who="solene" pose="note" mood="calm" x={X(0) + 6} y={Y(90) + 14} s={0.3} /><Figure who="lin" pose="walk" mood="smile" x={X(2) + 5} y={Y(120) - 7} s={0.3} /><Figure who="bruno" pose="run" mood="oh" x={X(5) + 5} y={Y(110) - 2} s={0.3} />
      <Figure who="odette" pose="stand" mood="calm" x={X(7)} y={Y(60) - 2} s={0.31} /><Figure who="priya" wear="priyaIn" pose="push" mood="calm" x={X(9) - 6} y={Y(160) + 4} s={0.31} /><Figure who="theo" pose="toast" mood="laugh" x={X(11) - 6} y={Y(250) + 2} s={0.31} hold={<><P d="M39 -210H42V-140H39Z" f={C.ink} /><P d="M42 -210H86L76 -196L86 -182H42Z" f={C.lamp} /></>} />
    </>
  );
}
export const G8 = { etapes: Etapes, courbe: Courbe };
export const PICS8 = { four: FourScene, salon: Salon }, STRIPS8 = { pieces: Pieces, ampoule: Ampoule, barres: Barres, estrade: Scene8 };
