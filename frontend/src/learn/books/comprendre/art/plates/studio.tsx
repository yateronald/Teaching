// Chapter 5: the radio, at night. The voice goes into the microphone, and out over the roofs.
import { n1, smooth, waver } from '../engrave';
import { AZUR, BRUME, GREGE, Ln, LUEUR, NUIT, OR, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Drawing, type Tone } from '../kit';
import { Arm, Bust, Head } from '../people';

const K = NUIT, TX = 452, TY = 50;
/** A ring of sound around the top of the tower. */
const ring = (r: number) => { const n = 2 * Math.round(3 + r / 5.5), q = Math.min(2.4, 0.6 + r / 60); return smooth(Array.from({ length: n }, (_, i) => { const u = (i * 2 * Math.PI) / n, d = r + (i % 2 ? q : -q); return [TX + d * Math.cos(u), TY + d * Math.sin(u)]; }), true); };
const RINGS = Array.from({ length: 17 }, (_, i) => 13 + i * 15);
const HOUSES: [x: number, w: number, y: number, roof: number][] = [[196, 46, 168, 24], [236, 40, 156, 30], [270, 50, 172, 20], [314, 44, 160, 28], [352, 56, 174, 22], [474, 50, 166, 26], [518, 42, 154, 32], [554, 56, 170, 24]];
export const Tower = ({ t }: { t: Tone }) => (
  <g>
    <Sh d={`M${TX - 24} 200L${TX - 3} 62H${TX + 3}L${TX + 24} 200H${TX + 15}L${TX + 1.5} 92H${TX - 1.5}L${TX - 15} 200Z`} f="#16294a" k={K} w={0.8} />
    <Ln d={[[196, 23.4], [176, 20.4], [156, 17.4], [136, 14.3], [116, 11.3], [98, 8.5], [82, 6]].map(([y, w], i, a) => { const [z, v] = a[i + 1] ?? [66, 3.6]; return `M${TX - w} ${y}H${TX + w}M${TX - w} ${y}L${TX + v} ${z}M${TX + w} ${y}L${TX - v} ${z}`; }).join('')} k={BRUME} w={1.200} />
    <path d={`M${TX - 24} 200L${TX - 3} 62M${TX + 24} 200L${TX + 3} 62`} stroke={BRUME} strokeWidth="2" /><Sh d={`M${TX - 11} 104H${TX + 11}L${TX + 8} 114H${TX - 8}Z`} f={PAPIER} h={t('n2')} k={K} w={1} />
    <path d={`M${TX} 64V${TY - 22}`} stroke={PAPIER} strokeWidth="2.600" /><circle cx={TX} cy={TY - 22} r="4.400" fill={ROUGE} stroke={PAPIER} strokeWidth="1.300" />
  </g>
);
const City = ({ t }: { t: Tone }) => (
  <g>
    <path d="M190 10H604V210H190Z" fill="#17325f" /><path d="M190 10H604V210H190Z" fill={t('n4')} />
    <g fill={PAPIER}>{[[212, 32, 1.4], [246, 62, 1], [288, 26, 1.6], [330, 58, 1], [366, 24, 1.3], [398, 66, 1], [508, 26, 1.4], [540, 60, 1], [580, 34, 1.7], [566, 88, 1], [226, 98, 1.1], [306, 104, 1.3]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}</g>
    <g className="eq-rings" fill="none">{RINGS.map((r, i) => <path key={r} d={ring(r)} stroke={i % 4 === 2 ? OR : AZUR} strokeWidth={n1(Math.max(0.7, 2 - i * 0.07))} opacity={n1(Math.max(0.35, 1 - i * 0.045))} />)}</g>
    <Tower t={t} />
    {HOUSES.map(([x, w, y, r], i) => <g key={x}><Sh d={`M${x} ${y}H${x + w}V214H${x}Z`} f={['#274a7c', '#1c3a68', '#33557b'][i % 3]} h={t('n3')} k={K} w={1} /><Sh d={`M${x - 4} ${y + 1}L${x + w / 2} ${y - r}L${x + w + 4} ${y + 1}Z`} f={PAPIER} h={t('a1')} k={K} w={1} />{i % 3 !== 1 && <Sh d={`M${x + w * 0.7} ${y - r * 0.5 - 12}h7v14h-7z`} f="#7d3b30" k={K} w={0.9} />}{[0, 1].map(c => <path key={c} d={`M${n1(x + w * (0.2 + c * 0.36))} ${y + 9}h9v12h-9z`} fill={(i + c) % 3 ? LUEUR : '#0d2240'} stroke={K} strokeWidth=".8" />)}{i % 2 === 0 && <Ln d={`M${x + 9} ${n1(y - r * 0.2)}v-17m-6 3h12m-9 4h6`} k={BRUME} w={1.100} />}</g>)}
    <path d="M190 206C300 196 480 200 604 206V230H190Z" fill={PAPIER} /><path d="M190 206C300 196 480 200 604 206V230H190Z" fill={t('a1')} />
  </g>
);
const VOICE = Array.from({ length: 7 }, (_, i) => waver(146, 184, 183 + (i - 3) * 4.2, 4.6, x => (5 - Math.abs(i - 3) * 0.9) * (0.4 + (x - 146) / 50)));
/** The microphone, on its arm, and the scarf that keeps it warm. */
export const Mike = ({ t }: { t: Tone }) => (
  <g>
    <path d="M286 322L268 96L214 128" fill="none" stroke={K} strokeWidth="11" strokeLinejoin="round" /><path d="M286 322L268 96L214 128" fill="none" stroke="#6d8296" strokeWidth="7.500" strokeLinejoin="round" /><path d="M283 318L265.500 99L216 125" fill="none" stroke={BRUME} strokeWidth="1.800" /><circle cx="268" cy="96" r="8.500" fill={GREGE} stroke={K} strokeWidth="1.600" /><circle cx="268" cy="96" r="3" fill={K} />
    <g transform="rotate(-6 210 178)">
      <path d="M186 150H234V204H186Z" fill="none" stroke={K} strokeWidth="5" /><path d="M186 150H234V204H186Z" fill="none" stroke={OR} strokeWidth="2.200" /><Sh d="M202 126H218V152H202Z" f="#6d8296" k={K} w={1.400} />
      <Sh d="M193 160C193 141 227 141 227 160V212C227 222 193 222 193 212Z" f="#2b3c57" h={t('n2')} k={K} w={1.800} /><Sh d="M195 160C195 144 225 144 225 160V184H195Z" f={GREGE} k={K} w={1.200} /><Ln d={`${[150, 156, 162, 168, 174, 180].map(y => `M196 ${y}H224`).join('')}${[201, 206, 211, 216, 221].map(x => `M${x} 147V184`).join('')}`} k={K} w={0.9} />
      <path d="M195 188H225" stroke={OR} strokeWidth="3" /><circle cx="210" cy="201" r="4.500" fill={ROUGE} stroke={K} strokeWidth="1.200" />
    </g>
    {/* the scarf */}
    <Sh d="M256 116C264 108 280 108 288 118C294 128 290 140 282 144L294 196L276 200L270 150L262 188L246 184L256 142C248 136 248 124 256 116Z" f={OR} h={t('k1')} k={K} w={1.500} /><Ln d="M256 124Q272 118 288 126M254 134Q272 128 288 137M264 143Q272 147 281 143M277 158L286 156M279 168L288 166M281 178L290 176M283 188L292 186M251 176L262 178M254 166L265 168M257 156L267 158" k="#8a5a14" w={1.100} /><Ln d="M278 200l1 8M283 199l1 8M288 198l1 8M293 197l1 8M247 185l-2 7M252 186l-2 7M257 187l-2 7M261 188l-2 7" k={OR} w={2.200} />
  </g>
);
export const Studio = (side: 0 | 1): Drawing => t => (
  <g>
    <path d="M0 0H604V420H0Z" fill="#2a4a72" />
    {/* the foam on the wall */}
    {Array.from({ length: 6 }, (_, r) => Array.from({ length: 5 }, (_, c) => { const x = c * 42 - 14, y = r * 42 - 8, up = (r + c) % 2; return <g key={`${r}${c}`}><path d={`M${x} ${y}h42v42h-42z`} fill={up ? '#24436c' : '#2d517f'} stroke={K} strokeWidth="1.300" />{[0, 1, 2].map(i => <path key={i} d={up ? `M${x + i * 14} ${y}h7v42h-7z` : `M${x} ${y + i * 14}h42v7h-42z`} fill={up ? '#17325a' : '#1d3d69'} />)}</g>; }))}
    <path d="M0 0H190V250H0Z" fill={t('n1')} />
    <City t={t} />
    <path d="M190 -4V214H606" fill="none" stroke={K} strokeWidth="9" /><path d="M190 -4V214H606" fill="none" stroke="#6d8296" strokeWidth="5" /><path d="M186 6H606" stroke={K} strokeWidth="9" /><path d="M190 6H606" stroke="#6d8296" strokeWidth="5" />
    {/* on the air */}
    <Sh d="M50 20H156V54H50Z" f={K} k={K} w={2} /><Sh d="M55 25H151V49H55Z" f={ROUGE} h={t('l1')} k={LUEUR} w={1.200} /><text x="103" y="41.500" textAnchor="middle" fontSize="12.500" fontFamily="Inter, sans-serif" fontWeight="700" letterSpacing=".9" fill={PAPIER}>À L’ANTENNE</text>
    <path d="M0 214H604V300H0Z" fill="#1c3a62" /><path d="M0 214H604V300H0Z" fill={t('n3')} />
    {/* Rosalie, and her papers */}
    {Bust({ t, x: 98, y: 214, w: 62, h: 130, cloth: '#2f7a63', ink: K, skin: PEAU[0], tone: 'n2', neck: 16 })}
    {Head({ t, x: 102, y: 150, s: 1.24, skin: PEAU[0], ink: K, hair: 'bob', dye: '#b0482c', turn: 0.8, mouth: 'talk' })}
    <path d="M58 152C52 84 86 74 104 74C126 74 152 90 146 150" fill="none" stroke={K} strokeWidth="9" /><path d="M58 152C52 84 86 74 104 74C126 74 152 90 146 150" fill="none" stroke={GREGE} strokeWidth="5" />
    <Sh d="M50 140C44 146 44 174 51 180C60 184 72 180 73 172V148C72 140 58 136 50 140Z" f={K} k={K} w={1.500} /><Sh d="M56 145C52 150 52 170 57 175C63 178 69 174 69 168V152C69 146 61 142 56 145Z" f={SAPHIR} h={t('n2')} k={AZUR} w={1} />
    <Sh d="M136 236L190 226L202 300L146 308Z" f={PAPIER} k={K} w={1.400} /><Ln d="M145 248L182 241M147 257L184 250M149 266L186 259M150 275L176 270M152 284L188 277" k="#6d8296" w={1.300} />
    <Arm t={t} pts={[[52, 246, 18], [62, 300, 16], [128, 284, 11]]} cloth="#2f7a63" ink={K} skin={PEAU[0]} h="n2" fist={11} />
    <g fill="none" strokeLinecap="round">{VOICE.map((d, i) => <path key={i} d={d} stroke={K} strokeWidth="3.600" />)}{VOICE.map((d, i) => <path key={i} d={d} stroke={i === 3 ? OR : PAPIER} strokeWidth="1.900" />)}</g>
    <Mike t={t} />
    {/* the desk */}
    <Sh d="M-4 304L604 296V424H-4Z" f="#13233f" k={K} w={1.600} /><path d="M-4 304L604 296" stroke={AZUR} strokeWidth="1.200" />
    {Array.from({ length: 17 }, (_, i) => { const x = 10 + i * 17.4, y = 316 + ((i * 7) % 11); return <g key={i}><path d={`M${n1(x)} 311V337`} stroke="#4c6a92" strokeWidth="2" /><path d={`M${n1(x - 5)} ${y - 3}h10v7h-10z`} fill={i % 5 === 2 ? ROUGE : i % 3 ? BRUME : OR} stroke={K} strokeWidth="1" /></g>; })}
    {side ? <>
      <Sh d="M322 186H590V410H322Z" f="#0a1830" o={0.4} /><Sh d="M316 180H584V404H316Z" f="#8a5a2e" h={t('n2')} k={K} w={1.700} /><Sh d="M324 192H576V398H324Z" f="#fbf8ee" k={K} w={1.200} />
      <Sh d="M412 172H488V190Q488 196 482 196H418Q412 196 412 190Z" f="#9fb0bf" h={t('n1')} k={K} w={1.500} /><Sh d="M430 162H470V174H430Z" f="#6d8296" k={K} w={1.400} /><circle cx="450" cy="168" r="3.500" fill={K} />
    </> : <path d="M-2 341C80 337 200 341 302 337V421H-2Z" fill={K} />}
  </g>
);
