// The bands of the chapters where one reads. Straight lines, warm inks. 300 × 56.
import { limb, n1 } from './engrave';
import { slots, type Frieze } from './friezes';
import { ENCRE, GREGE, Ln, LUEUR, OR, PAPIER, ROUGE, SAPHIR, Sh } from './kit';

const K = ENCRE, VERT = '#2f7a63', BRICK = '#b5543c';
/** What hangs over the shops, 22 × 22 around 0 0. */
const GOODS: [string, string, string?][] = [
  ['M-8 -10H-1V3C3 4 9 4 10 9H-8Z', ROUGE, 'M-8 6H10M-6 -6H-1M-6 -2H-1'], // a boot
  ['M-10 3C-10 -6 10 -6 10 3C10 7 -10 7 -10 3Z', OR, 'M-5 -2L-3 2M0 -3L2 1M5 -2L7 2'], // a loaf
  ['M-9 -8H0V9H-9ZM0 -8H9V9H0Z', PAPIER, 'M-7 -4H-2M-7 0H-2M-7 4H-2M2 -4H7M2 0H7M2 4H7'], // a book
  ['M-8 -5H6V5Q6 9 1 9H-3Q-8 9 -8 5ZM6 -3Q11 -3 10.500 1T6 5', LUEUR, 'M-4 -8q2 -2 0 -4M1 -8q2 -2 0 -4'], // a cup
  ['M-3 -5A4.500 4.500 0 1 1 -3 -4.900M0 -2L9 7L6 10L4 8L5.500 6.500L-2 0Z', OR], // a key
  ['M-10 0C-5 -8 4 -7 7 -1L11 -5V6L7 2C4 8 -5 8 -10 0Z', '#86aecf', 'M-6 -1h.1M-1 -4Q1 0 -1 4'], // a fish
];
/** Chapter 7: shop signs. Right: the lamp is on, the shop is open. */
const enseignes: Frieze = st => t => (
  <g>
    <path d="M0 0H300V56H0Z" fill="#d9c49a" /><path d="M0 0H300V56H0Z" fill={t('k1')} /><path d="M0 0H300V6H0Z" fill={PAPIER} stroke={K} strokeWidth="1" />
    {slots(st.length, 2, 298).map(({ i, x, w }) => { const on = st[i] === 'right', off = st[i] === 'help', [d, c, more] = GOODS[i % 6], r = Math.min(15.500, w / 2 - 3); return (
      <g key={i}>
        {i % 2 === 0 && <path d={`M${n1(x - w / 2)} 6h${n1(w)}v50h${n1(-w)}z`} fill={BRICK} opacity=".8" />}
        <path d={`M${n1(x - r - 1)} 11H${n1(x + r + 1)}M${n1(x)} 11V16M${n1(x - r)} 11q-3 0 -3 -3M${n1(x + r)} 11q3 0 3 -3`} fill="none" stroke={K} strokeWidth="2" />
        <g transform={`translate(${n1(x)} 34)${off ? ' rotate(17 0 -18)' : ''} scale(${n1(r / 15.5)})`}>
          {on && <circle r="19.500" fill={LUEUR} opacity=".75" />}<circle r="16" fill={on ? '#fffaf0' : off ? '#8b8477' : '#ece4d2'} stroke={K} strokeWidth="1.700" />{!on && <circle r="16" fill={t(off ? 'e3' : 'e1')} />}
          <path d={d} fill={on ? c : off ? '#6b6558' : GREGE} stroke={K} strokeWidth="1.300" strokeLinejoin="round" fillRule="evenodd" />{more && <Ln d={more} k={K} w={1} />}
        </g>
      </g>
    ); })}
  </g>
);
/** Chapter 8: mailboxes in the snow. Right: the flag is up. */
const boites: Frieze = st => t => (
  <g>
    <path d="M0 0H300V56H0Z" fill="#c4d3d6" /><path d="M0 0H300V56H0Z" fill={t('e1')} /><path d="M0 24L36 10L70 26L118 6L170 26L214 12L252 28L300 14V56H0Z" fill="#7e9a96" stroke={K} strokeWidth=".9" /><path d="M0 24L36 10L70 26L118 6L170 26L214 12L252 28L300 14V56H0Z" fill={t('e2')} />
    <path d="M0 50Q60 44 140 49T300 47V56H0Z" fill={PAPIER} stroke={K} strokeWidth="1" />
    {slots(st.length, 4, 296).map(({ i, x, w }) => { const on = st[i] === 'right', off = st[i] === 'help', s = Math.min(1, w / 34), c = [ROUGE, VERT, SAPHIR, OR][i % 4]; return (
      <g key={i} transform={`translate(${n1(x)} 0) scale(${n1(s)} 1)`}>
        <path d="M0 30V54" stroke={K} strokeWidth="5" /><path d="M0 30V54" stroke="#8a5a2e" strokeWidth="2.600" />
        <Sh d="M-13 34V22Q-13 14 -5 14H8Q14 14 14 22V34Z" f={off ? '#8b8477' : c} h={t(off ? 'e3' : 'e1')} k={K} w={1.300} /><path d="M-13 34V22Q-13 14 -6 14T1 22V34Z" fill={off ? '#6b6558' : on ? '#fffaf0' : GREGE} stroke={K} strokeWidth="1.200" />
        {on && <><path d="M-11 25H-1V33H-11Z" fill={PAPIER} stroke={K} strokeWidth=".9" /><path d="M-11 25L-6 29.500L-1 25" fill="none" stroke={K} strokeWidth=".9" /></>}
        <path d={on ? 'M9 24V6H17V11H9' : 'M9 24H20V29H15V24'} fill={on ? LUEUR : '#c9c1af'} stroke={K} strokeWidth="1.200" strokeLinejoin="round" /><path d="M-14 15Q-4 9 14 13Q8 11 -3 12Z" fill="#fff" stroke={K} strokeWidth=".7" />
      </g>
    ); })}
  </g>
);
/** Chapter 9: newspapers on a line. Right: they are unfolded. */
const journaux: Frieze = st => t => (
  <g>
    <path d="M0 0H300V56H0Z" fill="#6f8f86" /><path d="M0 0H300V56H0Z" fill={t('e2')} /><path d="M0 11Q150 17 300 11" fill="none" stroke={K} strokeWidth="1.600" />
    {slots(st.length, 4, 296).map(({ i, x, w }) => { const on = st[i] === 'right', off = st[i] === 'help', s = Math.min(1, w / 32), tilt = ((i * 5) % 7) - 3, y = 12.500 + 2.600 * Math.sin((x / 300) * Math.PI); return (
      <g key={i} transform={`translate(${n1(x)} ${n1(y)}) rotate(${off ? tilt * 3.2 : tilt}) scale(${n1(s)})`}>
        <path d="M2 3h26v34h-26z" transform="translate(-13 0)" fill={K} opacity=".3" />
        <Sh d={on ? 'M-14 0H14V36H-14Z' : 'M-10 0H10V24H-10Z'} f={off ? '#b9b09c' : on ? '#fffdf6' : '#e6decb'} h={on ? undefined : t(off ? 'e3' : 'e1')} k={K} w={1.200} />
        {on ? <><path d="M-11 5.500H11" stroke={i % 3 ? K : ROUGE} strokeWidth="3" /><path d={`M-11 10H${i % 2 ? 1 : -2}V21H-11Z`} fill={[OR, '#86aecf', VERT, BRICK][i % 4]} stroke={K} strokeWidth=".8" /><Ln d="M4 11H11M4 14H11M4 17H11M4 20H11M-11 25H11M-11 28H11M-11 31H5" k="#5f594c" w={1.200} /></> : <path d="M-7 5H7M-7 10H5" stroke={K} strokeWidth="1.500" />}
        <Sh d="M-1.800 -4H1.800V5H-1.800Z" f={OR} k={K} w={0.8} />
      </g>
    ); })}
  </g>
);
/** Chapter 10: books on a shelf. Right: a ribbon keeps the page. */
const livres: Frieze = st => t => (
  <g>
    <path d="M0 0H300V56H0Z" fill="#3a2418" /><path d="M0 0H300V56H0Z" fill={t('e3')} /><path d="M0 47H300V56H0Z" fill="#8a5a2e" stroke={K} strokeWidth="1.300" />
    {slots(st.length, 6, 294).map(({ i, x, w }) => { const on = st[i] === 'right', off = st[i] === 'help', l = Math.min(25, w - 5), h = 33 + ((i * 5) % 8), c = [SAPHIR, ROUGE, VERT, '#e3c78c', '#7d4a2a', OR][i % 6]; return (
      <g key={i} transform={off ? `rotate(-11 ${n1(x)} 47)` : undefined}>
        {w - l > 4 && <Sh d={`M${n1(x + l / 2 + 0.6)} 47v${-h + 7}h${n1(Math.min(4, w - l - 1))}v${h - 7}z`} f="#cfc6b4" k={K} w={0.8} />}
        <Sh d={`M${n1(x - l / 2)} 47v${-h}h${n1(l)}v${h}z`} f={off ? '#6b6558' : c} h={t(off ? 'e3' : 'e1')} k={K} w={1.200} /><path d={`M${n1(x - l / 2)} ${47 - h + 5}h${n1(l)}M${n1(x - l / 2)} 40h${n1(l)}`} stroke={on ? LUEUR : K} strokeWidth="1.600" />
        <path d={`M${n1(x - l / 2 + 4)} ${47 - h + 11}h${n1(l - 8)}v8h${n1(8 - l)}z`} fill={on ? LUEUR : '#d9d1bf'} stroke={K} strokeWidth=".8" />
        {on && <path d={`M${n1(x + 2)} ${47 - h}v-7q4 -4 7 1v9l-3.500 -3z`} fill={ROUGE} stroke={K} strokeWidth=".9" />}
      </g>
    ); })}
  </g>
);
/** Chapter 11: traps in the snow. Right: it is closed on a stick, and the fox has gone by. */
const renard: Frieze = st => t => (
  <g>
    <path d="M0 0H300V56H0Z" fill="#e3b98f" /><path d="M0 0H300V56H0Z" fill={t('o2')} /><path d="M0 26H300V56H0Z" fill={PAPIER} />{Array.from({ length: 22 }, (_, i) => <Sh key={i} d={`M${i * 14 - 6} 28L${i * 14} ${8 + ((i * 7) % 10)}L${i * 14 + 6} 28Z`} f="#33463f" k={K} w={0.8} />)}<path d="M0 28Q80 23 160 28T300 26V56H0Z" fill={PAPIER} stroke={K} strokeWidth="1" /><path d="M0 28Q80 23 160 28T300 26V56H0Z" fill={t('g2')} />
    {slots(st.length, 4, 296).map(({ i, x, w }) => { const on = st[i] === 'right', off = st[i] === 'help', s = Math.min(1, w / 34); return (
      <g key={i} transform={`translate(${n1(x)} 44) scale(${n1(s)})`}>
        <ellipse cx="0" cy="4" rx="14" ry="4" fill={K} opacity=".22" />
        {on ? <><Sh d="M-12 3C-12 -10 -3 -13 0 -13S12 -10 12 3Z" f="#8b8f98" h={t('e2')} k={K} w={1.200} /><path d="M-10 -3l3 3l2 -5l3 4l2 -5l2 5l3 -4l2 5l3 -3" fill="none" stroke={K} strokeWidth="1.300" /><path d="M-3 4L5 -20M1 -8l6 -5" stroke="#6b4a2a" strokeWidth="2.600" strokeLinecap="round" /><path d="M5 -20q6 -1 6 -6q-6 0 -6 6z" fill={VERT} stroke={K} strokeWidth=".7" /></>
          : <><ellipse cx="0" cy="1" rx="13" ry="5" fill={off ? ROUGE : '#8b8f98'} stroke={K} strokeWidth="1.300" /><path d="M-13 1l1 -5l3 3l2 -5l3 4l2.500 -5l1.500 5l2.500 -4l2 5l3 -4l1.500 6" fill={off ? '#e9b3a6' : GREGE} stroke={K} strokeWidth="1" strokeLinejoin="round" /><circle cx="0" cy="1.500" r="2" fill={OR} stroke={K} strokeWidth=".8" /></>}
      </g>
    ); })}
  </g>
);
/** Chapter 14: lanterns on the ice. Right: they are lit. */
const lanternes: Frieze = st => t => (
  <g>
    <path d="M0 0H300V56H0Z" fill="#21364f" /><path d="M0 0H300V56H0Z" fill={t('n3')} />{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 53) % 298} cy={3 + ((i * 19) % 24)} r={i % 3 ? 0.7 : 1.100} fill={PAPIER} />)}<path d="M0 36L40 26L88 34L140 24L200 35L250 25L300 33V56H0Z" fill="#14233a" stroke={K} strokeWidth="1" /><path d="M0 40H300V56H0Z" fill="#a9c1cf" /><path d="M0 40H300V56H0Z" fill={t('n1')} />
    {slots(st.length, 4, 296).map(({ i, x, w }) => { const on = st[i] === 'right', off = st[i] === 'help', s = Math.min(1, w / 30); return (
      <g key={i} transform={`translate(${n1(x)} ${46 + (i % 2) * 4}) scale(${n1(s)})`}>
        {on && <><ellipse cx="0" cy="3" rx="15" ry="4.500" fill={LUEUR} opacity=".8" /><circle cy="-12" r="15" fill={LUEUR} opacity=".28" /></>}
        <Sh d={`${limb([[0, 3, 6.500], [0, 0, 8]], false)}Z`} f="#23211f" k={K} w={1} /><Sh d="M-7 -20H7V0H-7Z" f={on ? LUEUR : off ? '#4c4a48' : '#6d8296'} h={on ? undefined : t('n3')} k={K} w={1.300} /><path d="M-7 -20L0 -27L7 -20ZM0 -27v-4M-3 -31h6" fill="#23211f" stroke={K} strokeWidth="1.400" />
        {on && <path d="M0 -4C-5 -8 -2 -13 0 -17C3 -13 5 -8 0 -4Z" fill={ROUGE} stroke={K} strokeWidth=".8" />}{off && <path d="M0 -4V-9" stroke={K} strokeWidth="1.600" />}
      </g>
    ); })}
  </g>
);
export const FRIEZES_EYE: Record<string, { draw: Frieze; wavy: boolean }> = Object.fromEntries(Object.entries({ enseignes, boites, journaux, livres, renard, lanternes }).map(([k, draw]) => [k, { draw, wavy: k === 'lanternes' }]));
