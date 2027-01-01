// Chapter 14: the hall of a small flat, the evening before. 300 × 236.
import { n1, waver } from './engrave';
import { AZUR, BRUME, GREGE, Ln, LUEUR, NUIT, OR, own, PAPIER, ROUGE, SAPHIR, Sh, type Drawing, type Tone } from './kit';

const K = NUIT, VERT = '#2f7a63';
/** An alarm clock with its two bells. The middle of the dial is on 0 0. */
const Alarm = ({ t, c, hour }: { t: Tone; c: string; hour: number }) => (
  <g>
    <Ln d="M-7 9L-11 15M7 9L11 15" k={K} w={2.600} /><Sh d="M-13 -8C-14 -15 -7 -18 -2 -14ZM13 -8C14 -15 7 -18 2 -14Z" f={OR} k={K} w={1.100} /><Ln d="M0 -12V-17M-3 -17H3" k={K} w={1.600} />
    <circle r="12.500" fill={c} stroke={K} strokeWidth="1.400" /><path d="M-12.500 0A12.500 12.500 0 0 0 12.500 0Z" fill={t('n2')} /><circle r="9" fill="#fffdf6" stroke={K} strokeWidth="1" /><Ln d="M0 -7.500v1.500M0 7.500v-1.500M-7.500 0h1.500M7.500 0h-1.500" k={K} w={1} />
    <g stroke={K} strokeLinecap="round"><path d="M0 0V-5.800" strokeWidth="1.300" transform="rotate(0)" /><path d="M0 0V-3.800" strokeWidth="1.700" transform={`rotate(${hour * 30})`} /></g>
  </g>
);
export const veille: Drawing = t => {
  const id = own(t, 'a1') + 'w';
  return (
    <g>
      {/* the wall, and its paper; the floor */}
      <path d="M-4 -4H304V180H-4Z" fill="#27527f" />{Array.from({ length: 15 }, (_, i) => <path key={i} d={waver(-4, 304, 8 + i * 12.5, 60, () => 2.600)} fill="none" stroke="#3f6f9f" strokeWidth="1.300" />)}<path d="M-4 -4H304V180H-4Z" fill={t('n2')} />
      <Sh d="M-4 146H304V186H-4Z" f="#e3dccb" h={t('g2v')} k={K} w={1.200} /><path d="M-4 146H304V151H-4Z" fill={PAPIER} stroke={K} strokeWidth="1" /><Ln d="M104 156V182M140 156V182M176 156V182" k="#b9ae97" w={1} />
      <path d="M-4 186H304V240H-4Z" fill="#9a6234" /><path d="M-4 186H304V240H-4Z" fill={t('k2')} /><Ln d="M-4 196H304M-4 210H304M-4 227H304M40 186L30 196M120 186L116 196M210 186L214 196M70 196L56 210M166 196V210M258 196L268 210M20 210L2 227M122 210L116 227M226 210L236 227" k="#5c3420" w={1} />
      {/* the light of the lamp */}
      <path d="M264 92L196 186L152 240H304V186V100Z" fill={LUEUR} opacity=".22" /><path d="M252 74Q222 34 252 -4H304V74Z" fill={LUEUR} opacity=".16" />
      {/* the door, and the list on it */}
      <Sh d="M4 20H74V190H4Z" f={PAPIER} h={t('g2')} k={K} w={1.300} /><Sh d="M10 26H68V188H10Z" f="#a7683f" h={t('k2v')} k={K} w={1.400} /><Sh d="M18 36H60V92H18ZM18 126H60V178H18Z" f="#8f5531" h={t('k2v')} k={K} w={1.100} /><Ln d="M20 90H58M20 176H58" k="#d09a6c" w={1} />
      <circle cx="61" cy="110" r="3.800" fill={OR} stroke={K} strokeWidth="1.200" /><path d="M59 118h4l1 7h-6z" fill={OR} stroke={K} strokeWidth=".9" />
      <g transform="rotate(-3 39 62)"><path d="M26 46H55V84H26Z" fill={K} opacity=".35" /><Sh d="M24 43H53V81H24Z" f="#f6d565" k={K} w={1.100} /><circle cx="38.500" cy="46" r="2.200" fill={ROUGE} stroke={K} strokeWidth=".8" /><Ln d="M28 54l2 2l3 -4M36 54H49M28 61l2 2l3 -4M36 61H46M28 68l2 2l3 -4M36 68H49M29 74h4v4h-4zM36 76H45" k={K} w={1.200} /></g>
      {/* the map of the town, and the way there */}
      <g transform="rotate(1.500 124 52)"><path d="M88 20H164V90H88Z" fill={K} opacity=".35" /><Sh d="M85 16H161V86H85Z" f="#f3ead2" k={K} w={1.300} /><path d="M85 58C100 52 108 66 124 62S148 48 161 54V68C148 62 138 76 124 76S100 66 85 72Z" fill={AZUR} stroke="#3c6186" strokeWidth="1" /><path d="M118 24H138V42H118Z" fill="#9dc2a5" stroke={VERT} strokeWidth="1" />
        <Ln d="M85 32H161M85 46H161M98 16V86M112 16V86M144 16V86M85 80H161M112 46L144 32" k="#c4b593" w={1.600} /><path d="M93 79V46H112L144 32H151V25" fill="none" stroke={PAPIER} strokeWidth="5" strokeLinejoin="round" /><path className="eq-go" d="M93 79V46H112L144 32H151V25" fill="none" stroke={ROUGE} strokeWidth="2.600" strokeDasharray="5 2.600" strokeLinejoin="round" />
        <circle cx="93" cy="79" r="3.400" fill={SAPHIR} stroke={K} strokeWidth="1" /><path d="M151 26C145 18 146 11 151 11S157 18 151 26Z" fill={ROUGE} stroke={K} strokeWidth="1" /><circle cx="151" cy="16" r="1.800" fill={PAPIER} /><g fill={OR} stroke={K} strokeWidth=".8"><circle cx="88" cy="19" r="1.800" /><circle cx="158" cy="83" r="1.800" /><circle cx="88" cy="83" r="1.800" /></g></g>
      {/* the window, the moon, a little snow */}
      <Sh d="M176 14H240V98H176Z" f={PAPIER} h={t('g2')} k={K} w={1.400} /><clipPath id={id}><path d="M182 20H234V90H182Z" /></clipPath>
      <g clipPath={`url(#${id})`}><path d="M182 20H234V90H182Z" fill="#0f2747" /><path d="M182 20H234V90H182Z" fill={t('n1')} /><circle cx="220" cy="36" r="8.500" fill="#fff3cf" /><circle cx="216" cy="33.500" r="7" fill="#0f2747" opacity=".92" /><path d="M182 90V72L190 64L198 72V66L208 57L218 66V74L226 68L236 76V90Z" fill="#1f4470" stroke={K} strokeWidth="1" /><path d="M189 73h3v4h-3zM206 66h4v5h-4zM226 75h3v4h-3z" fill={LUEUR} /><path d="M182 72L190 64L198 72M198 66L208 57L218 66M218 74L226 68L236 76" fill="none" stroke={PAPIER} strokeWidth="2.200" /><g className="eq-drift" fill={PAPIER}>{[[188, 28], [197, 42], [204, 26], [212, 50], [228, 54], [192, 55], [230, 24], [201, 14], [214, 8], [189, 2], [225, 4]].map(([x, y]) => <circle key={`${x}`} cx={x} cy={y} r="1.300" />)}</g></g>
      <path d="M182 20H234V90H182ZM208 20V90M182 55H234" fill="none" stroke={K} strokeWidth="1.400" /><path d="M208 20V90M182 55H234" stroke={PAPIER} strokeWidth="2.600" /><path d="M172 96H244V102H172Z" fill={PAPIER} stroke={K} strokeWidth="1.200" />
      {/* the bag, ready */}
      <g transform="translate(96 200)"><ellipse cx="0" cy="2" rx="32" ry="5" fill={K} opacity=".4" /><path d="M-9 -66C-11 -80 11 -80 9 -66" fill="none" stroke={K} strokeWidth="5.500" /><path d="M-9 -66C-11 -80 11 -80 9 -66" fill="none" stroke={OR} strokeWidth="3" />
        <g transform="rotate(7)"><Sh d="M-4 -83H21V-50H-4Z" f="#fffdf6" k={K} w={1.100} /><path d="M0 -79H9V-72H0Z" fill={SAPHIR} /><Ln d="M12 -78H18M12 -74H17M0 -67H17" k={K} w={1.100} o={0.7} /></g><Sh d="M-20 -76H-2V-50H-20Z" f={BRUME} k={K} w={1.100} /><path d="M-17 -73h6v8h-6z" fill="#c68d62" stroke={K} strokeWidth=".7" /><Ln d="M-9 -72h5M-9 -68h5" k={K} w={1} />
        <Sh d="M-27 -6C-30 -36 -26 -62 -16 -66H16C26 -62 30 -36 27 -6C26 2 -26 2 -27 -6Z" f={SAPHIR} h={t('n2')} k={K} w={1.500} /><Sh d="M-20 -60Q0 -50 20 -60L22 -42Q0 -30 -22 -42Z" f="#2d6aa3" h={t('n1')} k={K} w={1.200} /><path d="M-4 -40h8v9h-8z" fill={OR} stroke={K} strokeWidth="1" /><Sh d="M-18 -28H18V-6Q0 0 -18 -6Z" f="#2d6aa3" h={t('n2')} k={K} w={1.100} /><Ln d="M-15 -23H15" k={OR} w={1.600} />
        <path d="M26 -34h9v-7h3v7q2 2 2 5v22q0 4 -4 4h-9z" fill="#bcd8e4" stroke={K} strokeWidth="1.200" /><path d="M34 -46h5v6h-5z" fill={ROUGE} stroke={K} strokeWidth="1" /><path d="M27 -20h13v13q0 3 -3.500 3h-9.500z" fill={AZUR} /></g>
      {/* the chair, and the clothes of tomorrow */}
      <g transform="translate(160 206)"><ellipse cx="0" cy="1" rx="30" ry="4.500" fill={K} opacity=".35" /><Ln d="M-20 0V-100M20 0V-100M-12 -12V-44M26 -2L22 -44M-20 -22H20" k={K} w={5.600} /><Ln d="M-20 0V-100M20 0V-100M-12 -12V-44M26 -2L22 -44M-20 -22H20" k="#a87038" w={3.200} /><Sh d="M-24 -48H25L29 -39H-26Z" f="#a87038" h={t('k1')} k={K} w={1.300} />
        <Sh d="M-26 -92C-22 -102 22 -102 26 -92L30 -48C18 -44 -18 -44 -30 -48Z" f={ROUGE} h={t('k2')} k={K} w={1.500} /><path d="M-10 -99C-6 -91 6 -91 10 -99L7 -100Q0 -95 -7 -100Z" fill="#8c2f24" stroke={K} strokeWidth="1" /><path d="M-27 -80l4 -4l4 4l4 -4l4 4l4 -4l4 4l4 -4l4 4l4 -4l4 4l4 -4l4 4l4 -4l3 4" fill="none" stroke={PAPIER} strokeWidth="1.700" /><Ln d="M-28 -74H28M-28.500 -70H28.500" k={PAPIER} w={1.200} /><Ln d="M-29 -53Q0 -48 29 -53" k={K} w={1} />
        <Sh d="M-26 -90C-34 -82 -38 -62 -36 -44L-28 -43C-28 -58 -26 -72 -20 -82Z" f={ROUGE} h={t('k2')} k={K} w={1.300} />
        <Sh d="M-20 -47H18V-42H-20ZM-18 -52H16V-47H-18Z" f="#40506e" k={K} w={1.100} /><path d="M12 -43C10 -34 15 -28 11 -20L18 -18C23 -28 18 -35 20 -43Z" fill={GREGE} stroke={K} strokeWidth="1.100" /><Ln d="M12 -38L19 -37M13 -33L20 -32M12 -23L19 -21" k={VERT} w={1.800} />
        <g transform="translate(-4 -1)"><Sh d="M-14 -16H-5V-6C0 -6 4 -3 4 1H-14Z" f="#5c3420" h={t('k2')} k={K} w={1.200} /><path d="M-15 -19H-4V-14H-15Z" fill={PAPIER} stroke={K} strokeWidth="1" /></g></g>
      {/* the table, the two clocks, the lamp */}
      <g><Sh d="M206 128V200H212V128ZM286 128V200H292V128Z" f="#6b4224" k={K} w={1.100} /><Sh d="M200 120H300V130H200Z" f="#8a5a33" h={t('k2')} k={K} w={1.400} /><Sh d="M212 130H286V146H212Z" f="#7a4c2a" h={t('k2')} k={K} w={1.200} /><circle cx="249" cy="138" r="2.400" fill={OR} stroke={K} strokeWidth=".9" />
        <g transform="translate(219 105)">{Alarm({ t, c: ROUGE, hour: 10 })}</g><g transform="translate(246 105)">{Alarm({ t, c: VERT, hour: 10 })}</g>
        <Sh d="M268 120C268 114 274 112 276 108V84H282V108C284 112 290 114 290 120Z" f={OR} h={t('k1')} k={K} w={1.200} /><Sh d="M268 56H290L302 88H256Z" f="#ffe9a8" h={t('c1')} k={K} w={1.400} /><path d="M257 85H301" stroke={ROUGE} strokeWidth="2.400" /></g>
      {/* the book, closed: somebody sees to that */}
      <g transform="translate(224 222)"><ellipse cx="2" cy="6" rx="48" ry="6.500" fill={K} opacity=".4" /><Sh d="M-42 -8L-34 -16H42L36 -8Z" f={SAPHIR} h={t('n1')} k={K} w={1.300} /><Sh d="M-42 -8H36V4H-42Z" f={PAPIER} k={K} w={1.200} /><Ln d="M-38 -5H34M-38 -2H34M-38 1H34" k="#b9ae97" w={0.9} /><path d="M36 -8L42 -16V-4L36 4Z" fill="#e9e2d0" stroke={K} strokeWidth="1.200" /><path d="M-43 -9H36.500V-6H-43ZM-43 2.500H36.500V6H-43Z" fill={SAPHIR} stroke={K} strokeWidth="1" /><path d="M-30 5v9l3 -3l3 3v-9z" fill={OR} stroke={K} strokeWidth=".9" />
        <Sh d="M-30 -15C-34 -32 -18 -41 0 -40C20 -40 34 -32 32 -18C31 -13 24 -12 16 -12H-22C-27 -12 -29 -12 -30 -15Z" f="#3a2f3a" h={t('n3')} k={K} w={1.400} /><path d="M31 -20C40 -18 40 -8 30 -8C18 -8 4 -6 -6 -10" fill="none" stroke={K} strokeWidth="7.500" strokeLinecap="round" /><path d="M31 -20C40 -18 40 -8 30 -8C18 -8 4 -6 -6 -10" fill="none" stroke="#3a2f3a" strokeWidth="5" strokeLinecap="round" />
        <Sh d="M-30 -13C-36 -18 -35 -27 -30 -30L-31 -38L-24 -33H-17L-11 -38L-11 -29C-7 -24 -9 -16 -14 -13C-19 -10 -25 -10 -30 -13Z" f="#453845" h={t('n2')} k={K} w={1.300} /><Ln d="M-28 -22q2.500 2.500 5 0M-19 -22q2.500 2.500 5 0" k={LUEUR} w={1.400} /><path d="M-22.500 -18.500h3l-1.500 1.800z" fill="#e9a79a" /><Ln d="M-33 -19l-6 -1M-33 -17l-6 1.500M-10 -19l6 -1M-10 -17l6 1.500" k={BRUME} w={0.8} />
        <g fill="none" stroke={BRUME} strokeWidth="1.300" strokeLinecap="round" className="eq-purr"><path d={`M-2 ${n1(-46)}q3 -3 6 0t6 0t6 0`} /><path d="M4 -52q2.500 -2.500 5 0t5 0t5 0" /></g></g>
    </g>
  );
};
