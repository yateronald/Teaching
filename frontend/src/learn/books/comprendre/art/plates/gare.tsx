// Chapter 3: a great railway station, early in the morning. The voice comes out of the horns,
// goes across the hall, and ends on the departure board.
import { n1, waver } from '../engrave';
import { BRUME, GREGE, Ln, LUEUR, NUIT, OR, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Drawing, type Tone } from '../kit';
import { Walker } from '../walkers';
import { Dog } from './facade';

const K = NUIT, CX = 300, CY = 236, VERT = '#2f7a63';
/** A place of the hall: `s` is 1 at the front, smaller and smaller towards the end. */
const X = (x: number, s: number) => n1(CX + x * s), Y = (y: number, s: number) => n1(CY + y * s);
const FLOOR = 100, SPRING = -120, HALF = 372, END = 0.4;
const DEEP = [1.02, 0.79, 0.64, 0.535, 0.46, 0.4];
/** The vault, at the depth `s`. */
const rib = (s: number) => `M${X(-HALF, s)} ${Y(SPRING, s)}A${n1(HALF * s)} ${n1(205 * s)} 0 0 1 ${X(HALF, s)} ${Y(SPRING, s)}`;
const Wall = ({ t, side }: { t: Tone; side: 1 | -1 }) => (
  <g>
    <Sh d={`M${X(side * HALF, 1.4)} ${Y(SPRING, 1.4)}L${X(side * HALF, END)} ${Y(SPRING, END)}V${Y(FLOOR, END)}L${X(side * HALF, 1.4)} ${Y(FLOOR, 1.4)}Z`} f="#5c86a8" h={t('n2v')} k={K} w={1} />
    {DEEP.slice(0, -1).map((a, i) => {
      const b = DEEP[i + 1], u = a - (a - b) * 0.16, v = b + (a - b) * 0.2, m = (u + v) / 2, x = side * HALF, top = -62;
      const arch = `M${X(x, u)} ${Y(FLOOR, u)}V${Y(top, u)}Q${X(x, u - (u - v) * 0.12)} ${Y(top - 40, u)} ${X(x, m)} ${Y(top - 38, m)}Q${X(x, v + (u - v) * 0.12)} ${Y(top - 38, v)} ${X(x, v)} ${Y(top, v)}V${Y(FLOOR, v)}Z`;
      return <g key={i}><Sh d={arch} f={i % 2 ? '#274e7c' : '#1f4270'} h={t('n3')} k={K} w={1.200} /><Ln d={`M${X(x, u)} ${Y(-20, u)}L${X(x, v)} ${Y(-20, v)}M${X(x, m)} ${Y(-20, m)}V${Y(FLOOR, m)}`} k={K} w={0.8} /><Sh d={`M${X(x, u - (u - v) * 0.12)} ${Y(-14, u)}L${X(x, v + (u - v) * 0.12)} ${Y(-14, v)}V${Y(40, v)}L${X(x, u - (u - v) * 0.12)} ${Y(40, u)}Z`} f={LUEUR} o={0.85} /><path d={`M${X(x, a)} ${Y(SPRING, a)}L${X(x, a)} ${Y(FLOOR, a)}`} stroke={BRUME} strokeWidth={n1(9 * a * a)} /><path d={`M${X(x, a)} ${Y(SPRING, a)}L${X(x, a)} ${Y(FLOOR, a)}`} stroke={t('n1')} strokeWidth={n1(9 * a * a)} /></g>;
    })}
    <Ln d={`M${X(side * HALF, 1.4)} ${Y(SPRING + 9, 1.4)}L${X(side * HALF, END)} ${Y(SPRING + 9, END)}M${X(side * HALF, 1.4)} ${Y(SPRING, 1.4)}L${X(side * HALF, END)} ${Y(SPRING, END)}`} k={K} w={1.300} />
  </g>
);
const VAULT = `M${X(-HALF, 1.5)} ${Y(SPRING, 1.5)}L${X(-HALF, END)} ${Y(SPRING, END)}A${n1(HALF * END)} ${n1(205 * END)} 0 0 1 ${X(HALF, END)} ${Y(SPRING, END)}L${X(HALF, 1.5)} ${Y(SPRING, 1.5)}V-60H${X(-HALF, 1.5)}Z`;
/** The coffers between two ribs. */
const COFFERS = [-66, -44, -22, 0, 22, 44, 66].map(d => { const a = ((d - 90) * Math.PI) / 180, p = (s: number) => `${X(HALF * Math.cos(a), s)} ${Y(SPRING + 205 * Math.sin(a), s)}`; return `M${p(1.5)}L${p(END)}`; }).join('');
const EX = HALF * END, EY = CY + SPRING * END, EF = CY + FLOOR * END;
const Window = ({ t }: { t: Tone }) => {
  const r = EX - 16, ry = 205 * END - 12;
  return (
    <g>
      <Sh d={`M${CX - EX} ${EF}V${EY}A${EX} ${205 * END} 0 0 1 ${CX + EX} ${EY}V${EF}Z`} f={BRUME} h={t('n1')} k={K} w={1.400} />
      <path d={`M${CX - r} ${EY + 46}V${EY}A${r} ${ry} 0 0 1 ${CX + r} ${EY}V${EY + 46}Z`} fill={LUEUR} />
      <circle cx={CX - 44} cy={EY + 12} r="24" fill="#fdf3d0" /><circle cx={CX - 44} cy={EY + 12} r="14" fill={PAPIER} />
      <Ln d={Array.from({ length: 9 }, (_, i) => { const w = r * Math.sqrt(Math.max(0.05, 1 - ((8 - i) * 8 / ry) ** 2)); return waver(CX - w, CX + w, EY - (8 - i) * 8, 9, x => 1.4 * Math.min(1, Math.abs(x - (CX - 44)) / 60)); }).join('')} k={OR} w={0.6} />
      <path d={`M${CX - r} ${EY + 46}V${EY + 30}h16v-12h12v8h18v-22h7v-9h5v9h8v24h22v-10h14v14h20v-30l10 -8l10 8v34h16v-18h22v14h14v-20h15v28h20v-10H${CX + r}V${EY + 46}Z`} fill="#c9a052" /><path d={`M${CX - r} ${EY + 46}V${EY + 38}h40v-9h16v12h50v-14h14v10h46v-8h20v12h42v-10H${CX + r}V${EY + 46}Z`} fill="#8d7440" />
      <Ln d={`M${[-0.72, -0.4, 0.4, 0.72].map(u => `${n1(CX + r * u)} ${EY + 46}V${n1(EY - ry * Math.sqrt(1 - u * u))}`).join('M')}M${CX} ${EY + 46}V${n1(EY - ry)}M${CX - r} ${EY}H${CX + r}M${n1(CX - r * 0.84)} ${n1(EY - ry * 0.5)}H${n1(CX + r * 0.84)}`} k={K} w={1.700} />
      <Ln d={`M${CX - r} ${EY + 46}V${EY}A${r} ${ry} 0 0 1 ${CX + r} ${EY}V${EY + 46}Z`} k={K} w={2} />
      {/* the doors to the platforms */}
      {[-118, -72, -26, 20, 66].map(x => <g key={x}><Sh d={`M${CX + x + 3} ${EF}V${EY + 62}Q${CX + x + 26} ${EY + 50} ${CX + x + 49} ${EY + 62}V${EF}Z`} f="#33557b" h={t('n2')} k={K} w={0.8} /><path d={`M${CX + x + 26} ${EY + 57}V${EF}`} stroke={K} strokeWidth=".7" /></g>)}
    </g>
  );
};
const Horn = ({ t, x, y, s, a }: { t: Tone; x: number; y: number; s: number; a: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <Sh d="M-34 -9H-10V9H-34Z" f={BRUME} h={t('n2')} k={K} w={1.200} /><Sh d="M-12 -15H4V15H-12Z" f={GREGE} h={t('n3')} k={K} w={1.200} />
    <Sh d="M4 -9C20 -11 36 -20 52 -36V36C36 20 20 11 4 9Z" f={OR} h={t('n2u')} k={K} w={1.300} /><path d="M8 -6C24 -8 38 -16 48 -26" fill="none" stroke={LUEUR} strokeWidth="2.400" />
    <ellipse cx="52" cy="0" rx="10" ry="36.500" fill={LUEUR} stroke={K} strokeWidth="1.600" /><ellipse cx="53.500" cy="0" rx="6.800" ry="29.500" fill={K} /><ellipse cx="48" cy="0" rx="3" ry="7" fill={OR} />
  </g>
);
/** The announcement: from the horn to the board, lower and lower. */
const VOICE = Array.from({ length: 9 }, (_, i) => waver(96, 610, 92 + (i - 4) * 8.500, 13, x => Math.max(0.2, 1 - (x - 96) / 420) * (15 - Math.abs(i - 4) * 1.900)));

const Clock = ({ t }: { t: Tone }) => (
  <g transform="translate(214 122)">
    <path d="M0 -96V-24M-14 -30H14" stroke={K} strokeWidth="2.600" />
    <ellipse cx="4" cy="2" rx="24" ry="25" fill={K} /><circle r="24" fill={OR} stroke={K} strokeWidth="1.400" /><circle r="19.500" fill={PAPIER} stroke={K} strokeWidth="1.200" /><path d="M0 0m-19.500 0a19.500 19.500 0 0 0 39 0" fill={t('n1')} />
    <path d={Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6, r = i % 3 ? 15.500 : 13; return `M${n1(r * Math.sin(a))} ${n1(-r * Math.cos(a))}L${n1(17.500 * Math.sin(a))} ${n1(-17.500 * Math.cos(a))}`; }).join('')} stroke={K} strokeWidth="1.500" />
    <path d="M0 0L-7 6.500M0 0L2 -14" stroke={K} strokeWidth="2.600" strokeLinecap="round" /><circle r="2" fill={ROUGE} />
  </g>
);

/** They are always the first to know which platform. */
const Pigeon = ({ t, x, to }: { t: Tone; x: number; to: 1 | -1 }) => (
  <g transform={`translate(${x} 176) scale(${to} 1)`}><Ln d="M-1 -3V0M2 -3V0" k={ROUGE} w={1.100} /><Sh d="M-14 -4C-10 -8 -6 -12 0 -13C2 -18 8 -18 9 -14L12 -12.500L9 -11.500C9 -6 5 -3 0 -3C-4 -3 -9 -4 -14 -4Z" f="#8fa3b5" h={t('n2')} k={K} w={0.9} /><circle cx="6.500" cy="-14.500" r=".8" fill={K} /><Ln d="M-10 -5C-6 -6 -2 -8 1 -7" w={0.8} /></g>
);

export const Gare = (side: 0 | 1): Drawing => t => (
  <g>
    <Sh d={VAULT} f="#7fa5c4" h={t('n1')} /><Ln d={COFFERS} k={K} w={0.8} />
    {DEEP.map((s, i) => <g key={s}><path d={rib(s)} fill="none" stroke={K} strokeWidth={n1(13 * s)} /><path d={rib(s)} fill="none" stroke={i % 2 ? BRUME : '#b9cfdd'} strokeWidth={n1(10 * s)} /></g>)}
    {[1.13, 0.71, 0.585].map(s => <Ln key={s} d={rib(s)} k={K} w={0.7} />)}
    <Window t={t} />
    {!side && <Wall t={t} side={-1} />}{!!side && <Wall t={t} side={1} />}
    {/* the floor, and the sun on it */}
    <path d={`M${X(-HALF, END)} ${EF}H${X(HALF, END)}L${X(HALF, 1.900)} ${Y(FLOOR, 1.900)}H${X(-HALF, 1.900)}Z`} fill="#a9c3d3" /><path d={`M${X(-HALF, END)} ${EF}H${X(HALF, END)}L${X(HALF, 1.900)} ${Y(FLOOR, 1.900)}H${X(-HALF, 1.900)}Z`} fill={t('n1')} />
    <Ln d={`${[-300, -225, -150, -75, 0, 75, 150, 225, 300].map(x => `M${X(x, END)} ${EF}L${X(x, 1.9)} ${Y(FLOOR, 1.9)}`).join('')}${[0.46, 0.55, 0.68, 0.86, 1.12].map(s => `M${X(-HALF, s)} ${Y(FLOOR, s)}H${X(HALF, s)}`).join('')}`} k={K} w={0.5} o={0.55} />
    {[[-110, -72], [-50, -8], [14, 56], [78, 116]].map(([a, b]) => <path key={a} d={`M${CX + a} ${EF}H${CX + b}L${CX + b * 2.700 + 74} 421H${CX + a * 2.700 + 74}Z`} fill={LUEUR} opacity=".62" />)}
    <Ln d={`M${X(-HALF, END)} ${EF}H${X(HALF, END)}`} k={K} w={1.200} />
    {/* the voice */}
    <g fill="none" strokeLinecap="round">{VOICE.map((d, i) => <path key={i} d={d} stroke={K} strokeWidth={i === 4 ? 5.400 : 3.400} />)}{VOICE.map((d, i) => <path key={i} d={d} stroke={i === 4 ? OR : PAPIER} strokeWidth={i === 4 ? 3 : 1.500} />)}</g>
    <Clock t={t} />
    <Horn t={t} x={26} y={156} s={0.72} a={14} /><Horn t={t} x={40} y={92} s={1.250} a={0} /><path d="M-2 40H12V190H-2Z" fill={K} />
    {/* those who hurry, those who wait */}
    <Walker t={t} x={206} y={284} s={0.4} coat={SAPHIR} hair="hat" hat="#23304a" /><Walker t={t} x={236} y={282} s={0.38} coat={ROUGE} hair="long" to={-1} dye="#6b3d1f" /><Walker t={t} x={262} y={280} s={0.36} coat="#4a5560" hair="bald" dye="#8d8d92" with="case" /><Walker t={t} x={340} y={281} s={0.37} coat={OR} hair="beanie" hat={VERT} to={-1} with="pack" load={ROUGE} /><Walker t={t} x={384} y={284} s={0.4} coat="#33557b" hair="bun" with="bag" load={OR} />
    <Walker t={t} x={60} y={334} s={0.86} coat={ROUGE} hair="bun" dye="#3a2320" with="case" load={OR} skin={PEAU[1]} />
    <Walker t={t} x={118} y={322} s={0.76} coat="#e7dfcd" hair="hat" hat="#6b4a2c" legs="#4a5560" to={0} cut="coat" />
    <Walker t={t} x={146} y={322} s={0.72} coat={VERT} hair="long" dye="#b9862f" to={0} up />
    <Walker t={t} x={168} y={323} s={0.42} coat={OR} hair="beanie" hat={ROUGE} to={0} with="pack" load={SAPHIR} cut="jacket" />
    <g transform="translate(222 327) scale(.9)">{Dog(t)}</g>
    {side ? <>
      {/* the board, on its two posts */}
      <Sh d="M340 392H352V421H340ZM548 392H560V421H548Z" f="#4a5560" k={K} w={1.200} /><Sh d="M314 190H586V400H314Z" f="#16233d" k={K} w={1.600} /><Sh d="M314 176H586V192H314Z" f={GREGE} h={t('n2')} k={K} w={1.300} /><path d="M322 198H578V393H322Z" fill="none" stroke="#4a6a94" strokeWidth="1.200" /><circle cx="322" cy="184" r="1.800" fill={K} /><circle cx="578" cy="184" r="1.800" fill={K} />
      <Pigeon t={t} x={352} to={1} /><Pigeon t={t} x={376} to={-1} />
      <path d="M298 339C312 341 306 408 330 421H298Z" fill={K} />
    </> : <><path d="M-2 339Q150 331 302 339V421H-2Z" fill={K} /></>}
  </g>
);
