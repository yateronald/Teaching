// The shape of the two papers. Listening: 39 questions as a relief made of voice. Reading: 39 books.
import { seeded } from '../../art/geometry';
import { n1 } from './engrave';
import { AZUR, BRUME, ENCRE, Ln, LUEUR, NUIT, OR, PAPIER, PEAU, ROUGE, Sh, type Drawing } from './kit';

const STEP = 300 / 39, LINES = 15, rnd = seeded(23);
/** How hard it gets, from 0 to 1. */
const slope = (x: number) => 0.05 + 0.95 * (x / 300) ** 1.5;
/** Fifteen lines, 39 crests: the voice is flat on the left, and a mountain on the right. */
const RIDGES = Array.from({ length: LINES }, (_, r) => {
  const y = 92 + r * 5.4, mid = Math.exp(-(((r - LINES * 0.5) / (LINES * 0.4)) ** 2)); let d = `M-3 ${n1(y + 90)}V${n1(y)}H0`;
  for (let i = 0; i < 39; i++) { const x = i * STEP, h = slope(x + STEP / 2) * (0.3 + 0.7 * rnd()) * (0.25 + 0.75 * mid) * 150; d += `Q${n1(x + STEP * 0.32)} ${n1(y)} ${n1(x + STEP * 0.42)} ${n1(y - h / 2.6)}T${n1(x + STEP)} ${n1(y - (i % 3) * slope(x) * 2)}`; }
  return `${d}H303V${n1(y + 90)}Z`;
});
/** Salma, before the mountain. */
const Salma: Drawing = t => (
  <g transform="translate(30 0)">
    <Ln d="M2 71Q12 78 13 90T26 97" k={LUEUR} w={1.300} />
    <path d="M-12 152h13v3.500h-14ZM3 152h13v3.500H3Z" fill={LUEUR} /><Sh d="M-10 116L-11 153H-1L2 122L5 153H14L11 114Z" f="#1b2f52" h={t('n3v')} k={LUEUR} w={0.7} />
    <Sh d="M-11 124C-14 104 -13 84 -6 78L6 78C13 84 14 104 14 124Z" f="#2a6a86" h={t('n1')} k={LUEUR} w={0.7} />
    <Sh d="M-7 56C-13 60 -13 74 -9 79C-4 82 0 78 0 74Z" f="#241a26" k={LUEUR} w={0.5} />
    <Sh d="M-6 77Q0 72 8 76Q10 82 4 84L6 104L-2 105L-3 84Q-8 82 -6 77Z" f={OR} h={t('c1')} k={NUIT} w={0.7} />
    <circle cx="2" cy="65" r="9" fill={PEAU[1]} /><path d="M10 63L13 67L10 68.500M11 71Q8.500 72 7 71" fill={PEAU[1]} stroke={NUIT} strokeWidth=".8" /><path d="M5 64q2.500 1.600 4.500 0" fill="none" stroke={NUIT} strokeWidth="1" />
    <path d="M6 58C2 60 1 66 0 74C-8 74 -11 66 -9 60C-6 53 6 52 10 58Q8 57 6 58Z" fill="#241a26" />
    <path d="M1 66C-2 56 0 52 3 52" fill="none" stroke={OR} strokeWidth="2.400" /><ellipse cx="1.500" cy="67" rx="3.800" ry="5" fill={OR} stroke={NUIT} strokeWidth=".8" />
    <Sh d="M-5 84Q-1 80 4 84L10 106L12 122H4L0 110Q-6 94 -5 84Z" f="#347b98" h={t('n2')} k={LUEUR} w={0.6} />
  </g>
);
/** `from`, `to`: the stretch that is lit, in questions. `id`: for the pieces that are drawn twice. */
export const Ridges = (from: number, to: number, id: string): Drawing => t => (
  <g>
    <path d="M0 0H300V176H0Z" fill={NUIT} /><path d="M0 0H300V176H0Z" fill={t('s1')} />
    <clipPath id={id}><rect x={(from - 1) * STEP} y="-20" width={(to - from + 1) * STEP} height="220" /></clipPath>
    <g strokeLinejoin="round" strokeWidth="1">{RIDGES.map((d, i) => <g key={i}><defs><path id={id + i} d={d} /></defs><use href={`#${id}${i}`} fill={NUIT} stroke={AZUR} /><use href={`#${id}${i}`} clipPath={`url(#${id})`} fill={NUIT} stroke={LUEUR} strokeWidth="1.700" /></g>)}</g>
    {Salma(t)}
  </g>
);
const BOOKS = Array.from({ length: 39 }, (_, i) => { const t = i / 38; return { x: i * STEP + 0.4, w: STEP - 0.8, h: 34 + 104 * t ** 1.15 + (rnd() - 0.5) * 13, ink: ['#6d6252', '#8d8168', '#3f3b36', '#a2957c', '#5b5449'][Math.floor(rnd() * 5)], bands: Math.floor(rnd() * 4) }; });
export const Shelf = (from: number, to: number): Drawing => t => (
  <g>
    <path d="M0 0H300V176H0Z" fill="#ece6d8" /><path d="M0 0H300V160H0Z" fill={t('g2')} />
    {BOOKS.map((b, i) => {
      const lit = i + 1 >= from && i < to, y = 158 - b.h - (lit ? 4 : 0);
      return (
        <g key={i}><path d={`M${n1(b.x)} ${n1(y)}h${n1(b.w)}V158h-${n1(b.w)}Z`} fill={lit ? OR : b.ink} stroke={ENCRE} strokeWidth=".8" /><path d={`M${n1(b.x + b.w * 0.72)} ${n1(y + 0.6)}V158`} stroke={ENCRE} strokeWidth="1.500" opacity=".34" />
          <path d={[`M${n1(b.x + 0.6)} ${n1(y + 6)}h${n1(b.w - 1.2)}`, b.bands > 0 && `M${n1(b.x + 0.6)} ${n1(y + 9)}h${n1(b.w - 1.2)}`, b.bands > 1 && `M${n1(b.x + 0.6)} ${n1(y + b.h * 0.55)}h${n1(b.w - 1.2)}`, b.bands > 2 && `M${n1(b.x + 0.6)} ${n1(y + b.h * 0.8)}h${n1(b.w - 1.2)}`].filter(Boolean).join('')} stroke={lit ? '#7a4d12' : PAPIER} strokeWidth=".9" fill="none" /></g>
      );
    })}
    <Sh d="M-2 158H302V166H-2Z" f="#a08d6e" h={t('e2')} k={ENCRE} w={0.9} /><path d="M0 166H300V176H0Z" fill="#5a4c39" />
    {/* Gaspard, on the ladder, already reading. */}
    <g transform="translate(76 0)">
      <Ln d="M0 158L30 8M15 158L45 8" k={ENCRE} w={4} /><Ln d="M0 158L30 8M15 158L45 8" k={OR} w={2.200} /><Ln d="M4 142H19M8.500 122H23.500M12.500 102H27.500M16.500 82H31.500M20.500 62H35.500M24.500 42H39.500M28.500 22H43.500" k={ENCRE} w={2.600} />
      <Sh d="M13 101L16 74L27 72L33 82L29 102H22L24 84L20 101Z" f="#4d4537" h={t('e3v')} k={ENCRE} w={0.9} /><path d="M11 101h10v3.500H11ZM21 102h10v3.500H21Z" fill={ENCRE} />
      <Sh d="M14 77C12 62 14 52 20 49L28 49C33 53 34 64 32 76Q23 81 14 77Z" f="#3b3a3c" h={t('e2')} k={ENCRE} w={0.9} />
      <circle cx="25" cy="40.500" r="8" fill={PEAU[0]} stroke={ENCRE} strokeWidth=".9" /><path d="M16 39.500C15 32 21 28.500 27 29.500C32 30 34 34 33.500 36.500L21 37.500C20 39 18.500 40.500 16 39.500Z" fill="#8b7f6c" stroke={ENCRE} strokeWidth=".9" /><path d="M28 44Q32 42.500 33.500 45Q31 47.500 27 46.500Z" fill={PAPIER} stroke={ENCRE} strokeWidth=".7" /><circle cx="29" cy="40" r="2.300" fill="#fff" stroke={ENCRE} strokeWidth=".8" />
      <Sh d="M20 54Q27 56 31 62L42 58L43.500 62L31 68.500Q22 66 18 60Z" f="#4a484b" k={ENCRE} w={0.9} /><circle cx="43" cy="60" r="2.500" fill={PEAU[0]} stroke={ENCRE} strokeWidth=".8" />
      <path d="M37 60L42 45L57 48L53 63Z" fill={ROUGE} stroke={ENCRE} strokeWidth=".9" strokeLinejoin="round" /><path d="M39.500 58.500L43.500 47L55 49.500" fill="none" stroke={PAPIER} strokeWidth="1.300" />
    </g>
  </g>
);

const COUNT = [4, 6, 9, 10, 6, 4], topOf = (i: number) => 200 * (0.82 - 0.076 * COUNT[i]) - 3;
/** The square of a village, one evening: six strings of lanterns hang from one gold thread. 300 × 200. */
export const Hill = (side: 'ear' | 'eye'): Drawing => t => {
  const ear = side === 'ear', K = ear ? NUIT : ENCRE, sky = ear ? '#183761' : '#d9cfba', far = ear ? '#24487a' : '#b9ab8e', near = ear ? '#0d2240' : '#6d6252', ink = ear ? 'a' : 'e';
  const tops = COUNT.map((_, i) => [25 + i * 50, topOf(i)]), thread = `M-6 128Q8 122 ${tops[0].join(' ')}${tops.slice(1).map(([x, y], i) => `Q${x - 25} ${n1((y + tops[i][1]) / 2 + 13)} ${x} ${n1(y)}`).join('')}Q292 122 306 128`;
  return (
    <g>
      <path d="M0 0H300V200H0Z" fill={sky} /><path d="M0 0H300V200H0Z" fill={t(ear ? 's3' : 'g3')} />
      {ear ? <g fill={LUEUR}>{[[8, 18], [36, 40], [52, 12], [70, 58], [98, 8], [232, 14], [262, 34], [286, 10], [290, 62], [12, 76], [206, 6], [248, 60]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 3 ? 0.8 : 1.300} />)}</g> : <><circle cx="262" cy="36" r="17" fill="#f3e3b4" stroke={K} strokeWidth=".9" /><Ln d="M22 34q5 -5 9 0q4 -5 9 0M60 20q4 -4 7 0q3 -4 7 0" k={K} w={1.100} /></>}
      <Sh d="M-4 150Q30 118 70 132T150 112T226 130T304 118V204H-4Z" f={far} h={t(`${ink}2`)} k={K} w={1} />
      {[[2, 24], [38, 20], [74, 26], [112, 22], [150, 27], [186, 21], [222, 26], [262, 22]].map(([x, h], i) => { const w = 34 + (i % 3) * 3, y = 172 - h; return <g key={x}><Sh d={`M${x} 176V${y}H${x + w}V176Z`} f={i % 2 ? near : ear ? '#1b3157' : '#857760'} h={t(`${ink}1`)} k={K} w={1} /><Sh d={`M${x - 3} ${y + 1}L${x + w / 2} ${y - 13}L${x + w + 3} ${y + 1}Z`} f={ear ? BRUME : '#efe7d3'} h={t(ear ? 'n1' : 'g2')} k={K} w={1} /><path d={`M${x + 6} ${y + 7}h6v8h-6zM${x + w - 13} ${y + 7}h6v8h-6z`} fill={i % 3 === 1 ? near : LUEUR} stroke={K} strokeWidth=".8" /></g>; })}
      <path d="M-2 171Q80 166 150 170T302 168V202H-2Z" fill={ear ? BRUME : '#f1ead9'} stroke={K} strokeWidth="1.100" /><path d="M-2 171Q80 166 150 170T302 168V202H-2Z" fill={t(ear ? 'a2' : 'g2')} />
      {tops.map(([x, y], i) => <g key={x}><path d={`M${x} ${n1(y)}V166`} stroke={K} strokeWidth="2.600" /><path d={`M${x} ${n1(y)}V166`} stroke={ear ? AZUR : PAPIER} strokeWidth=".9" /><ellipse cx={x} cy="170" rx={17 + (i % 2) * 3} ry="3.600" fill={LUEUR} opacity=".8" /></g>)}
      <path d={thread} fill="none" stroke={K} strokeWidth="3.400" /><path d={thread} fill="none" stroke={ear ? OR : '#b57a1f'} strokeWidth="1.900" />
    </g>
  );
};
