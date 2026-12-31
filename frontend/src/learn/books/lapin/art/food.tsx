// What one eats. `0 0` is the ground under it; most things are about 40 high.
import type { ReactNode } from 'react';
import { At, Dot, Dots, F, L, O, S } from './ink';

export const Peach = ({ f = 'b', face }: { f?: string; face?: boolean }) => (
  <g><S d="M0 -46Q-26 -54 -32 -28Q-34 0 0 0Q34 0 32 -28Q26 -54 0 -46Z" f={f} /><L d="M0 -46Q-12 -30 -5 -12" w={2.4} /><S d="M2 -47Q8 -66 28 -62Q22 -46 2 -47Z" f="a" /><L d="M0 -46Q-2 -54 -6 -58" w={3.4} />{face && <><Dot x={4} y={-26} /><Dot x={18} y={-26} /><L d="M6 -17q5 5 10 0" w={2.4} /></>}</g>
);
export const Apple = ({ f = 'r', leaf = 'k' }: { f?: string; leaf?: string }) => (
  <g><S d="M0 -30Q-8 -36 -16 -32Q-24 -26 -20 -12Q-14 2 -5 0Q0 -2 5 0Q14 2 20 -12Q24 -26 16 -32Q8 -36 0 -30Z" f={f} /><L d="M0 -30Q0 -38 5 -42" w={3} /><F d="M5 -38Q14 -46 20 -40Q14 -34 5 -38Z" f={leaf} /></g>
);
export const Pear = ({ f = 'b' }: { f?: string }) => <g><S d="M0 -48Q-10 -48 -10 -36Q-11 -28 -18 -20Q-24 0 0 0Q24 0 18 -20Q11 -28 10 -36Q10 -48 0 -48Z" f={f} /><L d="M0 -48Q0 -56 5 -58" w={3} /></g>;
export const Carrot = ({ f = 'b', leaf = 'a' }: { f?: string; leaf?: string }) => <g><S d="M-2 -48Q-14 -66 -20 -62Q-16 -54 -10 -50ZM2 -48Q-2 -70 4 -72Q10 -66 6 -50ZM4 -48Q16 -62 20 -58Q18 -50 10 -46Z" f={leaf} /><S d="M-12 -44Q0 -54 12 -44Q12 -20 0 0Q-12 -20 -12 -44Z" f={f} /><L d="M-11 -36H-3M10 -28H3M-7 -18H-1" w={2.2} /></g>;
export const Onion = ({ f = 'b', face, leaf = 'a' }: { f?: string; face?: 'smile' | 'sleep'; leaf?: string }) => (
  <g><S d="M0 -40Q-10 -58 -16 -60Q-10 -48 -8 -40ZM0 -40Q0 -62 4 -66Q8 -56 5 -40Z" f={leaf} /><S d="M0 -44Q-6 -36 -16 -30Q-28 -20 -22 -8Q-16 0 0 0Q16 0 22 -8Q28 -20 16 -30Q6 -36 0 -44Z" f={f} />{face ? <><L d={face === 'sleep' ? 'M-11 -16q4 3 7 0M4 -16q4 3 7 0' : 'M-11 -14q4 -5 7 0M4 -14q4 -5 7 0'} w={2.4} /><L d="M-3 -8q3 3 6 0" w={2.2} /></> : <L d="M-8 -30Q-16 -16 -9 -3M7 -30Q15 -16 9 -3" w={2.2} />}<L d="M-4 0l-2 5M0 0v6M4 0l2 5" w={2} /></g>
);
export const Lettuce = ({ f = 'a' }: { f?: string }) => <g><S d="M-26 -6Q-40 -18 -28 -26Q-32 -40 -16 -40Q-8 -54 4 -46Q20 -52 24 -36Q38 -32 32 -18Q38 -4 22 -2Q8 4 -4 0Q-20 4 -26 -6Z" f={f} /><L d="M-14 -8Q-14 -26 0 -36M2 -4Q4 -22 14 -32M-20 -18l6 4M20 -20l-8 4" w={2.2} l="p" /></g>;
/** One leaf of salad, that flies. */
export const Leaf = ({ f = 'a' }: { f?: string }) => <g><S d="M-20 0Q-16 -14 -6 -11Q2 -20 10 -11Q22 -10 22 0Q20 9 10 8Q0 15 -8 8Q-18 8 -20 0Z" f={f} /><L d="M-14 0Q4 -3 16 0" w={2} /></g>;
export const Cherry = ({ f = 'r' }: { f?: string }) => <g><O y={-16} r={16} f={f} /><L d="M2 -31Q4 -52 18 -60" w={3.4} /><L d="M-8 -20q1 -6 6 -7" w={3} l="p" /></g>;
export const Strawberry = ({ f = 'r' }: { f?: string }) => <g><S d="M0 0Q-22 -16 -18 -34Q-10 -42 0 -37Q10 -42 18 -34Q22 -16 0 0Z" f={f} /><S d="M-14 -38L-4 -34L0 -46L4 -34L14 -38Q8 -26 0 -28Q-8 -26 -14 -38Z" f="a" />{[[-8, -22], [6, -24], [0, -13], [10, -16]].map(([x, y]) => <Dot key={x} x={x} y={y} r={1.7} f="p" />)}</g>;
export const Bread = ({ f = 'm' }: { f?: string }) => <g><S d="M-46 0Q-54 -20 -30 -22H30Q54 -20 46 0Z" f={f} /><L d="M-26 -20l8 10M-6 -20l8 10M14 -20l8 10" w={2.4} /></g>;
export const Baguette = ({ f = 'm', w = 90 }: { f?: string; w?: number }) => <g><S d={`M${-w} -8Q${-w} -17 ${-w + 16} -17H${w - 16}Q${w} -17 ${w} -8Q${w} 0 ${w - 16} 0H${-w + 16}Q${-w} 0 ${-w} -8Z`} f={f} />{Array.from({ length: Math.floor(w / 15) }, (_, i) => <L key={i} d={`M${-w + 18 + i * 29} -14l10 9`} w={2.4} />)}</g>;
export const Egg = ({ f = 'p' }: { f?: string }) => <S d="M0 -44Q-18 -30 -18 -14Q-16 0 0 0Q16 0 18 -14Q18 -30 0 -44Z" f={f} />;
export const Potato = ({ f = 'm' }: { f?: string }) => <g><S d="M-24 -10Q-30 -28 -10 -30Q4 -40 20 -30Q34 -18 24 -6Q10 4 -8 0Q-20 2 -24 -10Z" f={f} /><Dot x={-8} y={-18} r={2} /><Dot x={8} y={-10} r={2} /><Dot x={14} y={-22} r={2} /></g>;
/** A wedge of cheese, as big as one likes. */
export const Cheese = ({ w = 100, h = 60, f = 'b' }: { w?: number; h?: number; f?: string }) => (
  <g><S d={`M${-w} ${-h * 0.72}L${w * 0.5} ${-h * 1.45}Q${w * 0.95} ${-h * 1.3} ${w} ${-h * 0.72}Z`} f="p" /><S d={`M${-w} ${-h * 0.72}H${w}V0H${-w}Z`} f={f} />
    <O x={-w * 0.52} y={-h * 0.4} r={h * 0.15} f="p" /><O x={w * 0.1} y={-h * 0.24} r={h * 0.1} f="p" /><O x={w * 0.55} y={-h * 0.42} r={h * 0.18} f="p" /><O x={-w * 0.12} y={-h * 0.52} r={h * 0.09} f="p" /><Dots d={`M${-w} -${(h * 0.12).toFixed(0)}H${w}V0H${-w}Z`} r={1.2} /></g>
);
/** A cake with floors; what is on it, in `children`, stands at its top. */
export const Cake = ({ s = 1, children }: { s?: number; children?: ReactNode }) => (
  <At s={s}><S d="M-60 0Q0 10 60 0L64 -6H-64Z" f="p" /><S d="M-52 -6V-40Q0 -50 52 -40V-6Q0 4 -52 -6Z" f="p" /><S d="M-52 -40Q0 -50 52 -40V-26Q46 -18 40 -26Q34 -14 28 -25Q20 -16 14 -25Q6 -12 0 -24Q-8 -14 -14 -25Q-22 -16 -28 -25Q-36 -14 -40 -26Q-48 -18 -52 -26Z" f="b" /><S d="M-36 -44V-72Q0 -82 36 -72V-44Q0 -36 -36 -44Z" f="p" /><S d="M-36 -72Q0 -82 36 -72V-62Q30 -54 24 -61Q16 -52 10 -61Q0 -52 -8 -61Q-16 -52 -22 -61Q-30 -54 -36 -62Z" f="b" />{children && <g transform="translate(0 -76)">{children}</g>}</At>
);
export const Jar = ({ f = 'b', label = true }: { f?: string; label?: boolean }) => <g><S d="M-20 -46H20V-6Q20 0 14 0H-14Q-20 0 -20 -6Z" f={f} /><S d="M-23 -52H23V-44H-23Z" f="p" />{label && <S d="M-14 -34H14V-12H-14Z" f="p" w={2.2} />}</g>;
export const Carafe = ({ f = 'al' }: { f?: string }) => <g><S d="M-9 -58H9L7 -40Q24 -28 20 -6Q18 0 10 0H-10Q-18 0 -20 -6Q-24 -28 -7 -40Z" f="p" /><F d="M-15 -26Q-20 -18 -18.4 -6Q-17 -1.6 -10 -1.6H10Q17 -1.6 18.4 -6Q20 -18 15 -26Q8 -22 0 -26Q-8 -30 -15 -26Z" f={f} /></g>;
export const Steam = ({ x = 0, y = 0 }: { x?: number; y?: number }) => <L d={`M${x - 16} ${y}q-8 -10 0 -20t0 -20M${x} ${y - 6}q-8 -10 0 -20t0 -20M${x + 16} ${y}q-8 -10 0 -20t0 -20`} w={2.8} />;
