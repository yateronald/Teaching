// The furniture of the large pictures: the wall and its window, tables, the sea, plants. A large
// picture is 300 by 300, and drawn wider than that: the frame of the page is not always square.
import type { ReactNode } from 'react';
import { A, C, F, L, X } from './ink';

/** Everything behind: a colour, and a stuff over it. */
export const Wall = ({ f = 'yl', p, y = -200, to = 520 }: { f?: string; p?: string; y?: number; to?: number }) => <F d={`M-200 ${y}H520V${to}H-200Z`} f={f} p={p} />;
/** A table or a floor, with its edge at `y`. */
export function Floor({ y, f = 'w', p, line = true }: { y: number; f?: string; p?: string; line?: boolean }) { return <><F d={`M-200 ${y}H520V520H-200Z`} f={f} p={p} />{line && <L d={`M-200 ${y}H520`} />}</>; }
/** A window, `w` by `h`, and the weather. */
export function Window({ w = 90, h = 110, children, rain = true, frame = 'w' }: { w?: number; h?: number; children?: ReactNode; rain?: boolean; frame?: string }) {
  const drops = Array.from({ length: 26 }, (_, i) => { const x = 6 + ((i * 37) % (w - 14)), y = 4 + ((i * 53) % (h - 20)); return `M${x + 4} ${y}L${x} ${y + 11}`; }).join('');
  return (
    <>
      <X d={`M-6 -6H${w + 6}V${h + 6}H-6Z`} f={frame} /><F d={`M0 0H${w}V${h}H0Z`} f="bl" />
      <svg x="0" y="0" width={w} height={h} viewBox={`0 0 ${w} ${h}`}>{children ?? <><F d={`M0 ${h - 26}Q${w * 0.3} ${h - 44} ${w * 0.55} ${h - 24}T${w} ${h - 30}V${h}H0Z`} f="g" p="hw" /><F d={`M0 ${h - 12}H${w}V${h}H0Z`} f="b" p="wv" /></>}{rain && <path d={drops} stroke="#fff" strokeWidth="1.5" fill="none" />}</svg>
      <L d={`M0 0H${w}V${h}H0Z`} /><L w={4.4} d={`M${w / 2} 0V${h}M0 ${h / 2}H${w}`} /><L w={2.2} l={frame} d={`M${w / 2} 0V${h}M0 ${h / 2}H${w}`} /><X d={`M-12 ${h + 6}H${w + 12}V${h + 13}H-12Z`} f={frame} />
    </>
  );
}
/** The sea, with its small waves. */
export const Sea = ({ y, f = 'b', to = 520 }: { y: number; f?: string; to?: number }) => <><F d={`M-200 ${y}H520V${to}H-200Z`} f={f} p="wv" /><L d={`M-200 ${y}H520`} /></>;
/** A cloud, small. */
export const Cloud = ({ x, y, s = 1, f = 'w' }: { x: number; y: number; s?: number; f?: string }) => <A x={x} y={y} s={s}><X d="M-24 8Q-34 6 -30 -3Q-26 -9 -19 -6Q-16 -18 -4 -16Q6 -20 12 -10Q24 -13 27 -3Q34 6 23 8Z" f={f} /></A>;
export const Lighthouse = ({ s = 1 }: { s?: number }) => <A s={s}><X d="M-8 0L-5.4 -46H5.4L8 0Z" f="w" /><F d="M-7.4 -10L-6.6 -22H6.6L7.4 -10ZM-6 -34L-5.4 -46H5.4L6 -34Z" f="r" /><X d="M-8 0L-5.4 -46H5.4L8 0Z" f="n" p="n" /><X d="M-7 -46H7V-49H-7Z" f="k" /><X d="M-4.4 -49V-57H4.4V-49Z" f="y" /><X d="M-6 -57Q0 -66 6 -57Z" f="r" /></A>;
/** A plant in its pot. */
export const Plant = ({ f = 'r' }: { f?: string }) => <><X d="M0 -22Q-22 -28 -24 -48Q-6 -46 0 -22ZM0 -22Q-6 -50 6 -62Q16 -46 0 -22ZM0 -22Q8 -44 26 -44Q24 -26 0 -22Z" f="g" /><L w={0.9} d="M0 -22Q-8 -34 -18 -43M0 -22Q4 -40 6 -54M0 -22Q12 -32 21 -40" /><X d="M-13 -22H13L10 0H-10Z" f={f} /><F d="M3 -22H13L10 0H3Z" p="h" /><X d="M-15 -26H15V-20H-15Z" f={f} /></>;
/** A lamp that hangs. */
export const Lamp = ({ f = 'r', drop = 40 }: { f?: string; drop?: number }) => <><L w={1.6} d={`M0 -200V${drop}`} /><X d={`M-7 ${drop}H7Q22 ${drop + 8} 25 ${drop + 24}H-25Q-22 ${drop + 8} -7 ${drop}Z`} f={f} /><F d={`M4 ${drop}H7Q22 ${drop + 8} 25 ${drop + 24}H10Q10 ${drop + 8} 4 ${drop}Z`} p="h" /><X d={`M-8 ${drop + 24}Q0 ${drop + 33} 8 ${drop + 24}Z`} f="y" /></>;
export const Sun = ({ x, y, r = 16 }: { x: number; y: number; r?: number }) => <C x={x} y={y} r={r} f="y" />;
/** A small boat with its sail, on 0 0; the mast is 50 high. */
export const Sailboat = ({ f = 'w', hull = 'r', p }: { f?: string; hull?: string; p?: string }) => <><X d="M-1.4 -8V-50H1.4V-8Z" f="o" /><X d="M3 -46Q20 -26 18 -12H3Z" f={f} p={p} /><F d="M10 -36Q20 -24 18 -12H11Q13 -24 10 -36Z" p="h" /><X d="M-3 -40Q-14 -24 -15 -12H-3Z" f={f} p={p} /><X d="M1 -50L10 -47L1 -44Z" f="y" w={1} /><X d="M-20 -9H22L15 1H-13Z" f={hull} /><F d="M10 -9H22L15 1H8Z" p="h" /></>;
