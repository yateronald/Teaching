// Chapter 1. Behind the twelve masks: what the French word really says. 240 by 260, the ground
// at 222; the paper of the truth is mint, and nothing else in the book is.
import type { ReactNode } from 'react';
import { Folk, FolkHead } from '../folk';
import { At, bars, C, Clip, dots, L, O, P, S, scallop, star, Sym } from '../kit';
import { Tag } from '../letters';

const Wall = ({ f = 'ml', g = 'md', y = 222 }: { f?: string; g?: string; y?: number }) => <><P d="M-20 -20H260V280H-20Z" f={f} /><S d={`M-20 ${y}H260V290H-20Z`} f={g} sh={0} /></>;
/** Elle habite actuellement à Lyon: at this moment. */
const Now = () => (
  <>
    <P d="M-20 -20H260V280H-20Z" f="ml" /><P d="M20 8H220V240H20Z" f="m" /><P d={bars(20, 8, 200, 232, 200, 0)} f="md" /><P d="M20 132H220V139H20ZM20 8H220V16H20Z" f="md" o={0.35} />
    <S d="M60 148H180V232H60Z" f="i" /><P d="M68 156H172V232H68Z" f="p" /><P d="M119 156H121V180H119Z" f="i" />
    <Clip d="M68 156H172V226H68Z"><At x={120} y={300} s={0.46}><Folk skin="b" hair="bun" hc="n" look="smile" top="h" l={[[-50, -196], [-46, -162]]} r={[[56, -214], [72, -250]]} rh="open" /></At></Clip>
    <S d="M38 148H62V232H38ZM178 148H202V232H178Z" f="md" /><P d={`${Array.from({ length: 9 }, (_, i) => `M42 ${154 + i * 8.5}H58V${157 + i * 8.5}H42ZM182 ${154 + i * 8.5}H198V${157 + i * 8.5}H182Z`).join('')}`} f="m" />
    <S d="M50 226H190V240H50Z" f="i" />{[74, 92, 152, 170].map((x, i) => <g key={x}><O x={x} y={219} r={7} f={i % 2 ? 'b' : 'h'} sh={1.5} /><O x={x} y={219} r={2.500} f="l" /></g>)}
    {/* The clock of the street */}
    <S d="M116 -20H124V34H116Z" f="n" /><O x={120} y={76} r={50} f="n" sh={5} /><O x={120} y={76} r={43} f="i" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={i % 3 ? 'M-1.500 -39H1.500V-33H-1.500Z' : 'M-3 -39H3V-28H-3Z'} fill={C.p} transform={`translate(120 76) rotate(${i * 30})`} />)}
    <g transform="translate(120 76) rotate(-62)"><S d="M-3 6L-2.500 -24H2.500L3 6Z" f="p" sh={1} /></g><g transform="translate(120 76) rotate(38)"><S d="M-2.500 8L-2 -34H2L2.500 8Z" f="h" sh={1} /></g><O x={120} y={76} r={5} f="h" />
  </>
);
/** Une librairie: the books are for sale. */
const Shop = () => (
  <>
    <Wall /><P d="M10 -20H230V222H10Z" f="m" /><S d="M18 34H222V222H18Z" f="md" sh={0} />
    <S d="M18 10H222V46H18Z" f="n" /><Tag t="LIBRAIRIE" x={120} y={18} h={20} f={C.i} />
    <P d="M30 92H146V190H30Z" f="l" /><P d="M30 92H146V190H30Z" f="i" o={0.45} /><P d="M158 92H210V222H158Z" f="n" /><S d="M164 98H204V176H164Z" f="l" sh={0} /><P d="M164 98H204V176H164Z" f="i" o={0.4} /><O x={201} y={188} r={3} f="l" />
    <S d="M168 118H200V136H168Z" f="h" sh={1.5} /><Tag t="OUVERT" x={184} y={123} h={8} f={C.i} /><L d="M172 118L184 106L196 118" s="n" w={1.2} />
    {/* The window */}
    <P d="M30 138H146V142H30ZM30 188H146V192H30Z" f="n" />{([[36, 14, 34, 'w'], [51, 10, 30, 'h'], [62, 16, 38, 'y'], [92, 12, 32, 'x'], [105, 15, 37, 'r'], [122, 10, 28, 'md'], [133, 9, 34, 'z']] as [number, number, number, string][]).map(([x, w, hh, f]) => <g key={x}><S d={`M${x} ${138 - hh}h${w}v${hh}h${-w}Z`} f={f} sh={0} /><P d={`M${x + 2} ${143 - hh}h${w - 4}v2h${-(w - 4)}ZM${x + 2} ${133}h${w - 4}v1.500h${-(w - 4)}Z`} f="i" /></g>)}
    {([[36, 'h', 9], [74, 'y', 12], [112, 'x', 7]] as [number, string, number][]).map(([x, f, n]) => <g key={x}><S d={`M${x} 148h26v40h-26Z`} f={f} sh={1.500} /><P d={`M${x + 5} 155h16v3h-16ZM${x + 5} 161h10v2.500h-10Z`} f="i" /><S d={`M${x + 11} 171l15 -3l3 13l-15 3Z`} f="i" sh={1.500} /><Tag t={`${n}€`.replace('€', '')} x={x + 17} y={172} h={8} f={C.r} /><path d={`M${x + 25.500} 173.500q-4 -1 -4.500 3t4.800 3M${x + 20} 175.500h4M${x + 20} 177.500h4`} fill="none" stroke={C.r} strokeWidth=".9" /></g>)}
    <S d={scallop(14, 82, 26.5, 8, 9, 50)} f="h" sh={4} /><Clip d={scallop(14, 82, 26.5, 8, 9, 50)}>{[0, 2, 4, 6].map(i => <P key={i} d={`M${14 + i * 26.500} 48h26.500v50h-26.500Z`} f="i" />)}</Clip><P d="M14 50H226V54H14Z" f="w" />
      {/* A box of second-hand books on the pavement */}
    <S d="M40 206H112V234H40Z" f="x" /><P d="M40 214H112V217H40Z" f="d" />{[44, 52, 59, 69, 78, 86, 97].map((x, i) => <S key={x} d={`M${x} ${196 + (i % 3) * 2}h7v12h-7Z`} f={['w', 'i', 'y', 'h', 'z', 'i', 'r'][i]} sh={0} />)}
  </>
);
/** Assister à un concert: to be there, and listen. */
const Concert = () => (
  <>
    <P d="M-20 -20H260V280H-20Z" f="md" /><P d="M58 -20H182L226 172H14Z" f="ml" /><P d="M88 -20H152L186 172H54Z" f="i" o={0.65} />
    <S d="M-20 160H260V186H-20Z" f="n" sh={0} /><P d="M-20 160H260V164H-20Z" f="x" />
    {/* The piano, and she who plays */}
    <S d="M100 96Q104 74 134 70Q150 44 182 46Q190 70 204 78V112H100Z" f="n" /><P d="M112 92Q120 78 140 76Q154 52 178 52Q182 74 196 82V92Z" f="q" /><P d="M96 104H206V116H96Z" f="p" /><P d="M100 104H132V109H100Z" f="i" /><P d="M112 116H118V160H112ZM190 116H196V160H190ZM154 116H159V160H154Z" f="n" />
    <P d="M52 134H86V140H52ZM56 140H60V160H56ZM78 140H82V160H78Z" f="n" /><S d="M56 136Q54 104 64 90H78Q88 108 84 128L98 130L100 158H92L88 142H60Z" f="h" /><S d="M74 94L98 106L104 102L106 106L98 113L72 106Z" f="h" sh={1.500} /><O x={106} y={104} r={3.500} f="#d79a6b" /><At x={70} y={74} s={0.62}><FolkHead skin="b" hair="bun" hc="w" look="shut" /></At>
    <g fill={C.md}>{[[126, 40, -8], [160, 28, 6], [98, 44, 4]].map(([x, y, r]) => <path key={x} d="M-4 8a5 4 -20 1 1 -.1 0ZM0 6V-14L10 -10V-5L2.500 -8V6Z" transform={`translate(${x} ${y}) rotate(${r})`} />)}</g>
    {/* The public, from behind */}
    {[26, 72, 118, 164, 210].map((x, i) => <g key={x}><At x={x} y={186} s={0.82}><FolkHead back skin="b" hair={(['long', 'curly', 'crop', 'bun', 'tail'] as const)[i]} hc={['w', 'n', 'x', 'n', 'v'][i]} /></At><S d={`M${x - 21} 232V212Q${x - 21} 202 ${x - 11} 202H${x + 11}Q${x + 21} 202 ${x + 21} 212V232Z`} f="r" /><P d={`M${x - 16} 232V213Q${x - 16} 207 ${x - 10} 207H${x + 10}Q${x + 16} 207 ${x + 16} 213V232Z`} f="h" /></g>)}
    {[3, 49, 95, 141, 187, 233].map((x, i) => <g key={x}><At x={x} y={216} s={0.94}><FolkHead back skin="b" hair={(['crop', 'bun', 'long', 'short', 'curly', 'long'] as const)[i]} hc={['n', 'p', 'n', 'q', 'p', 'n'][i]} /></At><S d={`M${x - 25} 280V246Q${x - 25} 234 ${x - 13} 234H${x + 13}Q${x + 25} 234 ${x + 25} 246V280Z`} f="w" /></g>)}
  </>
);
/** Attendre le bus: and it does not come. */
const Waiting = () => (
  <>
    <Wall /><P d="M-20 206H260V222H-20Z" f="m" /><S d="M8 120H56V206H8ZM60 90H96V206H60ZM196 104H250V206H196Z" f="m" sh={0} /><P d="M16 130H24V140H16ZM36 130H44V140H36ZM16 152H24V162H16ZM68 102H75V112H68ZM82 102H89V112H82ZM68 124H75V134H68ZM206 116H214V126H206ZM226 116H234V126H226Z" f="ml" />
    {/* The shelter */}
    <P d="M28 66H34V222H28ZM150 66H156V222H150Z" f="n" /><P d="M34 78H150V196H34Z" f="i" o={0.35} /><S d="M18 52H166V68H18Z" f="n" /><P d="M18 52H166V56H18Z" f="md" /><S d="M40 176H112V183H40Z" f="w" /><P d="M48 183H53V222H48ZM98 183H103V222H98Z" f="n" />
    {/* The spider has had the time */}
    <g fill="none" stroke={C.n} strokeWidth="1"><path d="M34 68L72 106M34 68L52 114M34 68L80 86M34 68V120M34 68H88" /><path d="M46 68Q46 74 44 77Q40 81 34 82M60 68Q60 80 53 86Q46 94 34 96M74 68Q74 88 62 95Q50 108 34 110" /></g><L d="M88 68V92" s="n" w={0.9} /><O x={88} y={95} r={3.500} f="n" />
    {/* The sign */}
    <S d="M196 34H202V222H196Z" f="n" sh={0} /><O x={199} y={34} r={23} f="h" sh={3} /><O x={199} y={34} r={17} f="i" /><Tag t="BUS" x={199} y={28} h={12} f={C.r} /><S d="M184 74H214V110H184Z" f="i" /><P d="M188 80H210V82H188ZM188 86H206V88H188ZM188 92H210V94H188ZM188 98H202V100H188Z" f="md" />
    <At x={122} y={224} s={0.56}><Folk skin="a" hair="tail" hc="x" look="sad" top="h" coat scarf="i" tilt={-8} l={[[-44, -198], [-10, -200]]} lh="hold" r={[[42, -190], [10, -184]]} rh="flat" shoe="w" /></At>
    {/* And it will be there first */}
    <At x={176} y={230}><S d="M-20 0Q-26 -14 -20 -18Q-16 -18 -16 -10Q-8 -6 16 -4L24 0Z" f="i" sh={1.500} /><L d="M-22 -17L-26 -26M-19 -17L-18 -27" s="i" w={1.600} /><O x={2} y={-13} r={12} f="x" sh={1.500} /><path d="M2 -13m-7 0a7 7 0 1 1 7 7a4 4 0 1 1 1 -8" fill="none" stroke={C.d} strokeWidth="2.200" /></At>
  </>
);
/** Rester: everybody has gone, and one person has not. */
const Staying = () => {
  const Table = ({ x, k = 1 }: { x: number; k?: number }) => <At x={x} y={226} s={k}><S d="M-26 -50H26V-44H-26Z" f="i" /><P d="M-3 -44H3V-4H-3ZM-14 -4H14V0H-14Z" f="n" /></At>;
  const Up = ({ x }: { x: number }) => <At x={x} y={176}><P d="M-14 -10L-19 -46H-16L-10 -10ZM14 -10L19 -46H16L10 -10ZM-6 -10L-8 -40H-5L-3 -10ZM6 -10L8 -40H5L3 -10Z" f="w" /><S d="M-17 -12H17V-6H-17Z" f="h" sh={1} /><P d="M-16 -6H-13V6H-16ZM13 -6H16V6H13Z" f="w" /></At>;
  return (
    <>
      <Wall /><P d="M12 14H228V222H12Z" f="m" /><P d="M22 30H146V160H22Z" f="n" /><P d="M22 30H146V160H22Z" f="p" /><O x={118} y={56} r={13} f="l" /><P d="M83 30H86V160H83ZM22 92H146V95H22Z" f="md" /><P d={star(44, 48, 4) + star(66, 70, 3) + star(102, 78, 3) + star(36, 80, 2.5) + star(60, 44, 2.5)} f="i" />
      <S d="M166 34H218V222H166Z" f="md" /><P d="M172 42H212V128H172Z" f="p" /><S d="M174 66H210V86H174Z" f="i" sh={1.500} /><Tag t="FERMÉ" x={192} y={73} h={8} f={C.r} /><L d="M180 66L192 52L204 66" s="i" w={1.2} />
      <Table x={42} k={0.9} /><Up x={42} /><At x={204} y={6}><Up x={0} /></At><Table x={204} />
      <P d="M90 142H150V148H90ZM94 148H99V222H94ZM141 148H146V222H141Z" f="w" />
      <Clip d="M60 60H190V184H60Z"><At x={120} y={256} s={0.58}><Folk skin="c" hair="curly" hc="n" look="smile" top="h" l={[[-50, -176], [-24, -164]]} lh="hold" r={[[50, -170], [34, -138]]} rh="flat" legs={false} low="p" /></At></Clip>
      <S d="M78 182H164V189H78Z" f="i" /><P d="M118 189H124V226H118ZM104 226H138V231H104Z" f="n" /><g transform="translate(-9 1)"><S d="M103 168H121Q121 181 112 181Q103 181 103 168Z" f="i" sh={1} /><path d="M121 170q6 0 4 4t-6 2" fill="none" stroke={C.i} strokeWidth="1.800" /></g>
      {/* The broom is waiting too */}
      <L d="M156 226L146 122" s="x" w={3.5} /><S d="M146 214L166 211L172 234H150Z" f="l" />
    </>
  );
};
/** Demander son chemin: nothing more polite. */
const Asking = () => (
  <>
    <Wall /><S d="M-10 84H54V222H-10ZM186 66H250V222H186Z" f="m" sh={0} /><P d="M4 98H16V114H4ZM28 98H40V114H28ZM4 128H16V144H4ZM28 128H40V144H28ZM200 82H212V98H200ZM224 82H236V98H224ZM200 112H212V128H200Z" f="ml" />
    {/* Three arrows, three names */}
    <P d="M117 26H123V222H117Z" f="n" /><S d="M80 40H140L150 50L140 60H80Z" f="i" /><Tag t="GARE" x={112} y={45} h={10} f={C.p} /><S d="M160 66H102L92 76L102 86H160Z" f="h" /><Tag t="MUSÉE" x={129} y={71} h={10} f={C.i} />
    <At x={70} y={226} s={0.56}><Folk skin="a" hair="short" hc="x" look="oh" top="i" sleeve="i" low="y" low2="p" l={[[-44, -190], [-16, -172]]} lh="hold" r={[[44, -190], [18, -168]]} rh="point" under={<S d="M-44 -228Q-50 -180 -34 -166H34Q50 -180 44 -228Z" f="r" />}><S d="M-30 -184L-12 -190L6 -184L22 -190V-160L6 -154L-12 -160L-30 -154Z" f="l" sh={1.500} /><path d="M-24 -166Q-10 -180 0 -168T16 -176" fill="none" stroke={C.r} strokeWidth="2" /><O x={16} y={-176} r={2.500} f="r" /></Folk></At>
    <At x={172} y={226} s={0.56}><Folk skin="c" hair="bun" hc="n" look="smile" top="h" skirt="p" l={[[-50, -206], [-70, -238]]} lh="point" r={[[44, -190], [30, -158]]} rh="hold" shoe="w"><S d="M16 -156H46L42 -112H20Z" f="l" /><path d="M22 -156Q31 -176 40 -156" fill="none" stroke={C.x} strokeWidth="3" /><P d="M22 -168L18 -156H28L30 -170ZM34 -172L32 -156H42L42 -166Z" f="i" /></Folk></At>
    <At x={26} y={42} r={-8} s={1.15}><S d="M-13 -4Q-14 -22 4 -22Q20 -21 19 -7Q18 2 9 6Q5 9 5 15H-6Q-7 4 1 -1Q8 -4 7 -8Q6 -12 2 -11Q-3 -11 -2 -3Z" f="i" /><O x={-0.5} y={24} r={6.500} f="i" sh={2} /></At>
  </>
);
/** Se blesser: a foot, a skateboard, a plaster. */
const Hurt = () => (
  <>
    <Wall /><P d="M22 26H100V108H22Z" f="m" /><P d="M28 32H94V102H28Z" f="i" /><S d="M53 44H69V58H83V74H69V88H53V74H39V58H53Z" f="r" sh={1.500} />
    <S d="M22 162H146V172H22Z" f="i" /><P d="M22 172H146V178H22ZM30 178H38V222H30ZM128 178H136V222H128Z" f="n" /><P d="M22 122H146V130H22ZM30 130H36V162H30ZM132 130H138V162H132Z" f="md" />
    {/* The good leg, the other one, and its cast */}
    <S d="M70 160H102Q108 162 107 172L104 216H89L88 178H70Z" f="p" sh={0} /><S d="M87 212H104Q118 216 117 224H87Z" f="n" sh={0} />
    <At x={82} y={238} s={0.56}><Folk skin="b" hair="short" hc="n" look="sad" top="h" legs={false} tilt={8} l={[[-46, -186], [-52, -140]]} lh="flat" r={[[50, -186], [64, -150]]} rh="flat" /></At>
    <S d="M64 164Q66 148 84 148Q112 146 142 155L139 175Q104 172 78 174Q64 174 64 164Z" f="y" /><S d="M132 150L196 158Q204 132 214 134Q222 136 220 158Q218 182 208 184L130 176Z" f="i" sh={3.500} /><P d="M150 152L146 178L150 178.300L154 152.500ZM168 154L164 179.500L168 180L172 154.500ZM186 156.500L182 181.500L186 182L190 157Z" f="j" /><path d="M157 164l3 3l5 -6M176 166q4 -6 6 0q-2 4 -6 6q-1 -3 0 -6" fill="none" stroke={C.r} strokeWidth="1.800" />
    <S d="M150 190H222V222H150Z" f="h" /><P d="M150 190H222V197H150Z" f="r" />
    {/* The crutch, and the guilty one */}
    <L d="M172 28L150 148M184 30L156 148" s="x" w={4} /><S d="M164 22L192 27L190 36L162 31Z" f="r" sh={1.500} /><L d="M167 84L176 86" s="d" w={4} /><L d="M153 148L140 222" s="x" w={4.500} /><At x={196} y={242} r={-7}><S d="M-34 -6Q-28 0 -22 0H22Q28 0 34 -6L36 -3Q30 5 22 5H-22Q-30 5 -36 -3Z" f="l" /><O x={-16} y={9} r={5} f="n" /><O x={16} y={9} r={5} f="n" /></At>
    <At x={210} y={90} r={12}><S d={star(0, 0, 17, 8, 0.5)} f="l" sh={2} /><P d={star(0, 0, 8, 8, 0.5)} f="h" /></At>
  </>
);
/** Une journée: from one end of the light to the other. */
const Day = () => (
  <>
    <P d="M-20 -20H260V280H-20Z" f="ml" /><P d="M120 -20H260V280H120Z" f="m" o={0.35} /><P d="M182 -20H260V280H182Z" f="md" o={0.5} />
    <path d="M22 196A98 118 0 0 1 218 196" fill="none" stroke={C.i} strokeWidth="5" strokeDasharray="2 9" strokeLinecap="round" />
    <O x={27} y={160} r={17} f="b" sh={3} /><g transform="translate(120 78)">{Array.from({ length: 16 }, (_, i) => <path key={i} d="M-5 -34L0 -54L5 -34Z" fill={i % 2 ? C.x : C.l} transform={`rotate(${i * 22.5})`} />)}<O r={32} f="l" sh={3} /><P d="M0 -32A32 32 0 0 1 0 32Z" f="x" o={0.7} /><O x={-10} y={-4} r={3} ry={4} f="n" /><O x={10} y={-4} r={3} ry={4} f="n" /><P d="M-12 8Q0 14 12 8Q8 20 0 20Q-8 20 -12 8Z" f="w" /></g><O x={213} y={160} r={17} f="h" sh={3} />
    <S d="M-20 176H16V160L34 146L52 160V182H72V156H78V132L88 116L98 132V156H104V188H136V166H160V178H176V152L194 140L212 152V170H260V290H-20Z" f="m" sh={2} /><P d="M26 168H33V178H26ZM85 142H91V152H85ZM114 194H121V204H114ZM144 174H151V184H144ZM190 160H197V170H190Z" f="l" />
    <S d="M-20 206Q60 190 120 206T260 202V290H-20Z" f="md" />
    {/* The three hours of the same person */}
    <At x={44} y={244} s={0.25}><Folk skin="c" hair="crop" hc="n" look="calm" top="i" low="y" low2="p" l={[[-46, -190], [-40, -150]]} /></At><At x={120} y={248} s={0.25}><Folk skin="c" hair="crop" hc="n" look="smile" top="i" low="y" low2="p" l={[[-50, -240], [-46, -280]]} r={[[50, -240], [46, -280]]} lh="open" rh="open" /></At><At x={198} y={244} s={0.25}><Folk skin="c" hair="crop" hc="n" look="shut" top="i" low="y" low2="p" tilt={14} /></At>
    <L d="M56 246H106M134 248H184" s="l" w={2.4} />{[['8 h', 44], ['13 h', 120], ['21 h', 198]].map(([t, x]) => <Tag key={t} t={String(t).toUpperCase()} x={Number(x)} y={250} h={9} f={C.i} />)}
  </>
);
const Coin = ({ x, y, r, n, f = 'l', g = 'x' }: { x: number; y: number; r: number; n: string; f?: string; g?: string }) => <><O x={x} y={y} r={r} f={g} sh={2.500} /><O x={x} y={y} r={r - 3.5} f={f} /><circle cx={x} cy={y} r={r - 5.5} fill="none" stroke={C.d} strokeWidth="1" strokeDasharray="1.500 2.500" /><Tag t={n} x={x} y={y - r * 0.42} h={r * 0.84} f={C.d} /></>;
/** La monnaie: what is given back, in the palm of the hand. */
const Coins = () => (
  <>
    <P d="M-20 -20H260V280H-20Z" f="ml" /><g transform="translate(120 128)">{Array.from({ length: 18 }, (_, i) => <path key={i} d="M-10 -40L0 -210L10 -40Z" fill={C.i} opacity=".5" transform={`rotate(${i * 20})`} />)}</g>
    <S d="M74 214H172L186 290H60Z" f="h" /><P d="M72 220H173.500L175 230H70Z" f="w" /><O x={122} y={250} r={7} f="l" sh={2} />
    {/* The hand */}
    {([[72, 118, -14, 64], [100, 104, -5, 76], [128, 104, 4, 74], [155, 116, 13, 60]] as number[][]).map(([x, y, r, l]) => <S key={x} d={`M-13 12V${-l + 13}a13 13 0 0 1 26 0V12Z`} t={`translate(${x} ${y}) rotate(${r})`} f="#d79a6b" sh={2.500} />)}
    <S d="M58 112Q114 92 170 112Q180 170 164 216H76Q54 170 58 112Z" f="#d79a6b" sh={3} /><S d="M160 206Q192 184 204 142Q208 126 197 122Q186 120 181 136Q174 154 154 160Z" f="#d79a6b" /><P d="M68 128Q112 112 160 126L160 129Q112 116 69 131ZM140 206Q134 170 162 152L164 154Q138 172 144 206Z" f="#87492a" o={0.55} />
    <Coin x={96} y={158} r={24} n="2" f="i" /><Coin x={136} y={148} r={20} n="1" /><Coin x={120} y={190} r={19} n="50" /><Coin x={84} y={196} r={13} n="5" f="#d08a55" g="#8f4e2b" />
    <Coin x={46} y={44} r={15} n="10" /><Coin x={194} y={50} r={17} n="20" /><Coin x={208} y={98} r={11} n="2" f="#d08a55" g="#8f4e2b" />
  </>
);
/** La chance: four leaves. */
const Luck = () => {
  const leaf = 'M0 0Q-8 -22 -30 -28Q-52 -36 -46 -58Q-38 -78 -14 -72Q-4 -70 0 -58Q4 -70 14 -72Q38 -78 46 -58Q52 -36 30 -28Q8 -22 0 0Z';
  return (
    <>
      <P d="M-20 -20H260V280H-20Z" f="ml" /><P d={dots(-20, -20, 280, 240, 26, 2.2)} f="m" o={0.6} />
      {/* The horseshoe */}
      <S d="M52 34Q30 150 78 192Q120 220 162 192Q210 150 188 34L160 34Q176 130 142 160Q120 176 98 160Q64 130 80 34Z" f="x" sh={5} /><P d="M120 208Q142 206 162 192Q210 150 188 34L176 34Q190 140 154 174Q138 188 120 190Z" f="d" o={0.5} />{[[62, 60], [62, 92], [68, 124], [82, 154], [178, 60], [178, 92], [172, 124], [158, 154]].map(([x, y]) => <P key={`${x}${y}`} d={`M${x - 3.500} ${y - 6}h7v12h-7Z`} f="d" />)}
      <path d="M120 118Q122 176 146 214" fill="none" stroke={C.md} strokeWidth="7" strokeLinecap="round" />
      {[45, 135, 225, 315].map((r, i) => <g key={r} transform={`translate(120 112) rotate(${r}) scale(.92)`}><S d={leaf} f={i % 2 ? 'm' : '#0f9a83'} sh={0} /><P d="M0 -2L-3 -48L0 -54L3 -48ZM0 -20L-22 -46L-19 -48L1 -27ZM0 -20L22 -46L19 -48L-1 -27Z" f="md" /></g>)}
      <S d="M-20 212H260V290H-20Z" f="md" /><P d={`${Array.from({ length: 23 }, (_, i) => `M${-18 + i * 12} 214l5 -${10 + (i * 7) % 12}l5 ${10 + (i * 7) % 12}Z`).join('')}`} f="md" />
      <At x={166} y={74} r={38}><O r={13} ry={15} f="h" sh={2.500} /><P d="M-9 -11Q0 -20 9 -11Q0 -7 -9 -11Z" f="n" /><L d="M0 -9V15" s="n" w={1.6} /><Sym><O x={6} y={-1} r={2.6} f="n" /><O x={5} y={8} r={2.2} f="n" /></Sym></At>
      <At x={76} y={236} r={-6}><S d="M-46 -17H46V17H-46Z" f="i" /><P d="M-46 -17H-34V17H-46Z" f="h" /><Tag t="07 21 33" x={6} y={-7} h={14} f={C.w} /></At>
    </>
  );
};
/** Sensible: she can feel a pea. */
const Pea = () => (
  <>
    <Wall y={236} /><P d="M150 18H222V92H150Z" f="md" /><P d="M156 24H216V92H156Z" f="p" /><path d="M200 34a16 16 0 1 0 6 26a13 13 0 1 1 -6 -26Z" fill={C.l} /><P d={star(170, 44, 4) + star(178, 74, 3) + star(204, 78, 3)} f="i" /><P d="M185 24H187V92H185Z" f="md" />
    <S d="M24 60H34V238H24ZM206 84H216V238H206Z" f="d" sh={0} /><O x={29} y={56} r={8} f="l" sh={2} /><O x={211} y={80} r={8} f="l" sh={2} />
    {(['r', 'i', 'z', 'h', 'l', 'i', 'b'] as string[]).map((f, i) => { const y = 206 - i * 13.5; return <g key={i}><S d={`M40 ${y}Q34 ${y - 6.500} 40 ${y - 13}H200Q206 ${y - 6.500} 200 ${y}Z`} f={f} sh={1.500} /><Clip d={`M40 ${y}Q34 ${y - 6.500} 40 ${y - 13}H200Q206 ${y - 6.500} 200 ${y}Z`}><P d={i % 3 === 0 ? bars(38, y - 13, 164, 13, 12, 3) : i % 3 === 1 ? dots(42, y - 9, 160, 5, 12, 1.6) : `M34 ${y - 8}H206V${y - 5}H34Z`} f={['w', 'h', 'y', 'w', 'x', 'm', 'r'][i]} o={0.8} /></Clip></g>; })}
    <S d="M30 206H210V222H30Z" f="d" /><P d="M30 206H210V209H30Z" f="x" /><O x={132} y={204} r={6} f="m" sh={1.500} /><O x={130} y={202} r={1.8} f="ml" />
    {/* She has not slept a wink */}
    <S d="M38 100Q38 86 54 88L72 92V106H40Z" f="i" /><At x={92} y={214} s={0.62}><Folk skin="a" hair="long" hc="d" look="sad" top="h" legs={false} tilt={-10} l={[[-48, -206], [-22, -254]]} lh="flat" r={[[46, -186], [40, -152]]} rh="flat"><S d="M-15 -302L-18 -318L-8 -309L0 -322L8 -309L18 -318L15 -302Z" f="l" sh={1.500} t="rotate(-10 0 -272)" /></Folk></At>
    <S d="M66 124Q70 100 104 106Q160 92 206 112V126Q140 118 66 126Z" f="y" /><P d="M66 124Q72 108 104 112Q160 100 206 118V121Q150 106 104 116Q76 114 68 126Z" f="z" />
    <path d="M56 34l6 10M44 46l10 6M130 30l-6 10M142 44l-10 5" stroke={C.r} strokeWidth="3.500" strokeLinecap="round" />
  </>
);
/** Une déception: it was a very good ice cream. */
const Fallen = () => (
  <>
    <Wall y={206} /><O x={196} y={38} r={24} f="l" sh={0} /><S d="M128 84H232V206H128Z" f="m" sh={0} /><P d="M138 112H222V166H138Z" f="p" /><S d={scallop(122, 104, 19.5, 6, 8, 78)} f="h" sh={3} /><Clip d={scallop(122, 104, 19.5, 6, 8, 78)}>{[1, 3, 5].map(i => <P key={i} d={`M${122 + i * 19.500} 70h19.500v50h-19.500Z`} f="i" />)}</Clip><S d="M138 166H222V172H138Z" f="i" /><Tag t="GLACES" x={180} y={182} h={12} f={C.i} />
    {[[156, 'b'], [180, 'i'], [204, 'l']].map(([x, f]) => <g key={x}><P d={`M${Number(x) - 7} 146h14l-7 20Z`} f="x" /><O x={Number(x)} y={142} r={8} f={String(f)} /></g>)}
    <At x={74} y={232} s={0.68}><Folk skin="b" hair="curly" hc="n" look="sad" top="h" low="y" low2="p" shoe="w" tilt={12} l={[[-42, -186], [-38, -146]]} r={[[46, -190], [54, -156]]} rh="hold"><S d="M44 -166L68 -160L50 -124Z" f="x" sh={1.500} t="rotate(-14 56 -146)" /></Folk></At>
    {/* Strawberry, for a second or two */}
    <S d="M116 240Q104 238 110 230Q118 226 126 228Q126 208 146 208Q166 208 168 226Q184 224 190 234Q188 244 170 242Q160 248 146 244Q130 248 116 240Z" f="b" sh={2.500} /><P d="M134 222Q136 213 146 213Q140 216 138 224Z" f="#fff" o={0.8} /><P d={dots(130, 218, 34, 20, 9, 1.3)} f="r" />
    <At x={204} y={250} flip s={0.36}><g><S d="M-34 0Q-40 -30 -18 -34Q4 -36 14 -16L40 -28L22 2Z" f="n" /><O x={-24} y={-40} r={15} f="n" /><P d="M-38 -42L-54 -36L-38 -33Z" f="l" /><O x={-28} y={-43} r={3} f="i" /><L d="M-10 0V12M0 0V12" s="l" w={3} /></g></At>
    
  </>
);
export const TRUTHS1: Record<string, () => ReactNode> = {
  actuellement: Now, librairie: Shop, assister: Concert, attendre: Waiting, rester: Staying, demander: Asking,
  blesser: Hurt, journee: Day, monnaie: Coins, chance: Luck, sensible: Pea, deception: Fallen,
};
