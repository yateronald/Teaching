// The hour of the reading paper: a clock cut into slices, and the sheet that fills up in three goes.
import { n1 } from './engrave';
import { AZUR, ENCRE, GREGE, Ln, LUEUR, OR, PAPIER, ROUGE, SAPHIR, Sh, type Drawing, type Tone } from './kit';

const K = ENCRE, INK = ['#f6e6bd', '#eccb8c', '#dda55b', '#c47a3c', '#9c4f2c', '#6b2c22', PAPIER], GRAIN = ['o1', 'o2', 'k1', 'k2', 'k2', 'e2', 'g2'];
const X = 150, Y = 106;
const at = (min: number, r: number): [number, number] => { const a = (min / 60) * 2 * Math.PI; return [X + r * Math.sin(a), Y - r * Math.cos(a)]; };
/** A slice of the hour, in minutes. */
export const slice = (a: number, b: number, r0 = 0, r1 = 74) => { const p = [at(a, r1), at(b, r1), at(b, r0), at(a, r0)].map(([x, y]) => `${n1(x)} ${n1(y)}`), big = b - a > 30 ? 1 : 0; return `M${p[0]}A${r1} ${r1} 0 ${big} 1 ${p[1]}L${p[2]}${r0 ? `A${r0} ${r0} 0 ${big} 0 ${p[3]}` : ''}Z`; };
/** 300 × 212. `parts`: the minutes of each slice; `now`: the one that is out of the clock. */
export const Hour = (parts: number[], now: number, pick: (i: number) => void): Drawing => t => {
  const ends = parts.map((_, i) => parts.slice(0, i + 1).reduce((a, b) => a + b, 0)), [hx, hy] = at(now < 0 ? 0 : ends[now], 66);
  return (
    <g>
      <path d="M0 0H300V212H0Z" fill="#3c5a52" /><path d="M0 0H300V212H0Z" fill={t('e1v')} />{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${i * 30} 0V186`} stroke="#4c6f64" strokeWidth="9" opacity=".55" />)}
      <path d="M0 186H300V212H0Z" fill="#8a5a2e" /><path d="M0 186H300V212H0Z" fill={t('k2')} /><path d="M0 186H300" stroke={K} strokeWidth="1.800" />
      {/* books, and what marks the page */}
      <g stroke={K} strokeWidth="1.400" strokeLinejoin="round"><path d="M6 186V122H20V186ZM20 186V134H31V186Z" fill={ROUGE} /><path d="M20 186V134H31V186Z" fill={SAPHIR} /><path d="M31 186L40 128L51 130L42 188Z" fill={GREGE} /><path d="M6 132H20M6 176H20M20 143H31M33 176L44 178" fill="none" /></g>
      {/* a cup that is getting cold */}
      <Sh d="M254 160H286V178Q286 187 277 187H263Q254 187 254 178Z" f={PAPIER} h={t('g2')} k={K} w={1.500} /><path d="M286 165Q297 164 295 173T283 181" fill="none" stroke={K} strokeWidth="4.400" /><path d="M286 165Q297 164 295 173T283 181" fill="none" stroke={PAPIER} strokeWidth="1.800" /><path d="M254 166H286" stroke={SAPHIR} strokeWidth="2.200" /><Ln d="M262 154q-5 -7 0 -13t0 -12M273 154q-5 -7 0 -13t0 -12" k={PAPIER} w={2} o={0.7} />
      {/* the clock */}
      <Sh d="M84 190L98 172M216 190L202 172" k={K} w={9} /><path d="M84 190L98 172M216 190L202 172" stroke={OR} strokeWidth="5" strokeLinecap="round" />
      <Sh d="M92 30A24 24 0 0 1 128 10ZM208 30A24 24 0 0 0 172 10Z" f={OR} h={t('k2')} k={K} w={1.700} /><path d="M150 12V2M141 1H159" stroke={K} strokeWidth="4.600" strokeLinecap="round" /><path d="M141 1H159" stroke={OR} strokeWidth="2" strokeLinecap="round" />
      <circle cx={X} cy={Y} r="96" fill={K} /><circle cx={X} cy={Y} r="93" fill={OR} /><circle cx={X} cy={Y} r="93" fill={t('k2u')} /><circle cx={X} cy={Y} r="87" fill={PAPIER} stroke={K} strokeWidth="1.600" />
      {parts.map((m, i) => { const a = ends[i] - m, [dx, dy] = at(a + m / 2, 7), on = i === now; return (
        <g key={i} className="eq-slice" transform={on ? `translate(${n1(dx - X)} ${n1(dy - Y)})` : undefined} onClick={() => pick(i)}><path d={slice(a, ends[i])} fill={INK[i]} /><path d={slice(a, ends[i])} fill={t(GRAIN[i])} stroke={K} strokeWidth={on ? 2.400 : 1.200} strokeLinejoin="round" />
          {m > 4 && (([x, y]) => <text x={n1(x)} y={n1(y + 5)} textAnchor="middle" fontSize="14" fill={i > 2 && i < 6 ? '#fff' : K} stroke={i > 2 && i < 6 ? K : INK[i]} strokeWidth="2.600" paintOrder="stroke" fontFamily="var(--bk-display)">{m}</text>)(at(a + m / 2, 53))}</g>
      ); })}
      {Array.from({ length: 60 }, (_, i) => { const [a, b] = at(i, 78), [c, d] = at(i, i % 5 ? 80.5 : 84); return <path key={i} d={`M${n1(a)} ${n1(b)}L${n1(c)} ${n1(d)}`} stroke={K} strokeWidth={i % 5 ? 0.9 : 2} />; })}
      <path d={`M${X} ${Y}L${n1(hx)} ${n1(hy)}`} stroke={K} strokeWidth="5.400" strokeLinecap="round" /><path d={`M${X} ${Y}L${n1(hx)} ${n1(hy)}`} stroke={LUEUR} strokeWidth="2.200" strokeLinecap="round" /><circle cx={X} cy={Y} r="6.500" fill={ROUGE} stroke={K} strokeWidth="1.800" />
    </g>
  );
};
const LINES: [letter: number, pass: number][] = [[1, 0], [3, 0], [0, 0], [2, 1], [1, 0], [3, 2], [0, 1], [2, 2]];
/** The sheet after the first, the second and the third time. 100 × 78. */
export const Pass = (n: number): Drawing => (t: Tone) => (
  <g>
    <path d="M0 0H100V78H0Z" fill={['#d8c9a4', '#c9b489', '#b89c6c'][n]} /><path d="M0 0H100V78H0Z" fill={t('k1')} />
    <path d="M17 9H67V84H17Z" fill={K} opacity=".3" /><Sh d="M13 5H63V82H13Z" f="#fffdf6" k={K} w={1.300} />
    {LINES.map(([l, p], i) => <g key={i} transform={`translate(24 ${12 + i * 8.6})`}><path d="M-6 0h3" stroke={K} strokeWidth="1.400" />{[0, 1, 2, 3].map(k => <circle key={k} cx={4 + k * 8} cy="0" r="2.900" fill={k === l && p <= n ? (p === n ? ROUGE : K) : 'none'} stroke={K} strokeWidth=".9" />)}{p > n && n < 2 && <circle cx="34.500" cy="0" r="1.700" fill={OR} stroke={K} strokeWidth=".7" />}</g>)}
    <circle cx="82" cy="22" r="13.500" fill={PAPIER} stroke={K} strokeWidth="1.600" /><path d={(() => { const a = ([45, 57, 59.9][n] / 60) * 2 * Math.PI, x = n1(82 + 11 * Math.sin(a)), y = n1(22 - 11 * Math.cos(a)); return `M82 22V11A11 11 0 1 1 ${x} ${y}Z`; })()} fill={AZUR} stroke={K} strokeWidth="1" />
    <g transform={`translate(${[58, 54, 60][n]} ${[40, 66, 74][n]}) rotate(-38)`}><path d="M0 0L8 -2.600H38V2.600H8Z" fill={OR} stroke={K} strokeWidth="1.100" strokeLinejoin="round" /><path d="M0 0L8 -2.600V2.600Z" fill={PAPIER} stroke={K} strokeWidth=".9" /><path d="M0 0L3 -1V1Z" fill={K} /></g>
  </g>
);
