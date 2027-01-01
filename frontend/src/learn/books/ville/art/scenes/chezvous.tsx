// The dictionary: a room, and a plate on everything in it. 500 x 230.
import { C, INK } from '../axo';
import { f } from '../clothes';
import { Around } from '../it';
import { G, line } from '../solid';

const tag = (x: number, y: number, t: string, k: 'm' | 'f', r = 0) => { const w = t.length * 7.6 + 16; return <g key={t} transform={`translate(${x} ${y}) rotate(${r})`}>{k === 'm' ? f(`M${-w / 2} -12h${w}v24h${-w}z`, '#1f5f95') : <ellipse cx="0" cy="0" rx={w / 2 + 3} ry="14" className="f" fill="#ffffff" />}<text x="0" y="5.4" textAnchor="middle" fontSize="15.5" className="mv-drawer" fill={k === 'm' ? '#ffffff' : INK}>{t}</text></g>; };
export const ChezVous = () => G(
  <Around from={0}><path d="M0 0H500V230H0Z" className="t n" fill="#fff0cf" /><path d="M0 200H500V230H0Z" className="t" fill="#dfa566" /></Around>,
  <Around from={0}>{f('M24 22H128V126H24Z', '#ffffff')}{f('M31 29H73V119H31ZM79 29H121V119H79Z', '#a9dcf0')}{f('M18 126H134V134H18Z', '#ffffff')}
    {f('M402 30H478V200H402Z', C.coral)}{line('M412 42H468V104H412ZM412 116H468V188H412Z')}<circle cx="410" cy="120" r="4" className="f" fill={C.sun} />
    {f('M168 62H296V70H168Z', C.oak)}{[[176, 30, C.sea], [189, 36, C.coral], [202, 26, C.sun], [218, 34, C.leaf], [232, 30, '#8d6fc4']].map(([x, y, c]) => <g key={x}>{f(`M${x} ${y}h11v${62 - +y}h-11z`, c as string)}</g>)}{f('M262 62l-5 -20h26l-5 20z', C.brick)}<path d="M270 42Q262 26 252 24M270 42Q272 22 268 14M270 42Q280 28 290 26" className="o" style={{ strokeWidth: 4, stroke: C.leaf }} />
    {f('M176 146H346V156H176Z', C.wood)}{f('M188 156h8v46h-8zM326 156h8v46h-8z', C.wood)}{f('M302 146l3 -5h18l3 5z', C.sea)}<path d="M314 141V116" className="o" style={{ strokeWidth: 4 }} />{f('M294 118L304 88H324L334 118Z', C.sun)}
    {f('M104 106Q104 100 110 100H144Q150 100 150 106V160H104Z', C.leaf)}{f('M98 160H156V170H98Z', C.leaf)}{f('M102 170h7v32h-7zM145 170h7v32h-7z', C.oak)}{f('M206 146q-2 -22 0 -24h26q2 2 0 24z', '#ffffff')}<path d="M232 128q12 0 11 8t-12 6" className="o" style={{ strokeWidth: 3 }} /></Around>,
  <Around>{tag(74, 76, 'la fenêtre', 'f', -4)}{tag(440, 78, 'la porte', 'f', 3)}{tag(232, 76, 'le livre', 'm')}{tag(127, 132, 'la chaise', 'f', -3)}{tag(262, 176, 'la table', 'f')}{tag(352, 104, 'la lampe', 'f', 4)}</Around>,
);
