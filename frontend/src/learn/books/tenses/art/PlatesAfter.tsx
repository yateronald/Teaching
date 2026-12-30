// The pictures of hours VIII, X, XI and XII, and of the end of the story.
import { onDial, rosette, seeded, ticks } from '../../art/geometry';
import { BLUE, Clock, GOLD, Houses, INK, LIGHT, PAPER, RED } from './kit';

/** The tall clock of the story, its foot at 0 0. */
function TallClock({ lit }: { lit?: true }) {
  const [hx, hy] = onDial(0, -148, 13, 11 + 50 / 60);
  const [mx, my] = onDial(0, -148, 20, 10);
  return (
    <g>
      <path d="M-34 0V-172Q0 -206 34 -172V0Z" fill="#7a4520" /><path d="M-40 -10H40V0H-40ZM-38 -118H38V-111H-38Z" fill="#532c12" /><path d="M-24 -102H24V-18H-24Z" fill="#2a1409" stroke="#a8682f" strokeWidth="2" />
      <circle cx="0" cy="-148" r="28" fill={GOLD} /><circle cx="0" cy="-148" r="25" fill={lit ? '#fff3c9' : PAPER} />
      <path d={ticks(0, -148, 18, 22.500, 12)} stroke={INK} strokeWidth="1.600" /><path d={`M0 -148L${hx} ${hy}M0 -148L${mx} ${my}`} stroke={INK} strokeWidth="2.600" strokeLinecap="round" /><circle cy="-148" r="2.200" fill={INK} /><circle cx="0" cy="-138" r="1.900" fill="#8a5f1d" />
      <path d="M0 -102V-48" stroke={GOLD} strokeWidth="2" /><circle cx="0" cy="-40" r="10" fill={GOLD} /><circle cx="-3" cy="-43" r="3.500" fill={LIGHT} />
    </g>
  );
}

/** The ladder is up, the bucket is full, the key is out of its drawer. */
export function Workbench() {
  return (
    <>
      <rect width="240" height="300" fill="#cfe0cf" /><path d="M0 0H240V212H0Z" fill="#d9e6d2" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${i * 30} 0V212`} stroke="#c3d6c0" strokeWidth="6" />)}
      <path d="M0 0L150 0L240 150V212H104Z" fill="#fff8dc" opacity=".55" />
      <path d="M0 212H240V300H0Z" fill="#a8713f" /><path d="M0 212H240V218H0Z" fill="#7a4520" />
      <Clock x={40} y={52} r={17} h={9} m={15} rim={RED} /><Clock x={86} y={34} r={12} h={2} m={40} rim={BLUE} /><Clock x={34} y={104} r={12} h={5} m={5} />
      <g transform="translate(160 232) scale(1.080)"><TallClock /></g>
      {/* The ladder */}
      <g stroke="#8a5a2b" strokeWidth="6" strokeLinecap="round"><path d="M52 250L104 48M84 250L128 48" /><path d="M58 226H88M65 199H94M72 172H100M79 145H106M86 118H112M93 91H118M99 66H123" strokeWidth="5" /></g>
      <g stroke="#b98a5c" strokeWidth="1.500"><path d="M51 246L103 50M83 246L127 50" /></g>
      <path d="M94 88C104 82 120 84 126 92L122 112L114 106L108 114L98 108Z" fill="#fffaf0" stroke="#c9b98f" strokeWidth="1" />
      {/* The workbench: the key */}
      <path d="M0 246H240V300H0Z" fill="#7a4520" /><path d="M0 246H240V254H0Z" fill="#a8682f" />
      <path d="M150 268H226V292H150Z" fill="#532c12" /><path d="M142 264H234V280H142Z" fill="#a8682f" stroke="#532c12" strokeWidth="1.500" /><circle cx="188" cy="272" r="3" fill={GOLD} />
      <g transform="translate(70 262) rotate(-14)">
        <g transform="translate(2.500 3.500)" fill="#2a1409" opacity=".45"><path d="M-46 0A15 13 0 1 1 -16 0A15 13 0 1 1 -46 0ZM-18 -3.500H44V3.500H-18Z" /></g>
        <path d="M-18 -4H44V4H-18ZM36 4H44V15H40V11H36ZM26 4H32V12H26Z" fill={GOLD} stroke="#8a5f1d" strokeWidth="1.200" /><path fillRule="evenodd" d="M-31 -14C-20 -14 -15 -6 -15 0S-20 14 -31 14S-47 6 -47 0S-42 -14 -31 -14ZM-31 -8C-37 -8 -41 -4 -41 0S-37 8 -31 8S-21 4 -21 0S-25 -8 -31 -8Z" fill={GOLD} stroke="#8a5f1d" strokeWidth="1.200" /><path d="M-10 -6H-5V6H-10Z" fill={LIGHT} stroke="#8a5f1d" strokeWidth="1" />
      </g>
    </>
  );
}

/** The courtyard, on Saturday, when everything will be ready. */
export function Courtyard() {
  const rnd = seeded(77);
  const chair = (x: number, flip = 1) => <g key={x} transform={`translate(${x} 236) scale(${flip} 1)`}><path d="M-9 -34V22M-9 0H11M11 0V22" stroke="#17463f" strokeWidth="3.600" fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M-9 -31H-9M-9 -22H-9" stroke="#17463f" strokeWidth="7" /></g>;
  return (
    <>
      <rect width="240" height="300" fill="#f7e6b8" /><path d="M0 0H240V62H0Z" fill="#a9d3cf" /><circle cx="54" cy="30" r="15" fill="#f8d46a" />
      <path d="M0 62H240V214H0Z" fill="#edcf96" /><path d="M0 58H240V66H0Z" fill="#c2573c" />
      <path d="M12 88H52V132H12ZM188 88H228V132H188Z" fill="#33508f" /><path d="M12 88H52V132H12ZM32 88V132M12 110H52M188 88H228V132H188ZM208 88V132M188 110H228" fill="none" stroke="#fffaf0" strokeWidth="3" /><path d="M4 88H12V132H4ZM52 88H60V132H52ZM180 88H188V132H180ZM228 88H236V132H228Z" fill="#17695a" />
      <path d="M90 214V118A30 30 0 0 1 150 118V214Z" fill="#8a5a2b" /><path d="M96 214V120A24 24 0 0 1 144 120V214Z" fill="#2a1720" /><path d="M96 214V120A24 24 0 0 1 120 96V214Z" fill="#fbe3a6" opacity=".7" />
      <path d="M0 214H240V300H0Z" fill="#dcb47e" /><path d="M0 232H240M0 254H240M0 280H240M30 214V232M84 214V232M150 214V232M206 214V232M56 232V254M176 232V254M224 232V254M20 254V280M212 254V280M50 280V300M120 280V300M190 280V300" stroke="#c79c64" strokeWidth="1.400" />
      {/* The flags */}
      <path d="M-4 70Q60 100 122 74T244 72" fill="none" stroke="#7a4520" strokeWidth="1.200" />
      {[[14, 78, RED], [38, 85, '#17695a'], [62, 87.500, GOLD], [86, 84, BLUE], [110, 78, RED], [136, 72, '#17695a'], [160, 71, GOLD], [184, 72, BLUE], [208, 73.500, RED]].map(([x, y, c]) => <path key={x} d={`M${Number(x) - 7} ${y}H${Number(x) + 7}L${x} ${Number(y) + 14}Z`} fill={String(c)} />)}
      {/* The tree in flower */}
      <path d="M206 238C204 200 208 176 198 152M205 190C214 178 222 172 230 168" stroke="#6b3b1a" strokeWidth="7" fill="none" strokeLinecap="round" />
      <g>{Array.from({ length: 58 }, (_, i) => { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * 40; return <circle key={i} cx={(208 + r * Math.cos(a) * 1.150).toFixed(1)} cy={(140 + r * Math.sin(a) * 0.850).toFixed(1)} r={(5 + rnd() * 5).toFixed(1)} fill={['#f6c7cf', '#f9dbe0', '#eda9b6'][i % 3]} />; })}</g>
      <g fill="#eda9b6">{[[150, 262], [176, 288], [222, 268], [196, 250], [30, 284], [84, 292]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="3" ry="1.800" transform={`rotate(${x} ${x} ${y})`} />)}</g>
      {/* The table */}
      <ellipse cx="112" cy="276" rx="92" ry="10" fill="#8a5a2b" opacity=".25" />
      {chair(26)}{chair(198, -1)}
      <path d="M42 214H182L190 262H34Z" fill="#fffdf6" /><path d="M42 214H182L183.300 222H40.700Z" fill="#fff" /><path d="M34 262q10 8 20 0t20 0t20 0t19 0t19 0t19 0t19 0t20 0L186 240H38Z" fill="#f3ead2" /><path d="M62 224L58 260M92 224L90 262M132 224L134 262M162 224L166 260" stroke="#dccba0" strokeWidth="1.200" />
      <g fill="#fffaf0" stroke={BLUE} strokeWidth="1.600"><ellipse cx="66" cy="212" rx="13" ry="3.600" /><ellipse cx="158" cy="212" rx="13" ry="3.600" /><ellipse cx="96" cy="217" rx="13" ry="3.600" /></g>
      <path d="M118 212V196Q112 190 115 182H129Q132 190 126 196V212Z" fill="#c2573c" transform="translate(4 0)" /><g fill="#f2a53a"><circle cx="121" cy="174" r="5" /><circle cx="131" cy="172" r="5" /><circle cx="126" cy="165" r="5" /></g><path d="M121 178V184M131 177V184M126 170V184" stroke="#17695a" strokeWidth="1.600" />
      <path d="M78 206Q86 194 94 206Z" fill="#c98d56" /><path d="M82 203L84 199M87 202L88 198" stroke="#8a5a2b" strokeWidth="1.200" />
    </>
  );
}

/** The train she did not take: it is made of stars. */
export function OtherTrain() {
  const rnd = seeded(29);
  const car = (x: number) => <g key={x}><path d={`M${x} 96H${x + 58}V130H${x}ZM${x + 6} 103H${x + 18}V115H${x + 6}ZM${x + 23} 103H${x + 35}V115H${x + 23}ZM${x + 40} 103H${x + 52}V115H${x + 40}Z`} />{[13, 45].map(w => <circle key={w} cx={x + w} cy="134" r="5" />)}</g>;
  return (
    <>
      <rect width="240" height="300" fill="#3a2358" /><path d="M0 0H240V70H0Z" fill="#2c1a47" /><path d="M0 150H240V240H0Z" fill="#54327a" />
      <g fill="#f3e4ff">{Array.from({ length: 60 }, (_, i) => <circle key={i} cx={(rnd() * 240).toFixed(1)} cy={(rnd() * 176).toFixed(1)} r={(0.4 + rnd() * 1).toFixed(1)} opacity={(0.4 + rnd() * 0.500).toFixed(2)} />)}</g>
      {/* The train of stars */}
      <g transform="rotate(-9 120 116)">
        <path d="M-20 140H270" stroke="#e3c8ff" strokeWidth="1.500" strokeDasharray="1 5" strokeLinecap="round" />
        <g fill="none" stroke="#f3e4ff" strokeWidth="1.500" strokeDasharray="3.500 3" strokeLinejoin="round">
          {car(-8)}{car(56)}
          <path d="M120 130V92H140V102H176Q190 104 192 122V130ZM126 98H135V109H126ZM166 102V88H174V102" /><circle cx="133" cy="133" r="7" /><circle cx="154" cy="134" r="5.500" /><circle cx="172" cy="134" r="5.500" />
        </g>
        <path d="M170 82C164 70 176 66 168 56C162 48 178 44 172 32" stroke="#e3c8ff" strokeWidth="2" strokeDasharray="1 5" fill="none" strokeLinecap="round" />
        <path d="M192 118L240 108V134Z" fill="#f3e4ff" opacity=".14" />
        <g fill={LIGHT}>{[[-8, 96], [50, 96], [56, 130], [114, 96], [120, 92], [140, 92], [192, 122], [174, 88], [50, 130]].map(([x, y]) => <path key={`${x}-${y}`} d={`M${x} ${y - 4}L${x + 1.100} ${y - 1.100}L${x + 4} ${y}L${x + 1.100} ${y + 1.100}L${x} ${y + 4}L${x - 1.100} ${y + 1.100}L${x - 4} ${y}L${x - 1.100} ${y - 1.100}Z`} />)}</g>
        {/* Someone at the window */}
        <path d="M80 115V110C80 107 83 105.500 85 105.500S90 107 90 110V115Z" fill="#8fb0f0" /><circle cx="85" cy="102.500" r="3" fill="#f3e4ff" />
      </g>
      {/* The town, and one lamp */}
      <Houses base={246} fill="#271642" lit="#ffffff18" seed={12} row={[[-10, 52, 196, 22], [40, 44, 208, 16], [150, 46, 204, 18], [194, 56, 190, 24]]} />
      <path d="M82 246V194L96 176H140L154 194V246Z" fill="#1c0f33" /><path d="M94 208H142V238H94Z" fill={LIGHT} /><path d="M118 208V238M94 223H142" stroke="#1c0f33" strokeWidth="2.400" /><circle cx="118" cy="222" r="46" fill={LIGHT} opacity=".12" />
      <path d="M100 238V232C100 226 104 224 107 224S114 226 114 232V238Z" fill="#1c0f33" /><circle cx="107" cy="219" r="4.200" fill="#1c0f33" />
      <path d="M0 246Q120 236 240 246V300H0Z" fill="#cdbbe4" /><path d="M94 244H142L168 300H68Z" fill={LIGHT} opacity=".5" />
      <path d="M0 270Q90 258 240 272V300H0Z" fill="#b7a1d6" opacity=".6" />
    </>
  );
}

/** Saturday, almost noon: someone walks up the street and hides something behind his back. */
export function Bouquet() {
  return (
    <>
      <rect width="240" height="300" fill="#f3dfb0" /><path d="M0 0H240V120H0Z" fill="#cfd8ea" /><circle cx="122" cy="92" r="30" fill="#fbeeb8" />
      <path d="M96 150L100 118H108L112 104L116 118H132L136 150Z" fill="#b9a7c9" />
      {/* Both sides of the street */}
      <path d="M0 6L92 104V196L0 240Z" fill="#8f6fae" /><path d="M0 6L92 104V112L0 22Z" fill="#6b3a86" />
      <path d="M8 66L24 78V116L8 110ZM36 88L48 97V128L36 124ZM58 104L67 111V137L58 134ZM76 118L82 123V144L76 142Z" fill="#f7e6b8" /><path d="M8 150L26 150V226L8 234ZM38 150L52 151V212L38 219Z" fill="#54327a" /><path d="M62 152L86 153V196L62 206Z" fill="#c9a3dc" />
      <path d="M240 6L148 104V196L240 240Z" fill="#c2573c" /><path d="M240 6L148 104V112L240 22Z" fill="#8f3a2a" />
      <path d="M232 66L216 78V116L232 110ZM204 88L192 97V128L204 124ZM182 104L173 111V137L182 134ZM164 118L158 123V144L164 142Z" fill="#fbeac0" /><path d="M240 138L186 146V158L240 156Z" fill={PAPER} /><path d="M234 168L190 166V214L234 234Z" fill="#7c1420" /><path d="M228 174L196 171V206L228 220Z" fill={LIGHT} />
      <g transform="translate(212 194) scale(.9 1)"><Clock x={0} y={0} r={10} h={11} m={40} /></g>
      <path d="M0 240L92 196H148L240 240V300H0Z" fill="#e2c492" /><path d="M92 196H148L240 240V246L146 200H94L0 246V240Z" fill="#cda871" /><path d="M106 200L70 300M134 200L170 300M120 200V300M80 216H160M56 238H184M22 268H218" stroke="#d1ae78" strokeWidth="1.300" />
      {/* Émile, from behind */}
      <path d="M84 288C40 288 14 296 -10 306H140C150 296 146 288 130 286Z" fill="#6b3a86" opacity=".32" />
      <path d="M104 250L102 288M133 250L136 288" stroke="#3b2a4a" strokeWidth="13" strokeLinecap="round" /><path d="M94 288H109V294H90ZM129 288H144L148 294H129Z" fill="#2a1720" />
      <path d="M118 148C96 150 88 164 86 188L84 262Q118 272 154 262L151 188C149 164 141 150 118 148Z" fill="#33508f" /><path d="M118 196V266" stroke="#24407c" strokeWidth="2" /><path d="M100 152Q118 162 137 152L134 146H103Z" fill="#24407c" />
      <path d="M105 146V128H131V146Q118 152 105 146Z" fill="#e8b98f" /><path d="M101 126C100 140 106 146 118 146S136 140 135 126Z" fill="#e9e4da" /><path d="M99 128Q97 122 101 121M137 128Q139 122 135 121" stroke="#e8b98f" strokeWidth="5" strokeLinecap="round" />
      <path d="M100 124C100 104 106 98 118 98S136 104 136 124Z" fill="#6b4a2e" /><path d="M88 126Q118 114 148 126Q144 133 118 131T88 126Z" fill="#7d5a3a" /><path d="M100 120Q118 114 136 120V125Q118 119 100 125Z" fill="#2a1720" />
      {/* The arms behind, and the flowers */}
      <path d="M90 176C78 196 82 214 106 220M147 176C160 196 156 214 130 220" stroke="#2b4785" strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M116 224L92 178L110 168L122 168L138 176Z" fill="#fffaf0" stroke="#dccba0" strokeWidth="1.200" /><path d="M112 226L104 246M117 226L116 250M122 226L128 246" stroke="#17695a" strokeWidth="3" strokeLinecap="round" />
      <circle cx="112" cy="222" r="7" fill="#e8b98f" /><circle cx="123" cy="222" r="7" fill="#e8b98f" /><path d="M106 214L114 206H124L130 214Z" fill="#e2582f" />
      <g stroke="#17695a" strokeWidth="2"><path d="M100 178L92 160M110 172L108 150M122 172L126 150M132 178L142 162" /></g>
      {[[91, 160, RED], [107, 150, '#f2a53a'], [125, 149, RED], [142, 161, '#f2a53a'], [99, 172, '#f2a53a'], [116, 165, '#e2582f'], [133, 173, RED]].map(([x, y, c]) => <path key={x} transform={`translate(${x} ${y})`} d="M0 9C-8 8 -9 -2 -7 -9L-3 -4L0 -11L3 -4L7 -9C9 -2 8 8 0 9Z" fill={String(c)} />)}
    </>
  );
}

/** Noon. */
export function Noon() {
  const [hx, hy] = onDial(120, 128, 40, 11 + 50 / 60);
  const [mx, my] = onDial(120, 128, 60, 10);
  const HOURS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  return (
    <>
      <rect width="240" height="300" fill="#7fb6c9" /><path d={ticks(120, 128, 90, 300, 36)} stroke="#f9dd9c" strokeWidth="7" opacity=".6" /><path d={ticks(120, 128, 96, 118, 72, i => i % 2 === 0)} stroke="#fff3c9" strokeWidth="2.400" />
      <circle cx="120" cy="128" r="96" fill="#f8d46a" opacity=".5" /><circle cx="120" cy="128" r="88" fill={GOLD} /><circle cx="120" cy="128" r="82" fill="#fff6d8" /><path d={rosette(120, 128, 40, { waves: 16, lines: 8, depth: 0.27 })} fill="none" stroke="#dba545" strokeWidth=".6" />
      <path d={ticks(120, 128, 76, 81, 60, i => i % 5 === 0)} stroke="#a08250" strokeWidth=".8" /><path d={ticks(120, 128, 74, 81, 12)} stroke={RED} strokeWidth="2" />
      <g className="bk-cover-serif" textAnchor="middle" fontSize="15" fill={RED}>{HOURS.map((h, i) => { const [x, y] = onDial(120, 128, 62, i); return <text key={h} x={x} y={y + 5}>{h}</text>; })}</g>
      <path d={`M120 128L${hx} ${hy}`} stroke={INK} strokeWidth="6" strokeLinecap="round" /><path d={`M120 128L${mx} ${my}`} stroke={INK} strokeWidth="4" strokeLinecap="round" /><circle cx="120" cy="128" r="6" fill={INK} /><circle cx="120" cy="128" r="2.400" fill={GOLD} />
      <Houses base={304} fill="#c2573c" lit={LIGHT} seed={31} row={[[-10, 48, 256, 20], [34, 40, 262, 14], [70, 36, 250, 20], [136, 40, 254, 18], [172, 36, 264, 14], [204, 50, 248, 22]]} />
      <path d="M104 304V238H138V304Z" fill="#8f3a2a" /><path d="M100 240Q104 216 121 214Q138 216 142 240Z" fill="#33508f" /><path d="M118 214V200H124V214Z" fill="#33508f" /><path d="M121 200V190M117 194H125" stroke={GOLD} strokeWidth="1.800" /><path d="M113 254A8 8 0 0 1 129 254V272H113Z" fill={LIGHT} />
      <g fill="none" stroke="#fffaf0" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round"><path d="M22 44q6 -7 11 0q5 -7 11 0M206 34q5 -6 9 0q5 -6 9 0M34 66q4 -5 8 0q4 -5 8 0M196 62q4 -5 8 0q4 -5 8 0" /></g>
    </>
  );
}
