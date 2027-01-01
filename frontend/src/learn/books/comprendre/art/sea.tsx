// The ferry that stays at the quay. 300 × 104.
import { n1, waver } from './engrave';
import { AZUR, BRUME, GREGE, Ln, LUEUR, NUIT, OR, PAPIER, ROUGE, SAPHIR, Sh, type Drawing } from './kit';
import { Walker } from './walkers';

const K = NUIT;
export const traversier: Drawing = t => (
  <g>
    <path d="M0 0H300V104H0Z" fill="#9db9cb" /><path d="M0 0H300V104H0Z" fill={t('s1')} />
    <g fill="none" stroke={PAPIER} strokeWidth="1.700" strokeLinecap="round">{[[6, 14, 88], [120, 9, 96], [214, 22, 80], [30, 30, 60]].map(([x, y, w]) => <path key={x} d={`M${x} ${y}q${w * 0.3} -7 ${w * 0.6} 0t${w * 0.4} -3q7 -7 1 -9t-6 5`} />)}</g>
    <Sh d="M0 62L26 50L52 57L84 46L120 60V72H0Z" f="#5d7f99" h={t('n2')} k={K} w={0.900} /><path d="M26 50L19 53.500L28 55L35 52.500ZM84 46L74 49.500L86 52L96 50.500Z" fill={PAPIER} />
    <path d="M0 66H300V104H0Z" fill={SAPHIR} /><path d="M0 66H300V104H0Z" fill={t('n3')} />
    {[70, 77, 85, 94, 101].map((y, i) => <Ln key={y} d={waver(-4 - i * 3, 304, y, 7 + i * 1.500, () => 1.400 + i * 0.5)} k={i % 2 ? AZUR : BRUME} w={1.100 + i * 0.12} />)}
    {/* the ferry */}
    <g className="eq-bob">
      <Sh d="M62 40H168V54H62Z" f={PAPIER} h={t('a1')} k={K} w={1.200} /><Sh d="M84 27H146V40H84Z" f={PAPIER} h={t('a1')} k={K} w={1.200} /><Sh d="M96 16H122V27H96Z" f={BRUME} k={K} w={1.100} /><path d="M99 19H119V24H99Z" fill={K} /><Sh d="M128 12H140V27H128Z" f={ROUGE} h={t('n1')} k={K} w={1.200} /><path d="M128 17H140" stroke={PAPIER} strokeWidth="2.400" /><Ln d="M109 16V4M104 8H114" k={K} w={1.200} /><path d="M109 4l11 2.500l-11 3.500z" fill={OR} stroke={K} strokeWidth=".8" />
      <g fill={LUEUR} stroke={K} strokeWidth=".8">{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${n1(90 + i * 7.6)} 31h4.500v5h-4.500z`} />)}</g><g fill={SAPHIR} stroke={K} strokeWidth=".8">{Array.from({ length: 11 }, (_, i) => <circle key={i} cx={n1(70 + i * 9)} cy="47" r="2.300" />)}</g>
      <Sh d="M46 54H182C182 64 178 74 170 80H64C54 74 48 64 46 54Z" f="#1c3a68" h={t('n3')} k={K} w={1.400} /><path d="M47.500 59H181" stroke={PAPIER} strokeWidth="2" /><path d="M54 70H176" stroke={ROUGE} strokeWidth="2.400" />
    </g>
    <Ln d="M178 57Q192 70 204 62" k={PAPIER} w={1.300} />
    {/* the quay, a lorry that waits, somebody who looks at the sky */}
    <Sh d="M196 68H304V108H190Z" f={GREGE} h={t('n2')} k={K} w={1.300} /><path d="M196 68H304" stroke={PAPIER} strokeWidth="2.600" /><Sh d="M202 60H208V70H202Z" f={K} k={K} />
    <Sh d="M246 36H298V68H246Z" f="#e8dcc0" h={t('o1')} k={K} w={1.200} /><Sh d="M228 46H246V68H226V56Z" f={ROUGE} h={t('n1')} k={K} w={1.200} /><path d="M231 49H242V57H229Z" fill={BRUME} stroke={K} strokeWidth=".9" /><path d="M252 44H292M252 50H280" stroke={SAPHIR} strokeWidth="2.200" />{[236, 262, 286].map(x => <g key={x}><circle cx={x} cy="69" r="6.500" fill={K} /><circle cx={x} cy="69" r="2.500" fill={GREGE} /></g>)}
    <Walker t={t} x={216} y={84} s={0.4} coat={OR} hair="beanie" hat={SAPHIR} to={-1} />
    <g fill={PAPIER} stroke={K} strokeWidth=".9" strokeLinejoin="round">{[[190, 32, 1], [218, 16, 0.8], [34, 38, 0.9]].map(([x, y, s]) => <path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M-11 -3Q-5 -7 0 0Q5 -7 11 -3Q5 -4 1.500 3Q-1 4 -2 2Q-5 -4 -11 -3Z" />)}</g>
  </g>
);
