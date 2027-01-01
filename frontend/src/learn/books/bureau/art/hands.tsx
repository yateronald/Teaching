// What people hold. Everything is in centimetres, at the hand of the pose.
import type { ReactNode } from 'react';
import { POSES, type Pose, type PoseName } from './figures';
import { C, mix, n1 } from './ink';
import { L, P } from './kit';
import type { P2 } from './space';

export type Held = 'cup' | 'mug' | 'paper' | 'sheet' | 'folder' | 'box' | 'lamp' | 'lit' | 'glass' | 'water' | 'laptop' | 'phone' | 'tray' | 'binder' | 'book' | 'bulb' | 'pen' | 'spoon' | 'umbrella' | 'pipe' | 'clip' | 'bag' | 'helmet' | 'plant' | 'broom' | 'badge' | 'key' | 'snow' | 'flowers' | 'gift' | 'candle';
/** The small lamp of the firm: its foot is at 0 0. */
export const Small = ({ f = C.coral, on = true, s = 1 }: { f?: string; on?: boolean; s?: number }) => (
  <g transform={s === 1 ? undefined : `scale(${s})`}>{on && <path d="M-13 -30L-24 2H24L13 -30Z" fill={C.lampL} opacity=".6" />}<path d="M-10 0C-10 -3 10 -3 10 0ZM-1.300 -2V-33H1.300V-2Z" fill={C.ink2} /><path d="M-15 -30C-15 -42 -8 -48 0 -48S15 -42 15 -30Z" fill={f} /><path d="M-15 -30C-15 -42 -8 -48 0 -48C-6 -44 -9 -38 -9 -30Z" fill={mix(f, C.ink, 0.28)} /><ellipse cy="-30" rx="15" ry="2.600" fill={on ? C.lampL : mix(f, C.ink, 0.45)} />{on && <ellipse cy="-30" rx="6" ry="1.200" fill="#fff" />}</g>
);
const THINGS: Record<Held, ReactNode> = {
  cup: <><path d="M-4 -9H5L4 4H-3Z" fill={C.white} /><path d="M-4 -9H-1L-1 4H-3Z" fill={C.sand} /><path d="M-3.700 -5H4.700L4.300 0H-3.300Z" fill={C.coral} /></>,
  mug: <><path d="M-5 -8H5V3H-5Z" fill={C.coral} /><path d="M-5 -8H-2V3H-5Z" fill={C.coralD} /><path d="M5 -6C10 -6 10 1 5 1" fill="none" stroke={C.coral} strokeWidth="1.800" /></>,
  paper: <g transform="rotate(-8)"><path d="M-9 -24H12V4H-9Z" fill="#fff" /><path d="M-6 -19H9M-6 -15H7M-6 -11H9M-6 -7H4" stroke={C.night} strokeWidth="1.200" /></g>,
  sheet: <g transform="rotate(10)"><path d="M-2 -26H20V4H-2Z" fill="#fff" /><path d="M1 -21H17M1 -17H14M1 -13H17M1 -9H12" stroke={C.night} strokeWidth="1.200" /></g>,
  folder: <g transform="rotate(-6)"><path d="M-12 -20H16V6H-12Z" fill={C.wood} /><path d="M-10 -23H18V3H-10Z" fill="#fff" /><path d="M-12 -18H16V7H-12Z" fill={C.woodL} /></g>,
  box: <><path d="M-22 -26H22V4H-22Z" fill={C.wood} /><path d="M-22 -26H-8V4H-22Z" fill={C.woodD} opacity=".5" /><path d="M-22 -26L-16 -33H28L22 -26Z" fill={C.woodL} /><path d="M-4 -26H4V4H-4Z" fill={C.woodL} opacity=".7" /></>,
  lamp: <Small on={false} />, lit: <Small />,
  glass: <><path d="M-3.500 -15H4L2.600 -4C2 -2 -1.500 -2 -2 -4Z" fill={C.white} opacity=".9" /><path d="M-3 -10H3.500L2.600 -4C2 -2 -1.500 -2 -2 -4Z" fill={C.lamp} /><path d="M.300 -3V4M-3 4.500H3.500" stroke={C.white} strokeWidth="1.200" /></>,
  water: <><path d="M-5 -14H6L5 4H-4Z" fill="#e3f2f4" /><path d="M-4.600 -8H5.700L5 4H-4Z" fill="#a5d2df" /><path d="M-3 -12L-2.400 2" stroke="#fff" strokeWidth="1.400" /></>,
  laptop: <><path d="M-14 -3L-10 -26H24L20 -3Z" fill={C.ink2} /><path d="M-12 -5L-8 -24H22L18 -5Z" fill={C.cel1} /><path d="M-16 -3H22V0H-16Z" fill={C.ink} /></>,
  phone: <path d="M-3 -12H4V4H-3Z" fill={C.ink} />,
  tray: <><path d="M-20 0H26V3H-20Z" fill={C.deep} /><path d="M-14 0A9 5 0 0 1 4 0Z" fill={C.white} /><path d="M-11 -2C-9 -7 -1 -7 1 -2Z" fill={C.coral} /><path d="M10 0V-9H17V0Z" fill={C.cel1} /><path d="M10 0V-5H17V0Z" fill={C.lamp} /></>,
  binder: <><path d="M-8 -30H4V4H-8Z" fill={C.coral} /><path d="M4 -30H12V4H4Z" fill={C.coralD} /><path d="M-6 -24H2V-14H-6Z" fill={C.white} /></>,
  book: <><path d="M-12 -16H12V2H-12Z" fill={C.deep} /><path d="M-12 -16H-9V2H-12Z" fill={C.dusk} /></>,
  bulb: <><path d="M-2.500 3H2.500V-2H-2.500Z" fill={C.night} /><circle cy="-8" r="6.500" fill={C.lampL} /></>,
  pen: <path d="M0 0L9 -13L11 -11.500L3 2Z" fill={C.ink} />,
  spoon: <path d="M0 2V-14M-2 -17A2.500 3.500 0 1 1 2 -17Z" fill={C.night} stroke={C.night} strokeWidth="1.500" />,
  umbrella: <><path d="M0 4L-4 -62" stroke={C.woodD} strokeWidth="2.400" strokeLinecap="round" /><path d="M-64 -44C-58 -68 -32 -80 -5 -78S46 -60 50 -34C43 -40 36 -40 30 -36C22 -44 14 -44 7 -38C-1 -46 -13 -46 -22 -41C-30 -48 -40 -48 -46 -43C-52 -48 -58 -48 -64 -44Z" fill={C.deep} /><path d="M-46 -43C-42 -64 -25 -76 -5 -78C-32 -80 -58 -68 -64 -44C-58 -48 -52 -48 -46 -43ZM7 -38C7 -58 3 -72 -5 -78C-13 -72 -21 -60 -22 -41C-13 -46 -1 -46 7 -38Z" fill={C.cel} /></>,
  pipe: <><path d="M-34 4L62 -13" stroke={C.night} strokeWidth="2.600" strokeLinecap="round" /><path d="M60 -13C64 -25 84 -30 92 -20C98 -10 88 2 76 0C68 -2 60 -6 60 -13Z" fill={C.lamp} /><path d="M70 -17C76 -24 86 -23 89 -17C84 -20 76 -20 70 -17Z" fill="#fff" /><path d="M60 -13C62 -6 68 -2 76 0C84 1 90 -3 93 -9C86 -5 72 -6 60 -13Z" fill={C.coral} /></>,
  clip: <g transform="rotate(-10)"><path d="M-9 -24H11V5H-9Z" fill={C.woodD} /><path d="M-7 -21H9V3H-7Z" fill="#fff" /><path d="M-4 -26H6V-21H-4Z" fill={C.night} /><path d="M-4 -16H6M-4 -11H6M-4 -6H3" stroke={C.night} strokeWidth="1.200" /></g>,
  bag: <><path d="M-6 0C-6 -9 7 -9 7 0" fill="none" stroke={C.woodD} strokeWidth="2" /><path d="M-13 0H14V21H-13Z" fill={C.wood} /><path d="M-13 0H-3V21H-13Z" fill={C.woodD} /></>,
  helmet: <path d="M-13 4C-13 -8 -5 -12 2 -12S16 -6 16 4Z" fill={C.deep} />,
  plant: <><path d="M0 -10C1 -20 -2 -26 0 -34" stroke={C.dusk} strokeWidth="1.800" fill="none" /><path d="M0 -20C6 -28 14 -28 18 -24C14 -18 6 -17 0 -20ZM0 -26C-6 -34 -14 -34 -18 -30C-14 -24 -6 -23 0 -26ZM0 -33C4 -42 10 -44 15 -43C13 -36 7 -32 0 -33Z" fill={C.deep} /><path d="M-8 -11H8L6 3H-6Z" fill={C.white} /><path d="M-8 -11H-3L-2.500 3H-6Z" fill={C.sand} /></>,
  broom: <><path d="M2 -60L-6 62" stroke={C.woodD} strokeWidth="2.600" /><path d="M-15 62H4L7 80H-20Z" fill={C.lamp} /></>,
  badge: <><path d="M-6 -7H8V9H-6Z" fill="#fff" /><path d="M-6 -7H8V-3H-6Z" fill={C.ink} /><path d="M-3 0H5M-3 4H3" stroke={C.night} strokeWidth="1.200" /></>,
  key: <><circle cx="4" cy="-3" r="3.500" fill="none" stroke={C.lamp} strokeWidth="2" /><path d="M7 -1L15 5M12 3L14 0" stroke={C.lamp} strokeWidth="2" /></>,
  snow: <circle cx="3" cy="-3" r="6" fill="#fff" />,
  flowers: <><path d="M0 6L-6 -20M0 6L2 -24M0 6L10 -18" stroke={C.dusk} strokeWidth="1.600" /><circle cx="-7" cy="-23" r="5.500" fill={C.coral} /><circle cx="3" cy="-28" r="5.500" fill={C.coralL} /><circle cx="12" cy="-21" r="5.500" fill={C.lamp} /><path d="M-7 -4L9 -6L3 12H-2Z" fill={C.cel1} /></>,
  gift: <><path d="M-13 -18H15V4H-13Z" fill={C.coral} /><path d="M-13 -18H-4V4H-13Z" fill={C.coralD} /><path d="M-1 -18H4V4H-1ZM-13 -9H15V-5H-13Z" fill={C.lampL} /><path d="M1 -18C-8 -28 -12 -18 1 -18C10 -28 16 -18 1 -18Z" fill={C.lampL} /></>,
  candle: <><path d="M-6 -6H8L6 4H-4Z" fill={C.coral} opacity=".85" /><path d="M1 -7C-3 -12 1 -14 1 -19C4 -14 6 -11 1 -7Z" fill={C.lampL} /></>,
};
/** The thing at the near hand (`n`), at the far one (`f`), or between the two (`b`). */
const AT: Partial<Record<Held, 'n' | 'f' | 'b'>> = { box: 'b', lamp: 'b', lit: 'b', tray: 'b', folder: 'n', laptop: 'b', glass: 'f', water: 'f', umbrella: 'f', paper: 'b', sheet: 'b', phone: 'n', pipe: 'b', plant: 'b', binder: 'n', flowers: 'f', gift: 'b', badge: 'f', key: 'f', candle: 'f', bulb: 'f' };
export function inHand(what: Held, pose: PoseName | Pose, at = AT[what] ?? 'n'): ReactNode {
  const p: Pose = typeof pose === 'string' ? POSES[pose] : pose, n = p.na[1], f = p.fa[1], [x, y]: P2 = at === 'n' ? n : at === 'f' ? f : [(n[0] + f[0]) / 2 + 4, (n[1] + f[1]) / 2];
  return <g transform={`translate(${n1(x + 4)} ${n1(y)})`}>{THINGS[what]}</g>;
}
export const Thing = ({ what, x, y, s = 1 }: { what: Held; x: number; y: number; s?: number }) => <g transform={`translate(${n1(x)} ${n1(y)})${s !== 1 ? ` scale(${s})` : ''}`}>{THINGS[what]}</g>;
/** The steam over a cup. */
export const Steam = ({ x, y, s = 1, f = '#fff' }: { x: number; y: number; s?: number; f?: string }) => <g transform={`translate(${n1(x)} ${n1(y)}) scale(${s})`}><g className="bu-steam"><L d="M-3 0C-7 -6 1 -9 -3 -16M3 -1C-1 -7 7 -11 3 -18" s={f} w={1.5} o={0.8} /></g></g>;
export { P };
