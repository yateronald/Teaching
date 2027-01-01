// The pictures above the exercises of the two mock tests.
import type { ReactElement } from 'react';
import { n1, waver } from './engrave';
import { Behind, type Nape } from './back';
import { slots, type Frieze } from './friezes';
import { AZUR, GREGE, Ln, LUEUR, NUIT, OR, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Tone } from './kit';
import { Head } from './people';
import { Dog } from './plates/facade';
import { renarde } from './plates/foret';

const WHO: [Nape, string, string, string][] = [['short', '#2a1d1a', PEAU[1], '#7c5f8a'], ['bob', '#8a4a26', PEAU[0], '#2f7a63'], ['bald', '#5b3a22', PEAU[2], GREGE], ['bun', '#1b1418', PEAU[0], ROUGE], ['scarf', '#2a6a86', PEAU[1], '#40506e'], ['tail', '#a8722c', PEAU[0], SAPHIR], ['short', '#8d9096', PEAU[0], '#2f5f50'], ['plait', '#1b1418', PEAU[2], '#a7683f']];
/** Chapter 12: a row of the room. Right: the voice has reached them. */
const oreilles = (k = 1): Frieze => st => t => (
  <g>
    <path d="M0 0H300V56H0Z" fill="#274a78" /><path d="M0 0H300V56H0Z" fill={t('n2')} /><path d="M0 48H300V56H0Z" fill="#8a5a2e" />
    {slots(st.length, 4, 296).map(({ i, x, w }) => { const on = st[i] === 'right', off = st[i] === 'help', s = Math.min(0.42, w / 108) * k, [hair, dye, skin, cloth] = WHO[i % 8]; return (
      <g key={i}>
        {on && [-1, 1].map(k => <Ln key={k} d={(w > 46 ? [4, 8.5] : [3]).map(r => { const a = x + k * (46 * s + r), h = 4 + r * 0.7; return `M${n1(a - k * 2)} ${n1(29 - h)}Q${n1(a + k * 2)} 29 ${n1(a - k * 2)} ${n1(29 + h)}`; }).join('')} k={LUEUR} w={1.700} />)}
        {Behind({ t, x, y: 30, s, hair, dye, skin, cloth: off ? '#5b6478' : cloth, phones: on ? OR : off ? '#7d8596' : '#14233a', tone: 'n1', tilt: off ? 15 : 0 })}
      </g>
    ); })}
    <path d="M0 52.500H300" stroke={NUIT} strokeWidth="1.400" /><path d="M0 53H300V56H0Z" fill="#a87038" />
  </g>
);
/** Chapter 13: pencils that write the line of each answer. Right: the line is there. */
const crayons: Frieze = st => t => (
  <g>
    <path d="M0 0H300V56H0Z" fill="#fbf6e6" /><Ln d="M0 47H300" k="#b98a63" w={1} /><path d="M0 0H300V12H0Z" fill="#8a5a33" /><path d="M0 0H300V12H0Z" fill={t('k2')} /><path d="M0 12H300" stroke="#2a1a12" strokeWidth="1.400" />
    {slots(st.length, 8, 292).map(({ i, x, w }) => { const on = st[i] === 'right', off = st[i] === 'help', s = Math.min(1, w / 32), c = [OR, SAPHIR, ROUGE, '#2f7a63'][i % 4]; return (
      <g key={i} transform={`translate(${n1(x)} 47) scale(${n1(s)})`}>
        {on && <Ln d={waver(-13, 1, 0, 3.5, () => 2.2)} k={NUIT} w={1.800} />}{off && <Ln d="M-12 -4L-4 3M-4 -4L-12 3" k={ROUGE} w={1.800} />}
        <g transform={on ? 'rotate(24)' : off ? 'translate(2 -6) rotate(64)' : 'translate(0 -11)'}>
          <path d="M-3.600 -10L0 0L3.600 -10Z" fill={PAPIER} stroke="#2a1a12" strokeWidth="1" strokeLinejoin="round" />{off ? <path d="M-1.500 -4.500L0 -2L1.500 -4.500Z" fill={PAPIER} stroke="#2a1a12" strokeWidth=".8" /> : <path d="M-1.300 -3.600L0 0L1.300 -3.600Z" fill="#2a1a12" />}
          <Sh d="M-3.600 -10V-32H3.600V-10Z" f={off ? '#b9b0a0' : c} h={t('e1v')} k="#2a1a12" w={1.100} /><path d="M-3.600 -32V-35.500H3.600V-32Z" fill={AZUR} stroke="#2a1a12" strokeWidth=".9" /><path d="M-3.400 -35.500V-38Q0 -41 3.400 -38V-35.500Z" fill="#e9a79a" stroke="#2a1a12" strokeWidth=".9" />
        </g>
      </g>
    ); })}
  </g>
);
/** Chapter 14: the six places where the scarf has been. Right: one sees them again. */
const PLACES: ((t: Tone) => ReactElement)[] = [
  t => <><path d="M0 0H48V56H0Z" fill={SAPHIR} /><path d="M0 0H48V56H0Z" fill={t('n2v')} /><path d="M6 6H42V34H6Z" fill="#bcd0dc" stroke={NUIT} strokeWidth="1.300" /><path d="M6 34V26L16 18L26 26L34 20L42 26V34Z" fill="#7e9ab0" stroke={NUIT} strokeWidth="1" /><Sh d="M8 56V40Q8 36 12 36H38Q42 36 42 40V56Z" f="#8c2f24" h={t('k2')} k={NUIT} w={1.300} /><Sh d="M16 34C22 30 28 30 32 34L36 50L30 52L27 42L22 54L16 52Z" f={OR} h={t('k1')} k={NUIT} w={1.200} /></>,
  t => <><path d="M0 0H48V56H0Z" fill="#dfe7ee" /><path d="M0 0H48V56H0Z" fill={t('a1')} /><path d="M0 8L48 4M8 8l2 5l3 -5M24 6l2 5l3 -5M38 5l2 5l3 -5" fill="none" stroke={ROUGE} strokeWidth="1.700" /><path d="M0 44H48V56H0Z" fill="#9db49a" stroke={NUIT} strokeWidth="1" /><g transform="translate(24 47) scale(.58)">{Dog(t)}</g></>,
  t => <><path d="M0 0H48V56H0Z" fill="#f0d9a8" /><Sh d="M5 6H43V54H5Z" f={PAPIER} h={t('g1')} k={NUIT} w={1.300} /><path d="M5 15H43" stroke={NUIT} strokeWidth="1.100" /><circle cx="36" cy="10.500" r="2.200" fill={ROUGE} stroke={NUIT} strokeWidth=".8" /><path d="M9 9h10v3h-10z" fill={SAPHIR} /><circle cx="24" cy="34" r="15.500" fill={GREGE} stroke={NUIT} strokeWidth="1.400" /><circle cx="24" cy="34" r="12" fill={AZUR} stroke={NUIT} strokeWidth="1.200" /><path d="M15 36C14 26 27 24 32 31C36 38 25 44 21 38C19 33 26 31 28 35" fill="none" stroke={NUIT} strokeWidth="6" strokeLinecap="round" /><path d="M15 36C14 26 27 24 32 31C36 38 25 44 21 38C19 33 26 31 28 35" fill="none" stroke={OR} strokeWidth="4" strokeLinecap="round" /></>,
  t => <><path d="M0 0H48V56H0Z" fill="#3c6186" /><path d="M0 0H48V56H0Z" fill={t('n2')} /><circle cx="24" cy="13" r="13" fill={LUEUR} opacity=".35" /><path d="M0 50H48V56H0Z" fill={PAPIER} stroke={NUIT} strokeWidth="1" /><Sh d="M22 20H26V52H22ZM18 50H30V54H18Z" f="#23304a" k={NUIT} w={1} /><Sh d="M17 8H31L28 20H20Z" f={LUEUR} k={NUIT} w={1.200} /><path d="M15 8L24 2L33 8Z" fill="#23304a" stroke={NUIT} strokeWidth="1" /><Sh d="M19 29H29V35H27L31 48H25L23 35H19Z" f={OR} h={t('k1')} k={NUIT} w={1.200} /><path d="M6 32H19V42H6Z" fill={PAPIER} stroke={NUIT} strokeWidth="1" /><path d="M8.500 35.500h8M8.500 38.500h5" stroke={ROUGE} strokeWidth="1.300" /></>,
  t => <><path d="M0 0H48V56H0Z" fill="#1b3a63" /><path d="M0 0H48V56H0Z" fill={t('n2')} /><circle cx="38" cy="10" r="5" fill="#fff0c2" />{[6, 16, 30, 43].map((x, i) => <path key={x} d={`M${x} ${12 + (i % 2) * 5}L${x + 7} 40H${x - 7}Z`} fill="#28493f" stroke={NUIT} strokeWidth="1" />)}<path d="M0 42Q24 37 48 42V56H0Z" fill="#e6eef1" stroke={NUIT} strokeWidth="1" /><g transform="translate(12 50) scale(.235)">{renarde(t)}</g></>,
  t => <><path d="M0 0H48V56H0Z" fill="#0f2f4a" /><path d="M0 9Q12 2 24 9T48 9M0 15Q12 8 24 15T48 15M0 21Q12 14 24 21T48 21" fill="none" stroke="#86c9ab" strokeWidth="1.800" />{Head({ t, x: 24, y: 29, s: 0.42, skin: PEAU[1], ink: NUIT, hair: 'beanie', dye: '#241a26', hat: '#2a6a86', turn: 0.2, mouth: 'smile', eyes: 'shut' })}<Sh d="M8 46C10 42 38 42 40 46C42 52 38 58 24 58S6 52 8 46Z" f={OR} h={t('k1')} k={NUIT} w={1.200} /><path d="M14 47l2 6M21 48l1 7M28 48l0 7M35 46l-1 6" stroke="#8a5a17" strokeWidth="1" /></>,
];
const voyage: Frieze = st => t => (
  <g>{st.map((a, i) => <g key={i} transform={`translate(${i * 50} 0) scale(${50 / 48} 1)`}>{PLACES[i % 6](t)}{a === undefined && <path d="M0 0H48V56H0Z" fill="#14294c" opacity=".8" />}{a === 'help' && <path d="M0 0H48V56H0Z" fill="#14294c" opacity=".45" />}{a === undefined && <text x="24" y="36" textAnchor="middle" fontSize="21" fontFamily="var(--bk-display)" fill={AZUR}>{i + 1}</text>}<path d="M48 0V56" stroke={NUIT} strokeWidth="2.400" /></g>)}</g>
);
export const FRIEZES_TEST: Record<string, { draw: Frieze; wavy: boolean }> = { oreilles: { draw: oreilles(0.82), wavy: true }, salle: { draw: oreilles(), wavy: true }, voyage: { draw: voyage, wavy: true }, crayons: { draw: crayons, wavy: false } };
