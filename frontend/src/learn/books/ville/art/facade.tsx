// Windows with somebody behind them: the building of chapter 5, and the streets.
import type { ReactNode } from 'react';
import { C } from './axo';
import { f } from './clothes';
import { Around, Clip, It } from './it';
import { Person, type Look, type Mood, type Pose } from './people';
import { G, line } from './solid';

export interface Who { look: Look; x?: number; y?: number; high?: number; pose?: Pose; mood?: Mood; near?: ReactNode; far?: ReactNode; flip?: true; on?: ReactNode }
export const man = ({ look, x = 0, y = 0, high = 150, ...more }: Who, k?: string | number) => <Person key={k} look={look} x={x} y={y} high={high} shadow={false} {...more} />;
export interface Frame { w?: number; h?: number; arch?: number; shut?: string; rail?: string; sill?: false; wall?: string; frame?: string }
/** The hole of a window, with what lives in it; then its frame, its shutters, its rail. */
export function win(id: string, x: number, y: number, room: string, art: ReactNode, { w = 104, h = 98, arch = 0, shut, rail, sill, frame = '#ffffff' }: Frame = {}, from = 3): ReactNode {
  const d = arch ? `M${x} ${y + h}V${y + arch}Q${x + w / 2} ${y - arch * 0.7} ${x + w} ${y + arch}V${y + h}Z` : `M${x} ${y}H${x + w}V${y + h}H${x}Z`, s = w * 0.2;
  return (
    <g key={id}>
      <Around from={from}><path d={arch ? `M${x - 6} ${y + h}V${y + arch - 2}Q${x + w / 2} ${y - arch * 0.7 - 7} ${x + w + 6} ${y + arch - 2}V${y + h}Z` : `M${x - 6} ${y - 6}H${x + w + 6}V${y + h}H${x - 6}Z`} className="f" fill={frame} />{shut && [x - 6 - s, x + w + 6].map(u => <g key={u}>{f(`M${u} ${y - 2}H${u + s}V${y + h}H${u}Z`, shut)}{line(Array.from({ length: Math.floor(h / 9) }, (_, i) => `M${u + 3} ${y + 6 + i * 9}H${u + s - 3}`).join(''))}</g>)}</Around>
      <It id={id} box={`${x - 3} ${y - 3} ${w + 6} ${h + 6}`}><path d={d} className="t" fill={room} /><Clip d={d}>{art}</Clip><path d={d} className="o" /></It>
      <Around from={from}>{rail && G(line(Array.from({ length: Math.floor((w + 16) / 9) }, (_, i) => `M${x - 8 + i * 9} ${y + h - 34}V${y + h}`).join(''), 1.2), <path d={`M${x - 10} ${y + h - 36}H${x + w + 10}V${y + h - 31}H${x - 10}Z`} className="f" fill={rail} />)}{sill !== false && f(`M${x - 12} ${y + h}H${x + w + 12}V${y + h + 7}H${x - 12}Z`, '#ffffff')}</Around>
    </g>
  );
}
/** A picture on a wall: its frame, its glass. */
export const frameOf = (id: string, x: number, y: number, w: number, h: number, wood: string, room: string, art: ReactNode, round = false): ReactNode => {
  const d = round ? `M${x} ${y + h / 2}a${w / 2} ${h / 2} 0 1 0 ${w} 0a${w / 2} ${h / 2} 0 1 0 ${-w} 0z` : `M${x} ${y}h${w}v${h}h${-w}z`, k = 7, e = round ? `M${x - k} ${y + h / 2}a${w / 2 + k} ${h / 2 + k} 0 1 0 ${w + 2 * k} 0a${w / 2 + k} ${h / 2 + k} 0 1 0 ${-w - 2 * k} 0z` : `M${x - k} ${y - k}h${w + 2 * k}v${h + 2 * k}h${-w - 2 * k}z`;
  return <It key={id} id={id} box={`${x - k - 1} ${y - k - 1} ${w + 2 * k + 2} ${h + 2 * k + 2}`}><path d={e} className="f" fill={wood} /><path d={d} className="t" fill={room} /><Clip d={d}>{art}</Clip><path d={d} className="o" /></It>;
};
export const heart = (x: number, y: number, k: number, c: string = C.coral) => <path d={`M${x} ${y + 6 * k}C${x - 9 * k} ${y - 1 * k} ${x - 5 * k} ${y - 7 * k} ${x} ${y - 2.4 * k}C${x + 5 * k} ${y - 7 * k} ${x + 9 * k} ${y - 1 * k} ${x} ${y + 6 * k}Z`} className="f" fill={c} />;
export const note = (x: number, y: number, k = 1) => <g transform={`translate(${x} ${y}) scale(${k})`}><path d="M0 0V-12L8 -14V-2" className="o" style={{ strokeWidth: 1.6 }} /><ellipse cx="-2" cy="0" rx="2.6" ry="2" className="k" /><ellipse cx="6" cy="-2" rx="2.6" ry="2" className="k" /></g>;
