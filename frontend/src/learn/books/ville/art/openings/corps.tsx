// 3. Half past eight: Léo behind the mirror; his head above, his feet below.
import { C, INK } from '../axo';
import { Around } from '../it';
import { Person, WHO } from '../people';
import { G, line } from '../solid';
import { Pigeon } from '../town';

const f = (d: string, c: string, k = 'f') => <path d={d} className={k} fill={c} />;
const FRAME = (k: number) => `M${78 - k} ${396 + k}V${150 - k}Q${78 - k} ${46 - k} ${182} ${46 - k}H318Q${422 + k} ${46 - k} ${422 + k} ${150 - k}V${396 + k}Z`;
const tooth = <g transform="rotate(76)">{f('M-1.2 9L1.2 9L1.2 -9L-1.2 -9Z', C.coral)}{f('M-1.2 -9L-1.2 -4L-4 -4L-4 -9Z', '#ffffff')}</g>;
export const Corps = ({ on }: { on: boolean }) => G(
  <Around from={0}><path d="M0 0H500V700H0Z" className="t n" fill="#f7b7a6" /><path d="M0 596H500V700H0Z" className="t" fill="#ffffff" />{line(Array.from({ length: 14 }, (_, i) => `M0 ${i * 44 - 20}H500`).slice(0, 14).join('') + Array.from({ length: 12 }, (_, i) => `M${i * 44 + 8} 0V596`).join(''))}{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => [0, 1].map(j => <path key={`${i}${j}`} d={`M${(i * 2 + j) * 52 - 270 + j * 0} ${596 + j * 46}h52l${-18 + (i - 4) * 3} 46h-60z`} className="t n" fill="#f0927d" />))}</Around>,
  <Around><path d={FRAME(16)} className="f" fill={C.sun} /><path d={FRAME(0)} className="t" fill="#dcf0f6" />{line('M96 128L142 82M96 168L176 88M344 380L404 320M372 384L404 352', 1.2)}</Around>,
  <g className={on ? 'mv-letters is-on' : 'mv-letters'}>
    <text x="250" y="120" fontSize="64" textAnchor="middle" fill={C.sea} className="mv-paint is-done" letterSpacing="-2">De la tête</text>
    <text x="250" y="178" fontSize="64" textAnchor="middle" fill={C.coral} className="mv-paint" letterSpacing="-2">aux pieds</text>
  </g>,
  <Around from={0}><path d="M96 588H404L416 610H84Z" className="t" fill={C.wood} /><path d="M84 610H416V626H84ZM104 626H124V672H104ZM376 626H396V672H376Z" className="f" fill={C.wood} /></Around>,
  <Around><Person look={{ ...WHO.leo, bare: true }} x={250} y={596} high={344} shadow={false} pose={{ a: [[-14, -72], [-1, -82]], b: [[13, -67], [16, -56]], ha: 'fist', hb: 'flat', l: [[-5, -27], [-7, -5]], m: [[5, -27], [7, -5]], tilt: 4 }} mood="smile" near={tooth} /></Around>,
  <Around><circle cx="271" cy="301" r="7" className="f" fill="#ffffff" /><circle cx="280" cy="306" r="5" className="f" fill="#ffffff" /><circle cx="265" cy="310" r="4.4" className="f" fill="#ffffff" /></Around>,
  <Around><path d="M56 396H444V416H56Z" className="t" fill="#ffffff" />{f('M66 416H434V424H66Z', '#dfe5f2')}{f('M96 340H138L134 396H100Z', '#cfeaf5')}<path d="M108 350L100 306M124 352L134 300" className="o" style={{ strokeWidth: 9 }} /><path d="M108 350L100 306" className="o" style={{ strokeWidth: 6, stroke: C.leaf }} /><path d="M124 352L134 300" className="o" style={{ strokeWidth: 6, stroke: C.lilac }} />{f('M344 340L392 332L386 392L354 394Z', '#ffffff')}{f('M346 352Q360 346 368 356T391 352L389 368Q376 374 366 366T349 370Z', C.sea)}{f('M356 394H384V396H356Z', C.coral)}</Around>,
  <Around>{f('M108 430C108 508 160 534 250 534C340 534 392 508 392 430Z', '#ffffff')}<path d="M392 430C392 508 340 534 250 534C312 522 352 494 356 430Z" className="r n" fill="#d5dcec" /><path d="M96 424H404V438H96Z" className="t" fill="#ffffff" />{line('M108 438C110 508 162 534 250 534C340 534 390 508 392 438', 1.8)}{f('M238 424V396Q238 384 250 384Q262 384 262 396V424Z', '#c8d3de')}{f('M206 402H238V410H206ZM262 402H294V410H262Z', '#c8d3de')}<circle cx="204" cy="406" r="8" className="f" fill={C.sea} /><circle cx="296" cy="406" r="8" className="f" fill={C.coral} /></Around>,
  <Around from={0}>{f('M438 470H452V480H438Z', '#c8d3de')}<path d="M445 480V492" className="o" />{f('M420 492H474V604Q447 612 420 604Z', C.leaf)}{f('M420 580H474V592H420Z', '#ffffff')}{line('M438 494V576M456 494V576')}</Around>,
  <Pigeon x={404} y={62} s={1.9} flip />, <g className="k n" style={{ fill: INK }} />,
);
