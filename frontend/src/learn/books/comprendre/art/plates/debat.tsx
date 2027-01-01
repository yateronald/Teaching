// Chapter 6: they are very polite. Their shadows are not.
import { limb, n1, waver } from '../engrave';
import { AZUR, BRUME, GREGE, Ln, LUEUR, NUIT, OR, own, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Drawing, type Tone } from '../kit';
import { Bust, Head } from '../people';

const K = NUIT;
/** Somebody who shouts, from the side, looking to the right: the neck is at 0 80. */
const SHOUT = 'M-46 96C-34 78 -28 66 -30 46C-46 34 -54 10 -48 -16C-42 -46 -14 -60 12 -54C30 -50 38 -38 38 -26C38 -20 36 -16 38 -12L56 4C58 8 54 10 46 10L48 18C42 20 34 20 22 22C18 26 20 30 26 34C34 38 42 42 42 50C40 60 30 66 16 62C12 70 14 80 26 92C60 100 84 118 90 150V210H-96V140C-90 116 -70 102 -46 96Z';
const Shadow = ({ t, to, extra }: { t: Tone; to: 1 | -1; extra: string }) => { const d = `${extra}${SHOUT}`; return <g transform={`translate(${to > 0 ? 116 : 484} 116) scale(${to * 1.24} 1.24)`}><path d={d} fill="#1d3f70" /><path d={d} fill={t('n4')} /></g>; };
/** An arm that accuses. */
const point = (to: 1 | -1) => { const x = (v: number) => (to > 0 ? v : 600 - v); return `${limb([[x(158), 292, 26], [x(196), 244, 19], [x(232), 206, 13], [x(246), 194, 12]])}Z${limb([[x(240), 200, 5.500], [x(262), 182, 5], [x(278), 170, 4]])}Z`; };
const QUARREL = Array.from({ length: 9 }, (_, r) => { let d = 'M212 0'; for (let i = 1; i <= 22; i++) d += `L${212 + i * 8} ${n1((i % 2 ? -1 : 1) * (3 + ((i * 7 + r * 5) % 9)) * (1 - Math.abs(i - 11) / 30))}`; return <path key={r} transform={`translate(0 ${84 + r * 9})`} d={d} />; });
const CALM = Array.from({ length: 5 }, (_, i) => waver(146, 410, 190 + (i - 2) * 4.4, 10, () => 1.9 - Math.abs(i - 2) * 0.4));
/** The people in the room: heads in the dark. `up`: a hand. */
const CROWD: [x: number, y: number, s: number, up?: 1][] = [[12, 352, 1], [58, 344, 1.050], [106, 353, 0.95, 1], [152, 346, 1.040], [198, 352, 1]];
export const Seat = ({ t }: { t: Tone }) => (
  <g>
    <Sh d="M224 424V352C224 330 236 322 258 322C280 322 292 330 292 352V424Z" f="#8c2f24" h={t('n2')} k={K} w={1.700} /><path d="M232 420V354C232 338 242 331 258 331C274 331 284 338 284 354V420" fill="none" stroke={LUEUR} strokeWidth="1" strokeDasharray="3 3" />
    <Sh d="M238 320C246 314 262 314 270 320L268 336C260 332 248 332 240 336Z" f={OR} h={t('k1')} k={K} w={1.300} /><Sh d="M240 332L252 331L250 392L234 388Z" f={OR} h={t('k1')} k={K} w={1.300} /><Sh d="M255 331L268 333L276 374L262 379Z" f={OR} h={t('k1')} k={K} w={1.300} /><Ln d="M239 344l12 1M238 356l13 1M237 368l13 1M257 343l13 -2M259 355l13 -2M261 367l13 -3M244 324q10 -3 20 0" k="#8a5a14" w={1.100} /><Ln d="M236 389l-1 8M240 390l-1 8M245 391l-1 8M249 392l-1 8M264 379l2 7M268 378l2 7M273 376l2 7" k={OR} w={2} />
  </g>
);
const Desk = ({ t, x, w }: { t: Tone; x: number; w: number }) => <g><Sh d={`M${x - w} 262H${x + w}L${x + w - 7} 424H${x - w + 7}Z`} f="#8a5a2e" h={t('n2')} k={K} w={1.500} /><Sh d={`M${x - w - 6} 252H${x + w + 6}V264H${x - w - 6}Z`} f="#a87038" h={t('k1')} k={K} w={1.500} /><Ln d={`M${x + w - 18} 252Q${x + w - 16} 226 ${x + w - 32} 220`} k={K} w={2.600} /><ellipse cx={x + w - 34} cy="218" rx="6.500" ry="4.500" transform={`rotate(20 ${x + w - 34} 218)`} fill={GREGE} stroke={K} strokeWidth="1.300" /></g>;
export const Debat = (side: 0 | 1): Drawing => t => (
  <g>
    <path d="M0 0H600V420H0Z" fill="#122a50" /><path d="M0 0H600V420H0Z" fill={t('n4')} />
    {/* the light, and what it throws on the wall */}
    <clipPath id={own(t, 'n4')}><path d="M300 -96C500 -96 592 0 592 128C592 262 470 330 300 330C130 330 8 262 8 128C8 0 100 -96 300 -96Z" /></clipPath>
    <g clipPath={`url(#${own(t, 'n4')})`}>
      <path d="M0 0H600V420H0Z" fill="#f0dfae" /><path d="M0 0H600V420H0Z" fill={t('o1')} />
      <g className="eq-shade is-a" ><g transform="translate(0 -20)"><path d={point(1)} fill="#1d3f70" /><path d={point(1)} fill={t('n4')} /><Shadow t={t} to={1} extra="M-44 -30C-66 -36 -72 -62 -50 -68C-34 -72 -20 -58 -26 -44Z" /></g></g>
      <g className="eq-shade is-b"><g transform="translate(0 -20)"><path d={point(-1)} fill="#1d3f70" /><path d={point(-1)} fill={t('n4')} /><Shadow t={t} to={-1} extra="M-30 -44C-24 -74 12 -80 44 -62C40 -50 30 -44 20 -42Z" /></g></g>
      <g fill="none" strokeLinejoin="round" transform="translate(0 -34)"><g stroke={K} strokeWidth="1.500">{QUARREL}</g><path transform="translate(0 120)" d={(QUARREL[4].props as { d: string }).d} stroke={ROUGE} strokeWidth="2.600" /></g>
    </g>
    <path d="M300 330C130 330 8 262 8 128C8 0 100 -96 300 -96C500 -96 592 0 592 128C592 262 470 330 300 330Z" fill="none" stroke={LUEUR} strokeWidth="1.400" opacity=".7" />
    {/* the curtains */}
    {[1, -1].map(k => <g key={k} transform={k < 0 ? 'translate(600 0) scale(-1 1)' : undefined}><Sh d="M-4 -4H40C46 80 20 160 34 270C38 310 30 340 32 424H-4Z" f="#8c2f24" h={t('n2v')} k={K} w={1.600} /><Ln d="M10 0C14 120 4 220 12 420M24 0C32 110 12 200 24 420" k={K} w={1.300} /></g>)}
    {/* the two of them, and a very quiet conversation */}
    <g fill="none" strokeLinecap="round">{CALM.map((d, i) => <path key={i} d={d} stroke={K} strokeWidth="4" />)}{CALM.map((d, i) => <path key={i} d={d} stroke={i === 2 ? OR : PAPIER} strokeWidth="2" />)}</g>
    {Bust({ t, x: 108, y: 226, w: 40, h: 90, cloth: ROUGE, ink: K, skin: PEAU[2], tone: 'n1', neck: 11, collar: <path d="M-14 0L0 26L14 0" fill={PAPIER} stroke={K} strokeWidth="1.200" /> })}
    {Head({ t, x: 110, y: 184, s: 0.84, skin: PEAU[2], ink: K, hair: 'bun', dye: '#1b1418', turn: 0.75, mouth: 'smile', ring: LUEUR })}
    <Desk t={t} x={108} w={50} />
    {Bust({ t, x: 448, y: 208, w: 42, h: 90, cloth: SAPHIR, ink: K, skin: PEAU[0], tone: 'n2', neck: 11, collar: <><path d="M-14 0L0 26L14 0" fill={PAPIER} stroke={K} strokeWidth="1.200" /><path d="M-4 12H4L6 44L0 50L-6 44Z" fill={OR} stroke={K} strokeWidth="1.100" /></> })}
    {Head({ t, x: 446, y: 166, s: 0.84, skin: PEAU[0], ink: K, hair: 'quiff', dye: '#5b3a22', turn: -0.75, mouth: 'smile', glasses: true })}
    {side ? <>
      <Sh d="M314 240H590V424H314Z" f="#8a5a2e" h={t('n2')} k={K} w={1.700} /><Sh d="M306 226H598V242H306Z" f="#a87038" h={t('k1')} k={K} w={1.700} /><Sh d="M326 252H578V408H326Z" f="#fbf8ee" k={K} w={1.400} />
      <Ln d="M556 226Q560 200 536 196" k={K} w={2.800} /><ellipse cx="533" cy="195" rx="7" ry="5" transform="rotate(16 533 195)" fill={GREGE} stroke={K} strokeWidth="1.400" /><Sh d="M338 204H354L352 226H340Z" f={BRUME} k={K} w={1.200} /><path d="M339.500 212H352.500L351.500 225H340.500Z" fill={AZUR} />
    </> : <>
      <g transform="translate(0 -30)">
      <path d="M-2 372C80 362 220 362 302 372V460H-2Z" fill={K} />
      {CROWD.map(([x, y, s, up], i) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>{up && <path d={`${limb([[20, 22, 7], [25, -4, 5.500], [24, -22, 5]])}ZM19 -24C18 -34 20 -42 22 -42C24 -42 24 -34 24 -32C24 -44 26 -46 27 -45C29 -44 28 -34 28 -32C30 -40 32 -41 33 -39C34 -36 31 -28 29 -22Z`} fill={K} stroke={AZUR} strokeWidth="1.100" />}{i === 1 && <circle cy="-20" r="8" fill={K} stroke={AZUR} strokeWidth="1.100" />}{i === 4 && <path d="M-17 22C-26 0 -22 -20 0 -21C22 -20 26 0 17 22Z" fill={K} stroke={AZUR} strokeWidth="1.100" />}<path d="M-15 0C-20 -3 -21 9 -14 10ZM15 0C20 -3 21 9 14 10Z" fill={K} stroke={AZUR} strokeWidth="1.100" /><path d="M-34 62C-34 36 -14 32 -8 26C-16 18 -18 2 -15 -8C-12 -18 12 -18 15 -8C18 2 16 18 8 26C14 32 34 36 34 62Z" fill={K} stroke={AZUR} strokeWidth="1.100" />{i === 3 && <path d="M-15.500 -4C-14 -10 14 -10 15.500 -4M-15 -8C-17 -26 17 -26 15 -8" fill={K} stroke={AZUR} strokeWidth="1.100" />}</g>)}
      <Seat t={t} />
      </g>
      <path d="M-2 345C80 340 200 340 222 343V421H-2ZM222 362H302V421H222Z" fill={K} />
    </>}
  </g>
);
