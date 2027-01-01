// 13. Le registre des invités, à 7 h: the front desk in the morning. The door is open, the masks have stayed on their hooks.
import { At, bars, C, Magpie, O, P, S } from '../kit';
import { DOMINOS } from '../dominos';
import { Tag } from '../letters';
import { FatouFigure, GUEST_HEADS } from '../people';
import { frame, type Layer } from '../stage';

const Hung = ({ id, x, y, r = 0 }: { id: string; x: number; y: number; r?: number }) => { const D = DOMINOS[id].draw; return <g transform={`translate(${x} ${y})`}><path d="M-13 14Q0 -10 13 14" fill="none" stroke="#e0b34d" strokeWidth="1.800" /><O x={0} y={0} r={3.500} f="#e0b34d" /><g transform={`translate(0 20) rotate(${r}) scale(.44)`}><D /></g></g>; };
const Carp = GUEST_HEADS.carpe;
/** Lines of handwriting. */
const lines = (x: number, y: number, w: number[], gap: number) => w.map((k, i) => `M${x} ${y + i * gap}q${k / 8} -4 ${k / 4} 0t${k / 4} 0t${k / 4} 0t${k / 4} 0`).join('');
export const S13: Layer[] = [
  { far: 0, draw: () => <><P d="M-20 -60H620V440H-20Z" f="#f3dfb4" /><P d={bars(-14, -60, 640, 420, 34, 15)} f="#eed39c" /><P d="M-20 258H620V268H-20Z" f="#c79a45" /><P d="M-20 268H620V440H-20Z" f="#6a4a86" /><P d={bars(-12, 278, 640, 90, 68, 52)} f="#593a75" /></> },
  { far: 0.18, draw: side => (side ? (
    <>
      {/* The door is open, and the street is waking up */}
      <S d="M424 372V130Q424 74 498 74Q572 74 572 130V372Z" f="#fffaf0" sh={3} /><P d="M434 372V134Q434 84 498 84Q562 84 562 134V372Z" f="#a9dbe6" /><O x={520} y={190} r={44} f="#ffe9a8" /><O x={520} y={190} r={30} f="#fff6dc" />
      <P d="M434 330V196H458V184H470V210H486V330ZM534 330V214H546V200H562V330Z" f="#d98f7a" /><P d="M486 330V228L502 214L518 228V330Z" f="#c0566b" /><P d="M440 216h7v11h-7ZM440 240h7v11h-7ZM498 238h7v11h-7ZM542 236h7v11h-7Z" f="#ffe9a8" /><P d="M434 298H562V372H434Z" f="#8f7aa5" />
      <g transform="translate(496 264)"><S d="M0 6Q0 0 6 0H50Q58 0 60 10L63 26V32H0Z" f="h" sh={0} /><P d="M0 17H62L63 26V32H0Z" f="r" /><P d="M5 5H16V14H5ZM20 5H31V14H20ZM35 5H46V14H35ZM50 5H54Q56 5 57 14H50Z" f="#fff6dc" /><O x={13} y={33} r={5} f="n" /><O x={49} y={33} r={5} f="n" /></g>
      <S d="M424 130Q424 92 446 80L412 104V384L424 372Z" f="#8a4a2e" sh={0} /><P d="M412 104L446 80Q424 92 424 130V372L412 384Z" f="#6b3420" /><O x={417} y={250} r={2.600} f="l" />
    </>
  ) : (
    <>
      {/* The masks that nobody needs any more */}
      <S d="M20 116H284V128H20Z" f="#8a4a2e" sh={4} /><P d="M20 116H284V119H20Z" f="#c0744a" />{(['oiseau', 'soleil', 'arlequin'] as const).map((id, i) => <Hung key={id} id={id} x={84 + i * 58} y={136 + (i % 2) * 4} r={[-7, 5, -4, 9][i]} />)}
      {/* The employee of the month */}
      <S d="M228 134H292V216H228Z" f="x" sh={4} /><P d="M234 140H286V196H234Z" f="#d9f4ec" /><g transform="translate(259 170) scale(.44)"><Carp /></g><P d="M234 198H286V211H234Z" f="i" /><Tag t="L’AMI DU MOIS" x={260} y={201} h={6.600} f={C.p} />
      <S d="M52 232Q50 206 80 200Q112 206 110 232L104 262H58Z" f="#c79a45" sh={0} /><path d="M66 238L58 176M80 236L82 170M94 238L106 180" stroke="#8a1650" strokeWidth="7" strokeLinecap="round" /><path d="M58 176q-3 -11 6 -11M82 170q0 -11 9 -9M106 180q3 -11 -6 -12" fill="none" stroke="#5e3a0c" strokeWidth="4" strokeLinecap="round" /><S d="M50 226H112L104 330H58Z" f="#33204a" sh={2} /><P d="M52 238H110L109 246H53Z" f="#e0b34d" />
    </>
  )) },
  { far: 0.42, draw: side => (side ? null : (
    <At x={150} y={404} s={0.68}><FatouFigure mood="smile" l={[[-46, -194], [-30, -156]]} r={[[50, -206], [22, -232]]} lh="flat" rh="hold"><g transform="translate(20 -238)"><S d="M-13 -20H11V-4Q11 4 3 4H-5Q-13 4 -13 -4Z" f="i" sh={1} /><path d="M11 -16Q20 -16 18 -8Q16 -2 9 -3" fill="none" stroke={C.i} strokeWidth="3.500" /><path d="M-6 -26q-4 -5 0 -10q4 -4 0 -9M4 -26q-4 -5 0 -10q4 -4 0 -9" fill="none" stroke="#fff" strokeWidth="2.500" strokeLinecap="round" /></g></FatouFigure></At>
  )) },
  { far: 0.62, draw: side => (
    <>
      {/* The desk, and the book that goes over the two pages */}
      <S d="M64 322H536V336H64Z" f="#c0744a" sh={4} /><P d="M76 336H524V440H76Z" f="#8a4a2e" /><P d={bars(92, 344, 420, 60, 54, 40)} f="#6b3420" />
      <S d="M176 322L198 232Q250 218 300 236Q350 218 402 232L424 322Q360 306 300 322Q240 306 176 322Z" f="#c2245f" sh={3} /><P d="M186 316L206 236Q254 222 300 240V316Q244 300 186 316Z" f="#fffdf6" /><P d="M414 316L394 236Q346 222 300 240V316Q356 300 414 316Z" f="#f0e6cc" />
      {side === 0 ? <><Tag t="FAUX" x={250} y={238} h={14} f={C.r} /><path d={lines(214, 266, [70, 58, 74, 48], 11)} fill="none" stroke="#5b3a86" strokeWidth="2" strokeLinecap="round" /></> : <><Tag t="AMIS" x={350} y={238} h={14} f={C.r} /><path d={lines(314, 266, [70, 52, 66], 11)} fill="none" stroke="#5b3a86" strokeWidth="2" strokeLinecap="round" /></>}
      {side === 1 && (
        <>
          {/* The cat signs too */}
          <g transform="translate(440 322)"><S d="M-40 0Q-46 -30 -8 -34Q40 -36 40 -8Q40 0 30 0Z" f="#33204a" sh={2} /><path d="M34 -6Q58 -6 52 -24" fill="none" stroke="#33204a" strokeWidth="7" strokeLinecap="round" /><S d="M-52 -8Q-56 -30 -48 -36L-40 -27H-28L-20 -36Q-12 -28 -16 -8Q-24 2 -34 2Q-44 2 -52 -8Z" f="#4a2f68" sh={1} /><path d="M-45 -15q4 4 8 0M-31 -15q4 4 8 0" fill="none" stroke="#e0b34d" strokeWidth="2" strokeLinecap="round" /><P d="M-36 -9H-32L-34 -6Z" f="b" /></g>
          <P d={[[392, 300], [400, 290], [408, 300]].map(([x, y]) => `M${x - 14} ${y - 4}a3.500 3.500 0 1 0 .1 0`).join('')} f="#33204a" />
          <S d="M352 318L386 200Q392 214 384 232L358 318Z" f="i" sh={2} t="rotate(9 356 318)" /><S d="M338 322H372L366 304H344Z" f="#33204a" sh={2} />
        </>
      )}
      {side === 0 && <><S d="M94 322H138L132 312H100Z" f="x" sh={2} /><P d="M102 312Q104 294 116 294Q128 294 130 312Z" f="l" /><O x={116} y={291} r={3.500} f="d" /></>}
    </>
  ) },
  { far: 0.86, draw: side => (side ? <Magpie x={352} y={227} s={0.62} flip holds={<><circle r="8" cy="9" fill="none" stroke="#e0b34d" strokeWidth="3.500" /><O y={0} r={3.500} f="h" /></>} /> : null) },
  frame({ drape: ['#5a3b7a', '#33204a'], cloth: '#33204a', hem: '#e0b34d', bulb: '#fff6dc', shell: ['#e0b34d', '#33204a'], cut: 'scallop' }),
];
