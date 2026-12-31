// The drawings beside the big words: one for the day (0), one for the night (1). They stand on y = 100, 90 wide.
import { Car } from './duo/plusieurs';
import { At, L, Letters, O, P, R } from './kit';
import { CAST, HeadOf, Person, type Who } from './people';
import type { Two } from './duo';

/** A road seen from above, and where it goes. */
const Road = ({ turn }: { turn?: boolean }) => (
  <>
    <L d={turn ? 'M30 110V62Q30 40 52 40H100' : 'M44 110V-10'} s="c" w={26} cap="butt" /><L d={turn ? 'M30 108V62Q30 40 52 40H98' : 'M44 108V-8'} s="w" w={2} dash="7 7" cap="butt" />
  </>
);
/** A month on the wall: the week `on`, and `now`, the day where we are. */
const Month = ({ on, now }: { on: number; now?: number }) => (
  <>
    <R x={6} y={14} w={78} h={82} r={3} f="w" /><R x={6} y={14} w={78} h={16} r={3} f="t" /><L d="M26 8V20M64 8V20" s="d" w={4} />
    {Array.from({ length: 5 }, (_, w) => <g key={w}>{w === on && <R x={9} y={33 + w * 12.4} w={72} h={12} r={2} f="y" />}{Array.from({ length: 7 }, (_, d) => <O key={d} x={16 + d * 9.7} y={39 + w * 12.4} r={2.6} f={w * 7 + d === now ? 't' : w === on ? 'd' : '#c5cce2'} />)}</g>)}
    {now !== undefined && <O x={16 + (now % 7) * 9.7} y={39 + Math.floor(now / 7) * 12.4} r={5} f="n" s="t" w={2} />}
  </>
);
/** Somebody who thinks of somebody else. */
const Missing = ({ who, of }: { who: Who; of: Who }) => (
  <><Person who={who} x={22} y={112} s={0.74} mood="sad" t={0.7} lh={[-11, -46]} rh={[9, -66]} /><O x={35} y={42} r={2.6} f="b" /><O x={42} y={35} r={3.8} f="b" /><O x={65} y={19} r={19} f="b" /><At x={65} y={114} s={1.08}><HeadOf look={CAST[of]} mood="smile" /></At></>
);
export const POSTERS: Record<string, Two> = {
  // Hands up, and arms crossed
  vote: n => (n
    ? <><R x={4} y={96} w={150} h={4} f="c" /><Person who="paul" x={26} y={97} s={0.8} mood="angry" t={0.3} lh={[7, -60]} rh={[-7, -58]} /><Person who="marcel" x={64} y={97} s={0.8} mood="angry" t={-0.3} lh={[8, -60]} rh={[-8, -58]} /></>
    : <><R x={-30} y={96} w={150} h={4} f="b" /><Person who="lin" x={18} y={97} s={0.76} mood="smile" t={0.4} rh={[11, -102]} re={1} /><Person who="hugo" x={46} y={97} s={0.76} mood="laugh" t={0} rh={[11, -102]} re={1} /><Person who="awa" x={74} y={97} s={0.76} mood="smile" t={-0.4} lh={[-11, -102]} le={-1} /></>),
  // Shy? On the contrary! / He dances badly; he cooks well
  contre: n => (n
    ? <><R x={-30} y={96} w={150} h={4} f="c" /><Person who="hugo" x={38} y={97} s={0.88} mood="laugh" t={0.6} lean={-6} lh={[-22, -70]} rh={[22, -62]} le={-1} re={1} lf={[-20, -10]} rf={[8, 0]} lk={-1} rk={-1} held={<><P d="M-9 -96Q-15 -108 -4 -108Q0 -115 6 -108Q16 -108 9 -96Z" f="w" /><At x={22} y={-62} r={-12}><O x={16} y={0} r={11} ry={3.6} f="c" /><L d="M-1 0H6" s="r" w={3} /><P d="M8 -2Q16 -12 24 -2Z" f="y" /></At></>} /><At x={74} y={18}><O x={0} y={0} r={4} ry={3.2} f="t" /><L d="M3.4 -1V-15Q9 -13 10 -7" s="t" w={1.8} /></At></>
    : <><R x={6} y={84} w={84} h={16} f="r" /><R x={6} y={84} w={84} h={4} f="v" /><Person who="rose" x={34} y={85} s={0.8} mood="laugh" t={0.9} lh={[-20, -76]} rh={[17, -76]} le={-1} re={1} held={<P d="M12 -78L30 -88V-68L12 -74Z" f="t" />} /><L d="M66 14l9 -5M68 22h11M66 30l9 5" s="t" w={2.8} /></>),
  // Not bad, this painting; quite a lot of people in front of it
  mal: n => (n
    ? <><R x={34} y={6} w={44} h={34} f="y" /><R x={38} y={10} w={36} h={26} f="w" /><P d="M38 36L52 20L60 28L66 22L74 32V36Z" f="t" /><R x={14} y={96} w={150} h={4} f="c" />{([['marcel', 24, 0.56], ['lin', 39, 0.54], ['paul', 54, 0.58], ['rose', 69, 0.54], ['hugo', 84, 0.56]] as const).map(([who, x, s]) => <Person key={who} who={who} x={x} y={97} s={s} mood="oh" t={x < 46 ? 0.6 : -0.6} lh={[-10, -46]} rh={[10, -46]} />)}{([['kid', 32, 0.72], ['awa', 48, 0.5], ['ines', 77, 0.5]] as const).map(([who, x, s]) => <Person key={who} who={who} x={x} y={104} s={s} mood="smile" t={0} />)}</>
    : <><L d="M58 98L66 30L76 98M66 50V96" s="r" w={3} /><R x={48} y={26} w={38} h={32} f="r" /><R x={51} y={29} w={32} h={26} f="w" /><P d="M51 55L62 41L69 48L75 42L83 51V55Z" f="t" /><O x={76} y={36} r={3.4} f="y" /><R x={-30} y={96} w={150} h={4} f="b" /><Person who="lin" x={24} y={98} s={0.84} mood="smile" t={0.9} lh={[-13, -46]} rh={[20, -66]} re={1} held={<R x={17.4} y={-78} w={4.4} h={11} r={2.2} f="s1" />} /></>),
  // At the cinema: a film that carries you away; a film that sends you to sleep
  terrible: n => (
    <>
      <P d="M14 104V56Q14 48 22 48H70Q78 48 78 56V104Z" f="v" />
      {n
        ? <At x={46} y={104} r={6}><Person who="paul" x={0} y={8} s={0.98} mood="sleep" t={0.6} lh={[-12, -46]} rh={[12, -46]} /></At>
        : <><Person who="rose" x={46} y={112} s={0.98} mood="laugh" t={0} lh={[-22, -84]} rh={[22, -84]} le={-1} re={1} />{[[16, 12, 't'], [76, 16, 'y'], [30, 4, 'y'], [64, 2, 't']].map(([x, y, f]) => <O key={x} x={x as number} y={y as number} r={2.6} f={f as string} />)}</>}
      <P d="M4 104V74Q4 68 11 68T18 74V104ZM74 104V74Q74 68 81 68T88 74V104Z" f="t" />
      {n ? <><At x={62} y={20} s={0.8}><L d="M0 0H8L0 10H8" s="w" w={2.4} /></At><At x={76} y={8} s={0.55}><L d="M0 0H8L0 10H8" s="w" w={3} /></At></> : <><P d="M76 60H92L89 78H79Z" f="w" /><L d="M81 62l1 15M87 62l-1 15" s="t" w={2} />{[[79, 58], [84, 56], [89, 58]].map(([x, y]) => <O key={x} x={x} y={y} r={3.2} f="y" />)}</>}
    </>
  ),
  // Another car; a brand new car
  neuve: n => (n
    ? <><R x={-30} y={92} w={150} h={3} f="c" /><At x={46} y={92} s={0.82}><Car /></At><L d="M14 38l-6 -8M24 32l-3 -9M80 36l6 -7M70 31l3 -8" s="y" w={2.6} /></>
    : <><R x={-30} y={92} w={150} h={3} f="b" /><Person who="hugo" x={20} y={90} s={0.72} mood="laugh" t={0.8} lh={[-14, -70]} rh={[17, -60]} le={1} re={1} /><At x={58} y={94} s={0.74}><Car old /></At></>),
  // Probably; certainly
  doute: n => (n
    ? <><Person who="awa" x={46} y={106} s={0.92} mood="laugh" t={0.3} lh={[-13, -44]} rh={[18, -86]} re={1} /><R x={60.4} y={11.4} w={4.4} h={13} r={2.2} f="s4" /><L d="M10 34l-8 -4M8 46h-8M78 20l8 -5" s="y" w={2.8} /></>
    : <><Person who="paul" x={46} y={106} s={0.92} mood="calm" t={0} lh={[-24, -62]} rh={[24, -62]} le={-1} re={1} /><Letters x={12} y={30} size={26} f="t">?</Letters><Letters x={82} y={42} size={20} f="b">?</Letters></>),
  // You don't say! / It cannot be done
  impossible: n => (n
    ? <At x={33} y={27} s={0.7}><O x={62} y={64} r={30} ry={34} f="c" /><P d="M44 50q10 -14 22 -12q-10 6 -12 16Z" f="b" /><Person who="paul" x={14} y={100} s={0.86} mood="angry" t={1} lean={16} lh={[20, -58]} rh={[22, -70]} lf={[-16, 0]} rf={[2, 0]} /><L d="M10 6l-6 -5M4 16h-8" s="y" w={2.6} /></At>
    : <><Person who="ines" x={46} y={108} s={1.02} mood="oh" t={0.2} lh={[-11, -80]} rh={[11, -80]} le={1} re={1} /><L d="M14 34l-9 -5M12 46h-10M78 34l9 -5M80 46h9" s="t" w={2.8} /></>),
  // One is missed by the other, and the other way round
  manquer: n => (n ? <Missing who="paul" of="rose" /> : <Missing who="rose" of="paul" />),
  // The week before this one; the last one of all
  semaine: n => <At x={19} y={14} s={0.8}>{n ? <Month on={4} /> : <Month on={1} now={17} />}</At>,
  // To the right; straight on
  droite: n => (n
    ? <><Road /><P d="M44 12L58 34H50V66H38V34H30Z" f="y" /><O x={12} y={30} r={9} f="b" /><O x={78} y={64} r={11} f="b" /></>
    : <><Road turn /><P d="M80 40L58 26V34H46Q24 36 24 60V80H36V62Q36 46 48 46H58V54Z" f="t" /><O x={70} y={78} r={12} f="#7cc9a2" /><O x={12} y={22} r={8} f="#7cc9a2" /></>),
  // A small man on a high pedestal; a tall man who does not fit in the frame
  homme: n => (n
    ? <><R x={56} y={34} w={34} h={66} f="c" /><R x={60} y={38} w={26} h={62} f="t" /><O x={64} y={70} r={1.6} f="y" /><Person who="paul" x={40} y={100} s={1.02} mood="oh" t={0.8} lh={[-12, -44]} rh={[14, -46]} /></>
    : <><O x={46} y={44} r={42} f="y" /><P d="M22 100L26 62H66L70 100Z" f="c" /><R x={20} y={57} w={52} h={7} f="b" /><R x={16} y={94} w={60} h={6} f="b" /><R x={34} y={74} w={24} h={9} f="a" /><At x={46} y={57} s={0.52}><Person who="marcel" x={0} y={0} mood="calm" t={-0.6} lh={[-12, -44]} rh={[24, -76]} held={<R x={20} y={-88} w={15} h={19} f="w" />} /></At></>),
  // A neighbour who walks a fish; a neighbour who makes people laugh
  drole: n => (n
    ? <><Person who="hugo" x={34} y={100} s={0.92} mood="laugh" t={0.8} lh={[-18, -72]} rh={[20, -74]} le={-1} re={1} /><At x={60} y={38} r={14}><P d="M-9 0Q0 8 9 0Q6 14 -6 11Q-12 6 -9 0Z" f="y" /></At><O x={33.5} y={19} r={3.4} f="t" /><L d="M76 26l8 -5M78 36h9M76 46l8 5" s="y" w={2.4} /></>
    : <><R x={-20} y={95} w={150} h={5} f="b" /><Person who="paul" x={62} y={95} s={0.86} flip mood="calm" t={0.9} rh={[18, -52]} lf={[-9, 0]} rf={[10, 0]} /><P d="M52 22H74L70 6H56Z" f="y" /><L d="M46 50Q36 58 27 76" s="k" w={1.4} /><P d="M8 84Q16 72 28 82L35 76V94L28 88Q16 98 8 84Z" f="#ff9d2e" /><O x={14} y={83} r={1.4} f="d" /></>),
};
