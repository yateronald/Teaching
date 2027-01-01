// Chapter 12: a morning, a room, a loudspeaker. Everybody is waiting for the same voice.
import { limb, n1, waver } from '../engrave';
import { AZUR, BRUME, GREGE, Ln, LUEUR, NUIT, OR, own, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Drawing, type Tone } from '../kit';
import { Behind, type Nape } from '../back';
import { Head } from '../people';

const K = NUIT;
type Who = [x: number, y: number, s: number, hair: Nape, dye: string, skin: string, cloth: string, phones?: string, write?: 1];
const FAR: Who[] = [[150, 250, 0.27, 'short', '#2a1d1a', PEAU[1], '#7c5f8a'], [190, 252, 0.27, 'bob', '#8a4a26', PEAU[0], '#2f7a63'], [232, 250, 0.27, 'bald', '#5b3a22', PEAU[2], GREGE], [274, 252, 0.27, 'bun', '#1b1418', PEAU[0], ROUGE], [318, 250, 0.27, 'curls', '#3a241c', PEAU[1], SAPHIR], [362, 252, 0.27, 'short', '#a8722c', PEAU[0], '#8a5a2e'], [406, 250, 0.27, 'long', '#1b1418', PEAU[2], BRUME], [450, 252, 0.27, 'scarf', '#b8506a', PEAU[1], '#40506e'], [494, 250, 0.27, 'short', '#8d9096', PEAU[0], '#2f5f50'], [540, 252, 0.27, 'plait', '#5b2f1c', PEAU[1], OR], [584, 250, 0.27, 'bald', '#1b1418', PEAU[2], SAPHIR]];
const MID: Who[] = [[118, 292, 0.46, 'curls', '#1b1418', PEAU[2], OR], [196, 295, 0.46, 'tail', '#a8722c', PEAU[0], SAPHIR], [272, 292, 0.46, 'short', '#1b1418', PEAU[1], ROUGE], [352, 300, 0.46, 'bob', '#2a1d1a', PEAU[0], '#2f7a63'], [430, 298, 0.46, 'short', '#5b3a22', PEAU[0], GREGE], [508, 301, 0.46, 'bun', '#8d9096', PEAU[1], '#7c5f8a'], [582, 298, 0.46, 'short', '#1b1418', PEAU[2], '#a7683f']];
const NEAR: Who[] = [[46, 372, 0.82, 'bob', '#5b2f1c', PEAU[0], '#40506e'], [196, 376, 0.82, 'short', '#1b1418', PEAU[2], '#2f5f50'], [372, 374, 0.82, 'scarf', '#2a6a86', PEAU[1], '#23456e', '#e8dfc8'], [532, 376, 0.82, 'curls', '#3a241c', PEAU[1], '#8c2f24', '#e8dfc8']];
const Row = ({ t, list, desk, h }: { t: Tone; list: Who[]; desk: number; h: number }) => (
  <g>
    {list.map(([x, y, s, hair, dye, skin, cloth, phones, write]) => <g key={x}><Sh d={`M${n1(x - 104 * s)} ${desk}H${n1(x + 104 * s)}L${n1(x + 112 * s)} ${desk + h}H${n1(x - 112 * s)}Z`} f="#b98a52" h={t('k1')} k={K} w={1.100} />{Behind({ t, x, y, s, hair, dye, skin, cloth, phones, write: !!write, tone: 'n2', tilt: (x % 5) - 2 })}</g>)}
  </g>
);
/** The coats: where, which cloth, how long. */
const COATS: [number, string, number][] = [[14, '#40506e', 62], [42, '#7c2f2a', 52], [69, '#2f5f50', 64], [95, '#1c2c48', 56]];
/** One tall window, and the morning behind it. */
const Window = ({ t, x }: { t: Tone; x: number }) => (
  <g transform={`translate(${x} 0)`}>
    <path d="M0 -6H62V186H0Z" fill="#f6e3ae" /><path d="M0 84H62V186H0Z" fill="#f9eecb" />
    <path d="M0 150Q14 132 30 142T62 130V186H0Z" fill="#b9c9d6" /><path d="M0 166Q20 156 36 162T62 156V186H0Z" fill={PAPIER} />
    {x < 60 && <><path d="M46 186V60M46 104L24 72M46 92L60 66M46 120L30 104M34 86L34 66M46 76L40 44" stroke={K} strokeWidth="2.400" fill="none" strokeLinecap="round" /><path d="M45 103L24 71M47 91L60 65M45 119L30 103" stroke={PAPIER} strokeWidth="1.400" transform="translate(-.6 -1.600)" fill="none" /><g transform="translate(25 68)"><path d="M-6 1C-6 -5 2 -7 5 -4L9 -4L5 -1C5 4 -2 6 -6 1ZM-5 1L-12 5" fill={ROUGE} stroke={K} strokeWidth="1" /></g></>}
    {x > 60 && <circle cx="46" cy="36" r="11" fill="#fffdf0" stroke={OR} strokeWidth="1.200" />}
    <path d="M-5 -6V190H67V-6M31 -6V186M0 52H62M0 118H62" fill="none" stroke={K} strokeWidth="6" /><path d="M-5 -6V190H67V-6M31 -6V186M0 52H62M0 118H62" fill="none" stroke="#e9e0cc" strokeWidth="3.600" />
    <Sh d="M-11 186H73V194H-11Z" f="#e9e0cc" h={t('k1')} k={K} w={1.400} />
  </g>
);
/** What the loudspeaker sends into the room. */
const VOICE = Array.from({ length: 7 }, (_, i) => waver(i < 3 || i > 3 ? 246 + Math.abs(i - 3) * 2 : 244, 606, 92 + (i - 3) * 4.2, 9, x => (3.2 - Math.abs(i - 3) * 0.75) * Math.max(0.12, 1 - Math.abs(x - 300) / 330)));
/** The same voice, drawn with chalk. */
const CHALK = [-4, 0, 4].map(k => waver(336, 570, 255 + k, 9, x => (k ? 2.2 : 3.4) * (0.25 + Math.abs(Math.sin(x / 31)))));
export const Examen = (side: 0 | 1 | 2): Drawing => t => {
  const ray = own(t, 'l2') + 'r';
  return (
    <g>
      <path d="M-4 -4H604V424H-4Z" fill="#274a78" /><path d="M-4 -4H604V244H-4Z" fill={t('n2')} />
      <path d="M-4 206H604V240H-4Z" fill="#8a5a2e" /><path d="M-4 206H604V240H-4Z" fill={t('n2v')} /><path d="M-4 204H604M-4 210H604" stroke={K} strokeWidth="1.600" />
      <Window t={t} x={14} /><Window t={t} x={92} />
      {/* the light comes in */}
      <clipPath id={ray}><path d="M20 190L150 -6H-10V190ZM92 -6H154L420 424H280ZM14 -6H76L300 424H150Z" /></clipPath>
      <path d="M92 8H154L470 424H330ZM14 8H76L330 424H190Z" fill={LUEUR} opacity=".17" />
      {/* the loudspeaker, high on the wall */}
      <g transform="translate(206 92)">
        <path d="M-2 -34V-50H4V-34" fill={K} /><Sh d="M-26 -34H28V36H-26Z" f="#6b4a2a" h={t('n2v')} k={K} w={1.800} /><Sh d="M28 -34L36 -28V30L28 36Z" f="#3a2617" k={K} w={1.500} />
        <circle cx="1" cy="10" r="20" fill="#14294c" stroke={K} strokeWidth="1.800" /><circle cx="1" cy="10" r="20" fill={t('a1')} /><circle cx="1" cy="10" r="14" fill="none" stroke={AZUR} strokeWidth="1.100" /><g className="eq-throb"><circle cx="1" cy="10" r="8" fill={OR} stroke={K} strokeWidth="1.500" /><circle cx="-1" cy="8" r="2.400" fill={LUEUR} /></g><circle cx="1" cy="-22" r="7" fill="#14294c" stroke={K} strokeWidth="1.500" /><circle cx="1" cy="-22" r="2.800" fill={AZUR} />
      </g>
      <g fill="none" strokeLinecap="round">{VOICE.map((d, i) => <path key={i} d={d} stroke={K} strokeWidth="4.200" />)}{VOICE.map((d, i) => <path key={i} d={d} stroke={i === 3 ? LUEUR : i % 2 ? OR : AZUR} strokeWidth={i === 3 ? 2.400 : 1.500} />)}</g>
      {/* the clock */}
      <g transform="translate(266 32)"><circle r="20" fill={K} /><circle r="17" fill={PAPIER} stroke={OR} strokeWidth="1.600" /><path d="M0 -14.500V-11.500M0 14.500V11.500M14.500 0H11.500M-14.500 0H-11.500M7.200 -12.500L5.900 -10.300M12.500 -7.200L10.300 -5.900M7.200 12.500L5.900 10.300M12.500 7.200L10.300 5.900M-7.200 12.500L-5.900 10.300M-12.500 7.200L-10.300 5.900M-7.200 -12.500L-5.900 -10.300M-12.500 -7.200L-10.300 -5.900" stroke={K} strokeWidth="1.300" /><path d="M0 0V-11M0 0L-6.800 4" stroke={K} strokeWidth="2.200" strokeLinecap="round" /><path className="eq-second" d="M0 3V-13" stroke={ROUGE} strokeWidth="1" /><circle r="1.700" fill={ROUGE} /></g>
      {/* the coats, and one that is not a coat */}
      <g transform="translate(168 146)">
        <Sh d="M-6 -4H138V4H-6Z" f="#8a5a2e" h={t('k1')} k={K} w={1.400} />
        {COATS.map(([x, c, long], i) => <g key={x} transform={`translate(${x} 0)`}><path d="M0 0V7Q0 10 3 9" stroke={GREGE} strokeWidth="2" fill="none" /><Sh d={`M-3 7Q0 4 3 7L13 13C15 24 15 ${long - 16} 17 ${long}Q0 ${long + 4} -17 ${long}C-15 ${long - 16} -15 24 -13 13Z`} f={c} h={t(i % 2 ? 'n2' : 'n3')} k={K} w={1.400} /><Ln d={`M0 9V${long + 1}M-8 15Q-11 34 -10 ${long - 2}M8 15Q11 34 10 ${long - 2}M-3 7L-6 14L0 20L6 14L3 7`} k={K} w={1} /></g>)}
        <g className="eq-hang"><path d="M120 0V6" stroke={GREGE} strokeWidth="2" /><Sh d="M112 5Q120 0 128 5L131 40L125 62L115 60L117 30L108 52L100 48Z" f={OR} h={t('k1')} k={K} w={1.500} /><path d="M115 60l-1 8M118.500 61l-.5 8M122 61.500v8M125 62l1 7.500M100 48l-4 7M103 49.500l-3 7M106 51l-2.500 7M117 30L119 8M110 20l16 3M114 44l14 -2" stroke="#8a5a1c" strokeWidth="1.500" strokeLinecap="round" fill="none" /></g>
      </g>
      <path d="M-4 240H604V424H-4Z" fill="#1b3a63" /><path d="M-4 240H604V424H-4Z" fill={t('n3')} />
      {/* the invigilator asks for silence */}
      <g transform="translate(64 0)">
        <Sh d="M-26 196C-28 178 -14 170 0 170C14 170 28 178 27 196L32 300H-32Z" f="#23456e" h={t('n3')} k={K} w={1.600} /><path d="M-9 170L0 192L9 170" fill={PAPIER} stroke={K} strokeWidth="1.200" /><path d="M-3 178H3L4.500 204L0 210L-4.500 204Z" fill={ROUGE} stroke={K} strokeWidth="1" /><Ln d="M0 210V300M-10 176L-6 214L0 224M10 176L6 214L0 224" k={K} w={1.100} />
        <Sh d={limb([[-22, 190, 8], [-35, 222, 7], [-22, 252, 6]]) + 'Z'} f="#23456e" h={t('n3')} k={K} w={1.500} />
        <Sh d="M-30 244L10 238L14 266L-26 272Z" f={PAPIER} h={t('k1')} k={K} w={1.300} /><path d="M-24 251L4 247M-23 256L5 252M-22 261L2 258" stroke={SAPHIR} strokeWidth="1.300" /><circle cx="-23" cy="254" r="4.600" fill={PEAU[0]} stroke={K} strokeWidth="1.100" />
        {Head({ t, x: 2, y: 140, s: 0.62, skin: PEAU[0], ink: K, hair: 'bald', dye: '#b9b4a8', turn: 0.35, mouth: 'flat', glasses: true, beard: 'moustache', eyes: 'open' })}
        <Sh d={limb([[22, 190, 8.500], [38, 214, 7.500], [26, 190, 6], [16, 178, 5]]) + 'Z'} f="#23456e" h={t('n3')} k={K} w={1.500} /><Sh d="M10 180C6 176 6 170 10 168L20 170C23 174 22 181 18 183Z" f={PEAU[0]} k={K} w={1.200} /><Sh d="M8 170L6 152C6 149 10 149 10.500 152L13 169Z" f={PEAU[0]} k={K} w={1.100} /><path d="M12 172h7M12 176h7" stroke={K} strokeWidth=".8" />
      </g>
      <Row t={t} list={FAR} desk={263} h={8} /><Row t={t} list={MID} desk={314} h={12} />
      {side === 1 && <>
        {/* the blackboard, over its chalk tray */}
        <path d="M322 26H596V286H322Z" fill={K} opacity=".4" transform="translate(5 7)" /><Sh d="M314 16H590V278H314Z" f="#8a5a2e" h={t('k2')} k={K} w={1.800} /><path d="M324 26H580V268H324Z" fill="#1f4a44" stroke={K} strokeWidth="1.500" /><path d="M324 26H580V268H324Z" fill={t('e1z')} opacity=".4" /><path d="M330 236Q400 214 470 232T576 224V262H330Z" fill="#fff" opacity=".05" />{CHALK.map((d, i) => <path key={i} d={d} fill="none" stroke={i === 1 ? LUEUR : '#fff'} strokeWidth={i === 1 ? 2.200 : 1.200} strokeDasharray="5 .8 9 .6" opacity={i === 1 ? 0.95 : 0.5} strokeLinecap="round" />)}
        <Sh d="M308 278H596V287H308Z" f="#a87038" h={t('k1')} k={K} w={1.500} /><path d="M336 275h16M360 276h9" stroke="#fff" strokeWidth="4" strokeLinecap="round" /><path d="M378 276h12" stroke={LUEUR} strokeWidth="4" strokeLinecap="round" /><Sh d="M536 268H566V278H536Z" f={GREGE} h={t('k2')} k={K} w={1.200} />
      </>}
      <Row t={t} list={NEAR} desk={424} h={20} />
      {side === 0 && <path d="M-10 344H302V430H-10Z" fill={K} />}
    </g>
  );
};
