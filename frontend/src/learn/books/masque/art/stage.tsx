// The paper theatre: five or six sheets, one behind the other, and a lamp at the back. A picture
// goes over two pages: 600 by 520 (from y = -14), 300 for each page.
import { useId, type ReactNode } from 'react';
import { useNav } from '../../inside/nav';
import { At, bars, C, Clip, ink, O, P, S, scallop, Sym, zig } from './kit';

export type Side = 0 | 1;
/** One sheet of the picture, for one of the two pages. `far`: 0 at the back (it does not move), 1 in front. */
export interface Layer { far: number; draw: (side: Side) => ReactNode }

/** The light at the back: a round of it, on a coloured paper. */
export function Glow({ x = 300, y = 170, r = 330, from = '#fffaf0', mid = C.c, to = C.h }: { x?: number; y?: number; r?: number; from?: string; mid?: string; to?: string }) {
  const id = `mg${useId().replace(/\W/g, '')}`;
  return <><radialGradient id={id} gradientUnits="userSpaceOnUse" cx={x} cy={y} r={r}><stop offset="0" stopColor={from} /><stop offset=".42" stopColor={mid} /><stop offset="1" stopColor={to} /></radialGradient><rect x="-60" y="-80" width="720" height="600" fill={`url(#${id})`} /></>;
}
/** The picture. What is in front moves a little more than what is behind, when the pointer moves. */
export function Panorama({ layers, side }: { layers: Layer[]; side: Side }) {
  const { reduced } = useNav();
  return (
    <div className={reduced ? 'mq-pano is-still' : 'mq-pano'} aria-hidden="true">
      {layers.map((l, i) => <svg key={i} viewBox={`${side * 300} -14 300 520`} preserveAspectRatio="xMidYMid slice" style={{ ['--far' as string]: l.far }}>{l.draw(side)}</svg>)}
    </div>
  );
}

/** A curtain that is drawn aside, on the left. `w`: how far it comes at the bottom. */
const Drape = ({ f = 'w', g = 'n' }: { f?: string; g?: string }) => {
  const d = 'M-60 -60H92Q84 60 52 132Q34 176 22 196Q30 260 34 372H-60Z';
  return (
    <>
      <S d={d} f={f} sh={4} />
      <Clip d={d}><P d="M-20 -60H-4Q-6 80 -18 180L-24 180Q-16 80 -20 -60ZM18 -60H40Q34 70 8 170L2 176Q20 70 18 -60ZM58 -60H76Q70 60 30 150L24 160Q56 60 58 -60ZM-8 204Q-2 280 -4 380H6Q8 280 2 204ZM12 204Q20 280 18 380H28Q26 280 18 204Z" f={g} o={0.42} /><P d="M46 -60H52Q48 60 18 158L14 164Q44 60 46 -60ZM4 -60H9Q8 70 -8 172L-12 174Q4 70 4 -60ZM80 -60H84Q78 50 46 124L42 130Q74 50 80 -60Z" f="r" o={0.85} /></Clip>
      <S d="M-60 186Q-10 206 28 184L30 200Q-10 224 -60 204Z" f="x" sh={3} /><P d="M-60 190Q-10 210 28.500 188L29 192Q-10 214 -60 194Z" f="l" /><S d="M16 200L28 198L34 236H12Z" f="x" sh={2} /><P d={bars(13, 212, 18, 24, 5, 1.6)} f="d" /><S d="M14 206H30V213H14Z" f="l" sh={1} />
    </>
  );
};
const SHELL = 'M-15 0Q-17 -13 -9 -17L-8 -21L-3.500 -19.500L0 -23L3.500 -19.500L8 -21L9 -17Q17 -13 15 0Z';
interface FrameLook { /** The curtains; `null`: none. */ drape?: [string, string] | null; /** The border at the top and the front of the stage. */ cloth?: string; hem?: string; bulb?: string; shell?: [string, string] | null; /** What hangs or stands at the sides instead of the curtains; drawn for the left. */ side?: ReactNode; cut?: 'scallop' | 'zig' | 'flat' }
/** The frame of the theatre: the curtains, the border at the top, the footlights and the front of the stage. Each room has its own. */
export const frame = ({ drape = ['w', 'n'], cloth = 'n', hem = 'x', bulb = 'l', shell = ['x', 'd'], side: post, cut = 'scallop' }: FrameLook = {}): Layer => ({
  far: 1,
  draw: side => (
    <>
      {(drape || post) && <g transform={side ? 'translate(600 0) scale(-1 1)' : undefined}>{drape && <Drape f={drape[0]} g={drape[1]} />}{post}</g>}
      <g transform="translate(300 0)"><Sym>
        <S d={cut === 'scallop' ? scallop(0, 72, 50, 7, 15, -90) : cut === 'zig' ? zig(0, 70, 50, 7, 17, -90) : 'M0 -90H350V78H0Z'} f={cloth} sh={5} e={0.25} />
        <path d={cut === 'scallop' ? `M0 66${'a25 15 0 0 0 50 0'.repeat(7)}` : cut === 'zig' ? `M0 63${'l25 17l25 -17'.repeat(7)}` : 'M0 71H350'} fill="none" stroke={ink(hem)} strokeWidth="3" />
        {bulb !== 'none' && Array.from({ length: 7 }, (_, i) => <g key={i}><path d={`M${25 + i * 50} ${cut === 'flat' ? 78 : 86}V93`} stroke={ink(hem)} strokeWidth="2" /><O x={25 + i * 50} y={96} r={3.6} f={bulb} sh={1.500} /></g>)}
      </Sym></g>
      <S d="M-60 372H660V540H-60Z" f={cloth} sh={-5} e={0.2} /><P d="M-60 377H660V379.500H-60Z" f={hem} />
      {shell && Array.from({ length: 7 }, (_, i) => <At key={i} x={side * 300 + i * 50} y={374}><S d={SHELL} f={shell[0]} sh={0} e={0.35} /><P d="M-9 -1L-6.500 -14L-4.500 -14L-5.500 -1ZM-1.500 -1L-1 -17H1L1.500 -1ZM9 -1L6.500 -14L4.500 -14L5.500 -1Z" f={shell[1]} /></At>)}
    </>
  ),
});
export const FRAME = frame();
/** What the footlights throw on the scene, under the frame. */
export const Rail = ({ y, x = 0, w = 600, f = 'q', gap = 15, h = 30 }: { y: number; x?: number; w?: number; f?: string; gap?: number; h?: number }) => (
  <><P d={Array.from({ length: Math.floor(w / gap) }, (_, i) => { const a = x + i * gap + gap / 2; return `M${a - 2} ${y - h}h4l1 4q5 ${h * 0.35} 0 ${h * 0.55}l-1 ${h * 0.35}h-4l-1 ${-h * 0.35}q-5 ${-h * 0.2} 0 ${-h * 0.55}Z`; }).join('')} f={f} /><S d={`M${x} ${y - h - 5}h${w}v6h${-w}Z`} f={f} sh={2} /><P d={`M${x} ${y - 4}h${w}v6h${-w}Z`} f={f} /></>
);
export const Candle = ({ x, y, h = 14, f = 'i' }: { x: number; y: number; h?: number; f?: string }) => <><circle cx={x} cy={y - h - 5} r="11" fill="#ffe9a8" opacity=".5" /><P d={`M${x - 2.2} ${y - h}h4.400v${h}h-4.400Z`} f={f} /><path className="mq-flame" d={`M${x} ${y - h - 12}q5 7 0 12q-5 -5 0 -12Z`} fill="#fff6d8" stroke={C.l} strokeWidth="1.600" /></>;
export const Chandelier = ({ x, y, s = 1, f = 'x', g = 'd', halo = 0.5 }: { x: number; y: number; s?: number; f?: string; g?: string; /** The light around it. */ halo?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r="96" cy="6" fill="#fffdf0" opacity={halo} /><P d="M-1.500 -130H1.500V-30H-1.500Z" f={g} />
    <Sym><path d="M0 26Q36 34 44 4M0 14Q60 34 76 -6M0 6Q22 12 24 -10" fill="none" stroke={C[f as 'x']} strokeWidth="4" /><S d="M37 -1H51L48 4H40ZM69 -11H83L80 -6H72ZM18 -15H30L28 -10H20Z" f={f} sh={1} /><Candle x={44} y={-1} /><Candle x={76} y={-11} /><Candle x={24} y={-15} /><O x={20} y={32} r={2.500} f="i" /><O x={34} y={28} r={2.500} f="i" /><O x={56} y={18} r={2.500} f="i" /></Sym>
    <S d="M-5 -32Q-12 -14 -5 -4Q-14 10 -4 22Q-9 30 0 40Q9 30 4 22Q14 10 5 -4Q12 -14 5 -32Z" f={f} sh={2} /><P d="M0 -32H5Q12 -14 5 -4Q14 10 4 22Q9 30 0 40Z" f={g} o={0.6} />
  </g>
);
/** Two people who dance, far away: one paper only. */
export const Waltz = ({ x, y, s = 1, f = 'r', flip, o }: { x: number; y: number; s?: number; f?: string; flip?: boolean; o?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o}><P d="M-3 -58a6 7 0 1 1 9 5Q12 -50 12 -42L24 -46L25 -42L12 -34L13 -18L11 0H6L5 -18L2 0H-3L-3 -22Q-6 -14 -4 0H-28Q-24 -18 -16 -30Q-18 -40 -12 -44Q-17 -47 -16 -52Q-14 -58 -8 -57Q-4 -55 -5 -49L-4 -46Z" f={f} /></g>
);
