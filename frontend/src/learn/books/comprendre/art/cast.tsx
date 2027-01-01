// Who is speaking, and where: the band above a recording. The voices of the book keep their
// faces from one page to the next. 300 × 84.
import type { Voice } from '../../../types';
import { n1, waver } from './engrave';
import { AZUR, BRUME, GREGE, Ln, LUEUR, NUIT, OR, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Drawing, type Tone } from './kit';
import { Bust, Head, type Face } from './people';

export type Place = 'rue' | 'tel' | 'gare' | 'radio' | 'bureau' | 'maison' | 'salle' | 'magasin' | 'annonce' | 'dehors';
const K = NUIT, VERT = '#2f7a63';
type Look = Pick<Face, 'skin' | 'hair' | 'dye' | 'hat' | 'glasses' | 'beard' | 'ring'> & { cloth: string };
/** Salma, Rosalie, Théo, Gaspard. */
const FACES: Record<Voice, Look> = {
  f: { skin: PEAU[1], hair: 'curls', dye: '#241a26', ring: OR, cloth: '#2a6a86' },
  f2: { skin: PEAU[0], hair: 'bob', dye: '#a8452a', cloth: '#2f7a63' },
  m: { skin: PEAU[2], hair: 'short', dye: '#1b1418', beard: 'full', cloth: OR },
  m2: { skin: PEAU[0], hair: 'cap', dye: '#d8d4ca', hat: '#4a5560', glasses: true, beard: 'moustache', cloth: SAPHIR },
};
const base = (t: Tone, fill: string, tone: string) => <><path d="M0 0H300V84H0Z" fill={fill} /><path d="M0 0H300V84H0Z" fill={t(tone)} /></>;
const PLACES: Record<Place, Drawing> = {
  rue: t => <>{base(t, '#9dbdd3', 's1')}<Sh d="M-2 84V26H38V84ZM38 84V40H84V84ZM196 84V34H240V84ZM240 84V18H302V84Z" f="#4c7599" h={t('n2')} k={K} w={1} /><g fill={LUEUR} stroke={K} strokeWidth=".7">{[[8, 34], [22, 34], [8, 52], [48, 48], [64, 48], [206, 42], [222, 42], [250, 28], [266, 28], [282, 28], [250, 46], [282, 46]].map(([x, y]) => <path key={`${x}.${y}`} d={`M${x} ${y}h8v11h-8z`} />)}</g><path d="M150 84V20M150 20Q150 12 160 12" stroke={K} strokeWidth="2.600" fill="none" /><circle cx="163" cy="14" r="4" fill={LUEUR} stroke={K} /></>,
  tel: t => <><path d="M0 0H300V84H0Z" fill="#31598a" /><path d="M0 0H300V84H0Z" fill={t('n2')} /><path d="M166 0H300V84H134Z" fill="#cddbe3" /><path d="M166 0H300V84H134Z" fill={t('a1')} /><Ln d="M166 0L134 84" k={K} w={3.400} /><Ln d="M166 0L134 84" k={PAPIER} w={1.400} /></>,
  gare: t => <>{base(t, '#b7d0df', 'a1')}<Sh d="M0 0H300V10Q150 26 0 10Z" f={GREGE} h={t('n2')} k={K} w={1} /><Ln d="M30 13V84M270 13V84" k={K} w={5} /><Ln d="M30 13V84M270 13V84" k={BRUME} w={2.400} /><Sh d="M106 26H194V54H106Z" f={K} /><g fill={LUEUR}>{[31, 38, 45].map(y => <path key={y} d={`M112 ${y}h12v4h-12zM128 ${y}h36v4h-36zM172 ${y}h14v4h-14z`} />)}</g><path d="M120 26V18M180 26V18" stroke={K} strokeWidth="1.600" /></>,
  radio: t => <>{base(t, '#24406b', 'n3')}<path d={Array.from({ length: 10 }, (_, i) => `M${i * 32} 0l16 16l16 -16M${i * 32} 32l16 -16l16 16M${i * 32} 32l16 16l16 -16M${i * 32} 64l16 -16l16 16M${i * 32} 64l16 16l16 -16`).join('')} fill="none" stroke={AZUR} strokeWidth=".6" /><Sh d="M116 6H184V20H116Z" f={ROUGE} k={K} w={1.200} /><text x="150" y="17" textAnchor="middle" fontSize="11" fontFamily="Bk Display, Georgia, serif" fill={PAPIER}>À l’antenne</text></>,
  bureau: t => <>{base(t, '#d6e1e8', 'a1')}<Sh d="M108 8H192V58H108Z" f="#8db3cd" k={K} w={1.200} /><path d="M108 58V38L122 28V44L136 34V44L150 34V58ZM156 58V22H172V58Z" fill="#4c7599" stroke={K} strokeWidth=".8" /><Ln d="M150 8V58" k={PAPIER} w={2.600} /><Sh d="M208 84V70H226V84Z" f={ROUGE} k={K} w={0.9} /><Ln d="M217 70Q214 56 206 50M217 70Q220 56 230 52M217 70V46" k={VERT} w={2.600} /></>,
  maison: t => <>{base(t, '#e3d6b6', 'o1')}<Sh d="M104 16H196V20H104Z" f="#8a5a2e" k={K} w={0.9} /><Sh d="M112 16V4H120V16ZM122 16V0H129V16ZM131 16V6H139V16Z" f={SAPHIR} k={K} w={0.8} /><Sh d="M158 16V6Q158 3 164 3T170 6V16ZM176 16L178 6H188L190 16Z" f={PAPIER} h={t('n1')} k={K} w={0.8} /><path d="M150 20V36" stroke={K} /><Sh d="M136 48L143 36H157L164 48Z" f={ROUGE} k={K} w={1} /><path d="M136 48H164L186 84H114Z" fill={LUEUR} opacity=".6" /></>,
  salle: t => <>{base(t, '#7c2f28', 'n2v')}<Sh d="M0 0H26C30 30 20 60 28 84H0ZM300 0H274C270 30 280 60 272 84H300Z" f={ROUGE} h={t('n2v')} k={K} w={1.100} /><path d={`M0 0H300V7${Array.from({ length: 10 }, () => 'q-15 10 -30 0').join('')}Z`} fill={ROUGE} stroke={K} strokeWidth="1" /><Ln d="M26 74H274" k={LUEUR} w={1} /></>,
  magasin: t => <>{base(t, '#dbe4e4', 'a1')}{[22, 46, 70].map((y, r) => <g key={y}><path d={`M96 ${y}H204V${y + 3}H96Z`} fill="#8a5a2e" stroke={K} strokeWidth=".8" />{Array.from({ length: 9 }, (_, i) => <Sh key={i} d={`M${100 + i * 11.4} ${y}v${-9 - ((i * 5 + r * 3) % 7)}h8v${9 + ((i * 5 + r * 3) % 7)}z`} f={[ROUGE, OR, SAPHIR, VERT, PAPIER][(i + r * 2) % 5]} k={K} w={0.7} />)}</g>)}</>,
  annonce: t => <>{base(t, '#24406b', 'n2')}<Ln d="M0 80H300" k={K} w={2} /></>,
  dehors: t => <>{base(t, '#b7d0df', 'a1')}<path d="M0 60Q50 30 110 52T220 44T302 54V84H0Z" fill="#7fa58d" stroke={K} strokeWidth="1" /><path d="M0 60Q50 30 110 52T220 44T302 54V84H0Z" fill={t('n2')} />{[[120, 60, 34], [144, 62, 44], [172, 60, 30], [188, 64, 38]].map(([x, y, h]) => <path key={x} d={`M${x} ${y - h}L${x + h * 0.24} ${y - h * 0.4}H${x + h * 0.12}L${x + h * 0.3} ${y}H${x - h * 0.3}L${x - h * 0.12} ${y - h * 0.4}H${x - h * 0.24}Z`} fill={K} />)}</>,
};
const HORN = Array.from({ length: 9 }, (_, i) => waver(96, 300, 14 + i * 7, 9, x => Math.max(0, 1 - (x - 96) / 190) * (12 - Math.abs(i - 4) * 1.500)));

/** `talks`: which of them is speaking; -1 when nobody is, -2 when they all are, in turn. */
/** `ribbon`: the voice is on a dark ribbon behind them, and the page writes on it. */
export const cast = (voices: Voice[], place: Place, talks: number, ribbon?: boolean): Drawing => t => {
  const two = voices.length > 1, spots = two ? (voices.length > 2 ? (ribbon ? [38, 110, 184] : [46, 150, 254]) : [58, 242]) : [66];
  const wave = (from: number, to: number, y: number) => { const w = Math.abs(to - from); return Array.from({ length: 5 }, (_, i) => waver(Math.min(from, to), Math.max(from, to), y + (i - 2) * 4.6, 6, x => (6.4 - Math.abs(i - 2) * 1.500) * Math.max(0, 1 - Math.abs(x - from) / w))); };
  return (
    <g>
      {voices.length > 2 && ribbon ? <><g transform="translate(-204 0)">{PLACES[place](t)}</g><g transform="translate(96 0)">{PLACES[place](t)}</g></> : PLACES[place](t)}
      {ribbon && <><path d="M-2 38H302V74H-2Z" fill={K} /><path d="M-2 40.500H302M-2 71.500H302" stroke={OR} strokeWidth=".9" /></>}
      {place === 'annonce' ? (
        <>{!ribbon && <g fill="none" stroke={AZUR} strokeWidth="1.200">{HORN.map((d, i) => <path key={i} d={d} stroke={i === 4 ? LUEUR : AZUR} strokeWidth={i === 4 ? 2.200 : 1.200} />)}</g>}<Sh d="M0 36H26V48H0Z" f={BRUME} h={t('n2')} k={K} w={1.200} /><Sh d="M24 26H40V58H24Z" f={BRUME} h={t('n3')} k={K} w={1.300} /><Sh d="M40 31C56 30 72 22 86 6V78C72 62 56 54 40 53Z" f={OR} h={t('n1u')} k={K} w={1.300} /><ellipse cx="86" cy="42" rx="9.500" ry="36.500" fill={LUEUR} stroke={K} strokeWidth="1.500" /><ellipse cx="87.500" cy="42" rx="6.500" ry="30" fill={K} /></>
      ) : <>
        {(ribbon ? [] : talks === -2 ? voices.map((_, i) => i) : talks >= 0 ? [talks] : []).map(i => { const x = spots[i], reach = voices.length > 2 ? 74 : talks === -2 ? 90 : 152, to = two ? (i === 0 ? x + reach : x - reach) : 296, from = to > x ? x + 26 : x - 26; return <g key={i}>{wave(from, to, 52).map((d, k) => <path key={k} d={d} fill="none" stroke={K} strokeWidth="3.600" />)}{wave(from, to, 52).map((d, k) => <path key={k} d={d} fill="none" stroke={k === 2 ? OR : PAPIER} strokeWidth="1.800" />)}</g>; })}
        {voices.map((v, i) => {
          const { cloth, ...look } = FACES[v], x = spots[i], turn = voices.length > 2 && ribbon ? (i === 2 ? -0.8 : 0.7) : two ? (x < 140 ? 0.8 : x > 160 ? -0.8 : talks === 2 ? 0.7 : -0.7) : 0.7;
          return (
            <g key={v}>
              {Bust({ t, x, y: 73, w: 32, h: 30, cloth, ink: K, skin: look.skin, tone: 'n1', neck: 8 })}
              {Head({ t, ...look, x, y: 43, s: 0.62, ink: K, turn, mouth: i === talks || talks === -2 ? 'talk' : 'smile', eyes: 'open' })}
              {place === 'tel' && <g transform={`translate(${n1(x + (turn > 0 ? -20 : 20))} 47) rotate(${turn > 0 ? 8 : -8})`}><path d="M-4 -13H4Q5 -13 5 -12V13Q5 14 4 14H-4Q-5 14 -5 13V-12Q-5 -13 -4 -13Z" fill={K} /><Sh d="M-7 4Q-9 1 -6 0H6Q9 1 8 5L7 26H-7Z" f={look.skin} k={K} w={0.9} /><Ln d="M-7 5H2M-7 10H2M-7 15H1" k={K} w={0.7} /></g>}
            </g>
          );
        })}
        {place === 'radio' && voices.map((v, i) => { const x = spots[i] + (voices.length > 2 ? (i === 2 ? -30 : 30) : spots[i] < 140 ? 34 : -34); return <g key={v}><path d={`M${x} 84V66`} stroke={K} strokeWidth="2.400" /><Sh d={`M${x - 6} 52Q${x - 6} 45 ${x} 45T${x + 6} 52V62Q${x + 6} 68 ${x} 68T${x - 6} 62Z`} f={BRUME} h={t('n3')} k={K} w={1.200} /></g>; })}
      </>}
    </g>
  );
};
