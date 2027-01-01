// The cover of « Sous le masque »: one black mask on hot pink. Its two eyes read the same word,
// PIE: the one on the left in English, the one on the right in French. Each finished chapter
// lights one of its twelve feathers.
// The library loads this file for everybody: it borrows nothing from the pages but the letters.
import { memo } from 'react';
import './cover.css';
import { setWord, Word } from './letters';

const K = '#1a0e26', B = '#dc9d2e', L = '#f8cd72', D = '#8f5c12', I = '#fff3dc', P = '#ee3f7f', R = '#b51d58';
const M = 160;

/** A feather, standing on 0 0, and its rib with the barbs. */
const FEATHER = 'M-3 0C-8 -40 -18 -96 -17 -150L-12.500 -146L-17 -160Q-15 -188 0 -202Q15 -188 17 -160L12 -153L17 -150C18 -96 8 -40 3 0Z';
const RIB = `M-1.600 0L-.5 -164H.5L1.600 0Z${[-72, -92, -112, -132].map((y, i) => { const w = 7 + i * 2; return `M-1 ${y}L${-w} ${y - 21}L${1.500 - w} ${y - 22.500}L-.8 ${y - 7}ZM1 ${y}L${w} ${y - 21}L${w - 1.500} ${y - 22.500}L.8 ${y - 7}Z`; }).join('')}`;
/** The fan: where each feather leans, and how long it is. The two in the middle are the highest. */
const FAN = Array.from({ length: 12 }, (_, i) => { const k = i < 6 ? 5 - i : i - 6; return { a: (i < 6 ? -1 : 1) * (4.3 + k * 8.8), s: (k % 2 ? 0.8 : 1) - k * 0.008 }; });

/** The right half of the mask, from its middle line. */
const HALF = 'M-.5 -44H0Q16 -60 44 -56Q92 -56 134 -100Q138 -46 116 -8Q104 34 66 46Q34 54 16 26Q8 14 0 24H-.5Z';
const RAYS = [[-66, 30, 5], [-44, 34, 5.500], [-24, 37, 5]];
const EYE = 'M20 -6Q28 -34 62 -34Q90 -34 104 -44Q104 -8 80 10Q56 24 36 14Q22 6 20 -6Z';

function Side() {
  return (
    <>
      <path d="M36 -56Q92 -58 134 -100Q136 -80 131 -58Q98 -44 62 -44Q46 -44 34 -48Z" fill={B} />
      <path d="M36 -56Q92 -58 134 -100L135.500 -91Q96 -52 38 -52Z" fill={L} />
      <path d="M126 -32Q121 -18 116 -8Q104 34 66 46Q42 52 26 38Q46 44 66 36Q98 24 108 -8Q116 -20 126 -32Z" fill={B} />
      <path d="M126 -32Q121 -18 116 -8Q104 34 66 46L64 43Q98 30 110 -6Z" fill={L} />
      {RAYS.map(([a, r, w]) => <path key={a} d={`M0 0L${r} ${-w / 2}V${w / 2}Z`} transform={`translate(2 -12) rotate(${a})`} fill={B} />)}
      <path d={EYE} fill={D} transform="translate(61 -10) scale(1.13 1.18) translate(-61 10)" />
      <path d={EYE} fill={L} transform="translate(61 -10) scale(1.07 1.1) translate(-61 10)" />
    </>
  );
}

const Pie = () => (
  <g>
    <path d="M-80 -80H80V60H-80Z" fill={I} /><path d="M-80 17H80V60H-80Z" fill={R} />
    <path d="M-30 1H30L23 19H-23Z" fill={D} /><path d="M-27 5H27L25.500 8.500H-25.500ZM-24.500 12H24.500L23.500 15H-23.500Z" fill={B} />
    <path d="M-31 1Q-29 -18 0 -19Q29 -18 31 1Z" fill={B} /><path d="M-31 1Q-29 -18 0 -19Q-19 -14 -22 1Z" fill={L} /><path d="M-34 -2q4.250 -6 8.500 0t8.500 0t8.500 0t8.500 0t8.500 0t8.500 0t8.500 0t8.500 0V3.500H-34Z" fill={L} />
    <path d="M-12 -14L-8.500 -6M0 -16V-6.500M12 -14L8.500 -6" stroke={R} strokeWidth="3" strokeLinecap="round" />
    <path d="M-10 -22q-4.500 -4 0 -8t0 -8M10 -22q-4.500 -4 0 -8t0 -8" fill="none" stroke="#e2bd82" strokeWidth="3" strokeLinecap="round" />
  </g>
);
const Magpie = () => (
  <g>
    <path d="M-80 -80H80V60H-80Z" fill={I} /><path d="M-80 24H80V60H-80Z" fill={R} />
    <g transform="translate(0 3)">
      <path d="M10 -8L58 12Q62 16 57 19L49 20.500L6 8Z" fill={K} /><path d="M20 -1L55 14.500L53 17L16 3Z" fill="#6a5fc4" />
      <path d="M-24 -14Q-27 6 -9 13Q6 17 16 7L10 -14Z" fill="#fff" />
      <path d="M-29 -27Q-28 -38 -17 -38Q-7 -37 -3 -27L5 -18L-9 -6Q-16 0 -23 -4Q-27 -13 -24 -20Q-29 -22 -29 -27Z" fill={K} /><path d="M-28 -31.500L-43 -26L-27 -23Z" fill={K} /><circle cx="-19" cy="-29.500" r="2.200" fill={L} />
      <path d="M-6 -27Q12 -23 22 -7L34 11Q17 14 4 6Q-7 -2 -11 -15Z" fill={K} /><path d="M-3 -21.500Q10 -17 15 -3Q5 -4 -1 -10Q-5 -16 -3 -21.500Z" fill="#fff" />
      <path d="M-6 13L-8 21M3 14V21.500" stroke={K} strokeWidth="2.200" />
      {/* What it has stolen */}
      <circle cx="-41.500" cy="-17" r="5.400" fill="none" stroke={B} strokeWidth="2.800" /><path d="M-45.500 -25L-41.500 -29L-37.500 -25L-41.500 -20.500Z" fill={P} />
    </g>
  </g>
);

function Lines({ rows, y, w, f, gap }: { rows: string[]; y: number; w: number; f: string; gap: number }) {
  let at = y;
  return <>{rows.map(t => {
    const s = w / setWord(t).w, top = at;
    at += 100 * s + gap;
    return <g key={t} transform={`translate(${M - w / 2} ${top}) scale(${s.toFixed(4)})`}><Word text={t} f={f} shade={K} lift={7} wild={0.7} /></g>;
  })}</>;
}

export const CoverArt = memo(function CoverArt({ won }: { won: boolean[] }) {
  return (
    <svg className="bk-cover-art" viewBox="0 0 305.5 431" preserveAspectRatio="none" aria-hidden="true">
      <defs><clipPath id="mq-cv-l"><path d={EYE} transform="scale(-1 1)" /></clipPath><clipPath id="mq-cv-r"><path d={EYE} /></clipPath></defs>
      <path d="M0 0H305.5V431H0Z" fill={P} />
      <g transform={`translate(${M} 219)`}>
        {/* The feathers: the low ones first */}
        {FAN.map(({ a }, i) => <path key={i} d="M-2 0C-14 -50 -16 -120 0 -172C16 -120 14 -50 2 0Z" fill={R} transform={`rotate(${(a * 1.12 + (i < 6 ? -5 : 5)).toFixed(1)}) scale(.94)`} />)}
        {FAN.map((f, i) => ({ ...f, i })).sort((x, y) => x.s - y.s).reverse().map(({ a, s, i }) => (
          <g key={i} transform={`rotate(${a.toFixed(1)}) scale(${s.toFixed(3)})`}>
            <path d={FEATHER} fill={R} opacity=".6" transform="translate(0 6)" />
            <path d={FEATHER} fill={K} /><path d={RIB} fill={won[i] ? B : '#54376b'} />
            <circle cy="-176" r="12.500" fill={won[i] ? L : '#54376b'} /><circle cy="-176" r={won[i] ? 9.500 : 11} fill={won[i] ? '#17b79c' : K} /><circle cy="-173.500" r="5" fill={won[i] ? I : '#54376b'} />
          </g>
        ))}
        {/* The mask, and what is behind its eyes */}
        <g transform="translate(0 -2)">
          <g fill={K} opacity=".35" transform="translate(0 7)"><path d={HALF} /><path d={HALF} transform="scale(-1 1)" /></g>
          <g fill={K}><path d={HALF} /><path d={HALF} transform="scale(-1 1)" /></g>
          <Side /><g transform="scale(-1 1)"><Side /></g>
          <g clipPath="url(#mq-cv-l)"><g transform="translate(-63 -5) scale(.88)"><Pie /></g></g>
          <g clipPath="url(#mq-cv-r)"><g transform="translate(67 -5) scale(-.7 .7)"><Magpie /></g></g>
          <path d="M0 -52L13 -30L0 -2L-13 -30Z" fill={D} /><path d="M0 -50L11 -30H-11Z" fill={L} /><path d="M-11 -30H11L0 -5Z" fill={B} />
        </g>
      </g>
      <Lines rows={['SOUS LE', 'MASQUE']} y={271} w={240} f={I} gap={9} />
      <text x={M} y="418" textAnchor="middle" fontSize="19" className="bk-cover-serif" fill={K}>Les Faux Amis</text>
      {/* The hinge of the board */}
      <path d="M0 0H15V431H0Z" fill="#7d0f3a" opacity=".18" /><path d="M15 0H18V431H15Z" fill="#7d0f3a" opacity=".4" /><path d="M18 0H20V431H18Z" fill="#fff" opacity=".32" />
    </svg>
  );
});

export const SpineArt = memo(function SpineArt() {
  return (
    <svg className="bk-cover-art" viewBox="0 0 46 431" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 0H46V431H0Z" fill={P} />
      <g transform="translate(36 24) rotate(90) scale(.262)"><Word text="SOUS LE MASQUE" f={I} shade={K} lift={5} wild={0.6} /></g>
      <g transform="translate(23 372) scale(.155)" fill={K}><path d={HALF} /><path d={HALF} transform="scale(-1 1)" /><path d={EYE} fill={L} /><path d={EYE} transform="scale(-1 1)" fill={L} /></g>
    </svg>
  );
});
