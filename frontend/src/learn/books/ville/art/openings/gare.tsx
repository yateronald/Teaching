// 11. Ten past three: a train comes in under the glass roof; the title is on the board.
import { C, INK } from '../axo';
import { f } from '../clothes';
import { man } from '../facade';
import { Around, Clip } from '../it';
import { CAST, WHO } from '../people';
import { G, line, RR } from '../solid';
import { Pigeon } from '../town';

const flaps = (t: string, y: number, w: number, h: number, size: number, c: string) => { const x0 = 250 - (t.length * w) / 2; return [...t].map((ch, i) => <g key={i}><path d={RR(x0 + i * w + 1.4, y, w - 2.8, h, 4)} className="k" style={{ fill: ch === ' ' ? '#22346b' : '#2b3c74' }} />{ch !== ' ' && <text x={x0 + (i + 0.5) * w} y={y + h * 0.5 + size * 0.36} fontSize={size} textAnchor="middle" className="mv-paint" fill={c}>{ch}</text>}<path d={`M${x0 + i * w + 1.4} ${y + h / 2}h${w - 2.8}`} style={{ stroke: INK, strokeWidth: 1.6 }} /></g>); };
const FAN = Array.from({ length: 13 }, (_, i) => Math.PI + (i / 12) * Math.PI), ON = (r: number, a: number) => `${(250 + r * Math.cos(a)).toFixed(1)} ${(330 + r * 1.02 * Math.sin(a)).toFixed(1)}`;
export const Gare = ({ on }: { on: boolean }) => G(
  <Around from={0}><path d="M0 0H500V700H0Z" className="t n" fill="#f3c98b" />
    {FAN.slice(0, 12).map((a, i) => <path key={i} d={`M${ON(96, a)}L${ON(330, a)}L${ON(330, FAN[i + 1])}L${ON(96, FAN[i + 1])}Z`} className="t" fill={i % 2 ? '#c9ecf8' : '#dff4fb'} />)}
    {[160, 226, 330].map(r => <path key={r} d={`M${ON(r, Math.PI)}${FAN.map(a => `L${ON(r, a)}`).join('')}`} className="o" style={{ strokeWidth: r === 330 ? 5 : 2 }} />)}
    <path d="M154 330Q154 232 250 232Q346 232 346 330Z" className="f" fill="#fff6dc" />
  </Around>,
  /* The platforms */
  <Around from={0}><path d="M0 330H156L70 700H0ZM500 330H344L430 700H500Z" className="t" fill="#f1e8d6" /><path d="M156 330H344L430 700H70Z" className="t n" fill="#8d7a66" />{line('M156 330L70 700M344 330L430 700')}<path d="M142 330H152L62 700H40ZM348 330H358L460 700H438Z" className="t n" fill={C.sun} />{line('M0 372H134M0 430H120M0 510H102M500 372H366M500 430H380M500 510H398')}</Around>,
  <g className={on ? 'mv-letters is-on' : 'mv-letters'}>
    {line('M110 0V78M390 0V78', 4)}<path d={RR(14, 76, 472, 164, 8)} className="k" />
    {flaps('LE TRAIN', 90, 45, 68, 50, C.sun)}{flaps('entre en gare', 168, 29.4, 58, 34, '#ffffff')}
  </g>,
  /* The train, in front */
  <Around>
    <path className="s" d="M96 640H404L440 700H60Z" />
    {f('M126 640Q104 470 134 330Q142 286 190 276Q250 266 310 276Q358 286 366 330Q396 470 374 640Z', C.coral)}
    {f('M150 420Q146 344 166 314Q176 298 208 294Q250 290 292 294Q324 298 334 314Q354 344 350 420Q250 440 150 420Z', '#a9dcf0')}
    <Clip d="M150 420Q146 344 166 314Q176 298 208 294Q250 290 292 294Q324 298 334 314Q354 344 350 420Q250 440 150 420Z">{man({ look: { ...CAST.emil, hair: 'cap', hat: INK }, x: 216, y: 520, high: 210, mood: 'smile', pose: { b: [[14, -80], [19, -94]], hb: 'flat' } })}</Clip>
    <path d="M150 420Q146 344 166 314Q176 298 208 294Q250 290 292 294Q324 298 334 314Q354 344 350 420Q250 440 150 420Z" className="o" style={{ strokeWidth: 3 }} />{line('M290 300L342 392M304 300L346 372')}<path d="M300 424Q292 380 262 352" className="o" style={{ strokeWidth: 3 }} />
    {f('M118 470Q250 500 382 470L385 526Q250 556 115 526Z', '#ffffff')}
    <ellipse cx="158" cy="508" rx="20" ry="17" className="f" fill={C.sun} /><ellipse cx="342" cy="508" rx="20" ry="17" className="f" fill={C.sun} />
    {f(RR(214, 500, 72, 27, 3), INK, 'k')}<text x="250" y="520" fontSize="19" textAnchor="middle" className="mv-paint" fill={C.sun}>15:10</text>
    {f('M124 600Q250 626 376 600L374 640H126Z', '#5b6787')}{f(RR(226, 610, 48, 22, 6), INK, 'k')}
  </Around>,
  <Around>{man({ look: WHO.zelie, x: 52, y: 566, high: 190, mood: 'laugh', pose: { b: [[13, -86], [17, -100]], hb: 'flat', a: [[-13, -67], [-11, -52]] } })}{man({ look: WHO.lucien, x: 448, y: 570, high: 196, flip: true, mood: 'smile', pose: { a: [[-13, -67], [-14, -50]], ha: 'fist' } })}{f('M462 526H496V572H462Z', C.leaf)}{line('M470 526V572M488 526V572')}<path d="M472 526V512H486V526" className="o" style={{ strokeWidth: 3 }} />{man({ look: WHO.mamie, x: 116, y: 420, high: 92, mood: 'smile' })}{man({ look: CAST.sam, x: 386, y: 424, high: 98, flip: true, mood: 'smile' })}</Around>,
  <Pigeon x={204} y={276} s={1.5} flip />,
);
