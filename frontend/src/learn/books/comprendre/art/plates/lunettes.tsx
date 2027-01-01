// Chapter 7: a street, through a pair of glasses. Around them everything is a blur; in them, one reads.
import type { ReactElement } from 'react';
import { n1 } from '../engrave';
import { ENCRE, GREGE, Ln, LUEUR, OR, own, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Drawing, type Tone } from '../kit';
import { Walker } from '../walkers';

const K = ENCRE, VERT = '#2f7a63', BRICK = '#b5543c';
const PALE: Record<string, string> = { '#e3c78c': '#e6dabd', [BRICK]: '#dcb9a4', [VERT]: '#b9cbbb', [ROUGE]: '#e0ae9d', '#d9d1bf': '#ebe5d6', [PAPIER]: '#f3eee2', [LUEUR]: '#f1e3bb', '#4a4239': '#cfc4b2', '#8a5a2e': '#d5bfa4', [K]: '#c9bfae', [GREGE]: '#ddd5c4', [SAPHIR]: '#b9c6d3', [OR]: '#e4cfa3', '#5b4636': '#cdbfae', '#23211f': '#c2b8a8' };
type Pen = (d: string, f: string, h?: string, w?: number) => ReactElement;
const words = (x: number, y: number, s: number, text: string, fill: string, more: object = {}) => <text x={x} y={y} textAnchor="middle" fontSize={s} fontFamily="'Bk Display', Georgia, serif" fill={fill} {...more}>{text}</text>;
/** Three small panes and their shutters. */
const win = (P: Pen, x: number, y: number, shut: string, lit: boolean, i: number) => <g key={`${x}${y}`}>{P(`M${x - 11} ${y}h10v42h-10zM${x + 23} ${y}h10v42h-10z`, shut, 'n1', 1)}{P(`M${x} ${y - 2}h22v45h-22z`, lit ? LUEUR : '#4a4239', lit ? 'o1' : 'n2', 1.2)}{P(`M${x - 2} ${y + 43}h26v5h-26z`, PAPIER, undefined, 1)}{i % 2 === 0 && P(`M${x - 1} ${y + 43}q2 -8 5 -3q3 -8 6 -1q3 -7 6 0q4 -6 7 4z`, i % 4 ? ROUGE : VERT, undefined, 0.9)}</g>;
const loaf = (P: Pen, x: number, y: number, s: number) => P(`M${n1(x - 11 * s)} ${y}C${n1(x - 12 * s)} ${n1(y - 9 * s)} ${n1(x + 12 * s)} ${n1(y - 9 * s)} ${n1(x + 11 * s)} ${y}Z`, OR, 'k1', 1);
/** The scarf that somebody has tied to the lamp post, with a note. */
const Found = ({ P, sharp }: { P: Pen; sharp: boolean }) => (
  <g>
    {P('M183 186C182 180 208 178 210 184L211 198C206 203 188 204 183 199Z', OR, 'k1', 1.4)}{P('M187 198L200 199L196 250L181 246Z', OR, 'k1', 1.3)}{P('M200 199L211 197L217 240L204 244Z', OR, 'k1', 1.3)}
    {sharp && <><Ln d="M184 188q12 5 26 0M184 194q12 5 26 1M186 210l13 1M185 221l12 2M183 232l13 3M202 210l11 -2M203 220l12 -2M204 230l12 -2" k="#8a5a14" w={1.100} /><Ln d="M182 247l-1 8M187 248l-1 8M191 249l-1 8M195 250l-1 8M205 244l1 8M209 243l1 8M213 242l1 8M217 240l1 8" k={OR} w={2} /></>}
    <g transform="translate(-60 -30)">{P('M203 138L247 134L250 172L206 176Z', PAPIER, 'e1', 1.200)}{sharp && <g transform="rotate(-5 227 155)">{words(227, 152, 9.5, 'TROUVÉE', ROUGE)}<Ln d="M210 158h34M210 163.500h34M210 169h22" k={K} w={1} /></g>}<circle cx="226" cy="138.500" r="2.500" fill={sharp ? ROUGE : '#e0ae9d'} stroke={sharp ? K : 'none'} strokeWidth=".9" /></g>
  </g>
);
const street = (t: Tone, sharp: boolean) => {
  const P: Pen = (d, f, h, w = 1.3) => (sharp ? <Sh d={d} f={f} h={h ? t(h) : undefined} k={K} w={w} /> : <path d={d} fill={PALE[f] ?? f} />);
  const W = (x: number, y: number, s: number, text: string, fill: string, more?: object) => (sharp ? words(x, y, s, text, fill, more) : null);
  return (
    <g>
      {P('M0 0H600V320H0Z', '#d9d1bf', 'e1')}
      {/* the baker's */}
      {P('M-4 22H152V312H-4Z', '#e3c78c', 'k1')}{P('M-8 14H156V24H-8Z', PAPIER, 'e1')}{[0, 1, 2].map(i => win(P, 14 + i * 48, 62, VERT, i === 1, i))}
      {P('M2 146H146V174H2Z', '#23211f')}{W(91, 165.500, 15, 'BOULANGERIE', LUEUR, { textLength: 102, lengthAdjust: 'spacingAndGlyphs' })}
      {P('M6 180H104V282H6Z', '#5b4636', 'k2')}{P('M6 222H104V227H6ZM6 256H104V261H6Z', '#8a5a2e')}{[[22, 222], [48, 222], [80, 222], [30, 256], [62, 256], [90, 256]].map(([x, y], i) => <g key={i}>{loaf(P, x, y, i % 2 ? 1.1 : 0.9)}</g>)}{[14, 24, 34, 78, 88, 98].map((x, i) => <g key={x}>{P(`M${x - 3} 282L${x - 1} ${236 + (i % 3) * 6}h6L${x + 6} 282Z`, OR, 'k1', 1)}</g>)}
      {P('M110 180H146V312H110Z', VERT, 'n2')}{P('M115 186H141V240H115Z', LUEUR, 'o1', 1)}{P('M117 200H139V214H117Z', PAPIER, undefined, 1)}{W(128, 210, 7, 'Ouvert', VERT)}
      {/* the bookshop */}
      {P('M152 34H302V312H152Z', BRICK, 'k2')}{P('M148 26H306V36H148Z', PAPIER, 'e1')}{[0, 1, 2].map(i => win(P, 168 + i * 47, 66, SAPHIR, i !== 1, i + 1))}
      {P('M156 146H298V174H156Z', VERT, 'n1')}{W(239, 165.500, 14.500, 'LIBRAIRIE', PAPIER, { textLength: 68, lengthAdjust: 'spacingAndGlyphs' })}
      {P('M162 180H252V282H162Z', '#5b4636', 'k2')}{P('M162 226H252V231H162Z', '#8a5a2e')}{Array.from({ length: 11 }, (_, i) => <g key={i}>{P(`M${165 + i * 8} 226v${-20 - ((i * 7) % 14)}h7v${20 + ((i * 7) % 14)}z`, [ROUGE, OR, SAPHIR, PAPIER, VERT][i % 5], undefined, 0.9)}{P(`M${165 + i * 8} 282v${-22 - ((i * 5) % 16)}h7v${22 + ((i * 5) % 16)}z`, [SAPHIR, PAPIER, OR, VERT, ROUGE][i % 5], undefined, 0.9)}</g>)}
      {P('M258 180H296V312H258Z', SAPHIR, 'n2')}{P('M263 186H291V240H263Z', LUEUR, 'o1', 1)}
      {/* the café: its awning */}
      {P('M302 20H604V312H302Z', '#e3c78c', 'k1')}{P('M300 24H604V56H300Z', ROUGE, 'n1')}{Array.from({ length: 13 }, (_, i) => <g key={i}>{P(`M${302 + i * 24} 24h12v34q-6 6 -12 0z`, PAPIER, undefined, 1)}</g>)}
      {/* the pavement */}
      {P('M-4 312H604V424H-4Z', GREGE, 'e2')}{P('M-4 306H604V314H-4Z', PAPIER)}{sharp && <Ln d="M0 332H600M40 314L20 332M100 314L88 332M160 314L156 332M220 314L224 332M280 314L292 332" k={K} w={1} />}
      {/* the lamp post */}
      {P('M192 318V44H202V318Z', '#23211f')}{P('M186 304H208V322H186Z', '#23211f')}<path d="M197 48C197 22 168 18 162 40" fill="none" stroke={sharp ? '#23211f' : '#c2b8a8'} strokeWidth="6" />{P('M150 40H174L168 58H156Z', LUEUR, 'o1')}{P('M148 34H176V41H148Z', '#23211f')}
      <Found P={P} sharp={sharp} />
      {!sharp && [[352, 408, 2.1, '#dcb9a4', 1], [446, 414, 2.2, '#b9c6d3', -1], [548, 408, 2.1, '#b9cbbb', 1]].map(([x, y, s, c, to]) => <Walker key={x} t={() => 'none'} x={x as number} y={y as number} s={s as number} coat={c as string} legs={to === 1 ? '#cdbfae' : '#c2b8a8'} skin="#ddd5c4" dye="#c2b8a8" ink="#c2b8a8" to={to as 1 | -1} />)}
      {sharp && <><Walker t={t} x={70} y={322} s={1.12} coat={SAPHIR} skin={PEAU[1]} dye="#1b1418" hair="long" to={1} with="paper" ink={K} tone="e2" /><Walker t={t} x={268} y={324} s={1.1} coat={ROUGE} hair="hat" hat="#4a4239" dye="#7a6a5a" to={-1} with="bag" ink={K} tone="e2" /></>}
    </g>
  );
};
/** A lens: a square whose corners are round. */
const lens = (x: number, m: number) => { const a = x - 127 - m, b = x + 127 + m, y = 38 - m, z = 316 + m, r = 74 + m * 0.6; return `M${n1(a + r)} ${y}H${n1(b - r)}Q${b} ${y} ${b} ${n1(y + r)}V${n1(z - r * 1.300)}Q${b} ${z} ${n1(b - r * 1.200)} ${z}H${n1(a + r * 1.200)}Q${a} ${z} ${a} ${n1(z - r * 1.300)}V${n1(y + r)}Q${a} ${y} ${n1(a + r)} ${y}Z`; };
export const Lunettes = (side: 0 | 1): Drawing => t => (
  <g>
    {street(t, false)}
    <clipPath id={own(t, 'e2')}><path d={lens(152, 0) + lens(448, 0)} /></clipPath>
    <g clipPath={`url(#${own(t, 'e2')})`}>{street(t, true)}
      {side === 1 && <><Sh d="M332 66H566V326H332Z" f="#8a5a2e" h={t('k2')} k={K} w={1.700} /><Sh d="M342 76H556V326H342Z" f="#26302c" h={t('e2')} k={K} w={1.300} /><Ln d="M350 90C380 84 420 88 470 84M360 300C420 306 480 296 548 302" k="#59645f" w={5} o={0.5} /></>}
      {[152, 448].map(x => <path key={x} d={`M${x - 92} 62L${x - 52} 40H${x - 26}L${x - 112} 128V96Z`} fill="#fff" opacity=".22" />)}
    </g>
    {/* the frame */}
    <g fill="none" strokeLinejoin="round">
      <path d="M285 126Q300 108 315 126" stroke={K} strokeWidth="17" /><path d="M285 126Q300 108 315 126" stroke="#7d4a2a" strokeWidth="12" /><path d="M285 122Q300 106 315 122" stroke="#c98d52" strokeWidth="2.400" />
      <path d="M24 108L-6 98M576 108L606 98" stroke={K} strokeWidth="22" /><path d="M24 108L-6 98M576 108L606 98" stroke="#7d4a2a" strokeWidth="17" />
      {[152, 448].map(x => <g key={x}><path d={lens(x, 5)} stroke={K} strokeWidth="17" /><path d={lens(x, 5)} stroke="#7d4a2a" strokeWidth="13" /><path d={lens(x, 5)} stroke={t('k3')} strokeWidth="13" /><path d={lens(x, 7.500)} stroke="#c98d52" strokeWidth="1.800" /></g>)}
    </g>
    {[14, 586].map(x => <g key={x}><circle cx={x} cy="104" r="3.400" fill={OR} stroke={K} strokeWidth="1.200" /></g>)}
    {side === 0 && <path d="M-2 340H302V421H-2Z" fill={K} />}
  </g>
);
