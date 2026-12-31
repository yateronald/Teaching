// The openings of the chapters 8 to 10: the hairpins, the closed road, the fog.
import { CarFront, CarSide } from './car';
import { Beam, Veil } from './fog';
import { C } from './ink';
import { Cone, Fir, Hut } from './kit';
import { Peak } from './mount';
import { Person } from './people';
import { dashes, spot, strip, type Lay } from './road';
import { Posted } from './signs';
import { Bolt, Heavy, Rain, Valise } from './storm';
import { Digger, Halt, Puddle, Stand } from './works';

/** A road seen from above, piece by piece: each one wider than the last. The walls first, then the edges, then the tar: no seam shows. */
const Bends = ({ all }: { all: [d: string, w: number, wall: string, dash: string][] }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round">{all.map(([d, w, c]) => <path key={d} d={d} stroke={c} strokeWidth={w * 1.06} transform={`translate(0 ${w * 0.46})`} />)}{all.map(([d, w]) => <path key={d} d={d} stroke="#dfe3e6" strokeWidth={w * 1.1} />)}{all.map(([d, w]) => <path key={d} d={d} stroke={C.tar} strokeWidth={w * 0.94} />)}{all.map(([d, w, , dash]) => <path key={d} d={d} stroke="#fff" strokeWidth={Math.max(0.7, w * 0.07)} strokeDasharray={dash} strokeLinecap="butt" />)}</g>;

/** 8. Three o'clock: twenty hairpins, the valley still in the sun, the storm behind. */
export function Hairpins() {
  return (
    <>
      <path d="M0 0H300V420H0Z" fill="#5d6b8c" /><path d="M0 118H300V200H0Z" fill="#8f9ab3" /><path d="M0 150H300V200H0Z" fill="#f3d9a0" /><path d="M0 164H300V200H0Z" fill="#fbe9b8" />
      <Peak x={18} y={196} w={150} h={64} c="#7d89a3" snow={0.26} /><Peak x={272} y={210} w={230} h={116} c="#6c7894" snow={0.3} lean={0.02} /><Peak x={128} y={190} w={120} h={34} c="#a5adbf" snow={0} />
      <path d="M0 184Q60 176 130 182T300 178V260H0Z" fill="#c9d06a" /><path d="M0 192Q80 186 150 192T300 190V300H0Z" fill="#a3c25a" /><path d="M60 190L120 186L128 194L70 198Z" fill="#f0c65a" />
      <Hut x={150} y={184} w={10} h={6} /><Hut x={164} y={186} w={9} h={6} c="#fff" /><Hut x={138} y={186} w={8} h={5} c="#fff" /><path d="M156 178V168L158.500 163L161 168V178Z" fill={C.cream} />
      <path d="M0 214Q70 196 150 206T300 196V420H0Z" fill="#7fa94c" /><path d="M0 246Q90 226 180 240T300 226V420H0Z" fill="#658f42" /><path d="M0 292Q80 272 170 282T300 270V420H0Z" fill="#4d7638" />
      <Bends all={[['M196 200Q176 203 160 206Q150 209 162 212L208 217', 5, '#5d7f3c', '3 3'], ['M208 217Q222 219 208 224L118 233', 8, '#557838', '4 4'], ['M118 233Q96 237 116 244L226 254', 12, '#4b6d33', '6 5'], ['M226 254Q262 260 228 270L88 285', 18, '#41602c', '8 7'], ['M88 285Q36 293 88 308L320 332', 27, '#375326', '12 9']]} />
      {[[34, 236, 0.3], [52, 240, 0.36], [18, 250, 0.42], [276, 236, 0.34], [292, 246, 0.44], [262, 232, 0.28], [150, 226, 0.16], [162, 227, 0.2], [30, 276, 0.4]].map(([x, y, s]) => <Fir key={x} x={x} y={y} s={s} c="#2f5a3a" />)}
      <CarSide x={176} y={281} s={0.2} flip riders={[]} /><Valise x={178} y={257} s={0.16} r={-6} />
      <Heavy x={236} y={136} s={1.05} /><Heavy x={128} y={112} s={0.8} c="#59657f" flip /><Heavy x={296} y={162} s={0.7} c="#3d4862" /><Bolt x={206} y={134} s={0.8} /><Rain x={196} y={142} w={110} h={64} />
      <Posted id="accord" x={62} y={342} s={0.62} h={62} />
    </>
  );
}

/** 9. Twenty past four: it pours, and nobody goes through. */
export function Works() {
  const l: Lay = { x: 150, y: 196, w: 118, h: 224 }, at = (z: number, u: number) => spot(l, z, u);
  return (
    <>
      <path d="M0 0H300V420H0Z" fill="#5b6275" /><path d="M0 104H300V210H0Z" fill="#7b8496" /><path d="M0 150H300V210H0Z" fill="#a5adb9" />
      <Heavy x={70} y={128} s={0.9} c="#474e61" /><Heavy x={226} y={112} s={1.1} c="#4d5569" flip /><Heavy x={300} y={150} s={0.6} c="#5a6277" />
      <path d="M0 186Q70 168 150 184T300 174V230H0Z" fill="#6f8f7a" /><path d="M0 196H300V420H0Z" fill="#5f7f52" /><path d="M0 214Q60 206 84 230T0 262ZM300 210Q250 208 232 226T300 250Z" fill="#6f915c" />
      <path d={strip(l, -1.16, 1.16, 1, 40)} fill="#b99a6d" /><path d={strip(l, -1, 1, 1, 40)} fill="#464b57" /><path d={dashes(l, 0, { from: 1, to: 2.1, gap: 0.42, len: 0.22, half: 0.026 })} fill="#e8ebee" /><path d={strip(l, -1, 1, 2.3, 7)} fill="#8a6a45" /><path d={strip(l, -0.4, 0.7, 2.6, 5)} fill="#6d5134" />
      {[...Array(6)].map((_, i) => { const [x, y] = at(8 - i * 0.7, -1.3); return <Fir key={i} x={x - 26 - i * 9} y={y} s={0.24 + i * 0.05} c="#33554a" />; })}
      <path d="M186 262Q206 228 232 236T282 262Z" fill="#8a6a45" /><path d="M214 262Q230 236 246 240T282 262Z" fill="#6d5134" />
      <Digger x={150} y={258} s={0.72} up={6} />
      <Puddle x={112} y={312} s={1} /><Puddle x={196} y={296} s={0.7} /><Puddle x={58} y={292} s={0.6} />
      <Stand x={104} y={286} s={0.82} w={104} /><Stand x={200} y={286} s={0.82} w={104} />
      <Cone x={60} y={304} s={0.72} /><Cone x={156} y={300} s={0.66} /><Cone x={246} y={300} s={0.7} />
      <Person who="chef" x={52} y={300} s={0.5} mood="stern" left={[-14, -4]} right={[36, 150]} /><Halt x={81} y={226} s={0.5} />
      <Rain x={0} y={96} w={310} h={220} step={17} o={0.55} />
      <Posted id="negation" x={250} y={336} s={0.58} h={62} />
    </>
  );
}

/** 10. Twenty-five to six: everything has gone, except two headlights. */
export function Fog() {
  const l: Lay = { x: 150, y: 214, w: 120, h: 206, bend: z => 16 * Math.max(0, z - 1) }, [cx, cy] = spot(l, 2.1, -0.46);
  return (
    <>
      <path d="M0 0H300V420H0Z" fill="#b9c8d1" /><circle cx="212" cy="122" r="54" fill="#cbd6db" /><circle cx="212" cy="122" r="34" fill="#e8ecea" />
      <Veil y={150} to={420} c="#adbec8" o={1} />{[[20, 0.62], [58, 0.5], [92, 0.66], [204, 0.6], [240, 0.72], [282, 0.58]].map(([x, s]) => <Fir key={x} x={x} y={222} s={s * 1.15} c="#9db1bc" />)}
      <Veil y={196} to={420} o={0.7} c="#c5d2d8" /><path d="M0 222Q80 212 150 220T300 214V420H0Z" fill="#8fa79a" />{[[6, 244, 0.8], [44, 238, 0.62], [262, 240, 0.7], [298, 250, 0.9]].map(([x, y, s]) => <Fir key={x} x={x} y={y} s={s * 1.1} c="#6f8b88" />)}
      <path d={strip(l, -1.14, 1.14, 1, 6)} fill="#78917f" /><path d={strip(l, -1, 1, 1, 6)} fill="#5d6873" /><path d={dashes(l, 0, { from: 1, to: 5, gap: 0.42, len: 0.22, half: 0.026 })} fill="#e9eef0" /><path d={strip(l, -0.95, -0.91, 1, 6) + strip(l, 0.91, 0.95, 1, 6)} fill="#e9eef0" />
      <Veil y={222} to={262} o={0.55} k={0.3} /><Veil y={236} to={278} o={0.4} k={-0.2} />
      <Beam x={cx - 14} y={cy - 18} len={96} o={0.5} /><path d={`M${cx - 20} ${cy - 22}L${cx - 84} ${cy + 76}H${cx + 84}L${cx + 20} ${cy - 22}Z`} fill="#fff1b8" opacity=".34" />
      <circle cx={cx - 19} cy={cy - 18} r="16" fill="#fff6d2" opacity=".5" /><circle cx={cx + 19} cy={cy - 18} r="16" fill="#fff6d2" opacity=".5" /><CarFront x={cx} y={cy} s={0.36} front={[{ who: 'solange' }, { who: 'nils', mood: 'worry' }]} lamp />
      <Veil y={262} to={300} o={0.32} k={0.2} /><Fir x={18} y={330} s={1.1} c="#3f6460" /><Fir x={-6} y={344} s={1.3} c="#31524f" />
      <Veil y={290} to={420} o={0.3} k={-0.3} /><Posted id="subjonctif" x={240} y={338} s={0.66} h={68} />
    </>
  );
}
