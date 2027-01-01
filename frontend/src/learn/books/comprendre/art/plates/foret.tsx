// Chapter 11: a wood at night, and the fox that knows it. The eight traps are in the picture.
import { n1 } from '../engrave';
import { AZUR, BRUME, ENCRE, Ln, LUEUR, OR, own, PAPIER, ROUGE, SAPHIR, Sh, type Drawing, type Tone } from '../kit';

const K = ENCRE, FOX = '#c9602b', FIR = '#28493f';
/** A fir: its foot, its height. Snow on the left of each branch. */
const fir = (t: Tone, x: number, y: number, h: number, c = FIR, line = 1.1) => {
  const n = 5, w = h * 0.36, side = [1, 2, 3, 4, 5].map(i => [(w * i) / n / 2, y - h + (h * 0.88 * i) / n]);
  const right = side.map(([a, b]) => `L${n1(x + a)} ${n1(b)}L${n1(x + a * 0.5)} ${n1(b - h * 0.02)}`).join(''), left = [...side].reverse().map(([a, b]) => `L${n1(x - a * 0.5)} ${n1(b - h * 0.02)}L${n1(x - a)} ${n1(b)}`).join('');
  const snow = side.map(([a, b]) => `M${n1(x - a * 0.98)} ${n1(b)}q${n1(a * 0.5)} ${n1(-h * 0.055)} ${n1(a * 0.72)} ${n1(-h * 0.1)}q${n1(a * 0.12)} ${n1(h * 0.05)} ${n1(-a * 0.05)} ${n1(h * 0.09)}z`).join(''), d = `M${n1(x)} ${n1(y - h)}${right}`;
  return <g key={`${x}.${y}`}><path d={`M${n1(x - h * 0.03)} ${n1(y)}v${n1(-h * 0.14)}h${n1(h * 0.06)}v${n1(h * 0.14)}z`} fill="#4a2c1c" stroke={K} strokeWidth={line} /><Sh d={`${d}${left}Z`} f={c} h={h > 60 ? t('e3') : undefined} k={K} w={line} /><path d={snow} fill="#eaf1f2" /></g>;
};
/** Bark: a trunk that goes out at the top. */
const trunk = (t: Tone, x: number, w: number, y: number) => <g><Sh d={`M${x} -10C${x + 5} 90 ${x - 4} 200 ${x - 8} ${y}Q${x + w / 2} ${y + 9} ${x + w + 10} ${y}C${x + w + 2} 200 ${x + w - 5} 90 ${x + w} -10Z`} f="#e9e4d8" h={t('g3')} k={K} w={1.700} /><path d={[18, 62, 97, 141, 188, 226, 262, 300].filter(a => a < y - 20).map((a, i) => `M${x + (i % 2 ? 3 : w * 0.45)} ${a}q${w * 0.24} -4 ${w * 0.48} 0q${-w * 0.24} 5 ${-w * 0.48} 0`).join('')} fill={K} /></g>;
export const renarde = (t: Tone) => (
  <g>
    <Sh d="M36 -28L44 -12L56 -3L64 -1Q65 1 62 1H54L38 -9L28 -22ZM84 -26L80 -12L73 -1Q73 1 76 1H83L90 -11L97 -24Z" f="#5a2a1a" k={K} w={1.300} />
    <Sh d="M32 -38C16 -30 -4 -20 -24 -28C-40 -34 -48 -48 -42 -58C-30 -48 -16 -52 0 -52C14 -52 24 -48 34 -44Z" f={FOX} h={t('k2')} k={K} w={1.500} /><path d="M-42 -58C-48 -48 -40 -34 -24 -28L-20 -33L-24 -37L-20 -41L-25 -45L-22 -50C-30 -50 -37 -54 -42 -58Z" fill="#fff8ec" stroke={K} strokeWidth="1.200" />
    <Sh d="M26 -37C40 -47 66 -44 84 -47C92 -50 96 -56 100 -62L98 -81L109 -70L120 -79L121 -65C127 -62 135 -57 142 -52C139 -47 130 -46 122 -45C114 -43 110 -37 106 -30C100 -23 92 -22 84 -22C70 -20 52 -20 44 -24C34 -20 25 -28 26 -37Z" f={FOX} h={t('k2')} k={K} w={1.600} />
    <path d="M142 -52C139 -47 130 -46 122 -45C114 -43 110 -37 106 -30C103 -26 99 -24 95 -23C96 -34 102 -42 112 -50C122 -55 132 -52 142 -52Z" fill="#fff8ec" stroke={K} strokeWidth="1" /><path d="M101 -76L104 -67L108 -69ZM118 -75L113 -68L119 -67Z" fill={K} /><path d="M137 -55q5 0 5.500 3q-3 3 -6 1.500z" fill={K} /><path d="M118 -60q4 -4 8 -.5q-4 2.500 -8 .5z" fill="#fff3cf" stroke={K} strokeWidth="1" /><circle cx="122.600" cy="-60.500" r="1.700" fill={K} />
    <Sh d="M27 -34C20 -20 32 -15 24 -3L20 -1Q20 1 23 1H31L40 -13L52 -23ZM96 -28L109 -13L117 -3L124 -1Q125 1 122 1H113L99 -10L85 -24Z" f={FOX} h={t('k2')} k={K} w={1.500} /><path d="M27.500 -10L24 -3L20 -1Q20 1 23 1H31L36 -7ZM110 -12L117 -3L124 -1Q125 1 122 1H113L103 -7Z" fill="#3a1d14" stroke={K} strokeWidth="1" />
    <g className="eq-hang" style={{ transformOrigin: '92px -54px' }}><Sh d="M93 -61C80 -70 66 -61 48 -72L43 -60C60 -50 76 -56 90 -50Z" f={OR} h={t('k1')} k={K} w={1.400} /><path d="M46.500 -70l-7 -4M45.500 -67l-8 -2.500M44.500 -64l-8 -.5M43.500 -61l-7 1.500M58 -68l-4 13M66 -66l-2 12" stroke="#8a5a1c" strokeWidth="1.700" strokeLinecap="round" /></g>
    <Sh d="M88 -58Q86 -66 95 -67Q106 -56 113 -43Q110 -35 102 -37Q94 -44 88 -58Z" f={OR} h={t('k1')} k={K} w={1.500} /><path d="M93 -66Q92 -58 89 -56M101 -59Q99 -51 95 -48M108 -51Q106 -43 102 -39" stroke="#8a5a1c" strokeWidth="1.700" fill="none" />
  </g>
);
/** 600 × 420. `side` 2: the whole wood, without the board of the walkers. */
export const Foret = (side: 0 | 1 | 2): Drawing => t => {
  const id = own(t, 'e2') + 'l', lune = own(t, 'e2') + 'm';
  return (
    <g>
      <path d="M-10 -10H610V430H-10Z" fill="#1b3a63" /><path d="M-10 -10H610V200H-10Z" fill={t('n2')} /><path d="M-10 96H610V240H-10Z" fill="#3c6186" opacity=".55" />
      <g fill="#fff6dc">{Array.from({ length: 46 }, (_, i) => <circle key={i} cx={(i * 137) % 600} cy={(i * 53) % 118} r={n1(0.7 + (i % 4) * 0.35)} />)}</g>
      {/* the half-moon */}
      <defs><clipPath id={lune}><path d="M452 6V104H420V6Z" /></clipPath></defs><circle cx="452" cy="54" r="44" fill="#fff3cf" opacity=".1" /><circle cx="452" cy="54" r="31" fill="#2c4a74" stroke={AZUR} strokeWidth="1.200" /><circle cx="452" cy="54" r="31" fill="#fff0c2" clipPath={`url(#${lune})`} /><g fill={OR} opacity=".55"><circle cx="438" cy="44" r="5" /><circle cx="443" cy="66" r="7" /><circle cx="429" cy="60" r="3" /></g><path d="M452 23V85" stroke={K} strokeWidth="1.300" />
      {/* two cliffs, and a call between them */}
      <Sh d="M-10 210V92L8 60L30 50L52 66L60 96L74 118L82 210Z" f="#7e9ab0" h={t('n3u')} k={K} w={1.400} /><Sh d="M128 210L138 128L150 108L158 78L180 60L206 76L222 110L246 150L262 210Z" f="#7e9ab0" h={t('n2u')} k={K} w={1.400} /><path d="M8 60L30 50L52 66L46 72L38 64L30 74L20 64L12 72ZM158 78L180 60L206 76L200 86L190 78L180 88L170 78L162 90Z" fill="#fffef8" stroke={K} strokeWidth=".9" />
      <Ln d="M70 74Q82 88 72 106M80 66Q95 88 83 114M90 58Q108 88 94 122" k="#fff3cf" w={2.200} /><Ln d="M132 90Q124 98 130 108M124 84Q113 98 121 114" k={ROUGE} w={2.200} />
      {/* far firs, a hill, two houses that look alike */}
      <Sh d="M-10 186Q60 158 150 178T330 168T480 178T610 160V260H-10Z" f="#c9d9e2" h={t('a1')} k={K} w={1.200} />{[4, 26, 46, 98, 118, 212, 232, 396, 414, 436, 458, 492, 512, 588].map((x, i) => fir(t, x, 186 - ((i * 5) % 11), 34 + ((i * 7) % 16), '#33584f', 0.8))}
      {[258, 316].map((x, i) => <g key={x} transform={`translate(${x} 190)`}><Sh d="M0 0V-26H44V0Z" f="#7d4a2a" h={t('k2')} k={K} w={1.200} /><Sh d="M-6 -24L22 -46L50 -24L46 -20L22 -38L-2 -20Z" f="#fffef8" k={K} w={1.200} /><path d="M32 -38v-10h6v15z" fill="#7d4a2a" stroke={K} strokeWidth="1" /><path d="M5 -19h11v10h-11z" fill={LUEUR} stroke={K} strokeWidth="1" /><path d="M10.500 -19v10M5 -14h11" stroke={K} strokeWidth=".8" /><path d="M25 0V-13Q25 -18 31 -18T37 -13V0Z" fill={i ? ROUGE : SAPHIR} stroke={K} strokeWidth="1.200" /><circle cx="34" cy="-8" r="1.200" fill={LUEUR} /><path d={`M35 -49q-4 -6 1 -11t-1 -12`} fill="none" stroke="#d3e0e8" strokeWidth="2.200" strokeLinecap="round" /></g>)}
      {/* the snow, near us */}
      <Sh d="M-10 232Q90 204 210 218T420 208T610 226V430H-10Z" f="#e6eef1" k={K} w={1.300} /><path d="M-10 232Q90 204 210 218T420 208T610 226V430H-10Z" fill={t('a1')} />
      {fir(t, 420, 240, 92)}{fir(t, 520, 236, 84)}{fir(t, 586, 262, 138)}
      {/* the pond: in it, everything goes the other way */}
      <defs><clipPath id={id}><path d="M392 300C392 276 440 264 496 264S596 274 596 298S550 334 490 334S392 326 392 300Z" /></clipPath></defs>
      <path d="M392 300C392 276 440 264 496 264S596 274 596 298S550 334 490 334S392 326 392 300Z" fill="#9dbdd3" stroke={K} strokeWidth="1.600" /><g clipPath={`url(#${id})`}><path d="M390 260H600V340H390Z" fill={t('n1')} /><g transform="translate(540 276) scale(-.62 -.62)" opacity=".8">{renarde(t)}</g><Ln d="M404 296H430M560 286H588M548 318H574M410 314H424" k="#fffef8" w={1.600} /></g><path d="M388 300Q388 340 490 342T600 300" fill="none" stroke="#fffef8" strokeWidth="4" />
      {/* crumbs, a loaf, a box */}
      <Ln d="M318 362h.1M334 372h.1M352 366h.1M371 377h.1M390 370h.1M408 381h.1M425 374h.1" k="#8a5a1c" w={6} /><Ln d="M318 361h.1M334 371h.1M352 365h.1M371 376h.1M390 369h.1M408 380h.1M425 373h.1" k={OR} w={3.600} />
      <ellipse cx="482" cy="398" rx="62" ry="8" fill={SAPHIR} opacity=".3" /><Sh d="M452 392C450 376 460 370 474 370S500 377 498 392Z" f={OR} h={t('k2')} k={K} w={1.400} /><Ln d="M462 377q4 6 2 12M473 374q4 7 2 15M485 376q3 6 2 13" k={LUEUR} w={2.200} /><Sh d="M446 344L528 352L540 398L520 404L508 360L440 354Z" f="#8a5a2e" h={t('k3')} k={K} w={1.500} /><path d="M448 354V396" stroke={K} strokeWidth="4.600" /><path d="M448 354V396" stroke="#c98d52" strokeWidth="2.600" />
      {/* a net between two trees */}
      <Sh d="M213 262L224 92L228 92L238 262Z" f="#6b4a2a" h={t('e3')} k={K} w={1.300} /><Sh d="M364 270L374 84L378 84L392 270Z" f="#6b4a2a" h={t('e3')} k={K} w={1.300} /><path d="M219 200q-16 -18 -22 -34M232 172q18 -16 24 -32M226 130q-8 -10 -10 -20M368 176q-14 -20 -24 -26M384 152q16 -16 22 -36M375 124q-9 -9 -12 -20" stroke="#6b4a2a" strokeWidth="3.600" fill="none" strokeLinecap="round" />
      {(() => { const X = (x: number) => n1(232 + (x - 232) * 1.3); return <><path d={`M232 196Q${X(284)} 214 ${X(338)} 190L${X(344)} 250Q${X(284)} 282 228 254Z`} fill="#fff" opacity=".16" /><Ln d={`${[[196, 214, 190], [208, 228, 202], [220, 243, 214], [232, 258, 227], [244, 271, 239], [254, 282, 250]].map(([a, m, z], i) => `M${X(232 - i * 0.8)} ${a}Q${X(284)} ${m} ${X(338 + i * 1.2)} ${z}`).join('')}${[0.08, 0.17, 0.26, 0.35, 0.44, 0.53, 0.62, 0.71, 0.8, 0.9].map(k => `M${X(232 + 106 * k)} ${n1(196 + 36 * k * (1 - k) - 6 * k)}Q${X(231 + 110 * k)} ${n1(226 + 40 * k * (1 - k) - 6 * k)} ${X(228 + 116 * k)} ${n1(254 + 56 * k * (1 - k) - 4 * k)}`).join('')}`} k={K} w={1.300} /><Ln d={`M232 196Q${X(284)} 214 ${X(338)} 190`} k={OR} w={3.200} /></>; })()}
      {/* a birch, a nest, a page of the calendar */}
      {trunk(t, 18, 30, 330)}<path d="M44 176Q70 158 104 162T146 140M92 162Q104 150 108 136" stroke={K} strokeWidth="9" fill="none" strokeLinecap="round" /><path d="M44 176Q70 158 104 162T146 140M92 162Q104 150 108 136" stroke="#e9e4d8" strokeWidth="6" fill="none" strokeLinecap="round" />
      <g transform="translate(84 158)"><Sh d="M-14 -2C-14 -13 -8 -18 -4 -14S0 -4 -2 0Z" f={PAPIER} k={K} w={1.200} /><Sh d="M15 -2C15 -13 9 -18 5 -14S1 -4 3 0Z" f={PAPIER} k={K} w={1.200} /><Sh d="M-8 0C-8 -13 -3 -20 .5 -20S9 -13 9 0Z" f={ROUGE} k={K} w={1.300} /><path d="M-6 -9l3 -3l3.500 3l3.500 -3l3.500 3" fill="none" stroke={PAPIER} strokeWidth="1.800" /><Sh d="M-23 -4Q0 6 23 -4Q22 12 0 13T-23 -4Z" f={OR} h={t('k3z')} k={K} w={1.400} /><Ln d="M-22 -1Q-4 9 16 7M-18 6Q0 11 21 0M-26 -6L-14 2M26 -7L15 2" k={K} w={1} /></g>
      <g transform="translate(20 214) rotate(-4)"><Sh d="M0 0H30V36H0Z" f="#fffdf6" k={K} w={1.300} /><path d="M0 0H30V9H0Z" fill={ROUGE} stroke={K} strokeWidth="1.200" /><path d="M8 17L12 14V29M17 14H25L20 29" fill="none" stroke={K} strokeWidth="2.400" /><path d="M30 24V36H16Q26 34 30 24Z" fill={BRUME} stroke={K} strokeWidth="1" /><circle cx="15" cy="-2" r="2" fill={K} /></g>
      {/* the fox goes through */}
      <Ln d="M4 356l7 -2M30 350l7 -2M56 346l7 -2M264 332l7 1M290 338l7 2M300 352l7 2" k={SAPHIR} w={3.600} /><ellipse cx="172" cy="327" rx="86" ry="7" fill={SAPHIR} opacity=".32" /><g transform="translate(120 326) scale(1.12)">{renarde(t)}</g>
      {side === 1 && <>
        <path d="M344 150H588V410H344Z" fill={K} opacity=".35" transform="translate(7 8)" /><Sh d="M352 130H366V430H352ZM566 130H580V430H566Z" f="#6b4a2a" h={t('e3')} k={K} w={1.500} />
        <Sh d="M334 146H598V396H334Z" f="#8a5a2e" h={t('k2')} k={K} w={1.700} /><path d="M344 156H588V386H344Z" fill="#fbf6e6" stroke={K} strokeWidth="1.400" /><Sh d="M322 148L338 124H594L610 148Z" f="#5c3420" k={K} w={1.500} /><path d="M320 140Q330 112 360 118T430 112T510 117T580 111T612 140Q590 134 570 142T520 138T462 143T410 137T366 143T320 140Z" fill="#fffef8" stroke={K} strokeWidth="1.500" /><circle cx="350" cy="162" r="2.200" fill={K} /><circle cx="582" cy="162" r="2.200" fill={K} /><circle cx="350" cy="380" r="2.200" fill={K} /><circle cx="582" cy="380" r="2.200" fill={K} />
      </>}
      {side === 0 && <path d="M-10 340H302V430H-10Z" fill={K} />}
    </g>
  );
};
