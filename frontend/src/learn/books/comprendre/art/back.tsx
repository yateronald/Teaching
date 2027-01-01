// People seen from behind, with headphones, and people seen from above, at their desks.
import type { ReactElement } from 'react';
import { curls, limb, n1 } from './engrave';
import { seeded } from '../../art/geometry';
import { GREGE, Ln, NUIT, PAPIER, Sh, type Tone } from './kit';

export type Nape = 'short' | 'bob' | 'long' | 'bun' | 'curls' | 'plait' | 'bald' | 'scarf' | 'tail';
const SKULL = 'M-31 -6C-33 -36 -16 -50 0 -50C16 -50 33 -36 31 -6C31 10 26 22 18 30H-18C-26 22 -31 10 -31 -6Z';
const HAIR: Record<Exclude<Nape, 'bald'>, string> = {
  short: 'M-32 4C-38 -34 -18 -54 0 -54C18 -54 38 -34 32 4C30 14 26 20 20 24Q0 16 -20 24C-26 20 -30 14 -32 4Z',
  bob: 'M-35 30C-46 -30 -24 -57 0 -57C24 -57 46 -30 35 30Q18 38 0 36T-35 30Z',
  long: 'M-38 78C-44 40 -48 -30 -26 -48C-14 -58 14 -58 26 -48C48 -30 44 40 38 78C24 88 12 82 0 86C-12 82 -24 88 -38 78Z',
  bun: 'M-32 6C-37 -32 -18 -52 0 -52C18 -52 37 -32 32 6C28 18 14 14 8 30H-8C-14 14 -28 18 -32 6Z',
  curls: 'M-36 30C-54 18 -52 -10 -44 -24C-44 -50 -20 -66 0 -62C22 -66 44 -48 44 -24C54 -8 52 20 36 30C22 38 10 32 0 36C-10 32 -22 38 -36 30Z',
  plait: 'M-32 8C-38 -32 -18 -53 0 -53C18 -53 38 -32 32 8C26 20 14 20 8 30H-8C-14 20 -26 20 -32 8Z',
  tail: 'M-32 8C-38 -32 -18 -53 0 -53C18 -53 38 -32 32 8C26 18 14 16 8 26H-8C-14 16 -26 18 -32 8Z',
  scarf: 'M-35 36C-46 -28 -24 -57 0 -57C24 -57 46 -28 35 36C44 54 54 62 58 72C30 84 -30 84 -58 72C-54 62 -44 54 -35 36Z',
};
/** Somebody from behind: 0 0 is the middle of the head, 86 high as for the faces. `write`: the right arm works. */
export function Behind({ t, x, y, s, hair, dye, skin, cloth, ink = NUIT, phones = '#23304a', tone = 'n2', write, collar, tilt = 0 }: { t: Tone; x: number; y: number; s: number; hair: Nape; dye: string; skin: string; cloth: string; ink?: string; phones?: string; tone?: string; write?: boolean; collar?: string; tilt?: number }): ReactElement {
  const w = Math.min(2.6, 1.15 / s), strands: Partial<Record<Nape, string>> = {
    short: 'M-22 -36Q-28 -12 -24 14M-10 -46Q-16 -12 -13 14M3 -50Q1 -14 2 12M15 -44Q19 -12 15 14M25 -34Q29 -10 25 14',
    bob: 'M-26 -40Q-38 -6 -28 28M-13 -50Q-22 -8 -16 32M1 -54V34M14 -50Q23 -8 17 32M26 -40Q38 -6 29 28',
    long: 'M-28 -38Q-40 10 -32 74M-15 -50Q-25 10 -19 78M-2 -54Q-4 20 -4 80M12 -51Q21 14 14 78M26 -40Q40 10 31 74',
    bun: 'M-24 -34Q-24 -4 -6 20M-12 -46Q-12 -10 -3 18M12 -46Q12 -10 3 18M24 -34Q24 -4 6 20', plait: 'M-24 -36Q-26 0 -6 24M-10 -48Q-12 -6 -2 20M10 -48Q12 -6 2 20M24 -36Q26 0 6 24', tail: 'M-24 -36Q-24 -8 -4 2M-10 -48Q-10 -12 -2 0M10 -48Q10 -12 2 0M24 -36Q24 -8 4 2',
    scarf: 'M-26 -40Q-36 0 -24 34M-10 -52Q-18 -4 -8 32M12 -52Q20 0 14 32M-50 70Q-20 50 0 54T50 70',
  };
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) scale(${s})`}>
      <Sh d="M-12 22H12L14 50H-14Z" f={skin} h={t('k3')} k={ink} w={w} />
      <Sh d={`M-16 42C-30 52 -62 54 -74 74C-86 98 -88 150 -88 190H88C88 150 86 98 74 74C62 54 30 52 16 42Q0 52 -16 42Z`} f={cloth} h={t(tone)} k={ink} w={w * 1.2} />
      {write && <path d="M74 74C60 90 58 130 60 190" fill="none" stroke={ink} strokeWidth={n1(w)} />}<Ln d="M-58 92Q-64 130 -62 190M58 92Q64 130 62 190M0 56V190" k={ink} w={w * 0.7} o={0.55} />
      {collar && <Sh d="M-20 40Q0 52 20 40L24 50Q0 64 -24 50Z" f={collar} k={ink} w={w} />}
      <g transform={tilt ? `rotate(${tilt} 0 30)` : undefined}>
        {hair !== 'scarf' && <path d="M-30 -6C-38 -8 -39 9 -29 12ZM30 -6C38 -8 39 9 29 12Z" fill={skin} stroke={ink} strokeWidth={n1(w)} />}
        <Sh d={SKULL} f={skin} h={t('k1')} k={ink} w={w} />
        {hair !== 'bald' && <Sh d={HAIR[hair]} f={dye} h={t('n1')} k={ink} w={w} />}
        {hair === 'bald' && <><Sh d="M-31 -2C-34 4 -30 22 -20 28Q0 20 20 28C30 22 34 4 31 -2Q0 10 -31 -2Z" f={dye} k={ink} w={w * 0.8} /><path d="M-14 -38Q-2 -46 10 -38" stroke="#fff" strokeWidth={n1(w * 1.6)} opacity=".6" fill="none" strokeLinecap="round" /></>}
        {strands[hair] && <Ln d={strands[hair]!} k="#fff" w={w * 0.8} o={0.28} />}
        {hair === 'curls' && <Ln d={curls((a, b) => (a / 44) ** 2 + ((b + 12) / 44) ** 2 < 1, [-46, -58, 46, 34], 44, 6, seeded(Math.round(x)))} k="#9a7a80" w={w * 0.7} />}
        {hair === 'bun' && <><Sh d="M-17 -22C-22 -42 22 -42 17 -22C22 -6 -22 -6 -17 -22Z" f={dye} h={t('n1')} k={ink} w={w} /><Ln d="M-10 -32Q0 -14 12 -30M-12 -20Q0 -8 12 -20" k="#fff" w={w * 0.8} o={0.3} /></>}
        {hair === 'plait' && <><Sh d="M-9 20C-14 34 -8 42 -11 54C-13 66 -7 74 -8 86L0 96L8 86C7 74 13 66 11 54C8 42 14 34 9 20Z" f={dye} h={t('n1')} k={ink} w={w} /><Ln d="M-10 30L8 40M10 42L-9 54M-10 58L9 68M8 70L-7 82" k={ink} w={w} /><path d="M-6 82H6V87H-6Z" fill="#c8402c" stroke={ink} strokeWidth={n1(w * 0.6)} /></>}
        {hair === 'tail' && <><Sh d="M-8 -4C-20 20 -16 50 -6 72C0 78 8 74 10 66C18 42 18 18 8 -4Z" f={dye} h={t('n1')} k={ink} w={w} /><Ln d="M-4 4Q-10 36 0 68M4 4Q12 34 4 66" k="#fff" w={w * 0.8} o={0.28} /><Sh d="M-9 -8H9V0H-9Z" f="#c8402c" k={ink} w={w * 0.7} /></>}
        {phones && <><path d="M-35 2C-40 -38 -20 -60 0 -60C20 -60 40 -38 35 2" fill="none" stroke={ink} strokeWidth="9" /><path d="M-35 2C-40 -38 -20 -60 0 -60C20 -60 40 -38 35 2" fill="none" stroke={phones} strokeWidth="5.600" />{[-1, 1].map(k => <g key={k}><Sh d={`M${k * 28} -16C${k * 42} -18 ${k * 46} -8 ${k * 46} 4C${k * 46} 16 ${k * 42} 26 ${k * 28} 24Z`} f={phones} k={ink} w={w} /><path d={`M${k * 28} -14C${k * 33} -14 ${k * 34} 22 ${k * 28} 22Z`} fill={GREGE} stroke={ink} strokeWidth={n1(w * 0.7)} /></g>)}</>}
      </g>
    </g>
  );
}

/** Somebody at a desk, from the ceiling. The desk is 60 wide, above; the person sits below, at 0 30. */
export function Above({ t, x, y, turn, s = 1, hair, cloth, skin, sheet = 0, ink = '#2a1a12', bald, more }: { t: Tone; x: number; y: number; turn: number; s?: number; hair: string; cloth: string; skin: string; sheet?: number; ink?: string; bald?: boolean; more?: ReactElement }): ReactElement {
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(turn)}) scale(${s})`}>
      <Sh d="M-15 38H15V52H-15Z" f="#6b4a2a" k={ink} w={1.400} />
      <Sh d="M-30 -18H30V18H-30Z" f="#d9a662" h={t('k1')} k={ink} w={1.500} />
      <g transform={`rotate(${sheet})`}><path d="M-15 -14H8V14H-15Z" fill={PAPIER} stroke={ink} strokeWidth="1" /><path d="M-11 -9H-1M-11 -5H4M-11 -1H4M-11 3H2M-11 7H4" stroke={ink} strokeWidth="1.100" /></g>
      <g transform="translate(20 -2) rotate(8)"><path d="M-6 -10H6V10H-6Z" fill={PAPIER} stroke={ink} strokeWidth=".9" /><path d="M-3.500 -6h.1M0 -6h.1M3.500 -6h.1M-3.500 -2h.1M0 -2h.1M3.500 -2h.1M-3.500 2h.1M0 2h.1M3.500 2h.1" stroke="#c8402c" strokeWidth="1.900" strokeLinecap="round" /></g>
      <Sh d="M-23 34C-25 22 -12 18 0 18C12 18 25 22 23 34C22 45 -22 45 -23 34Z" f={cloth} h={t('n1')} k={ink} w={1.400} />
      <Sh d={`${limb([[-19, 30, 5.500], [-23, 16, 4.600], [-14, 8, 3.600]])}ZM0 0`} f={cloth} k={ink} w={1.200} /><circle cx="-11.500" cy="6.500" r="3.400" fill={skin} stroke={ink} strokeWidth="1" />
      <Sh d={`${limb([[19, 30, 5.500], [25, 17, 4.600], [20, 9, 3.600]])}ZM0 0`} f={cloth} k={ink} w={1.200} /><circle cx="18.500" cy="6.500" r="3.400" fill={skin} stroke={ink} strokeWidth="1" /><path d="M17 8L23 -6" stroke="#c8953a" strokeWidth="2.400" strokeLinecap="round" />
      <circle cx="0" cy="27" r="11" fill={bald ? skin : hair} stroke={ink} strokeWidth="1.400" />{bald ? <path d="M-9 32A11 11 0 0 0 9 32Q0 36 -9 32Z" fill={hair} /> : <path d="M-7 24Q0 17 7 24M-8 29Q0 22 8 29" fill="none" stroke="#fff" strokeWidth="1" opacity=".35" />}
      {more}
    </g>
  );
}
