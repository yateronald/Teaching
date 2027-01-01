// Chapter 14: the last thing without a colour. 500 x 700.
import { C } from '../axo';
import { f } from '../clothes';
import { Around, It } from '../it';
import { burst, moon, NAVY, star, twinkle, WALLS } from '../night';
import { G } from '../solid';

const FLAME = '#ffd76a', block = (x: number, y: number, w: number, c: string, n: number, m: number, k: number) => <g key={x}>{f(`M${x} 620V${y}H${x + w}V620Z`, c)}{f(`M${x - 6} ${y}L${x + w * 0.2} ${y - 30}H${x + w * 0.8}L${x + w + 6} ${y}Z`, '#7c3f58')}{Array.from({ length: n * m }, (_, i) => <path key={i} d={`M${x + 9 + (i % n) * ((w - 10) / n)} ${y + 14 + Math.floor(i / n) * 32}h11v17h-11z`} className="f" fill={(i * 7 + k) % 5 < 3 ? FLAME : '#26356f'} style={{ strokeWidth: 1.2 }} />)}</g>;
export const Dernier = () => G(
  <Around from={0}><path d="M0 0H500V700H0Z" className="k" style={{ fill: NAVY, stroke: 'none' }} />{twinkle(50, 6, 92, 488, 260, 21)}{star(70, 130, 10)}{star(452, 210, 8)}{star(300, 110, 7)}{moon(398, 142, 36)}{burst(96, 214, 40, C.coral)}{burst(184, 150, 28, '#8fd38a', 12)}
    {[[-10, 366, 74, 0, 3, 7, 1], [64, 398, 60, 2, 2, 6, 2], [124, 350, 82, 1, 3, 7, 3], [206, 404, 64, 3, 2, 6, 0], [270, 372, 78, 4, 3, 7, 4], [348, 410, 62, 0, 2, 6, 1], [410, 358, 96, 2, 4, 7, 2]].map(([x, y, w, c, n, m, k]) => block(x, y, w, WALLS[c], n, m, k))}
    {f('M-9 560L30 470H470L509 560V700H-9Z', C.brick)}{f('M14 462H486V478H14Z', '#e08a62')}<path d={Array.from({ length: 5 }, (_, r) => Array.from({ length: 15 }, (_, i) => `M${-10 + i * 36 + (r % 2) * 18} ${490 + r * 24}q2 15 18 15t18 -15`).join('')).join('')} className="l" />{f('M420 470V408H464V470Z', '#a8512f')}{f('M414 396H470V410H414Z', '#e8e0ef')}</Around>,
  <It id="pigeon">
    <path d="M214 462L206 414M206 462l-16 4M206 462l-2 6M206 462l14 5M258 462L256 414M256 462l-16 4M256 462l-2 6M256 462l16 5" className="o" style={{ strokeWidth: 9 }} /><path d="M214 462L206 414M206 462l-16 4M206 462l-2 6M206 462l14 5M258 462L256 414M256 462l-16 4M256 462l-2 6M256 462l16 5" className="o rd" style={{ strokeWidth: 5.6, stroke: C.coral }} />
    <path d="M78 410L150 360C180 322 222 314 244 288C252 250 276 228 304 230C332 232 346 252 344 274L374 288L342 298C342 354 314 418 236 422C196 424 168 410 146 406L84 428Z" className="f" fill="#a9b8cf" />
    {f('M244 288C250 262 262 244 278 236C300 254 322 282 342 298C342 322 336 344 326 362C290 358 254 330 244 288Z', '#4fa58a')}{f('M262 322C282 350 306 362 326 362C334 346 341 324 342 300C324 292 300 300 262 322Z', '#8d6fc4')}
    {f('M110 402C146 348 206 334 264 350C260 392 212 414 164 402Z', '#d5deea')}<path d="M168 398Q196 384 216 350M200 402Q228 386 242 352" className="o" style={{ strokeWidth: 9 }} /><path d="M168 398Q196 384 216 350M200 402Q228 386 242 352" className="o rd" style={{ strokeWidth: 6, stroke: '#4b5a7c' }} />
    {f('M344 274L374 288L342 298Q338 286 344 274Z', '#f0b54a')}{f('M334 272Q340 262 348 272Q346 280 336 280Z', '#ffffff')}<circle cx="314" cy="258" r="9" className="f" fill="#f7913d" /><circle cx="314" cy="258" r="4.4" className="k" />
  </It>,
);
