// Bad weather, and the suitcase that did not stay on the roof.
import { C, dark, n } from './ink';

/** A heavy cloud, about 170 wide, its foot at x y. */
export const Heavy = ({ x, y, s = 1, c = '#4a5670', flip }: { x: number; y: number; s?: number; c?: string; flip?: boolean }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><path d="M-86 0A20 20 0 0 1 -72 -32A30 30 0 0 1 -22 -52A34 34 0 0 1 38 -48A24 24 0 0 1 74 -26A15 15 0 0 1 86 0Z" fill={c} /><path d="M-86 0A20 20 0 0 1 -80 -26Q-56 -14 -30 -20T30 -16T84 -14A15 15 0 0 1 86 0Z" fill={dark(c, 0.3)} /></g>;
/** Rain, in a box. */
export const Rain = ({ x, y, w, h, c = '#dbe7f2', step = 15, lean = -0.3, o = 0.6 }: { x: number; y: number; w: number; h: number; c?: string; step?: number; lean?: number; o?: number }) => {
  let d = ''; const cols = Math.floor(w / step), rows = Math.max(1, Math.round(h / 34));
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const a = x + i * step + ((j * 7) % step), b = y + (j * h) / rows + ((i * 13) % 17), len = 11 + ((i * 5 + j * 3) % 7); d += `M${n(a)} ${n(b)}l${n(len * lean)} ${len}`; }
  return <path d={d} stroke={c} strokeWidth="1.700" strokeLinecap="round" fill="none" opacity={o} />;
};
export const Bolt = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M6 0L-14 34H-2L-12 66L18 24H4L16 0Z" fill={C.yellow} />;
/** The suitcase of Farid; `open`: on its way down. 0 0 at its middle, 56 wide. */
export const Valise = ({ x, y, s = 1, r = 0, open, c = '#a3632c' }: { x: number; y: number; s?: number; r?: number; open?: boolean; c?: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {open && <><path d="M-26 -16L-34 -48H20L28 -16Z" fill={dark(c, 0.2)} /><path d="M-22 -18L-29 -44H16L23 -18Z" fill="#f4c8a8" /></>}
    <path d="M-8 -18V-24H8V-18" fill="none" stroke={C.ink} strokeWidth="3.500" /><path d="M-28 -13Q-28 -18 -23 -18H23Q28 -18 28 -13V16Q28 20 23 20H-23Q-28 20 -28 16Z" fill={c} /><path d="M18 -18H23Q28 -18 28 -13V16Q28 20 23 20H18Z" fill={dark(c)} /><path d="M-18 -18H-11V20H-18ZM9 -18H16V20H9Z" fill={dark(c, 0.36)} /><path d="M-17 -8H-12V-3H-17ZM10 -8H15V-3H10Z" fill={C.yellow} />
  </g>
);
export const Sock = ({ x, y, r = 0, c = C.red }: { x: number; y: number; r?: number; c?: string }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-5 -14H5V2Q5 5 8 6L13 9Q15 14 9 14H0Q-5 12 -5 5Z" fill={c} /><path d="M-5 -14H5V-9H-5ZM-5 -4H5V0H-5Z" fill="#fff" /></g>;
