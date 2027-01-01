// Chapter 14: thirty lanterns on a frozen lake, one for each day. Above, the sky is a voice; below,
// the ice is a page. Somebody comes the other way, with something in his hand.
import { limb, n1 } from '../engrave';
import { AZUR, BRUME, GREGE, Ln, LUEUR, NUIT, OR, own, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Drawing, type Tone } from '../kit';
import { Walker } from '../walkers';

const K = NUIT;
/** The way over the ice, seen from above: aside, and how far. The lanterns get wider apart as they go away. */
const WAY: [number, number][] = [[-1.2, 1], [-0.12, 1.42], [-0.72, 2.05], [-2.2, 2.9], [-1.2, 4.3], [2.2, 6], [6.1, 8]];
const ground = (u: number): [number, number] => {
  const n = WAY.length - 1, i = Math.min(n - 1, Math.floor(u * n)), v = u * n - i, p = (k: number) => WAY[Math.max(0, Math.min(n, k))];
  return [0, 1].map(c => { const [a, b, d, e] = [p(i - 1)[c], p(i)[c], p(i + 1)[c], p(i + 2)[c]]; return b + 0.5 * v * (d - a + v * (2 * a - 5 * b + 4 * d - e + v * (3 * (b - d) + e - a))); }) as [number, number];
};
const STEPS = (() => { const out: [number, number, number][] = [[...ground(0), 0]]; for (let i = 1; i <= 600; i++) { const [x, z] = ground(i / 600), [a, b, l] = out[i - 1]; out.push([x, z, l + Math.hypot(x - a, z - b) / z ** 0.75]); } return out; })();
export const LANTERNS = Array.from({ length: 30 }, (_, i): [number, number, number] => { const goal = (STEPS[600][2] * i) / 29, [x, z] = STEPS.find(k => k[2] >= goal - 1e-9)!; return [196 + (x * 130) / z, 193 + 146 / z, 1.02 / z ** 0.92]; });
const Lantern = ({ x, y, s, lit, t }: { x: number; y: number; s: number; lit: boolean; t: Tone }) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${n1(s * 10) === '0' ? 0.1 : s.toFixed(2)})`}>
    {lit && <><ellipse cx="0" cy="3" rx="42" ry="8" fill={LUEUR} opacity=".34" /><ellipse cx="0" cy="2" rx="24" ry="4.600" fill="#fffbe6" opacity=".7" /><path d="M-7 6H7L4 44H-4Z" fill={LUEUR} opacity=".3" /></>}
    <ellipse cx="0" cy="1" rx="12" ry="3" fill={K} opacity=".5" />
    <path d="M-7 -30C-9 -46 9 -46 7 -30" fill="none" stroke={K} strokeWidth="2.600" /><Sh d="M-10 -28L-7 -34H7L10 -28ZM-11 -2H11V2H-11Z" f="#23304a" k={K} w={1.800} /><path d="M-9 -28H9V-2H-9Z" fill={lit ? '#ffe9a8' : '#3c6186'} stroke={K} strokeWidth="2" /><path d="M0 -28V-2M-9 -15H9" stroke={K} strokeWidth="1.400" />
    {lit && <path className="eq-flame" d="M0 -6C-5 -9 -3 -15 0 -21C3 -15 5 -9 0 -6Z" fill={OR} stroke="#8a5a1c" strokeWidth=".8" />}{s > 0.5 && !lit && <path d="M-9 -28H9V-2H-9Z" fill={t('a1')} />}
  </g>
);
const pine = (x: number, y: number, h: number) => { let d = `M${x - 1.4} ${y}V${n1(y - h * 0.2)}`; for (let i = 0; i < 4; i++) { const b = y - h * (0.14 + i * 0.21), w = h * (0.25 - i * 0.05); d += `L${n1(x - w)} ${n1(b)}L${n1(x - w * 0.3)} ${n1(b - h * 0.17)}`; } d += `L${x} ${n1(y - h)}`; for (let i = 3; i >= 0; i--) { const b = y - h * (0.14 + i * 0.21), w = h * (0.25 - i * 0.05); d += `L${n1(x + w * 0.3)} ${n1(b - h * 0.17)}L${n1(x + w)} ${n1(b)}`; } return `${d}L${x + 1.4} ${n1(y - h * 0.2)}V${y}Z`; };
const SHORE: [number, number, number][] = Array.from({ length: 46 }, (_, i) => [i * 13.4 - 6 + ((i * 7) % 5), 190 + ((i * 3) % 4), 15 + ((i * 11) % 17)]).filter(([x]) => x < 236 || (x > 400 && x < 640)) as [number, number, number][];
/** The sky: curtains of light that are read like a voice. */
const AURORA = Array.from({ length: 17 }, (_, i) => {
  const base = (x: number) => 30 + i * 5.4 + 13 * Math.sin(x / 105 + 0.4 + i * 0.045) + 6 * Math.sin(x / 47 + i * 0.1), amp = (x: number) => (5.2 * Math.abs(Math.sin(x / 128 + 0.5 + i * 0.05)) + 0.8) * (1 - Math.abs(i - 8) / 12);
  let d = `M-8 ${n1(base(-8))}`;
  for (let k = 0; k < 42; k++) { const x = -8 + k * 15; d += `Q${n1(x + 7.5)} ${n1((base(x) + base(x + 15)) / 2 + (k % 2 ? 2 : -2) * amp(x + 7.5))} ${n1(x + 15)} ${n1(base(x + 15))}`; }
  return d;
});
const STARS: [number, number, number][] = [[22, 18, 1.4], [64, 10, 1], [102, 30, 1.2], [148, 14, 1.5], [214, 8, 1], [262, 20, 1.3], [318, 9, 1], [356, 24, 1.5], [410, 11, 1.1], [468, 20, 1.3], [520, 8, 1], [566, 26, 1.4], [590, 12, 1]];
/** Salma, seen from behind: her boots are at 0 0, she is 104 high. */
const Salma = ({ t }: { t: Tone }) => (
  <g>
    <ellipse cx="2" cy="1" rx="24" ry="4" fill={K} opacity=".45" />
    <Sh d="M-10 -46L-12 -4H-3L-1 -42L3 -42L6 -4H14L11 -46Z" f="#23304a" h={t('n2')} k={K} w={1.300} /><Sh d="M-13 -8H-2V2C-6 4 -14 4 -15 0ZM5 -8H15L17 0C16 4 8 4 5 2Z" f="#5c3420" k={K} w={1.200} />
    <Sh d={limb([[-13, -76, 5.500], [-21, -60, 4.600], [-20, -44, 3.800]]) + 'Z'} f={ROUGE} h={t('k2')} k={K} w={1.300} /><circle cx="-20" cy="-41" r="3.600" fill="#23304a" stroke={K} strokeWidth="1" />
    <Sh d="M-6 -86C-14 -84 -17 -78 -17 -68L-19 -36C-8 -31 10 -31 19 -36L17 -68C17 -78 14 -84 6 -86Z" f={ROUGE} h={t('k2')} k={K} w={1.400} /><Ln d="M0 -84V-34M-12 -56H-4M5 -56H13" k={K} w={1} />
    <Sh d={limb([[13, -78, 5.500], [24, -92, 4.600], [31, -108, 3.800]]) + 'Z'} f={ROUGE} h={t('k2')} k={K} w={1.300} /><path d="M29.500 -110C28 -117 31 -120 33 -119C36 -119 37 -114 34.500 -109Z" fill={PEAU[1]} stroke={K} strokeWidth="1" />
    <path d="M-4 -90H4V-84H-4Z" fill={PEAU[1]} stroke={K} strokeWidth="1" />
    <Sh d="M-11 -90C-16 -94 -15 -104 -10 -108C-4 -114 6 -113 11 -107C15 -102 15 -94 11 -90C5 -86 -5 -86 -11 -90Z" f="#241a26" k={K} w={1.200} /><Ln d="M-9 -97a3 3 0 1 1 3 3M-3 -103a3 3 0 1 1 3 3M5 -99a3 3 0 1 1 3 3M-2 -93a3 3 0 1 1 4 1M-8 -104a2 2 0 1 1 3 1" k="#8d6a72" w={1} /><Sh d="M-11.500 -102C-11 -116 11 -116 11.500 -102Q0 -106 -11.500 -102Z" f="#2a6a86" k={K} w={1.200} /><circle cx="0" cy="-115" r="2.800" fill={PAPIER} stroke={K} strokeWidth="1" />
  </g>
);
export const Lac = (side: 0 | 1 | 2): Drawing => t => {
  const id = own(t, 'a1') + 'k';
  return (
    <g>
      <path d="M-10 -10H610V430H-10Z" fill="#0d2240" /><path d="M-10 128H610V200H-10Z" fill="#1d4e86" opacity=".28" /><path d="M-10 142H610V200H-10Z" fill="#1d4e86" opacity=".4" /><path d="M-10 156H610V200H-10Z" fill="#3c6186" opacity=".5" />
      <g fill="none" strokeLinecap="round">{AURORA.map((d, i) => <path key={i} d={d} stroke={['#2f7a63', '#4fa287', '#86c9ab', '#c9e6c8', LUEUR, '#c9e6c8', '#86c9ab', '#4fa287'][(i + 4) % 8]} strokeWidth={n1(2.9 - Math.abs(i - 8) * 0.16)} opacity={n1(0.95 - Math.abs(i - 8) * 0.06)} />)}</g>
      {STARS.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill={PAPIER} />)}
      {/* hills, pines, and the town of the exam */}
      <Sh d="M-10 196V168Q60 138 128 162T262 166T400 158Q470 132 540 156T610 160V196Z" f="#23406b" h={t('a1')} k={K} w={1.300} />
      {SHORE.map(([x, y, h], i) => <path key={i} d={pine(x, y, h)} fill="#122a50" stroke={K} strokeWidth=".8" />)}
      <g transform="translate(286 193)"><Sh d="M-46 0V-16L-38 -24L-30 -16V0ZM-28 0V-22L-19 -31L-10 -22V0ZM34 0V-19L43 -28L52 -19V0ZM54 0V-13L61 -20L68 -13V0ZM70 0V-20L79 -29L88 -20V0ZM92 0V-14L100 -22L108 -14V0Z" f="#3a4f78" k={K} w={1.100} /><Sh d="M-8 0V-36H32V0Z" f="#6b4a2a" h={t('k2v')} k={K} w={1.300} /><Sh d="M-12 -36L12 -50L36 -36Z" f="#23304a" k={K} w={1.300} /><path d="M12 -50V-62L21 -59L12 -56" fill={ROUGE} stroke={K} strokeWidth="1" /><path d="M-4 -30H2V-19H-4ZM22 -30H28V-19H22ZM-4 -14H2V-4H-4ZM22 -14H28V-4H22ZM-41 -12H-36V-6H-41ZM-22 -18H-16V-11H-22ZM40 -15H46V-8H40ZM59 -10H63V-5H59ZM76 -16H82V-9H76ZM98 -11H103V-5H98Z" fill={LUEUR} stroke={K} strokeWidth=".7" /><path d="M7 0V-20Q12 -27 17 -20V0Z" fill="#fff6d0" stroke={K} strokeWidth="1" /><circle cx="12" cy="-38" r="4" fill={PAPIER} stroke={K} strokeWidth="1" /><path d="M12 -38V-40.500M12 -38L14 -37" stroke={K} strokeWidth=".8" /></g>
      {/* the ice: straight lines, like those of a page */}
      <path d="M-10 192H610V430H-10Z" fill="#2c5684" /><path d="M-10 192H610V240H-10Z" fill="#86aecf" opacity=".42" /><path d="M-10 192H610V430H-10Z" fill={t('b1')} />
      <clipPath id={id}><path d="M-10 192H610V430H-10Z" /></clipPath>
      <g clipPath={`url(#${id})`}><Ln d="M40 206H150M-4 218H60M170 212H230M380 204H470M500 214H604M30 246H96M330 240H420M470 256H600M-8 282H70M250 276H330M420 300H560M20 330H110M300 340H380" k="#d3e0e8" w={1.700} o={0.6} /><path d="M282 194L290 224L276 246L296 274M292 194L300 218" stroke={LUEUR} strokeWidth="5" opacity=".18" fill="none" /><Ln d="M30 232L84 246L96 268L150 276M84 246L130 236M468 232L520 246L580 238M520 246L536 274L596 288M536 274L500 300" k="#e9f1f5" w={1.100} o={0.75} /></g>
      {/* the road that has been cleared, and its thirty lanterns */}
      <path d={`M${LANTERNS.map(([x, y, s]) => `${n1(x + 20 * s)} ${n1(y + 3 * s)}`).join('L')}L${[...LANTERNS].reverse().map(([x, y, s]) => `${n1(x + 84 * s)} ${n1(y + 3 * s)}`).join('L')}Z`} fill="#dfeaf0" opacity=".5" />
      {[...LANTERNS].map((l, i) => ({ l, i })).reverse().map(({ l: [x, y, s], i }) => <Lantern key={i} t={t} x={x} y={y} s={s} lit={i < 24 || i === 29} />)}
      {/* the one who comes back */}
      <g transform="translate(168 243) scale(-1 1)">{Walker({ t, x: 0, y: 0, s: 0.5, to: -1, coat: SAPHIR, hair: 'hat', hat: '#1d4e86', dye: GREGE, skin: PEAU[0], up: true })}<g className="eq-hang" style={{ transformOrigin: '-11px -50px' }}><Sh d="M-13 -51C-20 -56 -26 -46 -34 -50L-35 -44C-27 -40 -20 -49 -11 -46Z" f={OR} h={t('k1')} k={K} w={1} /><path d="M-34 -50l-4 -1.500M-34.500 -47.500l-4.500 0M-35 -44.500l-4 1.500" stroke="#8a5a1c" strokeWidth="1" strokeLinecap="round" /></g></g>
      {side !== 1 && <g transform="translate(238 341) scale(.98)">{Salma({ t })}</g>}
      {side === 1 && <>
        {/* a hut of those who fish through the ice: the list hangs on its wall */}
        <ellipse cx="470" cy="402" rx="150" ry="14" fill={K} opacity=".4" />
        <Sh d="M548 92V66H562V98Z" f={GREGE} h={t('n2v')} k={K} w={1.500} /><Ln d="M555 62q-8 -9 1 -17t0 -18" k={PAPIER} w={2.600} o={0.8} />
        <Sh d="M330 120L462 62L596 120V398H330Z" f="#8c2f24" h={t('n2v')} k={K} w={1.800} /><Ln d="M352 112V398M374 102V398M396 93V398M418 83V398M440 74V398M462 64V398M484 73V398M506 83V398M528 93V398M550 102V398M572 112V398" k={K} w={1.100} o={0.8} />
        <Sh d="M312 122L462 52L612 122L606 134L462 68L318 134Z" f={PAPIER} k={K} w={1.700} /><path d="M318 134l3 12l3 -14l4 9l4 -13l3 16l4 -19M606 134l-3 10l-4 -12l-4 14l-4 -18" fill={PAPIER} stroke={K} strokeWidth="1.100" strokeLinejoin="round" />
        <path d="M344 150H586V392H344Z" fill={K} opacity=".4" transform="translate(4 6)" /><Sh d="M340 144H584V388H340Z" f="#a87038" h={t('k2')} k={K} w={1.700} /><path d="M348 152H576V380H348Z" fill="#fbf6e6" stroke={K} strokeWidth="1.300" />
        <g transform="translate(462 112)"><circle r="19" fill={K} /><circle r="16" fill="#ffe9a8" stroke={BRUME} strokeWidth="1.800" /><path d="M-16 0H16M0 -16V16" stroke={K} strokeWidth="1.800" /><path d="M-10 9C-10 2 -6 0 -6 -3C-8 -9 1 -11 1 -4C1 0 6 3 6 9Z" fill={K} /><path d="M-5 -7l-1 -4l3 2zM0 -8l2 -3l.5 4z" fill={K} /></g>
        <circle cx="462" cy="148" r="2.600" fill={K} /><path d="M300 398Q360 386 420 396T540 394T606 398V430H300Z" fill={PAPIER} stroke={K} strokeWidth="1.300" /><path d="M300 398Q360 386 420 396T540 394T606 398V430H300Z" fill={t('b2')} />
      </>}
      {side === 0 && <path d="M-10 344H302V430H-10Z" fill={K} />}
      {side === 2 && <path d="M0 0" stroke={AZUR} />}
    </g>
  );
};
