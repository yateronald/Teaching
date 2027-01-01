// Chapter 10: the terrace of the café at half past twelve, seen by somebody who sits across the street. 1000 x 700.
import { C, INK } from '../axo';
import { f } from '../clothes';
import { DISH } from '../dishes';
import { man, note } from '../facade';
import { Around, It } from '../it';
import { CAST, POSES, WHO, type Look, type Mood, type Pose } from '../people';
import { G, line } from '../solid';
import { Pigeon } from '../town';

const Y = 562;
const chair = (x: number, dir: 1 | -1, c: string) => G(<path d={`M${x - 24 * dir} ${Y - 118}L${x - 20 * dir} ${Y}M${x + 18 * dir} ${Y - 58}L${x + 22 * dir} ${Y}`} className="o" style={{ strokeWidth: 4 }} />, f(`M${x - 28 * dir} ${Y - 122}Q${x - 14 * dir} ${Y - 126} ${x - 16 * dir} ${Y - 112}L${x - 16 * dir} ${Y - 74}L${x - 26 * dir} ${Y - 74}Z`, c), f(`M${x - 24 * dir} ${Y - 62}h${46 * dir}v8h${-46 * dir}z`, c));
const table = (x: number, w = 62) => G(<path d={`M${x} ${Y - 92}V${Y - 8}`} className="o" style={{ strokeWidth: 7 }} />, f(`M${x - 30} ${Y}Q${x - 26} ${Y - 10} ${x} ${Y - 12}Q${x + 26} ${Y - 10} ${x + 30} ${Y}Z`, INK, 'k'), <ellipse cx={x} cy={Y - 92} rx={w} ry="9" className="r" fill="#b9c4d2" />, <ellipse cx={x} cy={Y - 96} rx={w} ry="9" className="t" fill="#ffffff" />);
const sat = (look: Look, x: number, mood: Mood, pose: Pose = {}, flip?: true, high = 210) => man({ look, x, y: Y - (210 - high) * 0.28, high, mood, flip, pose: { ...POSES.sit, a: [[-9, -48], [6, -48]], b: [[11, -48], [18, -47]], ...pose } }, x);
const on = (id: string, x: number, k = 0.62, y = Y - 97) => <g key={`${id}${x}`} transform={`translate(${x} ${y}) scale(${k})`}>{DISH[id]()}</g>;
const parasol = (x: number, c: string) => G(<path d={`M${x} 176V${Y - 6}`} className="o" style={{ strokeWidth: 5 }} />, f(`M${x - 118} 214Q${x - 80} 150 ${x} 144Q${x + 80} 150 ${x + 118} 214Q${x + 98} 226 ${x + 78} 214Q${x + 58} 226 ${x + 39} 214Q${x + 20} 226 ${x} 214Q${x - 20} 226 ${x - 39} 214Q${x - 58} 226 ${x - 78} 214Q${x - 98} 226 ${x - 118} 214Z`, c), ...[[-78, -39], [0, 39], [78, 118]].map(([a, b], i) => <path key={i} d={`M${x + a} 214Q${x + a * 0.62} 158 ${x} 144Q${x + b * 0.62} 158 ${x + b} 214Q${x + (a + b) / 2} 226 ${x + a} 214Z`} className="t" fill="#ffffff" />), <circle cx={x} cy="141" r="5" className="f" fill={C.sun} />);
const pane = (x: number, w: number, inside: React.ReactNode) => G(f(`M${x} 178H${x + w}V424H${x}Z`, '#7a4a2c'), f(`M${x + 8} 186H${x + w - 8}V416H${x + 8}Z`, '#a9dcf0', 't'), inside, <path d={`M${x + 8} 226H${x + w - 8}`} className="o" />);
export const Terrasse = ({ half }: { half?: 'l' | 'r' }) => {
  const L = half !== 'r', A = half !== 'l';
  return G(
    /* The front of the café */
    <Around from={2}><path d="M0 92H1000V440H0Z" className="t n" fill="#fbd9b0" />{line('M0 92H1000')}
      {L && pane(20, 200, G(...[262, 312].map(y => f(`M30 ${y}H210V${y + 5}H30Z`, C.wood)), ...[C.leaf, C.sun, C.coral, C.sea, C.lilac, C.leaf, C.coral, C.sun].map((c, i) => <g key={i}>{f(`M${36 + i * 22} ${262}v-20l4 -5v-7h5v7l4 5v20z`, c)}{f(`M${38 + i * 22} 312v-22h9v22z`, '#eaf6fb')}</g>)))}
      {L && G(f('M250 178H342V440H250Z', C.sea), f('M262 190H330V340H262Z', '#a9dcf0', 't'), <circle cx="332" cy="372" r="4" className="f" fill={C.sun} />)}
      {L && pane(368, 120, line('M390 260L430 210M400 290L450 226'))}{A && pane(512, 60, line('M526 290L556 240'))}{A && pane(780, 200, line('M800 300L870 210M820 340L920 212'))}</Around>,
    <Around from={3}>{Array.from({ length: 25 }, (_, i) => <path key={i} d={`M${i * 40} 104H${i * 40 + 40}V138Q${i * 40 + 20} 158 ${i * 40} 138Z`} className="f" fill={i % 2 ? '#ffffff' : C.leaf} />)}<path d="M0 92H1000V106H0Z" className="k" /></Around>,
    A && <It id="cuisinier">{f('M596 178H760V424H596Z', '#7a4a2c')}{f('M604 186H752V350H604Z', '#fff0c9')}{f('M612 200H744V206H612Z', C.stone)}{[[634, 26], [674, 34], [714, 22]].map(([x, h]) => <g key={x}><path d={`M${x} 206v${h * 0.4}`} className="o" />{f(`M${x - 14} ${206 + h * 0.4}h28v${h * 0.6}q-14 6 -28 0z`, C.brick)}</g>)}{man({ look: { ...CAST.tom, top: '#ffffff', cut: 'shirt' }, x: 680, y: 494, high: 236, mood: 'laugh', pose: { a: [[-14, -72], [-20, -84]], ha: 'fist', b: [[14, -72], [22, -76]], hb: 'fist' } })}{f('M664 268Q656 244 670 240Q674 226 686 232Q700 226 702 242Q712 250 700 268Z', '#ffffff')}{line('M670 264V252M682 266V250M694 264V252')}<path d="M632 300L644 264" className="o" style={{ strokeWidth: 4 }} /><ellipse cx="646" cy="256" rx="8" ry="10" className="f" fill={C.stone} />{f('M596 350H760V362H596Z', '#ffffff')}{f('M596 362H760V424H596Z', C.wood)}{on('pizza', 724, 0.62, 351)}</It>,
    /* The floor */
    <It id="terrasse"><path d="M0 440H1000V700H0Z" className="t" fill="#eadfc8" />{line(Array.from({ length: 6 }, (_, j) => `M0 ${474 + j * 38}H1000${Array.from({ length: 15 }, (_, i) => `M${i * 72 + (j % 2) * 36} ${436 + j * 38}V${474 + j * 38}`).join('')}`).join(''))}</It>,
    <path className="s" d={`${L ? `M30 ${Y + 4}H262L286 ${Y - 8}H60ZM300 ${Y + 4}H500V${Y - 8}H330Z` : ''}${A ? `M524 ${Y + 4}H720L744 ${Y - 8}H550ZM770 ${Y + 4}H980V${Y - 8}H800Z` : ''}`} />,
    L && G(
      <It id="ardoise"><path d="M296 200L268 222M296 200L324 222" className="o" /><g transform="translate(256 222)">{f('M0 0H80V112H0Z', C.wood)}{f('M6 6H74V106H6Z', '#2c4b45', 'k')}<text x="40" y="26" fontSize="17" textAnchor="middle" className="mv-paint is-hand" fill={C.sun}>Midi</text><text x="40" y="45" fontSize="15" textAnchor="middle" className="mv-paint is-hand" fill="#ffffff">soupe</text><text x="40" y="61" fontSize="15" textAnchor="middle" className="mv-paint is-hand" fill="#ffffff">quiche</text><text x="40" y="77" fontSize="15" textAnchor="middle" className="mv-paint is-hand" fill="#ffffff">tarte</text><text x="40" y="98" fontSize="19" textAnchor="middle" className="mv-paint is-hand" fill={C.sun}>14 €</text></g></It>,
      <It id="parasol">{parasol(146, C.coral)}</It>,
      <It id="cliente">{chair(60, 1, C.sun)}{sat({ ...CAST.rosa, scarf: undefined }, 62, 'laugh', { b: [[13, -56], [24, -62]], hb: 'fist' })}</It>,
      <It id="client">{chair(238, -1, C.sun)}{sat({ ...CAST.paul }, 236, 'calm', { a: [[-9, -48], [10, -52]], b: [[12, -48], [22, -54]], ha: 'fist', hb: 'fist' }, true)}</It>,
      <It id="journal">{f('M164 412L194 402L226 412L222 470L192 462L162 470Z', '#ffffff')}{line('M194 402L192 462M172 418L186 414M171 426L186 421M171 434L186 430M200 414L218 419M200 422L218 427M200 430L217 434M200 438L216 442')}<text x="180" y="456" fontSize="9" textAnchor="middle" className="mv-paint" fill={INK}>MIDI</text></It>,
      <Around from={3}>{table(146)}</Around>,
      <Around from={4}>{on('vin', 106, 0.62)}{on('omelette', 148, 0.5)}</Around>,
      <It id="serveur">{man({ look: { ...CAST.leon, top: '#ffffff', cut: 'shirt', low: '#3a4568' }, x: 312, y: Y + 6, high: 222, mood: 'smile', pose: { b: [[15, -80], [17, -97]], hb: 'flat', a: [[-13, -67], [-6, -58]] } })}{f('M294 452H334L338 520H290Z', INK, 'k')}{f('M300 350L312 358L324 350L322 360L312 355L302 360Z', INK, 'k')}{f('M316 344H382V350H316Z', C.stone)}{on('limonade', 336, 0.5, 344)}{on('biere', 362, 0.5, 344)}</It>,
      <It id="paille"><path d="M429 460L436 398L449 391" className="o" style={{ strokeWidth: 6 }} /><path d="M429 460L436 398L449 391" className="o rd" style={{ strokeWidth: 3.6, stroke: C.coral }} /></It>,
      <Around from={4}>{chair(384, 1, C.sea)}{sat({ ...CAST.mina }, 388, 'smile', { b: [[12, -54], [18, -52]] }, undefined, 178)}{chair(494, -1, C.sea)}{sat({ ...WHO.leo, cut: 'stripes', top: '#ffffff', more: C.coral, low: C.sea, bare: undefined }, 490, 'laugh', { b: [[12, -54], [20, -56]], hb: 'fist' }, true, 178)}{table(440, 48)}</Around>,
      <Around from={4}>{on('glace', 462, 0.62)}{f('M420 422H440L437 465H423Z', '#ffd98a')}</Around>,
      <It id="chien"><g transform={`translate(214 ${Y + 6})`}>{f('M-34 0V-22Q-40 -44 -20 -48H18Q28 -62 36 -66L38 -78L46 -68Q60 -68 64 -58L74 -54Q74 -46 62 -44L52 -42Q48 -34 40 -30V0H30V-20H-20V0Z', C.oak)}{f('M36 -66L32 -48Q42 -46 44 -56Z', '#8a5a38')}<path d="M-34 -40Q-50 -48 -46 -62" className="o" style={{ strokeWidth: 5.4 }} /><circle cx="54" cy="-59" r="2" className="k" /><circle cx="73" cy="-53" r="2.8" className="k" />{f('M28 -40L46 -36L44 -30L26 -34Z', C.coral)}</g></It>,
    ),
    A && G(
      <It id="couple">{chair(562, 1, C.coral)}{sat({ ...CAST.nour, cut: 'shirt', top: C.lilac, hat: C.rose }, 564, 'laugh', { b: [[12, -54], [23, -58]], hb: 'flat' })}{chair(716, -1, C.coral)}{sat({ ...CAST.sam, top: C.leaf }, 714, 'laugh', { b: [[12, -54], [23, -58]], hb: 'flat' }, true)}</It>,
      <Around from={3}>{table(638, 58)}</Around>,
      <It id="dessert">{on('dessert', 614, 0.56)}</It>,
      <It id="addition">{f(`M644 ${Y - 99}l6 -34l26 5l-6 34z`, '#ffffff')}{line(`M654 ${Y - 124}l14 3M653 ${Y - 117}l15 3M652 ${Y - 110}l8 2`)}</It>,
      <It id="serveuse">{man({ look: { ...CAST.lin, top: '#ffffff', cut: 'shirt', low: '#3a4568', skirt: undefined, hair: 'tail' }, x: 782, y: Y + 6, high: 214, flip: true, mood: 'smile', pose: { a: [[-13, -70], [-2, -66]], b: [[14, -72], [8, -64]], ha: 'fist', hb: 'fist' } })}{f('M764 460H800L804 522H760Z', INK, 'k')}{f('M764 420l18 -4l4 22l-18 4z', C.sun)}{line('M768 425l12 -3M769 430l12 -3')}</It>,
      <It id="musicien">{man({ look: { ...CAST.emil, cut: 'stripes', top: '#ffffff', more: C.coral, low: '#3a4568', hair: 'cap', hat: INK }, x: 880, y: Y + 6, high: 220, mood: 'laugh', pose: { a: [[-15, -68], [-14, -58]], b: [[15, -68], [17, -58]], ha: 'fist', hb: 'fist' } })}{note(926, 330, 1.7)}{note(842, 312, 1.3)}{note(948, 366, 1.2)}</It>,
      <It id="accordeon">{f('M838 412L856 406V470L838 464Z', C.coral)}{f('M904 406L924 412V464L904 470Z', C.coral)}{f('M856 406Q880 396 904 406V470Q880 480 856 470Z', '#ffffff')}{line('M862 404V472M870 402V474M878 401V476M886 401V475M894 402V473')}{[418, 428, 438, 448].map(y => <g key={y}><circle cx="847" cy={y} r="2.4" className="f" fill="#ffffff" /><path d={`M908 ${y - 3}h11v6h-11z`} className="f" fill="#ffffff" /></g>)}</It>,
      <It id="poussette">{f('M926 500Q930 452 968 456L972 500Z', C.sea)}{f('M918 500H990Q986 532 958 532Q928 532 918 500Z', C.sun)}<circle cx="950" cy="492" r="10" className="f" fill={CAST.mina.skin} /><path d="M945 492q2 2 4 0M952 492q2 2 4 0M990 500L1004 474M936 530L950 552M976 528L952 552" className="o" /><circle cx="936" cy={Y - 6} r="11" className="f" fill={C.stone} /><circle cx="976" cy={Y - 6} r="11" className="f" fill={C.stone} /></It>,
      <It id="pourboire">{[[694, 0], [686, -4], [676, 0]].map(([x, d], i) => <g key={x}><ellipse cx={x} cy={Y - 98 + d} rx="7.4" ry="3.2" className="f" fill={i === 1 ? C.stone : C.sun} /></g>)}</It>,
    ),
    <Pigeon x={A && !L ? 596 : 420} y={Y + 8} s={1.4} flip />,
  );
};
