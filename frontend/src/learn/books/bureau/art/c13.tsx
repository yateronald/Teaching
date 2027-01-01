// −1. Le classeur: the archives under the street, one colour for each floor, and somebody with a lamp.
import { niche, plate, strip } from './frames';
import type { Art } from './frames';
import { HOUR, type Hour } from './hours';
import { C, mix } from './ink';
import { L, P, T } from './kit';
import type { Stage } from './stage';

const H: Hour = { ...HOUR.classeur, back: '#f1e4c8', side: '#cfae86', dado: ['#5b9b86', 70], ceil: '#6b4a35', floor: '#d8b98c', line: '#b9946a', night: '#7c86a0', half: '#c9cfd8' }, IN = 'priyaIn';
/** The colours of the drawers: the hours of the floors above them. */
export const TONES = { chercher: '#3a5f9a', arriver: '#2f7a62', ecrire: '#2472a4', telephoner: '#b4601f', reunir: '#a8475a', expliquer: '#93552a', absences: '#7a5236', tempete: '#4b4d8a', demander: '#456a9c', partir: '#8a3f6c' };
const F = Object.values(TONES);
/** A cabinet of drawers, seen from the front. */
const Cabinet = ({ st, x, z, f, n = 4, w = 52, h = 38, open }: { st: Stage; x: number; z: number; f: string; n?: number; w?: number; h?: number; open?: number }) => <>{st.box(x, z, w, n * h + 4, 50, mix(f, C.ink, 0.2))}{Array.from({ length: n }, (_, i) => <g key={i}>{open === i ? <>{st.box(x + 3, z - 34, w - 6, h - 6, 34, mix(f, '#ffffff', 0.1), i * h + 3)}<P d={st.poly([x + 7, i * h + h - 2, z - 30], [x + w - 7, i * h + h - 2, z - 30], [x + w - 7, i * h + h + 5, z - 26], [x + 7, i * h + h + 5, z - 26])} f="#fff" /></> : st.flat(x + 3, i * h + 3, w - 6, h - 4, mix(f, '#ffffff', 0.14), z - 1)}{st.flat(x + w * 0.3, i * h + h * 0.56, w * 0.4, 7, '#fff', open === i ? z - 35 : z - 2)}{st.flat(x + w * 0.38, i * h + h * 0.28, w * 0.24, 4, C.lamp, open === i ? z - 35 : z - 2)}</g>)}</>;

export const P13 = plate(H, { bulbs: [{ x: 182, y: 268, z: 90, r: 34, a: 40, f: C.coral }] }, st => <>
  {st.window(134, 286, 96, 40, 3, 1, C.ink2, { x: 90, y: 60, w: 150 })}{[0, 1, 2].map(i => <g key={i}>{st.box(136 + i * 32, 212, 28, 148, 40, mix(F[i + 7], C.ink, 0.1))}<P d={[0, 1, 2, 3].map(j => st.poly([139 + i * 32, 6 + j * 36, 211], [161 + i * 32, 6 + j * 36, 211], [161 + i * 32, 36 + j * 36, 211], [139 + i * 32, 36 + j * 36, 211])).join('')} f={mix(F[i + 7], '#ffffff', 0.16)} /></g>)}
  {[3, 2, 1, 0].map(i => <g key={i}><Side st={st} x={0} z={20 + i * 52} f={F[i]} w={76} /><Side st={st} x={288} z={20 + i * 52} f={F[i + 3]} w={76} right open={i === 1} /></g>)}
  {st.who('priya', 'read', 168, 74, { wear: IN, mood: 'smile', has: 'paper', k: 1.06 })}{st.carton(100, 60, 46, 34, 40, 0)}{st.g(122, 34, 70, <P d="M-14 0V-16H-8V-20H4V-14H12V0Z" f="#fff" />)}{st.plant(236, 60, 1, 0, C.coral, 1.1)}
</>);
/** Cabinets along a wall of the aisle: one sees their side, and their drawers in perspective. */
function Side({ st, x, z, f, w, right, open }: { st: Stage; x: number; z: number; f: string; w: number; right?: boolean; open?: boolean }) {
  const a = right ? x : x + w, d = 46, dark = mix(f, C.ink, 0.12), face = (y: number, hh: number, p: number, q: number, o = 0) => st.poly([a - o, y, z + p], [a - o, y, z + q], [a - o, y + hh, z + q], [a - o, y + hh, z + p]);
  return <>{st.box(x, z, w, 172, d, mix(f, C.ink, 0.34))}<P d={face(0, 172, 0, d)} f={dark} /><P d={[0, 1, 2, 3].map(j => face(6 + j * 41, 36, 4, d - 4)).join('')} f={mix(f, '#ffffff', 0.16)} /><P d={[0, 1, 2, 3].map(j => face(26 + j * 41, 9, 14, d - 14)).join('')} f="#fff" /><P d={[0, 1, 2, 3].map(j => face(14 + j * 41, 4, 18, d - 18)).join('')} f={C.lamp} />{open && <>{st.box(a - 40, z + 5, 40, 30, d - 10, mix(f, '#ffffff', 0.05), 92)}{st.box(a - 34, z + 12, 30, 9, d - 24, '#ffffff', 122)}</>}</>;
}
const Cave: Art = strip(H, { bulbs: [{ x: 130, y: 164, z: 70, r: 22, f: C.coral }, { x: 380, y: 164, z: 70, r: 22, f: C.coral }, { x: 630, y: 164, z: 70, r: 22, f: C.coral }] }, st => <>
  {Array.from({ length: 13 }, (_, i) => <g key={i}><Cabinet st={st} x={14 + i * 57} z={118} f={F[(i * 3) % 10]} n={4} w={54} h={34} open={i === 6 ? 2 : undefined} /></g>)}
  {st.who('priya', 'read', 330, 50, { wear: IN, mood: 'smile', has: 'paper' })}{st.who('theo', 'carry', 560, 50, { flip: true, mood: 'oh', has: 'box' })}{st.who('daniel', 'wait', 196, 50, { mood: 'smile' })}
</>);
const flag = (x: number, y: number, f: string[], up?: boolean) => <g transform={`translate(${x} ${y})`}>{f.map((c, i) => <path key={i} d={up ? `M0 ${i * 12}H54V${i * 12 + 12}H0Z` : `M${i * 18} 0H${i * 18 + 18}V36H${i * 18}Z`} fill={c} />)}</g>;
export const N13: Record<string, Art> = {
  'classeur-tiroir': niche(H, { day: true }, st => <><Cabinet st={st} x={120} z={80} f={F[1]} open={2} /><Cabinet st={st} x={176} z={80} f={F[4]} /><Cabinet st={st} x={232} z={80} f={F[3]} />{st.who('priya', 'point', 78, 44, { wear: IN, mood: 'smile' })}</>),
  'classeur-quebec': niche(HOUR.bilan, { day: true }, st => <>{st.window(96, 78, 120, 96, 2, 2, C.ink2, { x: 40, w: 140 })}{st.who('odette', 'phone', 74, 46, { mood: 'smile' })}{st.who('luc', 'phone', 238, 46, { flip: true, mood: 'talk' })}{st.on(142, 164, <L d="M-20 40Q12 20 46 40" s={C.coral} w={3} />, 60)}</>),
  'classeur-france': niche(HOUR.courriels, { day: true }, st => <>{st.on(60, 180, <><P d="M-3 -3H193V117H-3Z" f={C.woodD} /><P d="M0 0H190V114H0Z" f="#fff" />{flag(18, 20, ['#2b4d86', '#ffffff', '#d9483b'])}{flag(118, 20, ['#2b4d86', '#ffffff', '#2b4d86'])}<path d="M18 20H72V56H18ZM118 20H172V56H118Z" fill="none" stroke="#c4cfd8" strokeWidth="1.400" /><T x={45} y={88} size={22}>mail</T><T x={145} y={88} size={22}>courriel</T></>)}{st.who('lin', 'point', 34, 50, { mood: 'smile' })}</>),
};
export const STRIPS13 = { cave: Cave };
