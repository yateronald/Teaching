// Hands. Four fingers that are not alike, a palm, a wrist: used wherever somebody holds something.
import type { ReactElement } from 'react';
import { limb, n1 } from './engrave';
import { Ln, Sh, type Tone } from './kit';

type Pt = [number, number, number];
/** One finger: its points from the knuckle to the tip, each with its half width. `nail`: where it is seen. */
export function Finger({ t, pts, skin, line, shade, nail }: { t: Tone; pts: Pt[]; skin: string; line: string; shade: string; nail?: 1 | -1 | 0 }): ReactElement {
  const [x, y, w] = pts[pts.length - 1], [a, b] = pts[pts.length - 2], l = Math.hypot(x - a, y - b) || 1, u = [(x - a) / l, (y - b) / l], j = pts[1];
  const r = (Math.atan2(u[1], u[0]) * 180) / Math.PI;
  return (
    <g>
      <Sh d={limb(pts)} f={skin} h={t(shade)} k={line} w={0.85} />
      {nail !== undefined && <ellipse cx={n1(x - u[1] * nail * w * 0.3 - u[0] * 0.2)} cy={n1(y + u[0] * nail * w * 0.3 - u[1] * 0.2)} rx={n1(w * 0.8)} ry={n1(w * 0.52)} transform={`rotate(${n1(r)} ${n1(x)} ${n1(y)})`} fill="#e9b893" stroke={line} strokeWidth=".45" />}
      {pts.length > 2 && <Ln d={`M${n1(j[0] - u[1] * w * 0.7)} ${n1(j[1] + u[0] * w * 0.7)}L${n1(j[0] + u[1] * w * 0.5)} ${n1(j[1] - u[0] * w * 0.5)}`} k={line} w={0.45} />}
    </g>
  );
}
/** The back of a hand, the fingers up and a little closed: the wrist is at 0 0. About 24 wide, 58 high. */
export function HandUp({ t, skin, line, shade = 'k1' }: { t: Tone; skin: string; line: string; shade?: string }): ReactElement {
  const f = (pts: Pt[]) => Finger({ t, pts, skin, line, shade, nail: 0 });
  return (
    <g>
      {f([[8.6, -22, 2.9], [10.6, -33, 2.6], [8.4, -42.500, 2]])}
      {f([[3.6, -26, 3.2], [5, -39, 2.9], [2, -51, 2.2]])}
      <Sh d="M-7 3C-6.500 -5 -8 -10 -10.500 -16C-12.500 -21 -12 -27 -9 -29C-5 -31 6 -29 10 -25C12.500 -22 11 -14 8.500 -9C7 -5 7 -1 7.500 3Z" f={skin} h={t(shade)} k={line} w={0.95} />
      {f([[-2.400, -26, 3.3], [-1.800, -41, 3], [-5.200, -54, 2.3]])}
      {f([[-8.200, -25, 3.2], [-8.800, -38, 2.9], [-12.400, -49.500, 2.2]])}
      <path d="M-10.800 -24C-10 -28 4 -29 11 -23C10 -17 -8 -18 -10.800 -24Z" fill={skin} /><Ln d="M-9.500 -22.500q1.800 -2.600 3.800 -.6M-3.700 -23.800q1.900 -2.600 3.900 -.4M2.600 -23.300q1.700 -2.300 3.600 -.2M7.600 -20.500q1.300 -1.800 2.700 -.2" k={line} w={0.6} />
    </g>
  );
}
