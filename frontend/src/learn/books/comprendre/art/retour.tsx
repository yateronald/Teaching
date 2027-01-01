// The last picture of the book: on the ice, the gold scarf finds its neck again. 300 × 150.
import { limb, n1 } from './engrave';
import { GREGE, Ln, LUEUR, NUIT, OR, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Drawing, type Tone } from './kit';
import { Bust, Head } from './people';
import { Walker } from './walkers';

const K = NUIT, GREEN = ['#2f7a63', '#4fa287', '#86c9ab', '#c9e6c8', LUEUR, '#c9e6c8', '#86c9ab', '#4fa287'];
const Light = ({ x, y, s, t }: { x: number; y: number; s: number; t: Tone }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx="0" cy="3" rx="40" ry="8" fill={LUEUR} opacity=".4" /><circle cy="-15" r="26" fill={LUEUR} opacity=".16" /><path d="M-7 -30C-9 -46 9 -46 7 -30" fill="none" stroke={K} strokeWidth="2.600" /><Sh d="M-10 -28L-7 -34H7L10 -28ZM-11 -2H11V2H-11Z" f="#23304a" k={K} w={1.800} /><path d="M-9 -28H9V-2H-9Z" fill="#ffe9a8" stroke={K} strokeWidth="2" /><path d="M0 -28V-2M-9 -15H9" stroke={K} strokeWidth="1.400" /><path className="eq-flame" d="M0 -6C-5 -9 -3 -15 0 -21C3 -15 5 -9 0 -6Z" fill={OR} stroke="#8a5a1c" strokeWidth=".8" /><path d="M-9 -28H9V-2H-9Z" fill={t('c1')} opacity=".4" /></g>
);
const AURORA = <g fill="none" strokeLinecap="round">{Array.from({ length: 15 }, (_, i) => { let d = `M-8 ${n1(4 + i * 4.4)}`; for (let k = 0; k < 22; k++) { const x = -8 + k * 15, y = (v: number) => 6 + i * 4.4 + 9 * Math.sin(v / 60 + 0.6 + i * 0.05), a = (1 - Math.abs(i - 7) / 9) * (1 + 4 * Math.abs(Math.sin(x / 70 + i * 0.06))); d += `Q${n1(x + 7.5)} ${n1((y(x) + y(x + 15)) / 2 + (k % 2 ? 2 : -2) * a)} ${x + 15} ${n1(y(x + 15))}`; } return <path key={i} d={d} stroke={GREEN[(i + 5) % 8]} strokeWidth={n1(2.400 - Math.abs(i - 7) * 0.14)} opacity={n1(0.9 - Math.abs(i - 7) * 0.08)} />; })}</g>;
const FOLDS = 'M84 105l5 9M94 108l4 9M105 109l3 10M116 109l1 10M127 107l0 10M137 103l1 9';
export const retour: Drawing = t => (
  <g>
    <path d="M-4 -4H304V154H-4Z" fill="#0d2240" />
    {AURORA}
    <Sh d="M-4 92L20 80L46 88L80 74L120 86L160 76L206 86L244 74L280 86L304 78V104H-4Z" f="#23406b" h={t('a1')} k={K} w={1.200} />
    <path d="M-4 98H304V154H-4Z" fill="#2c5684" /><path d="M-4 98H304V154H-4Z" fill={t('b1')} /><Ln d="M10 104H52M236 103H290M4 112H30M250 114H300M10 124H40M262 130H300" k="#d3e0e8" w={1.500} o={0.7} />
    {Light({ x: 24, y: 120, s: 0.62, t })}{Light({ x: 54, y: 108, s: 0.36, t })}{Light({ x: 276, y: 122, s: 0.66, t })}{Light({ x: 250, y: 108, s: 0.36, t })}
    {/* Salma */}
    {Bust({ t, x: 110, y: 104, w: 40, h: 60, cloth: ROUGE, ink: K, skin: PEAU[1], tone: 'k2', neck: 10 })}
    {Head({ t, x: 112, y: 62, s: 0.78, skin: PEAU[1], ink: K, hair: 'curls', dye: '#241a26', turn: 0.75, tilt: -4, mouth: 'smile', eyes: 'shut' })}
    <g transform="translate(112 62) rotate(-4) scale(.78)"><Sh d="M-35 -22C-38 -62 -20 -74 2 -74C26 -74 42 -56 37 -22Q0 -32 -35 -22Z" f="#2a6a86" h={t('n1')} k={K} w={1.700} /><Sh d="M-39 -18Q0 -32 40 -18L41 -32Q0 -46 -40 -32Z" f="#347b98" h={t('n2v')} k={K} w={1.700} /><circle cx="2" cy="-79" r="9" fill={PAPIER} stroke={K} strokeWidth="1.700" /></g>
    {/* Gaspard */}
    {Bust({ t, x: 206, y: 102, w: 41, h: 60, cloth: SAPHIR, ink: K, skin: PEAU[0], tone: 'n2', neck: 10 })}<Ln d="M206 112V154M192 106L206 122L220 106" k={K} w={1.200} /><g fill={OR} stroke={K} strokeWidth=".9"><circle cx="211" cy="128" r="2.600" /><circle cx="211" cy="143" r="2.600" /></g>
    {Head({ t, x: 204, y: 58, s: 0.78, skin: PEAU[0], ink: K, hair: 'cap', dye: GREGE, hat: '#40506e', turn: -0.75, tilt: 3, mouth: 'smile', glasses: true, beard: 'moustache' })}
    {/* the scarf: twice round her neck, and the end that he still holds */}
    <Sh d="M92 108C88 124 90 138 86 156H106C108 140 108 126 110 112Z" f={OR} h={t('c1')} k={K} w={1.400} /><Ln d="M90 118L108 120M89 127L108 129M88 136L107 138M87 145L106 147" k="#8a5a17" w={1} />
    <Sh d="M76 98C78 90 90 94 110 95C128 94 140 88 144 97C147 111 130 121 110 121C90 121 72 112 76 98Z" f={OR} h={t('c1')} k={K} w={1.500} /><Sh d="M78 101C88 110 130 110 143 98C144 92 140 91 134 92C126 99 96 99 84 94C79 95 77 98 78 101Z" f="#dcae56" k={K} w={1.100} /><Ln d={FOLDS} k="#8a5a17" w={1.100} />
    {/* the end that he still holds, and his arm in a warm glove */}
    <Sh d="M134 99C144 92 156 90 165 95C172 99 173 106 173 114L176 138L160 141L157 117C156 111 148 110 138 114Z" f={OR} h={t('c1')} k={K} w={1.400} /><Ln d="M143 96l2 13M152 94l1 15M158 119l16 -2M159 126l16 -2M160 133l16 -2" k="#8a5a17" w={1.100} /><Ln d="M161 141l0 7M165 141l0 7M169 140l1 7M173 139l1 7" k={OR} w={2} />
    <Sh d={`${limb([[176, 118, 9], [188, 148, 10.5], [176, 160, 9]], false)}Z`} f={SAPHIR} h={t('n1')} k={K} w={1.300} />
    <Sh d={`${limb([[192, 150, 10], [184, 128, 8.500]], false)}Z`} f={SAPHIR} h={t('n1')} k={K} w={1.300} /><Sh d="M174 130L193 122L190 114L171 121Z" f={PAPIER} h={t('g2v')} k={K} w={1.100} />
    <Sh d="M172 121L189 114C189 103 184 95 175 93C166 91 158 95 156 101C155 105 158 107 162 106C159 109 160 113 164 113C163 117 167 121 172 121Z" f="#8c2f24" h={t('k2')} k={K} w={1.400} /><Ln d="M162 106L172 103M164 113L173 110" k={K} w={1.100} /><Ln d="M176 97q6 2 8 9" k="#c9705f" w={1.300} />
    <g fill={PAPIER}>{[[14, 20, 1.5], [44, 46, 1.8], [70, 16, 1.3], [158, 30, 1.7], [150, 64, 1.3], [248, 24, 1.6], [272, 60, 1.9], [290, 14, 1.2], [58, 78, 1.4], [240, 88, 1.3], [164, 90, 1.5], [22, 66, 1.2], [160, 8, 1.2]].map(([x, y, r]) => <circle key={`${x}.${y}`} cx={x} cy={y} r={r} />)}</g>
  </g>
);
/** After the last page: they have gone home, and one lantern is still lit. 300 × 200. */
export const lueur: Drawing = t => (
  <g>
    <path d="M-4 -4H304V204H-4Z" fill="#0d2240" />{AURORA}
    {[[20, 90, 1], [66, 84, 1.3], [128, 92, 1], [188, 88, 1.3], [232, 84, 1], [284, 92, 1.2], [156, 14, 1.2], [40, 6, 1], [262, 10, 1.1]].map(([x, y, r]) => <circle key={`${x}`} cx={x} cy={y} r={r} fill={PAPIER} />)}
    <Sh d="M-4 118L30 102L74 112L120 96L176 110L230 98L304 114V134H-4Z" f="#23406b" h={t('a1')} k={K} w={1.200} />
    <g transform="translate(206 128)"><Sh d="M-44 0V-15L-35 -24L-26 -15V0ZM-22 0V-22L-12 -32L-2 -22V0ZM2 0V-16L11 -25L20 -16V0ZM24 0V-36H36V0ZM40 0V-18L50 -28L60 -18V0Z" f="#3a4f78" k={K} w={1.100} /><path d="M22 -36L30 -50L38 -36Z" fill="#23304a" stroke={K} strokeWidth="1" /><g fill={LUEUR}>{[[-38, -12], [-17, -17], [-9, -17], [-13, -8], [8, -12], [28, -30], [28, -20], [46, -14], [52, -14]].map(([x, y]) => <path key={`${x}.${y}`} d={`M${x} ${y}h4v5h-4z`} />)}</g><path d="M-46 -14L-35 -25L-24 -14M-24 -21L-12 -33L0 -21M0 -15L11 -26L22 -15M38 -17L50 -29L62 -17" fill="none" stroke={PAPIER} strokeWidth="2.400" /></g>
    <path d="M-4 128H304V204H-4Z" fill="#2c5684" /><path d="M-4 128H304V204H-4Z" fill={t('b1')} /><path d="M176 130H236L206 204H60Z" fill="#dfeaf0" opacity=".2" /><Ln d="M8 138H60M244 140H296M12 156H40M250 168H300M230 188H282M4 190H44" k="#d3e0e8" w={1.700} o={0.7} />
    {/* the two of them, arm in arm, and what they leave on the snow */}
    <g transform="translate(192 152)"><Walker t={t} x={-7} y={0} s={0.34} coat={ROUGE} hair="beanie" hat="#2a6a86" to={0} /><Walker t={t} x={6} y={0} s={0.35} coat={SAPHIR} hair="hat" hat="#40506e" dye="#8d9096" to={0} /><Sh d="M-11 -29C-9 -26 -5 -26 -3 -29L-3 -26C-5 -24 -9 -24 -11 -26ZM-5 -26L-3 -14H-6.500L-8 -25Z" f={OR} k={K} w={0.7} /></g>
    <g fill="#1d4e86" opacity=".75">{[[184, 158], [197, 160], [178, 165], [192, 168], [170, 173], [186, 177], [160, 182], [178, 187], [149, 193], [168, 198]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={n1(2 + i * 0.22)} ry={n1(1 + i * 0.1)} />)}</g>
    <g transform="translate(92 176)"><ellipse cx="0" cy="4" rx="74" ry="15" fill={LUEUR} opacity=".34" /><ellipse cx="0" cy="3" rx="42" ry="8" fill="#fffbe6" opacity=".6" /></g>{Light({ x: 92, y: 178, s: 1.55, t })}
    {/* the cat waits for the reader */}
    <g transform="translate(132 184)"><ellipse cx="0" cy="1" rx="18" ry="4" fill={K} opacity=".45" /><path d="M10 -3C24 0 28 -12 20 -18" fill="none" stroke={K} strokeWidth="6.500" strokeLinecap="round" /><path d="M10 -3C24 0 28 -12 20 -18" fill="none" stroke="#3a2f3a" strokeWidth="4.200" strokeLinecap="round" /><Sh d="M-12 1C-15 -12 -10 -24 -7 -30H7C10 -24 15 -12 12 1Z" f="#3a2f3a" h={t('n2')} k={K} w={1.300} /><Sh d="M-10 -29C-13 -36 -11 -42 -9 -44L-10 -53L-4 -47H4L10 -53L9 -44C11 -42 13 -36 10 -29C5 -25 -5 -25 -10 -29Z" f="#453845" h={t('n1')} k={K} w={1.300} /><path d="M-7 -39q3 -4 6 0q-3 3 -6 0zM1 -39q3 -4 6 0q-3 3 -6 0z" fill={LUEUR} stroke={K} strokeWidth=".8" /><path d="M-4 -40.500v3M4 -40.500v3" stroke={K} strokeWidth="1.300" /><path d="M-1.500 -34.500h3l-1.500 1.800z" fill="#e9a79a" /><Ln d="M-9 -34l-6 -1M-9 -32.500l-6 1.500M9 -34l6 -1M9 -32.500l6 1.500" k="#d3e0e8" w={0.8} /></g>
  </g>
);
