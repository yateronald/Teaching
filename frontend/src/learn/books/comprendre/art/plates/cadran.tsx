// Chapter 13: the room seen from the ceiling. Twelve readers make a dial; the shadow of the one
// who watches over them is its hand.
import { n1 } from '../engrave';
import { GREGE, Ln, OR, own, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Drawing, type Tone } from '../kit';
import { Above } from '../back';

const K = '#2a1a12', C: [number, number] = [150, 168];
const at = (hour: number, r: number): [number, number] => [C[0] + r * Math.sin((hour * Math.PI) / 6), C[1] - r * Math.cos((hour * Math.PI) / 6)];
const PEOPLE: [hair: string, cloth: string, skin: string, bald?: boolean][] = [['#2a1d1a', SAPHIR, PEAU[1]], ['#a8722c', '#2f7a63', PEAU[0]], ['#1b1418', ROUGE, PEAU[2]], ['#8d9096', '#7c5f8a', PEAU[0]], ['#5b2f1c', '#40506e', PEAU[1]], ['#1b1418', '#2f5f50', PEAU[2]], ['#5b3a22', '#8c2f24', PEAU[0]], ['#3a241c', '#2a6a86', PEAU[1]], ['#b9b4a8', '#a7683f', PEAU[0], true], ['#1b1418', '#c98d3a', PEAU[1]], ['#8a4a26', '#23456e', PEAU[0]], ['#241a26', '#2f7a63', PEAU[2]]];
/** The floor: blocks of wood that turn from one to the next. */
const Floor = ({ t }: { t: Tone }) => {
  const b = 40; let d = '';
  for (let i = 0; i < 16; i++) for (let j = 0; j < 11; j++) { const x = i * b - 10, y = j * b - 8; if ((i + j) % 2) for (let k = 1; k < 4; k++) d += `M${x + k * 10} ${y}v${b}`; else for (let k = 1; k < 4; k++) d += `M${x} ${y + k * 10}h${b}`; d += `M${x} ${y}h${b}v${b}`; }
  return <g><path d="M-10 -10H610V430H-10Z" fill="#8a5a33" /><path d="M-10 -10H610V430H-10Z" fill={t('k2u')} /><Ln d={d} k={K} w={0.9} o={0.75} /></g>;
};
/** The light of the round window: a dial. */
const SLICES = Array.from({ length: 12 }, (_, i) => { const a = at(i + 0.5, 30), b = at(i + 0.5, 158); return `M${n1(a[0])} ${n1(a[1])}L${n1(b[0])} ${n1(b[1])}`; }).join('');
/** The great window of the right-hand page, and the glow around it. */
const ARCH = (k: number) => `M${333 - k} ${399 + k}V${108 - k / 2}C${333 - k} ${42 - k} ${380 - k} ${20 - k} 455 ${20 - k}S${577 + k} ${42 - k} ${577 + k} ${108 - k / 2}V${399 + k}Z`;
export const Cadran = (side: 0 | 1 | 2): Drawing => t => {
  const id = own(t, 'k2u') + 'd', hour = 7.9;
  return (
    <g>
      <Floor t={t} />
      <path d="M-10 -10H610V430H-10Z" fill={K} opacity=".32" />
      {/* the disc of light */}
      <clipPath id={id}><circle cx={C[0]} cy={C[1]} r="160" /></clipPath>
      <circle cx={C[0]} cy={C[1]} r="160" fill="#fbe6b0" /><g clipPath={`url(#${id})`}><path d="M-20 0H320V340H-20Z" fill={t('o1u')} /><Ln d={SLICES} k="#b98a52" w={6} o={0.55} /><circle cx={C[0]} cy={C[1]} r="157" fill="none" stroke="#b98a52" strokeWidth="6" opacity=".55" /></g>
      <circle cx={C[0]} cy={C[1]} r="60" fill="none" stroke={OR} strokeWidth="1.400" strokeDasharray="1 5.280" strokeLinecap="round" />
      {/* the shadows of the desks, all on the same side */}
      <g clipPath={`url(#${id})`}>{PEOPLE.map((_, i) => { const [x, y] = at(i, 106); return <g key={i} transform={`translate(${n1(x - 7)} ${n1(y + 9)}) rotate(${i * 30 + 180}) scale(.8)`}><path d="M-30 -18H30V18H23C23 50 -23 50 -23 18H-30Z" fill={K} opacity=".3" /></g>; })}</g>
      {PEOPLE.map(([hair, cloth, skin, bald], i) => { const [x, y] = at(i, 106); return <Above key={i} t={t} x={x} y={y} turn={i * 30 + 180} s={0.8} hair={hair} cloth={cloth} skin={skin} bald={bald} sheet={((i * 5) % 9) - 4} />; })}
      {/* what somebody has let fall */}
      <Sh d="M95 306C82 302 78 318 64 318C50 318 46 304 30 308L12 314L15 326L32 320C44 318 50 331 65 330C82 329 86 314 98 317Z" f={OR} h={t('o3')} k={K} w={1.500} /><path d="M12 315l-8 1M13 318.500l-8 1.500M14 322l-7 3M15 325l-6 4M74 315l5 11M44 308l-4 11" stroke="#8a5a1c" strokeWidth="1.700" strokeLinecap="round" />
      {/* the hours */}
      {PEOPLE.map((_, i) => { const [x, y] = at(i, 74); return <text key={i} x={n1(x)} y={n1(y + 4.5)} textAnchor="middle" fontSize="13" fill="#6b3f1c" fontFamily="var(--bk-display)">{i || 12}</text>; })}
      {/* the hand: a shadow, and the one who casts it */}
      <g transform={`translate(${C[0]} ${C[1]}) rotate(${n1(hour * 30)})`}><path d="M-9 4L-5.500 -40C-11 -43 -11 -49 -6 -52C-7 -64 7 -64 6 -52C11 -49 11 -43 5.500 -40L9 4Z" fill={K} opacity=".82" /></g>
      <g transform={`translate(${C[0]} ${C[1]}) rotate(28)`}><Sh d="M-19 2C-20 -9 -9 -11 0 -11C9 -11 20 -9 19 2C18 11 -18 11 -19 2Z" f="#23304a" h={t('e2')} k={K} w={1.500} /><Sh d="M-16 5C-22 12 -14 18 -4 16L-4 11C-8 11 -10 8 -9 5ZM16 5C22 12 14 18 4 16L4 11C8 11 10 8 9 5Z" f="#23304a" k={K} w={1.300} /><circle cx="0" cy="15" r="4" fill={PEAU[0]} stroke={K} strokeWidth="1.100" /><circle cx="0" cy="0" r="9" fill={GREGE} stroke={K} strokeWidth="1.500" /><path d="M-5 -3Q0 -8 5 -3M-6 1Q0 -4 6 1" stroke="#8d8676" strokeWidth="1" fill="none" /></g>
      {/* a cat, for the hour */}
      <g transform={`translate(${n1(at(4.2, 34)[0])} ${n1(at(4.2, 34)[1])}) rotate(128) scale(.82)`}><path d="M-5 9C-13 15 -13 23 -6 27" fill="none" stroke={K} strokeWidth="6.400" strokeLinecap="round" /><path d="M-5 9C-13 15 -13 23 -6 27" fill="none" stroke="#c96a2a" strokeWidth="4" strokeLinecap="round" /><Sh d="M-8 -6C-11 4 -9 14 0 14C9 14 11 4 8 -6Z" f="#c96a2a" h={t('k2')} k={K} w={1.300} /><path d="M-6 -14L-15 -12M-6 -16L-14 -18M6 -14L15 -12M6 -16L14 -18" stroke={K} strokeWidth=".9" /><ellipse cx="0" cy="-12" rx="7.800" ry="7" fill="#c96a2a" stroke={K} strokeWidth="1.300" /><path d="M-6.500 -9L-5.500 -15L-1 -10ZM6.500 -9L5.500 -15L1 -10Z" fill="#8c3f16" stroke={K} strokeWidth=".9" strokeLinejoin="round" /><path d="M-1.500 -18.500h3l-1.500 1.800z" fill={K} /><path d="M-5 2H5M-6 7H6" stroke="#8c3f16" strokeWidth="1.500" /></g>
      {side !== 0 && <>
        {/* the great window, thrown on the floor: its panes are the list of the chapter */}
        <path d={ARCH(9)} fill="#fbeec8" opacity=".2" /><path d={ARCH(3)} fill="#b98a52" opacity=".85" />
      </>}
      {side === 0 && <path d="M-10 344H302V430H-10Z" fill={K} />}
      {side === 1 && <><g transform="translate(572 398) rotate(-32)"><path d="M-46 -3.500H18L28 0L18 3.500H-46Z" fill={OR} stroke={K} strokeWidth="1.400" strokeLinejoin="round" /><path d="M18 -3.500L28 0L18 3.500Z" fill={PAPIER} stroke={K} strokeWidth="1.100" /><path d="M24.500 -1.200L28 0L24.500 1.200Z" fill={K} /><path d="M-46 -3.500h-5q-3 3.500 0 7h5z" fill={ROUGE} stroke={K} strokeWidth="1.200" /><path d="M-44 0H17" stroke="#8a5a1c" strokeWidth="1" /></g></>}
    </g>
  );
};
