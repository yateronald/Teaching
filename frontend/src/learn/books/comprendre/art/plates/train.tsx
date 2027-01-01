// Chapter 1: the evening train. One carriage across two pages. On the left somebody listens, and
// the lines of the sky swing; on the right somebody reads, and they lie flat. The cable of the
// headphones goes through the fold as a wave, and comes out as a line of print.
import { seeded } from '../../../art/geometry';
import { around, curls, n1, waver } from '../engrave';
import { HandUp } from '../hands';
import { AZUR, BRUME, ENCRE, Ln, LUEUR, NUIT, OR, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Drawing, type Tone } from '../kit';

/** The same carriage in two sets of inks. */
const LEFT = { ink: NUIT, i: 'n', wall: '#16305a', deep: NUIT, sky: AZUR, air: '#b7d0df', far: '#6f97b8', snow: '#eef4f6', tree: '#143157', seat: SAPHIR };
const RIGHT: typeof LEFT = { ink: ENCRE, i: 'e', wall: '#4a4239', deep: '#23211f', sky: '#d9d1bf', air: '#efe9da', far: '#b3a991', snow: PAPIER, tree: '#38342e', seat: '#6d6252' };
const inks = (side: 0 | 1) => (side ? RIGHT : LEFT);

/** Where the voice is. */
const EAR: [number, number] = [150, 128];
const rnd = seeded(41);
const SKY = Array.from({ length: 36 }, (_, i) => { const y = 60 + i * 4; return { w: 2.5 - i * 0.055, d: [0, 1].map(s => waver(s * 300, s * 300 + 300, y, 7, x => 5.4 * around(x, y, EAR[0], EAR[1], 128, 78))) }; });
/** A spruce: `h` high, its foot on the snow. */
function spruce(x: number, y: number, h: number): string {
  const n = 5; let l = `M${n1(x)} ${n1(y - h)}`, r = '';
  for (let i = 1; i <= n; i++) { const t = i / n, w = h * 0.24 * t + 1, yy = y - h + h * 0.92 * t; l += `L${n1(x + w)} ${n1(yy)}L${n1(x + w * 0.5)} ${n1(yy - h * 0.045)}`; r = `L${n1(x - w * 0.5)} ${n1(yy - h * 0.045)}L${n1(x - w)} ${n1(yy)}${r}`; }
  return `${l}L${n1(x + 1.2)} ${n1(y - h * 0.08)}V${n1(y)}H${n1(x - 1.2)}V${n1(y - h * 0.08)}${r}Z`;
}
const WOOD = [0, 600].map(k => Array.from({ length: 21 }, () => { const x = 12 + rnd() * 560; return spruce(k + x, 214 + rnd() * 5, 16 + rnd() * 26); }).join('')).join('');
const NEAR = [0, 600].map(k => [[34, 60], [58, 84], [84, 52], [286, 74], [318, 96], [350, 58], [520, 66], [552, 90]].map(([x, h]) => spruce(k + x, 238, h)).join('')).join('');

/** What does not move: the sky, the moon, the hills, the village. */
export const Outside = (side: 0 | 1): Drawing => t => {
  const c = inks(side);
  return (
    <g>
      <path d="M0 50H600V240H0Z" fill={c.sky} /><path d="M0 132H600V240H0Z" fill={c.air} />
      <circle cx="396" cy="96" r="15" fill={side ? '#fffdf5' : BRUME} />
      <g fill="none" stroke={c.ink}>{SKY.map((l, i) => <path key={i} d={l.d[side]} strokeWidth={n1(l.w * (side ? 0.8 : 1))} />)}</g>
      {side === 1 && <circle cx="396" cy="96" r="14" fill="#fffdf5" stroke={c.ink} strokeWidth=".8" />}
      <Sh d="M0 186Q50 168 104 178T210 172Q260 158 318 174T440 168Q500 160 540 172T600 170V240H0Z" f={c.far} h={t(`${c.i}2z`)} k={c.ink} w={0.7} />
      {/* The village: its steeple, and one window with a light. */}
      <g transform="translate(226 170)"><path d="M0 18L0 6L5 -30L10 6V18Z" fill={c.snow} stroke={c.ink} strokeWidth=".7" strokeLinejoin="round" /><path d="M-26 18V7L-14 -2L-2 7V18ZM14 18V9L24 1L34 9V18Z" fill={c.snow} stroke={c.ink} strokeWidth=".7" /><path d="M-26 7L-14 -2L-2 7M14 9L24 1L34 9" stroke={c.ink} strokeWidth="1.800" fill="none" /><path d="M-17 10h5v5h-5zM22 11h4v4h-4zM3 4h3.500v5h-3.500z" fill={LUEUR} stroke={c.ink} strokeWidth=".5" /></g>
      <g transform="translate(474 172)"><path d="M0 16V4L12 -6L24 4V16Z" fill={c.snow} stroke={c.ink} strokeWidth=".7" /><path d="M-2 5L12 -6L26 5" stroke={c.ink} strokeWidth="1.800" fill="none" /><path d="M9 6h6v6h-6z" fill={LUEUR} stroke={c.ink} strokeWidth=".5" /></g>
      <Sh d="M0 196Q90 186 190 194T380 190T600 193V240H0Z" f={c.snow} h={t(`${c.i}1`)} />
    </g>
  );
};
/** What the train leaves behind: the trees, slowly, then the poles of the line. */
export const Woods = (side: 0 | 1): Drawing => () => { const c = inks(side); return <><path d={WOOD} fill={c.tree} /><path d="M0 214H1200V240H0Z" fill={c.snow} /><g stroke={c.ink} strokeWidth=".6" opacity=".6"><path d="M20 222h60M130 227h90M300 221h40M380 228h80M520 223h50M620 222h60M730 227h90M900 221h40M980 228h80M1120 223h50" /></g></>; };
export const Poles = (side: 0 | 1): Drawing => () => { const c = inks(side); return <path d={NEAR} fill={c.ink} />; };

const WINDOW = 'M34 66Q34 58 42 58H288V232H42Q34 232 34 224Z', WINDOW_R = 'M312 58H558Q566 58 566 66V224Q566 232 558 232H312Z';

const Wall = ({ t, side }: { t: Tone; side: 0 | 1 }) => {
  const c = inks(side), hole = side ? WINDOW_R : WINDOW, x = side * 300;
  return (
    <g>
      <path d={`M${x} 0H${x + 300}V420H${x}Z${hole}`} fill={c.wall} fillRule="evenodd" /><path d={`M${x} 0H${x + 300}V420H${x}Z${hole}`} fill={t(`${c.i}3`)} fillRule="evenodd" />
      <Ln d={hole} k={c.ink} w={7} /><Ln d={hole} k={OR} w={4.2} /><Ln d={hole} k={LUEUR} w={0.9} />
      <path d={side ? 'M300 0H312V420H300Z' : 'M288 0H300V420H288Z'} fill={c.deep} />
      {/* the rack */}
      <path d={`M${x} 46H${x + 300}V52H${x}Z`} fill={OR} stroke={c.ink} strokeWidth=".9" /><Ln d={`M${x} 47.800H${x + 300}`} k={LUEUR} w={1} />
      {[40, 140, 240].map(k => <path key={k} d={`M${x + k} 52l4 0l0 5q-2 3 -4 0Z`} fill={OR} stroke={c.ink} strokeWidth=".7" />)}
    </g>
  );
};
/** The bench, behind the people. */
const Bench = ({ t, side }: { t: Tone; side: 0 | 1 }) => {
  const c = inks(side), x = side * 300;
  return <g><Sh d={`M${x + 10} 420V262Q${x + 10} 246 ${x + 28} 246H${x + 272}Q${x + 290} 246 ${x + 290} 262V420Z`} f={c.seat} h={t(`${c.i}2v`)} k={c.ink} w={1.2} /><Ln d={`M${x + 18} 420V266Q${x + 18} 254 ${x + 30} 254H${x + 270}Q${x + 282} 254 ${x + 282} 266V420`} k={c.ink} w={0.8} /></g>;
};

const HAIR = 'M150 66C176 62 203 80 206 108C216 124 214 146 205 160C210 176 203 192 190 197C176 200 168 190 166 178H134C132 190 122 200 109 197C96 192 90 176 95 160C86 146 84 124 94 108C97 80 124 62 150 66Z';
const inHair = (x: number, y: number) => { const dx = (x - 150) / 58, dy = (y - 130) / 64; return dx * dx + dy * dy < 1 && !(Math.abs(x - 150) < 30 && y > 104 && y < 196); };
const CURLS = curls(inHair, [92, 66, 208, 196], 130, 4.4, seeded(7));
const FACE = 'M123 132C121 148 123 163 130 175C136 186 143 192 150 192C158 192 166 186 171 175C178 162 180 148 177 132C174 112 126 112 123 132Z';

/** The voice leaves the headphones, and goes to the next page. */
const VOICE = `M190 172C191 184 196 186 204 180${waver(204, 304, 172, 12.5, x => 13 * Math.max(0, 1 - (x - 190) / 165)).replace(/^M[^q]*/, 'L204 172')}`;
const CABLE = <><Ln d={VOICE} k={NUIT} w={4.4} /><Ln d={VOICE} k={LUEUR} w={2.4} /></>;
const KNIT = Array.from({ length: 15 }, (_, r) => { const y = 226 + r * 6.2, l = 160.5 - (r * r) * 0.036, w = (30 - l + 160.5 - r * 0.05) / 5; return Array.from({ length: 5 }, (_, k) => `M${n1(l + 0.8 + k * w)} ${n1(y)}l${n1(w / 2)} 4.200l${n1(w / 2)} -4.200`).join(''); }).join('');

export const Listener: Drawing = t => (
  <g>
    {Wall({ t, side: 0 })}
    {/* the violin case and the red suitcase */}
    <g><Sh d="M58 46V22Q58 14 66 14H118Q126 14 126 22V46Z" f={ROUGE} h={t('n2d')} k={NUIT} w={1.1} /><path d="M82 14V9Q82 6 85 6H99Q102 6 102 9V14" fill="none" stroke={NUIT} strokeWidth="2.200" /><path d="M58 24H126M70 14V46M114 14V46" stroke={NUIT} strokeWidth=".8" /><path d="M88 22h8v5h-8z" fill={OR} stroke={NUIT} strokeWidth=".7" /></g>
    <Sh d="M160 46Q150 46 150 35T162 23Q172 21 178 27Q184 31 190 28Q206 22 224 25Q240 28 240 36T226 46Z" f="#3a2a26" h={t('n3')} k={NUIT} w={1.1} /><Ln d="M156 34Q170 28 182 33Q194 36 206 32Q222 28 234 35" k={OR} w={0.7} />
    {Bench({ t, side: 0 })}
    {/* the coat */}
    <Sh d="M112 212C96 218 76 222 68 240C58 262 54 300 52 340H252C248 306 240 262 230 240C222 224 204 218 188 212Z" f="#2a6a86" h={t('n1')} k={NUIT} w={1.3} />
    <path d="M68 240C58 262 54 300 52 340H92C92 300 94 268 98 250Z" fill={t('n3')} />
    <Ln d="M98 252C94 274 92 306 92 340M150 250V340" k={NUIT} w={1} />
    <Sh d="M114 214L150 262L140 296L104 246Z" f="#347b98" h={t('n2')} k={NUIT} w={1} /><Sh d="M186 214L150 262L160 296L196 246Z" f="#347b98" k={NUIT} w={1} />
    <g fill={LUEUR} stroke={NUIT} strokeWidth=".8"><circle cx="139" cy="308" r="3.600" /><circle cx="161" cy="308" r="3.600" /></g>
    {/* the hair behind, the neck */}
    <Sh d={HAIR} f="#241a26" k={NUIT} w={1} /><Ln d={CURLS} k="#7f5f6b" w={0.9} />
    <Sh d="M137 178H163V206Q150 216 137 206Z" f={PEAU[1]} h={t('k3')} />
    {/* the scarf */}
    <g>
      <Sh d="M160 216L190 220C192 256 190 288 184 326L152 322C158 286 160 252 160 216Z" f={OR} h={t('c1')} k={NUIT} w={1.1} /><Ln d={KNIT} k="#8a5a17" w={0.8} />
      <Ln d="M154 322l-1 14M160 323l-1 15M166 324l-1 15M172 324l0 15M178 325l0 14M183 326l1 13" k={OR} w={2} />
      <Sh d="M108 206C112 192 128 196 150 200C172 196 188 192 192 206C196 222 176 232 150 232C124 232 104 222 108 206Z" f={OR} h={t('c1')} k={NUIT} w={1.2} />
      <Sh d="M110 210C126 220 172 222 192 206C194 200 190 196 184 196C172 206 128 206 116 196C110 198 108 204 110 210Z" f="#dcae56" k={NUIT} w={0.9} />
      <Ln d="M118 202l5 7M128 205l4 7M138 207l3 7M148 208l2 7M158 207l1 7M168 205l1 7M178 201l1 7M116 220l6 5M128 222l5 6M140 223l4 6M152 223l3 7M164 222l3 6M176 219l3 5" k="#8a5a17" w={0.9} />
    </g>
    {/* the face, eyes closed */}
    <Sh d={FACE} f={PEAU[1]} k={NUIT} w={1.1} />
    <path d="M123 132C121 148 123 163 130 175C136 186 143 192 150 192C146 188 138 178 134 164C130 150 130 134 135 120C128 122 124 126 123 132Z" fill={t('k2')} />
    <Ln d="M129 140Q136 134 146 138M157 138Q166 134 173 140" k="#241a26" w={2.2} />
    <Ln d="M130 149Q138 156 146 150M157 150Q165 156 172 149" k="#241a26" w={1.7} /><Ln d="M132 152l-2 3M137 154l-1 3M142 153.500l1 3M161 153.500l-1 3M166 154l1 3M170 152l2 3" k="#241a26" w={0.8} />
    <Ln d="M152 146C151 154 149 160 147 164Q146 168 150 168.500Q155 169 157 165" k={NUIT} w={1} />
    <path d="M140 175.500Q145 172.800 149.500 174.600Q154 172.500 161 174.500Q152 182.500 140 175.500Z" fill="#a14a38" /><Ln d="M137 174.500Q149 179.500 164 173" k={NUIT} w={1} /><Ln d="M145 185.500Q150 187 155 185" k={NUIT} w={0.6} />
    {/* the front of the hair */}
    <Sh d="M150 100C136 98 124 108 121 128C117 134 116 142 118 150C110 140 104 122 114 104C122 88 138 82 150 82C164 82 180 88 187 104C196 122 190 140 182 150C184 142 183 134 179 128C176 108 164 98 150 100Z" f="#241a26" /><Ln d={curls((x, y) => { const d = ((x - 150) / 34) ** 2 + ((y - 124) / 38) ** 2; return d < 1 && y < 132 && ((x - 150) / 29) ** 2 + ((y - 134) / 34) ** 2 > 1; }, [114, 82, 188, 134], 44, 3.8, seeded(19))} k="#7f5f6b" w={0.9} />
    {/* the headphones */}
    <Ln d="M109 140C106 92 128 71 150 71S194 92 191 140" k={NUIT} w={9.5} /><Ln d="M109 140C106 92 128 71 150 71S194 92 191 140" k={OR} w={7.2} /><Ln d="M107.500 132C107 94 129 69.500 150 69.500" k={LUEUR} w={1.8} />
    <Sh d="M117 132Q126 134 126 152T117 172Z" f="#1b1520" k={NUIT} /><Sh d="M183 132Q174 134 174 152T183 172Z" f="#1b1520" k={NUIT} />
    <Sh d="M118 131C106 129 98 138 98 152S106 175 118 173Z" f={OR} h={t('c2v')} k={NUIT} w={1.2} /><Sh d="M182 131C194 129 202 138 202 152S194 175 182 173Z" f={OR} h={t('c1v')} k={NUIT} w={1.2} />
    <Ln d="M103 144Q101 152 104 162" k={LUEUR} w={2} />
    {CABLE}
    {/* her hand: the tips of the fingers rest on the headphones */}
    <Sh d="M228 332C214 324 207 312 207 298C206 270 205 240 206 207L230 201C241 228 251 264 254 296C256 316 246 334 228 332Z" f="#2a6a86" h={t('n1')} k={NUIT} w={1.3} /><path d="M207 298C206 270 205 240 206 207L214 205C217 240 222 286 228 332C214 324 207 312 207 298Z" fill={t('n3')} /><Ln d="M212 236Q222 236 233 230M215 262Q228 263 243 255" k={NUIT} w={0.8} />
    <g transform="translate(218 202) rotate(-21) scale(1.04)">{HandUp({ t, skin: PEAU[1], line: NUIT })}</g>
    <Sh d="M204.500 211Q203 203 205 199Q216 199 227.500 193Q231 198 231 205Q218 212 204.500 211Z" f="#347b98" h={t('n1')} k={NUIT} w={1.1} />
  </g>
);
/** The table, and what is on it. */
export const Table = (side: 0 | 1): Drawing => t => {
  const c = inks(side), x = side * 300;
  return (
    <g>
      <path d={`M${x} 334H${x + 300}V420H${x}Z`} fill={c.deep} />
      <Sh d={`M${x} 318H${x + 300}V332H${x}Z`} f={side ? '#a08d6e' : '#7b93a8'} h={t(`${c.i}1`)} k={c.ink} w={1} /><path d={`M${x} 332H${x + 300}V338H${x}Z`} fill={side ? '#5a4c39' : '#33557b'} stroke={c.ink} strokeWidth=".9" />
      {side === 0 && <g><path d="M74 326l34 -5l3 5l-33 5z" fill={PAPIER} stroke={NUIT} strokeWidth=".8" /><path d="M82 325.500l16 -2.300M85 328l12 -1.700" stroke={ROUGE} strokeWidth=".9" /></g>}
    </g>
  );
};

/** On the right: he reads, and looks over his glasses at the music next to him. */
export const Reader: Drawing = t => (
  <g>
    {Wall({ t, side: 1 })}
    <g stroke={ENCRE} strokeWidth="1" strokeLinejoin="round"><path d="M352 46V38H424V46Z" fill="#8c2f22" /><path d="M358 38V29H430V38Z" fill={PAPIER} /><path d="M350 29V19H418V29Z" fill="#4d5b52" /><path d="M356 19V11H412V19Z" fill={OR} /></g><Ln d="M384 11V46M352 42H424M358 33.500H430" k={ENCRE} w={0.8} /><Ln d="M384 11q-8 -8 -12 -3q-1 5 12 3q10 -9 13 -3q0 5 -13 3" k={ENCRE} w={1} />
    <Sh d="M470 46V20Q470 15 475 15H531Q536 15 536 20V46Z" f="#8b7a5c" h={t('e2u')} k={ENCRE} w={1.1} /><path d="M492 15V10Q492 8 494 8H512Q514 8 514 10V15" fill="none" stroke={ENCRE} strokeWidth="2" /><path d="M484 15V46M522 15V46" stroke={ENCRE} strokeWidth="2.600" /><path d="M484 15V46M522 15V46" stroke={OR} strokeWidth="1" />
    {Bench({ t, side: 1 })}
    <Sh d="M404 214C378 220 362 230 356 250C348 280 346 310 344 340H556C554 310 552 280 544 250C538 230 522 220 496 214Z" f="#3b3a3c" h={t('e3')} k={ENCRE} w={1.3} />
    {/* the head */}
    <Sh d="M431 168H469V214Q450 224 431 214Z" f={PEAU[0]} h={t('t3')} k={ENCRE} w={0.9} />
    <Sh d="M416 124C414 108 420 96 426 92H474C480 96 486 108 484 124C484 148 478 176 468 188C458 196 442 196 432 188C422 176 416 148 416 124Z" f={PEAU[0]} k={ENCRE} w={1.1} />
    <path d="M484 124C484 148 478 176 468 188C464 191 459 193 454 194C468 176 474 150 472 118L478 104C482 110 484 116 484 124Z" fill={t('t3')} />
    <Sh d="M417 128C410 124 406 130 408 138C410 146 414 150 419 148Z" f={PEAU[0]} k={ENCRE} w={1} /><Sh d="M483 128C490 124 494 130 492 138C490 146 486 150 481 148Z" f={PEAU[0]} h={t('t3')} k={ENCRE} w={1} />
    {/* white hair at the sides */}
    <Sh d="M417 130C412 122 412 108 420 98L430 100C424 108 422 118 422 128Z" f="#efeadd" k={ENCRE} w={0.9} /><Sh d="M483 130C488 122 488 108 480 98L470 100C476 108 478 118 478 128Z" f="#efeadd" k={ENCRE} w={0.9} /><Ln d="M416 122Q416 112 423 103M419 124Q419 114 426 104M484 122Q484 112 477 103M481 124Q481 114 474 104" k={ENCRE} w={0.6} />
    {/* the brows, one higher than the other; the eyes go to the left */}
    <Ln d="M425 118Q433 110 443 115" k="#efeadd" w={4.6} /><Ln d="M457 117Q466 113 475 120" k="#efeadd" w={4.6} /><Ln d="M424 119Q433 111 444 116M426 121l2 -4M431 118l1 -4M437 116.500l1 -3.500M456 118Q466 114 476 121M462 118l0 -3.500M467 118l1 -3.500M472 119.500l2 -3" k={ENCRE} w={0.8} />
    <path d="M425 131Q433 124 442 131Q433 137 425 131Z" fill="#fffdf6" stroke={ENCRE} strokeWidth="1" /><path d="M457 131Q466 124 474 131Q466 137 457 131Z" fill="#fffdf6" stroke={ENCRE} strokeWidth="1" />
    <circle cx="430.500" cy="131" r="3.300" fill={ENCRE} /><circle cx="462.500" cy="131" r="3.300" fill={ENCRE} /><path d="M424 130Q433 122 443 130M456 130Q466 122 475 130" fill="none" stroke={ENCRE} strokeWidth="1.700" />
    <Ln d="M452 126C450 138 452 146 458 154Q460 161 452 162Q445 163 442 158" k={ENCRE} w={1.1} />
    {/* the glasses, low on the nose */}
    <g fill="none"><circle cx="432" cy="140" r="12.500" stroke={ENCRE} strokeWidth="3.200" /><circle cx="468" cy="140" r="12.500" stroke={ENCRE} strokeWidth="3.200" /><path d="M444.500 138Q450 133 455.500 138M419.500 138L410 134M480.500 138L490 134" stroke={ENCRE} strokeWidth="2.800" /><circle cx="432" cy="140" r="12.500" stroke={OR} strokeWidth="1.700" /><circle cx="468" cy="140" r="12.500" stroke={OR} strokeWidth="1.700" /><path d="M444.500 138Q450 133 455.500 138M419.500 138L410 134M480.500 138L490 134" stroke={OR} strokeWidth="1.300" /><path d="M425 146l5 -11M461 146l5 -11" stroke="#fff" strokeWidth="1.400" opacity=".75" /></g>
    {/* the moustache */}
    <Sh d="M450 164C442 160 430 164 424 176C434 180 444 178 450 173C456 178 466 180 476 176C470 164 458 160 450 164Z" f="#efeadd" k={ENCRE} w={1} /><Ln d="M430 174Q436 168 445 168M436 176Q442 171 448 170M470 174Q464 168 455 168M464 176Q458 171 452 170" k={ENCRE} w={0.6} />
    {/* the cap */}
    <Sh d="M412 104C408 84 426 68 452 68C478 68 494 82 490 104C470 92 432 92 412 104Z" f="#8b7f6c" h={[t('e1d'), t('e1u')]} k={ENCRE} w={1.2} /><Sh d="M412 104C416 98 432 90 452 91C470 91 484 97 490 104C492 109 488 110 484 108C466 100 436 100 418 108C413 110 410 109 412 104Z" f="#6d6252" h={t('e3')} k={ENCRE} w={1.1} /><circle cx="451" cy="68" r="2.600" fill="#6d6252" stroke={ENCRE} strokeWidth=".9" />
    {/* the red pencil, behind his ear */}
    <g transform="translate(486 128) rotate(-24)"><path d="M-3 24V-30H3V24Z" fill={ROUGE} stroke={ENCRE} strokeWidth=".9" /><path d="M-3 -30L0 -40L3 -30Z" fill={PEAU[0]} stroke={ENCRE} strokeWidth=".9" /><path d="M-1.200 -36L0 -40L1.200 -36Z" fill={ROUGE} /><path d="M-1 24V-30" stroke="#fff" strokeWidth=".8" opacity=".5" /></g>
    <Sh d="M483 128C490 124 494 130 492 138C490 146 486 150 481 148C484 142 485 134 483 128Z" f={PEAU[0]} k={ENCRE} w={1} />
  </g>
);
/** A hand that holds the newspaper (the other one is its mirror): four fingers over the edge of the newspaper, seen from the outside: the backs of the fingers, and the nails. */
const FINGERS = [[7, 10.5, 30], [17, 11, 35], [27.5, 11, 34], [38, 10, 28]];
export const Hand: Drawing = t => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <Sh d="M-17 72C-26 86 -34 104 -38 130H16C17 108 15 88 11 70Z" f="#3b3a3c" h={t('e3')} k={ENCRE} w={1.3} />
    <Sh d="M-19 60L9 55L14 70L-16 77Z" f={PAPIER} h={t('e1')} k={ENCRE} w={1.1} />
    <path d="M4 7H-4C-15 7 -20 19 -19 33C-18.500 44 -17 52 -15 60L7 56C8 51 8 49 4 47Z" fill={PEAU[0]} />
    <path d="M-4 7C-15 7 -20 19 -19 33C-18.500 44 -17 52 -15 60" fill="none" stroke={t('t2')} strokeWidth="8" transform="translate(4 1)" />
    <path d="M0 7H-4C-15 7 -20 19 -19 33C-18.500 44 -17 52 -15 60M7 56C8 52 8 50 6 47.500" fill="none" stroke={ENCRE} strokeWidth="1.200" />
    {FINGERS.map(([y, h, w]) => { const r = h / 2, x = w - r, open = `M-5 ${y}C2 ${n1(y - 1)} 8 ${n1(y + 0.8)} ${n1(x)} ${y}a${r} ${r} 0 0 1 0 ${h}C8 ${n1(y + h + 0.6)} 2 ${y + h} -5 ${y + h}`; return <g key={y}>
      <path d={`${open}Z`} fill={PEAU[0]} />
      <path d={`M-3 ${n1(y + h - 2.6)}H${n1(x)}`} stroke={t('t2')} strokeWidth="3.600" fill="none" />
      <path d={open} fill="none" stroke={ENCRE} strokeWidth="1.150" />
      <path d={`M${n1(x - 1)} ${n1(y + 2)}h${n1(r - 1.4)}a${n1(r - 2.6)} ${n1(r - 2.6)} 0 0 1 0 ${n1(h - 5.4)}h${n1(1.4 - r)}q-1.600 ${n1(-(h - 5.4) / 2)} 0 ${n1(5.4 - h)}Z`} fill="#f7dcc4" stroke={ENCRE} strokeWidth=".7" />
      <path d={`M${n1(w * 0.42)} ${n1(y + 2.6)}q1.500 2.200 0 4.400M${n1(w * 0.42 + 2.4)} ${n1(y + 3.2)}q1 1.600 0 3.200`} fill="none" stroke="#a5744e" strokeWidth=".8" />
    </g>; })}
  </g>
);
