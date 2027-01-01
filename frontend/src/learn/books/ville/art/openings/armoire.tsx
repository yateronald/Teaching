// 4. Nine o'clock: a wardrobe that will not shut.
import type { ReactNode } from 'react';
import { C, INK } from '../axo';
import * as K from '../clothes';
import { At, f, PATTERN } from '../clothes';
import { Around } from '../it';
import { Person, WHO } from '../people';
import { G, line } from '../solid';
import { Pigeon } from '../town';

const out = (x: number, y: number, r: number, k: number, art: ReactNode) => <At x={x} y={y} r={r} k={k}>{art}</At>;
export const Armoire = ({ on }: { on: boolean }) => G(
  <Around from={0}><path d="M0 0H500V600H0Z" className="t n" fill="#cfe6d6" />{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${i * 40 + 4} 0h14V600h-14z`} className="t n" fill="#dff0e3" />)}<path d="M0 600H500V700H0Z" className="t" fill="#e9c58f" />{line('M0 628H500M0 662H500M90 600V628M330 600V628M200 628V662M430 628V662')}</Around>,
  /* The box, and what comes out of it */
  <Around>{f('M44 60H456V76H44Z', C.wood)}{f('M60 76H440V604H60Z', '#7a4a2c')}</Around>,
  <Around from={0}>{out(248, 96, 4, 1.1, K.scarf(C.coral, { on: PATTERN.stripes('#ffffff', 8, 26) }))}{out(256, 300, -10, 1.02, K.pull(C.sun))}{out(240, 452, 8, 0.9, K.trousers(C.leaf))}</Around>,
  <Around>
    <path d="M62 78L236 92V594L62 602Z" className="f" fill={C.wood} /><path d="M80 98L220 109V330L80 332ZM80 352L220 350V572L80 580Z" className="t" fill="#f0c48a" />
    <path d="M438 78L270 96V590L438 602Z" className="f" fill={C.wood} /><path d="M422 98L286 112V330L422 332ZM422 352L286 350V568L422 580Z" className="t" fill="#f0c48a" />
    <path d="M438 78L270 96V590L276 590V97Z" className="r n" fill="#a8702f" /><circle cx="226" cy="342" r="7" className="f" fill={C.sun} /><circle cx="282" cy="342" r="7" className="f" fill={C.sun} />
  </Around>,
  <Around from={0}>{out(262, 420, -58, 0.92, K.sock(C.coral))}{out(240, 566, 40, 0.86, K.sock(C.sea))}</Around>,
  <g className={on ? 'mv-letters is-on' : 'mv-letters'}>
    <text x="150" y="206" fontSize="35" textAnchor="middle" fill={C.sea} className="mv-paint is-done" transform="rotate(3.6 150 206)">L’armoire</text>
    <text x="354" y="206" fontSize="33" textAnchor="middle" fill={C.coral} className="mv-paint" transform="rotate(-5 354 206)">est pleine</text>
  </g>,
  /* Mamie pushes the door */
  <Around><Person look={WHO.mamie} x={414} y={622} high={258} flip pose={{ n: [12, -76], h: [-4, -47], a: [[20, -70], [33, -76]], b: [[24, -76], [35, -84]], ha: 'flat', hb: 'flat', l: [[-9, -26], [-19, -5]], m: [[6, -26], [2, -4]], head: [3, -8.6], tilt: 8, fl: 16 }} mood="cross" /></Around>,
  <Around><Person look={WHO.leo} x={96} y={626} high={196} pose={{ a: [[-14, -72], [-3, -84]], b: [[13, -68], [17, -55]], ha: 'flat', tilt: 6 }} mood="laugh" /></Around>,
  <Around from={0}>{out(196, 640, 0, 1.05, K.sneaker(C.sea))}{out(268, 652, 0, 1, K.hat(C.sand))}</Around>,
  <Pigeon x={352} y={60} s={2} />, <g className="k n" style={{ fill: INK }} />,
);
