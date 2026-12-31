// The cover: the suitcase on the quay, in the evening light. Each chapter that is finished
// sticks the label of its place on it.
import { memo } from 'react';
import './cover.css';
import { dark, P } from './ink';
import { Case, Glow, PanamaHat, Plane } from './kit';
import { Label } from './labels';

const W = 305.5, H = 431;
/** Where each label goes on the suitcase: x, y, size, turn. */
const SPOTS: [string, number, number, number, number][] = [
  ['bruxelles', 88, 292, 0.86, -8], ['abidjan', 140, 287, 0.86, 7], ['geneve', 191, 290, 0.84, -5], ['paris', 114, 332, 0.84, 5], ['nice', 165, 327, 0.84, -10], ['lyon', 219, 329, 0.74, 4],
  ['marrakech', 78, 341, 0.76, -6], ['fort-de-france', 137, 368, 0.8, -4], ['luxembourg', 182, 363, 0.8, 8], ['quebec', 96, 377, 0.76, 10], ['dakar', 222, 369, 0.72, -9], ['papeete', 230, 292, 0.74, 9],
];

export const CoverArt = memo(function CoverArt({ won }: { won: boolean[] }) {
  return (
    <svg className="bk-cover-art" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
      <path d={`M0 0H${W}V${H}H0Z`} fill={P.navy} />
      <Glow x={152} y={300} r={[236, 192, 150, 112, 78]} inks={['#22628a', '#4694a4', P.sun, '#fbd27a', P.white]} />
      <path d={`M0 300H${W}V${H}H0Z`} fill={P.sea} /><path d="M0 300L26 282L48 296L78 270L104 292L120 300ZM196 300L226 276L246 292L276 266L306 288V300Z" fill="#2c6c86" />
      <path d="M112 306h80v4h-80ZM86 318h132v5h-132ZM104 332h96v6h-96Z" fill="#fbd27a" /><path d="M14 312h46v3H14ZM246 316h50v3h-50ZM8 334h36v4H8Z" fill={P.lagoon} />
      {/* the quay */}
      <path d={`M0 372H${W}V${H}H0Z`} fill={P.woodD} /><path d={`M0 372H${W}V379H0Z`} fill={P.orange} />
      <path d={`M40 379L6 ${H}M92 379L76 ${H}M150 379V${H}M208 379L226 ${H}M262 379L298 ${H}`} stroke={P.ink} strokeWidth="1.6" opacity=".45" />
      <path d={`M56 392L24 ${H}H282L250 392Z`} fill={P.ink} opacity=".72" />
      <Case x={153} y={398} s={2.02} fill={P.orange} />
      {SPOTS.map(([id, x, y, s, turn], i) => (won[i] ? <Label key={id} id={id} x={x} y={y} s={s} turn={turn} /> : null))}
      <PanamaHat x={214} y={258} s={1.5} turn={-3} />
      <path d={`M${W} 214Q262 224 232 204T186 172`} fill="none" stroke={P.white} strokeWidth="1.8" strokeDasharray="5 4" /><Plane x={174} y={164} s={0.3} turn={33} flip />
      <text x="24" y="38" className="bk-cover-caps" fontSize="7.4" fill={P.cream}>Learn French with Natives</text>
      <text x="21" y="87" className="vy-poster" fontSize="56" textLength="118" lengthAdjust="spacingAndGlyphs" fill={P.sun}>Bon</text>
      <text x="21" y="137" className="vy-poster" fontSize="56" textLength="262" lengthAdjust="spacingAndGlyphs" fill={P.white}>voyage !</text>
      <text x="153" y="69" className="vy-line" fontSize="11.4" fill={P.cream}>Le français du voyage</text><text x="153" y="85" className="vy-line" fontSize="11.4" fill={P.cream}>en douze étapes</text>
    </svg>
  );
});

export const SpineArt = memo(function SpineArt() {
  return (
    <svg className="bk-cover-art" viewBox="0 0 46 431" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 0H46V431H0Z" fill={P.navy} /><path d="M0 18H46V26H0Z" fill={P.sun} /><path d="M0 26H46V30H0Z" fill={P.orange} />
      <text transform="translate(14 46) rotate(90)" className="vy-poster" fontSize="28" textLength="212" lengthAdjust="spacingAndGlyphs" fill={P.white}>Bon voyage !</text>
      <path d="M0 290H46V431H0Z" fill={P.orange} /><path d="M0 306H46V318H0ZM0 396H46V408H0Z" fill={dark(P.orange, 0.5)} /><path d="M0 286H46V291H0Z" fill={P.ink} />
      <g transform="translate(23 357) scale(.98)"><Label id="papeete" /></g>
    </svg>
  );
});
