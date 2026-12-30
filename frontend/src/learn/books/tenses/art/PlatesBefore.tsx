// The pictures of hours II, V, VI and VII.
import { onDial, rosette, seeded, ticks } from '../../art/geometry';
import { BLUE, Clock, Flakes, GOLD, INK, LIGHT, NIGHT, PAPER, RED, SNOW } from './kit';

/** An envelope on the floor. Through the glass of the door, the postman rides away. */
export function Envelope() {
  return (
    <>
      <rect width="240" height="300" fill="#7c1420" />
      <path d="M0 0H240V14H0Z" fill="#5c0c17" />
      {/* The door and its glass */}
      <path d="M40 14H200V214H40Z" fill={RED} stroke="#5c0c17" strokeWidth="3" />
      <rect x="56" y="30" width="128" height="124" fill="#f3d9a0" />
      <path d="M56 116L78 92H100V104H120L134 84H162L184 106V130H56Z" fill="#d9a56a" /><path d="M66 112h7v10h-7zM84 108h7v10h-7zM140 100h7v10h-7zM160 106h7v10h-7z" fill="#fbeac0" />
      <path d="M56 128H184V154H56Z" fill="#b98a5c" /><path d="M56 139H184" stroke="#a3774c" strokeWidth="1.2" />
      <circle cx="160" cy="54" r="11" fill="#e2582f" />
      {/* The postman, on a bicycle */}
      <g stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="84" cy="136" r="9.5" /><circle cx="112" cy="136" r="9.5" /><path d="M84 136L93 122H106L112 136M93 122L99 136H84M106 122L104 116H100" />
      </g>
      <path d="M91 121C90 108 95 102 102 104L107 108L104 112L99 110L100 121Z" fill={BLUE} /><circle cx="104" cy="98" r="5" fill="#e8b98f" /><path d="M98.6 97A5.6 5.6 0 0 1 109.8 96L113 98H99Z" fill={BLUE} />
      <path d="M93 121L101 128L98 136" stroke={INK} strokeWidth="3.4" fill="none" strokeLinecap="round" /><path d="M80 104H92V117H80Z" fill="#8a5a2b" /><path d="M80 108H92" stroke="#5d3a1e" strokeWidth="1.2" />
      <path d="M56 30H184V154H56ZM128 30V154M56 80H184" fill="none" stroke="#5c0c17" strokeWidth="5" />
      <path d="M62 36L92 36L62 82Z" fill="#fff" opacity=".22" /><path d="M134 86L156 86L134 122Z" fill="#fff" opacity=".18" />
      <rect x="66" y="168" width="108" height="34" fill="none" stroke="#7c1420" strokeWidth="3" /><path d="M96 182H144V189H96Z" fill={GOLD} /><path d="M98 185.5H142" stroke="#7a4a1a" strokeWidth="1.6" />
      <circle cx="190" cy="118" r="4.6" fill={GOLD} />
      {/* The floor, black and cream */}
      <path d="M0 214H240V300H0Z" fill={PAPER} />
      {Array.from({ length: 4 }, (_, r) => Array.from({ length: 12 }, (_, c) => {
        const y = [214, 226, 244, 270, 306], at = (i: number, k: number) => 120 + (i - 6) * (26 + ((y[k] - 214) / 92) * 30);
        return (r + c) % 2 ? <path key={`${r}-${c}`} d={`M${at(c, r)} ${y[r]}H${at(c + 1, r)}L${at(c + 1, r + 1)} ${y[r + 1]}H${at(c, r + 1)}Z`} fill="#2a1f33" /> : null;
      }))}
      <path d="M40 214H200L226 252H14Z" fill={LIGHT} opacity=".32" />
      {/* The letter */}
      <g transform="rotate(-9 126 256)">
        <path d="M70 232H188V286H70Z" fill="#1a1024" opacity=".35" transform="translate(4 5)" /><path d="M70 230H186V284H70Z" fill="#fdf4dc" stroke="#c9b17c" strokeWidth="1" />
        <path d="M158 236H179V256H158Z" fill={BLUE} stroke="#fdf4dc" strokeWidth="1.6" strokeDasharray="1.8 1.8" /><circle cx="168.5" cy="246" r="5" fill={LIGHT} />
        <path d="M150 240q6 -4 12 0t12 0M150 246q6 -4 12 0t12 0" fill="none" stroke={INK} strokeWidth=".9" opacity=".6" />
        <path d="M92 254q4 -7 7 0t7 0t7 -1t7 1t8 0t8 -1M92 264q5 -6 8 0t8 0t7 0t9 0M92 274q4 -6 7 0t7 0t8 0t7 0t8 0t9 -1" fill="none" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
      </g>
    </>
  );
}

/** The station, a little too late. */
export function LastTrain() {
  return (
    <>
      <rect width="240" height="300" fill={NIGHT} /><path d="M0 0H240V150H0Z" fill="#16264f" />
      <path d="M0 158L36 140L70 154L108 134L150 156L190 138L240 160V200H0Z" fill="#101d40" />
      {/* The last lights */}
      <circle cx="152" cy="160" r="17" fill="#c22a36" opacity=".2" />
      <path d="M145 150H159V168H145Z" fill="#0b142d" /><circle cx="148.4" cy="163.5" r="2.2" fill="#ff5a4d" /><circle cx="155.6" cy="163.5" r="2.2" fill="#ff5a4d" /><path d="M148 153H156V159H148Z" fill={LIGHT} opacity=".8" />
      {/* The rails, under the snow */}
      <path d="M146 168H158L240 252V300H176Z" fill="#c4cee0" />
      <path d="M149 168L198 300M155 168L240 268" stroke={INK} strokeWidth="2" />
      <path d="M150.500 172.500h7M151.500 177.500h10M153.500 184h14M156 193h19M160 206h26M165 223h36M172 245h50M182 274h58" stroke="#5a6b92" strokeWidth="2.200" />
      {/* The platform */}
      <path d="M0 176H128L146 168L176 300H0Z" fill={SNOW} /><path d="M146 168L176 300H164L141 170Z" fill="#aebad2" />
      <path d="M0 176H128L146 168" fill="none" stroke="#aebad2" strokeWidth="1.500" />
      {/* The roof */}
      <path d="M0 30L132 122V130L0 52Z" fill="#0b142d" /><path d="M0 52L132 130V134L0 64Z" fill="#24386e" />
      {Array.from({ length: 11 }, (_, i) => { const t = i / 11, x = 132 - t * 132, y = 132 - t * 72, s = 3 + t * 8; return <path key={i} d={`M${x} ${y}l${-s} ${-s * 0.55}l${s * 0.35} ${s * 1.35}Z`} fill="#24386e" />; })}
      <path d="M98 112V184H102V114ZM36 72V212H43V76Z" fill="#0b142d" /><path d="M94 184H106V188H94ZM30 212H49V218H30Z" fill="#0b142d" />
      {/* The clock of the station */}
      <path d="M68 76V104" stroke="#0b142d" strokeWidth="3" /><circle cx="70" cy="119" r="26" fill={LIGHT} opacity=".16" /><Clock x={70} y={119} r={16} h={11} m={14} rim="#0b142d" />
      {/* Jeanne */}
      <path d="M86 270C104 262 122 268 132 276L128 280C112 284 94 282 84 276Z" fill="#aebad2" opacity=".8" />
      <path d="M97 268V279M107 268V279" stroke="#0b142d" strokeWidth="5" strokeLinecap="round" />
      <path d="M82 270C82 236 88 218 102 216C116 218 122 236 122 270Q102 278 82 270Z" fill={BLUE} /><path d="M102 218V273" stroke="#213c7c" strokeWidth="1.600" />
      <circle cx="102" cy="206" r="10" fill="#e8b98f" /><path d="M91 208A11.400 11.400 0 0 1 113 206C114 214 110 218 102 218C94 218 91 214 91 208Z" fill="#4a2716" /><path d="M90 203A12.500 10 0 0 1 114 203Q102 199 90 203Z" fill={RED} />
      <path d="M118 236C124 244 126 252 126 258" stroke={BLUE} strokeWidth="7" fill="none" strokeLinecap="round" /><path d="M118 262H140V280H118Z" fill="#8a5a2b" stroke="#4a2716" strokeWidth="1.500" /><path d="M125 262V258H133V262" fill="none" stroke="#4a2716" strokeWidth="1.800" />
      <Flakes w={240} h={300} n={96} seed={19} />
    </>
  );
}

const NAMES = ['présent', 'passé récent', 'passé composé', 'imparfait', 'plus-que-parfait', 'passé simple', 'passé antérieur', 'futur proche'];

/** The table of the old clockmaker: the dial, half written. */
export function OldTable() {
  return (
    <>
      <rect width="240" height="300" fill="#6b3b1a" />
      <path d="M0 26H240M0 74H240M0 126H240M0 180H240M0 236H240M0 284H240" stroke="#532c12" strokeWidth="2" /><path d="M18 40q40 6 90 0M130 96q40 -6 96 2M10 152q50 8 70 0M150 208q30 6 80 0M20 262q50 -8 100 2" stroke="#7c4824" strokeWidth="1.500" fill="none" />
      <circle cx="204" cy="46" r="92" fill={GOLD} opacity=".12" /><circle cx="204" cy="46" r="56" fill={LIGHT} opacity=".18" />
      {/* The dial */}
      <circle cx="107" cy="142" r="95" fill="#2a1409" opacity=".45" transform="translate(4 6)" />
      <circle cx="107" cy="142" r="95" fill={GOLD} /><circle cx="107" cy="142" r="90" fill="#8a5f1d" /><circle cx="107" cy="142" r="88" fill="#fbf1d6" />
      <path d={rosette(107, 142, 18, { waves: 12, lines: 6, depth: 0.3 })} fill="none" stroke="#c79a4a" strokeWidth=".5" /><circle cx="107" cy="142" r="20.500" fill="none" stroke="#c79a4a" strokeWidth=".8" /><circle cx="107" cy="142" r="3" fill="#8a5f1d" />
      <path d={ticks(107, 142, 82, 87, 60)} stroke="#a08250" strokeWidth=".6" /><path d={ticks(107, 142, 80, 87, 12)} stroke={INK} strokeWidth="1.600" />
      <g className="bk-plate-hand" fill={INK} fontSize="10">
        {NAMES.map((n, i) => { const a = (i + 1) * 30 - 90, left = i > 5; return <text key={n} transform={`rotate(${a} 107 142) translate(${107 + (left ? 78 : 26)} 145)${left ? ' rotate(180 0 -3)' : ''}`} {...(n.length > 13 ? { textLength: 51, lengthAdjust: 'spacingAndGlyphs' } : {})}>{n}</text>; })}
      </g>
      {/* The quill, at the ninth name */}
      <g className="bk-plate-hand" fill={INK} fontSize="10.500"><text transform="rotate(180 107 142) translate(184 145) rotate(180 0 -3)">fut</text></g>
      <g transform="translate(46 143.500) rotate(24)">
        <path d="M0 0L10 -26L14 -25L4 1Z" fill="#c9b17c" /><path d="M9 -24C-6 -58 0 -104 30 -132C44 -96 38 -54 15 -24Z" fill="#f7efdc" stroke="#c9b17c" strokeWidth="1" /><path d="M12 -24C14 -60 20 -96 30 -130" stroke="#c9b17c" strokeWidth="1.400" fill="none" />
        <path d="M13 -44L2 -58M14 -58L2 -74M16 -72L6 -90M18 -86L12 -104M14 -46L30 -58M16 -62L34 -76M18 -78L36 -92" stroke="#dcc99c" strokeWidth="1" />
      </g>
      {/* The ink, the candle */}
      <ellipse cx="196" cy="270" rx="26" ry="8" fill="#2a1409" opacity=".5" /><path d="M176 236H216L222 262Q196 276 170 262Z" fill="#1b2e5d" /><path d="M184 226H208V238H184Z" fill="#14244b" /><ellipse cx="196" cy="226" rx="14" ry="4.500" fill="#0b142d" stroke="#34549b" strokeWidth="1.500" /><path d="M179 244H190L188 262Q180 262 176 259Z" fill="#fff" opacity=".18" />
      <path d="M196 68H214V104H196Z" fill={PAPER} /><path d="M196 74q3 10 5 2t5 6t8 -4V68H196Z" fill="#fffaf0" /><path d="M186 104H224L218 114H192Z" fill="#8a5f1d" /><path d="M205 68V61" stroke={INK} strokeWidth="1.500" /><path d="M205 30C214 46 214 54 205 62C196 54 196 46 205 30Z" fill="#f2a53a" /><path d="M205 44C209 52 209 56 205 60C201 56 201 52 205 44Z" fill="#fff3c9" />
    </>
  );
}

/** Midnight has struck. The candle has just been blown out. */
export function OutCandle() {
  const rnd = seeded(41);
  const [hx, hy] = onDial(186, 92, 15, 12);
  return (
    <>
      <rect width="240" height="300" fill="#141f40" /><path d="M0 232H240V300H0Z" fill="#0c1530" />
      {/* The window, and the first snow */}
      <path d="M22 210V84A48 48 0 0 1 118 84V210Z" fill="#0c1530" /><path d="M30 204V86A40 40 0 0 1 110 86V204Z" fill="#33508f" />
      <circle cx="86" cy="84" r="15" fill={SNOW} /><circle cx="80" cy="80" r="13" fill="#33508f" />
      <path d="M30 176L44 160H58L66 168H78L88 154H100L110 164V204H30Z" fill="#1b2e5d" /><path d="M30 176L44 160H58L66 168H78L88 154H100L110 164" fill="none" stroke={SNOW} strokeWidth="2.500" />
      <g fill={SNOW}>{Array.from({ length: 24 }, (_, i) => <circle key={i} cx={(32 + rnd() * 76).toFixed(1)} cy={(58 + rnd() * 140).toFixed(1)} r={(0.8 + rnd() * 1.300).toFixed(1)} />)}</g>
      <path d="M70 46V204M30 124H110" stroke="#0c1530" strokeWidth="4" /><path d="M16 208H124V216H16Z" fill="#24386e" />
      <path d="M34 232L122 232L150 286H6Z" fill="#4a68ab" opacity=".3" /><path d="M76 232L80 286" stroke="#0c1530" strokeWidth="5" opacity=".5" />
      {/* The tall clock: midnight */}
      <path d="M148 262V70Q186 34 224 70V262Z" fill="#3b2417" /><path d="M142 262H230V274H142ZM152 124H220V130H152Z" fill="#2a180e" /><path d="M160 142H212V248H160Z" fill="#1d1009" /><path d="M160 142H212V248H160Z" fill="none" stroke="#5a3a26" strokeWidth="2" />
      <circle cx="186" cy="92" r="28" fill="#8a6a34" /><circle cx="186" cy="92" r="25" fill="#cdd5e6" /><path d={ticks(186, 92, 18.500, 22.500, 12)} stroke={INK} strokeWidth="1.600" />
      <path d={`M186 92L${hx} ${hy}M186 92V72`} stroke={INK} strokeWidth="2.600" strokeLinecap="round" /><circle cx="186" cy="92" r="2.200" fill={INK} />
      <path d="M186 142V214" stroke="#b28a45" strokeWidth="2" /><circle cx="186" cy="222" r="11" fill="#b28a45" /><circle cx="183" cy="219" r="4" fill="#e2c380" opacity=".7" />
      {/* The candle, and its smoke */}
      <path d="M52 286H112V292H52Z" fill="#060b1b" /><path d="M58 282Q82 292 106 282L102 274H62Z" fill="#8a6a34" /><path d="M74 236H90V276H74Z" fill="#dfe3ee" /><path d="M74 236q2 14 5 4t5 8t6 -6V236Z" fill={SNOW} /><path d="M82 236V229" stroke="#060b1b" strokeWidth="1.800" /><circle cx="82" cy="228.500" r="1.800" fill="#e2582f" />
      <path d="M82 224C74 210 94 202 84 188C74 174 98 166 90 148C84 134 104 126 100 108" stroke="#c9d2e6" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".55" /><path d="M85 214C80 204 98 196 90 184" stroke="#c9d2e6" strokeWidth="1.500" fill="none" opacity=".4" />
    </>
  );
}
