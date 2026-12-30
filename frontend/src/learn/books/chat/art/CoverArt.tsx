// The cover: cut paper on yellow cloth. Filou looks over the question mark; each
// quarter of the book that is finished puts a flag on the string, and the four of them
// put a party hat on his head.
import { memo } from 'react';
import { CatHead, CatSit } from './cat';
import { Balloon, C, Cut, Flower, Paw } from './kit';
import { Doll } from './people';

const W = 305.5, H = 431;
const FLAGS = [[44, 34, C.red], [112, 45, C.green], [184, 46, C.blue], [254, 36, C.rose]] as const;

const Glass = () => <g transform="rotate(-24)"><path d="M-3.5 12H3.5V34H-3.5Z" fill={C.brown} /><circle r="13" fill="#d8f0f8" opacity=".75" /><circle r="13" fill="none" stroke={C.ink} strokeWidth="4.5" /><path d="M-7 -4Q-4 -9 2 -9" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" /></g>;

export const CoverArt = memo(function CoverArt({ won }: { won: boolean[] }) {
  const all = FLAGS.every((_, i) => won[i]);
  return (
    <svg className="bk-cover-art kd-cover" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
      <g fill="#fff" opacity=".2">{[[34, 214, 20], [36, 300, -16], [150, 262, 30], [262, 118, 16], [286, 330, 12]].map(([x, y, t]) => <Paw key={x} x={x} y={y} s={1.1} turn={t} fill="#fff" />)}</g>
      <path d="M-4 16Q80 52 153 47T310 16" fill="none" stroke={C.ink} strokeWidth="1.6" opacity=".7" />
      {FLAGS.map(([x, y, ink], i) => <path key={x} d={`M${x - 17} ${y - 4}L${x + 17} ${y - 1 + (i < 2 ? 3 : -5)}L${x + 1} ${y + 27}Z`} fill={won[i] ? ink : C.cream} opacity={won[i] ? 1 : 0.62} strokeLinejoin="round" />)}
      <Cut text="OÙ EST" x={W / 2 + 3} y={92} size={56} middle inks={[C.red, C.blue, C.violet, C.green, C.orange]} seed={9} depth={3} />
      <Cut text="LE CHAT" x={W / 2 + 3} y={162} size={52} middle inks={[C.teal, C.red, C.rose, C.blue, C.violet, C.green]} seed={21} depth={3} />
      <path d={`M-4 372Q80 338 170 352T310 340V${H + 4}H-4Z`} fill={C.leaf} /><path d={`M-4 392Q110 366 310 384V${H + 4}H-4Z`} fill={C.green} />
      <g transform="translate(216 262) scale(.98)"><CatSit mood="happy" hat={all} paw /></g>
      <Cut text="?" x={210} y={246} size={136} middle inks={[C.red]} thick={27} seed={2} depth={5} />
      <Balloon x={282} y={266} s={0.8} string={30} />
      <Doll who="amina" x={78} y={404} s={0.98} right={[66, 150]} left={[24, 10]} mood="wow" legs="walk" hold={<Glass />} />
      <Flower x={132} y={398} /><Flower x={286} y={400} fill={C.white} /><Flower x={24} y={406} fill={C.rose} s={0.9} />
      <text x={W / 2} y={419} textAnchor="middle" className="kd-cover-line" fill={C.white}>Mon premier livre de français</text>
    </svg>
  );
});

export const SpineArt = memo(function SpineArt() {
  return (
    <svg className="bk-cover-art" viewBox="0 0 46 431" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 0H46V22H0Z" fill={C.red} /><path d="M0 26H46V31H0Z" fill={C.blue} />
      <g transform="translate(34 48) rotate(90)"><Cut text="OÙ EST LE CHAT ?" x={0} y={0} size={23} inks={[C.red, C.blue, C.violet, C.green, C.ink]} thick={24} gap={10} seed={7} /></g>
      <path d="M0 346H46V431H0Z" fill={C.green} /><g transform="translate(23 386) scale(.56)"><CatHead mood="happy" /></g>
    </svg>
  );
});
