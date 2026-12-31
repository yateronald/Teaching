// Chapter 7: Nadia’s surgery. The giraffe has a sore throat, all of it.
import { A, C, F, L, Rays, Tube, Ty, X } from '../ink';
import { C07, Giraffe, Heart, Liver } from '../cards/c07';
import { Floor, Wall } from '../kit';
import { Person, VERNET } from '../people';
import { Worm } from '../worm';

export const SPOTS07: Record<string, [number, number, number, number]> = { a: [172, 98, 48, 104], b: [240, 14, 56, 40], c: [42, 48, 34, 38], d: [12, 86, 40, 36], e: [250, 70, 44, 58], f: [2, 224, 78, 62] };
export function S07() {
  return (
    <>
      <Wall f="gl" p="dw" /><F d="M-200 164H520V240H-200Z" f="w" /><F d="M-200 164H520V240H-200Z" p="ck" /><L d="M-200 164H520" /><Floor y={238} f="bl" p="ck" />
      {/* The chart of the body */}
      <X d="M4 24H84V138H4Z" f="w" /><X d="M0 20H88V27H0ZM0 135H88V142H0Z" f="o" /><L w={1.6} d="M20 20L44 6L68 20" /><C x={44} y={5} r={2} f="k" />
      <X d="M34 34Q34 44 30 48Q12 52 12 70V132H76V70Q76 52 58 48Q54 44 54 34Z" f="s1" w={1.1} /><L w={1} d="M44 58V126M36 70Q28 66 22 72M52 70Q60 66 66 72M36 78Q28 74 22 80M52 94Q60 92 66 96" /><A x={58} y={68} s={0.5}><Heart /></A><A x={33} y={102} s={0.56}><Liver /></A>
      {/* The price of the visit */}
      <L w={1.4} d="M246 20L268 8L290 20" /><X d="M242 20H294V50H242Z" f="y" /><Ty x={268} y={42} s={19}>30 €</Ty>
      {/* The shelf */}
      <X d="M244 124H306V130H244Z" f="o" /><X d="M262 104H288L284 124H266Z" f="r" p="dw" /><X d="M259 100H291V107H259Z" f="r" /><L w={3} l="gd" d="M275 100Q276 90 273 82" /><X d="M273 84Q256 86 252 70Q270 66 273 84ZM274 88Q276 70 296 72Q294 90 274 88Z" f="g" />
      {/* The patient */}
      <X d="M150 246H300V258H150Z" f="w" /><X d="M150 246H300V252H150Z" f="r" /><X d="M160 258H168V290H160ZM282 258H290V290H282Z" f="s" />
      <X d="M282 206Q296 214 292 236L288 234Q290 218 278 212Z" f="y" /><X d="M288 232L296 244L284 242Z" f="od" />
      <X d="M178 246Q168 214 186 194Q214 178 250 190Q286 196 288 232Q288 242 280 246Z" f="y" />{[[206, 206, 10], [232, 202, 9], [258, 210, 10], [216, 230, 11], [244, 228, 9], [270, 232, 8], [190, 228, 7]].map(([x, y, r], i) => <X key={i} d={`M${x - r} ${y - r * 0.6}L${x} ${y - r}L${x + r} ${y - r * 0.4}L${x + r * 0.7} ${y + r * 0.8}L${x - r * 0.6} ${y + r}Z`} f="o" w={1} />)}<F d="M250 190Q286 196 288 232Q288 242 280 246H256Q276 224 250 190Z" p="h" />
      <X d="M184 236Q180 262 184 278H200Q200 258 204 240ZM214 238Q212 262 216 278H232Q230 258 236 240Z" f="y" /><X d="M182 276H202V286H180ZM214 276H234V286H212Z" f="od" />
      <A x={194} y={196} s={1.5}><Giraffe long={8} eyes="shut" /></A>
      <X d="M176 150Q196 162 218 148L221 170Q198 184 176 170Z" f="r" p="st" /><X d="M180 168L196 172L192 212L176 208Z" f="r" p="st" /><L w={1.6} d="M178 208L176 216M183 209L182 217M188 211L187 218" />
      <Rays x={166} y={148} r1={4} r2={11} n={5} from={-130} to={-20} l="r" w={2} /><Rays x={228} y={146} r1={4} r2={11} n={5} from={20} to={130} l="r" w={2} />
      {/* Nadia, on her box */}
      <X d="M74 262H146V292H74Z" f="o" p="hz" /><X d="M70 258H150V266H70Z" f="o" /><X d="M88 250H106V258H86ZM114 250H134V258H112Z" f="r" />
      <Tube d="M98 226V252M122 226V252" w={11} f="b" cap="butt" />
      <X d="M76 238Q72 186 82 168H140Q150 190 146 238Z" f="w" /><L d="M111 178V238" /><X d="M86 208H102V222H86ZM120 208H136V222H120Z" f="w" w={1} /><F d="M128 168H140Q150 190 146 238H134Q140 200 128 168Z" p="h" /><L w={2} l="r" d="M124 204V210M128 204V210" />
      <A x={110} y={122} s={1.14}><Person face={{ ...VERNET.nadia.face, eyes: 'up', mouth: 'smile' }} top={{ f: 'w', neck: 'v', f2: 'y' }} /></A>
      <Tube d="M86 162Q72 184 88 200" w={16} f="w" /><C x={91} y={203} r={7} f="s3" /><Tube d="M136 162Q150 178 166 176" w={16} f="w" /><C x={170} y={175} r={7} f="s3" />
      <L w={3.2} d="M98 146Q96 172 116 184T158 186Q176 184 180 180" /><L w={3.2} d="M126 146Q132 168 120 184" /><C x={183} y={179} r={5.4} f="s" />
      {/* The doctor’s trunk, and the next patient */}
      <A x={-2} y={210} s={0.84}><C07.trunk /></A>
      <A x={256} y={293} s={1.24}><Worm eyes="wide" /></A>
    </>
  );
}
