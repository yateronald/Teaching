// The coats of three hundred guests: a few cuts, many cloths.
import { bars, C, checks, Clip, dots, O, P, S } from './kit';

export type Cut = 'long' | 'short' | 'cape' | 'fur' | 'dress';
const CUT: Record<Cut, string> = {
  long: 'M-9 2Q0 7 9 2L24 12Q34 50 34 92L24 94L22 60L25 168H-25L-22 60L-24 94L-34 92Q-34 50 -24 12Z',
  short: 'M-9 2Q0 7 9 2L25 12Q35 48 34 84L24 86L22 56L25 108H-25L-22 56L-24 86L-34 84Q-35 48 -25 12Z',
  cape: 'M-9 2Q0 7 9 2Q36 14 44 150Q0 162 -44 150Q-36 14 -9 2Z',
  fur: 'M-12 0Q0 8 12 0Q32 6 36 30Q44 60 38 92L30 98L26 70Q30 110 28 138Q0 148 -28 138Q-30 110 -26 70L-30 98L-38 92Q-44 60 -36 30Q-32 6 -12 0Z',
  dress: 'M-10 0L-14 22Q-18 40 -12 56L-38 150Q0 162 38 150L12 56Q18 40 14 22L10 0L5 16Q0 20 -5 16Z',
};
export type Cloth = 'plain' | 'stripe' | 'dot' | 'check' | 'fur';
/** A coat on its hook; the hook on 0 0. `f` in the light, `g` for its pattern. */
export const Hanging = ({ x = 0, y = 0, s = 1, cut = 'long', f, g, cloth = 'plain', ticket }: { x?: number; y?: number; s?: number; cut?: Cut; f: string; g: string; cloth?: Cloth; ticket?: string }) => {
  const d = CUT[cut];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 6V-4Q0 -10 5 -9" fill="none" stroke={C.l} strokeWidth="2.400" /><path d="M-20 14Q0 -4 20 14" fill="none" stroke={C.d} strokeWidth="4" />
      <S d={d} f={f} sh={3} /><Clip d={d}>{cloth === 'stripe' && <P d={bars(-44, 0, 90, 170, 9, 2)} f={g} />}{cloth === 'dot' && <P d={dots(-44, 4, 90, 164, 14, 2.600)} f={g} />}{cloth === 'check' && <P d={checks(-44, 0, 90, 170, 11)} f={g} o={0.7} />}{cloth === 'fur' && <P d={Array.from({ length: 10 }, (_, j) => Array.from({ length: 9 }, (_, i) => `M${-44 + i * 11 + (j % 2 ? 5 : 0)} ${j * 15}l5 11l5 -11Z`).join('')).join('')} f={g} />}<P d="M0 -10H60V190H0Z" f="n" o={0.2} /></Clip>
      {(cut === 'long' || cut === 'short') && <><S d="M-9 2L-18 18L-9 26L0 52L-3 14ZM9 2L18 18L9 26L0 52L3 14Z" f={g} sh={1.500} /><P d={`M-.800 52H.800V${cut === 'long' ? 166 : 107}H-.800Z`} f="n" o={0.4} />{[64, 82].map(q => <O key={q} x={-5} y={q} r={2.400} f="l" />)}</>}
      {ticket && <><path d="M12 30V44" stroke={C.r} strokeWidth="1.400" /><S d="M4 44H20V62H4Z" f={ticket} sh={1.500} /></>}
    </g>
  );
};
const LIST: [Cut, string, string, Cloth][] = [['long', 'd', 'x', 'stripe'], ['short', 'w', 'r', 'plain'], ['fur', 'k', 'j', 'fur'], ['long', 'q', 'v', 'check'], ['dress', 'h', 'b', 'dot'], ['long', 'x', 'l', 'plain'], ['cape', 'p', 'y', 'dot'], ['short', 'y', 'z', 'stripe'], ['long', 'r', 'w', 'check'], ['fur', 'v', 'z', 'fur'], ['short', 'l', 'd', 'check'], ['dress', 'i', 'x', 'stripe']];
/** A whole rail of them, from x to x + n × gap. */
export const Row = ({ x, y, n, gap = 34, s = 0.6, from = 0 }: { x: number; y: number; n: number; gap?: number; s?: number; from?: number }) => <>{Array.from({ length: n }, (_, i) => { const [cut, f, g, cloth] = LIST[(i * 5 + from) % 12]; return <Hanging key={i} x={x + i * gap} y={y + 6 * s} s={s} cut={cut} f={f} g={g} cloth={cloth} ticket={i % 3 === 0 ? 'i' : undefined} />; })}</>;
