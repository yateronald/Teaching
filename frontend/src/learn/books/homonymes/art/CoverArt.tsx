// The cover of « Un ver dans un verre »: one great card on a green cloth, with Monsieur Ver in his
// glass, and a small card for each chapter: finished, it turns over. The library loads this file
// for everybody: it borrows nothing from the pages.
import { memo } from 'react';
import './cover.css';

const G = '#0f8248', D = '#0a5a31', K = '#15171c', R = '#df3239', B = '#2458b5', Y = '#f6bf3a', V = '#7a3fa3', T = '#118a9b';
/** The sign of each chapter, in a square of 12 (the same as in ./signs), and its colour once won. */
const SIGNS: [string, string][] = [
  ['M1 8.5Q1 4 3.6 4T6 7.4T8.6 10T11 5.6Q11 2.4 8.8 2.4', G], ['M2.4 1.6L6.4 5.4M6 7.6A1.7 1.7 0 1 0 6 11A1.7 1.7 0 1 0 6 7.6Z', B], ['M7.6 1.6Q8.6 5 4.6 8M4.4 10.6H4.5', R],
  ['M3.6 10.6V3.6M8.4 10.6V3.6M1.4 5.4L3.6 3L5.8 5.4M6.2 5.4L8.4 3L10.6 5.4', V], ['M1.4 8Q1 3.4 4.4 3.4H7.6Q11 3.4 10.6 8ZM4 4.2L4.8 6M6.4 4L7.2 6', Y], ['M1 4.4Q3 2 5 4.4T9 4.4T11 3.6M1 8.4Q3 6 5 8.4T9 8.4T11 7.6', T],
  ['M6 10.6Q-.6 6 1.8 2.8Q4 .6 6 3.4Q8 .6 10.2 2.8Q12.6 6 6 10.6Z', R], ['M5 1.2A3.8 3.8 0 1 0 5 8A3.8 3.8 0 1 0 5 1.2ZM7.6 7.4L11 11M5 1.2V8M1.2 4.6H8.8', B], ['M1.6 2.4Q6 4 10.4 2.4Q11 9 6 11Q1 9 1.6 2.4ZM3.6 5.4H5M7 5.4H8.4M4 8Q6 9.6 8 8', V],
  ['M6 1.2L10.8 6L6 10.8L1.2 6ZM6 1.2V10.8', G], ['M1 6Q3.4 2.6 6 4.4Q8.6 2.6 11 6Q6 11.6 1 6ZM1 6Q6 7.4 11 6', Y], ['M6 1Q10 6 9.4 8.2Q6 13 2.6 8.2Q2 6 6 1Z', T],
  ['M2 10.6V5.6M6 10.6V3.4M10 10.6V5.6M2 2.4V2.5M6 .9V1M10 2.4V2.5', G],
];
const Cards = ({ won }: { won: boolean[] }) => (
  <>{SIGNS.map(([d, f], i) => { const up = won[i], x = 24.6 + (i % 7) * 37.4 + (i > 6 ? 18.7 : 0), y = i > 6 ? 383 : 346; return (
    <g key={i} transform={`translate(${x} ${y}) rotate(${((i * 5) % 7) - 3} 14 16)`}>
      <rect x="0" y="0" width="24.6" height="32" rx="3" fill={up ? '#fff' : D} stroke={up ? K : '#ffffff'} strokeOpacity={up ? 1 : 0.55} strokeWidth="1" />
      {up ? <><rect x="2.4" y="2.4" width="19.8" height="27.2" rx="1.6" fill={f} /><path d={d} transform="translate(4.6 7.6) scale(1.29)" fill="none" stroke={f === Y ? K : '#fff'} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></>
        : <path d="M3 9L9 3M3 16L16 3M3 23L21.6 4.4M3 29L21.6 10.4M8 29.2L21.6 15.6M14.6 29.2L21.6 22.2" stroke="#fff" strokeOpacity=".34" strokeWidth=".8" />}
    </g>
  ); })}</>
);
const Glass = () => (
  <g strokeLinecap="round" strokeLinejoin="round" stroke={K} strokeWidth="2.2">
    <path d="M-46 -112H46L36 0Q0 9 -36 0Z" fill="#fff" stroke="none" /><path d="M-41.6 -62Q0 -51 41.6 -62L36 0Q0 9 -36 0Z" fill="#8fd6a8" stroke="none" /><path d="M20 -57.6L41.6 -62L36 0L17 4.6Z" fill="#4fb878" stroke="none" />
    {/* Monsieur Ver */}
    <path d="M-20 -3Q-28 -34 -14 -44Q-2 -52 -4 -72Q-6 -84 -4 -92" fill="none" strokeWidth="26" /><path d="M-20 -3Q-28 -34 -14 -44Q-2 -52 -4 -72Q-6 -84 -4 -92" fill="none" stroke={G} strokeWidth="21.6" /><path d="M-30 -20L-12 -23M-24 -38L-9 -31M-13 -55L7 -52M-15 -68L7 -67" fill="none" strokeWidth="1.3" />
    <circle cx="-4" cy="-102" r="18.6" fill={G} /><circle cx="-10.4" cy="-105" r="4.8" fill="#fff" strokeWidth="1.6" /><circle cx="4.6" cy="-105" r="5.4" fill="#fff" stroke={Y} strokeWidth="2.4" /><path d="M10 -103Q14 -90 10 -80" fill="none" stroke={Y} strokeWidth="1.4" /><circle cx="-9.4" cy="-104.4" r="2" fill={K} stroke="none" /><circle cx="5" cy="-104.4" r="2.1" fill={K} stroke="none" /><path d="M-10 -94.6Q-3 -89.6 4.6 -95.4" fill="none" strokeWidth="1.7" /><circle cx="-15" cy="-97.6" r="2.7" fill="#f2968f" stroke="none" />
    <path d="M-4 -82L-16 -89V-74ZM-4 -82L8 -89V-74Z" fill={R} strokeWidth="1.7" /><circle cx="-4" cy="-81.6" r="3" fill={R} strokeWidth="1.5" />
    <g transform="translate(-4 -118) rotate(-7)"><path d="M-14.6 0L-16.6 -31Q0 -36 16.6 -31L14.6 0Z" fill={K} /><path d="M-14.8 -2L-15.4 -10.6Q0 -7 15.4 -10.6L14.8 -2Q0 2 -14.8 -2Z" fill={R} stroke="none" /><path d="M-26 -3Q-19 5.4 0 4.6Q19 5.4 26 -3Q20 -1.4 14.6 -1.8Q0 2.8 -14.6 -1.8Q-20 -1.4 -26 -3Z" fill={K} /><path d="M-9.4 -28L-8.6 -14" stroke="#fff" strokeWidth="1.8" /></g>
    {/* The water passes in front of him */}
    <path d="M-41.6 -62Q0 -51 41.6 -62L36 0Q0 9 -36 0Z" fill="#8fd6a8" fillOpacity=".42" stroke="none" /><path d="M-41.6 -62Q0 -51 41.6 -62" fill="none" stroke="#fff" strokeWidth="2.4" />
    <path d="M-46 -112L-36 0Q0 9 36 0L46 -112" fill="none" /><ellipse cx="0" cy="-112" rx="46" ry="7.6" fill="none" /><path d="M-33 -84L-28 -22" stroke="#fff" strokeWidth="4.4" /><path d="M27 -18Q31 -40 32 -48" fill="none" strokeWidth="1.2" />
  </g>
);

export const CoverArt = memo(function CoverArt({ won }: { won: boolean[] }) {
  return (
    <svg className="bk-cover-art" viewBox="0 0 305.5 431" preserveAspectRatio="none" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <path d="M0 0H305.5V431H0Z" fill={G} /><path d="M14 22A8 8 0 0 0 22 14H283.5A8 8 0 0 0 291.5 22V409A8 8 0 0 0 283.5 417H22A8 8 0 0 0 14 409Z" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1" />
      <g fill="#fff" className="hm-serif" textAnchor="middle"><text x="152.75" y="64" fontSize="45" letterSpacing="-.6">Un ver</text><text x="152.75" y="103" fontSize="45" letterSpacing="-.6">dans un verre</text></g>
      <path d="M46 122H80M225.5 122H259.5" stroke={Y} strokeWidth="1.6" /><text x="152.75" y="127.6" fontSize="17.6" textAnchor="middle" fill="#fff" className="hm-serif">Les Homonymes</text>
      <g transform="rotate(-8 100 240)"><rect x="42" y="142" width="126" height="180" rx="9" fill={R} stroke={K} strokeWidth="1.4" /><rect x="48" y="148" width="114" height="168" rx="5" fill="none" stroke="#fff" strokeWidth="1.2" /><path d="M48 160L60 148M48 178L78 148M48 196L96 148M48 214L114 148M48 232L132 148M48 250L150 148M48 268L162 154M48 286L162 172M48 304L162 190M54 316L162 208M72 316L162 226" stroke="#fff" strokeOpacity=".5" strokeWidth="1" /></g>
      <g transform="rotate(9 205 240)"><rect x="137" y="142" width="126" height="180" rx="9" fill={B} stroke={K} strokeWidth="1.4" /><rect x="143" y="148" width="114" height="168" rx="5" fill="none" stroke="#fff" strokeWidth="1.2" /><path d="M257 160L245 148M257 178L227 148M257 196L209 148M257 214L191 148M257 232L173 148M257 250L155 148M257 268L143 154M257 286L143 172M257 304L143 190" stroke="#fff" strokeOpacity=".5" strokeWidth="1" /></g>
      <g transform="translate(83 134)">
        <rect width="139.5" height="198" rx="10" fill="#fff" stroke={K} strokeWidth="1.5" /><path d="M15 8H124.5A7 7 0 0 0 131.5 15V183A7 7 0 0 0 124.5 190H15A7 7 0 0 0 8 183V15A7 7 0 0 0 15 8Z" fill="none" stroke={G} strokeWidth="1.3" />
        <path d="M30 183.6Q70 192 112 183.6Q118 178 104 176H38Z" fill="#dff1e4" /><g transform="translate(72 180) scale(.94)"><Glass /></g>
        <g fill={K} className="hm-serif"><text x="13.6" y="33" fontSize="25">ver</text><g transform="rotate(180 69.75 99)"><text x="13.6" y="33" fontSize="25">ver</text></g></g>
      </g>
      <Cards won={won} />
    </svg>
  );
});

export const SpineArt = memo(function SpineArt() {
  return (
    <svg className="bk-cover-art" viewBox="0 0 46 431" preserveAspectRatio="none" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <path d="M0 0H46V431H0Z" fill={G} /><path d="M6 14H40M6 18H40M6 413H40M6 417H40" stroke="#fff" strokeWidth="1.2" />
      <text transform="translate(16.4 34) rotate(90)" fontSize="26" fill="#fff" className="hm-serif">Un ver dans un verre</text>
      <text transform="translate(18.6 286) rotate(90)" fontSize="13.6" fill="#fff" className="hm-serif">Les Homonymes</text>
      <path d="M9 402Q13 384 19 396T31 394T38 380" fill="none" stroke={Y} strokeWidth="4" />
    </svg>
  );
});
