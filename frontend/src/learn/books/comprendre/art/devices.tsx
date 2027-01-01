// The things one turns, pushes or weighs in the games: what they show follows the answer. 300 × 110.
import { n1 } from './engrave';
import { BRUME, ENCRE, GREGE, Ln, LUEUR, NUIT, OR, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Tone } from './kit';
import type { ReactElement } from 'react';
import { Head } from './people';

const K = NUIT;
/** `at`: the drawer that was chosen, -1 for none; `n`: how many there are; `ok`: the right one, once the answer is given. */
export type Device = (p: { t: Tone; at: number; n: number; ok: number }) => ReactElement;
/** Chapter 4: the programme of the washing machine. */
const bouton: Device = ({ t, at, n, ok }) => {
  const turn = at < 0 ? 0 : (at - (n - 1) / 2) * 52, spot = (i: number, r: number): [number, number] => { const a = ((i - (n - 1) / 2) * 52 * Math.PI) / 180; return [150 + r * Math.sin(a), 70 - r * Math.cos(a)]; };
  return (
    <g>
      <path d="M0 0H300V110H0Z" fill={BRUME} /><path d="M0 0H300V110H0Z" fill={t('n1')} /><path d="M0 104H300" stroke={K} strokeWidth="1.400" />
      <Sh d="M14 18H74V52H14Z" f="#f7f4ec" h={t('a1')} k={K} w={1.200} /><path d="M20 26H68M20 34H68M20 42H50" stroke={K} strokeWidth="1.200" /><Sh d="M14 64H40V78H14ZM48 64H74V78H48Z" f={GREGE} k={K} w={1.100} />
      <Sh d="M228 18H286V50H228Z" f="#16233d" k={K} w={1.200} /><text x="257" y="41" textAnchor="middle" fontSize="19" fontFamily="Bk Display, Georgia, serif" fill={LUEUR}>{ok < 0 ? '– –' : at === ok ? '30°' : '90°'}</text><circle cx="236" cy="70" r="5" fill={ok < 0 ? GREGE : at === ok ? '#2f7a63' : ROUGE} stroke={K} strokeWidth="1.200" /><path d="M248 67h36M248 73h24" stroke={K} strokeWidth="1.200" />
      {Array.from({ length: n }, (_, i) => { const [x, y] = spot(i, 46), [u, v] = spot(i, 39); return <g key={i}><path d={`M${n1(u)} ${n1(v)}L${n1(x)} ${n1(y)}`} stroke={K} strokeWidth="2.400" /><circle cx={n1(spot(i, 54)[0])} cy={n1(spot(i, 54)[1])} r="6" fill={i === ok ? '#2f7a63' : i === at && ok >= 0 ? ROUGE : i === at ? OR : PAPIER} stroke={K} strokeWidth="1.300" /></g>; })}
      <circle cx="150" cy="72" r="35" fill={K} opacity=".35" /><circle cx="150" cy="70" r="34" fill="#f7f4ec" stroke={K} strokeWidth="1.600" /><circle cx="150" cy="70" r="34" fill={t('n1')} />
      <g className="eq-turns" style={{ transform: `rotate(${turn}deg)`, transformOrigin: '150px 70px' }}><path d="M141 44Q150 34 159 44V96Q150 106 141 96Z" fill={SAPHIR} stroke={K} strokeWidth="1.600" /><path d="M150 42V60" stroke={LUEUR} strokeWidth="3" strokeLinecap="round" /></g>
    </g>
  );
};
/** Chapter 5: the old radio. On the right station, the noise becomes a voice. */
const poste: Device = ({ t, at, n, ok }) => {
  const x = at < 0 ? 190 : 134 + ((at + 0.5) * 112) / n, clear = ok >= 0 && at === ok;
  return (
    <g>
      <path d="M0 0H300V110H0Z" fill="#e6dcc0" /><path d="M0 0H300V110H0Z" fill={t('o1')} /><path d="M0 98H300V110H0Z" fill="#8a5a2e" stroke={K} strokeWidth="1.300" /><path d="M0 98H300V110H0Z" fill={t('n2')} />
      <path d="M252 14L282 -10" stroke={K} strokeWidth="2" /><Sh d="M22 98C16 98 14 94 14 88V24C14 14 20 10 30 10H270C280 10 286 14 286 24V88C286 94 284 98 278 98Z" f="#7d4a2a" h={t('k2')} k={K} w={1.700} /><Sh d="M24 22H116V88H24Z" f="#c79f5a" h={t('k1')} k={K} w={1.300} />
      <Ln d={Array.from({ length: 13 }, (_, i) => `M${28 + i * 7} 24V86`).join('')} k="#5c3420" w={1.500} /><circle cx="70" cy="55" r="22" fill="none" stroke="#5c3420" strokeWidth="1.600" />
      <Sh d="M126 20H254V64H126Z" f={clear ? LUEUR : '#f0e3bb'} k={K} w={1.500} /><Ln d={Array.from({ length: 25 }, (_, i) => `M${132 + i * 4.84} 58V${i % 4 ? 54 : 50}`).join('')} k={K} w={1} />
      {clear ? <>{[0, 1, 2].map(i => <Ln key={i} d={`M132 36${Array.from({ length: 10 }, (_, k) => `q5.8 ${(k % 2 ? 1 : -1) * (13 - i * 5)} 11.600 0`).join('')}`} k={i === 1 ? OR : SAPHIR} w={1.600} />)}</> : <Ln d={`M132 36${Array.from({ length: 38 }, (_, k) => `L${n1(135 + k * 3.05)} ${n1(36 + (((k * 29) % 17) - 8) * (at < 0 ? 0.45 : 1.100))}`).join('')}`} k={ok >= 0 ? ROUGE : '#8a7550'} w={1.200} />}
      <g className="eq-turns" style={{ transform: `translateX(${n1(x - 190)}px)` }}><path d="M190 22V62" stroke={ROUGE} strokeWidth="2.600" /></g>
      {[[150, 80], [230, 80]].map(([a, b], i) => <g key={a}><circle cx={a} cy={b} r="9.500" fill={GREGE} stroke={K} strokeWidth="1.500" /><path d={`M${a} ${b}l${i ? 5 : n1((x - 190) / 9)} -7`} stroke={K} strokeWidth="1.800" /></g>)}<circle cx="190" cy="80" r="4" fill={ok < 0 ? '#f0e3bb' : clear ? '#2f7a63' : ROUGE} stroke={K} strokeWidth="1.200" />
      <Ln d="M264 24V84M270 24V84M276 24V84" k="#5c3420" w={1.300} />
    </g>
  );
};
/** Chapter 6: the plank. On one side a feather, what he grants; on the other a stone, what he thinks. */
const bascule: Device = ({ t, at, ok }) => {
  const turn = at < 0 ? 0 : at ? 9 : -9, good = ok >= 0 && at === ok;
  return (
    <g>
      <path d="M0 0H300V110H0Z" fill="#f0dfae" /><path d="M0 0H300V110H0Z" fill={t('o1')} /><path d="M0 98H300V110H0Z" fill="#8c2f24" stroke={K} strokeWidth="1.300" /><path d="M0 98H300V110H0Z" fill={t('n2')} />
      <Sh d="M150 64L170 98H130Z" f={SAPHIR} h={t('n2')} k={K} w={1.600} />
      <g className="eq-turns" style={{ transform: `rotate(${turn}deg)`, transformOrigin: '150px 64px' }}>
        <Sh d="M34 60H266V67H34Z" f="#a87038" h={t('k2')} k={K} w={1.500} />
        <Sh d="M52 59C48 44 56 24 84 14C90 26 84 46 62 56Z" f={PAPIER} h={t('a1u')} k={K} w={1.200} /><Ln d="M50 60C58 46 68 32 82 17M62 44L57 38M68 37L64 30M66 48L74 45M72 40L80 36" k={K} w={1} />
        <Sh d="M206 59C200 44 208 28 224 25C242 21 254 34 254 46C255 52 252 57 250 59Z" f="#6d8296" h={t('n3')} k={K} w={1.500} /><Ln d="M214 44q6 -8 14 -8M232 50q8 0 12 -6" k={BRUME} w={1.300} />
      </g>
      <circle cx="150" cy="64" r="5" fill={ok < 0 ? GREGE : good ? '#2f7a63' : ROUGE} stroke={K} strokeWidth="1.500" />
      {ok >= 0 && <g transform={`translate(${ok ? 262 : 24} 4)`}><path d="M0 0V22" stroke={K} strokeWidth="1.600" /><path d="M0 0H20L15 6L20 12H0Z" fill="#2f7a63" stroke={K} strokeWidth="1.200" /></g>}
    </g>
  );
};
/** Chapter 7: a shop door. It opens, or it does not. */
const porte: Device = ({ t, at, ok }) => {
  const good = ok >= 0 && at === ok, open = ok >= 0 ? ok === 0 : false, K = ENCRE;
  return (
    <g>
      <path d="M0 0H300V110H0Z" fill="#b5543c" /><path d="M0 0H300V110H0Z" fill={t('k2')} /><path d="M0 98H300V110H0Z" fill={GREGE} stroke={K} strokeWidth="1.300" /><path d="M0 98H300V110H0Z" fill={t('e2')} />
      {[14, 212].map((x, i) => <g key={x}><Sh d={`M${x} 26h74v52h-74z`} f="#4a3423" h={t('k3')} k={K} w={1.400} /><path d={`M${x} 26h74v-9q-6 6 -12.300 0q-6 6 -12.300 0q-6 6 -12.300 0q-6 6 -12.300 0q-6 6 -12.300 0q-6 6 -12.500 0z`} fill={i ? '#2f7a63' : ROUGE} stroke={K} strokeWidth="1.300" /><path d={`M${x + 4} 62h66`} stroke="#8a5a2e" strokeWidth="3" />{[0, 1, 2, 3].map(k => <path key={k} d={i ? `M${x + 9 + k * 16} 61v-${12 + (k % 2) * 5}h9v${12 + (k % 2) * 5}z` : `M${x + 7 + k * 16} 61c-2 -9 14 -9 12 0z`} fill={i ? [ROUGE, SAPHIR, OR, PAPIER][k] : OR} stroke={K} strokeWidth="1" />)}<Sh d={`M${x} 82h74v6h-74z`} f={PAPIER} k={K} w={1} /></g>)}
      <Sh d="M112 6H188V98H112Z" f="#23211f" k={K} w={1.500} /><path d="M118 12H182V98H118Z" fill={open ? LUEUR : '#5b4636'} />{open && <><path d="M118 98L128 74H172L182 98Z" fill="#e3c78c" stroke={K} strokeWidth="1" /><Sh d="M134 74V52H166V74Z" f="#8a5a2e" h={t('k2')} k={K} w={1.200} /><Sh d="M136 54C136 46 144 44 151 44S166 46 166 54Z" f={ROUGE} k={K} w={1.200} />{Head({ t, x: 151, y: 34, s: 0.26, skin: PEAU[2], ink: K, hair: 'bun', dye: '#241a26', turn: 0 })}</>}
      <g className="eq-turns" style={{ transform: `scaleX(${open ? 0.2 : 1})`, transformOrigin: '118px 50px' }}><Sh d="M118 12H182V98H118Z" f="#2f7a63" h={t('n2')} k={K} w={1.500} /><Sh d="M126 20H174V58H126Z" f="#cfe0dc" h={t('e1')} k={K} w={1.200} /><path d="M126 66H174V90H126Z" fill="none" stroke={K} strokeWidth="1.300" /><circle cx="175" cy="62" r="2.600" fill={OR} stroke={K} strokeWidth="1" /></g>
      {!open && <g className="eq-turns" style={{ transform: `rotate(${ok < 0 ? 0 : -7}deg)`, transformOrigin: '150px 22px' }}><path d="M138 34L150 22L162 34" fill="none" stroke={K} strokeWidth="1.300" /><Sh d="M132 34H168V50H132Z" f={ok < 0 ? PAPIER : ROUGE} k={K} w={1.300} /><path d={ok < 0 ? 'M138 40H162M138 45H154' : 'M138 42H162'} stroke={ok < 0 ? K : PAPIER} strokeWidth={ok < 0 ? 1.600 : 4} /></g>}
      <circle cx="198" cy="40" r="4" fill={ok < 0 ? GREGE : good ? '#2f7a63' : ROUGE} stroke={K} strokeWidth="1.300" />
    </g>
  );
};
/** Chapter 8: four pigeonholes, and a letter that is put into one of them. */
const casiers: Device = ({ t, at, n, ok }) => {
  const K = ENCRE, w = 62, x = (i: number) => 26 + i * w;
  return (
    <g>
      <path d="M0 0H300V110H0Z" fill="#a9b8a6" /><path d="M0 0H300V110H0Z" fill={t('e1')} /><path d="M0 100H300V110H0Z" fill="#7d4a2a" stroke={K} strokeWidth="1.300" />
      <Sh d="M18 4H282V84H18Z" f="#8a5a2e" h={t('k3')} k={K} w={1.700} />
      {Array.from({ length: n }, (_, i) => <g key={i}>
        <Sh d={`M${x(i)} 12h${w}v62h${-w}z`} f="#3a2418" h={t('e3')} k={K} w={1.400} /><path d={`M${x(i)} 74l8 -9h${w - 16}l8 9z`} fill="#a87038" stroke={K} strokeWidth="1" />
        {Array.from({ length: 2 + ((i * 3) % 3) }, (_, k) => <Sh key={k} d={`M${x(i) + 8 + k * 2} ${68 - k * 5}h${w - 20}v-4h${20 - w}z`} f={[PAPIER, '#f4e3b2', '#cfe0dc', PAPIER][(i + k) % 4]} k={K} w={0.9} />)}
        <Sh d={`M${x(i) + 14} 77h${w - 28}v8h${28 - w}z`} f={i === ok ? '#2f7a63' : ok >= 0 && i === at ? ROUGE : PAPIER} k={K} w={1.100} />
      </g>)}
      <g className="eq-turns" style={{ transform: at < 0 ? 'translate(0, 0)' : `translate(${n1(x(at) + w / 2 - 150)}px, -40px) scale(.8)`, transformOrigin: '150px 86px' }}><path d="M124 71H180V106H124Z" fill={K} opacity=".3" /><Sh d="M121 68H177V103H121Z" f={PAPIER} h={t('g1')} k={K} w={1.500} /><path d="M121 68L149 88L177 68" fill="none" stroke={K} strokeWidth="1.400" /><circle cx="149" cy="86" r="5" fill={ROUGE} stroke={K} strokeWidth="1.100" /></g>
    </g>
  );
};
/** Chapter 9: the desk of the editor. The stamp comes down where one has said. */
const tampon: Device = ({ t, at, n, ok }) => {
  const K = ENCRE, w = 78, x = (i: number) => 150 + (i - (n - 1) / 2) * (w + 12), here = at < 0 ? 264 : x(at);
  return (
    <g>
      <path d="M0 0H300V110H0Z" fill="#6f8f86" /><path d="M0 0H300V110H0Z" fill={t('e1')} /><path d="M0 84H300V110H0Z" fill="#8a5a2e" stroke={K} strokeWidth="1.300" /><path d="M0 84H300V110H0Z" fill={t('k2')} />
      {Array.from({ length: n }, (_, i) => <g key={i}>
        <path d={`M${x(i) - w / 2 + 4} 40h${w}v56h${-w}z`} fill={K} opacity=".28" /><Sh d={`M${x(i) - w / 2} 36h${w}v56h${-w}z`} f="#fffdf6" k={K} w={1.300} /><path d={`M${x(i) - w / 2 + 8} 44h${w - 16}`} stroke={K} strokeWidth="4" /><Ln d={[54, 60, 66, 72, 78, 84].map((y, k) => `M${x(i) - w / 2 + 8} ${y}h${w - 16 - ((k * 13 + i * 7) % 22)}`).join('')} k="#8b8477" w={1.400} />
        {ok >= 0 && (i === ok || i === at) && <g transform={`rotate(-12 ${x(i)} 68)`}><path d={`M${x(i) - 26} 58h52v20h-52z`} fill="none" stroke={i === ok ? '#2f7a63' : ROUGE} strokeWidth="2.600" /><path d={i === ok ? `M${x(i) - 9} 68l6 6l13 -13` : `M${x(i) - 7} 61l14 14M${x(i) + 7} 61l-14 14`} fill="none" stroke={i === ok ? '#2f7a63' : ROUGE} strokeWidth="3.400" /></g>}
      </g>)}
      <g className="eq-turns" style={{ transform: at < 0 ? 'translate(0, 0)' : `translate(${n1(here - 150)}px, -20px)` }}><Sh d="M134 26C134 4 166 4 166 26C166 34 157 34 157 42H143C143 34 134 34 134 26Z" f="#7d4a2a" h={t('k2')} k={K} w={1.500} /><Sh d="M124 42H176V52H124Z" f={ROUGE} h={t('k1')} k={K} w={1.500} /><path d="M127 52H173V56H127Z" fill={K} /></g>
    </g>
  );
};
/** Chapter 10: three inks on a desk; the pen goes to the one that has been chosen. */
const encrier: Device = ({ t, at, n, ok }) => {
  const K = ENCRE, x = (i: number) => 150 + (i - (n - 1) / 2) * 84, ink = ['#2f7a63', ROUGE, SAPHIR], dip = at >= 0;
  return (
    <g>
      <path d="M0 0H300V110H0Z" fill="#e3d3ae" /><path d="M0 0H300V110H0Z" fill={t('k1')} /><Sh d="M20 -4H280V26H20Z" f="#b0793f" h={t('k2')} k={K} w={1.300} /><path d="M0 84H300V110H0Z" fill="#7d4a2a" stroke={K} strokeWidth="1.300" /><path d="M0 84H300V110H0Z" fill={t('k3')} />
      {[34, 46, 60, 71, 84, 218, 231, 242, 256].map((a, i) => <Sh key={a} d={`M${a} 26v${-19 - (i % 3) * 3}h${10 + (i % 2) * 2}v${19 + (i % 3) * 3}z`} f={[SAPHIR, ROUGE, '#d9c08a', '#2f5f50'][i % 4]} k={K} w={0.9} />)}
      {Array.from({ length: n }, (_, i) => <g key={i}>
        <ellipse cx={x(i) + 4} cy="93" rx="32" ry="4.500" fill={K} opacity=".35" /><Sh d={`M${x(i) - 9} 52h18v7q17 4 17 18v12q0 4 -4 4h-44q-4 0 -4 -4v-12q0 -14 17 -18z`} f="#eef3f2" k={K} w={1.500} /><path d={`M${x(i) - 22} 74h44v14q0 2 -2 2h-40q-2 0 -2 -2z`} fill={ink[i % 3]} /><path d={`M${x(i) - 22} 74h44v14q0 2 -2 2h-40q-2 0 -2 -2z`} fill={t('e2')} /><path d={`M${x(i) - 19} 68v14`} stroke="#fff" strokeWidth="2.200" strokeLinecap="round" /><Sh d={`M${x(i) - 11} 47h22v6h-22z`} f={OR} k={K} w={1.200} />
        {ok === i && <path d={`M${x(i) - 8} 82l6 6l13 -13`} fill="none" stroke="#fffdf6" strokeWidth="3.600" strokeLinecap="round" />}{dip && at === i && ok !== i && <path d={`M${x(i) - 6} 76l12 12M${x(i) + 6} 76l-12 12`} stroke="#fffdf6" strokeWidth="3.600" strokeLinecap="round" />}
      </g>)}
      <g className="eq-turns" style={{ transform: dip ? `translate(${n1(x(at))}px, 50px)` : 'translate(108px, 34px)' }}><Sh d="M-3 -8L0 8L3 -8Z" f="#d9dde0" k={K} w={1} /><Sh d="M-3 -8H3L7 -60Q5 -70 1 -60Z" f={OR} h={t('k1')} k={K} w={1.300} /></g>
    </g>
  );
};
/** Chapter 11: a door, and three keys: one too big, one too small, one that turns. */
const cle: Device = ({ t, at, n, ok }) => {
  const K = ENCRE, open = ok >= 0 && at === ok, big = [1.5, 0.72, 1.06], y = 55;
  const key = (s: number, c: string) => <g transform={`scale(${s})`}><circle cx="34" cy="0" r="12" fill="none" stroke={K} strokeWidth="8.400" /><circle cx="34" cy="0" r="12" fill="none" stroke={c} strokeWidth="5.600" /><path d="M-26 -2.800H22V2.800H-26ZM-26 2V11H-20V7H-16V11H-10V2Z" fill={c} stroke={K} strokeWidth="1.400" /></g>;
  return (
    <g>
      <path d="M0 0H300V110H0Z" fill="#5c3420" /><path d="M0 0H300V110H0Z" fill={t('k3')} /><path d="M0 110V0H150V110Z" fill="#8a4a2a" stroke={K} strokeWidth="1.600" /><path d="M0 110V0H150V110Z" fill={t('k2d')} /><path d="M37 0V110M75 0V110M112 0V110" stroke={K} strokeWidth="1.200" /><Sh d="M-4 12H104Q114 12 114 19T104 26H-4ZM-4 86H104Q114 86 114 93T104 100H-4Z" f="#4a4e57" h={t('e2')} k={K} w={1.200} />
      {open && <><path d="M150 0H176L162 110H150Z" fill="#fff3cf" /><path d="M150 0H176L162 110H150Z" fill={LUEUR} opacity=".7" /></>}<path d="M150 -4V114" stroke={K} strokeWidth="2.400" />
      <Sh d="M96 34H138V78H96Z" f={OR} h={t('k1')} k={K} w={1.500} /><path d="M120 48a6 6 0 0 1 4 10l3 10h-14l3 -10a6 6 0 0 1 4 -10z" fill={K} />
      {Array.from({ length: n }, (_, i) => i !== at && <g key={i} transform={`translate(${n === 3 ? [214, 214, 214][i] : 214} ${[24, 58, 88][i]})`}><path d="M-34 -14h76" stroke={K} strokeWidth="0" />{key(big[i] * 0.72, ['#8b8f98', '#c98d52', OR][i])}</g>)}
      <g className="eq-turns" style={{ transform: at < 0 ? `translate(214px, 130px)` : `translate(${ok === at ? 142 : 172}px, ${y + 3}px)` }}>{at >= 0 && key(big[at] * 0.78, ['#8b8f98', '#c98d52', OR][at])}</g>
      {ok >= 0 && at !== ok && <path d="M150 34l10 10M160 34l-10 10" stroke="#fff3cf" strokeWidth="3.200" strokeLinecap="round" />}
    </g>
  );
};
/** The moon: full, half, new. */
const croissant: Device = ({ t, at, n, ok }) => {
  const K = ENCRE, x = (i: number) => 150 + (i - (n - 1) / 2) * 92;
  return (
    <g>
      <path d="M0 0H300V110H0Z" fill="#1b3a63" /><path d="M0 0H300V110H0Z" fill={t('n2')} /><g fill="#fff6dc">{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 73) % 300} cy={(i * 41) % 84} r={n1(0.6 + (i % 3) * 0.4)} />)}</g>
      {Array.from({ length: n }, (_, i) => { const on = ok === i, off = at === i && ok !== i, X = x(i); return <g key={i}><g className="eq-turns" style={{ transform: on || off ? 'translate(0, -5px)' : 'translate(0, 0)' }}><circle cx={X} cy="46" r="34" fill="#fff3cf" opacity={on ? 0.28 : 0.07} /><circle cx={X} cy="46" r="24" fill="#2c4a74" stroke={off ? ROUGE : '#86aecf'} strokeWidth={off ? 3 : 1.400} />{i < 2 && <path d={i ? `M${X} 22A24 24 0 0 0 ${X} 70Z` : `M${X} 22A24 24 0 0 0 ${X} 70A24 24 0 0 0 ${X} 22Z`} fill="#fff0c2" />}<g fill={OR} opacity=".5">{i < 2 && <><circle cx={X - 10} cy="38" r="4" /><circle cx={X - 7} cy="56" r="5.500" /></>}{i === 0 && <><circle cx={X + 9} cy="46" r="6" /><circle cx={X + 5} cy="31" r="2.600" /></>}</g></g></g>; })}
      <Sh d="M-4 98Q40 84 90 94T190 90T304 96V114H-4Z" f="#e6eef1" h={t('a1')} k={K} w={1.300} />{[12, 26, 44, 262, 280, 292].map((a, i) => <Sh key={a} d={`M${a - 7} 96L${a} ${68 + (i % 3) * 6}L${a + 7} 96Z`} f="#28493f" k={K} w={0.9} />)}
    </g>
  );
};
/** Chapter 12: two tuning forks, each on its box, and a mallet. The one that was heard sings. */
const diapason: Device = ({ t, at, ok }) => {
  const x = (i: number) => 88 + i * 124, hit = at < 0 ? 150 : at ? 184 : 116;
  return (
    <g>
      <path d="M0 0H300V110H0Z" fill="#16335c" /><path d="M0 0H300V110H0Z" fill={t('n2')} />
      {ok >= 0 && <g fill="none" stroke={LUEUR}>{[16, 25, 34, 43, 52].map((r, i) => <path key={r} className="eq-sings" d={`M${n1(x(ok) - r)} ${n1(30 + r * 0.34)}A${r} ${r} 0 0 1 ${n1(x(ok) - r)} ${n1(30 - r * 0.34)}M${n1(x(ok) + r)} ${n1(30 + r * 0.34)}A${r} ${r} 0 0 0 ${n1(x(ok) + r)} ${n1(30 - r * 0.34)}`} strokeWidth={n1(2.400 - i * 0.35)} strokeLinecap="round" />)}</g>}
      <path d="M0 98H300V110H0Z" fill="#5c3420" stroke={K} strokeWidth="1.400" /><path d="M0 98H300V110H0Z" fill={t('k3')} />
      {[0, 1].map(i => { const on = ok === i, off = ok >= 0 && at === i && !on; return <g key={i} transform={`translate(${x(i)} 0)`}>
        <path d="M-40 99h84v4h-84z" fill={K} opacity=".4" /><Sh d="M-42 78H42V98H-42Z" f="#a87038" h={t('k2')} k={K} w={1.500} /><Sh d="M-42 78L-34 72H50L42 78Z" f="#c98d52" k={K} w={1.200} /><Sh d="M42 78L50 72V92L42 98Z" f="#7d4a2a" k={K} w={1.200} /><ellipse cx="-22" cy="88" rx="9" ry="6.500" fill="#2a1710" stroke={K} strokeWidth="1.200" /><Ln d="M-4 84h38M-4 92h30" k="#6d4322" w={1} />
        <g className={on ? 'eq-hums' : undefined}><Sh d="M-2.600 74V60C-2.600 54 -11 54 -11 44V10H-5.400V42C-5.400 49 5.400 49 5.400 42V10H11V44C11 54 2.600 54 2.600 60V74Z" f={on ? LUEUR : off ? '#8a97a6' : '#d3dbe2'} h={t(on ? 'o2v' : 'n1v')} k={off ? ROUGE : K} w={1.500} /><path d="M-9 13V43M7.400 13V41" stroke="#fff" strokeWidth="1.300" opacity=".8" /></g>
        <circle cx="0" cy="72" r="4" fill={ok < 0 ? GREGE : on ? '#2f7a63' : off ? ROUGE : GREGE} stroke={K} strokeWidth="1.300" />
      </g>; })}
      <g className="eq-turns" style={{ transform: `translateX(${hit - 150}px) rotate(${at < 0 ? 0 : at ? 24 : -24}deg)`, transformOrigin: '150px 92px' }}><path d="M150 94V34" stroke={K} strokeWidth="5" strokeLinecap="round" /><path d="M150 94V34" stroke="#c98d52" strokeWidth="2.600" strokeLinecap="round" /><Sh d="M140 18Q150 12 160 18V34Q150 40 140 34Z" f={ROUGE} h={t('n2')} k={K} w={1.500} /></g>
    </g>
  );
};
export const DEVICES: Record<string, Device> = { diapason, bouton, poste, bascule, porte, casiers, tampon, encrier, cle, croissant };
