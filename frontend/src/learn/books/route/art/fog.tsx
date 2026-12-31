// The fog: flat veils, one behind the other, and what comes out of them.
import { C, n } from './ink';

/** A bank of fog: a flat, wavy sheet from y down to `to`. */
export const Veil = ({ y, to, w = 300, c = '#e3eaee', o = 0.6, k = 0 }: { y: number; to: number; w?: number; c?: string; o?: number; k?: number }) => { const q = w / 4; return <path d={`M-10 ${y}Q${n(q * (0.5 + k))} ${y - 12} ${q * 1.2} ${y - 2}T${n(q * (2.3 - k))} ${y - 4}T${n(q * 3.3)} ${y}T${w + 10} ${y - 6}V${to}H-10Z`} fill={c} opacity={o} />; };
/** A cow, seen from the front: the feet at 0 0, about 130 high. */
export const Cow = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-60 2H60V5H-60Z" fill="#000" opacity=".12" />
    <path d="M-34 -40H-20V0H-34ZM20 -40H34V0H20Z" fill="#f3ead9" /><path d="M-34 -9H-20V0H-34ZM20 -9H34V0H20Z" fill={C.ink} /><path d="M-46 -66Q-48 -100 -28 -104H28Q48 -100 46 -66Q44 -26 0 -26T-46 -66Z" fill="#fbf5e9" /><path d="M-46 -72Q-48 -100 -28 -104H-8Q-6 -78 -24 -66Q-38 -56 -46 -64ZM46 -60Q30 -70 22 -52Q26 -34 34 -40Q46 -48 46 -60Z" fill="#8a4b2a" />
    <path d="M-22 -110Q-46 -118 -48 -104Q-36 -96 -22 -102ZM22 -110Q46 -118 48 -104Q36 -96 22 -102Z" fill="#8a4b2a" /><path d="M-17 -118Q-30 -124 -26 -138M17 -118Q30 -124 26 -138" fill="none" stroke="#e4d9b8" strokeWidth="6" strokeLinecap="round" />
    <path d="M-22 -118Q0 -128 22 -118L19 -82Q18 -62 0 -62T-19 -82Z" fill="#8a4b2a" /><path d="M-7 -122Q0 -124 7 -122L6 -84H-6Z" fill="#fbf5e9" /><path d="M-20 -82Q0 -90 20 -82Q22 -60 0 -60T-20 -82Z" fill="#f0b7a6" /><ellipse cx="-8" cy="-74" rx="3" ry="4" fill="#7d4438" /><ellipse cx="8" cy="-74" rx="3" ry="4" fill="#7d4438" /><path d="M-7 -66Q0 -63 7 -66" stroke="#7d4438" strokeWidth="2" fill="none" strokeLinecap="round" />
    <circle cx="-13" cy="-100" r="4" fill={C.ink} /><circle cx="13" cy="-100" r="4" fill={C.ink} /><circle cx="-14" cy="-101.500" r="1.200" fill="#fff" /><circle cx="12" cy="-101.500" r="1.200" fill="#fff" /><path d="M-12 -58H12V-51H-12Z" fill={C.red} /><path d="M-6 -51H6L8 -39H-8Z" fill={C.yellow} /><circle cy="-38" r="2.500" fill={C.ink} />
  </g>
);
/** What the lamps throw into the fog: two flat beams to the left (`flip`: to the right). */
export const Beam = ({ x, y, len = 120, s = 1, o = 0.5, flip }: { x: number; y: number; len?: number; s?: number; o?: number; flip?: boolean }) => <path transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} d={`M0 -8L${-len} ${-len * 0.24}V${len * 0.3}L0 8Z`} fill="#fff1b8" opacity={o} />;
