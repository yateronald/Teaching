// 6. Plum: the theatre, seen from the third row.
import { F, Head, P, WHO, tone } from './people';
import { At, L, Many, O, R } from './things';

export const Curtain = ({ x, w, h, flip, t = 6 }: { x: number; w: number; h: number; flip?: boolean; t?: number }) => (
  <g transform={`translate(${x} 0)${flip ? ' scale(-1 1)' : ''}`}><F t={t} d={`M0 -20H${w}Q${w * 0.9} ${h * 0.5} ${w * 0.42} ${h * 0.66}Q${w * 0.62} ${h * 0.84} ${w * 0.56} ${h}H0Z`} />{[0.16, 0.36, 0.56, 0.78].map((k, i) => <path key={k} d={`M${w * k} -20Q${w * k * 0.94} ${h * 0.5} ${w * k * 0.46} ${h * 0.66}Q${w * k * 0.62} ${h * 0.84} ${w * k * 0.58} ${h}`} stroke={tone(i % 2 ? t + 2 : t + 1)} strokeWidth={w * 0.05} fill="none" />)}<R x={0} y={h * 0.64} w={w * 0.46} h={6} t={3} r={3} /></g>
);
/** The back of a head, in the dark. */
const Back = ({ x, y, s = 1, kind }: { x: number; y: number; s?: number; kind: number }) => (
  <At x={x} y={y} s={s}><F t={9} d="M-34 60Q-34 24 -10 18H10Q34 24 34 60Z" />{kind === 0 && <circle cy="2" r="17" fill={tone(9)} />}{kind === 1 && <><ellipse cy="0" rx="19" ry="20" fill={tone(9)} /><circle cy="-22" r="9" fill={tone(9)} /></>}{kind === 2 && <><circle cy="0" r="25" fill={tone(9)} /></>}{kind === 3 && <><F t={9} d="M-18 0Q-18 -20 0 -20Q18 -20 18 0V24H-18Z" /></>}</At>
);
export function P06() {
  return (
    <>
      <R x={-60} y={-20} w={420} h={380} t={8} /><R x={10} y={-20} w={280} h={250} t={4} />
      <g transform="translate(0 -26)">
      {/* the scenery: a castle and a moon of cardboard */}
      <F t={3} d="M10 -20H290V150Q150 100 10 150Z" /><circle cx="196" cy="58" r="24" fill={tone(1)} /><L d="M196 -20V34" t={7} w={1} /><F t={5} d="M52 214V104H62V94H72V104H84V94H94V104H106V70H114V60H124V70H136V60H146V70H154V214Z" /><F t={6} d="M52 214V104H62V214ZM106 104V70H114V214H106Z" /><F t={7} d="M124 60L130 30L146 38L130 44V60Z" /><path d="M122 104V92Q130 82 138 92V104ZM72 140V128Q80 118 88 128V140Z" fill={tone(1)} />
      {/* the light, the boards */}
      <F t={1} d="M120 -20L70 226H236L196 -20Z" o={0.34} /><F t={7} d="M-20 212H320L350 262H-50Z" /><g stroke={tone(8)} strokeWidth="1.300"><path d="M40 212L10 262M90 212L76 262M140 212L138 262M190 212L200 262M240 212L262 262M282 212L318 262" /></g><O x={152} y={232} rx={86} ry={12} t={5} />
      {/* the king confesses, the queen screams */}
      <P who="leo" x={112} y={236} s={0.96} mood="sad" pose={{ lean: 8, tilt: 10, near: [20, 118], far: [54, 96], legN: [-6, 0], legF: [10, 0] }} more={{ wear: 'robe', top: 6, under: 1, skin: 3, ink: 8, beard: 'full', shoes: 9 }} /><F t={1} d="M110 58L108 42L116 49L122 39L128 49L136 43L133 59Z" />
      <P who="mei" x={196} y={236} s={0.92} flip sun={-1} mood="shout" pose={{ lean: -4, near: [-150, -168], far: [136, 156] }} more={{ top: 2, skin: 2, legs: 2, ink: 9 }} /><F t={0} d="M182 70L178 56L186 62L191 52L196 62L203 57L201 71Z" />
      {/* the curtains and the lights at the foot of the stage */}
      <Curtain x={-60} w={132} h={236} /><Curtain x={360} w={132} h={236} flip /><F t={7} d="M-60 -20H360V22Q330 44 300 22Q270 44 240 22Q210 44 180 22Q150 44 120 22Q90 44 60 22Q30 44 0 22Q-30 44 -60 22Z" /><path d="M-60 22Q-30 44 0 22Q30 44 60 22Q90 44 120 22Q150 44 180 22Q210 44 240 22Q270 44 300 22Q330 44 360 22" stroke={tone(3)} strokeWidth="3" fill="none" />
      <R x={-60} y={260} w={420} h={10} t={9} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${6 + i * 36} 262a8 8 0 0 1 16 0Z`} fill={tone(2)} />)}
      </g><g transform="translate(0 -44)">
      {/* the audience: backs of heads, and three people who talk */}
      <R x={-60} y={262} w={420} h={110} t={8} /><Many n={9} make={(_a, _b, _c, i) => <Back key={i} x={-6 + i * 40} y={286} s={0.62} kind={i % 4} />} />
      <F t={7} d="M-60 326H360V370H-60Z" /><Many n={6} make={(_a, _b, _c, i) => <R key={i} x={-34 + i * 64} y={306} w={58} h={60} t={7} r={12} />} />
      <At x={66} y={318} s={1.02}><F t={5} d="M-40 60Q-38 26 -10 20H12Q38 26 40 60Z" /><g transform="translate(2 -2) scale(1.05)"><Head l={{ ...WHO.awa, skin: 7 }} mood="hush" /></g></At>
      <g className="nu-grey"><At x={130} y={318} s={1.04}><F t={5} d="M-40 60Q-38 26 -10 20H12Q38 26 40 60Z" /><g transform="translate(-2 -2) scale(-1.05 1.05)"><Head l={WHO.basile} mood="calm" sun={-1} /></g></At></g>
      <At x={214} y={320} s={1.04}><F t={7} d="M-42 60Q-40 26 -10 20H12Q40 26 42 60Z" /><F t={1} d="M-8 22L2 34L12 22Z" /><g transform="translate(-2 -2) scale(-1.05 1.05)"><Head l={{ ...WHO.diallo, hatT: 5 }} mood="cross" sun={-1} /></g></At><R x={-60} y={362} w={420} h={60} t={7} />
      </g>
    </>
  );
}
