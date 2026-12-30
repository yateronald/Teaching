// The pictures that open the chapters, and the street of the story. Flat
// colours and few of them, like a print in two or three passes of ink.
import type { ReactNode } from 'react';
import type { TenseId } from '../tenses';
import { ticks } from '../../art/geometry';
import { BLUE, Clock, Flakes, GOLD, Houses, INK, LIGHT, NIGHT, PAPER, RED, SNOW } from './kit';
import { Envelope, LastTrain, OldTable, OutCandle } from './PlatesBefore';
import { Bouquet, Courtyard, Noon, OtherTrain, Workbench } from './PlatesAfter';

/** The shop at eight in the morning. */
function Morning() {
  const shelf = (y: number) => <path d={`M31 ${y}H139`} stroke="#6b3b1a" strokeWidth="2.4" />;
  return (
    <>
      <rect width="240" height="300" fill="#f3d9a0" />
      <path d={ticks(196, 62, 36, 260, 72)} stroke="#eac274" strokeWidth="2.2" />
      <circle cx="196" cy="62" r="28" fill="#e2582f" />
      <path d="M0 122L22 96H70L84 112H130L150 84H206L240 118V300H0Z" fill="#c98d56" opacity=".55" />
      <rect x="14" y="92" width="212" height="180" fill={RED} />
      <rect x="14" y="92" width="212" height="180" fill="none" stroke="#6d0f1b" strokeWidth="2" />
      <rect x="22" y="100" width="196" height="24" fill="#7c1420" />
      <text x="120" y="117" textAnchor="middle" className="bk-cover-serif" fontSize="15" fill={LIGHT} letterSpacing="1.6">VASSEUR · HORLOGER</text>
      <path d={`M18 128H222L230 148H10Z`} fill={PAPER} />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${18 + i * 25.5 + 12.7} 128h12.75L${10 + (i + 1) * 27.5} 148h-13.75Z`} fill="#1f3a78" />)}
      <rect x="26" y="156" width="118" height="92" fill="#2a1720" />
      <rect x="29" y="159" width="112" height="86" fill={LIGHT} />
      {shelf(196)}{shelf(236)}
      <Clock x={48} y={179} r={12} h={8} m={0} />
      <Clock x={78} y={182} r={10} h={3} m={20} rim={BLUE} />
      <Clock x={104} y={180} r={11.5} h={6} m={45} rim={RED} />
      <Clock x={129} y={184} r={8} h={10} m={10} />
      <path d="M38 234V211L49 202L60 211V234Z" fill="#7a4520" /><Clock x={49} y={217} r={7} h={1} m={35} />
      <path d="M71 234V206H91V234Z" fill={INK} /><Clock x={81} y={216} r={7} h={9} m={5} />
      <Clock x={106} y={223} r={9} h={4} m={50} rim={BLUE} />
      <path d="M121 234V209Q129 199 137 209V234Z" fill="#7a4520" /><Clock x={129} y={217} r={6} h={7} m={25} />
      <rect x="156" y="156" width="54" height="116" fill="#5c0c17" />
      <path d="M160 160H206V268H160Z" fill={LIGHT} />
      <path d="M160 160L184 168V276L160 268Z" fill="#1f3a78" /><path d="M164 170L180 175V222L164 219Z" fill="#f8e6b4" />
      <circle cx="180" cy="232" r="1.8" fill={GOLD} />
      <path d="M0 272H240V300H0Z" fill="#8d6a4c" />
      <path d="M160 272H206L226 300H152Z" fill="#f0cd84" opacity=".8" />
      <path d="M0 281H150M228 281H240M0 291H148M234 291H240M24 272V281M66 272V281M108 272V281M44 281V291M88 281V291M130 281V291M20 291V300M64 291V300M110 291V300" stroke="#6f5037" strokeWidth="1.1" />
    </>
  );
}

/** Ten to midnight: the steps in the snow, and the door. */
function Knock() {
  const print = (x: number, y: number, s: number, left: boolean) => (
    <g key={y} transform={`translate(${x} ${y}) scale(${left ? -s : s} ${s}) rotate(6)`} fill="#8ea3cc">
      <path d="M-4 -9C-5 -15 5 -15 5 -8C5 -3 3.4 0 .6 0C-2.4 0 -3.4 -4 -4 -9Z" /><path d="M-2.6 3C-2.6 1.6 3.4 1.6 3.4 3.4C3.4 7.6 -2.2 7.8 -2.6 3Z" />
    </g>
  );
  return (
    <>
      <rect width="240" height="300" fill={NIGHT} />
      <path d="M0 0H240V196H0Z" fill="#243b74" />
      <path d="M0 20H240M0 44H240M0 68H240M0 92H240M0 116H240M0 140H240M0 164H240M0 188H240M30 0V20M96 0V20M164 0V20M220 0V20M12 20V44M212 20V44M40 44V68M204 44V68M16 68V92M222 68V92M44 92V116M200 92V116M14 116V140M218 116V140M40 140V164M204 140V164M18 164V188M224 164V188" stroke="#1b2e5d" strokeWidth="1.6" />
      <path d="M58 196V76A62 62 0 0 1 182 76V196Z" fill="#101d40" />
      <path d="M68 196V78A52 52 0 0 1 172 78V196Z" fill={GOLD} />
      <path d={ticks(120, 78, 12, 50, 28, i => i > 7 && i < 21)} stroke="#a5681c" strokeWidth="1.8" />
      <path d="M68 78H172" stroke="#101d40" strokeWidth="4" />
      <path d="M74 84H166V196H74Z" fill={RED} />
      <path d="M120 84V196M82 92H113V132H82ZM127 92H158V132H127ZM82 142H113V188H82ZM127 142H158V188H127Z" fill="none" stroke="#6d0f1b" strokeWidth="2.2" />
      <circle cx="142" cy="138" r="7.5" fill="none" stroke={LIGHT} strokeWidth="2.6" /><circle cx="142" cy="130" r="3" fill={LIGHT} />
      <circle cx="126" cy="139" r="2.2" fill={LIGHT} />
      <path d="M50 196H190V206H50Z" fill={SNOW} /><path d="M42 206H198V217H42Z" fill="#dfe3e8" />
      <path d="M0 214Q60 204 120 212T240 210V300H0Z" fill={SNOW} />
      <path d="M68 196L172 196L198 236H40Z" fill={LIGHT} opacity=".34" />
      {[[98, 288, 1.15], [128, 272, 1.05], [104, 256, 0.95], [129, 242, 0.84], [109, 230, 0.74], [128, 220, 0.64]].map(([x, y, s], i) => print(x, y, s, i % 2 === 0))}
      <Flakes w={240} h={200} n={46} seed={11} />
    </>
  );
}

/** The street, that night: nothing moves but the snow. */
function Winter() {
  return (
    <>
      <rect width="240" height="300" fill={NIGHT} />
      <circle cx="176" cy="52" r="22" fill={SNOW} opacity=".92" /><circle cx="168" cy="47" r="20" fill={NIGHT} />
      <Houses base={214} fill="#2a427d" lit="#e9c36c" seed={5} row={[[-8, 44, 128, 22], [34, 50, 108, 26], [82, 40, 132, 18], [120, 52, 112, 26], [170, 38, 134, 18], [206, 46, 118, 24]]} />
      <Houses base={246} fill="#101d40" lit={LIGHT} seed={23} row={[[-14, 60, 132, 34], [44, 40, 166, 22], [158, 40, 160, 24], [196, 62, 122, 36]]} />
      <path d="M0 238Q70 224 122 232T240 230V300H0Z" fill={SNOW} />
      <path d="M96 300Q108 262 121 233H128Q138 264 158 300Z" fill="#d5dbe6" />
      <path d="M92 252h52l26 48H60Z" fill={LIGHT} opacity=".3" />
      <circle cx="118" cy="150" r="44" fill={LIGHT} opacity=".16" /><circle cx="118" cy="150" r="25" fill={LIGHT} opacity=".28" />
      <path d="M116 258V162H120V258ZM108 258H128V262H108Z" fill="#0b142d" /><path d="M109 140H127L123 161H113Z" fill={LIGHT} /><path d="M107 140L118 130L129 140Z" fill="#0b142d" /><path d="M109 140L113 161H123L127 140" fill="none" stroke="#0b142d" strokeWidth="1.6" />
      <Flakes w={240} h={300} n={110} seed={3} />
    </>
  );
}

/** The line to Besançon, very early. */
function Rails() {
  const sleepers = Array.from({ length: 13 }, (_, i) => { const t = (i / 12) ** 2.1; return 186 + t * 122; });
  return (
    <>
      <rect width="240" height="300" fill="#f0b25c" />
      <path d="M0 0H240V60H0Z" fill="#2b4a8f" /><path d="M0 60H240V98H0Z" fill="#7d6fa0" /><path d="M0 98H240V132H0Z" fill="#d9825f" />
      <path d={ticks(120, 170, 62, 300, 56, i => i > 15 && i < 41)} stroke="#f9dd9c" strokeWidth="2.6" opacity=".75" />
      <circle cx="120" cy="170" r="52" fill="#f8e3ad" /><circle cx="120" cy="170" r="42" fill="#dd4a2c" />
      <path d="M0 160L34 138L62 156L92 144L120 172L156 146L184 160L212 136L240 156V200H0Z" fill="#32508f" />
      <path d="M178 158V142H183V136H188V142H200V132H204V142H212V160Z" fill="#1f3568" />
      <path d="M0 178Q58 164 120 182T240 176V300H0Z" fill="#1d5c55" /><path d="M0 206Q50 192 104 186L60 300H0Z" fill="#17463f" /><path d="M240 204Q190 190 136 186L180 300H240Z" fill="#17463f" />
      <path d="M114 184H126L206 300H34Z" fill="#c9a26b" />
      {sleepers.map(y => { const k = (y - 184) / 116; const half = 5 + k * 74; return <rect key={y} x={120 - half} y={y} width={half * 2} height={1.4 + k * 7} fill="#5d3a1e" />; })}
      <path d="M117.4 184H118.6L76 300H64ZM121.4 184H122.6L176 300H164Z" fill={INK} /><path d="M118.2 184L70 300M121.8 184L170 300" stroke="#e9eef8" strokeWidth="1" />
      <path d="M205 276V196H209V276Z" fill={INK} /><rect x="198" y="176" width="18" height="30" rx="8" fill={INK} /><circle cx="207" cy="185" r="4.6" fill="#51c08a" /><circle cx="207" cy="197" r="4.6" fill="#3b2230" />
    </>
  );
}

const PLATES: Record<TenseId | 'midi', () => ReactNode> = {
  present: Morning, 'passe-recent': Envelope, 'passe-compose': Knock, imparfait: Winter, 'plus-que-parfait': LastTrain,
  'passe-simple': OldTable, 'passe-anterieur': OutCandle, 'futur-proche': Workbench, 'futur-simple': Rails, 'futur-anterieur': Courtyard,
  conditionnel: OtherTrain, subjonctif: Bouquet, midi: Noon,
};

export function Plate({ tense }: { tense: TenseId | 'midi' }) {
  const Picture = PLATES[tense];
  return (
    <svg className="bk-plate-art" viewBox="0 0 240 300" aria-hidden="true">
      <Picture />
      <g stroke="#14244b" strokeWidth=".5" opacity=".07">{Array.from({ length: 100 }, (_, i) => <path key={i} d={`M0 ${i * 3 + 0.5}H240`} />)}</g>
    </svg>
  );
}

export interface StreetState { snow: boolean; lamp: boolean; clocks: boolean; visitor: boolean; door: boolean; stopped: boolean }

/** The street of the story, alive: what the imparfait paints, what the passé composé makes happen. */
export function Street({ snow, lamp, clocks, visitor, door, stopped }: StreetState) {
  const tick = clocks ? ' is-on' : '';
  return (
    <svg className="bk-street" viewBox="0 12 320 160" aria-hidden="true">
      <rect width="320" height="178" fill={NIGHT} />
      <circle cx="278" cy="28" r="13" fill={SNOW} opacity=".9" /><circle cx="273" cy="25" r="12" fill={NIGHT} />
      <Houses base={142} fill="#2a427d" lit="#ffffff22" seed={9} row={[[-10, 54, 62, 22], [42, 46, 74, 16], [246, 44, 70, 18], [288, 44, 58, 22]]} />
      <path d="M86 146V52L100 30H236L250 52V146Z" fill="#101d40" /><path d="M94 60H242V74H94Z" fill={RED} />
      <text x="168" y="70.5" textAnchor="middle" className="bk-cover-serif" fontSize="9.4" fill={LIGHT} letterSpacing="1.2">VASSEUR · HORLOGER</text>
      {[106, 140, 180, 214].map(x => <rect key={x} x={x} y="38" width="13" height="15" fill="#ffffff14" />)}
      {/* The window, its lamp and its clocks */}
      <rect x="98" y="80" width="82" height="54" fill="#0a1330" /><rect x="101" y="83" width="76" height="48" fill="#22345f" />
      <rect className={`bk-lit${lamp ? ' is-on' : ''}`} x="101" y="83" width="76" height="48" fill={LIGHT} />
      <path className={`bk-lit${lamp ? ' is-on' : ''}`} d="M101 134H177L204 170H66Z" fill={LIGHT} fillOpacity=".34" />
      {[[116, 98], [139, 95], [162, 98]].map(([x, y], i) => (
        <g key={x}>
          <rect x={x - 8} y={y - 10} width="16" height="34" fill={i === 1 ? '#6d0f1b' : '#5a3216'} />
          <Clock x={x} y={y} r={5.6} h={i === 1 ? 11 : 4 + i * 3} m={i === 1 ? 50 : 12 + i * 17} />
          <g className={`bk-pendulum${i === 1 && stopped ? '' : tick}`} style={{ transformOrigin: `${x}px ${y + 8}px`, animationDelay: `${i * -0.35}s` }}>
            <path d={`M${x} ${y + 8}V${y + 17}`} stroke={GOLD} strokeWidth="1.2" /><circle cx={x} cy={y + 19} r="2.6" fill={GOLD} />
          </g>
        </g>
      ))}
      {/* The door */}
      <rect x="194" y="78" width="42" height="68" fill="#0a1330" /><rect x="197" y="81" width="36" height="65" fill={door ? LIGHT : '#0a1330'} />
      <path className="bk-door-light" d="M197 146H233L262 176H178Z" fill={LIGHT} opacity={door ? 0.5 : 0} />
      <g className={`bk-door${door ? ' is-open' : ''}`} style={{ transformOrigin: '197px 112px' }}>
        <rect x="197" y="81" width="36" height="65" fill={RED} /><path d="M202 87H228V108H202ZM202 114H228V140H202Z" fill="none" stroke="#6d0f1b" strokeWidth="1.6" /><circle cx="228" cy="112" r="1.8" fill={LIGHT} />
      </g>
      <path d="M0 146Q90 138 170 145T320 142V178H0Z" fill={SNOW} fillOpacity=".94" />
      {/* The visitor, in her blue coat */}
      <g className={`bk-visitor${visitor ? ' is-here' : ''}`}>
        <path d="M246 160C246 138 249 128 255 127C261 128 265 138 266 160Z" fill={BLUE} /><circle cx="255" cy="121" r="5.4" fill="#e8b98f" /><path d="M249 121A6.4 6.4 0 0 1 261.6 120C260 116.6 258 115.4 255 115.2C251.6 115.4 249.6 117.4 249 121Z" fill="#4a2716" />
        <path d="M249 134L237.5 128" stroke={BLUE} strokeWidth="4" strokeLinecap="round" /><path d="M250 160V166M261 160V166" stroke="#0b142d" strokeWidth="3" />
        <path className="bk-knock" d="M232 119L227 115M231 126H225M232 133L228 137" stroke={LIGHT} strokeWidth="1.8" strokeLinecap="round" />
      </g>
      <g className={`bk-snowfall${snow ? ' is-on' : ''}`}><Flakes w={320} h={178} n={70} seed={7} /><g transform="translate(0 -178)"><Flakes w={320} h={178} n={70} seed={7} /></g></g>
    </svg>
  );
}
