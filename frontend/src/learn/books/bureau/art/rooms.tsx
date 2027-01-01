// The twelve rooms of the building, one for each chapter, and what is under them. A room is 240 wide and
// 76 high; the lift is on its right (even numbers of the list) or on its left. All of them go to the same
// vanishing point: the reader stands in front of the third floor.
import { Fragment, type ReactNode } from 'react';
import { TONES } from './c13';
import { HOUR, type Hour } from './hours';
import { C, mix } from './ink';
import { At, Balloon, Boards, Box, Dusk, L, P, Pendant, Plant, T, Tiles, Walls, type Room } from './kit';
import { Mini, type MiniProps } from './mini';
import { space, type Lamp, type Space } from './space';

export const RW = 240, RH = 76;
const Z = 64, K = 0.29;
const room: Room = { x0: 0, x1: RW, y0: 0, y1: RH, z: Z };
interface Look { lamps: [x: number, y: number, z: number, r: number, kind?: 'dome' | 'cone' | 'globe' | 'drum', f?: string][]; tiles?: number; boards?: number; art: (s: Space, who: (p: Omit<MiniProps, 's' | 'y'> & { z?: number; up?: number }) => ReactNode, h: Hour) => ReactNode }
const wall = (s: Space, x: number, y: number, w: number, h: number, f: string, z = Z) => <P d={s.poly([x, y, z], [x + w, y, z], [x + w, y + h, z], [x, y + h, z])} f={f} />;
/** A table: its top and its legs. */
const Table = ({ s, x, w, z = 14, d = 22, h = 20.5, f = C.wood, leg = C.ink2, panel }: { s: Space; x: number; w: number; z?: number; d?: number; h?: number; f?: string; leg?: string; /** Its front is closed: people sit behind it. */ panel?: string }) => <>{[[x + 3, z + d - 2], [x + w - 5, z + d - 2]].map(([a, c]) => <Box key={a} s={s} at={[a, RH, c]} w={2} h={h - 2} d={2} f={mix(leg, C.ink, 0.3)} />)}{[x + 3, x + w - 5].map(a => <Box key={a} s={s} at={[a, RH, z + 1]} w={2} h={h - 2} d={2} f={leg} />)}{panel && <Box s={s} at={[x + 5, RH - 4, z + 2]} w={w - 10} h={h - 5} d={2} f={panel} />}<Box s={s} at={[x, RH - h + 2.4, z]} w={w} h={2.4} d={d} f={f} /></>;
const Chair = ({ s, x, z = 14, back, f = C.dusk }: { s: Space; x: number; z?: number; back: 1 | -1; f?: string }) => <><Box s={s} at={[x + 1, RH, z + 1]} w={1.4} h={12} d={1.4} f={C.ink2} /><Box s={s} at={[x + 12, RH, z + 1]} w={1.4} h={12} d={1.4} f={C.ink2} /><Box s={s} at={[x, RH - 11.4, z]} w={14} h={2.2} d={12} f={f} /><Box s={s} at={[back < 0 ? x : x + 11.8, RH - 12, z]} w={2.2} h={15} d={12} f={f} /></>;
const Screen = ({ s, x, y, z = 24, w = 17, h = 11, f = C.cel1 }: { s: Space; x: number; y: number; z?: number; w?: number; h?: number; f?: string }) => <><Box s={s} at={[x + w / 2 - 1.5, y, z + 1]} w={3} h={5} d={2} f={C.ink2} /><Box s={s} at={[x, y - 3.5, z]} w={w} h={h} d={1.6} f={C.ink} /><P d={s.poly([x + 1, y - 2.5 - h, z], [x + w - 1, y - 2.5 - h, z], [x + w - 1, y - 5, z], [x + 1, y - 5, z])} f={f} /></>;
const Window = ({ s, x, y = 12, w, h = 34, n = 3, at }: { s: Space; x: number; y?: number; w: number; h?: number; n?: number; at: Hour }) => <>{wall(s, x - 2, y - 2, w + 4, h + 4, C.ink2)}{wall(s, x, y, w, h, at.sky[0])}{wall(s, x, y + h * 0.36, w, h * 0.64, at.sky[at.sky.length - 1])}{wall(s, x, y + h * 0.66, w, h * 0.34, at.town)}<L d={Array.from({ length: n - 1 }, (_, i) => s.line([x + (w / n) * (i + 1), y, Z], [x + (w / n) * (i + 1), y + h, Z])).join('') + s.line([x, y + h * 0.4, Z], [x + w, y + h * 0.4, Z])} s={C.ink2} w={0.9} cap="butt" /></>;
const Number = ({ s, x, n, h, y = RH - 4, z = 60 }: { s: Space; x: number; n: string; h: Hour; y?: number; z?: number }) => { const [a, b] = s.at(x, y, Z); return <T x={a} y={b} size={z} f={mix(h.back, h.dado?.[0] ?? C.ink, 0.5)} sp="-.05em">{n}</T>; };
const Door = ({ s, x, f = C.deep }: { s: Space; x: number; f?: string }) => <>{wall(s, x - 2, 14, 32, RH - 14, C.ink2)}{wall(s, x, 16, 28, RH - 16, f)}{wall(s, x + 3, 20, 22, 20, mix(f, '#ffffff', 0.3))}{wall(s, x + 22, 46, 3, 4, C.lampL)}</>;

const ROOMS: Look[] = [
  { tiles: 13, lamps: [[60, 18, 28, 8], [122, 19, 34, 8], [192, 18, 28, 8]], art: (s, who, h) => <>
    <Number s={s} x={112} n="1" h={h} /><Door s={s} x={18} f={C.dusk} />{who({ who: 'echarpe', pose: 'stand', x: 70, z: 50 })}{who({ who: 'casque', pose: 'wait', x: 88, z: 52, flip: true })}
    <L d={s.line([132, RH, 30], [139, 38, 36]) + s.line([152, RH, 30], [146, 38, 36]) + s.line([134, 62, 31], [150, 62, 31]) + s.line([135.500, 53, 33], [149.500, 53, 33])} s={C.woodD} w={1.2} />{who({ who: 'karim', pose: 'up', x: 140, z: 32, up: 17 })}
    {who({ who: 'odette', pose: 'lean', x: 214, z: 40, flip: true, half: true })}<Box s={s} at={[176, RH, 22]} w={58} h={25} d={14} f={C.deep} top={C.woodL} /><P d={Array.from({ length: 8 }, (_, i) => s.poly([179 + i * 7, 72, 22], [181.500 + i * 7, 72, 22], [181.500 + i * 7, 54, 22], [179 + i * 7, 54, 22])).join('')} f={C.dusk} /><Box s={s} at={[174, 51.500, 21]} w={62} h={2} d={17} f={C.wood} /><At x={s.at(186, 49.500, 26)[0]} y={s.at(186, 49.500, 26)[1]} s={0.42}><Plant age={0} /></At></> },
  { boards: 14, lamps: [[58, 16, 26, 7, 'cone'], [176, 16, 28, 7, 'cone']], art: (s, who, h) => <>
    <Number s={s} x={150} n="2" h={h} /><g>{wall(s, 14, 10, 84, 40, C.wood)}{Array.from({ length: 24 }, (_, i) => <Fragment key={i}>{wall(s, 16 + (i % 8) * 10.300, 12 + Math.floor(i / 8) * 13, 8.600, 11, i % 5 === 2 ? C.white : C.woodD)}</Fragment>)}</g>{who({ who: 'odette', pose: 'point', x: 80, z: 40, flip: true })}
    <Box s={s} at={[120, RH, 34]} w={48} h={32} d={20} f={C.white} top={C.cream} side={C.sand} /><Box s={s} at={[118, 45, 32]} w={52} h={7} d={22} f={C.dusk} /><Box s={s} at={[166, 58, 30]} w={14} h={1.6} d={14} f={C.cream} />{wall(s, 124, 52, 20, 3, C.lampL, 34)}{who({ who: 'priya', pose: 'carry', x: 196, z: 28, flip: true })}<Box s={s} at={[206, RH, 46]} w={24} h={14} d={12} f={C.wood} /><Box s={s} at={[210, 62, 46]} w={16} h={11} d={10} f={C.woodL} /></> },
  { boards: 16, lamps: [[122, 19, 26, 11, 'cone', C.coral]], art: (s, who, h) => <>
    <Window s={s} x={14} w={58} at={h} /><Number s={s} x={196} n="3" h={h} /><Chair s={s} x={80} back={-1} /><Chair s={s} x={154} back={1} />{who({ who: 'priya', pose: 'sit', x: 86, z: 18, wear: 'priyaIn' })}{who({ who: 'helene', pose: 'sit', x: 162, z: 18, flip: true })}<Table s={s} x={98} w={52} z={12} /><P d={s.poly([116, 55.4, 16], [130, 55.4, 16], [130, 55.4, 26], [116, 55.4, 26])} f={C.white} />
    <At x={s.at(212, RH, 40)[0]} y={s.at(212, RH, 40)[1]} s={0.72}><Plant age={2} pot={C.white} /></At></> },
  { boards: 14, lamps: [[52, 17, 28, 8], [130, 17, 28, 8], [204, 17, 28, 8]], art: (s, who, h) => <>
    <Number s={s} x={36} n="4" h={h} /><L d={s.line([66, 22, Z], [140, 22, Z])} s={C.woodD} w={2} />{[74, 92, 110, 130].map((x, i) => <P key={x} d={s.poly([x - 5, 25, Z - 2], [x + 5, 25, Z - 2], [x + 8, 50, Z - 2], [x - 8, 50, Z - 2])} f={[C.dusk, C.coral, C.cream, C.night][i]} />)}
    {who({ who: 'solene', pose: 'stand', x: 96, z: 26, flip: true })}{who({ who: 'priya', wear: 'priyaIn', pose: 'wait', x: 68, z: 24 })}{who({ who: 'theo', pose: 'walk', x: 152, z: 30, flip: true })}<Table s={s} x={176} w={50} z={22} f={C.white} /><Screen s={s} x={194} y={55.4} z={32} />{who({ who: 'casque', pose: 'sit', x: 172, z: 34 })}</> },
  { boards: 14, lamps: [[44, 20, 20, 7, 'cone', C.dusk], [122, 20, 20, 7, 'cone', C.dusk], [200, 20, 20, 7, 'cone', C.dusk]], art: (s, who, h) => <>
    <Number s={s} x={82} n="5" h={h} /><Window s={s} x={106} w={118} n={5} at={h} />{[0, 1, 2].map(i => <Fragment key={i}><Chair s={s} x={12 + i * 78} back={-1} f={[C.wood, C.deep, C.wood][i]} />{who({ who: (['echarpe', 'priya', 'solene'] as const)[i], wear: (['echarpe', 'priyaIn', 'solene'] as const)[i], pose: 'sit', x: 20 + i * 78, z: 18 })}<Table s={s} x={34 + i * 78} w={42} z={12} f={C.white} /><Screen s={s} x={50 + i * 78} y={55.4} z={20} f={C.white} /></Fragment>)}</> },
  { boards: 16, lamps: [[70, 18, 26, 9, 'dome', C.coral], [180, 18, 26, 9, 'dome', C.coral]], art: (s, who, h) => <>
    <Number s={s} x={122} n="6" h={h} />{wall(s, 160, 12, 62, 32, C.ink)}{wall(s, 162, 14, 28, 28, C.deep)}{wall(s, 192, 14, 28, 13, C.cel)}{wall(s, 192, 29, 28, 13, C.dusk)}<P d={s.poly([170, 42, Z], [182, 42, Z], [180, 30, Z], [172, 30, Z])} f={C.cream} /><circle cx={s.at(176, 25, Z)[0]} cy={s.at(176, 25, Z)[1]} r="4" fill="#e2b48f" />
    {who({ who: 'priya', wear: 'priyaIn', pose: 'phone', x: 66, z: 24 })}{who({ who: 'theo', pose: 'point', x: 140, z: 30 })}<Table s={s} x={84} w={38} z={20} /><Box s={s} at={[94, 55.4, 28]} w={13} h={4} d={9} f={C.coral} /><Box s={s} at={[16, RH, 40]} w={26} h={34} d={12} f={C.deep} /></> },
  { boards: 16, lamps: [[60, 16, 22, 10, 'cone', C.dusk], [122, 16, 22, 10, 'cone', C.dusk], [184, 16, 22, 10, 'cone', C.dusk]], art: (s, who, h) => <>
    <Number s={s} x={30} n="7" h={h} />{wall(s, 164, 10, 60, 34, C.white)}<L d={s.line([172, 36, Z], [186, 28, Z], [198, 32, Z], [214, 18, Z])} s={C.dusk} w={1.4} />{(['karim', 'helene', 'theo', 'solene', 'echarpe'] as const).map((w, i) => <Fragment key={w}>{who({ who: w, pose: i % 2 ? 'lean' : 'stand', x: 46 + i * 36, z: 40, half: true, up: -13, flip: i > 2 })}</Fragment>)}<Table s={s} x={28} w={186} z={14} d={20} panel={C.woodD} />{[50, 92, 128, 170].map(x => <P key={x} d={s.poly([x, 55.4, 18], [x + 12, 55.4, 18], [x + 12, 55.4, 26], [x, 55.4, 26])} f={C.white} />)}{who({ who: 'priya', wear: 'priyaIn', pose: 'point', x: 18, z: 34 })}</> },
  { tiles: 16, lamps: [[34, 24, 24, 9, 'dome', C.coral], [72, 13, 34, 7, 'cone', C.deep], [106, 28, 22, 11, 'globe'], [146, 14, 34, 8, 'drum', C.wood], [212, 18, 26, 9, 'dome', C.ink2]], art: (s, who, h) => <>
    <Number s={s} x={184} n="8" h={h} /><Box s={s} at={[20, RH, 34]} w={34} h={10} d={18} f={C.cel} /><Box s={s} at={[62, RH, 40]} w={26} h={18} d={14} f={C.cel1} /><At x={s.at(37, 66, 42)[0]} y={s.at(37, 66, 42)[1]} s={0.3}><path d="M-14 0H14V-4H3V-60H-3V-4H-14ZM-24 -60H24L14 -92H-14Z" fill={C.ink2} /></At>{who({ who: 'priya', wear: 'priyaIn', pose: 'point', x: 134, z: 26, flip: true })}{who({ who: 'vasseur', pose: 'wait', x: 178, z: 28, flip: true })}{who({ who: 'helene', pose: 'stand', x: 206, z: 34, flip: true })}</> },
  { tiles: 14, lamps: [[56, 18, 24, 9, 'dome', C.coral], [160, 18, 26, 9, 'dome', C.coral]], art: (s, who, h) => <>
    <Number s={s} x={112} n="9" h={h} /><Box s={s} at={[14, RH, 36]} w={26} h={54} d={18} f={C.ink2} />{wall(s, 17, 27, 20, 12, C.lampL, 36)}{wall(s, 20, 46, 14, 11, C.ink, 36)}{who({ who: 'solene', pose: 'stand', x: 56, z: 30, flip: true })}{who({ who: 'karim', pose: 'carry', x: 80, z: 26 })}{who({ who: 'priya', wear: 'priyaIn', pose: 'wait', x: 108, z: 28, flip: true })}
    <Window s={s} x={136} w={48} n={2} at={h} /><Box s={s} at={[196, RH, 26]} w={5} h={29} d={5} f={C.ink2} /><P d={s.disc(198.500, 46.500, 28, 14)} f={C.white} />{who({ who: 'casque', pose: 'lean', x: 176, z: 28 })}{who({ who: 'echarpe', pose: 'lean', x: 222, z: 28, flip: true })}</> },
  { lamps: [[50, 24, 24, 11], [128, 24, 24, 11], [204, 24, 24, 11]], art: (s, who, h) => <>
    <Number s={s} x={104} n="10" h={h} /><g>{[0, 1].map(i => <Fragment key={i}><Box s={s} at={[164, 40 + i * 34, 44]} w={64} h={2} d={16} f={C.dusk} />{[0, 1, 2].map(j => <Box key={j} s={s} at={[166 + j * 21, 38 + i * 34, 46]} w={17} h={13 + ((i + j) % 2) * 6} d={12} f={j % 2 ? C.woodL : C.wood} />)}</Fragment>)}</g><Table s={s} x={10} w={62} z={18} f={C.woodD} leg={C.wood} />{[18, 34, 50].map((x, i) => <At key={x} x={s.at(x + 5, 55.4, 26)[0]} y={s.at(x + 5, 55.4, 26)[1]} s={0.3}><path d="M-26 0H26C26 -20 14 -30 0 -30S-26 -20 -26 0Z" fill={[C.coral, C.deep, C.lamp][i]} /></At>)}{who({ who: 'karim', pose: 'phone', x: 92, z: 22 })}{who({ who: 'priya', wear: 'priyaIn', pose: 'carry', x: 124, z: 24, flip: true })}{who({ who: 'theo', pose: 'walk', x: 152, z: 30 })}<Box s={s} at={[128, RH, 20]} w={18} h={13} d={14} f={C.wood} /></> },
  { boards: 16, lamps: [[122, 20, 24, 12, 'cone', C.dusk]], art: (s, who, h) => <>
    <Number s={s} x={42} n="11" h={h} /><Window s={s} x={160} w={60} n={3} at={h} /><Chair s={s} x={72} back={-1} f={C.deep} /><Chair s={s} x={158} back={1} f={C.deep} />{who({ who: 'priya', wear: 'priyaIn', pose: 'sit', x: 80, z: 18 })}{who({ who: 'helene', pose: 'sit', x: 166, z: 18, flip: true })}<Table s={s} x={92} w={62} z={12} f={C.woodD} />{[104, 130].map(x => <P key={x} d={s.poly([x, 55.4, 16], [x + 12, 55.4, 16], [x + 12, 55.4, 26], [x, 55.4, 26])} f={C.white} />)}<At x={s.at(214, RH, 30)[0]} y={s.at(214, RH, 30)[1]} s={0.6}><Plant age={8} /></At></> },
];
const HOURS = ['annonce', 'cv', 'entretien', 'arrivee', 'courriels', 'telephone', 'reunion', 'expliquer', 'cafe', 'tempete', 'bilan'];
const spaceOf = (i: number) => space(i % 2 ? -26 : RW + 26, 38 - (2.4 - Math.floor(i / 2)) * 17, 300);

/** A room of the building: `i` from 0 to 10. `people`: false for a room that is empty. */
export function RoomArt({ i, on, balloon }: { i: number; on?: boolean; /** It has got as far as this floor. */ balloon?: boolean }) {
  const s = spaceOf(i), r = ROOMS[i], h = HOUR[HOURS[i]], lamps: Lamp[] = r.lamps.map(([x, y, z, q]) => ({ x, y, z, r: q, a: 34 }));
  const who = ({ z = 20, up = 0, ...p }: Omit<MiniProps, 's' | 'y'> & { z?: number; up?: number }) => { const [x, y] = s.at(p.x, RH - up, z); return <Mini {...p} x={x} y={y} s={K * s.k(z)} />; };
  return (
    <>
      <Dusk s={s} r={room} lamps={on ? lamps : []} view={[0, 0, RW, RH]} day={on && !h.night} night={on ? h.night : mix(h.night ?? h.dado?.[0] ?? C.dusk, '#2c3a56', 0.42)} half={on ? h.half : '#ffffff'} glow={1.2}>
        <Walls s={s} r={room} c={{ back: h.back, left: h.side, right: h.side, floor: h.floor, ceil: h.ceil, dado: h.dado && [h.dado[0], 25] }} />
        {r.tiles && <Tiles s={s} r={room} step={r.tiles} c={h.line} />}{r.boards && <Boards s={s} r={room} step={r.boards} c={h.line} w={0.5} />}
        {r.art(s, who, h)}
      </Dusk>
      {r.lamps.map(([, , , , kind, f], j) => <Pendant key={j} s={s} l={lamps[j]} top={0} kind={kind} f={f ?? C.dusk} on={on} />)}
      {balloon && <Balloon x={s.at(i % 2 ? 30 : 206, 40, 30)[0]} y={s.at(206, 40, 30)[1]} s={0.5} tail={36} />}
    </>
  );
}
/** The twelfth: there is no room, there is the sky. 240 × 76 as well, its floor at 76. */
export function RoofArt({ on, sky }: { on?: boolean; /** With the evening behind it. */ sky?: boolean }) {
  const bulbs = Array.from({ length: 15 }, (_, i) => { const x = 8 + i * 16, t = (x % 120) / 120; return [x, 18 + Math.sin(t * Math.PI) * 13] as const; });
  return (
 <>
      {sky && <>{HOUR.toit.sky.map((f, i) => <P key={f} d={`M0 ${i * 14}H240V76H0Z`} f={on ? f : mix(f, '#2a2050', 0.62)} />)}<P d="M0 66C40 50 70 44 104 40V31H107V27L109 24L111 27V31H116V26L118 23L120 26V31H126V26L128 23L130 26V31H135V27L137 24L139 27V31H142V40C180 46 214 56 240 62V76H0Z" f={on ? HOUR.toit.far : '#2c2147'} /></>}
      <L d="M0 18Q60 44 120 18T240 18" s={C.ink} w={0.8} /><path d="M118.500 12H121.500V76H118.500Z" fill={C.ink2} />
      {bulbs.map(([x, y]) => <g key={x}><circle cx={x} cy={y + 3.600} r={on ? 5.500 : 0} fill={C.lampL} opacity=".5" /><circle cx={x} cy={y + 3.600} r="2.600" fill={on ? C.lamp : C.white} /></g>)}
      <Mini who="helene" pose="stand" x={34} y={76} s={K} /><Mini who="karim" pose="carry" x={56} y={76} s={K} flip /><Mini who="priya" pose="point" x={96} y={76} s={K} /><Mini who="echarpe" pose="wait" x={148} y={76} s={K} /><Mini who="casque" pose="wait" x={164} y={76} s={K} flip /><At x={208} y={76} s={0.72}><Plant age={11} pot={C.white} /></At>
      <path d="M0 50H240V52H0Z" fill={C.ink} /><path d={Array.from({ length: 41 }, (_, i) => `M${i * 6} 52H${i * 6 + 0.9}V76H${i * 6}Z`).join('')} fill={C.ink} />
    </>
  );
}
const CABS = Array.from({ length: 20 }, (_, i) => 14 + i * 24);
/** Under the street: the archives, all along the building. 506 × 60. */
export function CellarArt({ on }: { on?: boolean }) {
  const s = space(253, -90, 300), r: Room = { x0: 0, x1: 506, y0: 0, y1: 60, z: 60 }, lamps: Lamp[] = [70, 192, 314, 436].map(x => ({ x, y: 14, z: 26, r: 8, a: 38 }));
  return (
    <>
      <Dusk s={s} r={r} lamps={on === false ? [] : lamps} view={[0, 0, 506, 60]} night={on === false ? '#4d5a78' : '#9aa0b0'} half="#d6d6d6">
        <Walls s={s} r={r} c={{ back: '#f1e4c8', floor: '#d8b98c', ceil: '#6b4a35', left: '#cfae86', right: '#cfae86' }} /><Tiles s={s} r={r} step={20} c="#c29f73" />
        <P d={CABS.map(x => s.box(x, 60, 40, 22, 42, 14).side ?? '').join('')} f={mix(C.ink, '#6b4a35', 0.4)} /><P d={CABS.map(x => s.box(x, 60, 40, 22, 42, 14).top ?? '').join('')} f="#e9d6b0" />
        {Object.values(TONES).map((f, k) => <Fragment key={f}><P d={CABS.filter((_, i) => i % 10 === k).map(x => s.box(x, 60, 40, 22, 42, 14).front).join('')} f={f} /><P d={CABS.filter((_, i) => i % 10 === k).flatMap(x => [0, 1, 2].map(j => s.poly([x + 2, 21 + j * 13, 40], [x + 20, 21 + j * 13, 40], [x + 20, 32 + j * 13, 40], [x + 2, 32 + j * 13, 40]))).join('')} f={mix(f, '#ffffff', 0.2)} /></Fragment>)}
        <P d={CABS.flatMap(x => [0, 1, 2].map(j => s.poly([x + 8, 24 + j * 13, 40], [x + 14, 24 + j * 13, 40], [x + 14, 27 + j * 13, 40], [x + 8, 27 + j * 13, 40]))).join('')} f="#fff" />
        <Mini who="priya" wear="priyaIn" pose="walk" x={s.at(300, 60, 20)[0]} y={s.at(300, 60, 20)[1]} s={0.29} /></Dusk>
      {lamps.map((l, i) => <Pendant key={i} s={s} l={l} top={0} kind="cone" f={C.ink2} on={on !== false} />)}
    </>
  );
}
