// What the little scenes share. 600 wide; they stand on y = 260 (the edge of the slip), or on a
// floor of their own at the foot of a page of text.
import type { ReactNode } from 'react';
import { At, C, O, P, S } from '../kit';
import { Tag } from '../letters';
import { Folk, type FolkProps } from '../folk';

/** `n` answers out of `total`; `all`: it is finished. */
export interface BandState { n: number; total: number; all: boolean; floor?: boolean }
export type BandArt = (s: BandState) => ReactNode;
/** Something that goes from one place to another, as the answers come. */
export const Go = ({ x = 0, y = 0, r = 0, s = 1, t, children }: { x?: number; y?: number; r?: number; s?: number; /** Seconds. */ t?: number; children: ReactNode }) => <g className="mq-go" style={{ transform: `translate(${x}px, ${y}px) rotate(${r}deg) scale(${s})`, ...(t ? { transitionDuration: `${t}s` } : {}) }}>{children}</g>;
/** Shown or not: nothing fades here, a piece of paper is there or it is not. */
export const If = ({ on, children }: { on: boolean; children: ReactNode }) => (on ? <>{children}</> : null);
export const Man = ({ x, y = 260, s = 0.62, flip, ...f }: { x: number; y?: number; s?: number; flip?: boolean } & FolkProps) => <At x={x} y={y} s={s} flip={flip}><Folk {...f} /></At>;
/** The floor of a page of text: a strip that goes past both edges. */
export const Floor = ({ f = 'p', y = 260, line = 'x' }: { f?: string; y?: number; line?: string }) => <><S d={`M-300 ${y}H900V420H-300Z`} f={f} sh={-3} e={0} /><P d={`M-300 ${y + 5}H900V${y + 7.5}H-300Z`} f={line} /></>;
/** A sheet of paper with lines on it. */
export const Sheet = ({ x, y, w = 60, h = 80, r = 0, f = 'i', rows = 6, ink = 'k' }: { x: number; y: number; w?: number; h?: number; r?: number; f?: string; rows?: number; ink?: string }) => <At x={x} y={y} r={r}><S d={`M0 0H${w}V${h}H0Z`} f={f} /><P d={Array.from({ length: rows }, (_, i) => `M${w * 0.14} ${h * 0.16 + (i * h * 0.72) / rows}h${w * (i % 3 === 2 ? 0.4 : 0.7)}v${Math.max(2, h * 0.03)}h${-w * (i % 3 === 2 ? 0.4 : 0.7)}Z`).join('')} f={ink} /></At>;
/** A car, seen from its left side; its wheels on 0, about 180 long, from 0 to the right. */
export const Car = ({ f = 'h', g = 'w', sign }: { f?: string; g?: string; sign?: string }) => (
  <>
    {sign && <><S d="M74 -96H114V-82H74Z" f="i" sh={1} /><Tag t={sign} x={94} y={-93.5} h={9} f={C.n} /></>}
    <S d="M6 -20V-40Q8 -48 30 -50L54 -78Q58 -83 66 -83H122Q130 -83 136 -76L156 -50L172 -46Q180 -44 180 -34V-20Z" f={f} sh={2} /><P d="M6 -30H180V-20H6Z" f={g} /><P d="M42 -50L60 -74Q62 -76 66 -76H90V-50ZM97 -76H121Q126 -76 129 -72L146 -50H97Z" f="p" /><P d="M52 -52L66 -72H72L60 -52Z" f="#fff" o={0.25} /><P d="M92.500 -50H94.500V-22H92.500Z" f={g} /><S d="M100 -44H112V-41H100Z" f="i" sh={0} /><O x={11} y={-40} r={5} f="i" /><P d="M172 -44H180V-34H172Z" f="r" />
    {[42, 144].map(x => <g key={x}><O x={x} y={-15} r={17} f="n" /><O x={x} y={-15} r={8} f="k" /><O x={x} y={-15} r={3} f="n" /></g>)}
  </>
);
