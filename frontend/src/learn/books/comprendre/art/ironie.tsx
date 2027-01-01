// Chapter 6: what is said, and what one sees. Four small scenes, 150 × 84.
import { n1 } from './engrave';
import { BRUME, GREGE, Ln, LUEUR, NUIT, OR, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Drawing } from './kit';
import { Arm, Bust, Head } from './people';
import { Walker } from './walkers';

const K = NUIT, VERT = '#2f7a63';
/** The picnic, in the rain. */
const pluie: Drawing = t => (
  <g>
    <path d="M0 0H150V84H0Z" fill="#8fa9bb" /><path d="M0 0H150V84H0Z" fill={t('s2')} /><path d="M0 56Q40 48 80 54T152 50V84H0Z" fill="#5f8f7c" stroke={K} strokeWidth="1" /><path d="M0 56Q40 48 80 54T152 50V84H0Z" fill={t('n2')} />
    <Sh d="M-4 14C-6 4 8 -2 16 4C22 -6 42 -6 46 4C58 0 66 10 60 18C40 22 10 22 -4 14ZM84 12C84 2 98 0 104 4C112 -6 132 -4 134 6C146 4 154 12 148 18C128 22 100 22 84 12Z" f="#3a5674" h={t('n2')} k={K} w={1} />
    <Sh d="M18 66L70 62L82 76L24 80Z" f={PAPIER} k={K} w={1} /><path d="M31 65L38 79M44 64L52 78M57 63L67 77M20 71L75 67M22 76L79 72" stroke={ROUGE} strokeWidth="2" /><Sh d="M30 58H48L46 70H32Z" f="#a87038" h={t('k2')} k={K} w={1} /><path d="M32 58Q39 46 46 58" fill="none" stroke={K} strokeWidth="1.600" /><ellipse cx="60" cy="70" rx="7" ry="2.800" fill={BRUME} stroke={K} strokeWidth=".9" /><path d="M56 69q4 -4 8 0z" fill={OR} stroke={K} strokeWidth=".8" />
    <Walker t={t} x={104} y={80} s={0.56} coat={OR} to={-1} hair="short" with="umbrella" load={ROUGE} /><Walker t={t} x={128} y={79} s={0.54} coat={SAPHIR} skin={PEAU[1]} dye="#1b1418" hair="long" to={-1} />
    <Ln d={Array.from({ length: 34 }, (_, i) => { const x = (i * 43) % 150, y = 22 + ((i * 29) % 54); return `M${x} ${y}l-3 8`; }).join('')} k={PAPIER} w={1.100} />
  </g>
);
/** The cake that has seen the fire. */
const gateau: Drawing = t => (
  <g>
    <path d="M0 0H150V84H0Z" fill="#e6dcc0" /><path d="M0 0H150V84H0Z" fill={t('o1')} /><Ln d="M0 20H150M0 40H150M25 0V20M75 0V20M125 0V20M50 20V40M100 20V40" k="#b8a77c" w={0.8} />
    {Bust({ t, x: 44, y: 53, w: 27, h: 40, cloth: PAPIER, ink: K, skin: PEAU[1], tone: 'a1', neck: 7 })}{Head({ t, x: 45, y: 31, s: 0.52, skin: PEAU[1], ink: K, hair: 'short', dye: '#2a1d1a', beard: 'moustache', turn: 0.6, mouth: 'smile' })}
    <Arm t={t} pts={[[24, 62, 6], [30, 78, 6], [62, 74, 4.500]]} cloth={PAPIER} ink={K} skin={PEAU[1]} h="a1" fist={4.500} />
    <path d="M0 78H150V84H0Z" fill="#8a5a2e" stroke={K} strokeWidth="1" /><Sh d="M66 76H132L126 80H72Z" f={BRUME} k={K} w={1.100} /><Sh d="M74 58C74 52 124 52 124 58V75H74Z" f="#2b2422" h={t('n3')} k={K} w={1.200} /><path d="M76 58l6 6l7 -5l8 7l9 -8l7 6l9 -5" fill="none" stroke={ROUGE} strokeWidth="1.300" /><path d="M99 53V42" stroke={ROUGE} strokeWidth="2.600" />
    <g fill="none" stroke="#6b6157" strokeWidth="1.800" strokeLinecap="round">{[84, 99, 114].map((x, i) => <path key={x} d={`M${x} ${i === 1 ? 40 : 50}q-7 -7 0 -14t0 -14t2 -12`} />)}</g>
  </g>
);
/** A room for two hundred people. */
const salle: Drawing = t => (
  <g>
    <path d="M0 0H150V84H0Z" fill="#16294a" /><path d="M0 0H150V84H0Z" fill={t('n4')} /><path d="M75 -6L30 46H120Z" fill={LUEUR} opacity=".85" /><Sh d="M18 44H132V52H18Z" f="#8a5a2e" h={t('n2')} k={K} w={1} />
    <Walker t={t} x={75} y={45} s={0.36} coat={ROUGE} hair="bun" to={1} up /><Sh d="M64 30H69V45H64Z" f="#a87038" k={K} w={0.8} />
    {[0, 1, 2].map(r => Array.from({ length: 9 - r }, (_, i) => { const w = 14 + r * 3, x = 75 + (i - (8 - r) / 2) * (w + 1.500), y = 55 + r * 10; return <g key={`${r}${i}`}>{r === 1 && i === 2 && <path d={`M${n1(x - 4)} ${y}C${n1(x - 6)} ${y - 10} ${n1(x + 6)} ${y - 10} ${n1(x + 4)} ${y}Z`} fill="#c68d62" stroke={K} strokeWidth=".9" />}<Sh d={`M${n1(x - w / 2)} ${y + 11}V${y + 3}Q${n1(x - w / 2)} ${y - 1} ${n1(x)} ${y - 1}T${n1(x + w / 2)} ${y + 3}V${y + 11}Z`} f="#8c2f24" h={t('n2')} k={K} w={0.9} /></g>; }))}
  </g>
);
/** Somebody who travels light. */
const valises: Drawing = t => (
  <g>
    <path d="M0 0H150V84H0Z" fill="#cfdde5" /><path d="M0 0H150V84H0Z" fill={t('a1')} /><Sh d="M96 6H140V74H96Z" f={VERT} h={t('n2')} k={K} w={1.200} /><circle cx="103" cy="42" r="2" fill={LUEUR} stroke={K} strokeWidth=".7" /><path d="M0 74H150V84H0Z" fill={GREGE} stroke={K} strokeWidth="1" />
    <Walker t={t} x={74} y={77} s={0.6} coat={ROUGE} hair="beanie" hat={SAPHIR} to={1} with="case" load="#8a5a2e" />
    {[[14, 58, 34, 18, SAPHIR], [18, 42, 28, 16, OR], [21, 29, 21, 13, ROUGE], [24, 19, 14, 10, VERT]].map(([x, y, w, h, c]) => <g key={y as number}><path d={`M${(x as number) + (w as number) / 2 - 4} ${y}q4 -5 8 0`} fill="none" stroke={K} strokeWidth="1.500" /><Sh d={`M${x} ${y}h${w}v${h}h${-(w as number)}z`} f={c as string} h={t('n1')} k={K} w={1.100} /><path d={`M${(x as number) + 5} ${y}v${h}M${(x as number) + (w as number) - 5} ${y}v${h}`} stroke={K} strokeWidth="1" /></g>)}
    <path d="M108 73q-9 0 -7 -9" stroke={K} strokeWidth="3.400" fill="none" strokeLinecap="round" /><Sh d="M106 74C103 62 108 53 117 53C126 53 129 63 127 74Z" f={PAPIER} h={t('a1')} k={K} w={1} /><Sh d="M109 40L113 44Q117 42.500 121 44L125 40L126 50Q123 57 117 57T108 50Z" f={PAPIER} k={K} w={1} /><path d="M114 49h.1M120 49h.1" stroke={K} strokeWidth="1.900" strokeLinecap="round" /><path d="M117 74V66M114 74V68" stroke={K} strokeWidth=".9" />
  </g>
);
export const PANELS: Record<string, Drawing> = { pluie, gateau, salle, valises };
