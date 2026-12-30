// The cover: a house of Montréal on a winter evening, and Nadia in front of it. The house
// has twelve windows: each chapter that is finished lights one.
import { memo } from 'react';
import { seeded } from '../../art/geometry';
import { Brick, Door, Lamp, P, Pane, Skyline, Stair, Tree } from './kit';
import { Person } from './people';

const W = 305.5, H = 431;
const r = seeded(29);
const FLAKES = Array.from({ length: 64 }, () => [r() * W, 162 + r() * 258, 0.7 + r() * 1.5] as const);
/** The windows, from the ground up: x, y, width, height. */
const WINDOWS: [number, number, number, number][] = [
  [88, 336, 24, 32], [122, 336, 24, 32], [156, 336, 24, 32], [88, 279, 24, 32], [156, 279, 24, 32], [190, 279, 20, 32], [88, 222, 22, 31], [122, 222, 22, 31], [156, 222, 22, 31], [190, 222, 20, 31], [106, 189, 15, 16], [168, 189, 15, 16],
];

export const CoverArt = memo(function CoverArt({ won }: { won: boolean[] }) {
  const all = won.length === 12 && won.every(Boolean);
  return (
    <svg className="bk-cover-art mt-cover" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
      <path d={`M0 0H${W}V${H}H0Z`} fill={P.night} />
      <path d={`M0 150Q150 120 ${W} 156V${H}H0Z`} fill="#2b4272" /><path d={`M0 212Q160 176 ${W} 218V${H}H0Z`} fill="#355087" />
      <circle cx="262" cy="176" r="17" fill={P.cream} />
      <Skyline y={386} hill="#294071" tower="#243a68" lit={won.some(Boolean) ? P.lamp : undefined} x={56} /><path d="M0 330Q30 312 66 320V400H0Z" fill="#294071" />
      <g>
        <Brick x={76} y={210} w={146} h={184} /><path d="M92 210V184H200V210Z" fill={P.brickD} /><path d="M88 186H204V179H88Z" fill={P.cream} /><path d="M87 180Q120 172 146 176T205 180V175Q170 167 146 170T87 174Z" fill="#fff" />
        <path d="M70 213H228V207H70Z" fill={P.cream} /><path d="M70 208Q80 202 91 204V208ZM201 208Q214 202 228 206V209Z" fill="#fff" /><path d="M76 268H222M76 325H222" stroke={P.cream} strokeWidth="2" opacity=".8" />
        {WINDOWS.map(([x, y, w, h], i) => <Pane key={i} x={x} y={y} w={w} h={h} lit={won[i]} />)}
        <Door x={121} y={276} w={24} h={49} glow={all} /><Door x={191} y={341} w={23} h={52} fill={P.forest} glow={all} />
        <g stroke={P.ink} fill="none"><path d="M112 326.5H224" strokeWidth="4" /><path d={Array.from({ length: 27 }, (_, i) => `M${114 + i * 4.1} 326V312`).join('')} strokeWidth=".9" /><path d="M112 312H224" strokeWidth="2" /></g><path d="M112 309.8H224" stroke="#fff" strokeWidth="2.4" />
      </g>
      <Tree x={40} y={396} s={1.05} look="bare" /><Lamp x={272} y={400} h={92} on />
      <Stair x={256} y={394} w={-44} h={68} snow />
      <path d={`M-4 392Q80 380 160 392T${W + 4} 386V${H + 4}H-4Z`} fill={P.snow} /><path d={`M-4 412Q90 400 190 411T${W + 4} 406V${H + 4}H-4Z`} fill={P.ice} />
      <g transform="translate(146 421) scale(.66)"><Person who="nadia" legs="walk" left={[-14, -4]} right={[16, 8]} boots={P.ink} turn={1} hold={<g><path d="M-4 -2Q0 -9 4 -2" stroke={P.ink} strokeWidth="2.5" fill="none" /><path d="M-19 0H19V31H-19Z" fill={P.coral} /><path d="M-19 8H19M-10 0V31M10 0V31" stroke={P.brickD} strokeWidth="2" /></g>} /></g>
      <g fill="#fff">{FLAKES.map(([x, y, s], i) => <circle key={i} cx={x} cy={y} r={s} opacity={i % 3 ? 0.9 : 0.55} />)}</g>
      <text x="25" y="36" className="bk-cover-caps" fontSize="7.4" fill={P.cream}>Learn French with Natives</text>
      <text x="22" y="84" className="mt-poster" fontSize="46" textLength="196" lengthAdjust="spacingAndGlyphs" fill={P.lamp}>Bonjour,</text>
      <text x="22" y="132" className="mt-poster" fontSize="51" textLength="260" lengthAdjust="spacingAndGlyphs" fill={P.paper}>Montréal !</text>
      <text x="25" y="151" className="mt-cover-line" fontSize="11" fill={P.cream}>Le français des grands débutants, mois par mois</text>
    </svg>
  );
});

export const SpineArt = memo(function SpineArt() {
  return (
    <svg className="bk-cover-art" viewBox="0 0 46 431" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 0H46V431H0Z" fill={P.night} /><path d="M0 22H46V25H0ZM0 29H46V30.5H0Z" fill={P.lamp} />
      <text transform="translate(14.5 48) rotate(90)" className="mt-poster" fontSize="25" textLength="262" lengthAdjust="spacingAndGlyphs" fill={P.paper}>Bonjour, Montréal !</text>
      <path d="M0 334H46V431H0Z" fill={P.brick} /><path d="M0 330H46V336H0Z" fill={P.cream} /><path d="M0 330Q14 325 24 328T46 329V324Q30 319 20 322T0 324Z" fill="#fff" />
      <Pane x={12} y={350} w={22} h={32} lit /><path d="M0 410Q20 402 46 409V431H0Z" fill={P.snow} />
    </svg>
  );
});
