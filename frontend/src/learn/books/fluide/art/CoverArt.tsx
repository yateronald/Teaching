// The cover of « Parler sans hésiter »: cobalt cloth, the title, and one line. It underlines the
// title with six knots, then goes round and becomes somebody who speaks. Two keys finished: one
// knot comes undone. The library loads this file for everybody: it borrows nothing from the pages.
import { memo } from 'react';
import { put } from './hand';
import { trace } from './trace';
import './cover.css';

const WHO = `264,207 280,211 289,226 288,262 282,300 270,340 ${put('60,290 66,268 88,254 104,240 107,220 100,204 86,190 74,168 68,140 70,108 84,76 110,54 142,46 172,54 190,72 197,92 198,108 193,114 182,108 170,108 !162,113 172,122 184,124 192,119 199,122 206,134 217,150 !220,157 212,163 204,163 !203,168 206,176 213,182 !214,187 203,190 !192,191 203,193 211,198 !210,204 203,210 204,220 206,230 200,240 186,245 168,243 150,236 138,226 128,208 124,190 116,178 114,164 122,156 132,160 134,172 128,184 130,200 136,214 140,232 142,252 152,266 178,276', 263, 207, 0.775, true)} 100,424 70,429 34,428 0,420`;
const from = (i: number) => 18 + i * 41;
const knot = (x: number) => `M${x} 208C${x + 27} 208 ${x + 35} 187 ${x + 20.5} 187C${x + 6} 187 ${x + 14} 208 ${x + 41} 208`;
const free = (x: number) => `M${x} 208C${x + 14} 214 ${x + 27} 202 ${x + 41} 208`;

export const CoverArt = memo(function CoverArt({ won }: { won: boolean[] }) {
  return (
    <svg className="bk-cover-art" viewBox="0 0 305.5 431" preserveAspectRatio="none" aria-hidden="true">
      <circle cx="132" cy="332" r="78" fill="#ff6a3a" />
      <text x="24" y="32" className="fl-cover-title" fontSize="12.5" fontWeight="600" letterSpacing="-.1" fill="#fff">Les clés d’un français fluide</text>
      {['Parler', 'sans', 'hésiter'].map((w, i) => <text key={w} x="21" y={82 + i * 48} className="fl-cover-title" fontSize="53" fontWeight="800" letterSpacing="-3" fill="#fff">{w}</text>)}
      <g fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M0 208H18" /><path d={trace(WHO)} />
        {won.map((ok, i) => <path key={i} d={ok ? free(from(i)) : knot(from(i))} stroke={ok ? '#ffd23e' : '#fff'} strokeWidth={ok ? 4 : 3} />)}
      </g>
    </svg>
  );
});

export const SpineArt = memo(function SpineArt() {
  return (
    <svg className="bk-cover-art" viewBox="0 0 46 431" preserveAspectRatio="none" aria-hidden="true">
      <text transform="translate(16 34) rotate(90)" className="fl-cover-title" fontSize="23" fontWeight="800" letterSpacing="-1" fill="#fff">Parler sans hésiter</text>
      <path d="M23 268V300C23 316 38 322 38 312C38 302 23 308 23 324V344C23 360 38 366 38 356C38 346 23 352 23 368V431" fill="none" stroke="#fff" strokeWidth="2.600" strokeLinecap="round" />
      <circle cx="23" cy="400" r="9" fill="#ff6a3a" /><path d="M23 384V431" stroke="#fff" strokeWidth="2.600" />
    </svg>
  );
});
