// Chapter 4: two people talk at the launderette. They are seen from inside the machine.
import { limb, n1, smooth, waver } from '../engrave';
import { AZUR, BRUME, GREGE, Ln, LUEUR, NUIT, OR, own, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Drawing, type Tone } from '../kit';
import { HandUp } from '../hands';
import { Arm, Bust, Head } from '../people';

const K = NUIT, CX = 300, CY = 178, R = 158;
const at = (a: number, r: number): [number, number] => [CX + r * Math.cos((a * Math.PI) / 180), CY + r * Math.sin((a * Math.PI) / 180)];
const ring = (r: number) => `M${n1(CX - r)} ${CY}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
/** The holes of the drum: larger and larger towards us. */
const HOLES = [186, 207, 232, 262, 298, 341, 392].flatMap((r, k) => Array.from({ length: 36 }, (_, i) => { const a = i * 10 + (k % 2) * 5, [x, y] = at(a, r), s = r / 62; return x < -8 || x > 608 || y < -8 || y > 428 ? null : { x, y, a, rx: s, ry: s * 1.45 }; })).filter(Boolean) as { x: number; y: number; a: number; rx: number; ry: number }[];
/** The three fins that lift the clothes. */
const Fin = ({ t, a }: { t: Tone; a: number }) => { const p = [at(a - 4, 176), at(a + 4, 176), at(a + 7, 420), at(a - 7, 420)], q = [at(a - 1, 178), at(a + 4, 176), at(a + 7, 420), at(a + 1.500, 420)], d = (v: [number, number][]) => `M${v.map(z => `${n1(z[0])} ${n1(z[1])}`).join('L')}Z`; return <><Sh d={d(p)} f="#4c7599" h={t('n1')} k={K} w={1.200} /><Sh d={d(q)} f="#1b3a66" k={K} w={0.8} /></>; };
/** A ribbon of cloth that goes round with the drum. */
const wrap = (a0: number, a1: number, r: number, w: number, swing: number): [number, number, number][] => Array.from({ length: 9 }, (_, i) => { const u = i / 8, [x, y] = at(a0 + (a1 - a0) * u, r + Math.sin(u * 9) * swing); return [x, y, w * (0.8 + 0.2 * Math.sin(u * 7 + 1))]; });

const Room = ({ t }: { t: Tone }) => (
  <g>
    <path d="M120 0H480V360H120Z" fill="#e6dcc0" /><path d="M120 0H480V360H120Z" fill={t('o1')} />
    <Ln d={`${Array.from({ length: 9 }, (_, i) => `M130 ${16 + i * 17}H470`).join('')}${Array.from({ length: 13 }, (_, i) => `M${132 + i * 28} 16V152`).join('')}`} k="#b8a77c" w={0.7} />
    {/* the window: it is night, and it rains */}
    <Sh d="M250 44H350V128H250Z" f="#20407a" h={t('n3')} k={K} w={1.600} /><g fill={LUEUR}>{[[262, 100, 9, 18], [278, 92, 7, 26], [312, 98, 10, 20], [330, 88, 8, 30]].map(([x, y, w, h]) => <path key={x} d={`M${x} ${y}h${w}v${h}h${-w}z`} opacity=".85" />)}</g><Ln d={Array.from({ length: 16 }, (_, i) => `M${256 + ((i * 37) % 90)} ${50 + ((i * 23) % 60)}l-3 9`).join('')} k={AZUR} w={1} /><Ln d="M300 44V128" k={K} w={3} /><Ln d="M300 44V128" k={PAPIER} w={1.200} />
    <Sh d="M196 26H404V33H196Z" f={PAPIER} k={K} w={1.200} /><path d="M222 26V6M378 26V6" stroke={K} strokeWidth="1.600" />
    {/* the machines on the other side */}
    {[128, 186, 244, 302, 360, 418].map((x, i) => <g key={x}><Sh d={`M${x} 160H${x + 54}V250H${x}Z`} f={BRUME} h={t('n1')} k={K} w={1.200} /><path d={`M${x} 176H${x + 54}`} stroke={K} strokeWidth=".9" /><circle cx={x + 27} cy="212" r="21" fill={GREGE} stroke={K} strokeWidth="1.300" /><circle cx={x + 27} cy="212" r="15.500" fill={i % 2 ? '#33557b' : SAPHIR} stroke={K} strokeWidth="1.200" /><path d={`M${x + 27} 212m-15.500 0a15.500 15.500 0 0 0 31 0z`} fill={t('n3')} /><circle cx={x + 10} cy="168" r="3" fill={i % 3 ? GREGE : ROUGE} stroke={K} strokeWidth=".8" /><path d={`M${x + 22} 165h24v6h-24z`} fill={K} /></g>)}
  </g>
);
/** What they say, from one to the other. */
const TALK = Array.from({ length: 7 }, (_, i) => waver(248, 352, 152 + (i - 3) * 5.6, 6.500, x => (6.600 - Math.abs(i - 3) * 1.300) * (0.35 + 0.65 * Math.abs((x - 300) / 52))));

const Clothes = ({ t }: { t: Tone }) => (
  <g className="eq-tumble">
    <Sh d={limb([[70, 74, 13], [58, 98, 13], [50, 118, 14], [28, 124, 11], [14, 118, 9]])} f={ROUGE} h={t('n1')} k={K} w={1.600} /><Ln d="M58 70L84 80M55 77L81 87" k={PAPIER} w={2.600} />
    <Sh d={smooth([[438, 40], [470, 20], [504, 34], [536, 26], [560, 54], [540, 84], [512, 76], [500, 110], [462, 96], [470, 66]], true)} f="#8db3cd" h={t('n2')} k={K} w={1.600} /><Ln d="M470 66Q486 56 512 76M504 34Q498 50 486 58" w={1.200} />
    <Sh d={limb(wrap(212, 118, 176, 15, 5), false) + 'Z'} f={OR} h={t('k1')} k={K} w={1.700} />
    <Ln d={wrap(212, 118, 176, 15, 5).slice(1, 8).map(([x, y], i) => { const [a, b] = at(212 - 94 * ((i + 1) / 8), 163), [c, e] = at(212 - 94 * ((i + 1) / 8), 189); return `M${n1(a + (x - (a + c) / 2))} ${n1(b + (y - (b + e) / 2))}L${n1(c)} ${n1(e)}`; }).join('')} k="#8a5a14" w={1.100} />
    <Ln d={[-10, -5, 0, 5, 10].map(q => { const [x, y] = at(212.500, 176 + q * 1.300), [u, v] = at(219, 176 + q * 1.600); return `M${n1(x)} ${n1(y)}L${n1(u)} ${n1(v)}`; }).join('')} k={OR} w={2.600} />
    {[[108, 40, 9], [128, 24, 5], [30, 176, 7], [18, 196, 4], [420, 14, 5], [580, 118, 8], [566, 136, 4], [66, 210, 4]].map(([x, y, r]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={r} fill={BRUME} fillOpacity=".55" stroke={PAPIER} strokeWidth="1.100" /><path d={`M${x - r * 0.5} ${y - r * 0.2}a${r * 0.6} ${r * 0.6} 0 0 1 ${r * 0.5} ${-r * 0.45}`} stroke={PAPIER} strokeWidth="1.200" fill="none" /></g>)}
  </g>
);
export const Laverie = (side: 0 | 1): Drawing => t => (
  <g>
    <path d="M0 0H600V420H0Z" fill="#2d5684" /><path d="M0 0H600V420H0Z" fill={t('n2')} />
    {[182, 226, 284, 360].map((r, i) => <path key={r} d={ring(r)} fill="none" stroke={K} strokeWidth={0.8 + i * 0.3} />)}
    {HOLES.map((h, i) => <ellipse key={i} rx={n1(h.rx)} ry={n1(h.ry)} transform={`translate(${n1(h.x)} ${n1(h.y)}) rotate(${h.a + 90})`} fill={K} stroke={AZUR} strokeWidth=".7" />)}
    {[-28, 152, 214].map(a => <Fin key={a} t={t} a={a} />)}
    {/* the door */}
    <path d={ring(R + 19)} fill={K} /><path d={ring(R + 15)} fill={BRUME} stroke={K} strokeWidth="1.400" /><path d={ring(R + 15)} fill={t('n2')} /><path d={ring(R + 5)} fill={GREGE} stroke={K} strokeWidth="1.400" /><path d={ring(R + 2)} fill={K} />
    {Array.from({ length: 12 }, (_, i) => { const [x, y] = at(i * 30 + 15, R + 10); return <circle key={i} cx={n1(x)} cy={n1(y)} r="2.600" fill={PAPIER} stroke={K} strokeWidth="1" />; })}
    <clipPath id={own(t, 'n2')}><path d={ring(R - 2)} /></clipPath>
    <g clipPath={`url(#${own(t, 'n2')})`}>
      <Room t={t} />
      {/* the bench, then the two of them */}
      <Sh d="M120 286H480V300H120Z" f="#8a5a2e" h={t('n2')} k={K} w={1.300} />
      {Bust({ t, x: 212, y: 196, w: 52, h: 150, cloth: OR, ink: K, skin: PEAU[2], tone: 'k1', neck: 14 })}{Head({ t, x: 216, y: 143, s: 1.02, skin: PEAU[2], ink: K, hair: 'short', dye: '#1b1418', beard: 'full', turn: 0.75, mouth: 'talk', shade: 'n2' })}
      <Arm t={t} pts={[[176, 226, 17], [182, 268, 15], [232, 262, 11]]} cloth={OR} ink={K} skin={PEAU[2]} h="k1" fist={0} /><g transform="translate(236 262) rotate(38) scale(.92)">{HandUp({ t, skin: PEAU[2], line: K })}</g>
      {Bust({ t, x: 390, y: 196, w: 50, h: 150, cloth: '#2a6a86', ink: K, skin: PEAU[1], tone: 'n1', neck: 13 })}{Head({ t, x: 385, y: 143, s: 1.02, skin: PEAU[1], ink: K, hair: 'curls', dye: '#241a26', turn: -0.75, mouth: 'smile', ring: OR })}
      <g fill="none" strokeLinecap="round">{TALK.map((d, i) => <path key={i} d={d} stroke={K} strokeWidth="3.400" />)}{TALK.map((d, i) => <path key={i} d={d} stroke={i === 3 ? OR : PAPIER} strokeWidth="1.700" />)}</g>
      {/* the glass */}
      <path d={`M${CX - 128} ${CY - 60}A142 142 0 0 1 ${CX - 60} ${CY - 128}L${CX - 48} ${CY - 116}A128 128 0 0 0 ${CX - 114} ${CY - 52}Z`} fill={PAPIER} opacity=".55" /><path d={`M${CX + 128} ${CY + 60}A142 142 0 0 1 ${CX + 92} ${CY + 108}L${CX + 84} ${CY + 98}A128 128 0 0 0 ${CX + 114} ${CY + 52}Z`} fill={PAPIER} opacity=".4" />
    </g>
    <Clothes t={t} />
    {side ? <>
      {/* the label, sewn in the neck of a jumper */}
      <path d="M304 421C296 340 302 250 330 208C356 170 560 160 602 176V421Z" fill="#1b3a66" stroke={K} strokeWidth="2" /><path d="M304 421C296 340 302 250 330 208C356 170 560 160 602 176V421Z" fill={t('n3v')} />
      <Ln d="M312 421C306 344 312 260 337 218C364 184 556 174 602 189" k={AZUR} w={1.400} />
      <Sh d="M324 196H584V410H324Z" f="#0d2240" o={0.35} /><Sh d="M320 190H580V404H320Z" f="#fbf8ee" k={K} w={1.500} /><path d="M326 196h248" stroke={ROUGE} strokeWidth="1.800" strokeDasharray="7 4" />
      <g transform="translate(486 206)" fill="none" stroke={K} strokeWidth="1.400" strokeLinejoin="round"><path d="M0 4L3 17H19L22 4Q18 8 14.500 4T7.500 4T0 4Z" /><path d="M31 17L40 2L49 17ZM30 2L50 18M50 2L30 18" /><path d="M58 17H80V12Q80 6 72 6H64M58 17Q59 9 69 9" /></g><text x="497" y="219" textAnchor="middle" fontSize="7" fontFamily="Inter, sans-serif" fontWeight="600" fill={K}>30</text>
    </> : <path d="M-2 340C60 328 120 342 180 334S270 326 302 330V421H-2Z" fill={K} />}
  </g>
);
