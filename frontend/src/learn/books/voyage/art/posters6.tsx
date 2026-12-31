// The posters of Dakar and of Papeete.
import { dark, n, P } from './ink';
import { frond, Glow, Name, Plane } from './kit';
import { Person } from './people';

/** The zigzag painted along the hull. */
const zig = Array.from({ length: 27 }, (_, i) => {
  const u = i / 26 * 1.9 + 0.03, t = u % 1, [a, b, c] = u < 1 ? [[-20, 348], [88, 369], [184, 326]] : [[184, 326], [246, 290], [267, 196]];
  const q = (k: number) => (1 - t) ** 2 * a[k] + 2 * t * (1 - t) * b[k] + t * t * c[k], d = (k: number) => 2 * (1 - t) * (b[k] - a[k]) + 2 * t * (c[k] - b[k]), l = Math.hypot(d(0), d(1)), s = i % 2 ? 4.6 : -4.6;
  return `${i ? 'L' : 'M'}${n(q(0) - s * d(1) / l)} ${n(q(1) + s * d(0) / l)}`;
}).join('');
/** A long boat drawn up on the sand, painted from end to end. */
export const Dakar = () => (
  <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 0H300V400H0Z" fill="#fbd58a" /><Glow x={96} y={196} r={[132, 104, 78]} inks={['#fac768', '#f7ae48', '#ea6a3a']} />
    <Name x={30} w={240} y={124} size={60} fill={P.brick}>DAKAR</Name>
    <path d="M0 226H300V292H0Z" fill={P.sea} /><path d="M0 226H300V244H0Z" fill="#3a93ae" /><path d="M40 236H150M66 246H132M80 256H118M190 240H226M244 258H288M206 270H236" stroke="#f7ae48" strokeWidth="3" opacity=".85" />
    {/* the islands, two boats far away */}
    <path d="M196 226Q204 212 222 213L236 206H258L268 214Q288 216 300 226Z" fill="#7a4c6a" /><path d="M240 206V196H250V206Z" fill="#7a4c6a" />
    <g transform="translate(168 240) scale(.42)"><path d="M-34 -10Q-26 12 0 12T38 -20L42 -14Q30 24 0 24T-38 -4Z" fill={P.red} /><path d="M-30 4Q-18 18 0 18T34 -4" stroke={P.sun} strokeWidth="4" fill="none" /><path d="M-14 12V-8M2 12V-10M16 8V-12" stroke={P.ink} strokeWidth="7" strokeLinecap="round" /></g>
    <path d="M0 286Q80 270 160 284T300 278V400H0Z" fill={P.sand} /><path d="M0 286Q80 270 160 284T300 278V286Q230 296 160 292T0 296Z" fill="#fff4dc" /><path d="M0 356Q100 338 300 352V400H0Z" fill="#dcae72" />
    {/* people */}
    <g transform="translate(62 344) scale(.72)"><Person who="awa" arm={[-24, -176]} far={[26, 40]} mood="smile" hold={<g transform="translate(9 -7)"><path d="M-26 0H26L20 13H-20Z" fill={P.sea} /><path d="M-20 0Q-14 -11 -8 -3Q-3 -14 4 -4Q9 -13 18 0Z" fill={P.sun} /></g>} /></g>
    <g transform="translate(120 344) scale(.72)"><Person who="moussa" flip arm={[-150, -160]} far={[20, 40]} mood="smile" /></g>
    <g transform="translate(22 340) scale(.5)"><Person who="enfant" arm={[150, 172]} far={[-20, -10]} mood="smile" legs="run" /></g>
    {/* the prow */}
    <path d="M-20 330Q80 356 176 312Q236 280 262 178L278 184Q272 292 206 340Q110 398 -20 384Z" fill={P.white} />
    <path d="M-20 330Q80 356 176 312Q236 280 262 178L267 180Q246 288 182 322Q86 368 -20 344Z" fill={P.red} />
    <path d="M-20 352Q90 376 190 330Q246 296 270 200L278 184Q272 292 206 340Q110 398 -20 384Z" fill={P.green} />
    <path d="M-20 368Q90 390 198 337Q244 308 264 254Q258 304 206 340Q110 398 -20 384Z" fill={P.navy} />
    <path d={zig} stroke={P.sun} strokeWidth="4" fill="none" strokeLinejoin="round" />
    <circle cx="238" cy="262" r="11" fill={P.white} /><circle cx="238" cy="262" r="7" fill={P.sea} /><circle cx="238" cy="262" r="3.400" fill={P.ink} />
    <path d="M266 182V138" stroke={P.woodD} strokeWidth="3" /><path d="M266 138L298 146L266 158Z" fill={P.green} /><path d="M266 145L288 151L266 156Z" fill={P.sun} />
    {([[190, 160, 1], [214, 148, 0.8], [30, 146, 0.8]] as const).map(([x, y, s]) => <path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M-12 -4Q-6 -9 0 0Q6 -9 12 -4Q6 -5 0 5Q-6 -5 -12 -4Z" fill={P.brick} />)}
  </svg>
);

const Flower = ({ x, y, s, c, r = 0 }: { x: number; y: number; s: number; c: string; r?: number }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{[0, 72, 144, 216, 288].map(a => <path key={a} transform={`rotate(${a})`} d="M0 0Q-17 -14 -11 -30Q-6 -37 0 -32Q6 -37 11 -30Q17 -14 0 0Z" fill={a % 144 ? c : dark(c, 0.14)} />)}<circle r="6" fill={dark(c, 0.36)} /><path d="M0 0Q12 -8 20 -20" stroke={P.sun} strokeWidth="3.400" fill="none" strokeLinecap="round" /><path d="M16 -17h.1M20 -14h.1M22 -20h.1M18 -23h.1" stroke="#ffe9a8" strokeWidth="4.600" strokeLinecap="round" /></g>;
/** The lagoon at the end of a year of journeys, and the plane that goes home. */
export const Papeete = () => (
  <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 0H300V400H0Z" fill="#5a4a8c" /><path d="M0 104H300V170H0Z" fill="#a35a93" /><path d="M0 146H300V200H0Z" fill="#e2786f" /><path d="M0 180H300V240H0Z" fill="#f7b36a" /><circle cx="206" cy="206" r="30" fill="#ffe6a6" />
    <Name x={20} w={260} y={114} size={56} fill={P.white}>PAPEETE</Name>
    <Plane x={74} y={146} s={0.52} turn={-14} tail={P.sun} /><path d="M46 153Q20 162 -10 178" stroke="#fff" strokeWidth="2.400" fill="none" opacity=".6" />
    {/* the island opposite */}
    <path d="M10 232L30 214L44 218L62 186L70 194L80 170L88 184L98 178L112 204L126 196L138 212L156 208L178 232Z" fill="#4a3a73" /><path d="M80 170L88 184L98 178L112 204L126 196L138 212L156 208L178 232H96L88 206Z" fill="#3b2f61" /><path d="M10 226Q90 214 178 226V236H10Z" fill="#6a4f86" />
    <path d="M0 232H300V400H0Z" fill="#2d8ea0" /><path d="M0 232H300V244H0Z" fill="#f0a565" /><path d="M0 243Q80 250 160 244T300 246V268Q200 276 120 268T0 270Z" fill="#49b2b2" /><path d="M0 300Q100 288 180 300T300 296V400H0Z" fill="#1f7089" /><path d="M176 250H238M186 260H226M192 272H218M30 262H70M250 288H290M14 316H50" stroke="#ffe6a6" strokeWidth="3" opacity=".8" />
    {/* the outrigger canoe */}
    <g transform="translate(0 -8)"><g transform="translate(112 298) scale(.5)"><Person who="hina" legs="none" arm={[52, 96]} far={[80, 120]} hold={<g transform="rotate(14)"><path d="M-3 -54H3V52H-3Z" fill={P.wood} /><path d="M-8 48H8L6 86Q0 92 -6 86Z" fill={P.sun} /></g>} mood="smile" /></g><g transform="translate(168 298) scale(.5)"><Person who="joseph" legs="none" arm={[52, 96]} far={[80, 120]} hold={<g transform="rotate(14)"><path d="M-3 -54H3V52H-3Z" fill={P.wood} /><path d="M-8 48H8L6 86Q0 92 -6 86Z" fill={P.sun} /></g>} mood="smile" /></g><g transform="translate(222 296) scale(.5)"><Person who="maya" legs="none" arm={[-150, -165]} far={[60, 100]} mood="smile" /></g>
      <path d="M44 246Q56 268 100 270H246Q276 268 290 238Q292 276 262 290H90Q54 286 44 246Z" fill={P.red} /><path d="M50 262Q66 282 100 282H254Q274 280 287 262Q282 282 262 290H90Q58 288 50 262Z" fill={P.brick} /><path d="M84 275H268" stroke={P.sun} strokeWidth="3.400" /><path d="M118 284Q112 304 122 318M226 284Q222 302 232 316" stroke={P.wood} strokeWidth="4" fill="none" /><path d="M78 320Q160 332 268 316" stroke={P.sand} strokeWidth="9" strokeLinecap="round" fill="none" /></g>
    {/* leaves and flowers */}
    <path d={frond([-10, 96], [60, 120], [104, 196], 44, 13)} fill="#1f3f52" opacity=".0" /><path d={frond([310, 124], [250, 130], [214, 176], 40, 12)} fill="#33285a" /><path d={frond([312, 134], [280, 170], [276, 228], 34, 11)} fill="#2a2150" />
    <path d="M-10 400Q0 340 40 322Q36 360 60 400ZM36 400Q52 356 96 348Q84 380 92 400ZM300 400Q300 350 262 334Q268 370 250 400Z" fill="#17474f" /><path d="M-10 372Q20 330 60 330Q40 372 10 400H-10ZM310 360Q286 340 250 346Q268 380 300 400Z" fill="#256b5c" />
    <Flower x={34} y={340} s={1.080} c={P.red} r={-20} /><Flower x={78} y={372} s={0.76} c={P.white} r={24} /><Flower x={272} y={352} s={0.94} c={P.sun} r={14} />
  </svg>
);
