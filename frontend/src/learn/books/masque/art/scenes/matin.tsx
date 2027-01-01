// The last picture: seven in the morning, a table by the window, and a guest who has not gone home. 600 by 420.
import { At, bars, C, Clip, L, Magpie, O, P, S, scallop, Sym } from '../kit';
import { OnStick } from '../dominos';

const PANE = 'M110 -20H490V318H110Z';
export const Morning = () => (
  <svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMax slice" className="mq-end-art" aria-hidden="true">
    <P d="M-60 -20H660V440H-60Z" f="w" /><P d={bars(-56, -20, 720, 350, 26, 12)} f="#7a1246" />
    {/* The sun comes up over the roofs */}
    <Clip d={PANE}>
      <P d={PANE} f="b" />
      {Array.from({ length: 15 }, (_, i) => { const a = Math.PI * (i / 14), b = a + 0.1; return <path key={i} d={`M300 262L${(300 - 420 * Math.cos(a - 0.05)).toFixed(0)} ${(262 - 420 * Math.sin(a - 0.05)).toFixed(0)}L${(300 - 420 * Math.cos(b - 0.05)).toFixed(0)} ${(262 - 420 * Math.sin(b - 0.05)).toFixed(0)}Z`} fill={C.c} />; })}
      <O x={300} y={262} r={96} f="c" /><O x={300} y={262} r={74} f="i" /><O x={300} y={262} r={54} f="l" />
      <P d="M100 268L134 240V226H142V236L168 252V240H232V218L252 204L272 218V246H330V230H338V244L372 228V212H380V226L410 246V232H470L500 214V330H100Z" f="v" />
      <P d="M100 292L150 270H214V262H224V270L262 286H322L356 262L390 286H440V276H448V286L500 268V330H100Z" f="q" />
      {[[246, 226], [256, 226], [420, 246], [440, 246], [182, 256], [350, 280]].map(([x, y]) => <P key={`${x}${y}`} d={`M${x} ${y}h5v8h-5Z`} f="l" />)}
    </Clip>
    <P d="M290 -20H310V318H290ZM110 118H490V130H110Z" f="p" /><P d="M96 -20H112V318H96ZM488 -20H504V318H488Z" f="p" /><P d="M290 -20H293V318H290ZM110 118H490V121H110Z" f="v" />
    {/* The curtains, tied for the day */}
    <g transform="translate(300 0)"><Sym>
      <S d="M-370 -20H-126Q-132 96 -226 168Q-214 260 -204 336H-370Z" f="r" sh={5} />
      <Clip d="M-370 -20H-126Q-132 96 -226 168Q-214 260 -204 336H-370Z"><path d="M-164 -20Q-176 86 -246 164M-206 -20Q-214 80 -262 162M-250 -20Q-254 80 -276 160M-292 -20Q-292 70 -290 160M-236 176Q-232 260 -226 340M-254 178Q-256 260 -256 340M-272 178Q-282 260 -288 340" fill="none" stroke={C.w} strokeWidth="9" /></Clip>
      <S d="M-300 160Q-262 176 -220 158L-216 174Q-262 194 -300 178Z" f="x" sh={3} />
    </Sym></g>
    {/* The table */}
    <P d="M-60 330H660V440H-60Z" f="j" /><S d="M-60 318H660V338H-60Z" f="i" sh={0} /><S d={scallop(-60, 366, 48, 15, 20, 332)} f="i" sh={4} /><P d={bars(-48, 338, 700, 24, 48, 5)} f="b" />
    {/* A bowl of coffee, a croissant, what is left of the night */}
    <L d="M150 236Q140 222 150 208Q160 194 150 180M174 238Q164 224 174 210Q184 196 174 184" s="i" w={5} cap="round" />
    <S d="M112 254H212Q212 304 180 318H144Q112 304 112 254Z" f="y" sh={3} /><P d="M162 254H212Q212 304 180 318H162Z" f="#463d8a" /><O x={162} y={254} r={50} ry={9} f="z" /><O x={162} y={255} r={43} ry={6.500} f="#4d2717" /><P d="M116 276Q162 288 208 276L206 284Q162 296 119 284Z" f="i" />
    <S d="M222 318Q218 292 244 280Q276 268 302 284Q322 296 318 320Q308 306 292 306Q268 302 250 310Q236 314 222 318Z" f="x" sh={3} /><path d="M246 280Q240 294 248 310M270 274Q268 290 272 305M292 279Q294 292 290 306" fill="none" stroke={C.d} strokeWidth="4" /><path d="M250 282Q266 275 284 280" fill="none" stroke={C.l} strokeWidth="5" strokeLinecap="round" />
    <At x={56} y={226} r={-13} s={0.98}><OnStick id="soleil" /></At>
    <Magpie x={452} y={322} s={1.75} holds={<At r={-14}><circle r="9" cy="8" fill="none" stroke={C.x} strokeWidth="4" /><O y={-2} r={4.500} f="h" /></At>} />
  </svg>
);
