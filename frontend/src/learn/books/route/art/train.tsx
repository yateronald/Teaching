// The small train of the country, red and cream, and what a level crossing is made of.
import { C, dark } from './ink';

const RED = '#c23a2b', CREAM = '#f6e9cb';
/** From the side, going to the right; `n` carriages. 0 0: the rail, at its nose; each carriage is 132 long and 58 high. */
export const Train = ({ x = 0, y = 0, s = 1, n = 3 }: { x?: number; y?: number; s?: number; n?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({ length: n }, (_, i) => { const a = -132 * (i + 1); return (
    <g key={i} transform={`translate(${a} 0)`}>
      <path d={i ? 'M2 -8V-54Q2 -58 6 -58H128Q132 -58 132 -54V-8Z' : 'M2 -8V-54Q2 -58 6 -58H104Q118 -58 124 -44L132 -24V-8Z'} fill={CREAM} /><path d={i ? 'M2 -29H132V-8H2Z' : 'M2 -29H130L132 -24V-8H2Z'} fill={RED} /><path d={i ? 'M2 -58H132V-54H2Z' : 'M2 -58H108L112 -54H2Z'} fill={dark(RED, 0.4)} /><path d="M2 -14H132V-8H2Z" fill={dark(RED, 0.3)} />
      <path d={[26, 44, 62, 80].map(q => `M${q} -50h13v15h-13Z`).join('')} fill="#2f4a5c" /><path d={i ? 'M98 -50H111V-35H98ZM116 -50H127V-35H116Z' : 'M100 -50H110Q115 -48 119 -35H100Z'} fill="#a9cfe2" /><path d="M8 -51H19V-14H8Z" fill={dark(CREAM, 0.14)} /><path d="M10 -48H17V-32H10Z" fill="#2f4a5c" />
      <g fill="#e9c39c"><circle cx="33" cy="-40" r="4" /><circle cx="68" cy="-40" r="4" /></g><g fill={i % 2 ? C.wood : C.tar0}><path d="M29 -41A4 4 0 0 1 37 -41ZM64 -41A4 4 0 0 1 72 -41Z" /></g>
      <g fill={C.tar0}><path d="M14 -8H46V-3H14ZM88 -8H120V-3H88Z" /><circle cx="22" cy="-5" r="5" /><circle cx="38" cy="-5" r="5" /><circle cx="96" cy="-5" r="5" /><circle cx="112" cy="-5" r="5" /></g>{!i && <circle cx="126" cy="-19" r="3" fill="#ffe9a0" />}
    </g>
  ); })}</g>
);
/** Beside the rails: the white cross, and its two red lamps. The foot at 0 0; about 130 high. */
export const Cross = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-3 0V-112H3V0Z" fill="#9aa0a8" /><g transform="translate(0 -108)">{[35, -35].map(a => <g key={a} transform={`rotate(${a})`}><path d="M-34 -6H34V6H-34Z" fill={C.ink} /><path d="M-32.500 -4.500H32.500V4.500H-32.500Z" fill="#fff" /><path d="M-32.500 -4.500H-18V4.500H-32.500ZM18 -4.500H32.500V4.500H18Z" fill={C.red} /></g>)}</g><circle cx="-15" cy="-70" r="11" fill={C.ink} /><circle cx="15" cy="-70" r="11" fill={C.ink} /><path d="M-15 -73H15V-67H-15Z" fill={C.ink} /><circle cx="-15" cy="-70" r="7" fill="#ff4a3d" /><circle cx="15" cy="-70" r="7" fill="#6b2a28" /></g>
);
/** The barrier: its post, and the arm that goes to the right (`up`: open). */
export const Barrier = ({ x, y, s = 1, len = 150, up }: { x: number; y: number; s?: number; len?: number; up?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><g className="cg-arm" style={{ transform: `translate(0px, -34px) rotate(${up ? -78 : 0}deg)` }}><path d={`M0 -4.500H${len}V4.500H0Z`} fill="#fff" /><path d={Array.from({ length: Math.floor(len / 30) }, (_, i) => `M${8 + i * 30} -4.500h15v9h-15Z`).join('')} fill={C.red} /><path d="M-22 -7H-4V7H-22Z" fill={C.tar2} /></g><path d="M-8 0V-40H8V0Z" fill={C.yellow} /><path d="M2 -40H8V0H2Z" fill={dark(C.yellow)} /></g>
);
