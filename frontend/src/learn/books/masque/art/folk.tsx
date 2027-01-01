// The people who have no mask: those of the examples. Feet on 0 0, about 300 high, like the guests.
import type { ReactNode } from 'react';
import { Arm, Legs, type Pose } from './people';
import { C, Clip, ink, O, P, S, SKIN, Sym, type Skin } from './kit';

type XY = [number, number];
export type Hair = 'bun' | 'short' | 'long' | 'curly' | 'bald' | 'tail' | 'crop' | 'hood';
export type Look = 'calm' | 'smile' | 'sad' | 'shut' | 'oh';
/** A head around 0 0, 50 high. */
export function FolkHead({ skin = 'b', hair = 'short', hc = 'n', look = 'calm', back }: { skin?: Skin; hair?: Hair; hc?: string; look?: Look; /** Seen from behind. */ back?: boolean }) {
  const [a, b, c] = SKIN[skin], face = 'M-17 -10Q-17 -27 0 -27Q17 -27 17 -10Q17 12 6 20Q0 24 -6 20Q-17 12 -17 -10Z';
  const H = ({ d }: { d: string }) => <S d={d} f={hc} sh={1.5} />;
  return (
    <>
      {hair === 'long' && <H d="M-22 -12Q-22 -34 0 -34Q22 -34 22 -12L25 26Q0 34 -25 26Z" />}
      {hair === 'curly' && <>{[[-19, -18, 10], [-10, -29, 11], [5, -32, 11], [17, -22, 11], [-22, -4, 9], [21, -6, 10], [-20, 9, 8], [20, 8, 8]].map(([x, y, r]) => <O key={`${x}${y}`} x={x} y={y} r={r} f={hc} />)}</>}
      {hair === 'tail' && <H d="M10 -26Q34 -34 36 -10Q38 8 28 18Q30 -4 14 -12Z" />}{hair === 'bun' && <O x={0} y={-36} r={10} f={hc} sh={1.5} />}
      <Sym><O x={17} y={-3} r={3.6} ry={5} f={b} /></Sym><path d={face} fill={a} /><Clip d={face}><path d="M1 -30L4 -4L6 1L2 4L3 30H30V-30Z" fill={b} /></Clip>
      {back ? <path d={face} fill={ink(hc)} /> : <>
        {look === 'shut' ? <path d="M-11 -5Q-7.500 -2 -4 -5M4 -5Q7.500 -2 11 -5" fill="none" stroke={C.n} strokeWidth="1.800" strokeLinecap="round" /> : <><O x={-7.5} y={-5} r={2.1} ry={2.8} f="n" /><O x={7.5} y={-5} r={2.1} ry={2.8} f="n" /></>}
        <path d={look === 'sad' ? 'M-12 -11L-5 -13.500M12 -11L5 -13.500' : look === 'oh' ? 'M-12 -14Q-8 -17 -4 -14.500M12 -14Q8 -17 4 -14.500' : 'M-12 -11.500Q-8 -14 -4 -12M12 -11.500Q8 -14 4 -12'} fill="none" stroke={ink(hair === 'bald' ? c : hc)} strokeWidth="1.900" strokeLinecap="round" />
        <path d="M-2 4Q1 6 4 3.500" fill="none" stroke={c} strokeWidth="1.600" strokeLinecap="round" /><Sym><O x={10.5} y={4} r={3.6} ry={2.6} f="h" o={0.35} /></Sym>
        {look === 'smile' ? <path d="M-7 9Q0 13 7 9Q5 16 0 16Q-5 16 -7 9Z" fill={C.w} /> : look === 'oh' ? <O y={12.5} r={3} ry={3.8} f="w" /> : <path d={look === 'sad' ? 'M-5 14Q0 9.500 5 14' : 'M-5 11.500Q0 13.500 5 11.500'} fill="none" stroke={C.w} strokeWidth="2.200" strokeLinecap="round" />}
      </>}
      {hair === 'short' && <H d="M-19 -8Q-22 -33 2 -33Q22 -32 19 -8L15 -14Q14 -20 6 -20Q-6 -18 -13 -21Q-16 -16 -19 -8Z" />}{hair === 'crop' && <H d="M-18 -9Q-19 -30 0 -30Q19 -30 18 -9L15 -17Q0 -23 -15 -17Z" />}
      {(hair === 'bun' || hair === 'tail') && <H d="M-18 -8Q-20 -32 0 -32Q20 -32 18 -8Q14 -22 0 -22Q-14 -22 -18 -8Z" />}{hair === 'long' && <H d="M-20 -4Q-22 -33 1 -33Q22 -33 20 -4Q17 -20 -4 -23Q-14 -18 -20 -4Z" />}{hair === 'curly' && <H d="M-19 -9Q-18 -30 0 -30Q18 -30 19 -9Q12 -14 8 -20Q2 -16 -4 -20Q-10 -14 -19 -9Z" />}
      {hair === 'bald' && <Sym><S d="M16 -14Q24 -12 21 2L16 4Z" f={hc} sh={1} /></Sym>}
    </>
  );
}
export interface FolkProps { skin?: Skin; hair?: Hair; hc?: string; look?: Look; /** Top, its shade; legs, their shade. */ top?: string; low?: string; low2?: string; shoe?: string; skirt?: string; l?: [XY, XY]; r?: [XY, XY]; lh?: Pose; rh?: Pose; tilt?: number; scarf?: string; coat?: boolean; back?: boolean; sleeve?: string; legs?: boolean; /** `false`: the head and the arms only, over something else. */ body?: boolean; children?: ReactNode; under?: ReactNode }
export function Folk({ skin = 'b', hair, hc, look, top = 'm', low = 'p', low2 = 'n', shoe = 'n', skirt, l = [[-42, -188], [-36, -150]], r = [[42, -188], [36, -150]], lh = 'rest', rh = 'rest', tilt = 0, scarf, coat, back, sleeve, legs = true, body: trunk = true, children, under }: FolkProps) {
  const body = coat ? 'M-13 -242L-30 -233Q-34 -204 -25 -180L-36 -84Q0 -76 36 -84L25 -180Q34 -204 30 -233L13 -242Z' : 'M-13 -242L-30 -233Q-34 -204 -25 -180L-28 -134Q0 -126 28 -134L25 -180Q34 -204 30 -233L13 -242Z';
  return (
    <>
      {under}{legs && (skirt ? <><path d="M-13 -80L-14 -8H-6L-4 -80ZM13 -80L14 -8H6L4 -80Z" fill={SKIN[skin][1]} /><Sym><S d="M4 -10H15L22 3Q23 6 18 6H4Z" f={shoe} sh={1} /></Sym><S d="M-26 -150L-40 -66Q0 -56 40 -66L26 -150Z" f={skirt} /><P d="M0 -150H26L40 -66Q20 -61 0 -61Z" f="n" o={0.22} /></> : <Legs f={low} g={low2} shoe={shoe} />)}
      <P d="M-6.500 -260H6.500V-236H-6.500Z" f={SKIN[skin][1]} /><Arm s={[27, -227]} e={r[0]} w={r[1]} f={sleeve ?? top} skin={skin} hand={rh} flip wd={[9.5, 8, 6]} />
      {trunk && <><S d={body} f={top} sh={2.500} /><Clip d={body}><P d="M0 -260H60V0H0Z" f="n" o={0.2} /></Clip></>}{!back && <path d="M-9 -243Q0 -232 9 -243Z" fill={SKIN[skin][0]} />}
      {scarf && <><S d="M-14 -248Q0 -238 14 -248L17 -234Q0 -222 -17 -234Z" f={scarf} sh={1.5} />{!back && <S d="M-9 -236L3 -234L0 -190L-14 -192Z" f={scarf} sh={1.5} />}</>}
      <g transform={`translate(0 -272)${tilt ? ` rotate(${tilt})` : ''}`}><FolkHead skin={skin} hair={hair} hc={hc} look={look} back={back} /></g><Arm s={[-27, -227]} e={l[0]} w={l[1]} f={sleeve ?? top} skin={skin} hand={lh} wd={[9.5, 8, 6]} />{children}
    </>
  );
}
