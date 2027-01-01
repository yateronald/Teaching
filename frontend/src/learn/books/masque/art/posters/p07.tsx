// 7. Éventuellement: the daisy says yes, says no, and the last petal says perhaps. 300 by 250.
import { bars, C, O, P, S, SKIN } from '../kit';
import { Tag } from '../letters';

const PETAL = 'M-7 -22Q-17 -56 -11 -72Q0 -84 11 -72Q17 -56 7 -22Z';
export const Daisy = () => (
  <>
    <P d="M-10 -160H310V262H-10Z" f="#2b2f70" /><P d={bars(-10, -160, 320, 440, 40, 18)} f="#30347a" /><circle cx="140" cy="150" r="112" fill="#5d62b4" opacity=".55" />
    <path d="M142 160Q150 220 132 270" fill="none" stroke={C.md} strokeWidth="9" /><P d="M144 218Q176 196 196 212Q176 232 143 226Z" f="m" /><P d="M144 220Q176 206 196 212Q176 232 143 226Z" f="md" />
    <g transform="translate(140 146)">
      {Array.from({ length: 12 }, (_, i) => i !== 4 && <g key={i} transform={`rotate(${i * 30})`}><P d={PETAL} f="n" o={0.3} t="translate(3 4)" /><P d={PETAL} f={i % 2 ? '#ffe3ea' : '#fffaf0'} /><P d="M0 -22V-79Q6 -79 11 -72Q17 -56 7 -22Z" f="n" o={0.08} /><g transform={`translate(0 -60)${i > 3 && i < 9 ? ' rotate(180)' : ''}`}><Tag t={i % 2 ? 'NON' : 'OUI'} x={0} y={-6} h={11} f={i % 2 ? C.r : C.md} /></g></g>)}
      <O r={29} f="x" sh={3} /><O r={25} f="l" />{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -22V-18" stroke={C.d} strokeWidth={i % 3 ? 1.200 : 2.600} />)}<path d="M0 0L-7 -11M0 0V-16" stroke={C.n} strokeWidth="3" strokeLinecap="round" /><O r={2.600} f="n" />
    </g>
    {/* The one that has come off */}
    <g transform="translate(224 148) rotate(112)"><S d="M-13 34Q-25 -8 -17 -30Q0 -46 17 -30Q25 -8 13 34Z" f="ml" sh={2} /></g><Tag t="PEUT-" x={226} y={139} h={13} f={C.md} /><Tag t="ÊTRE" x={226} y={155} h={13} f={C.md} />
    <path d="M310 236Q278 226 262 196" fill="none" stroke={C.h} strokeWidth="26" strokeLinecap="round" /><path d="M268 206L262 194" stroke={C.i} strokeWidth="28" strokeLinecap="butt" /><O x={258} y={184} r={12} f={SKIN.c[0]} /><path d="M252 182Q246 174 248 164M262 176Q262 168 256 162" fill="none" stroke={SKIN.c[0]} strokeWidth="8" strokeLinecap="round" />
  </>
);
