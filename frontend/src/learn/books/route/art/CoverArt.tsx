// The cover: a yellow diamond on asphalt, and a road that climbs in it. It has twelve lamps, one for
// each point of the licence: a chapter that is finished lights its own, and the car goes on to the next.
// The library loads this file for everybody: it borrows nothing from the pages.
import { memo } from 'react';
import './cover.css';

const W = 305.5, H = 431, CX = 152.75, CY = 281, YELLOW = '#ffc400', INK = '#17191d', TAR = '#33363d';
const n = (x: number) => Math.round(x * 10) / 10;
/** The road: from the lower corner (0) to the upper one (1). */
const at = (t: number): [number, number] => { const y = CY + 132 - t * 264, room = Math.max(0, 118 - Math.abs(y - CY)); return [CX + Math.sin(t * Math.PI * 5) * Math.min(66, room * 0.72), y]; };
const half = (t: number) => 14.5 - t * 7;
const N = 130;
const RIBBON = (() => {
  const a: string[] = [], b: string[] = [];
  for (let i = -4; i <= N + 4; i++) { const t = i / N, [x, y] = at(t), [x1, y1] = at(t - 0.004), [x2, y2] = at(t + 0.004), d = Math.hypot(x2 - x1, y2 - y1), w = half(t) / d; a.push(`${n(x - (y2 - y1) * w)} ${n(y + (x2 - x1) * w)}`); b.unshift(`${n(x + (y2 - y1) * w)} ${n(y - (x2 - x1) * w)}`); }
  return `M${a.join('L')}L${b.join('L')}Z`;
})();
/** The twelve lamps, at equal distances along it. */
const LAMPS = (() => {
  const far = [0]; for (let i = 1; i <= 400; i++) { const [x, y] = at(i / 400), [u, v] = at((i - 1) / 400); far.push(far[i - 1] + Math.hypot(x - u, y - v)); }
  return Array.from({ length: 13 }, (_, k) => { const t = far.findIndex(d => d >= far[400] * (0.075 + k * 0.073)) / 400; return Math.max(0, t); });
})();
const diamond = (r: number, c: number) => `M${CX - c} ${CY - r + c}Q${CX} ${CY - r} ${CX + c} ${CY - r + c}L${CX + r - c} ${CY - c}Q${CX + r} ${CY} ${CX + r - c} ${CY + c}L${CX + c} ${CY + r - c}Q${CX} ${CY + r} ${CX - c} ${CY + r - c}L${CX - r + c} ${CY + c}Q${CX - r} ${CY} ${CX - r + c} ${CY - c}Z`;

export const CoverArt = memo(function CoverArt({ won }: { won: boolean[] }) {
  const next = won.findIndex(x => !x), here = LAMPS[next < 0 ? 12 : next], [x, y] = at(here), [u, v] = at(here + 0.006), s = half(here) / 13;
  return (
    <svg className="bk-cover-art" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
      <path d={diamond(138, 12.5)} fill="#0000004d" transform="translate(4 5)" /><path d={diamond(138, 12.5)} fill="#fff" /><path d={diamond(132.500, 11.500)} fill={INK} /><path d={diamond(129.500, 11)} fill={YELLOW} /><clipPath id="cg-cover-in"><path d={diamond(129.500, 11)} /></clipPath>
      <g clipPath="url(#cg-cover-in)"><path d={RIBBON} fill={TAR} /><path d={`M${Array.from({ length: N + 1 }, (_, i) => at(i / N).map(n).join(' ')).join('L')}`} fill="none" stroke="#fff" strokeWidth="1.500" strokeDasharray="6 5" /></g>
      {won.map((ok, i) => { const t = LAMPS[i], [a, b] = at(t), r = half(t) * 0.62; return <circle key={i} cx={n(a)} cy={n(b)} r={n(r)} fill={ok ? YELLOW : TAR} stroke="#fff" strokeWidth="2" />; })}
      <g transform={`translate(${n(x)} ${n(y)}) rotate(${n((Math.atan2(v - y, u - x) * 180) / Math.PI + 90)}) scale(${n(s * 10) / 10})`}>
        <path d="M-10 -15Q-10 -20 -5 -20H5Q10 -20 10 -15V15Q10 19 6 19H-6Q-10 19 -10 15Z" fill="#f2661a" stroke={INK} strokeWidth="1.600" /><path d="M-7.500 -9Q0 -13 7.500 -9L6.500 -4H-6.500ZM-6.500 10H6.500L7.500 14H-7.500Z" fill="#cfe6f3" /><path d="M-7 -4H7V10H-7Z" fill="#fff0cf" /><path d="M-6 0H6V5H-6Z" fill={YELLOW} stroke={INK} strokeWidth="1" />
      </g>
      <text x="25" y="36" className="bk-cover-caps" fontSize="7.4" fill="#fff">Learn French with Natives</text>
      <text x="22" y="80" className="cg-sign-t" fontSize="41" textLength="143" lengthAdjust="spacingAndGlyphs" fill="#fff">Le code</text>
      <text x="173" y="80" className="cg-sign-t" fontSize="41" textLength="110" lengthAdjust="spacingAndGlyphs" fill="#fff">de la</text>
      <text x="22" y="124" className="cg-sign-t" fontSize="46" textLength="261" lengthAdjust="spacingAndGlyphs" fill={YELLOW}>grammaire</text>
    </svg>
  );
});

export const SpineArt = memo(function SpineArt() {
  return (
    <svg className="bk-cover-art" viewBox="0 0 46 431" preserveAspectRatio="none" aria-hidden="true">
      <text transform="translate(16 30) rotate(90)" className="cg-sign-t" fontSize="22" textLength="272" lengthAdjust="spacingAndGlyphs" fill="#fff">Le code de la grammaire</text>
      <g transform="translate(23 356) rotate(45)"><path d="M-14 -11Q-14 -14 -11 -14H11Q14 -14 14 -11V11Q14 14 11 14H-11Q-14 14 -14 11Z" fill="#fff" /><path d="M-11 -11H11V11H-11Z" fill={YELLOW} stroke={INK} strokeWidth="1.400" /></g><path d="M18 368C28 362 18 356 23 350S24 344 23 343" fill="none" stroke={TAR} strokeWidth="5" />
      <path d="M21.500 392H24.500V400H21.500ZM21.500 406H24.500V414H21.500Z" fill="#fff" />
    </svg>
  );
});
