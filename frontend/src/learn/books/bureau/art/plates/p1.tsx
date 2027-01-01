// Floor 1, « L’annonce »: a Tuesday in February, 17 h 50. The only picture where she is still outside.
import { Figure } from '../figures';
import { LOOK, shade } from '../heads';
import { C, mix } from '../ink';
import { At, Balloon, Box, Dusk, L, P, Pendant, Plant, Rain, T, Tiles, Walls, type Room } from '../kit';
import { space, type Lamp } from '../space';

const S = space(150, 212, 300), R: Room = { x0: -14, x1: 314, y0: 74, y1: 298, z: 250 };
const LAMPS: Lamp[] = [{ x: 52, y: 141, z: 120, r: 19, a: 32 }, { x: 284, y: 141, z: 120, r: 19, a: 32 }], DEAD: Lamp = { x: 176, y: 146, z: 130, r: 19, a: 1 };
const man = (z: number) => 0.54 * S.k(z);

/** The lift, at the end of the hall: its doors, its hand on 0. */
function Lift() {
  const f = (x: number, y: number) => S.at(x, y, R.z), [a, b] = f(200, 176), [c, d] = f(262, 298), m = (a + c) / 2, w = c - a;
  return <><P d={`M${a - 3} ${d}V${b - 3}H${c + 3}V${d}Z`} f={C.ink2} /><P d={`M${a} ${d}V${b}H${m - 0.4}V${d}ZM${m + 0.4} ${d}V${b}H${c}V${d}Z`} f={C.deep} /><P d={`M${a} ${d}V${b}H${a + w * 0.2}V${d}ZM${m + 0.4} ${d}V${b}H${m + w * 0.2}V${d}Z`} f={C.cel} /><path d={`M${m - 11} ${b - 5}A11 11 0 0 1 ${m + 11} ${b - 5}Z`} fill={C.white} stroke={C.ink2} strokeWidth="1.200" /><L d={`M${m} ${b - 5.500}L${m - 8} ${b - 9}`} s={C.coral} w={1.2} /></>;
}
/** Priya, seen from behind, who turns to the notice. 0 0 between the feet, in centimetres. */
export function PriyaBack() {
  const skin = LOOK.priya.skin, sh = shade(skin), h = LOOK.priya.hair, hl = mix(h, '#ffffff', 0.2);
  return (
    <g>
      <path d="M-14 -16H-3L-3 -1C-3 1 -4 2.500 -8.500 2.500S-14 1 -14 -1ZM4 -16H15L16 -6C19 -4.500 23 -3 23.500 1.500H5C4 1 4 -1 4 -3Z" fill={C.woodD} /><path d="M-14 0H-3V3H-14ZM4.500 .500H23.500V3H4.500Z" fill={C.cream} /><path d="M-9 -16L-9 1" stroke={C.ink} strokeWidth=".8" opacity=".5" />
      <path d="M-15 -60H16L14 -9H4L1 -48L-3 -9H-14Z" fill={C.ink} />
      {/* the arm that holds the umbrella, behind */}
      <path d="M-14 -138C-22 -136 -25 -128 -25 -118L-22 -108L-8 -112L-6 -122L-12 -121L-9 -132Z" fill={mix(C.coralD, C.ink, 0.12)} />
      <path d="M-8 -118C-5 -121 -1 -120 0 -117C1 -113 -1 -110 -5 -110C-9 -110 -10 -115 -8 -118Z" fill={sh} />
      {/* the coat */}
      <path d="M-11 -145C-18 -143 -22 -139 -22 -131L-18 -103L-27 -45C-12 -40 13 -40 28 -46L18 -103L22 -131C21 -139 17 -143 10 -145Z" fill={C.coral} />
      <path d="M-11 -145C-18 -143 -22 -139 -22 -131L-18 -103L-27 -45C-22 -43.500 -17 -42.500 -11 -42L-8 -103L-9 -128Z" fill={C.coralD} />
      <path d="M20 -100L28 -46C25 -45 22 -44.200 19 -43.600L13 -100Z" fill={C.coralL} />
      <path d="M-18.500 -104L18.500 -104L19 -98L-19 -98Z" fill={C.coralD} /><circle cx="-6" cy="-101" r="1.300" fill={C.white} /><circle cx="6" cy="-101" r="1.300" fill={C.white} />
      <path d="M1 -97L2 -42" stroke={C.coralD} strokeWidth="1.200" />
      {/* the bag */}
      <path d="M14 -142L-20 -86" stroke={C.woodD} strokeWidth="2.200" /><path d="M-34 -92L-12 -88L-14 -62L-37 -66Z" fill={C.wood} /><path d="M-34 -92L-12 -88L-13 -78L-35 -82Z" fill={C.woodL} /><path d="M-37 -66L-14 -62L-14.500 -58L-37.500 -62Z" fill={C.woodD} />
      {/* the arm that follows the line */}
      <path d="M12 -143C19 -142 23 -137 24 -130L30 -117L43 -132L49 -126L35 -105C31 -101 26 -102 23 -107L13 -124Z" fill={C.coral} /><path d="M13 -124L23 -107C26 -102 31 -101 35 -105L38 -109.500C33 -108 29 -110 26 -115L17 -131Z" fill={C.coralD} />
      <path d="M43 -132C46 -138 50 -142 54 -145C56 -146 57 -144.500 56 -143L53.500 -139C56 -139 58 -137 57 -134.500C56 -130 53 -126.500 49 -126Z" fill={skin} />
      {/* the head, in profile */}
      <path d="M-6 -152L-7 -139Q1 -134 9 -140L8 -150Z" fill={sh} />
      <path d="M-12 -146Q0 -139 11 -146L12 -139Q0 -132 -13 -139Z" fill={C.coralL} />
      <path d="M4 -172C10 -172 12.500 -168 12.300 -163.500L12 -162L14.800 -158C15 -157 14.200 -156.500 13.300 -156.300L13.600 -154.500L12.900 -153.600L13.300 -152.300C13 -151.300 12.500 -151.200 12.700 -150C12.800 -148 11 -146.600 9 -146.800C5 -147 2 -149 0 -152Z" fill={skin} />
      <path d="M0 -152C2 -149 5 -147 9 -146.800C6 -149 4 -152 3.500 -156Z" fill={sh} />
      <path d="M9.300 -161.700Q10.600 -162.600 11.700 -161.800M8.600 -164.800Q10.500 -166 12.100 -165M10.700 -151.600Q12 -151.200 13 -152" fill="none" stroke={C.ink} strokeWidth=".9" strokeLinecap="round" /><circle cx="10.800" cy="-160.900" r=".9" fill={C.ink} />
      <path d="M8 -173.500C2 -178 -9 -176 -11.500 -167C-13 -160 -11 -153 -6 -149C-2 -150 1 -153 2.500 -157C3.500 -161 6 -165 12.500 -166.500C13 -170 11 -172.500 8 -173.500Z" fill={h} />
      <path d="M7 -171C1 -173 -6 -171 -8.500 -164M8 -168.500C3 -169 -2 -165 -4 -159" fill="none" stroke={hl} strokeWidth=".8" strokeLinecap="round" />
      <path d="M-9 -152C-13 -148 -13 -143 -9.500 -140.500C-12.500 -137 -12 -131.500 -8 -129C-10 -125 -8.500 -120 -5.500 -118C-6 -114 -4 -110 -1.500 -107.500L0 -111C2 -114.500 2 -118 0 -120.500C2.500 -124 2.500 -128.500 -.500 -131.500C2 -135 2 -139.500 -1 -142.500C1.500 -145.500 1.500 -149.500 -1 -152.500Z" fill={h} /><path d="M-9.500 -140.500Q-5 -139.500 -1 -142.500M-8 -129Q-4 -128 -.500 -131.500M-5.500 -118Q-2.500 -117.500 0 -120.500" fill="none" stroke={hl} strokeWidth=".9" /><path d="M-3.500 -112L.500 -113L0 -108.500L-2 -107Z" fill={C.coral} />
      <circle cx="3.200" cy="-155" r="1" fill={C.coral} />
    </g>
  );
}
const Umbrella = () => (
  <g>
    <path d="M-4 -112L-4 -206" stroke={C.woodD} strokeWidth="2.400" strokeLinecap="round" /><path d="M-4 -112V-104C-4 -99 -11 -99 -11 -104" fill="none" stroke={C.woodD} strokeWidth="2.600" strokeLinecap="round" />
    <path d="M-64 -172C-60 -198 -34 -214 -4 -214S52 -198 56 -172C50 -178 42 -178 36 -172C28 -179 18 -179 10 -172C2 -179 -10 -179 -18 -172C-26 -179 -36 -179 -44 -172C-50 -178 -58 -178 -64 -172Z" fill={C.deep} />
    <path d="M-44 -172C-40 -194 -24 -210 -4 -214C-34 -214 -60 -198 -64 -172C-58 -178 -50 -178 -44 -172ZM-18 -172C-17 -192 -12 -207 -4 -214C4 -207 9 -192 10 -172C2 -179 -10 -179 -18 -172ZM36 -172C32 -194 16 -210 -4 -214C26 -214 52 -198 56 -172C50 -178 42 -178 36 -172Z" fill={C.cel} />
    <path d="M36 -172C32 -194 16 -210 -4 -214C26 -214 52 -198 56 -172C50 -178 42 -178 36 -172Z" fill={C.white} opacity=".4" /><path d="M-4 -214V-219" stroke={C.woodD} strokeWidth="2.400" strokeLinecap="round" />
  </g>
);

export function P1() {
  const o = S.at(296, 298, 150), ka = S.at(176, 244, 130), a = S.at(212, 298, 205), b = S.at(232, 298, 215), [bx, by] = S.at(126, 298, R.z), desk = S.at(250, 240, 104), clock = S.at(168, 128, R.z);
  return (
    <>
      <path d="M0 0H300V420H0Z" fill={C.ink} />
      {/* the hall, behind the glass */}
      <g className="bu-lay" style={{ ['--d' as string]: -1.6 }}>
        <Dusk s={S} r={R} lamps={LAMPS} view={[-10, 70, 320, 236]} night="#639f97">
          <Walls s={S} r={R} c={{ back: C.white, ceil: C.cream, floor: C.cream, dado: [C.cel, 74] }} />
          <Tiles s={S} r={R} step={34} c={C.sand} />
          {[214, 142, 70, 4].map(z => <Box key={z} s={S} at={[-14, 88, z]} w={328} h={14} d={16} f={C.sand} />)}
          <T x={bx} y={by - 26} size={118} f={C.cel} sp="-.05em">1</T>
          <Lift />
          <circle cx={clock[0]} cy={clock[1]} r="7.500" fill={C.white} stroke={C.ink} strokeWidth="1.400" /><L d={`M${clock[0]} ${clock[1]}l-3.400 -.600M${clock[0]} ${clock[1]}l-4.200 3`} w={0.9} />
          {/* a loom of the old silk mill, kept as a souvenir against the left wall */}
          <g><P d={S.poly([-10, 186, 154], [-10, 186, 228], [-10, 298, 228], [-10, 298, 154])} f={C.white} /><L d={Array.from({ length: 13 }, (_, i) => S.line([-10, 188, 156 + i * 6], [-10, 262, 176 + i * 2.6], [-10, 298, 160 + i * 5])).join('')} s={C.coralD} w={0.5} /><Box s={S} at={[-14, 298, 150]} w={8} h={120} d={8} f={C.woodD} /><Box s={S} at={[-14, 298, 226]} w={8} h={120} d={8} f={C.woodD} /></g>
          <Figure who="echarpe" pose="stand" x={a[0]} y={a[1]} s={man(205)} mood="smile" /><Figure who="casque" pose="wait" x={b[0]} y={b[1]} s={man(215)} flip mood="smile" />
          {/* Karim, on the ladder, under the lamp that nobody can repair */}
          <g>{[0, 1].map(i => <L key={i} d={S.line([164 + i * 24, 298, 124], [170 + i * 14, 206, 140])} s={C.woodD} w={1.8} />)}{[1, 2, 3].map(i => <L key={i} d={S.line([164 + i * 1.5, 298 - i * 24, 126 + i * 4], [188 - i * 2.5, 298 - i * 24, 126 + i * 4])} s={C.wood} w={1.6} />)}</g>
          <Figure who="karim" pose="up" x={ka[0] - 3} y={ka[1]} s={man(130)} mood="stern" />
          <Figure who="odette" pose="lean" half x={o[0]} y={o[1]} s={man(150)} flip mood="smile" />
          <Box s={S} at={[238, 298, 104]} w={110} h={58} d={34} f={C.deep} top={C.woodL} /><P d={Array.from({ length: 11 }, (_, i) => S.poly([244 + i * 10, 290, 104], [248 + i * 10, 290, 104], [248 + i * 10, 246, 104], [244 + i * 10, 246, 104])).join('')} f={C.dusk} /><Box s={S} at={[235, 242, 101]} w={114} h={4} d={40} f={C.wood} />
          <Plant x={desk[0] + 1} y={desk[1] - 1} s={0.72} age={0} /><Box s={S} at={[300, 238, 112]} w={24} h={5} d={16} f={C.ink2} /><P d={S.poly([302, 232, 112], [322, 232, 112], [324, 228, 112], [300, 228, 112])} f={C.ink} />
        </Dusk>
        {LAMPS.map((l, i) => <Pendant key={i} s={S} l={l} top={74} f={C.dusk} />)}<g className="bu-flicker"><Pendant s={S} l={DEAD} top={74} f={C.dusk} on={false} /></g>
      </g>
      {/* the front of the shop: iron and glass, and the stone on each side */}
      <path d="M0 74H300V79H0ZM0 121H300V124H0ZM119 79H122V298H119ZM187 79H191V298H187ZM271 79H300V298H271ZM0 79H29V298H0ZM230 124H232V298H230ZM29 270H187V298H29ZM191 290H271V298H191Z" fill={C.ink} />
      <path d="M32 273H116V295H32ZM125 273H184V295H125Z" fill={C.ink2} /><path d="M225.600 196H227.400V252H225.600ZM234.600 196H236.400V252H234.600Z" fill={C.woodL} />
      <path d="M36 82L52 82L34 118H31V92ZM196 82H206L194 118H193V94ZM130 128H140L126 160V142ZM258 128H266L240 196V174Z" fill={C.white} opacity=".16" />
      <g fill={C.dusk}><path d="M3 79H26V106H3ZM3 109H26V136H3ZM3 139H26V166H3ZM3 169H26V196H3ZM3 199H26V226H3ZM3 229H26V256H3ZM3 259H26V295H3ZM274 79H297V106H274ZM274 109H297V136H274ZM274 139H297V166H274ZM274 169H297V196H274ZM274 199H297V226H274ZM274 229H297V256H274ZM274 259H297V295H274Z" /></g>
      {/* the sign, and the lamps that light it */}
      {[50, 150, 250].map(x => <g key={x}><path d={`M${x - 7} 6L${x - 46} 74H${x + 46}L${x + 7} 6Z`} fill={C.ink2} /><path d={`M${x - 7} 6L${x - 24} 74H${x + 24}L${x + 7} 6Z`} fill={C.dusk} opacity=".55" /><path d={`M${x - 9} 7Q${x - 8} -2 ${x} -2T${x + 9} 7Z`} fill={C.cel} /><path d={`M${x - 9} 7H${x + 9}V8.500H${x - 9}Z`} fill={C.lampL} /></g>)}
      <path d="M0 74H300V76H0Z" fill={C.deep} />
      {/* the pavement, wet: the window is upside down in it */}
      <path d="M0 298H300V352H0Z" fill="#285a50" /><path d="M29 298H187L200 344H6ZM191 298H271L300 344H208Z" fill={C.wood} opacity=".42" /><path d="M36 298H88L78 344H12ZM210 298H258L280 344H218Z" fill={C.lamp} opacity=".72" /><path d="M52 298H74L66 344H34ZM224 298H246L258 344H232Z" fill={C.lampL} opacity=".8" /><path d="M118 298H124L122 344H112ZM187 298H191L208 344H200ZM229 298H233L246 344H240Z" fill="#285a50" />
      <g stroke="#285a50" strokeWidth="1.500"><path d="M0 303H40M66 303H84M206 303H232M250 303H300M0 309H54M88 309H150M176 309H226M20 316H60M140 316H222M248 316H300M0 324H36M62 324H76M116 324H166M206 324H236M262 324H290M30 333H52M160 333H226M246 333H300M0 339H28M90 339H150" /></g>
      <g fill="none" stroke={C.cel} strokeWidth=".7" opacity=".8"><ellipse cx="150" cy="320" rx="6" ry="1.500" /><ellipse cx="196" cy="336" rx="8" ry="1.900" /><ellipse cx="196" cy="336" rx="3.500" ry=".8" /><ellipse cx="34" cy="328" rx="5" ry="1.300" /><ellipse cx="268" cy="307" rx="5" ry="1.200" /><ellipse cx="136" cy="338" rx="7" ry="1.700" /></g>
      <path d="M0 344H300V352H0Z" fill={C.deep} /><path d="M0 344H300V346H0Z" fill={C.cel} /><path d="M52 344V352M128 344V352M204 344V352M280 344V352" stroke={C.dusk} />
      <path d="M0 352H300V420H0Z" fill={C.ink} />
      {/* the balloon, caught under the sign */}
      <Balloon x={222} y={119} s={0.86} r={5} tail={52} className="bu-tug" />
      {/* the notice */}
      <g className="bu-lay" style={{ ['--d' as string]: 0.6 }}><path d="M150 192H185V241H150Z" fill={C.ink} opacity=".3" transform="translate(1.500 1.500)" /><path d="M149 191L184 190.500L184.500 239L149.500 239.500Z" fill={C.white} /><path d="M160 188H173V193H160Z" fill={C.cel1} opacity=".9" /><T x={166.700} y={203} size={6.600} f={C.coral}>On recrute</T><path d="M153.500 208H180M153.500 212H176M153.500 216H179M153.500 222H168M153.500 226H180M153.500 230H173M153.500 234H165" stroke={C.ink} strokeWidth="1" opacity=".72" /></g>
      {/* Priya */}
      <g className="bu-lay" style={{ ['--d' as string]: 3 }}><ellipse cx="96" cy="345" rx="34" ry="3.600" fill={C.ink} opacity=".5" /><At x={95} y={345} s={0.79}><g transform="rotate(-9 -4 -112)"><Umbrella /></g><PriyaBack /></At></g>
      <g clipPath="url(#bu-p1-out)"><clipPath id="bu-p1-out"><path d="M0 74H300V352H0Z" /></clipPath><Rain x={-10} y={70} w={330} h={284} n={110} o={0.42} className="bu-rain" /></g>
    </>
  );
}
