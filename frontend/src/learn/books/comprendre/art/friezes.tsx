// The band above an exercise. It has as many places as the exercise has questions: each answer
// changes one of them, a right one with light, a wrong one without. 300 × 56.
import { n1, waver } from './engrave';
import { AZUR, BRUME, GREGE, Ln, LUEUR, NUIT, OR, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Drawing, type Tone } from './kit';
import { Head, type Hair } from './people';
import { Walker } from './walkers';

export type St = 'right' | 'help' | undefined;
export type Frieze = (st: St[]) => Drawing;
export const HAIRS: Hair[] = ['bun', 'curls', 'cap', 'long', 'bald', 'beanie', 'bob', 'scarf', 'quiff', 'afro', 'short', 'plait'], DYES = ['#241a26', '#6b3d1f', '#b9862f', '#8d8d92'], HATS = [ROUGE, SAPHIR, OR, '#2f7a63'];
export const who = (t: Tone, i: number, x: number, y: number, s: number, more: object = {}) => Head({ t, x, y, s, skin: PEAU[(i * 2) % 3], ink: NUIT, hair: HAIRS[i % 12], dye: DYES[(i * 3) % 4], hat: HATS[i % 4], turn: (i % 3) * 0.6 - 0.6, ...more });
/** Where the places are: the same room for each, from x0 to x1. */
export const slots = (n: number, x0: number, x1: number) => Array.from({ length: n }, (_, i) => ({ i, x: x0 + ((i + 0.5) * (x1 - x0)) / n, w: (x1 - x0) / n }));

/** Chapter 1: the evening train. Right: somebody has got on. */
const wagons: Frieze = st => t => (
  <g>
    <path d="M0 0H300V56H0Z" fill={AZUR} /><g fill="none" stroke={NUIT} strokeWidth="1.500">{Array.from({ length: 5 }, (_, i) => <path key={i} d={waver(0, 300, 1 + i * 3.4, 6, x => 3.4 * (1 - x / 340))} />)}</g>
    <path d="M0 56V26Q60 14 130 24T300 20V56Z" fill="#33557b" stroke={NUIT} strokeWidth=".8" /><path d="M0 47H300V56H0Z" fill={PAPIER} /><path d="M0 47H300V56H0Z" fill={t('n1')} /><path d="M0 50H300" stroke={NUIT} strokeWidth="1.600" />
    <Sh d="M-4 12H274Q292 13 297 34Q299 46 288 46H-4Z" f={SAPHIR} h={t('n2')} k={NUIT} w={1.300} /><path d="M-4 39H297" stroke={OR} strokeWidth="2.200" /><path d="M276 17Q288 19 292 32H276Z" fill={LUEUR} stroke={NUIT} strokeWidth="1" />
    {slots(st.length, 6, 270).map(({ i, x, w }) => { const l = Math.min(26, w - 5); return (
      <g key={i}>
        <svg x={n1(x - l / 2)} y="16" width={n1(l)} height="20" viewBox={`0 0 ${n1(l)} 20`}><path d="M0 0H40V20H0Z" fill={st[i] === 'right' ? LUEUR : st[i] ? '#16305a' : '#6f97b8'} />{st[i] === 'right' && <>{who(t, i, l / 2, 11.500, 0.17)}<path d={`M${n1(l / 2 - 9)} 24Q${n1(l / 2)} 14 ${n1(l / 2 + 9)} 24Z`} fill={HATS[(i + 1) % 4]} stroke={NUIT} strokeWidth=".8" /></>}{st[i] === 'help' && <path d="M0 0H40V20H0Z" fill={t('n3v')} />}{!st[i] && <path d={`M4 20L12 0M9 20L17 0`} stroke={BRUME} strokeWidth="1.300" />}</svg>
        <path d={`M${n1(x - l / 2)} 16h${n1(l)}v20h${n1(-l)}z`} fill="none" stroke={NUIT} strokeWidth="1.400" />
      </g>
    ); })}
    {[20, 34, 90, 104, 160, 174, 230, 244].map(x => <circle key={x} cx={x} cy="47" r="4" fill={GREGE} stroke={NUIT} strokeWidth="1.300" />)}
  </g>
);
/** Chapter 2: windows. Right: the light is on. */
const fenetres: Frieze = st => t => (
  <g>
    <path d="M0 0H300V56H0Z" fill="#31598a" /><path d="M0 0H300V56H0Z" fill={t('n2')} /><Ln d={Array.from({ length: 22 }, (_, i) => `M${(i * 47) % 296} ${3 + ((i * 17) % 50)}h7`).join('')} k={AZUR} w={0.8} />
    {slots(st.length, 4, 296).map(({ i, x, w }) => { const l = Math.min(30, w - 7), on = st[i] === 'right', k = i % 4; return (
      <g key={i}>
        <svg x={n1(x - l / 2)} y="9" width={n1(l)} height="36" viewBox={`0 0 ${n1(l)} 36`}><path d="M0 0H40V36H0Z" fill={on ? LUEUR : st[i] ? '#14305a' : '#7fa3bf'} />
          {on && k !== 2 && <><path d={`M${n1(l / 2 - 10)} 40Q${n1(l / 2)} 22 ${n1(l / 2 + 10)} 40Z`} fill={HATS[i % 4]} stroke={NUIT} strokeWidth=".9" />{who(t, i + 1, l / 2, 18, 0.23, { mouth: k ? 'smile' : 'talk' })}</>}
          {on && k === 2 && <g transform={`translate(${n1(l / 2)} 36)`}><path d="M-7 0C-9 -9 -6 -15 -2 -16C-5 -19 -5 -23 -3 -27L0 -24H3L5 -27C7 -23 7 -19 4 -16C8 -14 9 -7 7 0Z" fill="#1b1520" /><path d="M-.6 -21h1.500M2.600 -21h1.500" stroke={LUEUR} strokeWidth="1.400" /></g>}
          {st[i] === 'help' && <><path d="M0 0H40V36H0Z" fill={t('n3')} /><path d={`M${n1(l / 2)} 0V36`} stroke={NUIT} strokeWidth="1.400" /></>}{!st[i] && <path d="M3 36L17 0M9 36L23 0" stroke={BRUME} strokeWidth="1.400" />}
        </svg>
        <path d={`M${n1(x - l / 2)} 9h${n1(l)}v36h${n1(-l)}z`} fill="none" stroke={NUIT} strokeWidth="3.800" /><path d={`M${n1(x - l / 2)} 9h${n1(l)}v36h${n1(-l)}z`} fill="none" stroke={PAPIER} strokeWidth="2" />
        <path d={`M${n1(x - l / 2 - 3)} 47h${n1(l + 6)}v4h${n1(-l - 6)}z`} fill={BRUME} stroke={NUIT} strokeWidth=".8" /><path d={`M${n1(x - l / 2 - 3)} 47q${n1(l / 4)} -4 ${n1(l / 2)} -2.500t${n1(l / 2 + 6)} 2.500z`} fill={PAPIER} stroke={NUIT} strokeWidth=".6" />
      </g>
    ); })}
  </g>
);
/** Chapter 3: the platform. Right: the traveller sets off. */
const CUTS = ['hat', 'bun', 'beanie', 'long', 'short', 'hood'] as const, LOADS = ['case', 'pack', 'bag', undefined] as const;
const quai: Frieze = st => t => (
  <g>
    <path d="M0 0H300V56H0Z" fill="#7fa5c4" /><path d="M0 0H300V56H0Z" fill={t('n1')} />
    {Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${i * 36 - 8} 0)`}><path d="M4 48V18Q18 2 32 18V48Z" fill={i % 2 ? '#f0cf86' : LUEUR} stroke={NUIT} strokeWidth="1.300" /><path d="M18 10V48M4 26H32" stroke={NUIT} strokeWidth=".9" /></g>)}
    <path d="M0 46H300V56H0Z" fill="#a9c3d3" stroke={NUIT} strokeWidth="1" /><path d="M0 46H300V56H0Z" fill={t('n1')} /><path d="M0 0H300V5H0Z" fill={NUIT} />
    {slots(st.length, 8, 292).map(({ i, x }) => { const on = st[i] === 'right'; return <g key={i}>{on ? Walker({ t, x, y: 51, s: 0.41, coat: [ROUGE, SAPHIR, OR, '#2f7a63'][i % 4], hair: CUTS[i % 6], hat: ['#6b4a2c', ROUGE, SAPHIR][i % 3], dye: DYES[i % 4], skin: PEAU[i % 3], with: LOADS[i % 4], load: [OR, ROUGE, '#8a5a2e'][i % 3] }) : Walker({ t, x, y: 51, s: 0.41, to: 0, coat: st[i] ? NUIT : BRUME, legs: st[i] ? NUIT : BRUME, skin: st[i] ? NUIT : BRUME, dye: st[i] ? NUIT : BRUME, hat: st[i] ? NUIT : BRUME, hair: CUTS[i % 6], load: st[i] ? NUIT : BRUME, tone: st[i] ? 'n1' : 'n2' })}</g>; })}
  </g>
);
/** Chapter 4: the machines. Right: the washing is turning. */
const hublots: Frieze = st => t => (
  <g>
    <path d="M0 0H300V56H0Z" fill="#e6dcc0" /><path d="M0 0H300V56H0Z" fill={t('o1')} /><path d="M0 48H300V56H0Z" fill="#8a5a2e" stroke={NUIT} strokeWidth="1.200" />
    {slots(st.length, 2, 298).map(({ i, x, w }) => { const l = Math.min(44, w - 2), r = Math.min(15, l / 2 - 3), on = st[i] === 'right'; return (
      <g key={i} transform={`translate(${n1(x)} 0)`}>
        <Sh d={`M${n1(-l / 2)} 4H${n1(l / 2)}V49H${n1(-l / 2)}Z`} f={BRUME} h={t('n1')} k={NUIT} w={1.200} /><path d={`M${n1(-l / 2)} 13H${n1(l / 2)}`} stroke={NUIT} strokeWidth=".9" /><circle cx={n1(-l / 2 + 5)} cy="8.500" r="2" fill={on ? '#2f7a63' : st[i] ? ROUGE : GREGE} stroke={NUIT} strokeWidth=".7" /><path d={`M${n1(-l / 2 + 10)} 7h${n1(l / 2)}v3h${n1(-l / 2)}z`} fill={NUIT} />
        <circle cy="31" r={n1(r + 1.500)} fill={GREGE} stroke={NUIT} strokeWidth="1.300" /><circle cy="31" r={n1(r - 1.500)} fill={on ? '#8db3cd' : st[i] ? '#14305a' : '#5c86a8'} stroke={NUIT} strokeWidth="1.200" />
        {on && <g transform={`translate(0 31) scale(${n1(r / 1.500) === '10' ? 1 : (r / 15).toFixed(2)}) rotate(${i * 50})`}><path d="M-11 -3C-6 -12 6 -12 11 -3C7 -5 2 -3 -1 1C-4 3 -8 1 -11 -3Z" fill={[ROUGE, OR, SAPHIR, '#2f7a63'][i % 4]} stroke={NUIT} strokeWidth=".9" /><path d="M10 2C10 9 2 13 -5 11C-1 9 1 5 4 3C6 1 9 0 10 2Z" fill={[LUEUR, PAPIER, ROUGE, OR][i % 4]} stroke={NUIT} strokeWidth=".9" /></g>}
        {st[i] === 'help' && <path d={`M${n1(1.500 - r)} 31a${n1(r - 1.500)} ${n1(r - 1.500)} 0 0 0 ${n1(2 * r - 3)} 0z`} fill={t('n4')} />}
        <path d={`M${n1(-r * 0.55)} ${n1(31 - r * 0.2)}A${n1(r * 0.6)} ${n1(r * 0.6)} 0 0 1 ${n1(-r * 0.05)} ${n1(31 - r * 0.6)}`} stroke={PAPIER} strokeWidth="1.500" fill="none" />
      </g>
    ); })}
  </g>
);
/** Chapter 5: the roofs, at night. Right: the house has caught the programme. */
const toits: Frieze = st => t => (
  <g>
    <path d="M0 0H300V56H0Z" fill="#17325f" /><path d="M0 0H300V56H0Z" fill={t('n4')} /><g fill={PAPIER}>{Array.from({ length: 22 }, (_, i) => <circle key={i} cx={(i * 61) % 297} cy={3 + ((i * 17) % 22)} r={i % 3 ? 0.7 : 1.1} />)}</g>
    {slots(st.length, 0, 300).map(({ i, x, w }) => { const l = Math.min(40, w * 0.86), on = st[i] === 'right', y = 40 - (i % 3) * 3; return (
      <g key={i} transform={`translate(${n1(x)} 0)`}>
        <Ln d={`M4 ${y - 8}V${y - 27}M-1 ${y - 26}H9M0.500 ${y - 22.5}H7.500`} k={on ? LUEUR : BRUME} w={1.200} />
        {on && [5, 9, 13].map(r => <Ln key={r} d={`M${n1(4 - r * 0.8)} ${n1(y - 27 - r * 0.6)}Q4 ${n1(y - 27 - r * 1.500)} ${n1(4 + r * 0.8)} ${n1(y - 27 - r * 0.6)}`} k={OR} w={1.300} />)}{st[i] === 'help' && <Ln d={`M-3 ${y - 33}l4 3l3 -5l3 5l4 -3`} k={ROUGE} w={1.200} />}
        <Sh d={`M${n1(-l / 2)} ${y}H${n1(l / 2)}V56H${n1(-l / 2)}Z`} f={['#274a7c', '#1c3a68', '#33557b'][i % 3]} h={t('n2')} k={NUIT} w={1} /><Sh d={`M${n1(-l / 2 - 3)} ${y + 0.5}L0 ${y - 12}L${n1(l / 2 + 3)} ${y + 0.5}Z`} f={PAPIER} h={t('a1')} k={NUIT} w={1} />
        {[-1, 1].map(c => <path key={c} d={`M${n1(c * l * 0.2 - 3)} ${y + 4}h6v8h-6z`} fill={on ? LUEUR : NUIT} stroke={NUIT} strokeWidth=".8" />)}
      </g>
    ); })}
  </g>
);
/** Chapter 6: the audience, from behind. Right: a hand goes up. */
const mains: Frieze = st => t => (
  <g>
    <path d="M0 0H300V56H0Z" fill="#f0dfae" /><path d="M0 0H300V56H0Z" fill={t('o1')} />
    {slots(st.length, 4, 296).map(({ i, x, w }) => { const on = st[i] === 'right', c = [SAPHIR, ROUGE, OR, '#2f7a63', '#6d8296'][i % 5], s = Math.min(1, w / 34); return (
      <g key={i} transform={`translate(${n1(x)} ${st[i] === 'help' ? 46 : 41}) scale(${n1(s) === '0' ? 1 : s.toFixed(2)})`}>
        {on && <><path d="M9 18C16 8 17 -4 15.500 -16L20.500 -17C24 -2 23 12 18 24Z" fill={c} stroke={NUIT} strokeWidth="1.200" /><path d="M14.500 -16C13 -21 13 -25 14.500 -25.500C16 -26 16.500 -22 17 -21C16.500 -28 17.500 -31 18.600 -31C20 -31 20 -27 20 -22C20.500 -28 21.500 -30 22.800 -29.500C24 -29 23 -25 22.500 -21C23.500 -23.500 25 -24.500 25.800 -23.500C26.500 -22 23.500 -18 21 -15.500Z" fill={PEAU[i % 3]} stroke={NUIT} strokeWidth="1.100" /></>}
        <Sh d="M-17 26C-17 9 -8 7 -4 5H4C8 7 17 9 17 26Z" f={c} h={t('n1')} k={NUIT} w={1.200} /><path d="M-4 7V1H4V7Q0 9 -4 7Z" fill={PEAU[i % 3]} stroke={NUIT} strokeWidth="1" /><Sh d={i % 3 === 1 ? 'M-10 6C-13 -8 -9 -19 0 -19C9 -19 13 -8 10 6Q0 9 -10 6Z' : i % 3 ? 'M-8.500 0C-11 -11 -7 -17 -3 -17.500C-6 -25 6 -25 3 -17.500C7 -17 11 -11 8.500 0Q0 5 -8.500 0Z' : 'M-8.500 0C-11 -11 -7 -18 0 -18C7 -18 11 -11 8.500 0Q0 4 -8.500 0Z'} f={['#2a1d1a', '#7a4a2a', '#c8953a', '#1b1418'][i % 4]} h={t('n1')} k={NUIT} w={1.200} />
        {st[i] === 'help' && <Ln d="M-5 -26q3 -5 6 -1t-2 5" k={ROUGE} w={1.400} />}
      </g>
    ); })}
    <path d="M0 52H300V56H0Z" fill="#8c2f24" stroke={NUIT} strokeWidth="1" />
  </g>
);
export const FRIEZES: Record<string, { draw: Frieze; wavy: boolean }> = { wagons: { draw: wagons, wavy: true }, fenetres: { draw: fenetres, wavy: true }, quai: { draw: quai, wavy: true }, hublots: { draw: hublots, wavy: true }, toits: { draw: toits, wavy: true }, mains: { draw: mains, wavy: true } };
