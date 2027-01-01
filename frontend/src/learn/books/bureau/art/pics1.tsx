// The pictures of chapter 1: the street and the hall cut open, the hall the next morning, the door in Montréal.
import { Figure } from './figures';
import { C, mix, seeded } from './ink';
import { At, Balloon, Box, Dusk, L, P, Pendant, Plant, Rain, T, Tiles, Walls, type Room } from './kit';
import { space, type Lamp } from './space';

/* ── The street and the hall, cut by the same knife: 300 × 176 ────────────── */
const S = space(150, 92, 300), HALL: Room = { x0: 160, x1: 316, y0: 14, y1: 150, z: 130 };
const LAMPS: Lamp[] = [{ x: 212, y: 50, z: 50, r: 13, a: 36 }, { x: 292, y: 50, z: 50, r: 13, a: 36 }];
/** The houses on the other side of the street, with a few windows lit. */
function Far() {
  const rnd = seeded(11), out: string[] = [], lit: string[] = [];
  for (let c = 0; c < 9; c++) for (let r = 0; r < 4; r++) { const [x, y] = S.at(-68 + c * 24, 4 + r * 31, 130), d = `M${x.toFixed(1)} ${y.toFixed(1)}h8v14h-8z`; (rnd() < 0.24 ? lit : out).push(d); }
  return <><P d={S.poly([-90, -40, 130], [152, -40, 130], [152, 154, 130], [-90, 154, 130])} f={C.dusk} /><P d={out.join('')} f={C.ink2} /><P d={lit.join('')} f={C.lamp} /></>;
}
export function Pluie() {
  const k = 0.62, o = S.at(196, 150, 30), pr = S.at(74, 154, 22), [nx, ny] = S.at(262, 150, 130);
  return (
    <>
      <Far />
      <P d={S.poly([-90, 154, 0], [152, 154, 0], [152, 154, 130], [-90, 154, 130])} f={C.ink2} /><L d={[20, 48, 80, 114].map(z => S.line([-80, 154, z], [152, 154, z])).join('')} s={C.dusk} w={0.7} />
      {/* what falls out of the door */}
      <P d={S.poly([152, 154, 8], [152, 154, 74], [40, 154, 92], [16, 154, 0], [60, 154, 0])} f={C.lamp} o={0.5} /><P d={S.poly([152, 154, 18], [152, 154, 62], [74, 154, 72], [56, 154, 8])} f={C.lampL} o={0.75} />
      <path d="M150 0H160V154H150Z" fill={C.dusk} /><path d="M155 52H160V150H155Z" fill={C.lampL} />
      {/* the hall */}
      <clipPath id="bu-hall"><path d="M160 14H310V150H160Z" /></clipPath>
      <g clipPath="url(#bu-hall)">
        <Dusk s={S} r={HALL} lamps={LAMPS} view={[155, 0, 160, 176]} night="#6ba79d">
          <Walls s={S} r={HALL} c={{ back: C.white, floor: C.cream, ceil: C.cream, dado: [C.cel, 52] }} /><Tiles s={S} r={HALL} step={20} c={C.sand} /><T x={nx} y={ny - 4} size={96} f={C.cel1} sp="-.05em">1</T>
          <Box s={S} at={[252, 150, 58]} w={70} h={42} d={30} f={C.deep} /><Box s={S} at={[249, 109, 55]} w={76} h={3} d={36} f={C.wood} /><At x={S.at(266, 107, 64)[0]} y={S.at(266, 107, 64)[1]} s={0.62}><Plant age={0} /></At>
        </Dusk>
        {LAMPS.map((l, i) => <Pendant key={i} s={S} l={l} top={14} f={C.dusk} />)}
      </g>
      <Figure who="odette" pose={{ hip: [0, -90], neck: [-1, -143], t: -2, fa: [[26, -122], [47, -118]], na: [[-19, -114], [-14, -89]], fl: [[8, -48], [9, -8]], nl: [[-7, -48], [-7, -7]], foot: [0, 2] }} x={o[0]} y={o[1]} s={k} flip mood="talk" />
      {/* the wall, the floors, the earth: what the knife has cut */}
      <path d="M152 0H300V14H160V48H152ZM296 14H300V150H296ZM0 154H152V150H300V176H0Z" fill={C.ink} /><path d="M152 48H160V50H152Z" fill={C.deep} /><path d="M0 154H152V155.200H0ZM160 150H296V151.200H160Z" fill={C.cel} />
      <path d={Array.from({ length: 34 }, (_, i) => `M${-6 + i * 9.4} 176l9 -14`).join('')} stroke={C.ink2} strokeWidth="1" />
      {/* the sign, the balloon */}
      <path d="M112 10H152V14H112ZM118 14H120V20H118ZM144 14H146V20H144Z" fill={C.ink} /><path d="M110 20H150V36H110Z" fill={C.ink} /><path d="M112 22H148V34H112Z" fill={C.deep} /><T x={130} y={31.500} size={9} f={C.white}>Verrier</T>
      <Balloon x={134} y={66} s={0.66} r={-7} tail={34} className="bu-tug" />
      <ellipse cx={pr[0] + 2} cy={pr[1] + 1} rx="24" ry="2.500" fill={C.ink} opacity=".45" />
      <Figure who="priya" pose={{ hip: [0, -90], neck: [1, -143], t: -3, fa: [[24, -122], [17, -140]], na: [[-19, -114], [-14, -89]], fl: [[8, -48], [9, -8]], nl: [[-7, -48], [-7, -7]], foot: [0, 2] }} x={pr[0]} y={pr[1]} s={k} mood="oh" hold={<g><path d="M20 -138L15 -200" stroke={C.woodD} strokeWidth="2.400" strokeLinecap="round" /><path d="M-46 -178C-40 -202 -14 -216 14 -214S66 -194 70 -168C63 -174 56 -175 50 -170C42 -178 33 -178 26 -172C18 -180 6 -181 -3 -175C-11 -182 -21 -182 -27 -177C-33 -182 -40 -182 -46 -178Z" fill={C.deep} /><path d="M-27 -177C-22 -198 -6 -212 14 -214C-14 -216 -40 -202 -46 -178C-40 -182 -33 -182 -27 -177ZM26 -172C26 -192 22 -206 14 -214C6 -206 -2 -194 -3 -175C6 -181 18 -180 26 -172Z" fill={C.cel} /><path d="M50 -170C47 -190 34 -207 14 -214C44 -214 66 -194 70 -168C63 -174 56 -175 50 -170Z" fill={C.cel1} /></g>} />
      <g clipPath="url(#bu-out)"><clipPath id="bu-out"><path d="M0 0H152V154H0Z" /></clipPath><Rain x={-6} y={0} w={170} h={154} n={64} o={0.45} className="bu-rain" /></g>
    </>
  );
}

/* ── The hall, the next morning: the sun comes from the street ────────────── */
const S2 = space(140, 84, 300), H2: Room = { x0: -14, x1: 314, y0: 8, y1: 152, z: 150 };
export function Accueil() {
  const [nx, ny] = S2.at(170, 152, 150), od = S2.at(206, 152, 70), pr = S2.at(92, 152, 34), ka = S2.at(272, 110, 60);
  const pane = (a: number, b: number, u: number, v: number) => S2.poly([-14, u, a], [-14, u, b], [-14, v, b], [-14, v, a]);
  // The same panes, on the floor: the sun is low, and goes to the right.
  const sun = (a: number, b: number, u: number, v: number) => S2.poly([-14 + (152 - v) * 1.15, 152, a + 14], [-14 + (152 - u) * 1.15, 152, a + 40], [-14 + (152 - u) * 1.15, 152, b + 40], [-14 + (152 - v) * 1.15, 152, b + 14]);
  return (
    <>
      <path d="M0 0H300V176H0Z" fill={C.ink} />
      <Walls s={S2} r={H2} c={{ back: C.cel1, floor: C.sand, ceil: C.cel, left: C.cel, right: '#a5cfbd', dado: [C.cel, 54] }} /><Tiles s={S2} r={H2} step={24} c={mix(C.sand, C.wood, 0.28)} />
      <clipPath id="bu-sol"><path d={S2.poly([-14, 152, 0], [314, 152, 0], [314, 152, 150], [-14, 152, 150])} /></clipPath>
      <g fill={C.lampL} opacity=".85" clipPath="url(#bu-sol)">{[[8, 34], [40, 66]].map(([a, b]) => <g key={a}><path d={sun(a, b, 26, 62)} /><path d={sun(a, b, 68, 104)} /></g>)}</g>
      <P d={S2.poly([-14, 20, 2], [-14, 20, 74], [-14, 110, 74], [-14, 110, 2])} f={C.ink} />{[[6, 36], [40, 70]].map(([a, b]) => <g key={a} fill={C.white}><path d={pane(a, b, 24, 63)} /><path d={pane(a, b, 67, 106)} /></g>)}
      <P d={S2.poly([-14, 40, 92], [-14, 40, 134], [-14, 152, 134], [-14, 152, 92])} f={C.ink2} /><P d={S2.poly([-14, 45, 95], [-14, 45, 131], [-14, 128, 131], [-14, 128, 95])} f={C.lampL} />
      <T x={nx} y={ny - 6} size={112} f={C.white} sp="-.05em">1</T>
      <P d={S2.poly([216, 60, 150], [270, 60, 150], [270, 152, 150], [216, 152, 150])} f={C.ink2} /><P d={S2.poly([219, 63, 150], [242, 63, 150], [242, 152, 150], [219, 152, 150]) + S2.poly([244, 63, 150], [267, 63, 150], [267, 152, 150], [244, 152, 150])} f={C.deep} />
      {/* Karim and his lamp */}
      <L d={S2.line([258, 152, 54], [266, 104, 62]) + S2.line([292, 152, 54], [282, 104, 62]) + S2.line([260, 138, 55], [290, 138, 55]) + S2.line([262, 124, 57], [287, 124, 57]) + S2.line([264, 111, 60], [284, 111, 60])} s={C.woodD} w={2.2} />
      <Figure who="karim" pose="up" x={ka[0]} y={ka[1]} s={0.42} mood="stern" flip /><Pendant s={S2} l={{ x: 262, y: 20, z: 60, r: 17, a: 1 }} top={8} on={false} f={C.dusk} /><Pendant s={S2} l={{ x: 58, y: 38, z: 60, r: 17, a: 1 }} top={8} on={false} f={C.dusk} />
      <Figure who="odette" pose={{ hip: [-3, -89], neck: [4, -141], t: -6, fa: [[29, -115], [38, -92]], na: [[-12, -112], [2, -92]], fl: [[7, -48], [8, -8]], nl: [[-9, -48], [-10, -7]] }} half x={od[0]} y={od[1] - 4} s={0.66} flip mood="smile" />
      <Box s={S2} at={[146, 152, 40]} w={92} h={50} d={28} f={C.deep} top={C.woodL} /><P d={Array.from({ length: 10 }, (_, i) => S2.poly([151 + i * 9, 146, 40], [154.500 + i * 9, 146, 40], [154.500 + i * 9, 108, 40], [151 + i * 9, 108, 40])).join('')} f={C.dusk} /><Box s={S2} at={[142, 103, 37]} w={100} h={4} d={33} f={C.wood} />
      <At x={S2.at(154, 99, 48)[0]} y={S2.at(154, 99, 48)[1]} s={0.72}><path d="M-5 -14H5L4 0H-4Z" fill={C.white} opacity=".8" /><path d="M-4.700 -9H4.700L4 0H-4Z" fill={C.cel} /><path d="M0 -4C0 -14 -1 -18 0 -24" stroke={C.dusk} strokeWidth="1.300" fill="none" /><path d="M0 -22C4 -30 12 -31 16 -27C13 -21 6 -19 0 -22Z" fill={C.deep} /></At><Box s={S2} at={[206, 99, 44]} w={24} h={4} d={14} f={C.white} />
      <ellipse cx={pr[0]} cy={pr[1]} rx="24" ry="2.600" fill={C.ink} opacity=".28" /><Figure who="priya" pose="point" x={pr[0]} y={pr[1]} s={0.7} mood="talk" look={0.4} />
      <path d="M0 152H300V153.200H0Z" fill={C.cel} />
    </>
  );
}

/* ── A door in Montréal, in the snow: 300 × 200, with a sheet of paper where the words go ── */
export function Montreal() {
  const rnd = seeded(8), flakes = Array.from({ length: 70 }, () => [rnd() * 300, rnd() * 200, 0.9 + rnd() * 1.8] as const), bricks: string[] = [];
  for (let r = 0; r < 26; r++) for (let c = 0; c < 13; c++) if (rnd() > 0.28) bricks.push(`M${c * 25 + (r % 2) * 12.5 - 10} ${r * 8 + 1}h22v6h-22z`);
  return (
    <>
      <P d="M0 0H300V200H0Z" f="#a85a3f" /><P d={bricks.join('')} f="#b96a4c" /><P d="M186 0H300V200H186Z" f={C.ink2} /><P d="M196 8H292V200H196Z" f={C.dusk} /><P d="M206 18H282V112H206Z" f={C.ink} /><P d="M209 21H279V109H209Z" f={C.lampL} /><P d="M209 21H232L209 74ZM244 21H256L222 109H209V104Z" f="#fff" o={0.6} /><P d="M209 84C224 74 234 92 248 82S270 78 279 84V109H209Z" f={C.white} /><P d="M284 126H288V146H284Z" f={C.wood} /><P d="M206 126H270V188H206Z" f={C.ink2} />
      <P d="M0 178C40 168 80 180 120 172S190 178 220 184S280 176 300 182V200H0Z" f={C.white} /><P d="M0 188C50 180 90 190 150 184S260 192 300 188V200H0Z" f={C.cel1} /><P d="M190 0H300V6C280 12 262 4 244 9S204 5 190 9Z" f={C.white} />
      <g fill={C.white}>{flakes.map(([x, y, r], i) => <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r={r.toFixed(1)} />)}</g>
    </>
  );
}
export const PICS = { pluie: Pluie, accueil: Accueil };
