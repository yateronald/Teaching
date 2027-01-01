// The pictures inside the chapters.
import { seeded } from '../../art/geometry';
import { n1, waver } from './engrave';
import { AZUR, BRUME, ENCRE, GREGE, Ln, LUEUR, NUIT, OR, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Drawing } from './kit';

const TILES = Array.from({ length: 5 }, (_, r) => `M0 ${62 + r * 11}H300`).join('') + Array.from({ length: 16 }, (_, i) => `M${i * 20 + 4} 62V118`).join('');
/** A kitchen, in the evening: a man waters a plant. 300 × 190. */
export const cuisine: Drawing = t => (
  <g>
    <path d="M0 0H300V190H0Z" fill="#cddbe3" /><path d="M0 0H300V190H0Z" fill={t('a1')} /><path d="M0 62H300V118H0Z" fill={PAPIER} /><Ln d={TILES} k={AZUR} w={0.8} />
    {/* the window: closed, and it is snowing */}
    <path d="M22 8H110V84H22Z" fill={SAPHIR} /><path d="M22 8H110V84H22Z" fill={t('n3')} /><g fill={PAPIER}>{Array.from({ length: 22 }, (_, i) => <circle key={i} cx={27 + ((i * 37) % 80)} cy={13 + ((i * 23) % 66)} r={i % 3 ? 1 : 1.7} />)}</g><path d="M22 72Q44 64 66 71T110 69V84H22Z" fill={BRUME} />
    <Ln d="M22 8H110V84H22Z" k={NUIT} w={7} /><Ln d="M22 8H110V84H22Z" k={PAPIER} w={4.4} /><Ln d="M66 8V84M22 42H110" k={NUIT} w={4.400} /><Ln d="M66 8V84M22 42H110" k={PAPIER} w={2.400} /><path d="M62.500 46h2.400v8h-2.400z" fill={OR} stroke={NUIT} strokeWidth=".7" />
    {/* the shelf */}
    <Sh d="M196 30H292V35H196Z" f={OR} h={t('n1')} k={NUIT} w={1} />
    <Sh d="M204 30V15Q204 12 207 12H217Q220 12 220 15V30Z" f={BRUME} h={t('n2v')} k={NUIT} w={0.9} /><Sh d="M224 30V18H238V30Z" f={ROUGE} k={NUIT} w={0.9} /><path d="M226.500 21.500H235.500V26H226.500Z" fill={PAPIER} /><Sh d="M244 30L246 20H258L260 30Z" f={PAPIER} h={t('n1')} k={NUIT} w={0.9} /><path d="M260 22q6 0 4 5q-1 2 -4 1.500" fill="none" stroke={NUIT} strokeWidth="1.200" /><Sh d="M268 30V9H275V30ZM276 30V13H282V30Z" f={AZUR} h={t('n2v')} k={NUIT} w={0.9} />
    {/* the counter, the sink and its plates, the stove and the coffee pot */}
    <Sh d="M0 118H300V126H0Z" f={GREGE} h={t('n1')} k={NUIT} w={1} /><Sh d="M0 126H300V190H0Z" f="#3b6286" h={t('n2')} k={NUIT} w={1} /><path d="M8 134H72V190H8ZM80 134H146V190H80ZM232 134H292V190H232Z" fill="none" stroke={NUIT} strokeWidth="1" /><path d="M62 148h4v10h-4zM86 148h4v10h-4zM238 148h4v10h-4z" fill={OR} stroke={NUIT} strokeWidth=".6" />
    <Ln d="M38 118V98Q38 90 46 90Q54 90 54 98V101" k={NUIT} w={5.4} /><Ln d="M38 118V98Q38 90 46 90Q54 90 54 98V101" k={GREGE} w={3.200} />
    <g stroke={NUIT} strokeWidth=".9" fill={PAPIER}>{[0, 1, 2, 3].map(i => <path key={i} d={`M${54 + i * 2} ${116.500 - i * 4.4}Q${74} ${122 - i * 4.4} ${95 - i * 1.4} ${116.500 - i * 4.4}Q${74} ${112.500 - i * 4.4} ${54 + i * 2} ${116.500 - i * 4.4}Z`} />)}</g><Sh d="M62 101V92H76V101Q69 104 62 101Z" f={AZUR} h={t('n2v')} k={NUIT} w={0.9} /><Ln d="M80 100L91 82M77 99L86 80" k={NUIT} w={1.600} />
    <path d="M250 112H292V118H250Z" fill={NUIT} /><Ln d="M254 112V109H288V112" k={NUIT} w={1.600} />
    <Sh d="M262 108L264.500 96H279.500L282 108Z" f={BRUME} h={t('n3v')} k={NUIT} w={1} /><Sh d="M264.500 95L261 80L257 78L262 76H281L279.500 95Z" f={BRUME} h={t('n2v')} k={NUIT} w={1} /><path d="M264 76L271.500 71L279.500 76Z" fill={BRUME} stroke={NUIT} strokeWidth="1" /><circle cx="271.500" cy="69.500" r="1.800" fill={NUIT} /><path d="M281 78H288L286.500 90" fill="none" stroke={NUIT} strokeWidth="2.800" />
    {/* the man */}
    <Sh d="M116 190C112 160 110 126 118 106C124 96 134 92 144 91H162C174 94 182 104 184 120C186 146 182 170 182 190Z" f={ROUGE} k={NUIT} w={1.300} /><path d="M116 190C112 160 110 126 118 106C124 96 134 92 144 91C130 104 130 160 134 190Z" fill={t('n2')} />
    <Sh d="M134 190C133 156 134 130 140 118H172C177 130 178 160 178 190Z" f={BRUME} h={t('n1')} k={NUIT} w={1.100} /><Ln d="M140 118L146 92M172 118L163 92M140 156H176V176H140ZM158 156V176" k={NUIT} w={1.100} />
    <Sh d="M144 78H163V95Q153 102 144 94Z" f={PEAU[2]} h={t('k3')} k={NUIT} w={0.9} />
    <Sh d="M138 50C138 36 148 28 160 29C172 30 178 40 177 52L178.500 60L184 67.500Q184 70 178.500 70.500L178 74L179 77.500L177 80C177 86 174 89.500 168 90C158 90.500 146 84 142 72C139 66 138 58 138 50Z" f={PEAU[2]} k={NUIT} w={1.200} /><path d="M138 50C138 58 139 66 142 72C146 84 158 90.500 168 90C156 84 150 70 150 52Z" fill={t('k3')} />
    <Sh d="M136 60C128 44 138 24 158 22C172 21 180 30 178 42C172 38 166 40 160 39C156 44 156 50 153 56C150 52 145 54 146 60C147 65 150 65 151 68C150 74 148 78 146 80C140 76 137 68 136 60Z" f="#20161a" h={t('k2')} k={NUIT} w={1} />
    <Sh d="M151 68C154 76 160 78 168 76L178 76.500L179 78L177 80C177 86 174 89.500 168 90C158 90.500 150 86 146 80C148 78 150 74 151 68Z" f="#20161a" k={NUIT} w={0.8} /><Ln d="M170 81.500Q174 82.500 177.500 80.500" k={PEAU[1]} w={1.700} />
    <Ln d="M167 50Q172 47 176.500 50" k="#20161a" w={2.200} /><path d="M168 57Q172 53.500 176.500 57Q172 60 168 57Z" fill={PAPIER} stroke={NUIT} strokeWidth=".8" /><circle cx="173.500" cy="57" r="1.900" fill={NUIT} /><path d="M167 56.500Q172 52.500 177 56.500" fill="none" stroke={NUIT} strokeWidth="1.300" /><Ln d="M147 60Q143 57 144.500 63T149 66" k={NUIT} w={0.9} />
    {/* the plant */}
    <Sh d="M194 190V150H252V190Z" f={OR} h={t('n2')} k={NUIT} w={1.200} /><Sh d="M190 144H256V151H190Z" f={LUEUR} h={t('n1')} k={NUIT} w={1.200} />
    <g transform="translate(236 144) scale(.84) translate(-227 -144)">
      <Sh d="M210 120H244L239.500 144H214.500Z" f={PAPIER} h={t('n2')} k={NUIT} w={1.200} /><Sh d="M207 114H247V121H207Z" f={PAPIER} k={NUIT} w={1.200} />
      {[['M227 114C225 98 219 84 206 78C205 92 212 106 225 114Z', 1], ['M228 114C228 96 233 82 246 74C249 90 243 106 230 114Z', 2], ['M227 114C221 102 219 88 226 66C234 86 235 100 229 114Z', 1], ['M225 114C218 106 206 102 196 106C200 116 214 119 225 116Z', 2], ['M230 114C237 105 248 100 258 104C254 115 242 119 230 116Z', 3]].map(([d, n]) => <Sh key={d} d={d as string} f="#2f7a63" h={t(`n${n}u`)} k={NUIT} w={1} />)}<Ln d="M226 112Q216 92 208 81M229 112Q234 92 244 78M227.500 112Q228 90 226 72" k={PAPIER} w={0.7} />
    </g>
    {/* the watering can, the water, the arm */}
    <g transform="translate(0 -15)">
    <Ln d="M204 104L222 88L224 92" k={NUIT} w={6.6} /><Ln d="M204 104L222 88" k={AZUR} w={4} /><Sh d="M218 81L229 89L226 93.500L215 87Z" f={AZUR} k={NUIT} w={1.100} /><g stroke={SAPHIR} strokeWidth="1.700" strokeLinecap="round" fill="none" className="eq-water"><path d="M219 93l1 8M223 95l2 8M227 95l3 8M230 94l4 8M220.500 106l.8 7M226 108l1.400 7M232 107l2 7" /></g>
    <Sh d="M184 96L208 100L206 126H182Z" f={AZUR} h={t('n2v')} k={NUIT} w={1.200} /><Ln d="M186 97Q190 80 200 84Q208 88 206 100" k={NUIT} w={4.200} /><Ln d="M186 97Q190 80 200 84Q208 88 206 100" k={AZUR} w={2} />
    </g>
    <Sh d="M122 108C130 98 142 102 146 112C150 124 158 128 168 124L186 92L195 102L178 134C162 148 138 144 128 132C121 124 118 115 122 108Z" f={ROUGE} h={t('n2')} k={NUIT} w={1.300} />
    <g transform="translate(0 -15)"><Sh d="M186 107L190 98Q196 90 201 93L206 96Q208 99 205 101L207 104Q206 107 203 107L202 111Q199 114 194 116.500Z" f={PEAU[2]} k={NUIT} w={1.100} /><Ln d="M197 98L204 101M196 103L203 106.500" k={NUIT} w={0.8} /></g>
  </g>
);

/** The seat, after the terminus. The scarf has stayed. 300 × 190. */
export const oubli: Drawing = t => {
  const rnd = seeded(3);
  return (
    <g>
      <path d="M0 0H300V190H0Z" fill="#16305a" /><path d="M0 0H300V190H0Z" fill={t('n3')} />
      <path d="M40 0H260V72Q260 80 252 80H48Q40 80 40 72Z" fill={SAPHIR} /><path d="M40 0H260V72Q260 80 252 80H48Q40 80 40 72Z" fill={t('n4')} />
      {/* the platform, empty */}
      <path d="M40 62H260V72Q260 80 252 80H48Q40 80 40 72Z" fill={BRUME} /><path d="M40 62H260V72Q260 80 252 80H48Q40 80 40 72Z" fill={t('n1')} /><path d="M74 62V14h3v48zM226 62V14h3v48z" fill={NUIT} /><path d="M69 14L75.500 6L82 14ZM221 14L227.500 6L234 14Z" fill={LUEUR} stroke={NUIT} strokeWidth=".8" /><path d="M71 15L56 62H95L80 15ZM223 15L208 62H247L232 15Z" fill={LUEUR} opacity=".26" />
      <Sh d="M118 12H182V32H118Z" f={PAPIER} k={NUIT} w={1} /><path d="M126 18H174M126 22H166M126 26H170" stroke={NUIT} strokeWidth="1.300" /><path d="M130 12V0M170 12V0" stroke={NUIT} strokeWidth="1.400" />
      <g fill={PAPIER}>{Array.from({ length: 34 }, (_, i) => <circle key={i} cx={n1(44 + rnd() * 212)} cy={n1(rnd() * 60)} r={i % 4 ? 0.9 : 1.5} />)}</g>
      <Ln d="M40 0V72Q40 80 48 80H252Q260 80 260 72V0" k={NUIT} w={7} /><Ln d="M40 0V72Q40 80 48 80H252Q260 80 260 72V0" k={OR} w={4.200} />
      <Sh d="M14 170V104Q14 94 26 94H142Q150 94 150 102V170Z" f={SAPHIR} h={t('n2v')} k={NUIT} w={1.300} /><Sh d="M150 170V102Q150 94 158 94H274Q286 94 286 104V170Z" f={SAPHIR} h={t('n2v')} k={NUIT} w={1.300} /><Ln d="M22 170V108Q22 102 30 102H138Q143 102 143 107V170M157 170V107Q157 102 162 102H270Q278 102 278 108V170" k={NUIT} w={0.8} />
      <Sh d="M6 148H294L298 166H2Z" f="#2a5f9b" h={t('n1')} k={NUIT} w={1.300} /><Sh d="M2 166H298V192H2Z" f={SAPHIR} h={t('n3')} k={NUIT} w={1.300} />
      {/* the scarf, over the back of the seat and down to the cushion */}
      <path d="M96 100L104 104L106 150L114 166H100L94 150Z" fill={NUIT} opacity=".45" />
      <Sh d="M62 98C62 90 92 87 96 94C99 112 97 132 98 150L106 166L107 180H70L69 166L63 150C61 132 61 114 62 98Z" f={OR} h={t('c1')} k={NUIT} w={1.200} /><path d="M69 166H106L107 180H70Z" fill={t('c2')} />
      <Ln d={Array.from({ length: 14 }, (_, r) => Array.from({ length: 5 }, (_, k) => { const y = 100 + r * 5.6, lean = y < 148 ? 0 : (y - 148) * 0.42; return `M${n1(65 + k * 6 + lean)} ${n1(y - (r < 2 ? k * 0.7 : 0))}l3 3.600l3 -3.900`; }).join('')).join('')} k="#8a5a17" w={0.85} /><Ln d="M62 96C68 101 90 99 96 93" k={LUEUR} w={1.600} /><Ln d="M69 166Q88 168 106 165.500M63 150Q80 153 98 149.500" k={NUIT} w={0.7} />
      <Ln d={Array.from({ length: 8 }, (_, i) => `M${n1(72 + i * 4.7)} 181l${i % 2 ? 0.8 : -0.8} 8`).join('')} k={OR} w={2.300} />
    </g>
  );
};

/** The horn of the station: the voice comes out, calms down, and lies flat. 300 × 84. */
const HORN = Array.from({ length: 9 }, (_, i) => waver(96, 300, 14 + i * 7, 9, x => Math.max(0, 1 - (x - 96) / 150) * (12 - Math.abs(i - 4) * 1.500)));
export const pavillon: Drawing = t => (
  <g>
    <path d="M0 0H300V84H0Z" fill={NUIT} /><path d="M0 0H300V84H0Z" fill={t('s1')} />
    <g fill="none" stroke={AZUR} strokeWidth="1.100">{HORN.map((d, i) => <path key={i} d={d} stroke={i === 4 ? LUEUR : AZUR} strokeWidth={i === 4 ? 2.200 : 1.100} />)}</g>
    <path d="M0 0H9V84H0Z" fill={GREGE} stroke={NUIT} /><Sh d="M9 36H26V48H9Z" f={BRUME} h={t('n2')} k={NUIT} w={1.200} />
    <Sh d="M24 26H40V58H24Z" f={BRUME} h={t('n3')} k={NUIT} w={1.300} /><Sh d="M40 31C56 30 72 22 86 6V78C72 62 56 54 40 53Z" f={OR} h={t('n1u')} k={NUIT} w={1.300} /><path d="M40 53C56 54 72 62 86 78V58C70 50 54 46 40 45Z" fill={t('n3u')} />
    <ellipse cx="86" cy="42" rx="9.500" ry="36.500" fill={LUEUR} stroke={NUIT} strokeWidth="1.500" /><ellipse cx="87.500" cy="42" rx="6.500" ry="30" fill={NUIT} /><path d="M46 38Q60 36 72 28" stroke={PAPIER} strokeWidth="1.800" fill="none" strokeLinecap="round" />
  </g>
);

/* ── The viaduct ──────────────────────────────────────────────────────────── */
/** Seven arches, from x = 44 to 268; one pier every 32. 300 × 150. */
export const ARCH = 32;
const DECK = 78, foot = (x: number) => 132 - 24 * Math.abs((x - 156) / 130) ** 2.2;
const ARCHES = Array.from({ length: 7 }, (_, i) => { const l = 44 + i * ARCH + 3.5, r = 44 + (i + 1) * ARCH - 3.5, y = DECK + 24; return `M${l} ${n1(foot(l) + 6)}V${y}A${(r - l) / 2} ${(r - l) / 2 + 2} 0 0 1 ${r} ${y}V${n1(foot(r) + 6)}Z`; }).join('');
export const viaduc: Drawing = t => (
  <g>
    <path d="M0 0H300V150H0Z" fill="#e4dcc8" /><g stroke={ENCRE}>{Array.from({ length: 17 }, (_, i) => <path key={i} d={`M0 ${4 + i * 4.2}H300`} strokeWidth={n1(2.1 - i * 0.12)} />)}</g><circle cx="222" cy="32" r="13" fill={LUEUR} stroke={ENCRE} strokeWidth="1" />
    <Sh d="M0 76L34 50L62 70L104 38L150 72L188 52L236 78L272 56L300 70V120H0Z" f="#b3a991" h={t('e2u')} k={ENCRE} w={0.9} /><path d="M104 38L92 47L100 50L106 46L114 52L121 50.500ZM34 50L25 57L34 60L42 56Z" fill={PAPIER} stroke={ENCRE} strokeWidth=".6" />
    <Sh d="M0 104Q60 86 130 104T300 96V150H0Z" f={PAPIER} h={t('e1')} k={ENCRE} w={0.7} />
    <Sh d="M118 150Q134 134 154 128T196 106Q178 126 172 150Z" f="#8aa3ad" h={t('e2')} k={ENCRE} w={0.8} />
    <path d={`M44 ${DECK}H268V${n1(foot(268) + 6)}H44Z${ARCHES}`} fill={GREGE} fillRule="evenodd" /><path d={`M44 ${DECK}H268V${n1(foot(268) + 6)}H44Z${ARCHES}`} fill={t('e2')} fillRule="evenodd" /><path d={ARCHES} fill="none" stroke={ENCRE} strokeWidth="1.100" />
    <path d={Array.from({ length: 7 }, (_, i) => { const l = 44 + i * ARCH + 3.5; return `M${l} ${n1(foot(l) + 6)}V${DECK + 24}A12.500 14.500 0 0 1 ${l + 5} ${DECK + 13}V${n1(foot(l) + 7)}Z`; }).join('')} fill={ENCRE} opacity=".55" />
    <Sh d={`M0 ${DECK}H300V${DECK + 6}H0Z`} f={OR} h={t('e2')} k={ENCRE} w={1} />
    <Sh d="M0 84H46V150H0Z" f="#8d8168" h={t('e3')} k={ENCRE} w={1} /><Sh d="M266 84H300V150H266Z" f="#8d8168" h={t('e3')} k={ENCRE} w={1} />
    {/* the stations at both ends */}
    <Sh d="M4 78V54H24V78Z" f={PAPIER} h={t('e1')} k={ENCRE} w={1} /><Sh d="M0 55L14 43L28 55Z" f={ROUGE} k={ENCRE} w={1} /><path d="M11 78V66H17V78ZM7 58h4v4h-4zM17 58h4v4h-4z" fill={ENCRE} />
    <Sh d="M276 78V46H296V78Z" f={PAPIER} h={t('e1')} k={ENCRE} w={1} /><Sh d="M272 47L286 32L300 47Z" f={ROUGE} k={ENCRE} w={1} /><circle cx="286" cy="55" r="5" fill="#fff" stroke={ENCRE} strokeWidth="1.300" /><path d="M286 55V51.500M286 55H288.500" stroke={ENCRE} strokeWidth="1.100" /><path d="M283 78V66H289V78Z" fill={ENCRE} />
    {[[20, 150, 40], [36, 154, 30], [262, 152, 40], [282, 156, 52], [246, 156, 24]].map(([x, y, h]) => <path key={x} d={`M${x} ${y - h}L${x + h * 0.24} ${y - h * 0.35}H${x + h * 0.12}L${x + h * 0.3} ${y}H${x - h * 0.3}L${x - h * 0.12} ${y - h * 0.35}H${x - h * 0.24}Z`} fill={ENCRE} />)}
  </g>
);
/** The train, its wheels on y = 0, its nose on x = 0. */
export const Train: Drawing = t => (
  <g>
    {[-62, -39].map(x => <g key={x}><Sh d={`M${x} -3V-15Q${x} -16.500 ${x + 1.500} -16.500H${x + 19.5}Q${x + 21} -16.500 ${x + 21} -15V-3Z`} f={SAPHIR} h={t('n1')} k={ENCRE} w={0.9} /><path d={`M${x + 2.500} -13.500h4v5h-4zM${x + 8.500} -13.500h4v5h-4zM${x + 14.500} -13.500h4v5h-4z`} fill={LUEUR} stroke={ENCRE} strokeWidth=".6" /><path d={`M${x + 21} -5h2`} stroke={ENCRE} strokeWidth="1.400" /></g>)}
    <Sh d="M-6 -3V-16.500H-17V-3Z" f={ROUGE} k={ENCRE} w={0.9} /><Sh d="M-8 -3V-12H5Q8 -12 8 -8V-3Z" f={ROUGE} h={t('e1')} k={ENCRE} w={0.9} /><path d="M-15 -14h6v5h-6z" fill={LUEUR} stroke={ENCRE} strokeWidth=".6" /><path d="M2 -12V-18H6V-12ZM-18.500 -18H-4.500V-16H-18.500Z" fill={ENCRE} /><path d="M8 -4L12 0H4Z" fill={ENCRE} /><circle cx="8" cy="-8" r="1.500" fill={LUEUR} stroke={ENCRE} strokeWidth=".6" />
    {[-58, -45, -35, -22, -14, -4, 4].map(x => <circle key={x} cx={x} cy="-2" r="2.200" fill={PAPIER} stroke={ENCRE} strokeWidth="1.100" />)}
    <path d="M4 -20Q-2 -25 -10 -23Q-18 -30 -28 -25Q-36 -30 -42 -25Q-30 -22 -22 -22Q-12 -19 4 -20Z" fill={PAPIER} stroke={ENCRE} strokeWidth=".8" />
  </g>
);
