// 3. Le buffet, à 21 h: a long white table. One of the dishes is looking at you.
import { At, bars, C, checks, Magpie, O, P, S, scallop } from '../kit';
import { Dish, ENGLISH } from '../rooms/buffet';
import { BarnabeFigure, GuestFigure, OliveFigure } from '../people';
import { Chandelier, frame, Glow, type Layer } from '../stage';

const Arch = ({ x }: { x: number }) => <><P d={`M${x - 56} 330V168Q${x - 56} 112 ${x} 106Q${x + 56} 112 ${x + 56} 168V330Z`} f="#7f2208" /><P d={`M${x - 48} 330V170Q${x - 48} 120 ${x} 114Q${x + 48} 120 ${x + 48} 170V330Z`} f="#f08a4b" /><P d={`M${x - 48} 330V250L${x + 34} 126Q${x + 48} 142 ${x + 48} 170V186L${x - 40} 330Z`} f="#ffb274" /></>;
/** A waiter who hurries past, with a tray over his head: one paper only. */
const Waiter = ({ x, y, s = 1, flip, f = '#7f2208', dish = 0 }: { x: number; y: number; s?: number; flip?: boolean; f?: string; dish?: number }) => (
  <At x={x} y={y} s={s} flip={flip}><P d="M-6 -122a11 12 0 1 1 13 3Q18 -114 21 -106L38 -136L36 -146L44 -146L46 -136L28 -88L20 -84L22 -58L30 -30L44 -4L36 2L18 -26L6 -50L-6 -24L-22 2H-34L-20 -28L-10 -60L-14 -84L-24 -64L-10 -50L-14 -44L-34 -62L-22 -100Q-16 -114 -6 -118Z" f={f} /><P d="M12 -150H72V-146H12Z" f={f} />{dish === 0 ? <P d="M22 -150Q22 -176 42 -176Q62 -176 62 -150ZM39 -180H45V-174H39Z" f={f} /> : <P d="M20 -150V-168H28V-150ZM34 -150V-172H42V-150ZM48 -150V-168H56V-150Z" f={f} />}</At>
);
/** Glasses on glasses on glasses. */
const Tower = ({ x, y }: { x: number; y: number }) => <>{[4, 3, 2, 1].map((n, j) => Array.from({ length: n }, (_, i) => { const cx = x + (i - (n - 1) / 2) * 19, cy = y - j * 23; return <g key={`${j}${i}`}><S d={`M${cx - 8} ${cy - 22}H${cx + 8}Q${cx + 7} ${cy - 11} ${cx + 1.200} ${cy - 10}V${cy - 2}H${cx + 5}V${cy}H${cx - 5}V${cy - 2}H${cx - 1.200}V${cy - 10}Q${cx - 7} ${cy - 11} ${cx - 8} ${cy - 22}Z`} f="#f3e9ee" sh={1} e={0.5} /><P d={`M${cx - 7.500} ${cy - 18}H${cx + 7.500}Q${cx + 6} ${cy - 12} ${cx} ${cy - 11.500}Q${cx - 6} ${cy - 12} ${cx - 7.500} ${cy - 18}Z`} f="l" /><O x={cx - 3} y={cy - 16} r={0.9} f="#fff" /></g>; }))}</>;
/** The great cake of a wedding: cream puffs, one on the other, up to the top. */
const Puffs = ({ x, y }: { x: number; y: number }) => (
  <>
    <S d={`M${x - 42} ${y - 8}H${x + 42}L${x + 36} ${y}H${x - 36}Z`} f="i" />
    {Array.from({ length: 9 }, (_, j) => { const n = Math.max(1, 6 - Math.floor(j * 0.62)); return Array.from({ length: n }, (_, i) => <g key={`${j}${i}`}><O x={x + (i - (n - 1) / 2) * 12.500} y={y - 15 - j * 11.500} r={7.600} f={(i + j) % 3 ? 'x' : '#e8b458'} sh={1.500} /><O x={x + (i - (n - 1) / 2) * 12.500 - 2} y={y - 18 - j * 11.500} r={2} f="#fff" o={0.55} /></g>); })}
    {[0, 1, 2].map(k => <path key={k} d={`M${x - 34 + k * 7} ${y - 20 - k * 30}Q${x} ${y - 8 - k * 32} ${x + 34 - k * 7} ${y - 34 - k * 28}`} fill="none" stroke={C.l} strokeWidth="1.500" />)}
    {[[-24, -30], [14, -52], [-9, -76], [18, -24], [4, -100]].map(([a, b]) => <P key={a} d={`M${x + a} ${y + b}q-5 -5 0 -8q5 3 0 8ZM${x + a} ${y + b}q-6 1 -7 -4q6 -1 7 4ZM${x + a} ${y + b}q6 1 7 -4q-6 -1 -7 4Z`} f="h" />)}
  </>
);
const TABLE = 'M-40 266H640V400H-40Z';

export const S03: Layer[] = [
  { far: 0, draw: () => (
    <>
      <Glow y={200} from="#ffd9a8" mid="#d9521d" to="#a62f0b" /><P d={bars(-20, -20, 640, 360, 40, 20)} f="#8f2409" o={0.35} />
      {[60, 180, 300, 420, 540].map(x => <Arch key={x} x={x} />)}
      <P d="M-20 326H620V420H-20Z" f="#7f2208" /><P d={checks(-20, 326, 640, 100, 25)} f="#5f1805" />
    </>
  ) },
  { far: 0.3, draw: side => (
    <>
      {side ? <><Waiter x={404} y={322} s={0.98} flip /><Waiter x={556} y={322} s={0.92} dish={1} flip /></> : <><Waiter x={150} y={322} s={0.98} /><Waiter x={36} y={322} s={0.92} dish={1} /></>}
      <Chandelier x={side ? 480 : 120} y={140} s={0.72} f="l" g="x" halo={0.16} />
    </>
  ) },
  { far: 0.55, draw: side => (
    <>
      {/* Somebody sits very still between the lemons */}
      {!side && <At x={214} y={418} s={0.66}><GuestFigure who="carpe" /></At>}
      <S d={TABLE} f="#fff7ec" sh={0} /><P d="M-40 266H640V274H-40Z" f="#fff" /><P d={bars(-30, 276, 660, 130, 42, 11, 4)} f="j" o={0.8} /><P d="M-40 274H640V279H-40Z" f="n" o={0.17} />
      <S d={`M-20 277${'q40 36 80 0'.repeat(8)}V281${'q-40 45 -80 0'.repeat(8)}Z`} f="r" sh={2} />{Array.from({ length: 9 }, (_, i) => i * 80 - 20).map(x => <S key={x} d={`M${x} 277l-8 -6v13ZM${x} 277l8 -6v13ZM${x} 279l-6 16l5 -2l1 5ZM${x} 279l6 16l-5 -2l-1 5Z`} f="h" sh={1} />)}
      {!side ? (
        <>
          <Tower x={122} y={266} /><At x={0} y={166} s={0.68}><Dish of="glace.b" /></At>
          {/* The dish that he has made for himself */}
          <S d="M160 260H272L262 270H170Z" f="i" /><P d="M216 260H272L262 270H216Z" f="n" o={0.13} />{[[172, -12], [186, 6], [201, -8], [217, 8], [233, -6], [248, 10], [262, -4]].map(([x, r]) => <At key={x} x={x} y={262} r={r}><S d="M0 0Q-14 -6 -10 -18Q-4 -15 0 -21Q4 -15 10 -18Q14 -6 0 0Z" f={r > 0 ? 'md' : 'm'} sh={1} /></At>)}
          {[[180, 256], [254, 256], [217, 261]].map(([x, y]) => <g key={x}><O x={x} y={y} r={8.500} f="l" sh={1.500} /><O x={x} y={y} r={6.500} f="i" /><path d={`M${x} ${y - 6}V${y + 6}M${x - 5} ${y - 3}L${x + 5} ${y + 3}M${x - 5} ${y + 3}L${x + 5} ${y - 3}`} stroke={C.l} strokeWidth="1.500" /></g>)}
        </>
      ) : (
        <>
          <Puffs x={392} y={267} /><Magpie x={414} y={161} s={0.62} flip holds={<O x={-3} y={2} r={6} f="x" sh={1} />} />
          <At x={442} y={166} s={0.68}><Dish of="raisin.b" /></At>
          <g transform="translate(560 266)">{[-24, 0, 24].map((x, i) => <g key={x} transform={`translate(${x} ${i % 2 ? 0 : 0})`}><S d="M-11 0V-24Q-11 -28 -8 -28H8Q11 -28 11 -24V0Z" f={['h', 'x', 'w'][i]} sh={1.500} /><P d="M-11 -20H11V-8H-11Z" f="i" /><S d={scallop(-13, -30, 5.200, 5, 4, -36)} f="i" sh={1} /></g>)}</g>
        </>
      )}
    </>
  ) },
  { far: 0.8, draw: side => (side ? (
    <><At x={516} y={404} s={0.62}><GuestFigure who="citron" /></At><At x={344} y={408} s={0.62}><BarnabeFigure mood="laugh" l={[[-60, -190], [-40, -150]]} r={[[56, -210], [70, -252]]} rh="hold"><g transform="translate(72 -268)"><P d="M-3 0L-5 -30H5L3 0Z" f="i" /><S d="M-9 -46Q-9 -56 0 -56Q9 -56 9 -46Q9 -32 0 -32Q-9 -32 -9 -46Z" f="i" sh={1} /><O y={-45} r={6} f="h" /></g></BarnabeFigure></At></>
  ) : (
    <At x={66} y={406} s={0.62}><OliveFigure mood="doubt" l={[[-50, -192], [-36, -160]]} r={[[58, -204], [84, -222]]} rh="flat"><g transform="translate(92 -238)"><S d="M-28 -2H30L22 5H-20Z" f="i" /><g transform="translate(0 -24)">{ENGLISH.prune()}</g></g></OliveFigure></At>
  )) },
  frame({ drape: ['#8f2409', '#42160d'], cloth: '#2f0f09', hem: '#ff9a5c', bulb: '#ffd98a', shell: ['#ffb274', '#b5370f'], cut: 'zig' }),
];
