// 5. Ten o'clock: the bells of the building, and who is behind them.
import { C, INK } from '../axo';
import { f } from '../clothes';
import { Around } from '../it';
import { Person, WHO } from '../people';
import { G, line } from '../solid';
import { Pigeon } from '../town';

const NAMES: ([string, string] | [string, string, 1 | 2 | 3])[] = [['4e', 'Tout', 1], ['3e', 'Rosa'], ['3e', 'l’immeuble', 2], ['2e', 'Jade'], ['1er', 'est là', 3], ['1er', 'Inès, Karim, Léo'], ['RDC', 'Lucien']];
const INKS = ['', C.sea, C.coral, C.leaf];
export const Immeuble = ({ on }: { on: boolean }) => G(
  <Around from={0}><path d="M0 0H500V700H0Z" className="t n" fill="#f7cf8a" />{line(Array.from({ length: 15 }, (_, j) => `M0 ${j * 50 - 8}H500${Array.from({ length: 6 }, (_, i) => `M${i * 100 + (j % 2) * 50 - 10} ${j * 50 - 8}v50`).join('')}`).join(''))}</Around>,
  /* The door, on the left */
  <Around>{f('M-20 60Q40 -10 96 60V640H-20Z', '#ffffff')}{f('M-20 74Q36 14 82 74V640H-20Z', C.leaf)}{line('M-10 110H64V340H-10ZM-10 370H64V610H-10Z', 1.2)}{f('M66 340H76V384H66Z', C.sun)}</Around>,
  <Around from={0}><path d="M0 612H500V700H0Z" className="t" fill="#dfe3ea" />{line('M90 612V700M270 612V700M430 612V700M0 652H500')}</Around>,
  /* The plate */
  <g><path d="M122 58H470V500H122Z" className="f" fill="#d5dbe5" /><path d="M470 58L480 66V508L130 508L122 500H470Z" className="r" fill="#9aa6bb" />{[[134, 70], [458, 70], [134, 488], [458, 488]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r="4.4" className="f" fill="#ffffff" />{line(`M${x - 3} ${y - 3}l6 6`)}</g>)}
    {f('M196 74H396V104H196Z', '#ffffff')}{line('M206 82H386M206 89H386M206 96H386', 1.6)}</g>,
  <g className={on ? 'mv-letters is-on' : 'mv-letters'}>
    {NAMES.map(([fl, name, big], i) => { const y = 120 + [0, 74, 112, 186, 224, 298, 336][i], h = big ? 66 : 30; return (
      <g key={name} className={big === 1 ? 'is-done' : undefined}>
        <path d={`M146 ${y}H406V${y + h}H146Z`} className="t" fill="#ffffff" style={{ fill: '#fff' }} />
        {big ? <text x="276" y={y + 49} fontSize="46" textAnchor="middle" className="mv-paint" fill={INKS[big]} letterSpacing="-1.6">{name}</text> : <text x="176" y={y + 21} fontSize="16.5" style={{ stroke: 'none', fill: INK, fontWeight: 600 }}>{name}</text>}
        {!big && <text x="152" y={y + 20} fontSize="10" style={{ stroke: 'none', fill: '#5b6787' }}>{fl}</text>}
        <circle cx="434" cy={y + h / 2} r={big ? 17 : 12} className="f" fill={C.sun} style={{ fill: big ? C.coral : C.sun }} /><circle cx="434" cy={y + h / 2} r={big ? 11 : 7} className="t" fill="#ffffff" />
      </g>); })}
  </g>,
  <Around><Person look={WHO.zelie} x={236} y={690} high={262} pose={{ n: [2, -83], b: [[17, -84], [30, -98]], hb: 'point', a: [[-12, -67], [-13, -50]], ha: 'fist', head: [1, -9.4], tilt: -14 }} mood="smile" /></Around>,
  <Around from={0}>{f('M60 610H150V676H60Z', C.coral)}<path d="M92 610V598Q92 592 98 592H112Q118 592 118 598V610" className="o" style={{ strokeWidth: 3 }} />{f('M76 610H84V676H76ZM126 610H134V676H126Z', C.wood)}</Around>,
  <Pigeon x={386} y={58} s={2} flip />,
);
