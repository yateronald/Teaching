// People seen whole and far away: somebody who walks, or who stands with their back to us.
// The feet are on 0 0; a grown-up is 100 high at the scale 1.
import type { ReactElement } from 'react';
import { limb, n1 } from './engrave';
import { ENCRE, NUIT, PEAU, Sh, type Tone } from './kit';

type Cut = 'short' | 'long' | 'bun' | 'hat' | 'beanie' | 'hood' | 'bald';
export interface Passer {
  t: Tone; x: number; y: number; s: number; coat: string; legs?: string; skin?: string; hair?: Cut; dye?: string; hat?: string; ink?: string;
  /** Where he walks; 0: he stands, his back to us. */ to?: 1 | -1 | 0;
  with?: 'case' | 'bag' | 'pack' | 'paper' | 'umbrella'; load?: string; tone?: string; /** A coat down to the knees, a jacket, a dress. */ cut?: 'coat' | 'jacket' | 'dress'; /** An arm up: he shows, or he waves. */ up?: true;
}
const CAP: Record<Cut, (back: boolean) => string> = {
  short: b => (b ? 'M-6 -90C-7.500 -100 -4 -103 0 -103C5 -103 8 -99 6.600 -90C5 -86.500 -4.400 -86.500 -6 -90Z' : 'M-5.600 -89C-8 -97 -4 -103 2 -103C7 -103 9 -99 8 -95.500C4 -96.500 1 -96 0 -94C-1 -90 -3 -87.500 -5.600 -89Z'),
  long: b => (b ? 'M-7 -78C-8.500 -90 -8 -103 0 -103C8 -103 8.500 -90 7 -78C3 -76 -3 -76 -7 -78Z' : 'M-8 -77C-9 -88 -9 -103 2 -103C7.500 -103 9 -99 8 -95.500C4 -96.500 2 -95 1.500 -92C1 -86 0 -80 -1 -76Z'),
  bun: b => (b ? 'M-6 -90C-7.500 -98 -5 -102 -2.600 -102.500C-5 -108 5 -108 2.600 -102.500C5 -102 7.500 -98 6 -90C4 -87 -4 -87 -6 -90Z' : 'M-5 -89C-7 -92 -7.600 -96 -6.500 -98C-12 -99 -11 -106 -5 -104C-3 -104 0 -103.500 2 -103C7 -103 9 -99 8 -95.500C4 -96.500 1 -96 0 -94C-1 -90 -3 -87.500 -5 -89Z'),
  hat: b => (b ? 'M-11 -97.500C-4 -99.500 4 -99.500 11 -97.500L10.500 -95.500H-10.500ZM-6 -98.500L-5 -106.500C-2 -108.500 2 -108.500 5 -106.500L6 -98.500Z' : 'M-9 -96.500C-3 -99.500 7 -99.500 13 -96.500L12.500 -95H-8.500ZM-4.500 -98L-4 -106C0 -108.500 4 -108 7 -105.500L8 -98Z'),
  beanie: b => (b ? 'M-7 -92.500C-8 -103 -3 -105.500 0 -105.500S8 -103 7 -92.500Z' : 'M-6 -92.500C-7.500 -102 -2 -105.500 2 -105.500C7.500 -105.500 9.500 -100 9 -95.500Z'),
  hood: b => (b ? 'M-9 -82C-11 -96 -6 -106 0 -106S11 -96 9 -82C4 -79 -4 -79 -9 -82Z' : 'M-9 -80C-11 -94 -6 -106 3 -106C8 -106 9.500 -101 9 -98C5 -98 3 -95 3.500 -91C3.500 -86 2 -82 -1 -79Z'),
  bald: b => (b ? 'M-6.400 -90C-7 -95 -6.500 -96 -5.500 -96.500C-3 -93.500 3 -93.500 5.500 -96.500C6.500 -96 7 -95 6.400 -90C4 -87.500 -4 -87.500 -6.400 -90Z' : 'M-5.500 -89C-7.500 -93 -7 -97 -5 -98.500C-3.500 -96 -2 -94 -1 -92.500C-2 -90 -3.500 -88 -5.500 -89Z'),
};
export function Walker({ t, x, y, s, coat, legs = '#23304a', skin = PEAU[0], hair = 'short', dye = '#2a1d1a', hat, ink = NUIT, to = 1, with: w, load = '#8a5a2e', tone = 'n1', cut = 'coat', up }: Passer): ReactElement {
  const k = Math.min(1.500, 0.85 / s), back = to === 0, hem = cut === 'jacket' ? -48 : cut === 'dress' ? -26 : -32, cap = hair === 'hat' || hair === 'beanie' || hair === 'hood' ? hat ?? dye : dye, bare = cut === 'dress' ? skin : legs;
  const leg = (p: [number, number, number][], shoe: string) => <><Sh d={limb(p, false) + 'Z'} f={bare} k={ink} w={k * 0.8} /><Sh d={shoe} f={ink === NUIT || ink === ENCRE ? '#1c1a20' : ink} /></>;
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) scale(${n1(100 * s * (to || 1)) === '0' ? s : (s * (to || 1)).toFixed(3)} ${s})`}>
      <ellipse cx="0" cy="0" rx="17" ry="2.600" fill={ink} opacity=".3" />
      {back
        ? <>{leg([[-4.500, -44, 4.600], [-4.600, -22, 3.400], [-4.800, -3, 2.600]], 'M-8.500 0C-8.500 -4 -2 -4.500 -1.600 -1V.5H-8.500Z')}{leg([[4.500, -44, 4.600], [4.600, -22, 3.400], [4.800, -3, 2.600]], 'M8.500 0C8.500 -4 2 -4.500 1.600 -1V.5H8.500Z')}</>
        : <>{leg([[-2, -44, 4.600], [-7, -23, 3.300], [-16, -5, 2.500]], 'M-19.500 -5.500L-14 -7L-9.500 -1.500L-12 .4L-19 -1.500Z')}{leg([[2, -44, 4.800], [8.500, -23, 3.500], [12, -4, 2.600]], 'M9 -4L15 -4.500L21 -1.500V.5H9.500Z')}</>}
      {w === 'case' && (back ? <><path d="M13 -46V-30" stroke={ink} strokeWidth={k * 1.500} /><Sh d="M7.500 -30H20V-2H7.500Z" f={load} h={t('n2v')} k={ink} w={k} /></> : <><path d="M-13 -46L-24 -28" stroke={ink} strokeWidth={k * 1.500} /><Sh d="M-31 -30L-19 -27L-24 -1L-36 -4Z" f={load} h={t('n2v')} k={ink} w={k} /><circle cx="-31" cy="-1.500" r="2.200" fill={ink} /></>)}
      <Sh d={back ? `M-4 -84C-9 -82 -12.500 -80 -13 -74L-12.500 ${hem}C-5 ${hem + 2} 5 ${hem + 2} 12.500 ${hem}L13 -74C12.500 -80 9 -82 4 -84Z` : `M-4 -84C-9 -81 -10.500 -76 -10.500 -68L-13.500 ${hem - 1}C-6 ${hem + 3} 6 ${hem + 2.500} 13 ${hem}L9 -68C9.500 -76 8 -81 4 -84Z`} f={coat} h={t(tone)} k={ink} w={k} />
      {w === 'pack' && <Sh d={back ? 'M-8.500 -79C-9 -83 9 -83 8.500 -79L9.500 -56C9 -52 -9 -52 -9.500 -56Z' : 'M-8 -80C-18 -82 -19 -74 -18.500 -58C-18 -53 -11 -53 -10 -56Z'} f={load} h={t('n2')} k={ink} w={k} />}
      <path d="M-2.500 -88H3.500V-82.500Q.5 -80.500 -2.500 -82.500Z" fill={skin} stroke={ink} strokeWidth={k * 0.7} />
      {back ? <ellipse cx="0" cy="-93.500" rx="6.300" ry="8" fill={hair === 'bald' ? skin : dye} stroke={ink} strokeWidth={k * 0.8} /> : <path d="M-5 -94C-5 -101 7 -103 8 -96L9.800 -92.600L8 -91.500C8 -88 6.500 -85.500 3 -85.500C-2 -85.500 -5 -89 -5 -94Z" fill={skin} stroke={ink} strokeWidth={k * 0.8} strokeLinejoin="round" />}
      <Sh d={CAP[hair](back)} f={cap} k={ink} w={k * 0.8} />
      {back ? <>{[-1, 1].map(q => <g key={q}><Sh d={limb(up && q > 0 ? [[11, -77, 3.400], [21, -84, 3], [24, -98, 2.400]] : [[q * 11.500, -77, 3.600], [q * 14.500, -61, 3], [q * 13, -47, 2.500]]) + 'Z'} f={coat} k={ink} w={k * 0.8} />{(!up || q < 0) && <circle cx={q * 13} cy="-44.500" r="2.400" fill={skin} stroke={ink} strokeWidth={k * 0.6} />}{up && q > 0 && <circle cx="24.500" cy="-101" r="2.600" fill={skin} stroke={ink} strokeWidth={k * 0.6} />}</g>)}</>
        : w === 'paper' ? <><Sh d="M8 -84L23 -80V-62L8 -66Z" f="#f7f4ec" h={t('n1')} k={ink} w={k * 0.8} /><Sh d={limb([[-1, -77, 3.600], [5, -65, 3.200], [13, -70, 2.500]]) + 'Z'} f={coat} k={ink} w={k * 0.8} /></>
        : w === 'umbrella' ? <><path d="M12 -70V-112" stroke={ink} strokeWidth={k * 1.300} /><Sh d="M-16 -110C-10 -126 34 -126 40 -110Q33 -114 26 -110Q19 -114 12 -110Q5 -114 -2 -110Q-9 -114 -16 -110Z" f={load} h={t('n1')} k={ink} w={k} /><Sh d={limb([[-1, -77, 3.600], [4, -65, 3.200], [12, -71, 2.500]]) + 'Z'} f={coat} k={ink} w={k * 0.8} /></>
        : up ? <><Sh d={limb([[1, -77, 3.600], [12, -84, 3], [20, -96, 2.400]]) + 'Z'} f={coat} k={ink} w={k * 0.8} /><circle cx="21.500" cy="-98.500" r="2.600" fill={skin} stroke={ink} strokeWidth={k * 0.6} /></>
        : <><Sh d={limb(w === 'case' ? [[-1, -77, 3.600], [-8, -62, 3], [-13, -49, 2.500]] : [[-1, -77, 3.600], [3, -62, 3.100], [11, -52, 2.500]]) + 'Z'} f={coat} k={ink} w={k * 0.8} /><circle cx={w === 'case' ? -14 : 13} cy={w === 'case' ? -46.500 : -50.500} r="2.500" fill={skin} stroke={ink} strokeWidth={k * 0.6} />{w === 'bag' && <><path d="M12 -49L9 -38M14 -49L18 -38" stroke={ink} strokeWidth={k * 0.9} /><Sh d="M5 -39H22L20 -23H7Z" f={load} h={t('n2')} k={ink} w={k * 0.9} /></>}</>}
    </g>
  );
}
