// The forest: birds, ferns, trunks, binoculars.
import { F, tone } from './people';
import { L, Many, R } from './things';

export const Bino = () => <g><R x={-3} y={-9} w={17} h={7} t={9} r={2} /><R x={-3} y={-1} w={17} h={7} t={9} r={2} /><R x={11} y={-10} w={4} h={9} t={7} /><R x={11} y={-2} w={4} h={9} t={7} /></g>;
/** A fern that leans; `n` pairs of leaves. */
export const Fern = ({ x, y, s = 1, t = 6, lean = 0 }: { x: number; y: number; s?: number; t?: number; lean?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${lean})`}>{[-58, -28, 4, 34, 62].map((a, k) => <g key={a} transform={`rotate(${a})`}><path d="M0 0Q3 -34 -2 -74" stroke={tone(t + 1)} strokeWidth="1.600" fill="none" />{Array.from({ length: 8 }, (_, i) => { const w = 15 - i * 1.6, at = -10 - i * 8; return <path key={i} d={`M1 ${at}Q${-w * 0.6} ${at - 8} ${-w} ${at - 9}Q${-w * 0.7} ${at + 1} 1 ${at}ZM1 ${at}Q${w * 0.6} ${at - 8} ${w} ${at - 9}Q${w * 0.7} ${at + 1} 1 ${at}Z`} fill={tone(t + (k % 2))} />; })}</g>)}</g>
);
/** A trunk from the top of the picture to its foot at `y`. */
export const Trunk = ({ x, y, w, t = 8, moss = 5 }: { x: number; y: number; w: number; t?: number; moss?: number }) => (
  <g><F t={t} d={`M${x - w / 2} -30V${y - 24}Q${x - w * 0.6} ${y - 6} ${x - w} ${y}H${x + w}Q${x + w * 0.6} ${y - 6} ${x + w / 2} ${y - 24}V-30Z`} /><F t={Math.min(9, t + 1)} d={`M${x + w * 0.12} -30H${x + w / 2}V${y - 24}Q${x + w * 0.6} ${y - 6} ${x + w} ${y}H${x + w * 0.2}Z`} />
    <F t={moss} d={`M${x - w / 2} -30Q${x - w * 0.1} ${y * 0.2} ${x - w * 0.34} ${y * 0.4}T${x - w * 0.24} ${y * 0.72}Q${x - w * 0.3} ${y - 10} ${x - w * 0.5} ${y}H${x - w}Q${x - w * 0.6} ${y - 6} ${x - w / 2} ${y - 24}Z`} />
    <g stroke={tone(Math.min(9, t + 1))} strokeWidth="1.300" strokeLinecap="round"><Many n={Math.round(y / 22)} make={(a, _b, c, i) => <path key={i} d={`M${x - w * 0.2 + a * w * 0.28} ${i * 22 + c * 10}v${8 + c * 8}`} />} /></g></g>
);
/** A woodpecker on the side of a trunk, its beak to the left. */
export const Pivert = () => (
  <g>
    <path d="M-4 24L-20 20M-2 34L-18 32" stroke={tone(9)} strokeWidth="2.600" strokeLinecap="round" /><F t={9} d="M6 40Q12 64 2 84L-6 82Q-2 60 -4 42Z" />
    <F t={4} d="M-8 -14Q18 -18 20 14Q20 38 6 50Q-6 44 -10 26Q-16 6 -8 -14Z" /><F t={2} d="M-8 -14Q-16 6 -10 26Q-6 44 2 48Q4 18 -2 -12Z" /><F t={6} d="M6 -8Q26 4 18 34Q14 48 6 56Q0 26 6 -8Z" />
    <circle cx="-4" cy="-24" r="14" fill={tone(4)} /><F t={8} d="M-18 -28Q-10 -44 10 -34Q14 -26 10 -14Q4 -26 -18 -28Z" /><F t={9} d="M-16 -25L-44 -20L-15 -17Z" /><F t={8} d="M-15 -20L-2 -19L-6 -12Q-12 -12 -15 -20Z" /><circle cx="-8" cy="-24" r="3.400" fill="#fff" /><circle cx="-9" cy="-24" r="1.500" fill={tone(9)} />
  </g>
);
/** A round little bird that looks at you sideways, its feet at 0 0. `k`: which of the four. */
export const Bird = ({ t, k = 0, up }: { t: number; k?: number; up?: boolean }) => (
  <g>
    {!up && <path d="M-4 0V-8M5 0V-8" stroke={tone(9)} strokeWidth="1.800" strokeLinecap="round" />}
    <F t={t + 2} d="M-14 -20L-38 -8L-34 -2L-10 -10Z" /><F t={t} d="M-20 -22Q-18 -44 4 -44Q24 -42 23 -22Q22 -6 2 -6Q-16 -6 -20 -22Z" /><F t={Math.max(0, t - 2)} d="M2 -6Q22 -6 23 -22Q22 -30 16 -28Q10 -14 -8 -10Q-4 -6 2 -6Z" />
    {up ? <><F t={t + 2} d="M-10 -28Q-34 -56 -26 -78Q-2 -66 6 -32Z" /><F t={t + 1} d="M4 -32Q16 -66 38 -72Q38 -44 14 -26Z" /></> : <F t={t + 1} d="M-16 -26Q-4 -34 8 -24Q0 -12 -20 -12Q-26 -14 -30 -10Q-24 -22 -16 -26Z" />}
    <F t={8} d="M21 -36L35 -31L22 -28Z" /><circle cx="13" cy="-34" r="4.400" fill="#fff" /><circle cx="14.200" cy="-34" r="2.100" fill={tone(9)} />
    {k === 1 && <path d="M2 -43Q-4 -56 -10 -54M4 -44Q2 -58 -2 -59" stroke={tone(t + 2)} strokeWidth="3" fill="none" strokeLinecap="round" />}{k === 2 && <F t={t + 3} d="M-8 -41Q4 -52 21 -39Q8 -40 -8 -41Z" />}{k === 3 && <L d="M-2 -10Q8 -12 14 -18M4 -8Q14 -10 18 -15" t={t + 2} w={1.600} />}
  </g>
);
