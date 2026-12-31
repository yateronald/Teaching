// The openings of the chapters 2 to 4: the petrol station, the roundabout, the forest.
import { CarSide, CarTop } from './car';
import { C, dark } from './ink';
import { Cloud, Fir, Sun, Tree } from './kit';
import { Person } from './people';
import { dashes, strip, type Lay } from './road';
import { Posted } from './signs';

/** 2. The petrol station, just before eight. The prices are those of the small words. */
export function Station() {
  const pump = (x: number, y: number, s: number, word: string, c: string) => (
    <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-17 0V-74Q-17 -80 -11 -80H11Q17 -80 17 -74V0Z" fill={c} /><path d="M8 -80H11Q17 -80 17 -74V0H8Z" fill={dark(c)} /><path d="M-12 -72H12V-48H-12Z" fill="#fff" /><text y="-55" textAnchor="middle" fontSize="13" className="cg-sign-t" fill={C.ink}>{word}</text><path d="M-12 -42H12V-36H-12Z" fill={dark(c, 0.4)} /><path d="M17 -58H22Q27 -58 27 -50V-20Q27 -12 21 -12T17 -20" fill="none" stroke={C.tar0} strokeWidth="3" /><path d="M-20 0H20V4H-20Z" fill={C.kerb} /></g>
  );
  return (
    <>
      <path d="M0 0H300V420H0Z" fill="#cfe9f5" /><path d="M0 130H300V240H0Z" fill="#fdeec6" /><Sun x={64} y={232} r={[104, 74, 44]} inks={['#feeab2', '#fddf90', '#fff7df']} /><Cloud x={226} y={132} s={0.5} /><Cloud x={26} y={150} s={0.4} flip />
      <path d="M0 236Q60 208 130 226T300 216V270H0Z" fill="#9cc177" /><path d="M0 250Q90 232 170 246T300 240V280H0Z" fill="#7daf60" /><Tree x={20} y={262} s={0.5} /><Tree x={44} y={258} s={0.38} c="#63a657" />
      <path d="M0 262H300V420H0Z" fill="#b6bbc0" /><path d="M0 262H300V266H0Z" fill="#d5d9dc" /><path d="M0 334H300V420H0Z" fill={C.tar} /><path d="M0 330H300V335H0Z" fill="#fff" />
      {/* the shop */}
      <path d="M176 196H300V272H176Z" fill="#f4f1e8" /><path d="M176 190H300V202H176Z" fill={C.green} /><path d="M186 212H226V262H186ZM232 212H300V262H232Z" fill="#ffe28f" /><path d="M186 232H226V235H186ZM186 246H226V249H186ZM232 232H262V235H232ZM232 246H262V249H232Z" fill={C.wood} />
      <g fill={C.car}><path d="M189 225H195V232H189ZM207 239H214V246H207ZM236 239H243V246H236Z" /></g><g fill={C.red}><path d="M198 224H203V232H198ZM189 239H196V246H189ZM248 224H256V232H248Z" /></g><g fill={C.blue}><path d="M206 226H214V232H206ZM198 238H204V246H198ZM238 225H244V232H238Z" /></g><path d="M268 206H290V272H268Z" fill="#33485e" /><path d="M271 209H287V269H271Z" fill="#fff3c9" />
      <Person who="farid" x={279} y={271} s={0.29} mood="smile" left={[-20, -10]} right={[34, 110]} />
      {/* the roof over the pumps */}
      <path d="M120 176H132V300H120ZM252 176H266V304H252Z" fill="#e9ecee" /><path d="M128 176H132V300H128ZM261 176H266V304H261Z" fill="#c3c9ce" />
      <path d="M92 146L300 132V166L92 172Z" fill="#fff" /><path d="M92 158L300 148V166L92 172Z" fill={C.yellow} /><path d="M92 172L300 166V172L104 178Z" fill="#98a0a8" />
      {pump(150, 296, 0.96, 'le', C.green)}{pump(222, 298, 0.96, 'des', C.blue)}
      {/* the prices */}
      <path d="M55 176H61V330H55ZM87 176H93V330H87Z" fill="#8a919a" /><path d="M46 122H102V262H46Z" fill={dark(C.blue, 0.3)} /><path d="M46 122H98V262H46Z" fill={C.blue} /><path d="M50 126H94V148H50Z" fill="#fff" /><path d="M63 131H71V144H63ZM73 133L79 137V143" fill={C.ink} /><path d="M72 134L78 138V142" fill="none" stroke={C.ink} strokeWidth="2" /><path d="M61.500 144H73V146H61.500Z" fill={C.ink} />
      {[['un', '1,11'], ['le', '1,85'], ['du', '1,79'], ['de', '0,00']].map(([w, p], i) => <g key={w} transform={`translate(50 ${153 + i * 26})`}><path d="M0 0H44V22H0Z" fill={C.ink} /><text x="3.500" y="15.500" fontSize="11.500" className="cg-sign-t" fill={C.yellow}>{w}</text><text x="41" y="15.500" textAnchor="end" fontSize="8.200" className="cg-sign-t" fill="#fff">{p}</text></g>)}
      <Person who="nils" x={122} y={332} s={0.56} mood="worry" left={[-14, 0]} right={[40, 74]} /><CarSide x={190} y={352} s={0.92} riders={[{ who: 'ines', mood: 'smile' }]} />
    </>
  );
}

/** 3. The roundabout, from the air: five roads, and one small car that has to choose. */
export function Round() {
  const cx = 150, cy = 232, arm = (a: number, len = 260) => { const r = (a * Math.PI) / 180, x = Math.cos(r), y = Math.sin(r); const p = (d: number, w: number) => `${Math.round((cx + x * d - y * w) * 10) / 10} ${Math.round((cy + y * d + x * w) * 10) / 10}`; return { road: `M${p(60, -17)}L${p(len, -17)}L${p(len, 17)}L${p(60, 17)}Z`, line: `M${p(92, 0)}L${p(len, 0)}`, stop: `M${p(84, 2)}L${p(84, 16)}`, at: (d: number, w: number) => [cx + x * d - y * w, cy + y * d + x * w] as const }; };
  const arms = [90, 162, 234, 306, 18], field = (d: string, c: string) => <path d={d} fill={c} />;
  return (
    <>
      <path d="M0 0H300V420H0Z" fill="#9cc65e" />{field('M0 0H150V150L0 210Z', '#b9d26a')}{field('M150 0H300V190L150 150Z', '#8fbd63')}{field('M0 214L120 262V420H0Z', '#7fb35c')}{field('M190 262L300 226V420H176Z', '#c8d873')}{field('M0 120L74 146L0 176Z', '#dcd27a')}
      <path d="M200 420L300 300V318L216 420ZM230 420L300 334V350L244 420ZM258 420L300 368V384L272 420Z" fill="#b1c75f" /><path d="M0 300L70 420H52L0 332ZM0 350L34 420H18L0 382Z" fill="#6ea450" />
      {arms.map(a => { const { road } = arm(a); return <path key={a} d={road} fill={C.tar} stroke="#e8edd6" strokeWidth="3" />; })}
      <circle cx={cx} cy={cy} r="80" fill="#e8edd6" /><circle cx={cx} cy={cy} r="77.500" fill={C.tar} /><circle cx={cx} cy={cy} r="59" fill="none" stroke="#fff" strokeWidth="1.600" strokeDasharray="9 7" />
      {arms.map(a => { const { road, line, stop } = arm(a); return <g key={a}><path d={road} fill={C.tar} /><path d={line} stroke="#fff" strokeWidth="1.800" strokeDasharray="9 7" /><path d={stop} stroke="#fff" strokeWidth="3" strokeDasharray="4 2.500" /></g>; })}
      <circle cx={cx} cy={cy} r="42" fill="#fff" /><circle cx={cx} cy={cy} r="39" fill="#5fa552" /><circle cx={cx + 3} cy={cy + 4} r="27" fill="#4c8c45" /><circle cx={cx} cy={cy} r="27" fill="#ffd24a" />
      {Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5; return <circle key={i} cx={Math.round(cx + Math.cos(a) * 20)} cy={Math.round(cy + Math.sin(a) * 20)} r="4.600" fill={i % 2 ? C.red : '#fff'} />; })}
      <circle cx={cx} cy={cy} r="11" fill={C.blue} /><g transform={`translate(${cx} ${cy}) scale(.2)`}><circle r="42" fill={C.blue} /></g>
      <path d={`M${cx - 6} ${cy + 1.500}A6 6 0 1 1 ${cx + 2} ${cy + 5.500}`} fill="none" stroke="#fff" strokeWidth="2.400" /><path d={`M${cx - 10} ${cy}H${cx - 2}L${cx - 6} ${cy + 6}Z`} fill="#fff" />
      <g>{[[30, 250, 11], [52, 262, 8], [24, 272, 8], [252, 128, 12], [276, 140, 9], [262, 154, 8], [214, 330, 10], [232, 340, 8], [96, 336, 11], [112, 326, 7], [128, 96, 9]].map(([x, y, r]) => <g key={`${x}`}><circle cx={x + 3} cy={y + 4} r={r} fill="#5c8a3e" /><circle cx={x} cy={y} r={r} fill={C.leaf} /><circle cx={x - r * 0.25} cy={y - r * 0.25} r={r * 0.6} fill="#63b05c" /></g>)}</g>
      <g>{[[246, 306], [270, 318]].map(([x, y]) => <g key={x}><path d={`M${x + 3} ${y + 4}h22v16h-22Z`} fill="#8b9a4e" /><path d={`M${x} ${y}h22v8h-22Z`} fill={C.brick} /><path d={`M${x} ${y + 8}h22v8h-22Z`} fill="#c25b3d" /></g>)}</g>
      <CarTop x={159} y={330} s={0.36} a={0} /><CarTop x={96} y={208} s={0.34} a={24} paint="#2f80d2" /><CarTop x={236} y={262} s={0.34} a={106} paint="#fff" />
    </>
  );
}

/** 4. Two ways in the forest, and the sun between the trunks. */
export function Forest() {
  const l: Lay = { x: 150, y: 214, w: 118, h: 216 }, sky = '#e9f0a8';
  // The way that goes on, to the left, and the one that leaves it, to the right.
  const a: Lay = { ...l, bend: z => -34 * Math.max(0, z - 1.6) ** 1.4 }, b: Lay = { ...l, bend: z => 34 * Math.max(0, z - 1.6) ** 1.4 };
  const trunk = (x: number, y: number, w: number, c: string) => <path key={`${x}`} d={`M${x - w / 2} ${y}L${x - w * 0.36} -4H${x + w * 0.36}L${x + w / 2} ${y}Z`} fill={c} />;
  return (
    <>
      <path d="M0 0H300V420H0Z" fill="#7fae5b" /><path d="M0 0H300V230H0Z" fill="#c9dc7c" /><circle cx="150" cy="176" r="92" fill="#dbe88d" /><circle cx="150" cy="176" r="60" fill={sky} /><circle cx="150" cy="176" r="32" fill="#fbf8d2" />
      {[[18, 13], [44, 9], [66, 11], [84, 6], [214, 7], [232, 11], [256, 9], [284, 14]].map(([x, w]) => trunk(x, 226, w, '#8fae5a'))}{[[112, 5], [190, 5], [128, 3.500], [174, 4]].map(([x, w]) => trunk(x, 222, w, '#b4cd6c'))}
      <path d="M0 220Q40 208 80 218T150 214T226 218T300 212V420H0Z" fill="#6d9f4e" />
      <path d="M0 0L128 0L20 330H0ZM196 0H300V120L236 330ZM150 0H176L150 214Z" fill="#fbf8d2" opacity=".2" />
      <path d={strip(a, -1.08, 1.08, 0.9, 40, 60)} fill="#8a7a4a" /><path d={strip(b, -1.08, 1.08, 0.9, 40, 60)} fill="#8a7a4a" /><path d={strip(a, -1, 1, 0.9, 40, 60)} fill={C.tar} /><path d={strip(b, -1, 1, 0.9, 40, 60)} fill={C.tar} />
      <path d={dashes(a, 0, { from: 1.75, to: 6.5, gap: 0.5, len: 0.28, half: 0.03 }) + dashes(b, 0, { from: 1.75, to: 6.5, gap: 0.5, len: 0.28, half: 0.03 }) + dashes(l, 0, { from: 0.95, to: 1.7, gap: 0.3, len: 0.17, half: 0.02 })} fill="#fff" />
      <path d={strip(l, -0.95, -0.91, 0.9, 2) + strip(l, 0.91, 0.95, 0.9, 2)} fill="#fff" />
      <path d="M0 262L300 300V318L0 282Z" fill="#fbf8d2" opacity=".16" />
      {/* near */}
      {trunk(6, 340, 40, '#3a3a24')}{trunk(62, 292, 22, '#4b4a2c')}{trunk(292, 336, 42, '#3a3a24')}{trunk(240, 288, 20, '#4b4a2c')}
      <path d="M13 0H22L26 340H16ZM66 0H70L73 292H68Z" fill="#5d5b38" /><path d="M0 0H300V44Q276 66 248 50Q232 74 204 52Q190 60 178 40Q150 58 128 38Q108 64 86 46Q60 74 40 50Q18 70 0 52Z" fill="#2f6b3d" /><path d="M0 0H300V22Q270 44 236 26Q204 46 170 22Q132 44 96 24Q56 46 0 28Z" fill="#1f5230" />
      <path d="M-6 344Q12 300 34 322Q46 296 62 326Q76 312 84 344ZM216 344Q226 308 244 326Q256 298 274 324Q292 304 306 344Z" fill="#2f6b3d" />
      <Fir x={150} y={232} s={0.36} c="#4d8a45" /><Fir x={134} y={228} s={0.24} c="#6d9f4e" /><Fir x={168} y={229} s={0.26} c="#6d9f4e" />
      <Posted id="y-en" x={150} y={322} s={0.62} h={56} />
    </>
  );
}
