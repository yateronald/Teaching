// The twelve posters that open the chapters: Montréal, one month after the other. The
// picture is 300 by 320; the title is printed under it.
import { memo } from 'react';
import { Awning, Balcony, Box, Brick, Cloud, Door, Lamp, Leaves, P, Pane, Pot, Rain, Skyline, Snow, Stair, Tree } from './kit';
import { Bust, Person } from './people';

const Sheet = ({ children, sky }: { children: React.ReactNode; sky: string }) => <svg viewBox="0 0 300 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M-60 -60H360V340H-60Z" fill={sky} />{children}</svg>;
const at = (x: number, y: number, s = 1, flip = false) => `translate(${x} ${y}) scale(${flip ? -s : s} ${s})`;

/** The house of the story: three floors, and the staircase outside. */
export function House({ x, y, lit = [], snow, door = P.teal }: { x: number; y: number; lit?: number[]; snow?: boolean; door?: string }) {
  const on = (i: number) => lit.includes(i);
  return (
    <g transform={`translate(${x} ${y})`}>
      <Brick x={0} y={-206} w={150} h={206} />
      <path d="M-6 -206H156V-214H-6Z" fill={P.cream} /><path d="M-3 -214L4 -226H146L153 -214Z" fill={P.brickD} />{snow && <path d="M-7 -213Q30 -220 74 -215T157 -213V-219Q110 -229 74 -227T-7 -219Z" fill="#fff" />}
      <path d="M0 -72H150M0 -140H150" stroke={P.cream} strokeWidth="2.5" opacity=".8" />
      <Pane x={18} y={-196} lit={on(0)} /><Pane x={62} y={-196} lit={on(1)} /><Pane x={108} y={-196} lit={on(2)} />
      <Pane x={16} y={-130} w={30} h={40} lit={on(3)} /><Pane x={116} y={-130} w={20} h={40} lit={on(4)} /><Door x={70} y={-124} h={52} fill={door} glow={on(5)} />
      <Pane x={16} y={-58} w={34} h={38} lit={on(6)} /><Door x={114} y={-54} h={54} fill={P.forest} glow={on(7)} />
      <path d="M-2 0H152V-5H-2Z" fill={P.stoneD} />
      <Balcony x={58} y={-72} w={92} snow={snow} />
    </g>
  );
}

export const Janvier = memo(function Janvier() {
  return (
    <Sheet sky={P.night}>
      <circle cx="244" cy="42" r="17" fill={P.cream} /><g fill="#fff" opacity=".8">{[[30, 30], [70, 18], [120, 40], [180, 22], [212, 74], [286, 96], [16, 84]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.2" />)}</g>
      <Skyline y={262} hill="#2d4677" tower="#33507f" lit={P.lamp} x={40} />
      <House x={24} y={272} lit={[3, 6, 5]} snow />
      <Stair x={190} y={272} w={-56} h={74} ink={P.ink} snow />
      <path d="M-60 264Q40 256 130 268T360 258V340H-60Z" fill={P.snow} /><path d="M-60 296Q80 280 180 294T360 288V340H-60Z" fill={P.ice} />
      <Lamp x={272} y={286} h={98} on /><Tree x={14} y={276} s={0.9} look="bare" />
      <g transform={at(214, 304, 0.86, true)}><Person who="nadia" legs="walk" right={[16, 10]} left={[-30, 10]} boots={P.ink} mood="smile" turn={1} hold={<g><path d="M-4 -2Q0 -9 4 -2" stroke={P.ink} strokeWidth="2.5" fill="none" /><path d="M-19 0H19V33H-19Z" fill={P.brick} /><path d="M-19 8H19M-10 0V33M10 0V33" stroke={P.brickD} strokeWidth="2" /></g>} /></g>
      <Snow />
    </Sheet>
  );
});

export const Fevrier = memo(function Fevrier() {
  return (
    <Sheet sky="#8fb4c9">
      <Brick x={-60} y={-60} w={420} h={340} fill="#7d8aa0" line="#69768d" seed={9} />
      <path d="M20 66H214V262H20Z" fill={P.ink} /><path d="M28 74H206V254H28Z" fill="#f3dfb6" /><path d="M28 74H206V120H28Z" fill={P.lamp} opacity=".5" />
      <Awning x={12} y={48} w={210} h={24} a={P.red} n={11} />
      <text x="117" y="38" textAnchor="middle" className="mt-poster" fontSize="20" fill={P.paper}>TOUT POUR L’HIVER</text>
      <g transform="translate(76 250)"><path d="M-2 0V-40H2V0ZM-16 0H16V-4H-16Z" fill={P.woodD} /><path d="M-23 -128Q0 -142 23 -128L30 -40Q0 -32 -30 -40Z" fill={P.red} /><path d="M-23 -128L-38 -78L-27 -74L-18 -104ZM23 -128L38 -78L27 -74L18 -104Z" fill="#a92f22" /><path d="M0 -132V-37" stroke="#8c241a" strokeWidth="1.5" /><g fill={P.gold}>{[-112, -92, -72].map(y => <circle key={y} cx="5" cy={y} r="2.2" />)}</g><path d="M-14 -138Q0 -128 14 -138L13 -126Q0 -118 -13 -126Z" fill={P.paper} /><path d="M12 -50L34 -44L30 -28L10 -34Z" fill={P.paper} /><text x="22" y="-36" textAnchor="middle" className="mt-hand" fontSize="13" fill={P.ink} transform="rotate(14 22 -36)">89 $</text></g>
      <g transform="translate(160 250)"><path d="M-30 0H30V-46H-30Z" fill={P.wood} /><path d="M-30 -46H30V-41H-30Z" fill={P.woodD} /><g transform="translate(-14 -46)"><path d="M-12 0Q-13 -20 0 -21Q13 -20 12 0Z" fill={P.teal} /><path d="M-13 0H13V-7H-13Z" fill={P.paper} /><circle cy="-23" r="4.5" fill={P.paper} /></g><path d="M8 -46V-68Q14 -73 19 -68L20 -57Q26 -58 24 -52L21 -46Z" fill={P.plum} /><path d="M-22 -100H22" stroke={P.woodD} strokeWidth="3" /><path d="M-14 -100V-62H-4V-100M6 -100V-70H16V-100" fill={P.gold} /><path d="M-14 -76H-4M-14 -70H-4M6 -84H16M6 -78H16" stroke={P.coral} strokeWidth="2.5" /></g>
      <path d="M28 74L78 74L28 160Z" fill="#fff" opacity=".28" />
      <path d="M-60 262Q60 252 160 264T360 256V340H-60Z" fill={P.snow} /><path d="M-60 292Q70 276 190 292T360 286V340H-60Z" fill="#dbe8ee" />
      <g transform="translate(262 170)"><path d="M-12 -86H12V64H-12Z" fill={P.paper} /><path d="M-3 -74H3V44H-3Z" fill="#d6dcdf" /><path d="M-3 16H3V44H-3Z" fill={P.red} /><circle cy="48" r="9" fill={P.red} /><path d={[-70, -50, -30, -10, 10, 30].map(y => `M5 ${y}h5`).join('')} stroke={P.ink} strokeWidth="1.5" /><text x="0" y="82" textAnchor="middle" className="mt-poster" fontSize="19" fill={P.ink}>−20°</text></g>
      <g transform={at(206, 308, 0.92, true)}><Person who="nadia" legs="stand" coat="#c98b2a" left={[-24, 40]} right={[24, -40]} mood="cold" turn={1} boots={P.ink} /></g>
      <Snow />
    </Sheet>
  );
});

export const Mars = memo(function Mars() {
  return (
    <Sheet sky="#f0cf92">
      <path d="M-60 -60H360V40H-60Z" fill={P.forest} /><path d="M20 60H200V190H20Z" fill={P.cream} /><path d="M27 67H193V183H27Z" fill="#b9d3da" />
      <Skyline y={184} hill="#8fb0bd" tower="#7f9fae" x={-6} /><path d="M27 172Q80 164 193 174V183H27Z" fill="#fff" /><path d="M20 60H200V67H20ZM106 60H114V190H106Z" fill={P.cream} />
      <path d="M27 67h30L27 120Z" fill="#fff" opacity=".35" /><svg x="27" y="67" width="166" height="106"><Snow w={166} h={110} few /></svg>
      <text x="110" y="28" textAnchor="middle" className="mt-poster" fontSize="25" fill={P.lamp}>CAFÉ D’EMMA</text>
      <path d="M216 70H360V76H216ZM216 112H360V118H216Z" fill={P.woodD} />{[[226, P.teal], [243, P.coral], [260, P.paper], [277, P.gold]].map(([x, c]) => <path key={x as number} d={`M${x} 70V54h12V70Z`} fill={c as string} />)}{[[224, P.brick], [240, P.paper], [256, P.plum], [272, P.teal]].map(([x, c]) => <path key={x as number} d={`M${x} 112q-2 -12 6 -14q8 2 6 14Z`} fill={c as string} />)}
      {[64, 154, 244].map(x => <g key={x} transform={`translate(${x} -60)`}><path d="M0 100V108" stroke={P.ink} strokeWidth="1.5" /><path d="M-13 116Q-12 104 0 103Q12 104 13 116Z" fill={P.gold} /><circle cy="117" r="4.5" fill={P.paper} /></g>)}
      <g transform={at(236, 276, 1.02, true)}><Person who="emma" legs="none" right={[40, 86]} left={[-14, 30]} long={false} mood="smile" turn={1} hold={<g transform="translate(6 -4)"><path d="M-9 -8H9Q9 6 0 6T-9 -8Z" fill={P.paper} /><path d="M9 -6Q16 -5 9 2" stroke={P.paper} strokeWidth="2.5" fill="none" /><ellipse cy="-8" rx="9" ry="2.2" fill={P.woodD} /></g>} /></g>
      <path d="M-60 214H360V228H-60Z" fill={P.wood} /><path d="M-60 228H360V340H-60Z" fill={P.woodD} />{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${-40 + i * 32} 236V336`} stroke={P.ink} strokeWidth="1.5" opacity=".25" />)}
      <g transform="translate(166 214)"><path d="M-22 0H22L18 -5H-18Z" fill={P.paper} /><path d="M-17 -6Q-20 -20 -3 -21Q16 -22 18 -7Q8 -12 0 -12T-17 -6Z" fill="#d2832b" /><path d="M-9 -9Q-10 -17 -7 -20M1 -12Q0 -18 1 -21M10 -11Q11 -17 9 -20" stroke="#a65f17" strokeWidth="1.8" fill="none" /></g>
      <g transform={at(74, 318, 1.06)}><path d="M-13 0L-9 -56H9L13 0Z" fill="none" stroke={P.ink} strokeWidth="4" /><path d="M-17 -56H17V-62H-17Z" fill={P.ink} /><Person who="nadia" legs="none" right={[58, 100]} left={[-10, 20]} long={false} scarf={null} coat={P.teal} mood="talk" turn={1} /><path d="M-14 -62Q-16 -42 8 -44L30 -42L30 -14" stroke={P.night} strokeWidth="11" fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M24 -16H36V-8L43 -6V-2H24Z" fill={P.woodD} /></g>
    </Sheet>
  );
});

const Bus = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={at(x, y, s)}>
    <path d="M0 -10V-88Q0 -98 10 -98H172Q184 -98 186 -84L190 -40V-10Z" fill={P.dusk} /><path d="M0 -34H190V-26H0Z" fill={P.paper} />
    {[10, 42, 74, 106].map(i => <path key={i} d={`M${i} -86H${i + 27}V-48H${i}Z`} fill="#cfe2e8" />)}<path d="M140 -88H158V-12H140Z" fill="#cfe2e8" /><path d="M149 -88V-12" stroke={P.dusk} strokeWidth="2" /><path d="M165 -86H178L183 -48H165Z" fill="#cfe2e8" />
    <path d="M120 -108H168V-96H120Z" fill={P.ink} /><text x="144" y="-98.5" textAnchor="middle" className="mt-poster" fontSize="9.5" fill={P.lamp}>12 MARCHÉ</text>
    {[34, 158].map(i => <g key={i}><circle cx={i} cy="-9" r="13" fill={P.ink} /><circle cx={i} cy="-9" r="5.5" fill={P.steel} /></g>)}<path d="M184 -24h6v7h-6Z" fill={P.lamp} />
  </g>
);
export const Avril = memo(function Avril() {
  return (
    <Sheet sky="#bcd0d2">
      <Cloud x={56} y={40} s={1.3} fill="#dfe8e6" /><Cloud x={224} y={64} s={1.6} fill="#dfe8e6" />
      <Skyline y={206} hill="#7fa08c" tower="#94aab0" />
      <Brick x={-60} y={96} w={104} h={134} fill="#c06a4c" line="#9c4f36" /><Pane x={-2} y={110} w={24} h={36} /><Pane x={-2} y={168} w={24} h={36} /><path d="M-60 90H48V97H-60Z" fill={P.cream} />
      <path d="M-60 222H360V340H-60Z" fill="#6f7f8e" /><path d="M-60 262H360V340H-60Z" fill="#c3c5bd" /><path d="M-60 258H360V265H-60Z" fill="#e6e4d8" /><path d="M-30 240H20M54 240H104M138 240H188M222 240H272" stroke="#fff" strokeWidth="3" opacity=".6" />
      <Tree x={78} y={262} s={1.05} look="bud" /><Bus x={104} y={258} s={1.02} />
      <g transform="translate(66 300)" ><path d="M0 0V-92" stroke={P.ink} strokeWidth="3.5" /><path d="M-15 -116H15V-90H-15Z" fill={P.teal} rx="3" /><text y="-98" textAnchor="middle" className="mt-poster" fontSize="16" fill="#fff">12</text></g>
      <g fill="#fff" opacity=".35"><ellipse cx="206" cy="300" rx="40" ry="5" /><ellipse cx="30" cy="312" rx="30" ry="4" /></g>
      <g transform={at(134, 308, 0.96)}><Person who="nadia" right={[50, 150]} left={[-20, 40]} coat={P.gold} mood="talk" turn={1} boots={P.red} hold={<g><path d="M0 8V-52" stroke={P.ink} strokeWidth="2.5" /><path d="M-46 -48Q-40 -84 0 -86Q40 -84 46 -48Q38 -56 30 -48Q22 -56 15 -48Q8 -56 0 -48Q-8 -56 -15 -48Q-22 -56 -30 -48Q-38 -56 -46 -48Z" fill={P.red} /><path d="M0 -86Q-14 -70 -15 -48M0 -86Q14 -70 15 -48" stroke="#8c241a" strokeWidth="1.3" fill="none" /></g>} /></g>
      <Rain ink="#f3fbfb" />
    </Sheet>
  );
});

export const Mai = memo(function Mai() {
  const tulips = Array.from({ length: 25 }, (_, i) => [-26 + i * 14.5, 296 + ((i * 7) % 3) * 9, [P.red, P.gold, P.plum, P.coral][i % 4]] as const);
  return (
    <Sheet sky="#f7dba6">
      <circle cx="60" cy="96" r="34" fill="#fbf1d3" /><Cloud x={120} y={56} s={1.1} fill="#fff6df" /><Cloud x={276} y={100} s={1.2} fill="#fff6df" />
      <path d="M-60 196H360V250H-60Z" fill="#7fb0b8" /><path d="M-40 212h40M40 206h30M100 220h44M250 210h40M10 230h30M270 232h40" stroke="#fff" strokeWidth="2" opacity=".6" /><path d="M-60 200Q20 176 90 196T360 190V200Z" fill="#7d9c85" />
      <g transform="translate(212 252)"><path d="M-25 0V-150H25V0Z" fill={P.paper} /><path d="M-31 -150H31V-158H-31ZM-28 -198H28V-204H-28Z" fill={P.stone} /><path d="M-25 -158H25V-198H-25Z" fill={P.paper} /><path d="M-19 -204V-222H19V-204Z" fill={P.paper} /><path d="M-23 -222L0 -246L23 -222Z" fill={P.teal} /><path d="M0 -246V-258" stroke={P.ink} strokeWidth="2" /><circle cy="-178" r="17" fill="#fff" stroke={P.ink} strokeWidth="2.5" /><path d="M0 -178L-6.5 -170.5M0 -178V-191" stroke={P.ink} strokeWidth="2.6" strokeLinecap="round" /><path d="M-9 -30Q0 -44 9 -30V0H-9ZM-6 -92H6V-70H-6ZM-6 -130H6V-108H-6Z" fill={P.dusk} /><path d="M12 0V-150H25V0Z" fill="#000" opacity=".08" /></g>
      <path d="M-60 250H360V340H-60Z" fill="#e8d2a4" /><path d="M-60 280Q90 270 360 282V340H-60Z" fill={P.green} />
      <Tree x={24} y={262} s={1.1} look="bud" />
      <g transform={at(108, 288, 1.02)}><Person who="nadia" legs="run" long={false} coat={P.coral} scarf={null} right={[62, 128]} left={[-58, -10]} mood="oh" turn={1} boots={P.paper} hold={<g transform="rotate(24)"><path d="M-3 -10H8V7H-3Z" fill={P.ink} /></g>} front={<g><path d="M-14 -106L16 -62" stroke={P.woodD} strokeWidth="3" /><path d="M8 -72H30V-52H8Z" fill={P.wood} /></g>} /></g>
      {tulips.map(([x, y, c]) => <g key={x} transform={`translate(${x} ${y})`}><path d="M0 16V0M0 12Q-7 6 -7 0M0 13Q6 8 7 3" stroke={P.forest} strokeWidth="2" fill="none" /><path d="M-5 -9L-2.5 -5.5L0 -10L2.5 -5.5L5 -9V-2Q3 2 0 2T-5 -2Z" fill={c} /></g>)}
    </Sheet>
  );
});

export const Juin = memo(function Juin() {
  const bulbs = Array.from({ length: 11 }, (_, i) => [-6 + i * 31, 74 + 18 * Math.sin((i / 10) * Math.PI)] as const);
  const burst = (x: number, y: number, r: number, c: string) => <path d={Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * 6.283; return `M${(x + Math.cos(a) * r * 0.35).toFixed(1)} ${(y + Math.sin(a) * r * 0.35).toFixed(1)}L${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}`; }).join('')} stroke={c} strokeWidth="2.2" strokeLinecap="round" className="mt-burst" />;
  return (
    <Sheet sky="#2b4070">
      <path d="M-60 150H360V260H-60Z" fill="#4c5f8f" /><path d="M-60 188H360V260H-60Z" fill="#8a6c88" opacity=".55" />
      {burst(70, 46, 30, P.lamp)}{burst(196, 34, 24, '#8fc4e6')}{burst(262, 78, 18, P.rose)}
      <Skyline y={226} hill="#22345c" tower="#1f2f55" lit={P.lamp} />
      <path d={`M-20 70${bulbs.map(([x, y]) => `L${x} ${y}`).join('')}`} stroke={P.ink} strokeWidth="1.5" fill="none" />{bulbs.map(([x, y], i) => <g key={x}><circle cx={x} cy={y + 6} r="8" fill={P.lamp} opacity=".25" /><circle cx={x} cy={y + 5} r="3.8" fill={i % 2 ? P.lamp : '#fff'} /></g>)}
      <path d="M-60 222H360V340H-60Z" fill={P.woodD} /><path d="M-60 222H360V228H-60Z" fill={P.wood} /><Balcony x={-60} y={224} w={420} h={38} ink={P.ink} />
      <g transform={at(92, 318, 1.08)}><Person who="nadia" legs="none" long={false} coat={P.coral} scarf={null} right={[36, 96]} left={[-16, 24]} mood="smile" turn={1} hold={<g transform="translate(4 -4) rotate(-8)"><path d="M-13 -20H19V14H-13Z" fill="#fff" /><path d="M-10 -17H16V5H-10Z" fill="#a9cbd9" /><path d="M-10 5V-2Q3 -7 16 0V5Z" fill={P.green} /><circle cx="-3" cy="-5" r="3" fill="#6f4027" /><circle cx="3" cy="-7" r="3" fill="#935c3b" /><circle cx="9" cy="-4" r="2.6" fill="#6f4027" /></g>} /></g>
      <g transform={at(206, 318, 1.12, true)}><Person who="karim" legs="none" long={false} right={[30, 110]} left={[-14, 14]} mood="smile" turn={1} hold={<path d="M-5 -14H5L4 8H-4Z" fill={P.gold} opacity=".9" />} /></g>
      <path d="M-60 268H360V340H-60Z" fill={P.wood} /><path d="M-60 268H360V274H-60Z" fill="#fff" opacity=".25" /><g transform="translate(150 268)"><path d="M-24 0H24L18 -7H-18Z" fill={P.paper} /><g fill={P.red}><circle cx="-10" cy="-10" r="5" /><circle cx="0" cy="-11" r="5.5" /><circle cx="10" cy="-10" r="5" /><circle cx="-4" cy="-17" r="5" /><circle cx="5" cy="-17" r="5" /></g></g>
      <Pot x={268} y={268} s={1.3} /><Pot x={28} y={268} s={1.1} flower={P.gold} />
    </Sheet>
  );
});

export const Sofa = ({ fill = P.teal, dark = '#1f5e5c' }: { fill?: string; dark?: string }) => <g><path d="M-48 -8V-40Q-48 -50 -38 -50H38Q48 -50 48 -40V-8Z" fill={dark} /><path d="M-40 -26H-1V-8H-40ZM1 -26H40V-8H1Z" fill={fill} /><path d="M-56 -2V-28Q-56 -36 -48 -36T-40 -28V-8H40V-28Q40 -36 48 -36T56 -28V-2Z" fill={fill} /><path d="M-46 -2V5M46 -2V5" stroke={P.woodD} strokeWidth="5" /></g>;
export const Juillet = memo(function Juillet() {
  return (
    <Sheet sky="#f2b65f">
      <circle cx="246" cy="58" r="30" fill="#fbe3a4" /><Cloud x={196} y={98} s={1} fill="#f8d08c" />
      <House x={6} y={262} lit={[]} door={P.gold} />
      <path d="M-60 258H360V340H-60Z" fill="#d9b98c" /><path d="M-60 290H360V340H-60Z" fill="#8b8f93" /><path d="M-60 286H360V292H-60Z" fill={P.cream} />
      <Tree x={286} y={262} s={1.25} look="full" />
      <Stair x={196} y={262} w={-80} h={76} />
      <g transform="translate(196 304)"><path d="M0 -14V-104H92V-14Z" fill={P.paper} /><path d="M92 -14V-68H112L126 -42V-14Z" fill={P.red} /><path d="M98 -62H109L118 -42H98Z" fill="#cfe2e8" /><path d="M0 -14H126V-8H0Z" fill={P.ink} /><circle cx="26" cy="-6" r="13" fill={P.ink} /><circle cx="26" cy="-6" r="5" fill={P.steel} /><circle cx="104" cy="-6" r="13" fill={P.ink} /><circle cx="104" cy="-6" r="5" fill={P.steel} /><text x="46" y="-54" textAnchor="middle" className="mt-poster" fontSize="14" fill={P.red}>ON</text><text x="46" y="-38" textAnchor="middle" className="mt-poster" fontSize="14" fill={P.red}>DÉMÉNAGE</text></g>
      <g transform={at(48, 306, 0.98)}><Person who="karim" long={false} legs="walk" right={[62, 74]} left={[52, 84]} mood="oh" turn={1} /></g>
      <g transform="translate(118 252) rotate(-4)"><Sofa /></g>
      <g transform={at(188, 306, 0.94, true)}><Person who="emma" apron={null} long={false} legs="walk" coat={P.dusk} right={[60, 80]} left={[50, 88]} mood="smile" turn={1} /></g>
      <Box x={8} y={318} w={40} h={30} label="cuisine" /><Box x={14} y={288} w={30} h={22} label="livres" /><Pot x={70} y={318} s={1.1} />
    </Sheet>
  );
});

const Pile = ({ x, y, ink, dark, n = 4, r = 6 }: { x: number; y: number; ink: string; dark: string; n?: number; r?: number }) => <g>{Array.from({ length: n }, (_, row) => Array.from({ length: n + 1 - row }, (_, i) => <g key={`${row}.${i}`}><circle cx={x + (i - (n - row) / 2) * r * 1.9} cy={y - row * r * 1.55} r={r} fill={(i + row) % 3 ? ink : dark} /><circle cx={x + (i - (n - row) / 2) * r * 1.9 - r * 0.3} cy={y - row * r * 1.55 - r * 0.35} r={r * 0.24} fill="#fff" opacity=".6" /></g>))}</g>;
export const Aout = memo(function Aout() {
  return (
    <Sheet sky="#a6d0cf">
      <Cloud x={50} y={30} s={1} /><Brick x={-60} y={52} w={420} h={170} fill="#d9a56a" line="#c08a4d" seed={11} /><path d="M-60 46H360V54H-60Z" fill={P.cream} />{[20, 110, 200].map(x => <Pane key={x} x={x + 14} y={66} w={26} h={20} frame={P.cream} />)}
      <path d="M-60 206H360V340H-60Z" fill="#e7cf9c" />
      <path d="M22 98V270M278 98V270" stroke={P.woodD} strokeWidth="5" /><Awning x={4} y={92} w={292} h={30} a={P.green} n={11} />
      
      <g transform={at(196, 300, 1.06, true)}><Person who="paulo" legs="none" long={false} right={[38, 98]} left={[-20, 10]} mood="talk" turn={1} hold={<g transform="translate(5 -2)"><circle r="7.5" fill={P.red} /><path d="M0 -7Q1 -12 4 -13" stroke={P.woodD} strokeWidth="2" fill="none" /></g>} /></g>
      <path d="M-10 236H310L318 262H-18Z" fill={P.wood} /><path d="M-18 262H318V300H-18Z" fill={P.woodD} />{[62, 142, 222].map(x => <path key={x} d={`M${x} 236L${x - 3} 300`} stroke={P.ink} strokeWidth="2" opacity=".3" />)}
      <Pile x={24} y={242} ink={P.red} dark="#a02c20" /><Pile x={102} y={242} ink="#8cab58" dark="#6d8d3f" />
      <g transform="translate(182 246)">{[-24, -14, -4, 6, 16, 26].map((x, i) => <g key={x} transform={`translate(${x} ${i % 2 ? -4 : 0}) rotate(${i * 5 - 12})`}><path d="M-4 0Q-5 -26 0 -30Q5 -26 4 0Z" fill={P.gold} /><path d="M-6 3Q-9 -14 -3 -20L0 2L3 -20Q9 -14 6 3Z" fill={P.green} /></g>)}</g>
      <Pile x={262} y={242} ink="#3e4d80" dark="#2d3a66" n={5} r={4.4} />
      {[[24, '3 $'], [102, '2 $'], [182, '4 $'], [262, '5 $']].map(([x, t]) => <g key={x} transform={`translate(${x} 278)`}><path d="M-15 -11H15V11H-15Z" fill={P.paper} transform="rotate(-3)" /><text y="6" textAnchor="middle" className="mt-hand" fontSize="18" fill={P.ink}>{t}</text></g>)}
      <g transform={at(140, 338, 1.02)}><Person who="nadia" long={false} coat={P.coral} scarf={null} trousers={P.dusk} right={[50, 100]} left={[-8, 20]} mood="smile" turn={1} front={<g transform="translate(-20 -46)"><path d="M-15 0H17L13 22H-11Z" fill={P.wood} /><path d="M-13 0Q0 -34 15 0" stroke={P.woodD} strokeWidth="3" fill="none" /><path d="M-13 7H15M-12 14H14" stroke={P.woodD} strokeWidth="1.5" /><path d="M-6 0Q-10 -14 -2 -18Q0 -8 0 0ZM6 0Q6 -12 12 -14Q13 -6 10 0Z" fill={P.green} /></g>} /></g>
    </Sheet>
  );
});

export const Septembre = memo(function Septembre() {
  return (
    <Sheet sky="#dfe3dc">
      {Array.from({ length: 14 }, (_, r) => <path key={r} d={`M-60 ${-10 + r * 16}H360`} stroke="#c3cbc6" strokeWidth="1.2" />)}<path d={Array.from({ length: 14 }, (_, r) => Array.from({ length: 14 }, (_, c) => `M${-60 + c * 32 + (r % 2) * 16} ${-10 + r * 16}v16`).join('')).join('')} stroke="#c3cbc6" strokeWidth="1.2" />
      <path d="M-60 40H360" stroke={P.ink} strokeWidth="4" />{[[34, 20, '#c06a4c'], [76, 16, '#d98f5a'], [112, 13, '#c06a4c'], [150, 18, P.steel], [186, 13, '#d98f5a']].map(([x, r, c]) => <g key={x as number}><path d={`M${x} 40V${52 + (r as number) * 0.2}`} stroke={P.ink} strokeWidth="2.5" /><circle cx={x as number} cy={54 + (r as number)} r={r as number} fill={c as string} /><circle cx={x as number} cy={54 + (r as number)} r={(r as number) * 0.72} fill="#000" opacity=".12" /></g>)}
      <g transform="translate(252 78)"><path d="M-34 -28H34V34H-34Z" fill={P.ink} /><g fill={P.paper}><path d="M-28 -34H-8V-6H-28ZM0 -32H22V0H0ZM-14 6H12V28H-14Z" /></g><path d="M-24 -26h12M-24 -20h9M4 -24h14M4 -17h10M4 -10h12M-10 13h18M-10 20h12" stroke={P.ink} strokeWidth="1.8" /></g>
      <g transform={at(206, 306, 1.18, true)}><Person who="chef" legs="none" long={false} right={[72, 104]} left={[-24, 40]} mood="talk" turn={1} /></g>
      <g transform={at(94, 302, 1.1)}><Person who="nadia" legs="none" long={false} coat={P.paper} scarf={null} right={[24, 74]} left={[-22, 50]} mood="smile" turn={1} front={<path d="M-13 -92H13L18 -44H-18ZM-13 -92L-7 -109M13 -92L7 -109" fill={P.dusk} stroke={P.dusk} strokeWidth="1.6" />} /></g>
      <path d="M-60 238H360V250H-60Z" fill="#c9d1d3" /><path d="M-60 250H360V340H-60Z" fill="#93a2ab" /><path d="M-60 250H360V255H-60Z" fill="#000" opacity=".15" />{[-20, 80, 180, 280].map(x => <path key={x} d={`M${x} 264H${x + 86}V336H${x}Z`} fill="#a9b6bd" />)}<path d="M4 278h36M104 278h36M204 278h36" stroke={P.ink} strokeWidth="3" strokeLinecap="round" opacity=".6" />
      <path d="M92 240H168L160 232H100Z" fill={P.green} /><g fill="#e07b2c"><path d="M108 232Q124 224 140 229L141 233H108Z" /></g><path d="M140 229Q148 222 152 224M140 230Q149 228 152 230" stroke={P.green} strokeWidth="2.5" fill="none" /><g fill="#ef9443"><circle cx="112" cy="231" r="2.6" /><circle cx="105" cy="233" r="2.6" /></g>
      <g transform="translate(262 238)"><path d="M-26 0V-34H26V0Z" fill="#c06a4c" /><path d="M-30 -34H30V-39H-30ZM-34 -26H-26V-20H-34ZM26 -26H34V-20H26Z" fill="#8d4a33" /><g className="mt-steam" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" opacity=".8"><path d="M-10 -46Q-16 -56 -10 -64T-10 -82" /><path d="M8 -48Q2 -58 8 -66T8 -84" /></g></g>
    </Sheet>
  );
});

export const Octobre = memo(function Octobre() {
  return (
    <Sheet sky="#4d3b52">
      <path d="M150 24H288V170H150Z" fill={P.cream} /><path d="M157 31H281V163H157Z" fill="#e9b56a" /><path d="M157 130Q200 96 281 122V163H157Z" fill="#b5482f" /><path d="M157 146Q220 122 281 146V163H157Z" fill="#8d3522" /><Leaves x={164} y={38} w={110} h={110} count={13} /><path d="M216 31H222V163H216ZM157 92H281V97H157Z" fill={P.cream} /><path d="M142 170H296V179H142Z" fill={P.stone} />
      <path d="M128 10H312V18H128Z" fill={P.woodD} /><path d="M132 18Q146 90 134 188H158Q156 90 174 18ZM306 18Q292 90 304 188H280Q282 90 264 18Z" fill={P.coral} />
      <g transform="translate(66 92)"><path d="M-36 -44H36V44H-36Z" fill={P.gold} /><path d="M-31 -39H31V39H-31Z" fill={P.paper} /><g transform="translate(0 6) scale(2.3)"><path d="M0 -12L3 -6 8 -8 7 -2 12 0 5 4 6 7 1 6 0 12 -1 6 -6 7 -5 4 -12 0 -7 -2 -8 -8 -3 -6Z" fill={P.red} /></g></g>
      <path d="M-60 232H360V340H-60Z" fill="#3a2c41" />
      <path d="M10 196Q10 172 34 172H44V300H10Z" fill={P.woodD} /><path d="M26 214H290V304H26Z" fill={P.paper} /><path d="M32 192H112Q122 192 122 204V228H26V204Q26 192 32 192Z" fill="#fff" /><path d="M26 226H124V232H26Z" fill="#000" opacity=".08" />
      <g transform="translate(86 196) rotate(-9) scale(1.18)"><Bust who="nadia" mood="ill" turn={1} /></g>
      <path d="M58 262Q90 226 150 236Q230 228 296 246V312H48Z" fill={P.dusk} /><path d="M58 262Q90 226 150 236Q230 228 296 246L295 256Q230 240 150 247Q94 240 58 274Z" fill={P.sky} /><g stroke={P.sky} strokeWidth="2" opacity=".5"><path d="M110 250L100 312M160 246L156 312M212 244L216 312M262 248L272 312M56 290H296" /></g>
      <g transform="translate(262 232)"><path d="M-22 8H40V14H-22Z" fill={P.wood} /><path d="M2 14V80M16 14V80" stroke={P.wood} strokeWidth="5" /><path d="M-14 -12H10Q10 8 -2 8T-14 -12Z" fill={P.coral} /><path d="M10 -9Q19 -8 10 1" stroke={P.coral} strokeWidth="3" fill="none" /><g className="mt-steam" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".7"><path d="M-6 -20Q-11 -28 -6 -35" /><path d="M3 -20Q-2 -28 3 -35" /></g><path d="M20 -18H34V8H20Z" fill="#a65f17" /><path d="M22 -24H32V-18H22Z" fill={P.paper} /><path d="M20 -10H34V2H20Z" fill={P.paper} /><path d="M24 -4H30M27 -7V-1" stroke={P.red} strokeWidth="2" /></g>
    </Sheet>
  );
});

export const Novembre = memo(function Novembre() {
  return (
    <Sheet sky="#26324d">
      <Brick x={-60} y={-60} w={420} h={330} fill="#6b3a35" line="#552c29" seed={17} />
      <Pane x={26} y={30} w={48} h={66} lit /><g transform="translate(50 74)"><circle cy="-8" r="6" fill="#3a2a2a" /><path d="M-12 22V8Q-10 0 0 0T12 8V22Z" fill="#3a2a2a" /></g><path d="M22 98H78V104H22Z" fill={P.stone} />
      <Door x={176} y={56} w={58} h={126} fill={P.teal} glow /><path d="M170 46H240V54H170Z" fill={P.cream} /><g transform="translate(258 74)"><path d="M-7 -8H7L5 10H-5Z" fill={P.ink} /><path d="M-5 -5H5L4 7H-4Z" fill={P.lamp} /><circle r="26" fill={P.lamp} opacity=".2" /></g><text x="205" y="80" textAnchor="middle" className="mt-poster" fontSize="13" fill={P.ink}>12</text>
      <path d="M150 182H360V192H150Z" fill={P.stoneD} />{[0, 1, 2, 3, 4].map(i => <path key={i} d={`M${120 - i * 26} ${192 + i * 20}H360V${212 + i * 20}H${120 - i * 26}Z`} fill={i % 2 ? '#a59677' : '#b7a988'} />)}<path d={[0, 1, 2, 3, 4].map(i => `M${120 - i * 26} ${193 + i * 20}H360`).join('')} stroke="#fff" strokeWidth="1.5" opacity=".35" />
      <path d="M-60 292H360V340H-60Z" fill="#313c55" /><path d="M0 300h46M80 312h60M200 304h70" stroke={P.lamp} strokeWidth="3" opacity=".35" strokeLinecap="round" />
      <Pot x={270} y={184} s={1.7} flower={P.gold} />
      <g transform={at(136, 254, 0.96)}><Person who="nadia" coat={P.plum} left={[-32, 26]} right={[34, 18]} mood="oh" turn={1} boots={P.ink} /></g>
      <g transform={at(236, 236, 0.96, true)}><Person who="karim" coat={P.dusk} right={[48, 122]} left={[-12, 8]} mood="smile" turn={1} hold={<g transform="translate(3 -4)"><circle r="6.5" fill="none" stroke={P.gold} strokeWidth="2.6" /><path d="M3 6L10 20M6 13l5 -2M8 17l5 -2M-2 6L-6 20M-5 14l-5 -1" stroke={P.gold} strokeWidth="2.6" fill="none" strokeLinecap="round" /></g>} /></g>
      <Rain ink="#c5d6e8" /><Leaves x={-10} y={268} w={320} h={44} count={13} seed={9} />
    </Sheet>
  );
});

export const Decembre = memo(function Decembre() {
  return (
    <Sheet sky="#1d2c50">
      <Brick x={-60} y={-60} w={420} h={400} fill="#8d3522" line="#6f2819" seed={21} />
      <path d="M10 34H290V270H10Z" fill={P.cream} /><path d="M18 42H282V262H18Z" fill="#f6bf5c" /><path d="M18 42H282V120H18Z" fill="#fbd98c" opacity=".7" />
      <g transform="translate(150 42)"><path d="M0 0V26" stroke={P.ink} strokeWidth="2.5" /><path d="M-26 44Q-22 26 0 26T26 44Z" fill={P.teal} /><circle cy="46" r="6" fill={P.paper} /></g>
      <g transform="translate(58 98)"><path d="M-22 -26H22V26H-22Z" fill={P.woodD} /><path d="M-18 -22H18V22H-18Z" fill="#8fb0c4" /><path d="M-18 22V6L-6 -8L4 4L10 -4L18 8V22Z" fill={P.paper} /></g>
      <g transform="translate(246 168)"><path d="M0 -92L-26 -46H-14L-34 -8H34L14 -46H26Z" fill={P.forest} /><path d="M-5 -8H5V6H-5Z" fill={P.woodD} />{[[-4, -62, P.gold], [8, -44, P.red], [-14, -30, P.red], [4, -22, P.gold], [20, -16, P.coral], [-22, -14, P.gold]].map(([a, b, c]) => <circle key={`${a}`} cx={a as number} cy={b as number} r="3.2" fill={c as string} />)}<path d="M0 -102l2.5 6 6 .5 -4.5 4 1.5 6 -5.5 -3.3 -5.5 3.3 1.5 -6 -4.5 -4 6 -.5Z" fill={P.gold} /></g>
      <g transform="translate(62 186) scale(.86)"><Bust who="karim" mood="smile" turn={1} /></g><g transform="translate(120 172) scale(.88)"><Bust who="rose" mood="talk" turn={0.6} /></g><g transform="translate(180 172) scale(.88)"><Bust who="nadia" mood="smile" turn={-0.7} /></g><g transform="translate(238 186) scale(.86)"><Bust who="emma" mood="smile" turn={-1} /></g>
      <path d="M18 228H282V262H18Z" fill={P.paper} /><path d="M18 228H282V233H18Z" fill="#000" opacity=".07" />
      <g transform="translate(150 232)"><path d="M-28 0H28L22 -8H-22Z" fill={P.steel} /><path d="M-24 -8Q0 -20 24 -8Z" fill="#d2832b" /><path d="M-15 -11l8 -4M-4 -9l6 -5M8 -10l5 -3" stroke="#8a4d12" strokeWidth="2" /></g>
      {[74, 226].map(x => <g key={x} transform={`translate(${x} 232)`}><path d="M-2.5 0H2.5V-22H-2.5Z" fill={P.red} /><path d="M0 -36Q5 -28 0 -23Q-5 -28 0 -36Z" fill="#fff3b8" className="mt-flame" /></g>)}{[104, 198].map(x => <path key={x} d={`M${x - 6} 214H${x + 6}Q${x + 6} 224 ${x} 225V231H${x + 4}V233H${x - 4}V231H${x}V225Q${x - 6} 224 ${x - 6} 214Z`} fill="#b8dbe4" />)}
      <path d="M2 270H298V282H2Z" fill={P.stone} /><path d="M-2 266Q60 252 150 262T302 264V273H-2Z" fill="#fff" />
      <path d="M-60 300Q60 288 170 300T360 294V340H-60Z" fill={P.snow} />
      <Snow />
    </Sheet>
  );
});
