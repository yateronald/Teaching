// 5. Le bureau, à 22 h: one lamp, a wall of books, and a goldfish that is rather big for its bowl.
import { At, bars, C, Clip, dots, Magpie, O, P, S, star } from '../kit';
import { GUEST_HEADS, GuestFigure, OliveFigure } from '../people';
import { Books } from '../rooms/bureau';
import { frame, type Layer } from '../stage';

const Shelves = ({ x, w }: { x: number; w: number }) => (
  <>
    <P d={`M${x} 40h${w}V340h${-w}Z`} f="#23280a" />
    {[104, 162, 220, 278, 336].map((y, k) => <g key={y}><Books x={x + 8} y={y} w={w - 16} h={48} k={k + Math.round(x / 50)} /><P d={`M${x} ${y}h${w}v7h${-w}Z`} f="#6b4a14" /><P d={`M${x} ${y}h${w}v1.500h${-w}Z`} f="x" /></g>)}
    <P d={`M${x - 5} 30h10V345h-10ZM${x + w - 5} 30h10V345h-10Z`} f="#6b4a14" /><P d={`M${x - 5} 30h2V345h-2ZM${x + w - 5} 30h2V345h-2Z`} f="x" />
  </>
);
const BOWL = 'M-46 6a46 44 0 1 1 92 0q0 36 -22 52h-48q-22 -16 -22 -52Z';
export const S05: Layer[] = [
  { far: 0, draw: () => (
    <>
      <P d="M-20 -60H620V440H-20Z" f="#4b5014" /><Shelves x={-6} w={176} /><Shelves x={430} w={176} />
      <P d="M186 40H414V340H186Z" f="#565a0c" /><P d={bars(190, 40, 214, 300, 24, 10)} f="#4b5014" />
      {/* The window, and the night outside */}
      <S d="M224 62H376V262H224Z" f="#6b4a14" /><P d="M232 70H368V254H232Z" f="#10183a" /><O x={332} y={112} r={22} f="l" /><O x={324} y={106} r={19} f="#10183a" /><P d={star(262, 96, 4, 5) + star(290, 134, 3, 5) + star(250, 150, 3, 5) + star(352, 168, 3.500, 5) + star(306, 86, 2.500, 5)} f="i" /><P d="M232 254V218L248 206L262 216V200H270V222L292 208L316 226V212L338 200L368 224V254Z" f="#1d2a5c" /><P d="M244 228h6v7h-6ZM298 230h6v7h-6ZM336 224h6v7h-6Z" f="l" /><P d="M296 70H304V254H296ZM232 156H368V163H232Z" f="#6b4a14" />
      <P d="M-20 336H620V440H-20Z" f="#31360b" /><P d={Array.from({ length: 13 }, (_, i) => `M${i * 52 - 30} 336h26l-14 100h-34Z`).join('')} f="#272b0a" />
    </>
  ) },
  { far: 0.25, draw: side => (side ? null : (
    <>
      {/* The doctor reads. He has been up there since dinner */}
      <P d="M74 380L112 66H119L82 380ZM138 380L158 66H165L146 380Z" f="x" />{Array.from({ length: 8 }, (_, i) => <P key={i} d={`M${80 + i * 4.600} ${344 - i * 36}H${148 + i * 2}v5H${80 + i * 4.600}Z`} f="d" />)}
      <At x={124} y={276} s={0.52}><GuestFigure who="hibou" /></At>
      <g transform="translate(106 192)"><S d="M-24 0Q-12 -8 0 -1Q12 -8 24 0V-22Q12 -29 0 -21Q-12 -29 -24 -22Z" f="h" sh={2} /><P d="M-1 -21H1V-1H-1Z" f="w" /><O x={-12} y={-13} r={3} f="l" /><O x={12} y={-13} r={3} f="l" /></g>
    </>
  )) },
  { far: 0.5, draw: side => {
    const Carpe = GUEST_HEADS.carpe;
    return (
      <>
        {/* What the lamp throws */}
        <P d="M300 250L30 380H590L352 250Z" f="l" o={0.2} />
        {side === 1 && <At x={478} y={416} s={0.6}><GuestFigure who="carpe" /></At>}
        <S d="M150 288H620V304H150Z" f="x" sh={5} /><P d="M150 288H620V291H150Z" f="l" /><S d="M168 304H330V420H168ZM440 304H610V420H440Z" f="#6b4a14" sh={0} /><P d="M330 304H440V420H330Z" f="#1d1503" />
        {[[178, 312], [178, 350], [450, 312], [450, 350]].map(([x, y]) => <g key={`${x}${y}`}><P d={`M${x} ${y}h142v32h-142Z`} f="#8a6420" /><P d={`M${x} ${y}h142v2h-142Z`} f="#b98a35" /><O x={x + 71} y={y + 16} r={5} f="l" sh={1.500} /></g>)}
        {/* The lamp */}
        <circle cx="330" cy="226" r="86" fill="#ffe9a8" opacity=".22" /><S d="M326 220H334V282H326Z" f="l" sh={1} /><S d="M304 280H356V289H304Z" f="x" sh={2} /><S d="M276 224Q282 186 330 184Q378 186 384 224Z" f="md" sh={3} /><P d="M330 184Q378 186 384 224H330Z" f="n" o={0.2} /><P d="M290 214Q296 194 318 190L320 194Q302 198 296 216Z" f="m" /><P d="M276 224H384V229H276Z" f="#fff3c4" />
        {!side && <><g transform="translate(238 288)"><S d="M-44 0V-12H36V0Z" f="r" sh={0} /><S d="M-38 -12V-24H40V-12Z" f="y" sh={0} /><S d="M-46 -24V-34H28V-24Z" f="l" sh={0} /><P d="M-30 -8H20V-5H-30ZM-24 -20H26V-17H-24Z" f="i" /></g><g transform="translate(206 254)"><path d="M0 0Q-2 -22 18 -34Q14 -12 4 0Z" fill={C.i} /><P d="M-8 2H10V0H-8Z" f="n" /></g></>}
        {side === 1 && (
          <>
            <S d="M430 288V276H526V288Z" f="w" sh={0} /><S d="M438 276V262H518V276Z" f="z" sh={0} /><P d="M446 280H506V283H446ZM450 267H504V270H450Z" f="i" />
            <g transform="translate(478 204)"><P d={BOWL} f="#d5edf2" /><Clip d={BOWL}><P d="M-60 -22H60V70H-60Z" f="#8cc6d6" /><P d="M-60 -22Q-30 -28 0 -22T60 -22V-17H-60Z" f="#bfe3ea" /><At x={2} y={14} s={0.84}><Carpe /></At><P d="M-60 48H60V70H-60Z" f="l" /><P d={dots(-40, 50, 80, 8, 8, 2)} f="x" /><path d="M34 52q-9 -12 0 -24q8 -10 0 -20M-36 52q7 -9 0 -18" fill="none" stroke={C.md} strokeWidth="5" strokeLinecap="round" /><O x={-34} y={2} r={2.500} f="#fff" /><O x={-38} y={-8} r={3.500} f="#fff" /><O x={-32} y={-16} r={2} f="#fff" /></Clip><path d={BOWL} fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="2.600" /><P d="M-36 -8Q-34 -26 -18 -32L-15 -28Q-28 -22 -30 -6Z" f="#fff" o={0.8} /><S d="M-30 -36H30V-31H-30Z" f="#d5edf2" sh={1} /></g>
            <Magpie x={568} y={288} s={0.72} holds={<P d="M-12 -4L2 -7L5 9L-9 12Z" f="i" />} />
          </>
        )}
      </>
    );
  } },
  { far: 0.8, draw: side => (side ? null : (
    <At x={222} y={410} s={0.66}><OliveFigure mood="oh" l={[[-50, -194], [-36, -164]]} lh="open" r={[[56, -214], [88, -230]]} rh="hold"><g transform="translate(96 -250) rotate(8)"><S d="M-19 -26H19V22H-19Z" f="r" sh={2} /><P d="M-19 -26H-13V22H-19Z" f="w" /><P d="M-8 -18H14V-2H-8Z" f="i" /><P d="M-5 -14H11V-12H-5ZM-5 -8H7V-6H-5Z" f="r" /></g></OliveFigure></At>
  )) },
  frame({ drape: ['#3f4410', '#181b05'], cloth: '#181b05', hem: '#f2d76a', bulb: 'none', shell: ['#f2d76a', '#565a0c'], cut: 'flat' }),
];
