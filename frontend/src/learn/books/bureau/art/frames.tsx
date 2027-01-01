// The five sizes of the pictures: a scene (300 × 176), a strip across a lesson (300 × 86), the small
// room over an exercise (120 × 80), half of a great picture (300 × 318), and what is cut around them.
import type { ReactNode } from 'react';
import type { Hour } from './hours';
import { C } from './ink';
import { P } from './kit';
import { Set, stage, type Bulb, type Stage, type StageProps } from './stage';

export type Art = () => ReactNode;
type More = Partial<Omit<StageProps, 'h'>>;
interface Look { more?: More; bulbs?: Bulb[]; day?: boolean; front?: (st: Stage) => ReactNode; bare?: (st: Stage) => ReactNode; wall?: string; cut?: string; /** Nothing is cut: a street, a roof. */ open?: boolean }
const make = (base: Omit<StageProps, 'h'>, view: [number, number, number, number], frame: (dark: string) => ReactNode) => (h: Hour, look: Look, draw: (st: Stage) => ReactNode): Art => {
  const st = stage({ ...base, ...look.more, h });
  return () => <><Set st={st} bulbs={look.bulbs} view={view} day={look.day} front={look.front?.(st)} bare={look.bare?.(st)} wall={look.wall}>{draw(st)}</Set>{!look.open && frame(look.cut ?? h.cut ?? C.ink)}</>;
};
export const scene = make({ u: 0.62, y: 152, x0: -14, x1: 314, high: 230, deep: 220, vx: 150, vy: 84 }, [-10, -10, 320, 200], dark => <><P d="M-10 -10H310V9H-10ZM-10 152H310V190H-10Z" f={dark} /><P d="M-10 152H310V153.200H-10Z" f={C.cel} /></>);
export const strip = make({ u: 0.385, y: 81, x0: 4, x1: 296, high: 196, deep: 170, vx: 150, vy: 38 }, [0, 0, 300, 86], dark => <><P d="M0 0H300V86H0ZM4 5V81H296V5Z" f={dark} /><P d="M4 81H296V82H4Z" f={C.cel} /></>);
/** A scene over two pages: 600 across. */
export const wide: typeof wide0 = (...a) => Object.assign(wide0(...a), { w: 600 });
export const niche = make({ u: 0.365, y: 75, x0: 3, x1: 117, high: 194, deep: 130, vx: 56, vy: 36 }, [0, 0, 120, 80], dark => <P d="M-2 -2H122V82H-2ZM3 4V75H117V4Z" f={dark} />);
const wide0 = make({ u: 0.62, y: 152, x0: -14, x1: 614, high: 230, deep: 220, vx: 300, vy: 84 }, [-10, -10, 620, 200], dark => <><P d="M-10 -10H610V9H-10ZM-10 152H610V190H-10Z" f={dark} /><P d="M-10 152H610V153.200H-10Z" f={C.cel} /></>);
/** A frame of a comic strip: 150 across, 84 high. */
export const panel = make({ u: 0.4, y: 80, x0: 3, x1: 147, high: 192, deep: 130, vx: 75, vy: 36 }, [0, 0, 150, 84], dark => <P d="M-2 -2H152V86H-2ZM3 3V81H147V3Z" f={dark} />);
/** A room of a doll's house: what is in it is cut by its own walls. `id`: a name of its own in the page. */
export function Cell({ id, h, x0, x1, y0, y1, u = 0.46, deep = 150, vx, vy, look = {}, draw }: { id: string; h: Hour; x0: number; x1: number; y0: number; y1: number; u?: number; deep?: number; vx: number; vy: number; look?: Look; draw: (st: Stage) => ReactNode }) {
  const st = stage({ h, u, y: y1, x0, x1, high: (y1 - y0) / u, deep, vx, vy });
  return <><clipPath id={id}><path d={`M${x0} ${y0}H${x1}V${y1}H${x0}Z`} /></clipPath><g clipPath={`url(#${id})`}><Set st={st} bulbs={look.bulbs} view={[x0, y0, x1 - x0, y1 - y0]} day={look.day} front={look.front?.(st)} wall={look.wall}>{draw(st)}</Set></g></>;
}
/** The opening of a chapter: a room as high as the page. What it says is written under 346. */
export const plate = make({ u: 0.9, y: 346, x0: -14, x1: 314, high: 392, deep: 260, vx: 150, vy: 196 }, [-10, -10, 320, 366], dark => <P d="M-10 346H310V430H-10Z" f={dark} />);
/** A great picture over two pages, in one room. */
export const great = make({ u: 0.78, y: 288, x0: -14, x1: 614, high: 376, deep: 260, vx: 300, vy: 150 }, [-10, -10, 620, 310], dark => <P d="M-10 288H610V310H-10Z" f={dark} />);
