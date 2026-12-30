// The cover: gold pressed into red cloth. A dial with twelve hours, stopped at
// ten to midnight; it starts again, on the real time, when the reader has
// finished the chapters.
import { memo, useEffect, useState } from 'react';
import { onDial, rosette, ticks } from '../../art/geometry';

const W = 305.5;
const H = 431;
const CX = W / 2;
const CY = 272;
const HOURS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

const ROSE = rosette(CX, CY, 69, { waves: 16, lines: 9, depth: 0.27, points: 192 });
const ROSE_IN = rosette(CX, CY, 33, { waves: 12, lines: 6, depth: 0.3, points: 120 });
const MINUTES = ticks(CX, CY, 97.5, 101.5, 60, i => i % 5 === 0);
const HOUR_TICKS = ticks(CX, CY, 96, 101.5, 12);
const RAYS = ticks(CX, CY, 119, 330, 120);

/** The fan in a corner of the frame. */
const corner = (x: number, y: number, sx: number, sy: number) => {
  let d = '';
  for (const r of [9, 14, 19, 24]) d += `M${x + sx * r} ${y}A${r} ${r} 0 0 ${sx * sy > 0 ? 1 : 0} ${x} ${y + sy * r}`;
  for (const a of [18, 36, 54, 72]) {
    const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180);
    d += `M${(x + sx * 9 * c).toFixed(1)} ${(y + sy * 9 * s).toFixed(1)}L${(x + sx * 24 * c).toFixed(1)} ${(y + sy * 24 * s).toFixed(1)}`;
  }
  return d;
};
const CORNERS = corner(20, 20, 1, 1) + corner(W - 20, 20, -1, 1) + corner(20, H - 20, 1, -1) + corner(W - 20, H - 20, -1, -1);

/** Everything that is pressed in gold, in one colour: drawn twice, the first time as its own shadow. */
const Pressed = memo(function Pressed({ ink }: { ink: string }) {
  return (
    <g stroke={ink} fill="none" strokeLinecap="round">
      <rect x="12" y="12" width={W - 24} height={H - 24} rx="3" strokeWidth="1.5" />
      <rect x="16.5" y="16.5" width={W - 33} height={H - 33} rx="1.5" strokeWidth=".6" />
      <path d={CORNERS} strokeWidth=".7" />
      <circle cx={CX} cy={CY} r="113" strokeWidth="1.6" />
      <circle cx={CX} cy={CY} r="109.5" strokeWidth=".5" />
      <circle cx={CX} cy={CY} r="103" strokeWidth=".9" />
      <path d={MINUTES} strokeWidth=".7" />
      <path d={HOUR_TICKS} strokeWidth="1.7" />
      <circle cx={CX} cy={CY} r="72" strokeWidth=".7" />
      <g fill={ink} stroke="none" textAnchor="middle" className="bk-cover-serif">
        <text x={CX} y="50" className="bk-cover-caps" fontSize="8.4">Les temps du français</text>
        <text x={CX} y="92" fontSize="41">Un temps</text>
        <text x={CX} y="131" fontSize="41">pour tout</text>
        {HOURS.map((h, i) => (
          <text key={h} fontSize="14.5" transform={`rotate(${i * 30} ${CX} ${CY}) translate(${CX} ${CY - 79.5})`}>{h}</text>
        ))}
        <text x={CX} y={H - 25.5} className="bk-cover-caps" fontSize="6.6">Learn French with Natives</text>
      </g>
    </g>
  );
});

const hourHand = `M0 6L-1.5 0L-1.1 -31A4.6 4.6 0 1 1 1.1 -31L1.5 0ZM0 -34.6m-2.6 0a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0ZM-1.1 -39.6L0 -52L1.1 -39.6Z`;
const minuteHand = `M0 8L-1.3 0L-.9 -56A3.7 3.7 0 1 1 .9 -56L1.3 0ZM0 -58.8m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0ZM-.8 -62.6L0 -88L.8 -62.6Z`;

function useNow(running: boolean) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, [running]);
  return now;
}

export function CoverArt({ won: [running] }: { won: boolean[] }) {
  const now = useNow(running);
  const h = running ? (now.getHours() % 12) + now.getMinutes() / 60 : 11 + 50 / 60;
  const m = running ? now.getMinutes() + now.getSeconds() / 60 : 50;
  const second = running ? now.getSeconds() : 34;
  const hand = (deg: number, d: string, width = 0) => (
    <>
      <path d={d} fillRule="evenodd" transform={`translate(${CX + 1} ${CY + 1.8}) rotate(${deg})`} fill="#3d0510" opacity=".6" />
      <path d={d} fillRule="evenodd" transform={`translate(${CX} ${CY}) rotate(${deg})`} fill="url(#bk-foil-tenses)" stroke="url(#bk-foil-tenses)" strokeWidth={width} />
    </>
  );
  const [sx, sy] = onDial(CX, CY, 84, second / 5);
  const [tx, ty] = onDial(CX, CY, -16, second / 5);
  return (
    <svg className="bk-cover-art" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="bk-foil-tenses" className="bk-foil" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={W} y2={H} spreadMethod="reflect">
          <stop offset="0" stopColor="#b98232" />
          <stop offset=".16" stopColor="#f0d390" />
          <stop offset=".3" stopColor="#c9943f" />
          <stop offset=".46" stopColor="#fdf0c4" />
          <stop offset=".6" stopColor="#cf9c48" />
          <stop offset=".8" stopColor="#efd08a" />
          <stop offset="1" stopColor="#a87128" />
        </linearGradient>
        <radialGradient id="bk-rays-tenses" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r="250">
          <stop offset=".45" stopColor="#e6bf74" stopOpacity=".5" />
          <stop offset="1" stopColor="#e6bf74" stopOpacity=".08" />
        </radialGradient>
        <clipPath id="bk-frame-tenses"><path d={`M17 ${CY - 126}H${W - 17}V${H - 42}H17Z`} /></clipPath>
      </defs>
      <path d={RAYS} stroke="url(#bk-rays-tenses)" strokeWidth=".55" clipPath="url(#bk-frame-tenses)" />
      <circle cx={CX} cy={CY} r="113" fill="#5d0b18" opacity=".55" />
      <g transform="translate(.7 1)" opacity=".62"><Pressed ink="#3a0410" /></g>
      <Pressed ink="url(#bk-foil-tenses)" />
      <g fill="none" stroke="url(#bk-foil-tenses)">
        <path d={ROSE} strokeWidth=".42" opacity=".78" />
        <path d={ROSE_IN} strokeWidth=".42" opacity=".9" />
      </g>
      {hand(h * 30, hourHand)}
      {hand(m * 6, minuteHand)}
      <g className={running ? undefined : 'bk-stuck'} style={{ transformOrigin: `${CX}px ${CY}px` }}>
        <path d={`M${tx} ${ty}L${sx} ${sy}`} stroke="#fff1c4" strokeWidth=".9" strokeLinecap="round" />
      </g>
      <circle cx={CX} cy={CY} r="4.4" fill="url(#bk-foil-tenses)" stroke="#5a2b0c" strokeWidth=".4" />
      <circle cx={CX} cy={CY} r="1.3" fill="#6b1420" />
    </svg>
  );
}

/** The spine: the title in small letters, between raised bands. */
export function SpineArt() {
  return (
    <svg className="bk-cover-art" viewBox="0 0 34 431" preserveAspectRatio="none" aria-hidden="true">
      <g fill="none" stroke="#d9aa55" strokeWidth="1">
        <path d="M0 34H34M0 39H34M0 96H34M0 335H34M0 392H34M0 397H34" />
      </g>
      <g className="bk-cover-serif" fill="#e7c27a" textAnchor="middle">
        <text transform="translate(21.5 215) rotate(90)" fontSize="17" x="0" y="4">Un temps pour tout</text>
        <text x="17" y="71" fontSize="15">XII</text>
        <text x="17" y="369" fontSize="9" className="bk-cover-caps">LFN</text>
      </g>
    </svg>
  );
}
