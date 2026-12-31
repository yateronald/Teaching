// 3. Pink: Toulouse at sunrise, the old bridge and the river.
import { P, F, tone } from './people';
import { Camera, House } from './s03';
import { At, L, Many, O, R } from './things';

const HOUSES: [number, number, number, number, number, number][] = [[-52, 188, 44, 66, 4, 7], [-10, 188, 36, 84, 5, 7], [24, 188, 50, 62, 3, 6], [72, 188, 34, 78, 4, 7], [204, 188, 40, 70, 4, 7], [242, 188, 52, 86, 3, 6], [292, 188, 44, 64, 5, 7]];
export function P03() {
  return (
    <>
      <R x={-60} y={-20} w={420} h={220} t={3} /><F t={2} d="M-60 -20H360V96Q260 120 150 104T-60 116Z" /><circle cx="150" cy="120" r="78" fill={tone(1)} /><circle cx="150" cy="124" r="46" fill="#fff" />
      {[[40, 40, 40], [214, 26, 54], [270, 58, 34], [96, 62, 26]].map(([x, y, w]) => <g key={x} fill={tone(1)}><rect x={x - w} y={y} width={w * 2} height="6" rx="3" /><rect x={x - w * 0.5} y={y - 8} width={w * 1.2} height="6" rx="3" /></g>)}
      {/* the bell tower of brick, floor upon floor */}
      <At x={150} y={188}><R x={-22} y={-50} w={44} h={50} t={5} /><R x={-22} y={-50} w={8} h={50} t={6} />{[[17, 50], [14.5, 70], [12, 88], [9.5, 104]].map(([w, y], i) => <g key={i}><R x={-w} y={-y - 18} w={w * 2} h={20} t={i % 2 ? 4 : 5} /><R x={-w} y={-y - 18} w={w * 0.36} h={20} t={6} />{[-0.44, 0.44].map(k => <path key={k} d={`M${k * w - 2.6} ${-y - 2}V${-y - 9}Q${k * w} ${-y - 15} ${k * w + 2.6} ${-y - 9}V${-y - 2}Z`} fill={tone(8)} />)}</g>)}<F t={7} d="M-9 -122L0 -168L9 -122Z" /><F t={8} d="M-9 -122L0 -168L-3 -122Z" /></At>
      {HOUSES.map(([x, y, w, h, t, r]) => <At key={x} x={x} y={y}><House w={w} h={h} t={t} roof={r} cols={w > 46 ? 3 : 2} rows={h > 72 ? 3 : 2} door={false} /></At>)}
      {/* the river, and in it everything a second time */}
      <R x={-60} y={186} w={420} h={120} t={4} /><F t={2} d="M118 186H184L196 306H104Z" /><g stroke="#fff" strokeWidth="2" strokeLinecap="round"><Many n={26} make={(a, b, c, i) => <path key={i} d={`M${112 + a * 70} ${190 + b * 60}h${4 + c * 16}`} />} /></g><g stroke={tone(3)} strokeWidth="2" strokeLinecap="round"><Many n={30} make={(a, b, c, i) => <path key={i} d={`M${-20 + a * 340} ${190 + b * 66}h${6 + c * 18}`} />} /></g>
      {/* the bridge: arches, and a round eye in each pile */}
      <F t={6} d="M-60 196Q150 168 360 196V262H324Q320 226 292 224Q262 226 258 262H226Q222 220 190 218Q156 220 152 262H122Q118 222 86 220Q54 222 50 262H18Q14 228 -14 228Q-40 230 -44 262H-60Z" />
      <F t={5} d="M-60 196Q150 168 360 196V206Q150 178 -60 206Z" /><F t={7} d="M152 262Q156 220 190 218L186 224Q164 230 162 262ZM50 262Q54 222 86 220L82 226Q62 232 60 262ZM258 262Q262 226 292 224L288 230Q270 236 268 262Z" />
      {[34, 137, 242].map((x, i) => <g key={x}><circle cx={x} cy={226 - (i === 1 ? 4 : 0)} r="9" fill={tone(3)} /><path d={`M${x} ${217 - (i === 1 ? 4 : 0)}a9 9 0 0 0 0 18a11 11 0 0 1 0 -18Z`} fill={tone(8)} /></g>)}
      {/* the quay, Mei and her camera, Basile and all the bags */}
      <F t={7} d="M-60 276Q150 264 360 280V360H-60Z" /><F t={8} d="M-60 284Q150 272 360 288V292Q150 276 -60 288Z" />
      <P who="mei" x={98} y={306} s={0.98} mood="joy" pose={{ lean: 6, near: [60, 132], far: [70, 124], legN: [-14, 4], legF: [18, 0] }} more={{ hat: 'straw', hatT: 1, top: 4, skin: 2, legs: 2 }} /><At x={134} y={146} s={0.92}><Camera /></At>
      <P who="basile" x={218} y={308} s={1.02} flip sun={-1} mood="smile" pose={{ lean: -2, near: [2, 8], far: [14, 20] }} /><F t={9} d="M196 226Q194 218 204 218H222Q230 218 228 226L232 262Q214 270 194 262Z" /><L d="M200 220L214 166M224 219L220 168" t={9} w={2.6} /><F t={5} d="M200 238H226V246H200Z" /><g transform="translate(242 256) rotate(12)"><L d="M0 0L-10 48M0 0L10 48M0 0V46" t={9} w={2.4} /><R x={-4} y={-10} w={8} h={12} t={8} /></g>
      {/* two gulls, one lamp */}
      <path d="M36 130q6 -8 12 0q6 -8 12 0M232 120q5 -6 9 0q5 -6 9 0" fill="none" stroke="#fff" strokeWidth="2.200" strokeLinecap="round" /><L d="M286 282V176" t={9} w={3} /><F t={9} d="M278 176H294L290 158H282Z" /><O x={286} y={156} rx={6} ry={3} t={9} /><R x={283} y={162} w={6} h={12} t={1} />
    </>
  );
}
