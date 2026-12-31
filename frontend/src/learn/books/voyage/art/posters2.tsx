// The posters of Paris, Nice and Lyon.
import { STATION } from './things3';
import { dark, lit, n, P } from './ink';
import { Name } from './kit';
import { Person } from './people';

/** From the street to the point where its lines meet. */
const at = ([x, y]: [number, number], [vx, vy]: [number, number], t: number): [number, number] => [x + (vx - x) * t, y + (vy - y) * t];
const poly = (l: [number, number][]) => `M${l.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z`;

/** The metro over the street, in the evening light. */
export const Paris = () => {
  const V: [number, number] = [190, 236], far = 0.84;
  const wall = (x: number, top: number, bottom: number, from = 0, to = far) => poly([at([x, top], V, from), at([x, top], V, to), at([x, bottom], V, to), at([x, bottom], V, from)]);
  // Windows of the houses on the right: seven in the length, four in the height.
  const steps = Array.from({ length: 8 }, (_, i) => 1 - 1 / (1 + i * 0.36));
  const panes = steps.slice(0, 7).flatMap((t, i) => [0, 1, 2, 3].map(j => { const a = t + (steps[i + 1] - t) * 0.3, b = t + (steps[i + 1] - t) * 0.74, y = 160 + j * 34; return wall(310, y, y + (j === 3 ? 30 : 22), a, b); })).join('');
  const side = steps.slice(0, 7).map((t, i) => wall(104, 84, 114, t + (steps[i + 1] - t) * 0.16, t + (steps[i + 1] - t) * 0.86)).join('');
  return (
    <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M0 0H300V400H0Z" fill="#f0a987" /><circle cx="196" cy="214" r="150" fill="#f4bd94" /><circle cx="196" cy="214" r="96" fill="#f8d3a5" /><circle cx="196" cy="214" r="50" fill={P.cream} />
      <Name x={124} w={164} y={116} size={62} fill={P.white}>PARIS</Name>
      {/* the roofs far away */}
      <path d="M60 236V206H78V198H88V206H104V200H128V192H134V200H150V206H166V198H172V206H196V214H214V206H226V236Z" fill="#b98a94" />
      {/* the houses on the right: stone, zinc, chimneys */}
      <path d={wall(310, 146, 316)} fill={P.cream} /><path d={wall(310, 104, 146)} fill="#6d8ca3" /><path d={wall(310, 104, 112)} fill="#8ba6b8" /><path d={wall(310, 146, 151)} fill={P.white} /><path d={panes} fill="#6d8ca3" />
      <path d={steps.slice(0, 7).map((t, i) => wall(310, 118, 138, t + (steps[i + 1] - t) * 0.3, t + (steps[i + 1] - t) * 0.74)).join('')} fill={P.cream} />
      <path d={wall(310, 290, 300)} fill={P.red} /><path d={wall(310, 262, 266)} fill={dark(P.cream, 0.2)} />
      <path d="M262 164V136H273V152ZM239 190V170H246V182ZM223 207V192H228V201Z" fill={P.brick} /><path d="M263 136v-7h3.400v7ZM268.500 136v-7h3.400v7ZM240 170v-5h2.200v5ZM243.400 170v-5h2v5Z" fill={P.orange} />
      {/* the street */}
      <path d="M0 400V304L190 236L310 316V400Z" fill="#7f5a72" /><path d="M0 304L190 236L120 400H0Z" fill="#6a4866" /><path d={poly([[310, 316], at([310, 316], V, far), at([262, 330], V, far), [250, 400], [310, 400]])} fill="#a77d86" />
      {/* the houses on the left, in the shade of the viaduct */}
      <path d={wall(-10, 120, 312)} fill="#8d5a6e" /><path d={[0, 1, 2, 3].flatMap(i => [170, 206].map(y => wall(-10, y, y + 22, 0.12 + i * 0.16, 0.2 + i * 0.16))).join('')} fill="#f8d3a5" /><path d={wall(-10, 250, 262)} fill={P.sun} />
      {/* the viaduct: pillars, deck, and the train on it */}
      {[0.86, 0.78, 0.68, 0.54, 0.34, 0].map(t => { const a = at([112, 178], V, t), b = at([112, 342], V, t), w = 17 * (1 - t); return <g key={t}><path d={`M${n(a[0] - w * 0.5)} ${n(a[1])}H${n(a[0] + w * 0.5)}V${n(b[1])}H${n(a[0] - w * 0.5)}Z`} fill={P.forest} /><path d={`M${n(a[0] - w * 0.5)} ${n(a[1])}H${n(a[0] - w * 0.1)}V${n(b[1])}H${n(a[0] - w * 0.5)}Z`} fill={dark(P.forest, 0.4)} /><path d={`M${n(a[0] - w * 1.500)} ${n(a[1])}Q${n(a[0])} ${n(a[1] + w * 0.4)} ${n(a[0])} ${n(a[1] + w * 2)}Q${n(a[0])} ${n(a[1] + w * 0.4)} ${n(a[0] + w * 1.500)} ${n(a[1])}Z`} fill={P.forest} /><path d={`M${n(a[0] - w * 0.9)} ${n(b[1])}H${n(a[0] + w * 0.9)}L${n(a[0] + w * 0.6)} ${n(b[1] - w * 1.200)}H${n(a[0] - w * 0.6)}Z`} fill={P.stone} /></g>; })}
      <path d={poly([[-40, 178], [122, 178], V])} fill={dark(P.forest, 0.5)} /><path d={poly([[122, 156], [122, 178], V])} fill={P.forest} /><path d="M-40 156H122V178H-40Z" fill={lit(P.forest, 0.16)} /><path d={Array.from({ length: 11 }, (_, i) => `M${-30 + i * 14} 178L${-23 + i * 14} 156L${-16 + i * 14} 178`).join('')} stroke={P.forest} strokeWidth="3" fill="none" />
      <path d={wall(104, 66, 156, 0, 0.96)} fill={P.white} /><path d={wall(104, 128, 156, 0, 0.96)} fill={P.lagoon} /><path d={side} fill={P.night} />
      <path d="M14 156V84Q14 62 36 62H84Q104 62 104 84V156Z" fill={P.lagoon} /><path d="M14 156V84Q14 62 36 62H44Q30 64 30 84V156Z" fill={dark(P.lagoon)} /><path d="M24 78H94V116H24Z" fill={P.night} /><path d="M24 78H54L38 116H24Z" fill={P.sea} /><path d="M46 64H76V73H46Z" fill={P.sun} /><path d="M14 128H104V136H14Z" fill={P.white} /><circle cx="30" cy="145" r="5" fill={P.sun} /><circle cx="88" cy="145" r="5" fill={P.sun} />
      {/* somebody on a bicycle, and a long shadow */}
      <path d="M190 330Q140 336 30 366L34 374Q140 346 226 334Z" fill="#573a58" />
      <g transform="translate(206 312) scale(1.15)">{STATION.velo}</g><g transform="translate(200 328) scale(.6)"><Person who="cycliste" legs="sit" lean={16} arm={[44, 62]} far={[50, 60]} hat={null} look={{ top: P.red, legs: P.night }} /></g>
    </svg>
  );
};
