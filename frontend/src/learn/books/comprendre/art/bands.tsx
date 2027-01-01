// Where one reads: under a lamp in the street, on a screen, on a cork board, at a café table, in a library.
// The document lies in front. 300 × 60; straight lines, warm inks.
import { limb, n1 } from './engrave';
import { ENCRE, GREGE, Ln, LUEUR, OR, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Drawing } from './kit';

const K = ENCRE, VERT = '#2f7a63';
const pancarte: Drawing = t => (
  <g>
    <path d="M0 0H300V60H0Z" fill="#b5543c" /><path d="M0 0H300V60H0Z" fill={t('k2')} /><Ln d={Array.from({ length: 6 }, (_, r) => `M0 ${r * 11 + 4}H300${Array.from({ length: 13 }, (_, i) => `M${i * 24 + (r % 2) * 12} ${r * 11 + 4}v11`).join('')}`).join('')} k="#7d3525" w={0.9} />
    <Sh d="M-4 6H42V60H-4Z" f={LUEUR} h={t('o1')} k={K} w={1.300} /><path d="M19 6V60M-4 30H42" stroke={K} strokeWidth="2" /><Sh d="M8 60C8 44 24 40 28 52L30 60Z" f="#23211f" k={K} /><path d="M10 47l1 -7l5 4h5l5 -4l1 8q-1 6 -8 6t-9 -7z" fill="#23211f" /><path d="M14 48h.1M22 48h.1" stroke={LUEUR} strokeWidth="1.900" strokeLinecap="round" />
    <Sh d="M250 60V10H292V60Z" f={VERT} h={t('n2')} k={K} w={1.300} /><Sh d="M257 17H285V44H257Z" f={LUEUR} h={t('o1')} k={K} w={1} /><circle cx="256" cy="52" r="2" fill={OR} stroke={K} strokeWidth=".8" />
    <path d="M76 2C92 2 98 8 98 16" fill="none" stroke={K} strokeWidth="2.600" /><Sh d="M90 16H106L111 28H85Z" f="#23211f" k={K} /><path d="M86 28H110L128 60H66Z" fill={LUEUR} opacity=".45" /><path d="M202 2C186 2 180 8 180 16" fill="none" stroke={K} strokeWidth="2.600" transform="translate(22 0)" /><Sh d="M194 16H210L215 28H189Z" f="#23211f" k={K} /><path d="M190 28H214L232 60H170Z" fill={LUEUR} opacity=".45" />
  </g>
);
const courriel: Drawing = t => (
  <g>
    <path d="M0 0H300V60H0Z" fill="#d9d1bf" /><path d="M0 0H300V60H0Z" fill={t('e1')} />
    <Sh d="M8 -4H82V38H8Z" f="#9db9cb" h={t('s1')} k={K} w={1.600} /><path d="M8 38L30 22L44 32L60 16L82 34V38Z" fill={PAPIER} stroke={K} strokeWidth="1" /><path d="M45 -4V38" stroke={K} strokeWidth="3.200" /><path d="M45 -4V38" stroke={PAPIER} strokeWidth="1.500" />
    <path d="M0 48H300V60H0Z" fill="#8a5a2e" stroke={K} strokeWidth="1.200" /><path d="M0 48H300V60H0Z" fill={t('k2')} />
    <Sh d="M108 2H192V60H108Z" f="#23211f" k={K} w={1.300} /><path d="M112 6H188V60H112Z" fill={PAPIER} /><path d="M112 6H188V14H112Z" fill={GREGE} stroke={K} strokeWidth=".9" />{[117, 123, 129].map((x, i) => <circle key={x} cx={x} cy="10" r="1.800" fill={[ROUGE, OR, VERT][i]} stroke={K} strokeWidth=".6" />)}<Ln d="M118 22H160M118 28H180M118 34H174M118 40H168" k="#6d6759" w={1.500} />
    <Sh d="M212 34H230V50Q221 53 212 50Z" f={ROUGE} h={t('n1')} k={K} w={1.200} /><path d="M230 38q7 1 6 6t-7 4" fill="none" stroke={K} strokeWidth="2" /><Ln d="M218 30q-3 -5 0 -10M225 30q-3 -5 0 -10" k="#6d6759" w={1.300} />
    <path d="M262 50L254 22L280 10" fill="none" stroke={K} strokeWidth="3" /><Sh d="M272 2L296 14L280 24L266 14Z" f={OR} h={t('k1')} k={K} w={1.200} /><Sh d="M250 46H276V51H250Z" f="#23211f" k={K} /><path d="M270 20L246 48H292L288 20Z" fill={LUEUR} opacity=".4" /><Sh d="M86 36q-6 -12 2 -18q0 8 3 12q-1 -10 6 -14q0 10 -2 15q5 -6 8 -5q-1 7 -7 12z" f={VERT} h={t('n1')} k={K} w={0.9} /><Sh d="M86 37H100L98 50H88Z" f="#b5543c" k={K} w={1} />
  </g>
);
const annonce: Drawing = t => (
  <g>
    <path d="M0 0H300V60H0Z" fill="#c99a62" /><path d="M0 0H300V60H0Z" fill={t('k1')} /><g fill="#8a5a2e">{Array.from({ length: 54 }, (_, i) => <circle key={i} cx={(i * 47) % 299} cy={(i * 23) % 58} r={i % 3 ? 0.8 : 1.300} />)}</g><path d="M0 0H300V5H0Z" fill="#7d4a2a" stroke={K} strokeWidth="1.200" />
    {[[14, 14, -6, PAPIER], [62, 10, 4, '#f4e3b2'], [206, 12, -3, '#dbe4e4'], [252, 15, 6, PAPIER]].map(([x, y, r, c], i) => <g key={i} transform={`rotate(${r} ${x} ${y})`}><path d={`M${(x as number) + 2} ${(y as number) + 3}h36v50h-36z`} fill={K} opacity=".25" /><Sh d={`M${x} ${y}h36v50h-36z`} f={c as string} k={K} w={1} /><Ln d={[10, 16, 22, 28, 34].map(v => `M${(x as number) + 5} ${(y as number) + v}h${v % 4 ? 26 : 18}`).join('')} k="#6d6759" w={1.300} /><circle cx={(x as number) + 18} cy={(y as number) + 2} r="3" fill={[ROUGE, SAPHIR, VERT, OR][i]} stroke={K} strokeWidth=".9" /></g>)}
    <g transform="rotate(-4 130 20)"><Sh d="M112 12H146V46H112Z" f={PAPIER} k={K} w={1} /><path d="M115 15H143V37H115Z" fill="#9db9cb" stroke={K} strokeWidth=".8" /><path d="M115 37L126 25L133 32L143 22V37Z" fill={VERT} stroke={K} strokeWidth=".8" /><circle cx="129" cy="13.500" r="3" fill={ROUGE} stroke={K} strokeWidth=".9" /></g>
    <g transform="rotate(7 176 30)"><Sh d="M158 14H192V60H158Z" f="#f4e3b2" k={K} w={1} /><path d="M163 34q4 -16 12 -14t12 14l-5 10h-14z" fill={OR} stroke={K} strokeWidth="1" /><circle cx="175" cy="15" r="3" fill={SAPHIR} stroke={K} strokeWidth=".9" /></g>
  </g>
);
const presse: Drawing = t => (
  <g>
    <path d="M0 0H300V60H0Z" fill="#7d4a2a" /><path d="M0 0H300V60H0Z" fill={t('k3')} /><Ln d="M0 20H300M0 41H300M70 0V20M210 20V41M120 41V60" k="#3a2418" w={1.200} />
    <ellipse cx="40" cy="34" rx="33" ry="21" fill={PAPIER} stroke={K} strokeWidth="1.400" /><ellipse cx="40" cy="33" rx="21" ry="13.500" fill={GREGE} stroke={K} strokeWidth="1.100" /><ellipse cx="40" cy="31.500" rx="17" ry="10.500" fill="#3a2418" stroke={K} strokeWidth="1.200" /><path d="M27 30q6 -6 13 -2t13 -2" fill="none" stroke="#c98d52" strokeWidth="2" /><path d="M61 28q10 -2 9 6t-12 5" fill="none" stroke={K} strokeWidth="2.600" /><Sh d="M62 47L84 53L83 56L60 50Z" f="#9fb0bf" k={K} w={0.9} />
    <Sh d="M104 8L204 0L214 60H98Z" f="#fffdf6" k={K} w={1.300} /><path d="M112 14L200 7" stroke={K} strokeWidth="4.500" /><Ln d="M113 22L201 16M113 25L201 19" k={K} w={0.8} /><Ln d={[31, 36, 41, 46, 51, 56].map(y => `M${113 - (y - 30) * 0.15} ${y}L150 ${y - 2.700}M158 ${y - 3.300}L203 ${y - 6.500}`).join('')} k="#6d6759" w={1.300} />
    <g fill="none" stroke={K} strokeWidth="3"><circle cx="240" cy="30" r="12" fill="#fff" fillOpacity=".3" /><circle cx="270" cy="27" r="12" fill="#fff" fillOpacity=".3" /><path d="M252 28q3 -4 6 -1M228 31L214 40M282 25L298 14" /></g><path d="M233 23l8 -3M263 20l8 -3" stroke="#fff" strokeWidth="1.600" /><Sh d={`${limb([[222, 60, 3.4], [262, 50, 3.4], [292, 44, 3.2]], false)}Z`} f={ROUGE} k={K} w={1} /><Sh d="M291.500 41L299 42.500L292.500 47Z" f={PEAU[0]} k={K} w={0.9} />
  </g>
);
const page: Drawing = t => (
  <g>
    <path d="M0 0H300V60H0Z" fill="#3a2418" /><path d="M0 0H300V60H0Z" fill={t('e3')} /><path d="M0 50H300V60H0Z" fill="#8a5a2e" stroke={K} strokeWidth="1.300" />
    {Array.from({ length: 40 }, (_, i) => { const w = 5 + ((i * 7) % 4), x = 2 + i * 7.6, h = 30 + ((i * 11) % 15), c = [ROUGE, SAPHIR, OR, VERT, '#e3c78c', '#6b5a4a', PAPIER][(i * 5) % 7]; return x > 120 && x < 176 ? null : <g key={i}><Sh d={`M${n1(x)} 50v${-h}h${w}v${h}z`} f={c} h={t('e1')} k={K} w={0.9} /><path d={`M${n1(x)} ${50 - h + 6}h${w}M${n1(x)} 43h${w}`} stroke={K} strokeWidth=".7" /></g>; })}
    <path d="M148 26L110 60H190Z" fill={LUEUR} opacity=".55" /><path d="M148 50V22" stroke={OR} strokeWidth="3" /><Sh d="M128 26C130 10 166 10 168 26Z" f={VERT} h={t('n1')} k={K} w={1.300} /><Sh d="M138 50H158V46H138Z" f={OR} k={K} w={1} /><path d="M156 26v9" stroke={OR} strokeWidth="1.200" /><circle cx="156" cy="36" r="1.600" fill={OR} stroke={K} strokeWidth=".6" />
  </g>
);
const lettre: Drawing = t => (
  <g>
    <path d="M0 0H300V60H0Z" fill="#7d4a2a" /><path d="M0 0H300V60H0Z" fill={t('k3')} /><Ln d="M0 16H300M0 38H300M96 0V16M230 16V38M60 38V60" k="#3a2418" w={1.200} />
    <g transform="rotate(-7 60 30)"><Sh d="M12 12H96V58H12Z" f={PAPIER} h={t('g1')} k={K} w={1.300} /><path d="M12 12L54 38L96 12" fill="none" stroke={K} strokeWidth="1.300" /><circle cx="54" cy="36" r="8" fill={ROUGE} stroke={K} strokeWidth="1.200" /><path d="M50 36l3 3l5 -6" fill="none" stroke={PAPIER} strokeWidth="1.600" /></g>
    <Sh d="M116 8L206 2L214 60H112Z" f="#fffdf6" k={K} w={1.300} /><Ln d="M124 16L168 13M124 26q6 -4 12 0t12 0t12 0t12 0t12 0M125 34q6 -4 12 0t12 0t12 0t12 0t12 0M125 42q6 -4 12 0t12 0t12 0" k={SAPHIR} w={1.300} />
    <Sh d="M196 46L262 12L268 15L204 50L193 51Z" f="#23211f" k={K} /><path d="M206 44L258 17" stroke={OR} strokeWidth="1.800" /><path d="M193 51L199 45L203 50Z" fill={OR} stroke={K} strokeWidth=".8" />
    <Sh d="M264 30H292V58H264Z" f={SAPHIR} h={t('n2')} k={K} w={1.300} /><path d="M268 24H288V31H268Z" fill={GREGE} stroke={K} strokeWidth="1.200" /><path d="M268 38H288V50H268Z" fill={PAPIER} stroke={K} strokeWidth=".9" /><Ln d="M271 42H285M271 46H280" k={K} w={1} />
    <g transform="rotate(12 238 48)"><Sh d="M226 40H250V58H226Z" f="#cfe0dc" k={K} w={1} /><path d="M232 55q0 -9 8 -10l4 -3v5q-2 8 -12 8z" fill={VERT} stroke={K} strokeWidth=".8" /></g>
  </g>
);
export const BANDS = { lettre, pancarte, courriel, annonce, presse, page };
