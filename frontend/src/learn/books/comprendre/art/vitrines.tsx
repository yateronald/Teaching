// Chapter 7: a street corner that speaks. Six signs one can touch. 300 × 176.
import { n1 } from './engrave';
import { BRUME, ENCRE, GREGE, Ln, LUEUR, OR, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Drawing } from './kit';
import { Walker } from './walkers';

const K = ENCRE, VERT = '#2f7a63';
const W = ({ x, y, s, c, children, len }: { x: number; y: number; s: number; c: string; children: string; len?: number }) => <text x={x} y={y} textAnchor="middle" fontSize={s} fontFamily="'Bk Display', Georgia, serif" fill={c} {...(len ? { textLength: len, lengthAdjust: 'spacingAndGlyphs' } : {})}>{children}</text>;
export const vitrines: Drawing = t => (
  <g>
    <path d="M0 0H300V176H0Z" fill="#d9d1bf" /><path d="M0 0H300V176H0Z" fill={t('e1')} />
    {/* the hotel */}
    <Sh d="M-2 0H98V146H-2Z" f="#e3c78c" h={t('k1')} k={K} w={1.200} />{[12, 44, 76].map((x, i) => <g key={x}><Sh d={`M${x} 6h14v22h-14z`} f={i % 2 ? '#4a4239' : LUEUR} h={t('e1')} k={K} w={1} /><path d={`M${x + 7} 6v22M${x - 2} 29h18`} stroke={K} strokeWidth="1" /></g>)}
    <Sh d="M8 40H64V56H8Z" f={SAPHIR} h={t('n2')} k={K} w={1.200} /><W x={36} y={52} s={11} c={PAPIER} len={44}>HÔTEL</W>
    <Sh d="M22 70H54V146H22Z" f="#7d4a2a" h={t('k2')} k={K} w={1.300} /><path d="M38 70V146" stroke={K} strokeWidth="1.200" /><Sh d="M25 76H35V116H25ZM41 76H51V116H41Z" f={LUEUR} h={t('o1')} k={K} w={0.9} /><Sh d="M25 118.500H51V128H25Z" f={PAPIER} k={K} w={0.9} /><W x={38} y={125.400} s={6} c={K} len={22}>POUSSEZ</W><path d="M34.500 131v8" stroke={OR} strokeWidth="2.200" strokeLinecap="round" />
    <Sh d="M4 122H16L14 146H6Z" f="#b5543c" k={K} w={1} /><circle cx="10" cy="112" r="10" fill={VERT} stroke={K} strokeWidth="1.100" /><Sh d="M62 122H74L72 146H64Z" f="#b5543c" k={K} w={1} /><circle cx="68" cy="112" r="10" fill={VERT} stroke={K} strokeWidth="1.100" />
    {/* the clothes shop */}
    <Sh d="M98 0H224V146H98Z" f="#b5543c" h={t('k2')} k={K} w={1.200} />{[112, 146, 180, 206].map((x, i) => i < 4 && <g key={x}><Sh d={`M${x} 4h12v18h-12z`} f={i % 2 ? LUEUR : '#4a4239'} k={K} w={1} /></g>)}<Sh d="M106 34H218V52H106Z" f="#23211f" k={K} w={1.200} /><W x={162} y={47} s={12.500} c={LUEUR} len={90}>AU BON MANTEAU</W>
    <Sh d="M108 58H188V138H108Z" f="#5b4636" h={t('k2')} k={K} w={1.300} />{[[126, ROUGE], [168, SAPHIR]].map(([x, c]) => <g key={x as number}><path d={`M${x} 118V136M${(x as number) - 7} 136h14`} stroke={K} strokeWidth="1.800" /><Sh d={`M${(x as number) - 4} 78h8l9 5l4 20l-5 2l-3 -10l3 27h-24l3 -27l-3 10l-5 -2l4 -20z`} f={c as string} h={t('e2')} k={K} w={1} /><circle cx={x as number} cy="72" r="5" fill="#e3c78c" stroke={K} strokeWidth="1" /></g>)}
    <g transform="rotate(-9 148 104)"><Sh d="M124 92H172V117H124Z" f={LUEUR} k={K} w={1.200} /><W x={148} y={103} s={10.500} c={ROUGE} len={40}>SOLDES</W><W x={148} y={113.500} s={9} c={K}>– 40 %</W></g><path d="M112 62L126 62L112 82ZM182 134L186 134L186 122Z" fill="#fff" opacity=".35" />
    <Sh d="M192 58H218V146H192Z" f={VERT} h={t('n2')} k={K} w={1.200} /><Sh d="M196 64H214V104H196Z" f={LUEUR} h={t('o1')} k={K} w={0.900} />
    <path d="M64 44H74M74 38V48" stroke={K} strokeWidth="1.600" /><Sh d="M68 48H102V66H68Z" f={ROUGE} h={t('k1')} k={LUEUR} w={1.600} /><W x={85} y={60.500} s={9} c={PAPIER} len={27}>COMPLET</W>
    {/* the corner: a one-way street */}
    <Sh d="M224 34L300 50V146H224Z" f="#cfc6b4" h={t('e2')} k={K} w={1.200} />{[236, 258, 280].map((x, i) => <g key={x}><Sh d={`M${x} ${62 + i * 3}l12 2v24l-12 -1z`} f={i % 2 ? LUEUR : '#4a4239'} k={K} w={1} /></g>)}
    <path d="M250 150V12" stroke="#23211f" strokeWidth="3.400" /><Sh d="M228 14H280L290 24L280 34H228Z" f={SAPHIR} k={PAPIER} w={1.400} /><path d="M228 14H280L290 24L280 34H228Z" fill="none" stroke={K} strokeWidth=".8" /><W x={256} y={27.500} s={8.500} c={PAPIER} len={46}>SENS UNIQUE</W>
    {/* the pavement */}
    <path d="M0 146H300V176H0Z" fill={GREGE} stroke={K} strokeWidth="1.300" /><path d="M0 146H300V176H0Z" fill={t('e2')} /><path d="M0 166H300" stroke={PAPIER} strokeWidth="3" />
    <path d="M198 158H244" stroke={K} strokeWidth="2" /><Sh d="M212 128H230L233 157H209Z" f="#a9a294" h={t('n1')} k={K} w={1.200} /><Sh d="M196 121H246Q243 133 230 135H212Q199 133 196 121Z" f={BRUME} h={t('n1')} k={K} w={1.200} /><path d="M199 122.500H243Q241 127 232 128H210Q201 127 199 122.500Z" fill={SAPHIR} /><path d="M221 121V107Q221 101 227 101H232V106" fill="none" stroke={K} strokeWidth="4.600" strokeLinecap="round" /><path d="M221 121V107Q221 101 227 101H232V106" fill="none" stroke={OR} strokeWidth="2.600" strokeLinecap="round" /><path d="M232 108V123" stroke={SAPHIR} strokeWidth="2" strokeDasharray="5 1.600" /><g transform="rotate(4 221 144)"><Sh d="M203 137H239V152H203Z" f={PAPIER} k={K} w={1} /><W x={221} y={143.600} s={5.400} c={ROUGE} len={19}>EAU NON</W><W x={221} y={149.400} s={5.400} c={ROUGE} len={24}>POTABLE</W></g>
    <path d="M276 160V124" stroke={K} strokeWidth="4" /><Sh d="M264 92Q264 84 276 84T288 92V126H264Z" f="#6d8296" h={t('n2')} k={K} w={1.300} /><path d="M268 91H284V99H268Z" fill={BRUME} stroke={K} strokeWidth=".9" /><g transform="rotate(-7 276 110)"><Sh d="M261 103H291V117H261Z" f={PAPIER} k={K} w={1} /><W x={276} y={109} s={5.400} c={K} len={18}>HORS</W><W x={276} y={114.800} s={5.400} c={K} len={24}>SERVICE</W></g>
    <Walker t={t} x={82} y={168} s={0.72} coat={ROUGE} hair="beanie" hat={SAPHIR} skin={PEAU[2]} dye="#1b1418" to={1} with="bag" ink={K} tone="e2" /><Walker t={t} x={181} y={171} s={0.72} coat={OR} hair="bun" to={1} with="paper" ink={K} tone="k1" />
    <Ln d={Array.from({ length: 7 }, (_, i) => `M${n1(20 + i * 42)} 166L${n1(10 + i * 43)} 176`).join('')} k={K} w={0.9} />
  </g>
);
