// The way to the boat, in six steps, for the game of chapter 8.
import { Ferry, Suitcase } from './p08';
import { F, P, tone, type Mood, type Pose } from './people';
import { House } from './s03';
import { At, L, Many, R } from './things';

/** Where he is after 0, 1… 6 steps, and how he moves there. */
const STOPS: [number, number, Pose, Mood][] = [
  [60, 130, { near: [-6, 8], far: [10, 14] }, 'calm'], [176, 130, { near: [-28, 10], far: [30, 48], legN: [28, 6], legF: [-18, -34], foot: [0, 34] }, 'smile'], [300, 130, { lean: 14, near: [-52, 38], far: [48, 122], legN: [62, -18], legF: [-26, -84], foot: [-6, 60] }, 'worry'],
  [424, 150, { lean: -24, near: [-120, -140], far: [120, 150], legN: [70, -20], legF: [40, -10] }, 'oh'], [520, 150, { near: [-6, 8], far: [40, 100] }, 'talk'], [646, 150, { lean: 16, near: [-60, 38], far: [48, 122], legN: [62, -18], legF: [-26, -84], foot: [-6, 60] }, 'shout'], [772, 116, { near: [-150, -168], far: [146, 160] }, 'joy'],
];
export function Way({ step, still }: { step: number; still: boolean }) {
  const [x, y, pose, mood] = STOPS[step], cam = Math.min(620, Math.max(0, x - 110)), sail = step === 6 ? 60 : 0, slide = still ? undefined : 'transform 1.1s cubic-bezier(.4, 0, .3, 1)';
  return (
    <svg className="nu-street" viewBox="0 0 300 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <R x={-60} y={-90} w={420} h={300} t={8} /><g fill="#fff"><Many n={34} make={(a, b, c, i) => <circle key={i} cx={-20 + a * 340} cy={-40 + b * 90} r={0.6 + c} />} /></g><circle cx="244" cy="8" r="13" fill={tone(1)} />
      <g style={{ transform: `translateX(${-cam}px)`, transition: slide }}>
        <R x={480} y={104} w={700} h={90} t={6} /><g stroke={tone(4)} strokeWidth="2" strokeLinecap="round"><Many n={30} make={(a, b, c, i) => <path key={i} d={`M${560 + a * 420} ${112 + b * 44}h${8 + c * 14}`} />} /></g>
        {[[-20, 62, 96, 6], [48, 50, 78, 5], [236, 60, 88, 6], [300, 52, 70, 5], [356, 40, 92, 7]].map(([hx, w, h, t]) => <At key={hx} x={hx} y={126}><House w={w} h={h} t={t} roof={9} win={1} cols={w > 56 ? 3 : 2} /></At>)}
        <F t={9} d="M-80 126H400V146H440V156H700V220H-80Z" /><R x={-80} y={126} w={480} h={4} t={5} /><R x={400} y={146} w={40} h={3} t={5} /><R x={440} y={156} w={262} h={3} t={5} />
        <g fill={tone(3)}>{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${104 + i * 13} 134h8l-2 12h-9Z`} />)}</g><g transform="translate(140 122)"><R x={-26} y={-22} w={52} h={17} t={4} r={5} /><R x={-14} y={-34} w={30} h={14} t={4} r={4} /><R x={-9} y={-31} w={9} h={9} t={1} /><R x={3} y={-31} w={9} h={9} t={1} /><circle cx="-14" cy="-4" r="6" fill={tone(9)} /><circle cx="14" cy="-4" r="6" fill={tone(9)} /></g>
        <F t={2} d="M414 146q8 -8 16 -1q-4 1 -6 -1q-2 4 -10 2Z" />
        <g transform="translate(556 158)"><R x={-24} y={-86} w={52} h={86} t={5} /><R x={-30} y={-92} w={64} h={9} t={3} /><R x={-16} y={-66} w={36} h={34} t={1} /><P who="awa" x={2} y={42} s={0.5} flip mood="smile" cut="waist" pose={{ near: [20, 90], far: [130, 160] }} more={{ top: 4, skin: 7 }} /><R x={-24} y={-32} w={52} h={32} t={5} /><R x={-28} y={-34} w={60} h={5} t={3} /></g>
        <g style={{ transform: `translateX(${sail}px)`, transition: slide }}><At x={792} y={168} s={1.1}><Ferry /></At></g><F t={4} d="M690 156L730 134V139L692 161Z" o={step === 6 ? 0 : 1} />
        <g style={{ transform: `translate(${x + sail * 0.9}px, ${y}px)`, transition: slide }}><P who="basile" x={0} y={0} s={0.52} mood={mood} pose={pose} /><At x={-14} y={step === 3 ? -64 : -44} s={0.5}><Suitcase t={4} /></At></g>
        <L d="M470 156V80Q470 72 478 72" t={7} w={3} /><circle cx="480" cy="75" r="5" fill="#fff" />
      </g>
    </svg>
  );
}
