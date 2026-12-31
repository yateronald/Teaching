// More objects: clothes, weather, letters. `0 0` is the middle of the foot, unless it is said otherwise.
import type { ReactNode } from 'react';
import { At, Dot, L, S, T } from './ink';

/** A shirt on its hanger. 0 0: the hook. */
export const Shirt = ({ f = 'p', children }: { f?: string; children?: ReactNode }) => (
  <g><L d="M0 0Q8 0 6 6Q0 8 0 14L-20 24M0 14L20 24" w={2.6} /><S d="M-9 19Q0 26 9 19L22 24L38 46L26 55L20 48V88H-20V48L-26 55L-38 46L-22 24Z" f={f} /><L d="M-9 19L-3 30L0 24L3 30L9 19M0 26V88" w={2} />{children}</g>
);
/** A shoe with a lace, its toe on the right; about 60 long. */
export const Shoe = ({ f = 'a' }: { f?: string }) => <g><S d="M-26 -30H0Q2 -20 16 -16Q34 -12 32 -3H-28Q-30 -18 -26 -30Z" f={f} /><S d="M-29 -4H33V3H-29Z" f="p" /><L d="M0 -26L-8 -22M5 -21L-3 -16M11 -17L4 -11" w={2.4} l="p" /></g>;
/** A glove, its fingers down; 0 0: the middle of the cuff. About 120 high. */
export const Glove = ({ f = 'a', cuff = 'b' }: { f?: string; cuff?: string }) => (
  <g><S d="M-32 8Q-36 34 -34 44L-54 40Q-66 40 -64 50Q-62 58 -50 60L-34 66Q-34 100 -30 108Q-22 118 -15 108L-13 80L-12 118Q-6 128 1 118L3 82L6 116Q14 126 20 114L20 80L25 104Q34 112 38 100Q42 60 32 8Z" f={f} /><S d="M-36 -8H36V12H-36Z" f={cuff} /></g>
);
/** A big pocket with its stitches: 0 0 is the middle of its opening. What comes out of it goes in `children`. */
export const Pocket = ({ w = 90, h = 110, f = 'a', stitch = 'p', children }: { w?: number; h?: number; f?: string; stitch?: string; children?: ReactNode }) => (
  <g><S d={`M${-w} 0V-6H${w}V0Z`} f="k" o={0} />{children}<S d={`M${-w} 0H${w}V${h * 0.68}L0 ${h}L${-w} ${h * 0.68}Z`} f={f} /><path d={`M${-w + 9} 9V${h * 0.68 - 6}L0 ${h - 10}L${w - 9} ${h * 0.68 - 6}V9M${-w + 2} 20H${w - 2}`} stroke={`var(--x${stitch})`} strokeWidth="2.6" strokeDasharray="7 7" /><Dot x={-w + 5} y={5} r={3.4} f="k" /><Dot x={w - 5} y={5} r={3.4} f="k" /></g>
);
export const Trophy = ({ f = 'b' }: { f?: string }) => <g><S d="M-30 -84Q-54 -88 -50 -66Q-46 -50 -22 -50M30 -84Q54 -88 50 -66Q46 -50 22 -50" f="none" /><S d="M-32 -92H32Q32 -42 0 -36Q-32 -42 -32 -92Z" f={f} /><S d="M-6 -38H6L10 -14H-10Z" f={f} /><S d="M-20 -14H20V0H-20Z" f="k" o={0} /><S d="M0 -84L5 -73L17 -72L8 -64L11 -52L0 -59L-11 -52L-8 -64L-17 -72L-5 -73Z" f="p" w={2.2} /></g>;
/** A hedgehog, looking right. */
export const Hedgehog = ({ f = 'm' }: { f?: string }) => <g><S d="M20 -34Q34 -32 46 -14Q48 -9 42 -8L40 0H-26Z" f="s1" /><S d="M28 0L24 -12L32 -18L24 -24L28 -34L18 -34L18 -45L8 -41L3 -52L-5 -44L-14 -51L-18 -40L-29 -43L-28 -32L-39 -30L-33 -21L-42 -13L-32 -9L-34 0Z" f={f} /><Dot x={34} y={-19} r={2.6} /><Dot x={46} y={-12} r={3.4} /><L d="M-16 -30l-4 -5M-2 -32l-2 -6M10 -28l1 -6M-20 -14l-6 -3M-6 -18l-3 -5M8 -14l-1 -6" w={2} /></g>;
/** A rope hanging from 0 0, `h` long. */
export const Rope = ({ h = 160, f = 'm', w = 9 }: { h?: number; f?: string; w?: number }) => <g><T d={`M0 0V${h}`} w={w} f={f} cap="butt" l={2.6} /><L d={Array.from({ length: Math.floor(h / 11) }, (_, i) => `M${-w / 2 + 1} ${i * 11 + 9}L${w / 2 - 1} ${i * 11 + 3}`).join('')} w={1.8} /><L d={`M-3 ${h}l-3 9M0 ${h}v10M3 ${h}l3 9`} w={2.2} /></g>;
/** A drop, its foot at 0 0. */
export const Drop = ({ f = 'a', h = 40 }: { f?: string; h?: number }) => <S d={`M0 ${-h}Q${h * 0.44} ${-h * 0.5} ${h * 0.4} ${-h * 0.28}Q${h * 0.36} 0 0 0Q${-h * 0.36} 0 ${-h * 0.4} ${-h * 0.28}Q${-h * 0.44} ${-h * 0.5} 0 ${-h}Z`} f={f} />;
export const Bolt = ({ f = 'b' }: { f?: string }) => <S d="M6 -84L-22 -34H-5L-16 0L24 -46H5L22 -84Z" f={f} />;
export const Rose = ({ f = 'r', leaf = 'a', h = 46 }: { f?: string; leaf?: string; h?: number }) => <g><L d={`M0 0V${-h}M0 ${-h * 0.62}l-6 -4`} w={3.4} /><S d={`M1 ${-h * 0.3}Q8 ${-h * 0.3 - 16} 24 ${-h * 0.3 - 14}Q20 ${-h * 0.3 + 2} 1 ${-h * 0.3}Z`} f={leaf} w={2.4} /><g transform={`translate(0 ${-h - 9})`}><S d="M0 13Q-10 14 -13 5Q-20 -3 -12 -9Q-10 -17 0 -14Q10 -17 12 -9Q20 -3 13 5Q10 14 0 13Z" f={f} w={2.6} /><L d="M-4 -1Q-4 -8 3 -7Q9 -3 4 3Q-3 7 -9 1M13 5Q8 10 1 7M-12 -9Q-8 -11 -5 -9" w={2} /></g></g>;
export const Star = ({ f = 'b', r = 12 }: { f?: string; r?: number }) => <S d={Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, q = i % 2 ? r * 0.45 : r; return `${i ? 'L' : 'M'}${(q * Math.cos(a)).toFixed(1)} ${(q * Math.sin(a)).toFixed(1)}`; }).join('') + 'Z'} f={f} w={2.4} />;
/** Falling snow, everywhere. */
export const Snow = ({ at }: { at: [number, number][] }) => <>{at.map(([x, y], i) => <Dot key={`${x}.${y}`} x={x} y={y} r={i % 3 ? 3 : 4.4} f="p" />)}</>;
export const Fir = ({ f = 'a', s = 1 }: { f?: string; s?: number }) => <At s={s}><S d="M-5 0V-14H5V0Z" f="m" /><S d="M0 -92L20 -60H11L27 -36H16L33 -12H-33L-16 -36H-27L-11 -60H-20Z" f={f} /></At>;
