// Room number 12. What is broken in it can be repaired, one thing after the other.
import { dark, P } from './ink';
import { Person } from './people';

export type Broken = 'lampe' | 'robinet' | 'clim' | 'serviette' | 'volet' | 'tele' | 'oreiller' | 'drap';
/** 300 by 250. `broken`: what does not work yet; `people`: Joseph is there. */
export const Chambre = ({ broken = [], people = true }: { broken?: Broken[]; people?: boolean }) => {
  const off = (b: Broken) => broken.includes(b);
  return (
    <svg viewBox="0 0 300 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M0 0H300V250H0Z" fill="#f3d9b4" /><path d="M0 0H300V10H0Z" fill="#e3c295" /><path d="M0 186H300V250H0Z" fill={P.wood} /><path d="M0 186H300V190H0Z" fill={P.woodD} /><path d="M0 206H212M0 230H212M60 190V206M140 190V206M30 206V230M110 206V230M180 206V230" stroke={dark(P.wood, 0.16)} strokeWidth="1.600" />
      {/* the window on the sea, and its shutters */}
      <path d="M26 34H84V134H26Z" fill={P.white} /><path d="M31 39H79V129H31Z" fill="#a9dbe2" /><path d="M31 84H79V112H31Z" fill={P.sea} /><path d="M31 112H79V129H31Z" fill={P.cream} /><path d="M44 104l9 -16v16Z" fill={P.white} /><path d="M40 104h20l-4 5h-12Z" fill={P.red} /><circle cx="66" cy="54" r="7" fill={P.sun} /><path d="M53 39H57V129H53Z" fill={P.white} />
      {off('volet') ? <g transform="rotate(-13 86 134) translate(-30 2)"><path d="M56 34H84V134H56Z" fill={P.lagoon} /><path d={Array.from({ length: 9 }, (_, i) => `M60 ${44 + i * 10}H80`).join('')} stroke={dark(P.lagoon)} strokeWidth="3" /></g> : <g><path d="M86 34H110V134H86Z" fill={P.lagoon} /><path d={Array.from({ length: 9 }, (_, i) => `M90 ${44 + i * 10}H106`).join('')} stroke={dark(P.lagoon)} strokeWidth="3" /></g>}
      <path d="M0 34H24V134H0Z" fill={P.lagoon} /><path d={Array.from({ length: 9 }, (_, i) => `M0 ${44 + i * 10}H20`).join('')} stroke={dark(P.lagoon)} strokeWidth="3" />
      {/* the television on its chest */}
      <path d="M10 160H78V206H10Z" fill={P.woodD} /><path d="M14 166H42V182H14ZM46 166H74V182H46ZM14 186H42V202H14ZM46 186H74V202H46Z" fill={P.wood} /><path d="M26 173h5M58 173h5M26 193h5M58 193h5" stroke={P.sun} strokeWidth="3" /><path d="M16 122H72V156H16Z" fill={P.ink} /><path d="M40 156H48V160H40Z" fill={P.ink} />
      {off('tele') ? <><path d="M20 126H68V152H20Z" fill={P.slate} /><path d="M24 130h6M34 130h3M42 130h8M55 130h4M20 135h5M30 135h8M44 135h3M52 135h9M23 140h9M38 140h4M47 140h6M58 140h6M20 145h4M29 145h6M41 145h9M55 145h3M25 150h7M37 150h3M46 150h8M60 150h5" stroke={P.white} strokeWidth="2.200" /></> : <><path d="M20 126H68V152H20Z" fill={P.sea} /><path d="M20 152L36 136L46 144L56 134L68 146V152Z" fill={P.leaf} /><circle cx="58" cy="132" r="3" fill={P.sun} /></>}
      {/* the air conditioning */}
      <g className={off('clim') ? 'vy-shake' : undefined}><path d="M122 20H190V44Q190 48 186 48H126Q122 48 122 44Z" fill={P.white} /><path d="M128 39H184V43H128Z" fill={P.slate} /><circle cx="182" cy="27" r="2.200" fill={off('clim') ? P.red : P.leaf} /></g>
      {off('clim') ? <><path d="M136 56l4 7l-5 4l4 7M156 56l4 7l-5 4l4 7M176 56l4 7l-5 4l4 7" stroke={P.slate} strokeWidth="2.600" fill="none" /><path d="M150 72q-4 8 0 10t0 -10Z" fill={P.sea} /></> : <path d="M136 55q-4 6 0 11M156 55q-4 6 0 11M176 55q-4 6 0 11" stroke={P.lagoon} strokeWidth="3" fill="none" strokeLinecap="round" />}
      {/* the bed */}
      <path d="M112 100Q112 92 120 92H194Q202 92 202 100V166H112Z" fill={P.woodD} /><path d="M118 98H196V160H118Z" fill={P.wood} />
      <path d="M108 150H206V210H108Z" fill={P.white} /><path d={off('oreiller') ? 'M122 132Q138 128 154 132V152Q138 156 122 152Z' : 'M118 132Q136 128 154 132V152Q136 156 118 152ZM160 132Q178 128 196 132V152Q178 156 160 152Z'} fill="#fff" /><path d={off('oreiller') ? 'M122 132Q126 142 122 152L130 153Q134 142 130 131Z' : 'M118 132Q122 142 118 152L126 153Q130 142 126 131ZM160 132Q164 142 160 152L168 153Q172 142 168 131Z'} fill={P.stone} />
      <path d="M104 164H210V228H104Z" fill={P.red} /><path d="M104 164H210V174H104Z" fill="#fff" /><path d="M104 164H122V228H104Z" fill={dark(P.red)} /><path d="M104 174H122V164H104Z" fill={P.stone} /><path d="M104 214H210V220H104Z" fill={P.sun} />
      {off('drap') && <path d="M150 164Q160 160 172 165Q184 163 182 172Q176 182 164 178Q150 182 146 173Q144 166 150 164Z" fill={P.woodD} opacity=".72" />}
      {/* the bedside lamp */}
      <path d="M80 152H102V206H80Z" fill={P.woodD} /><path d="M84 160H98V174H84Z" fill={P.wood} />{!off('lampe') && <path d="M91 118L60 152H122Z" fill={P.sun} opacity=".4" />}<path d="M84 116H98L103 134H79Z" fill={off('lampe') ? P.slate : P.sun} /><path d="M89 134H93V149H89ZM84 148H98V152H84Z" fill={P.ink} />
      {/* the bathroom */}
      <path d="M214 0H300V250H214Z" fill="#cfe5ea" /><path d={Array.from({ length: 9 }, (_, i) => `M218 ${20 + i * 22}H300`).join('') + [240, 262, 284].map(x => `M${x} 0V206`).join('')} stroke="#fff" strokeWidth="1.600" /><path d="M214 206H300V250H214Z" fill={P.slate} /><path d="M208 0H218V250H208Z" fill="#fffdf6" />
      <path d="M236 48H288V104H236Z" fill={P.sun} /><path d="M240 52H284V100H240Z" fill="#a9dbe2" /><path d="M240 52H264L240 88Z" fill={P.white} opacity=".7" />
      <path d="M230 132H294Q292 156 274 156H250Q232 156 230 132Z" fill={P.white} /><path d="M230 132H294L293 139H231Z" fill={P.stone} /><path d="M255 156H269L267 206H257Z" fill={P.stone} /><path d="M259 112H265V132H259ZM259 112H276V118H259Z" fill={P.slate} /><path d="M254 107H270V112H254Z" fill={P.red} />{off('robinet') && <g className="vy-drip"><path d="M273 121q-4 7 0 9q4 -2 0 -9ZM273 133q-4 7 0 9q4 -2 0 -9Z" fill={P.sea} /></g>}{off('robinet') && <ellipse cx="256" cy="212" rx="30" ry="6" fill={P.sea} />}
      <path d="M226 170H252" stroke={P.ink} strokeWidth="3.600" />{off('serviette') ? null : <><path d="M228 168H249V204H228Z" fill={P.orange} /><path d="M228 168H234V204H228Z" fill={dark(P.orange)} /><path d="M228 192H249V195H228Z" fill={P.cream} /></>}
      {people && <g transform="translate(192 252) scale(1)"><Person who="joseph" mood="oh" arm={[30, 120]} far={[-10, 6]} hat={null} hold={<g transform="rotate(12)"><circle cx="0" cy="-2" r="4.600" fill="none" stroke={P.sun} strokeWidth="2.600" /><path d="M1 3L10 16L13 14L4 1Z" fill={P.sun} /></g>} /></g>}
    </svg>
  );
};
