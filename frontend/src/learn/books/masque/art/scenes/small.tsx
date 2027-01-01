// The pictures of the scenes: 600 wide, from -60 to 250, the ground at 236. Above 34, a computer shows nothing: the hem of the page is there.
import type { ReactNode } from 'react';
import { At, bars, C, Clip, dots, L, Magpie, O, P, S } from '../kit';
import { Tag } from '../letters';
import { FatouFigure, OliveFigure } from '../people';
import { Bench, Confession, Dancer, Diary, Jam, SoreFeet, Waiting, Presented, Quay, Slip, Smoking } from './small2';

/** Somebody stands behind a door that is ajar: a shadow, and no head. */
export const Shadow = () => (
  <svg viewBox="-90 8 560 184" preserveAspectRatio="xMidYMid slice" className="mq-shadow" aria-hidden="true">
    <P d="M-200 -20H700V210H-200Z" f="p" /><P d={bars(-184, -20, 860, 172, 24, 11)} f="#241133" /><P d="M-200 152H700V210H-200Z" f="n" /><P d="M-200 148H700V153H-200Z" f="q" />
    {/* The light comes through the door, and goes over the floor and the wall */}
    <P d="M252 -20H330V152H252Z" f="l" /><P d="M252 152H330L262 210H60Z" f="x" /><P d="M252 -20H330V152H252Z" f="i" o={0.35} />
    <P d="M330 -20L372 -20V176L330 152Z" f="w" /><P d="M338 10L364 4V74L338 72ZM338 86L364 90V150L338 138Z" f="r" /><O x={341} y={80} r={3.500} f="l" /><P d="M246 -20H254V152H246ZM326 -20H333V152H326Z" f="d" />
    {/* From the shoulders to the shoes: nobody could say who it is */}
    <P d="M274 -20H306Q314 6 308 34L307 62L304 152H293L291 78H288L286 152H275L273 62L272 34Q266 6 274 -20Z" f="n" /><P d="M308 -6L320 30L314 62L309 60L312 34L303 14Z" f="n" /><P d="M275 152H286L196 210H150ZM293 152H304L246 210H206Z" f="n" o={0.75} />
    {/* What it carries: a label, on its thread */}
    <L d="M312 60L309 72" s="r" w={1.600} /><g transform="translate(309 72) rotate(8)"><S d="M-9 7L-3.500 0H3.500L9 7V26H-9Z" f="i" sh={1.500} /><O x={0} y={5} r={1.6} f="r" /></g>
    {/* And the places where labels were */}
    {[36, 100, 164].map((x, i) => <g key={x}><S d={`M${x - 24} 24H${x + 24}V92H${x - 24}Z`} f="x" /><P d={`M${x - 18} 30H${x + 18}V86H${x - 18}Z`} f={['w', 'y', 'v'][i]} /><P d={['M18 86Q20 62 36 60Q52 62 54 86ZM36 40a9 10 0 1 0 .1 0Z', 'M82 74L94 52L102 64L108 58L118 74V86H82Z', 'M164 40Q180 40 178 58Q176 74 164 82Q152 74 150 58Q148 40 164 40Z'][i]} f={['b', 'z', 'h'][i]} /><L d={`M${x} 92V98`} s="r" w={1.4} />{i !== 1 && <S d={`M${x - 11} 100H${x + 11}V111H${x - 11}Z`} f="i" sh={1.500} />}</g>)}
  </svg>
);
/** A coat on its hook. */
const Hung = ({ x, f, g, y = 62, h = 92 }: { x: number; f: string; g: string; y?: number; h?: number }) => <At x={x} y={y}><path d="M0 -10V-3M-15 6Q0 -8 15 6" fill="none" stroke={C.l} strokeWidth="2.200" /><S d={`M-9 2Q0 8 9 2L21 10L25 ${h * 0.72}L18 ${h * 0.74}L18 ${h}H-18L-18 ${h * 0.74}L-25 ${h * 0.72}L-21 10Z`} f={f} /><P d={`M0 5Q5 5 9 2L21 10L25 ${h * 0.72}L18 ${h * 0.74}V${h}H0Z`} f={g} /><O x={-4} y={h * 0.36} r={1.8} f="l" /><O x={-4} y={h * 0.54} r={1.8} f="l" /></At>;
const Cat = ({ x, y }: { x: number; y: number }) => <At x={x} y={y}><path d="M14 -4Q36 -4 32 -24Q31 -32 38 -34" fill="none" stroke={C.n} strokeWidth="5.500" strokeLinecap="round" /><S d="M-14 0Q-20 -30 -4 -36Q14 -34 18 0Z" f="n" sh={0} /><P d="M-18 -44L-17 -58L-8 -51H-1L8 -58L9 -44Q9 -31 -4.500 -31Q-18 -31 -18 -44Z" f="n" /><O x={-9.5} y={-43} r={2.4} ry={3} f="l" /><O x={0.5} y={-43} r={2.4} ry={3} f="l" /><P d="M-6.500 -38H-2.500L-4.500 -35.500Z" f="h" /></At>;
const Door = () => (
  <>
    <P d="M-10 -70H610V260H-10Z" f="w" /><P d={bars(-6, -70, 620, 310, 26, 12)} f="#7a1246" /><P d={dots(6, -39, 600, 268, 52, 2.4)} f="r" />
    {/* The street door, open on the night */}
    <S d="M22 236V80A62 62 0 0 1 146 80V236Z" f="n" /><P d="M32 236V82A52 52 0 0 1 136 82V236Z" f="y" /><O x={106} y={70} r={13} f="i" /><P d="M32 176L52 168V150L66 140L80 150V166L98 172V158H118V176H136V236H32Z" f="p" /><P d="M58 156H66V164H58ZM102 164H108V171H102Z" f="l" /><P d="M136 236V84L166 96V244Z" f="q" /><O x={157} y={170} r={3} f="l" />
    {/* The coats */}
    <P d="M300 40H600V48H300Z" f="x" /><Hung x={326} y={66} f="k" g="#b3986c" /><Hung x={372} y={66} f="r" g="w" h={104} /><Hung x={418} y={66} f="z" g="y" h={98} /><Hung x={556} y={66} f="x" g="d" h={100} /><Hung x={600} y={66} f="h" g="r" />
    <S d="M392 4H512V26H392Z" f="i" /><Tag t="VESTIAIRE" x={452} y={8.5} h={13} f={C.w} />
    <At x={486} y={226} s={0.5}><FatouFigure mood="smile" l={[[-58, -204], [-66, -170]]} lh="flat" r={[[56, -196], [44, -166]]} rh="flat" /></At>
    <At x={228} y={239} s={0.515}><OliveFigure mood="oh" apron l={[[-52, -196], [-30, -214]]} lh="flat" r={[[46, -188], [44, -150]]} rh="hold"><path d="M34 -138Q46 -154 58 -138" fill="none" stroke={C.d} strokeWidth="5" /><S d="M12 -138H80V-84H12Z" f="h" sh={3} /><P d="M12 -98H80V-84H12Z" f="r" /><P d="M22 -138H29V-84H22ZM63 -138H70V-84H63Z" f="w" /><S d="M35 -128L55 -131L57 -114L37 -111Z" f="i" sh={1} /></OliveFigure></At>
    {/* The pillow, under her arm */}
    <At x={199} y={135} r={-14} s={0.77}><S d="M-26 -14Q-12 -10 0 -11Q12 -10 26 -14Q23 0 26 14Q12 11 0 12Q-12 11 -26 14Q-23 0 -26 -14Z" f="i" /><Clip d="M-26 -14Q-12 -10 0 -11Q12 -10 26 -14Q23 0 26 14Q12 11 0 12Q-12 11 -26 14Q-23 0 -26 -14Z"><P d={bars(-26, -16, 52, 34, 9, 3)} f="z" /></Clip></At>
    {/* The counter, its bell, its tickets */}
    <S d="M360 158H610V170H360Z" f="x" /><P d="M360 158H610V161H360Z" f="l" /><S d="M370 170H610V260H370Z" f="p" sh={0} /><P d={bars(378, 178, 220, 60, 44, 32)} f="q" />
    <S d="M392 156Q392 142 404 142Q416 142 416 156Z" f="l" sh={1} /><O x={404} y={141} r={2.500} f="d" />{[7, 8, 9].map((n, i) => <At key={n} x={540 + i * 20} y={150} r={(i - 1) * 6}><S d="M-8 -11H8V8H-8Z" f="i" sh={1.500} /><Tag t={String(n)} x={0} y={-7} h={11} f={C.r} /></At>)}
    <Magpie x={330} y={41} s={0.5} holds={<><P d="M-20 0H-2V20H-20Z" f="i" /><Tag t="3" x={-11} y={4} h={12} f={C.r} /></>} />
    <P d="M-10 236H610V260H-10Z" f="n" /><Cat x={302} y={240} />
  </>
);
export const SMALL: Record<string, () => ReactNode> = { porte: Door, slip: Slip, jam: Jam, invites: Presented, agenda: Diary, danse: SoreFeet, attente: Waiting, danseur: Dancer, smoking: Smoking, quai: Quay, banc: Bench, aveux: Confession };
export const Small = ({ id }: { id: string }) => { const D = SMALL[id]; return <svg viewBox="0 -60 600 310" preserveAspectRatio="xMidYMax slice" className="mq-small" aria-hidden="true">{D && <D />}</svg>; };
