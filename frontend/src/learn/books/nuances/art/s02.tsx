// The small pictures of chapter 2.
import type { ComponentType } from 'react';
import { F, P, tone } from './people';
import { Rain } from './p02';
import { Counter, FanCards, Lamp, Shelves } from './shop';
import { At, L, O, R, Tin } from './things';

/** Back in the shop, with a bag that drips. */
const Camping = () => (
  <>
    <R x={-60} y={-10} w={420} h={200} t={3} /><F t={2} d="M150 -10H360V190H60Z" /><Shelves x0={-60} x1={150} rows={[30, 72, 114]} n={4} /><Lamp x={120} len={2} t={7} />
    <R x={210} y={-10} w={96} h={200} t={7} /><R x={217} y={-10} w={82} h={134} t={4} /><g style={{ clipPath: 'polygon(72% 0, 100% 0, 100% 67%, 72% 67%)' }}><Rain n={60} o={0.8} /></g><L d="M258 -10V124" t={7} w={4} />
    <P who="garance" x={46} y={206} s={0.92} mood="joy" pose={{ near: [16, 100], far: [28, 96] }} more={{ top: 8, under: 2, skin: 3 }} />
    <P who="basile" x={178} y={208} s={0.96} flip sun={-1} mood="tired" pose={{ lean: 9, tilt: 8, near: [4, 10], far: [16, 40] }} />
    <F t={8} d="M196 46Q222 40 226 62L230 108Q214 118 198 110Z" /><F t={9} d="M212 44Q226 46 226 62L230 108Q222 114 214 113Z" /><R x={196} y={36} w={34} h={12} t={5} r={6} /><path d="M204 122q-3 6 0 9q3 -3 0 -9ZM218 126q-3 6 0 9q3 -3 0 -9Z" fill="#fff" />
    <P who="ines" x={112} y={204} s={0.95} mood="think" pose={{ near: [20, 146], far: [30, 60] }} more={{ top: 6, skin: 4 }} />
    <Counter y={116}><At x={14} y={114} s={0.62}><Tin t={6} open /></At><At x={76} y={115} s={0.55}><FanCards /></At></Counter>
  </>
);
const Mauvais = () => (
  <>
    <R x={0} y={0} w={200} h={200} t={2} /><F t={3} d="M0 0H200L0 170Z" />
    <P who="basile" x={80} y={292} s={1.38} mood="worry" cut="waist" pose={{ tilt: -6, near: [30, 128], far: [40, 104] }} />
    <R x={0} y={160} w={200} h={40} t={5} /><R x={0} y={160} w={200} h={6} t={3} />
    <O x={148} y={164} rx={30} ry={6} t={1} /><F t={0} d="M126 128H170L166 156Q164 162 148 162Q132 162 130 156Z" /><F t={2} d="M126 128H138L142 161Q133 161 130 156Z" /><path d="M169 134q14 0 10 12q-3 8 -13 8" fill="none" stroke="#fff" strokeWidth="5" /><O x={148} y={128} rx={22} ry={5} t={2} /><O x={148} y={128.5} rx={18} ry={3.6} t={8} />
  </>
);
/** The vase is broken, and somebody says that it was the cat. */
const Mal = () => (
  <>
    <R x={0} y={0} w={200} h={200} t={8} /><F t={7} d="M0 0H120L60 200H0Z" /><R x={0} y={168} w={200} h={32} t={9} /><R x={128} y={96} w={60} h={74} t={5} /><R x={122} y={90} w={72} h={8} t={4} />
    <P who="tom" x={70} y={178} s={1.12} mood="worry" pose={{ tilt: 6, near: [-30, 40], far: [-10, 60], legN: [-3, 0], legF: [6, 0] }} more={{ top: 4, legs: 3, ink: 9, skin: 2 }} />
    <g transform="translate(132 184)"><F t={1} d="M-22 0Q-26 -14 -12 -18L-6 -10L0 -16L4 0Z" /><F t={3} d="M8 0L12 -12L24 -8L28 0Z" /><F t={2} d="M34 -2L40 -10L46 0Z" /><path d="M-14 -4Q6 -22 26 -16" stroke={tone(4)} strokeWidth="2.500" fill="none" /><circle cx="30" cy="-17" r="7" fill={tone(2)} /><circle cx="30" cy="-17" r="2.500" fill={tone(6)} /></g>
    <F t={3} d="M150 90Q146 66 160 60Q158 48 166 52L170 58Q178 56 182 50Q186 54 184 64Q190 76 184 90Z" /><circle cx="169" cy="66" r="1.800" fill={tone(9)} /><circle cx="179" cy="66" r="1.800" fill={tone(9)} /><path d="M172 72Q174 74 176 72" stroke={tone(9)} strokeWidth="1.400" fill="none" /><path d="M152 88Q136 92 140 74" stroke={tone(3)} strokeWidth="5" fill="none" strokeLinecap="round" />
  </>
);
const Feather = ({ t }: { t: number }) => <g><path d="M0 0Q-26 -20 -20 -56Q-2 -44 0 0Z" fill={tone(t)} /><path d="M0 0Q-14 -24 -18 -48" stroke={tone(t - 2)} strokeWidth="1.300" fill="none" /></g>;
/** Her hat, and his. */
const Terrible = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={4} /><circle cx="92" cy="60" r="92" fill={tone(2)} /><R x={-60} y={118} w={420} h={30} t={6} />
    <P who="ines" x={92} y={196} s={0.98} mood="joy" pose={{ near: [-44, 30], far: [60, 172] }} more={{ hat: 'straw', hatT: 7, phones: undefined, top: 6 }} /><At x={78} y={12} s={0.72} turn={-8}><Feather t={7} /></At><At x={86} y={10} s={0.8} turn={14}><Feather t={5} /></At><circle cx="80" cy="13" r="5" fill="#fff" />
    <P who="basile" x={214} y={200} s={0.98} flip sun={-1} mood="meh" pose={{ tilt: 6, near: [2, 8], far: [12, 18] }} more={{ hat: 'beanie', hatT: 5 }} />
  </>
);
/** The roast has spent too long in the oven. */
const Brule = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={3} /><F t={2} d="M-60 -10H150L60 150H-60Z" /><R x={176} y={36} w={78} h={100} t={7} /><R x={184} y={58} w={62} h={52} t={9} /><R x={184} y={46} w={62} h={5} t={4} r={2} />
    <F t={8} d="M196 60Q176 34 198 18Q188 -4 214 -16H262Q270 6 254 20Q264 42 238 60Z" /><F t={7} d="M206 60Q196 36 214 22Q206 4 226 -12Q236 10 226 26Q238 42 226 60Z" />
    <P who="rosa" x={128} y={216} s={1.02} cut="waist" mood="oh" pose={{ near: [40, 92], far: [50, 86] }} more={{ top: 1, under: 5, skin: 5 }} />
    <R x={-60} y={118} w={420} h={32} t={5} /><R x={-60} y={118} w={420} h={5} t={6} /><O x={182} y={122} rx={34} ry={7} t={8} /><O x={182} y={119} rx={34} ry={7} t={6} /><F t={9} d="M160 118Q160 100 182 100Q204 100 204 118Q182 124 160 118Z" /><path d="M172 104l3 -5M182 101v-6M192 104l-3 -5" stroke={tone(9)} strokeWidth="2" /><path d="M176 92q-8 -8 0 -16q8 -8 0 -16M190 92q-8 -8 0 -16" fill="none" stroke={tone(8)} strokeWidth="3" strokeLinecap="round" />
    <P who="paul" x={38} y={214} s={1} cut="waist" mood="worry" pose={{ tilt: -5, near: [30, 130], far: [30, 100] }} more={{ top: 6 }} />
    <R x={-60} y={118} w={150} h={32} t={5} /><R x={-60} y={118} w={150} h={5} t={6} />
  </>
);
/** The last slice. */
const Part = () => (
  <>
    <R x={-60} y={-10} w={420} h={160} t={4} /><circle cx="176" cy="70" r="80" fill={tone(3)} />
    <P who="lou" x={78} y={176} s={1.16} mood="cry" pose={{ near: [14, 60], far: [60, 80] }} more={{ top: 2, skin: 7 }} />
    <P who="tom" x={206} y={176} s={1.16} mood="chew" pose={{ near: [30, 140], far: [30, 110] }} more={{ top: 7, skin: 2 }} inNear={<g transform="rotate(-20)"><F t={2} d="M-3 -2L16 -9V2L-2 6Z" /><F t={7} d="M-3 -2L16 -9V-5L-3 2Z" /></g>} />
    <R x={-60} y={118} w={420} h={32} t={7} /><R x={-60} y={118} w={420} h={5} t={6} /><O x={144} y={120} rx={26} ry={5} t={1} /><g fill={tone(3)}><circle cx="136" cy="118" r="1.800" /><circle cx="146" cy="120" r="1.300" /><circle cx="154" cy="117" r="1.600" /></g>
  </>
);
export const S2: Record<string, ComponentType> = { camping: Camping, 'd-mauvais': Mauvais, 'd-mal': Mal, 'b-terrible': Terrible, 'b-brule': Brule, 'b-part': Part };
