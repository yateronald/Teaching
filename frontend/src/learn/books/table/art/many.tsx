// What is drawn a hundred times in a crowd is drawn once, and stamped: a market weighs no more than a plate.
import type { ReactNode } from 'react';
import { Aubergine, Cabbage, Carrot, Courgette, GREEN, Garlic, Lemon0, Onion, Pepper, Tomato, Turnip, YELLOW } from './garden';
import { Crate } from './pots';
import type { Pt } from './pen';

const STAMPS = {
  chou: <Cabbage r={14} />, carotte: <Carrot s={0.62} leaves={false} />, oignon: <Onion s={0.5} />, tomate: <Tomato r={12} />, navet: <Turnip s={0.5} />, aubergine: <Aubergine s={0.46} />, courgette: <Courgette s={0.44} />,
  poivron: <Pepper s={0.46} />, jaune: <Pepper s={0.46} c={YELLOW} />, vert: <Pepper s={0.46} c={GREEN} />, ail: <Garlic s={0.42} />, citron: <Lemon0 r={11} />,
} satisfies Record<string, ReactNode>;
export type Stamp = keyof typeof STAMPS;
/** Once in each picture, before the stamps that it uses. */
export const Stamps = ({ list }: { list: Stamp[] }) => <defs>{list.map(n => <g key={n} id={`rcv-${n}`}>{STAMPS[n]}</g>)}</defs>;
export const One = ({ n, x, y, turn = 0, s = 1 }: { n: Stamp; x: number; y: number; turn?: number; s?: number }) => <use href={`#rcv-${n}`} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})${turn ? ` rotate(${turn})` : ''}${s === 1 ? '' : ` scale(${s})`}`} />;
const FIVE: Pt[] = [[-26, -14], [0, -14], [26, -14], [-13, 10], [13, 10]], LONG = ['carotte', 'aubergine', 'courgette'];
/** A crate full of one thing. */
export const Full = ({ x, y, turn = 0, s = 1, what }: { x: number; y: number; turn?: number; s?: number; what: Stamp }) => <Crate x={x} y={y} turn={turn} s={s} w={86} d={58}>{LONG.includes(what) ? Array.from({ length: 6 }, (_, i) => <One key={i} n={what} x={-28 + i * 11} y={i % 2 ? 3 : -2} turn={i * 7 - 18} />) : FIVE.map(([a, b], i) => <One key={i} n={what} x={a * (what === 'chou' ? 0.92 : 1)} y={b} turn={(i * 9) % 40 - 18} />)}</Crate>;
