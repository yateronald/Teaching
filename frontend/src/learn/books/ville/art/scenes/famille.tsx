// Chapter 5: the wall of the portraits: Léo's family. 500 x 700.
import { C } from '../axo';
import { f } from '../clothes';
import { frameOf, man } from '../facade';
import { Around, It } from '../it';
import { CAST, WHO, type Look, type Mood } from '../people';
import { G, line } from '../solid';
import { Pigeon } from '../town';

export const FAMILY: Record<string, Look> = {
  grandpere: { ...CAST.paul, skin: '#f0bd98', top: C.leaf, glasses: true }, grandmere: WHO.mamie, pere: WHO.karim, mere: { ...WHO.ines, cut: 'shirt', top: C.coral }, oncle: { ...WHO.karim, beard: undefined, stache: '#2c2430', cut: 'shirt', top: C.sun, big: 1.12 }, tante: { ...CAST.ana, hair: 'waves', hc: '#c8602f', top: C.leaf, earring: true },
  cousin: { ...CAST.noe, hc: '#c8602f' }, cousine: CAST.mina, frere: { ...WHO.leo, hair: 'short', cut: 'shirt', top: C.sea, kid: undefined, bare: undefined }, fils: { ...WHO.leo, cut: 'stripes', top: '#ffffff', more: C.coral }, soeur: { ...CAST.mina, hair: 'tail', top: C.lilac },
};
const face = (id: string, x: number, y: number, w: number, h: number, wood: string, room: string, mood: Mood, round = false, flip = false) => { const k = FAMILY[id]; return frameOf(id, x, y, w, h, wood, room, man({ look: k, x: x + w / 2 - (flip ? -2 : 2), y: y + h * 0.5 + (k.kid ? 152 : 176), high: k.kid ? 184 : 212, mood, ...(flip ? { flip: true as const } : {}) }), round); };
export const Famille = () => G(
  <Around from={2}><path d="M0 0H500V700H0Z" className="t n" fill="#f3c9bd" /><path d={Array.from({ length: 8 }, (_, j) => Array.from({ length: 10 }, (_, i) => `M${i * 56 + (j % 2) * 28} ${96 + j * 64}q7 -12 14 0q-7 12 -14 0z`).join('')).join('')} className="t n" fill="#eeb5a6" /></Around>,
  /* The thread that goes from one to the other */
  <Around from={0}><path d="M128 210V228H300V236M128 228H96V236M218 210V228M96 366V384H64V396M96 384H168V396M328 372V384H262V396M328 384H352V396M328 384H440V396" className="o" style={{ stroke: '#d9372f', strokeWidth: 2.6 }} /></Around>,
  face('grandpere', 82, 98, 92, 104, C.wood, '#ffe9a8', 'smile'), face('grandmere', 190, 98, 92, 104, C.wood, '#cfe6f8', 'smile', false, true),
  /* Everybody, one summer */
  <It id="famille" box="312 92 176 116">{f('M314 94H486V206H314Z', C.sun)}{f('M323 103H477V197H323Z', '#bfe6f5', 't')}{f('M323 168H477V197H323Z', '#f7e2b8')}{f('M323 150H477V168H323Z', C.sea)}{(['grandpere', 'pere', 'mere', 'tante', 'oncle'] as const).map((k, i) => man({ look: FAMILY[k], x: 342 + i * 29, y: 194, high: 74, mood: 'smile' }, k))}{(['soeur', 'fils', 'cousine', 'cousin'] as const).map((k, i) => man({ look: FAMILY[k], x: 356 + i * 29, y: 196, high: 46, mood: 'laugh' }, k))}<path d="M323 103H477V197H323Z" className="o" /></It>,
  face('oncle', 14, 244, 78, 116, C.sea, '#cfe9d3', 'laugh', true), face('tante', 108, 244, 78, 116, C.sea, '#fff1c9', 'smile', true, true),
  <It id="parents" box="212 236 256 136">{f('M214 238H466V370H214Z', C.brick)}{f('M224 248H456V360H224Z', '#f7dfb4')}{line('M340 248V360')}</It>,
  face('pere', 236, 258, 92, 92, C.sun, '#cfe6f8', 'smile'), face('mere', 352, 258, 92, 92, C.sun, '#e6dcf5', 'smile', false, true),
  face('cousin', 22, 406, 82, 92, C.leaf, '#ffe9a8', 'laugh'), face('cousine', 124, 406, 82, 92, C.leaf, '#cfe6f8', 'laugh'),
  face('frere', 224, 406, 76, 92, C.lilac, '#cfe9d3', 'calm'), face('fils', 316, 402, 82, 100, C.coral, '#ffe08a', 'laugh', true), face('soeur', 414, 406, 72, 92, C.lilac, '#cfe6f8', 'smile'),
  /* The sideboard */
  <Around from={3}>{f('M0 540H500V556H0Z', C.wood, 't')}{f('M0 556H500V700H0Z', C.wood)}{line('M20 574H160V690H20ZM180 574H320V690H180ZM340 574H480V690H340Z')}</Around>,
  <Around from={6}>{f('M34 540V526H112V540Z', C.sea)}{f('M42 526V513H106V526Z', C.coral)}{f('M38 513V503H98V513Z', C.leaf)}{line('M42 526V540M50 513V526M46 503V513')}{f('M250 540C234 532 232 514 240 510H290C298 514 296 532 280 540Z', C.sun)}{f('M244 510Q252 503 262 507Q270 501 280 507L286 510Z', C.leaf)}</Around>,
  <Pigeon x={452} y={540} s={1.6} flip />,
);
