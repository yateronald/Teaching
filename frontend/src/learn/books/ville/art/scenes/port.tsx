// Chapter 11: the port, all in one look. 500 x 700.
import { C, INK } from '../axo';
import { f } from '../clothes';
import { man } from '../facade';
import { Around, It } from '../it';
import { CAST, POSES } from '../people';
import { G, line, RR } from '../solid';

const W = '#ffffff', wave = (y: number, n: number, x = 0) => Array.from({ length: n }, (_, i) => `M${x + i * 64} ${y}q8 -8 16 0t16 0`).join('');
const gull = (x: number, y: number, k: number) => <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>{f('M-30 -10Q-16 -18 0 -2Q16 -18 32 -10Q16 -10 6 6Q0 10 -8 6Q-14 -8 -30 -10Z', W)}{f('M5 2l9 3l-8 3z', C.sun)}</g>;
export const Port = () => G(
  <Around from={2}><path d="M0 0H500V260H0Z" className="t n" fill={C.sky} /></Around>,
  <Around from={4}><path d="M330 122A13 13 0 0 1 338 98A18 18 0 0 1 370 88A16 16 0 0 1 399 98A13 13 0 0 1 414 122Z" className="t" fill={W} /></Around>,
  <It id="mer"><path d="M-9 214H509V700H-9Z" className="f" fill="#4aa5d6" /><path d={wave(236, 6, 210) + wave(262, 7, 130) + wave(330, 4, 160)} className="l" style={{ stroke: W, strokeWidth: 1.8 }} /></It>,
  <It id="ile"><g transform="translate(44 0)">{f('M196 216Q214 188 240 192Q252 176 270 190Q296 186 312 216Z', C.meadow)}{f('M188 216Q250 206 320 216Q300 224 250 223Q206 224 188 216Z', '#f7e2b8')}{line('M226 194Q224 176 232 164M282 194Q286 178 278 168', 3)}{f('M232 164Q220 154 210 164Q222 162 232 168Q236 158 250 160Q242 150 232 164ZM278 168Q266 158 256 168Q268 166 278 172Q284 162 296 166Q288 154 278 168Z', C.leaf)}</g></It>,
  <It id="phare">{f('M-9 262Q6 226 40 230Q58 212 92 226Q128 226 138 262Z', '#9aa7bb')}{f('M46 226L54 128H88L96 226Z', W)}{f('M49.6 184L51.6 156H90.4L92.4 184Z', C.coral)}{f('M52.6 142L54 128H88L89.4 142Z', C.coral)}{f('M48 120H94V129H48Z', INK, 'k')}{f('M56 98H86V120H56Z', C.sun)}{f('M52 98L71 88L90 98Z', C.coral)}{f('M64 226V206Q71 196 78 206V226Z', INK, 'k')}{line('M94 104L132 94M94 110H136M94 116L132 126', 2)}</It>,
  <It id="voilier"><g transform="translate(4 -34)">{f('M150 268H236Q230 292 212 292H172Q156 292 150 268Z', W)}<path d="M192 268V146" className="o" style={{ strokeWidth: 3.4 }} />{f('M196 150Q240 200 236 258H196Z', W)}{f('M188 164Q160 210 154 258H188Z', C.coral)}{f('M152 274H234L231 281H156Z', C.sea)}</g></It>,
  <It id="mouette">{gull(262, 116, 0.9)}{gull(306, 146, 0.62)}</It>,
  /* The quay on the right, its crane */
  <It id="port">{f('M286 402L322 356H500V460H286Z', '#c9b9a4')}{f('M286 402H500V470H286Z', '#a89680')}{line('M286 424H500M286 446H500M330 402V424M386 402V424M442 402V424M306 424V446M358 424V446M414 424V446M470 424V446M330 446V470M386 446V470M442 446V470')}{[306, 398].map(x => <g key={x}>{f(`M${x} 402V388Q${x + 8} 380 ${x + 16} 388V402Z`, INK, 'k')}</g>)}</It>,
  <It id="grue"><path d="M440 380L452 150M484 380L472 150M446 262H478M443 320H481M446 262L481 320M478 262L443 320M449 206H475M449 206L478 262M475 206L446 262" className="o" style={{ strokeWidth: 3.6 }} />{f('M330 130L346 118H500V134H340Z', C.sun)}{line('M352 118L364 134L376 118L388 134L400 118L412 134L424 118L436 134', 1.6)}{f('M440 134H486V168H440Z', C.sun)}{f('M446 140H464V158H446Z', '#a9dcf0')}<path d="M360 134V196" className="o" />{line('M360 196L330 218M360 196L392 218')}</It>,
  <It id="conteneur">{f('M322 218H400V256H322Z', C.leaf)}{line(Array.from({ length: 8 }, (_, i) => `M${331 + i * 9} 222V252`).join(''))}</It>,
  <It id="bateau">{f('M118 330H330L352 312H372Q366 372 344 396H150Q128 384 118 330Z', INK)}{f('M120 344Q122 338 121 330H330L352 312H372L369 332L340 344Z', C.coral)}{f('M138 330V268H184V330Z', W)}{f('M144 278H178V290H144Z', '#a9dcf0')}{f('M146 268V244H166V268Z', C.sun)}{f('M146 250H166V257H146Z', INK, 'k')}{line('M156 240q-8 -10 2 -18t0 -18', 2)}{[[190, 304, C.sun], [238, 304, C.sea], [286, 304, C.lilac], [190, 278, C.coral], [238, 278, C.meadow]].map(([x, y, c]) => <g key={`${x}${y}`}>{f(`M${x} ${y}h47v26h-47z`, c as string)}{line([1, 2, 3, 4].map(i => `M${+x + i * 9.4} ${+y + 4}v18`).join(''))}</g>)}{line('M350 340a5 5 0 1 0 .1 0M350 350v14m-8 -6q8 10 16 0', 2)}</It>,
  <It id="vague">{f('M-9 420Q20 380 50 402Q70 420 92 404Q120 384 146 408Q170 430 196 410Q222 392 250 414Q270 430 290 416V478H-9Z', '#2f8fc4')}{f('M-9 420Q20 380 50 402Q70 420 92 404Q120 384 146 408Q170 430 196 410Q222 392 250 414Q270 430 290 416L290 424Q268 440 248 424Q222 404 198 422Q170 442 144 420Q120 396 94 416Q68 432 46 412Q20 392 -9 432Z', W, 't')}</It>,
  /* The pier in front */
  <Around from={3}>{f('M-9 470H509V500H-9Z', C.wood)}{f('M-9 500H509V700H-9Z', C.oak)}{line(Array.from({ length: 15 }, (_, i) => `M${i * 36} 470V500`).join('') + 'M0 540H500M0 580H500M0 620H500')}</Around>,
  <It id="pecheur">{man({ look: { ...CAST.paul, hair: 'cap', hat: C.sun, top: C.sun, cut: 'coat', low: C.leaf }, x: 60, y: 520, high: 190, mood: 'calm', pose: { ...POSES.sit, a: [[-8, -48], [8, -46]], b: [[12, -48], [18, -48]], ha: 'fist', hb: 'fist' } })}<path d="M90 432L188 326V416" className="l" style={{ strokeWidth: 1.4 }} /><path d="M80 442L188 326" className="o" style={{ strokeWidth: 3.4 }} />{f('M34 462H86V474H34Z', C.oak)}</It>,
  <It id="bouee"><circle cx="166" cy="526" r="33" className="f" fill={C.coral} /><circle cx="166" cy="526" r="16" className="f" fill={C.oak} />{[0, 90, 180, 270].map(a => <path key={a} transform={`rotate(${a + 45} 166 526)`} d="M157 494.4Q166 492 175 494.4L171 511Q166 509.6 161 511Z" className="f" fill={W} />)}</It>,
  <It id="ancre"><g transform="translate(256 556) rotate(12)"><circle cx="0" cy="-98" r="9" className="o" style={{ strokeWidth: 6 }} />{f('M-5 -90H5V-10H-5Z', '#5b6787')}{f('M-24 -76H24V-67H-24Z', '#5b6787')}{f('M-46 -40L-30 -46L-31 -32Q-22 -10 0 -8Q22 -10 31 -32L30 -46L46 -40L40 -30Q32 6 0 8Q-32 6 -40 -30Z', '#5b6787')}</g></It>,
  <It id="marin">{man({ look: { ...CAST.hugo, more: C.sea, hat: W, low: C.deep }, x: 392, y: 566, high: 204, mood: 'smile', pose: { a: [[-15, -68], [-6, -56]], ha: 'fist', b: [[14, -80], [9, -91]], hb: 'flat' } })}</It>,
  <Around from={6}>{f('M448 566V520H478V566Z', INK, 'k')}{f(RR(442, 510, 42, 13, 6), INK, 'k')}</Around>,
);
