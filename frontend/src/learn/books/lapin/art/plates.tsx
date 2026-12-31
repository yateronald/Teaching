// The big opening pictures, on 300 × 300. In each of them several expressions of the chapter
// are drawn word for word: SPOTS says where, for the game that looks for them.
import type { ReactNode } from 'react';
import { Cat, Donkey, Flea, Hen, Horse, Rabbit, Roach, Rooster, Sheep, WolfHead } from './animals';
import { p12, p13, p15, p16, p17, p18 } from './draw/c02';
import { Heart, p21, p22, p26, p27, p30 } from './draw/c03';
import { p31, p34, p35, p36, p37 } from './draw/c04';
import { p41, p42, p43, p47, p48, p49 } from './draw/c05';
import { Mouse, p60 } from './draw/c06';
import { p61, p62, p63, p64, p66, p67, p70 } from './draw/c07';
import { p72, p73, p78, p80 } from './draw/c08';
import { p81, p83, p85, p88 } from './draw/c09';
import { p92, p94, p95, p98, p99 } from './draw/c10';
import { Cake, Jar } from './food';
import { At, Bg, Dots, F, Floor, L, O, S, Under } from './ink';
import { Shirt, Shoe, Star } from './more';
import { CAST, Head, Person } from './people';
import { Bistro, Bottle, Candle, Case, Chair, Clock, Cloud, Fork, Glass, Hill, House, Knife, Palm, Plate, Sofa, Sun } from './things';

/** x, y, width, height. */
export type Spots = Record<string, [number, number, number, number]>;

const Animaux = () => (
  <At thin={1.5}>
    <Bg f="bl" /><At x={270} y={26}><Sun r={13} /></At><At x={112} y={24} s={0.42}><Cloud /></At>
    <Hill x={40} y={100} w={330} h={34} f="b" /><Hill x={300} y={104} w={330} h={26} f="b" /><S d="M-900 96Q60 86 150 98T1200 96V1200H-900Z" f="b" />
    <At x={42} y={98} s={0.62}><House w={70} h={48} f="p" roof="a" /></At><At x={42} y={48} s={0.46}><Hen teeth open /></At>
    <At x={136} y={98} s={0.56}><Horse f="p" mane="a" /></At><Person who="mamie" x={129} y={48} s={0.36} lf={[-10, 42, 1]} rf={[22, 42, -1]} rh={[44, -70, -1]} rg="point" lh={[40, -18, -1]} mood="shout" wears={{ wear: undefined, bot: 'k', top: 'a' }} />
    <Person who="marc" x={206} y={71} s={0.42} rh={[44, -44, -1]} rg="open" lf={[-20, 64, 1]} rf={[22, 66, -1]} t={1} mood="smile" /><At x={240} y={98} s={0.42}><Sheep t={-1} /></At><At x={272} y={96} s={0.42}><Sheep t={-1} /></At>
    <S d="M-900 192Q60 182 150 194T1200 190V1200H-900Z" f="p" /><Dots d="M-300 202Q60 192 150 204T600 200V216H-300Z" f="b" r={1} g={4} />
    <At x={50} y={196} s={0.62}><Sofa w={70} f="a" /></At><At x={46} y={172} s={0.72} r={-6}><Roach /></At><g className="xp-bob"><At x={44} y={128} s={0.4}><Cloud f="g" /></At></g><L d="M32 136l-3 8M44 137l-3 8M56 136l-3 8" />
    <At x={128} y={194} s={0.46}><Rooster /></At><At x={196} y={194} s={0.5}><Donkey /></At><Person who="zoe" x={164} y={142} s={0.34} lean={16} lf={[-42, 26, -1]} rf={[44, 30, -1]} toe={[70, -20]} lh={[-40, -62, 1]} lg="open" rh={[48, -58, -1]} rg="open" mood="laugh" t={1} wears={{ top: 'a', bot: 'k' }} />
    <Person who="tom" x={258} y={158} s={0.55} mood="worry" t={-0.7} rh={[24, 6, -1]} wears={{ top: 'a', bot: 'k' }} /><At x={281} y={116} s={0.42} flip><Flea f="b" /></At>
    <S d="M-900 262H1200V1200H-900Z" f="b" />
    <At x={36} y={292} s={0.78}><Cat f="a" mood="smile" /></At><path d="M52 246Q74 236 76 254T88 262" stroke="var(--xk)" strokeWidth="9" /><path d="M52 246Q74 236 76 254T88 262" stroke="var(--xc)" strokeWidth="5" />
    <At x={150} y={292} s={0.86}><Bistro w={40} h={52} f="p" cloth={20} /></At><At x={197} y={292} flip s={0.8}><Chair f="a" h={36} /></At><At x={104} y={292} s={0.8}><Chair f="a" h={36} /></At><At x={195} y={262} flip s={0.6}><Rabbit mood="sly" bow="a" /></At><At x={150} y={247} s={0.66}><Candle /></At><At x={130} y={247} s={0.54}><Glass full={false} /></At><At x={169} y={247} s={0.54}><Glass full={false} /></At>
    <Person who="marc" x={262} y={274} s={0.6} bust head={<At s={1.06}><WolfHead open t={-1} /></At>} lh={[-36, -20, 1]} rh={[40, -18, -1]} holdL={<At x={-36} y={-8} s={0.8}><Fork /></At>} hold={<At x={40} y={-6} s={0.8}><Knife /></At>} />
    <S d="M224 272H420V400H224Z" f="p" /><At x={262} y={279}><Plate r={26}><O y={-11} r={12} ry={8} f="m" /></Plate></At>
  </At>
);

/** A little scene of the chapter, put on a floor: `y` is its ground, `w` its width there. */
const Scene = ({ x, y, w, children }: { x: number; y: number; w: number; children: ReactNode }) => <At x={x} y={y - (205 * w) / 300} s={w / 300}>{children}</At>;

const Table = () => (
  <At thin={1.5}>
    <Bg f="a" /><S d="M8 -400H292V600H8Z" f="bl" /><F d="M14 -400H286V600H14Z" f="bl" /><Dots d="M14 -400H40V600H14Z" f="b" r={1} g={4} />
    <L d="M200 -400V-6" /><At x={36} y={98} s={0.5}><Jar f="b" /></At><At x={62} y={98} s={0.42}><Jar f="r" /></At>
    <Scene x={76} y={98} w={124}>{p15()}</Scene><Scene x={184} y={98} w={104}>{p16()}</Scene>
    <S d="M8 98H292V107H8Z" f="m" />
    <Scene x={12} y={196} w={142}>{p18()}</Scene><Scene x={168} y={196} w={118}>{p13()}</Scene>
    <S d="M8 196H292V205H8Z" f="m" />
    <Scene x={16} y={294} w={138}>{p12()}</Scene><Scene x={162} y={294} w={128}>{p17()}</Scene>
    <S d="M8 294H292V303H8Z" f="m" />
  </At>
);

/** The waiting room of a very busy doctor. */
const Corps = () => (
  <At thin={1.5}>
    <Bg f="al" /><Dots d="M-300 -300H600V28H-300Z" f="p" r={1.6} g={7} />
    <S d="M-900 118H1200V134H-900Z" f="a" /><F d="M-900 136H1200V600H-900Z" f="bl" />
    <Scene x={-4} y={118} w={120}>{p30()}</Scene><Scene x={116} y={118} w={122}>{p21()}</Scene>
    <At x={207} y={118} s={0.52}><Person who="awa" y={-66} lh={[-46, -22, 1]} rh={[24, -6, -1]} back="r" t={-0.8} mood="laugh" lg="flat" wears={{ wear: 'coat', pat: undefined, top: 'p', bot: 'a' }} /></At>
    <S d="M116 156H164V214H116Z" f="p" /><g className="mt-poster" fill="var(--xk)" textAnchor="middle"><text x="140" y="180" fontSize="20">E</text><text x="140" y="194" fontSize="12">F P</text><text x="140" y="205" fontSize="8">T O Z L</text></g>
    <S d="M-900 284H1200V900H-900Z" f="a" />
    <Scene x={0} y={284} w={146}>{p26()}</Scene><Scene x={186} y={284} w={128}>{p22()}</Scene>
    <At x={172} y={284} s={0.54}><Person who="nora" y={-66} rh={[34, -40, -1]} rg="flat" lh={[-22, 4, 1]} mood="smile" t={0.9} up={-1} wears={{ top: 'p', wrap: 'b' }} hold={<At x={38} y={-46} s={0.62}><Heart f="r" /></At>} /></At>
    <Scene x={210} y={118} w={104}>{p27()}</Scene><At x={250} y={172}><Clock r={15} h={10} m={10} /></At>
  </At>
);

/** The big wardrobe: people live in it. */
const Habits = () => (
  <At thin={1.5}>
    <Bg f="al" /><Dots d="M-300 -300H600V150H-300Z" f="p" r={1.6} g={8} /><Floor y={280} f="b" />
    <S d="M44 60L4 44V300L44 284Z" f="a" /><S d="M256 60L296 44V300L256 284Z" f="a" /><L d="M37 176l-7 1M263 176l7 1" w={5} />
    <S d="M44 60H256V284H44Z" f="bl" /><Dots d="M44 60H58V284H44Z" f="k" r={0.8} g={4} />
    <S d="M36 48H264V60H36Z" f="a" />
    <Scene x={58} y={48} w={78}>{p37()}</Scene><At x={184} y={48} s={0.72}><Case f="b" /></At><At x={228} y={48} s={0.5}><Case f="p" /></At>
    <L d="M44 72H256" w={5} />{([[66, 'p'], [94, 'b'], [122, 'a']] as const).map(([x, f]) => <At key={x} x={x} y={74} s={0.6}><Shirt f={f} /></At>)}
    <Scene x={112} y={170} w={92}>{p31()}</Scene><Scene x={168} y={170} w={110}>{p34()}</Scene>
    <At x={66} y={170} s={0.44}><Shoe f="a" /></At><At x={96} y={170} s={0.44}><Shoe f="b" /></At>
    <S d="M44 170H256V179H44Z" f="a" />
    <Scene x={26} y={280} w={132}>{p35()}</Scene><Scene x={136} y={280} w={128}>{p36()}</Scene>
  </At>
);

const Ciel = () => (
  <At thin={1.5}>
    <Bg f="al" />
    <S d="M150 -400H1200V130Q220 90 170 40Q146 10 150 -400Z" f="a" /><Scene x={176} y={92} w={124}>{p43()}</Scene>{([[176, 18, 6], [282, 14, 7], [288, 74, 5], [196, 66, 4]] as const).map(([x, y, r]) => <At key={x} x={x} y={y}><Star r={r} f="p" /></At>)}
    <S d="M-900 104Q70 90 170 106T1200 112V1200H-900Z" f="bl" /><Scene x={2} y={106} w={138}>{p41()}</Scene>
    <S d="M-20 9Q6 22 22 12Q44 24 62 12Q86 24 104 12Q124 24 142 10Q156 -4 140 -14V-400H-20Z" f="k" o={0} />
    <S d="M-900 196Q70 182 150 196T1200 190V1200H-900Z" f="p" /><Scene x={-2} y={196} w={132}>{p48()}</Scene><Scene x={150} y={198} w={140}>{p49()}</Scene>
    <S d="M-900 286Q70 276 150 288T1200 282V1200H-900Z" f="b" /><Scene x={14} y={290} w={122}>{p42()}</Scene>
    <S d="M186 276Q204 268 222 274T258 274T294 274T1200 274V900H214Q210 300 186 276Z" f="a" /><L d="M236 292q8 -5 16 0t16 0" w={3} l="p" /><Scene x={132} y={294} w={128}>{p47()}</Scene>
  </At>
);

/** A street where every house has its colour, and its mood. */
const Front = ({ n, x, w, top, roof = 26, children }: { n: number; x: number; w: number; top: number; roof?: number; children: ReactNode }) => (
  <g className={`xp-n${n}`}>
    <S d={`M${x} 218V${top}H${x + w}V218Z`} f="b" /><S d={`M${x - 3} ${top}L${x + w / 2} ${top - roof}L${x + w + 3} ${top}Z`} f="a" />
    <S d={`M${x + w / 2 - 19} ${top + 12}h38v46h-38Z`} f="bl" /><g transform={`translate(${x + w / 2} ${top + 36})`}>{children}</g><S d={`M${x + w / 2 - 22} ${top + 56}h44v7h-44Z`} f="p" />
    {top < 130 && <><S d={`M${x + 7} ${top + 74}h14v18h-14Z`} f="p" /><S d={`M${x + w - 21} ${top + 74}h14v18h-14Z`} f="p" /></>}<S d={`M${x + w / 2 - 9} 218v-32h18v32Z`} f="a" />
  </g>
);
const Couleurs = () => (
  <At thin={1.5}>
    <Bg f="bl" /><At x={26} y={26}><Sun r={13} /></At><At x={206} y={18} s={0.42}><Cloud /></At><At x={270} y={34} s={0.34}><Cloud /></At>
    <Front n={57} x={-2} w={50} top={112}><At y={22} s={0.42}><Palm f="a" sleeve="a" /></At></Front>
    <Front n={53} x={52} w={46} top={78} roof={34}><At s={0.7}><Head look={{ ...CAST.marc, s: 'b' }} mood="laugh" t={0.4} /></At></Front>
    <Front n={54} x={102} w={44} top={104}><At s={0.7}><Head look={{ ...CAST.papi, s: 'b' }} mood="angry" t={-0.4} /></At></Front>
    <Front n={56} x={150} w={48} top={70} roof={30}><At s={0.7}><Head look={{ ...CAST.awa, wrap: 'a' }} mood="smile" t={0.2} /></At></Front>
    <Front n={55} x={202} w={46} top={98}><At s={0.7}><Head look={{ ...CAST.hugo, s: 'b', hc: 'a' }} mood="oh" t={0.4} /></At></Front>
    <Front n={59} x={252} w={50} top={86} roof={32}><At s={0.7}><Head look={{ ...CAST.lea, s: 'b' }} mood="sulk" t={-0.5} /></At></Front>
    <S d="M-900 218H1200V1200H-900Z" f="p" /><S d="M-900 226H1200V238H-900Z" f="b" /><F d="M-900 239H1200V1200H-900Z" f="al" />
    <Scene x={40} y={290} w={188}>{p60()}</Scene><g className="xp-n55"><At x={266} y={288} s={0.7} flip><Mouse f="b" /></At></g>
  </At>
);

/** A doll’s house, open at the front. */
const Room = ({ x, y, w = 140, f, children }: { x: number; y: number; w?: number; f: string; children: ReactNode }) => <><S d={`M${x} ${y - 76}H${x + w}V${y}H${x}Z`} f={f} o={0} /><Scene x={x + 15} y={y} w={110}>{children}</Scene></>;
const Maison = () => (
  <At thin={1.5}>
    <Bg f="b" /><At x={30} y={20} s={0.44}><Cloud /></At><At x={274} y={16} s={0.38}><Cloud /></At>
    <S d="M200 20V-20H224V38Z" f="p" /><S d="M2 54L150 -34L298 54Z" f="a" /><S d="M96 52V14Q96 -2 112 -2H188Q204 -2 204 14V52Z" f="bl" /><Scene x={111} y={51} w={72}>{p63()}</Scene>
    <S d="M6 52H294V287H6Z" f="p" />
    <Room x={9} y={130} f="al">{p66()}</Room><Room x={151} y={130} f="bl">{p67()}</Room>
    <Room x={9} y={208} f="bl">{p61()}</Room><Room x={151} y={208} f="al">{p70()}</Room>
    <Room x={9} y={286} f="al">{p62()}</Room><Room x={151} y={286} f="bl">{p64()}</Room>
    <S d="M-900 287H1200V1200H-900Z" f="a" />
  </At>
);

/** A square in a town, on a Monday morning. */
const Travail = () => (
  <At thin={1.5}>
    <Bg f="al" /><At x={40} y={26} s={0.42}><Cloud /></At>
    <S d="M-20 196V96H22V72H58V112H96V84H126V130H150V196Z" f="bl" /><L d="M-8 112H10M-8 126H10M32 88H48M32 102H48M106 100H118M106 114H118" w={2.4} />
    <Scene x={4} y={86} w={136}>{p80()}</Scene><S d="M46 86H98V196H46Z" f="b" /><S d="M42 80H102V88H42Z" f="p" /><L d="M56 102H88M56 118H88M56 134H88" w={3} l="p" />
    <Scene x={96} y={196} w={226}>{p78()}</Scene>
    <S d="M-900 196H1200V1200H-900Z" f="b" /><F d="M-900 198H1200V206H-900Z" f="p" /><L d="M-900 207H1200" w={2.4} />
    <Scene x={-6} y={262} w={148}>{p72()}</Scene><Under x={214} y={292} r={56} /><Scene x={104} y={292} w={196}>{p73()}</Scene>
  </At>
);
/** One big clock, and the people who live in it. */
const Temps = () => (
  <At thin={1.5}>
    <Bg f="b" /><O x={150} y={150} r={143} f="k" /><O x={150} y={150} r={134} f="p" /><O x={150} y={150} r={122} f="al" w={2.4} />
    <L d={Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6, r = i % 3 ? 126 : 124; return `M${(150 + r * Math.cos(a)).toFixed(1)} ${(150 + r * Math.sin(a)).toFixed(1)}L${(150 + 132 * Math.cos(a)).toFixed(1)} ${(150 + 132 * Math.sin(a)).toFixed(1)}`; }).join('')} w={5} />
    <Dots d="M150 150L150 28A122 122 0 0 1 233 239Z" f="a" r={1.1} g={6} />
    <L d="M150 154L112 110" w={9} l="a" /><L d="M150 154L200 118" w={7} l="a" /><O x={150} y={154} r={8} f="b" />
    <Scene x={92} y={106} w={128}>{p88()}</Scene><Scene x={178} y={210} w={118}>{p83()}</Scene><Scene x={2} y={210} w={118}>{p85()}</Scene><Scene x={76} y={290} w={142}>{p81()}</Scene>
  </At>
);
/** Everybody in the garden, for the photograph. */
const Gens = () => (
  <At thin={1.5}>
    <Bg f="b" /><L d="M-10 14Q70 50 150 22T310 18" w={3} />{([[24, 27, 0], [62, 34, 1], [104, 32, 2], [146, 23, 0], [190, 16, 1], [232, 14, 2], [274, 16, 0]] as const).map(([x, y, i]) => <S key={x} d={`M${x - 11} ${y - 2}L${x + 11} ${y - 2}L${x} ${y + 22}Z`} f={['a', 'p', 'v'][i]} w={2.4} />)}
    <S d="M-60 200Q60 158 150 172T360 190V1200H-60Z" f="bl" />
    <Scene x={-4} y={186} w={156}>{p95()}</Scene><Scene x={144} y={184} w={160}>{p94()}</Scene>
    <F d="M-900 262H1200V1200H-900Z" f="a" /><L d="M-900 262H1200" />
    <Scene x={-30} y={290} w={150}>{p98()}</Scene><Scene x={196} y={290} w={150}>{p92()}</Scene><Scene x={82} y={293} w={158}>{p99()}</Scene>
  </At>
);
/** The empty chair of the cover is not empty any more. */
const Cent = () => (
  <At thin={1.5}>
    <Bg f="bl" /><Dots d="M150 120m-120 0a120 120 0 1 0 240 0a120 120 0 1 0 -240 0" f="b" r={1.2} g={6} />
    
    <At x={20} y={186} s={0.86}><Person who="omar" y={-40} bust lh={[-24, -2, 1]} rh={[24, -2, -1]} mood="laugh" t={0.8} /></At><At x={72} y={186} s={0.86}><Person who="mamie" y={-40} bust lh={[-24, -2, 1]} rh={[20, -2, -1]} mood="smile" t={0.6} /></At>
    <At x={236} y={186} s={0.86}><Person who="awa" y={-40} bust lh={[-20, -2, 1]} rh={[24, -2, -1]} mood="laugh" t={-0.6} /></At><At x={284} y={186} s={0.86}><Person who="hugo" y={-40} bust lh={[-24, -2, 1]} rh={[24, -2, -1]} mood="smile" t={-0.8} /></At>
    <At x={150} y={200} s={1.44}><Rabbit mood="sly" bow="a" /></At><At x={108} y={186} s={0.8}><Hen f="p" /></At><At x={200} y={186} s={0.84}><Cat f="b" mood="calm" /></At>
    <S d="M-20 178H320V190Q306 206 292 190Q278 206 264 190Q250 206 236 190Q222 206 208 190Q194 206 180 190Q166 206 152 190Q138 206 124 190Q110 206 96 190Q82 206 68 190Q54 206 40 190Q26 206 12 190Q-2 206 -20 190Z" f="p" /><F d="M-900 239H1200V1200H-900Z" f="a" /><L d="M-900 239H1200" />
    <S d="M-20 190V262H320V190Q306 206 292 190Q278 206 264 190Q250 206 236 190Q222 206 208 190Q194 206 180 190Q166 206 152 190Q138 206 124 190Q110 206 96 190Q82 206 68 190Q54 206 40 190Q26 206 12 190Q-2 206 -20 190Z" f="b" />
    <At x={150} y={182} s={0.62}><Cake /></At><At x={106} y={182} s={0.7}><Candle /></At><At x={194} y={182} s={0.7}><Candle /></At><At x={50} y={184} s={0.62}><Bottle f="a" /></At><At x={24} y={184} s={0.62}><Glass /></At><At x={80} y={184} s={0.62}><Glass /></At><At x={224} y={184} s={0.62}><Glass /></At><At x={250} y={184} s={0.62}><Bottle f="k" /></At><At x={278} y={184} s={0.62}><Glass /></At>
    <At x={60} y={294} s={0.62}><Rooster f="p" /></At><At x={232} y={294} s={0.62}><Sheep /></At>
  </At>
);
export const PLATES: Record<string, () => ReactNode> = { animaux: Animaux, table: Table, corps: Corps, habits: Habits, ciel: Ciel, couleurs: Couleurs, maison: Maison, travail: Travail, temps: Temps, gens: Gens, cent: Cent };
export const SPOTS: Record<string, Spots> = {
  maison: { a: [96, 0, 108, 52], b: [8, 54, 142, 76], c: [150, 54, 142, 76], d: [8, 132, 142, 76], e: [150, 132, 142, 76], f: [8, 210, 142, 78], g: [150, 210, 142, 78] },
  animaux: { a: [14, 0, 56, 68], b: [186, 26, 110, 76], c: [4, 112, 92, 88], d: [98, 4, 78, 98], e: [232, 104, 64, 92], f: [2, 212, 80, 86], g: [84, 208, 132, 90], h: [220, 206, 80, 94], i: [100, 106, 128, 92] },
};
