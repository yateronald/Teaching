// 12. Le dernier invité, à 5 h: the small theatre of the house. The light has found him.
import { At, bars, C, dots, Magpie, O, P, S } from '../kit';
import { Tag } from '../letters';
import { BarnabeFigure, FatouFigure, GUEST_HEADS, GuestFigure, OliveFigure, type Guest } from '../people';
import { frame, type Layer } from '../stage';

const LETTERS = [...'LAPIEVOLEUSE'];
const Label = ({ x, y, r = 0, t, s = 1 }: { x: number; y: number; r?: number; t: string; s?: number }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><S d="M-15 -14L-6 -24H6L15 -14V22H-15Z" f="i" sh={3} /><O x={0} y={-17} r={2.600} f="w" /><Tag t={t} x={0} y={-9} h={23} f={C.r} /></g>;
/** The other guests look out from the wings. */
const Peep = ({ who, x, y, s = 0.5, r = 0 }: { who: Guest; x: number; y: number; s?: number; r?: number }) => { const H = GUEST_HEADS[who]; return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><H /></g>; };
const BOOK = (
  <>
    <S d="M-46 -8Q-24 -20 0 -10Q24 -20 46 -8V-54Q24 -66 0 -56Q-24 -66 -46 -54Z" f="i" sh={2} /><P d="M0 -56Q24 -66 46 -54V-8Q24 -20 0 -10Z" f="k" /><S d="M-52 -58H-46V-6Q-24 -18 0 -8Q24 -18 46 -6V-58H52V0H-52Z" f="y" sh={2} />
  </>
);
export const S12: Layer[] = [
  { far: 0, draw: side => (
    <>
      <P d="M-20 -60H620V440H-20Z" f="#f7a68f" /><P d="M-20 -60H620V150H-20Z" f="#ef8a8c" /><P d="M-20 190H620V260H-20Z" f="#ffc58f" /><P d="M-20 246H620V330H-20Z" f="#ffdca6" />
      {side === 0 && <><O x={300} y={300} r={86} f="#ffe9bd" /><O x={300} y={300} r={60} f="#fff6dc" /></>}{side === 1 && <><O x={300} y={300} r={86} f="#ffe9bd" /><O x={300} y={300} r={60} f="#fff6dc" /></>}
      <P d="M-20 330V286H30V272H64V292H104V262L122 246L140 262V296H176V278H214V300H252V284H296V304H338V276H372V296H410V258L426 244L442 258V292H486V274H520V296H560V280H620V330Z" f="#c0566b" />
    </>
  ) },
  { far: 0.16, draw: side => (
    // The wings, one behind the other
    side ? <><Peep who="lune" x={352} y={226} s={0.62} /><Peep who="zebre" x={498} y={152} r={-10} /><Peep who="renard" x={500} y={222} r={-8} /><Peep who="citron" x={494} y={300} r={-10} /><S d="M620 -60H508Q520 120 500 376H620Z" f="#7a2b48" /><S d="M620 -60H548Q560 130 540 392H620Z" f="#9c3553" /><P d={bars(556, -60, 60, 450, 17, 6)} f="#7a2b48" /></> : <><Peep who="hibou" x={102} y={208} r={10} /><Peep who="coq" x={98} y={276} r={9} /><Peep who="theiere" x={106} y={340} r={6} s={0.44} /><S d="M-20 -60H92Q80 120 100 376H-20Z" f="#7a2b48" /><S d="M-20 -60H52Q40 130 60 392H-20Z" f="#9c3553" /><P d={bars(-16, -60, 60, 450, 17, 6)} f="#7a2b48" /></>
  ) },
  { far: 0.3, draw: side => (
    <>
      <P d="M-20 336H620V440H-20Z" f="#8a4a2e" /><P d="M-20 336H620V340H-20Z" f="#ffbf85" /><P d={[352, 372, 398].map(y => `M-20 ${y}H620V${y + 2}H-20Z`).join('')} f="#6b3420" />
      {/* The spotlight */}
      {side ? <><P d="M414 40L352 362H524L470 40Z" f="#fff6dc" o={0.5} /><ellipse cx="438" cy="362" rx="100" ry="15" fill="#fff6dc" opacity=".8" /></> : <P d={dots(120, 350, 170, 40, 28, 2)} f="#6b3420" />}
    </>
  ) },
  { far: 0.5, draw: side => (
    <>
      {side === 0 && <><At x={138} y={394} s={0.62}><BarnabeFigure mood="oh" l={[[-46, -196], [-26, -222]]} r={[[44, -190], [34, -152]]} lh="open" /></At><At x={204} y={398} s={0.62}><FatouFigure mood="doubt" l={[[-44, -196], [-14, -178]]} r={[[44, -196], [12, -172]]} lh="flat" rh="flat" /></At></>}
      <At x={268} y={402} s={0.62}><OliveFigure mood="smile" l={[[-46, -190], [-34, -152]]} r={[[54, -218], [96, -224]]} rh="point" /></At>
      {side === 1 && (
        <>
          <P d="M362 306H370V372H362Z" f="d" /><S d="M330 310L402 304V312L330 318Z" f="d" sh={2} />
          <g transform="translate(366 306) rotate(-4) scale(.8)">{BOOK}<Tag t="FAUX" x={-23} y={-45} h={13} f={C.r} /><Tag t="AMIS" x={24} y={-45} h={13} f={C.r} /><P d="M-38 -26H-8V-24H-38ZM-38 -20H-12V-18H-38ZM8 -26H38V-24H8ZM8 -20H34V-18H8Z" f="d" /></g>
          <At x={450} y={384} s={0.74}><GuestFigure who="carpe" /></At>
        </>
      )}
    </>
  ) },
  { far: 0.86, draw: side => (
    <>
      <path d="M22 118Q190 158 420 96" fill="none" stroke="#ffbf85" strokeWidth="2.500" />{LETTERS.slice(0, 11).map((t, i) => { const x = i < 8 ? 64 + i * 28.500 : 324 + (i - 8) * 30, k = (x - 22) / 398, y = (1 - k) * (1 - k) * 118 + 2 * k * (1 - k) * 158 + k * k * 96, r = [-5, 4, -3, 6, -4, 3, -6, 4, -3, 5, -7][i]; return (x > 300) !== (side === 1) ? null : <g key={i}><path d={`M${x} ${y}v10`} stroke="#ffbf85" strokeWidth="1.800" /><Label t={t} x={x} y={y + 27} r={r} s={0.78} /></g>; })}
      {side === 1 ? <Label t="E" x={392} y={232} r={24} s={0.78} /> : <Magpie x={236} y={127} s={0.5} flip />}
    </>
  ) },
  frame({ drape: ['#9c3553', '#431c33'], cloth: '#431c33', hem: '#ffbf85', bulb: '#ffe9bd', shell: ['#ffbf85', '#9c3553'], cut: 'scallop' }),
];
