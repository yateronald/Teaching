// 1. The street, and the house at number 12. Eight things are not the same at night.
import { At, Cat, Cloud, L, Letters, O, P, R, Sky, Stars, useNight } from '../kit';
import { Person } from '../people';

/** A window with its two shutters. `on`: somebody is awake; `shut`: the shutters are closed. */
export function Win({ x, y, w = 17, h = 26, on, shut, f = 'w', sh = 'd' }: { x: number; y: number; w?: number; h?: number; on?: boolean; shut?: boolean; f?: string; sh?: string }) {
  const n = useNight(), half = w / 2;
  if (shut) return <><R x={x - half - 1.4} y={y - 1.4} w={w + 2.8} h={h + 2.8} f={f} /><R x={x - half} y={y} w={half - 0.5} h={h} f={sh} /><R x={x + 0.5} y={y} w={half - 0.5} h={h} f={sh} /><L d={`M${x - half + 2} ${y + 5}h${half - 4.5}m4.5 0h${half - 4.5}M${x - half + 2} ${y + 10}h${half - 4.5}m4.5 0h${half - 4.5}M${x - half + 2} ${y + 15}h${half - 4.5}m4.5 0h${half - 4.5}M${x - half + 2} ${y + 20}h${half - 4.5}m4.5 0h${half - 4.5}`} s="c" w={0.8} o={0.6} /></>;
  return (
    <>
      <R x={x - half - 7} y={y} w={6} h={h} f={sh} /><R x={x + half + 1} y={y} w={6} h={h} f={sh} />
      <R x={x - half - 1.4} y={y - 1.4} w={w + 2.8} h={h + 2.8} f={f} /><R x={x - half} y={y} w={w} h={h} f={n && !on ? 'd' : 'l'} />
      {!n && <P d={`M${x - half} ${y + h}L${x + half} ${y + 4}V${y + h * 0.62}L${x - half + 5} ${y + h}Z`} f="b" o={0.7} />}
      <L d={`M${x} ${y}V${y + h}M${x - half} ${y + h * 0.36}H${x + half}`} s={f} w={1.3} />
    </>
  );
}
const Rail = ({ x, y, w }: { x: number; y: number; w: number }) => <><L d={`M${x} ${y}H${x + w}M${x} ${y + 9}H${x + w}${Array.from({ length: Math.floor(w / 3.4) + 1 }, (_, i) => `M${(x + i * 3.4).toFixed(1)} ${y}v9`).join('')}`} s="d" w={0.9} /></>;

export function Rue() {
  const n = useNight();
  return (
    <>
      <Stars />
      <Sky x={64} y={36} r={30} />
      {!n && <><Cloud x={18} y={74} /><Cloud x={118} y={14} s={0.62} /></>}
      {/* The harbour, far away */}
      <P d="M-30 210V150L-12 138L6 150V132H20V120H26V132H40V158H56V146L70 134L84 146V210Z" f="a" />
      <P d="M44 210L48 96H60L64 210Z" f="a" /><R x={47} y={84} w={14} h={12} f={n ? 'y' : 'b'} /><P d="M45 84L54 74L63 84Z" f="b" />
      {n && <P d="M47 90L-90 58V110Z" f="y" o={0.16} />}
      {/* The bakery, low and narrow */}
      <P d="M52 262V148H112V262Z" f="b" /><P d="M48 148L58 122H106L116 148Z" f="d" /><R x={92} y={108} w={9} h={18} f="c" /><R x={90} y={105} w={13} h={4} f="d" />
      <P d="M74 148V134Q82 125 90 134V148Z" f={n ? 'd' : 'l'} s="w" w={1.6} /><Win x={68} y={160} w={13} h={22} shut={!!n} /><Win x={96} y={160} w={13} h={22} on />
      <R x={56} y={196} w={52} h={66} f="w" />
      {n ? <><R x={59} y={204} w={46} h={58} f="c" /><L d={Array.from({ length: 11 }, (_, i) => `M59 ${208 + i * 5}H105`).join('')} s="jd" w={0} /><L d={Array.from({ length: 11 }, (_, i) => `M59 ${208 + i * 5}H105`).join('')} s="b" w={1.3} /></> : (
        <>
          <R x={59} y={210} w={28} h={34} f="g" /><R x={90} y={210} w={15} h={52} f="d" /><R x={92.5} y={213} w={10} h={26} f="l" />
          <R x={59} y={236} w={28} h={1.6} f="r" />{[63, 70, 77, 83].map(x => <P key={x} d={`M${x - 2.6} 236Q${x} 227 ${x + 2.6} 236Z`} f="r" />)}{[62, 67, 72].map(x => <P key={x} d={`M${x} 221l9 -3q1.6 1.8 0 3l-9 3q-1.6 -1.6 0 -3Z`} f="r" />)}
          <P d="M54 199H110L115 214H49Z" f="t" /><P d="M61 199h7l-2 15h-8ZM75 199h7v15h-8ZM89 199h7l2 15h-8ZM103 199h7l5 15h-8Z" f="w" />
        </>
      )}
      {/* Number 12 */}
      <P d="M112 262V84H226V262Z" f="t" /><P d="M198 262V84H226V262Z" f="v" o={0.35} /><P d="M106 84L120 38H218L232 84Z" f="d" />
      <R x={104} y={82} w={130} h={6} f="w" /><R x={112} y={196} w={114} h={4.5} f="w" />
      <R x={128} y={24} w={12} h={22} f="v" /><R x={126} y={21} w={16} h={5} f="d" /><R x={198} y={28} w={10} h={18} f="v" /><R x={196} y={25} w={14} h={5} f="d" />
      {[144, 194].map((x, i) => <g key={x}><P d={`M${x - 11} 76V58L${x} 48L${x + 11} 58V76Z`} f="w" /><R x={x - 7} y={59} w={14} h={17} f={n && !i ? 'd' : 'l'} /><L d={`M${x} 59V76`} s="w" w={1.3} /></g>)}
      <Win x={132} y={100} shut={!!n} /><Win x={169} y={100} on={false} shut={!!n} /><Win x={206} y={100} on />
      <Win x={132} y={150} shut={!!n} /><Win x={169} y={150} shut={!!n} /><Win x={206} y={150} shut={!!n} />
      <Rail x={118} y={172} w={102} />
      {[124, 140, 158, 178, 196, 214].map((x, i) => <P key={x} d={`M${x} 172q-7 -4 -5 -11q5 1 5 7q0 -9 5 -10q2 8 -4 14Z`} f={i % 2 ? '#2f8f63' : '#3fa877'} />)}
      <P d="M157 262V222Q169 208 181 222V262Z" f="w" /><P d="M160 262V223Q169 212 178 223V262Z" f="d" /><P d="M161.6 224Q169 215 176.4 224V229H161.6Z" f="l" /><O x={174.6} y={245} r={1.4} f="y" />
      <R x={184} y={222} w={13} h={10} r={1} f="w" /><Letters x={190.5} y={230.4} size={8.4} f="d">12</Letters>
      <Win x={132} y={212} w={20} h={24} shut={!!n} /><R x={201} y={210} w={20} h={34} f="w" /><R x={203} y={212} w={16} h={30} f={n ? 'd' : 'l'} />
      {/* The house after the fold */}
      <P d="M226 262V110H340V262Z" f="a" /><P d="M222 110L236 84H340V110Z" f="b" /><Win x={250} y={126} w={14} f="p" sh="c" on={false} /><Win x={284} y={126} w={14} f="p" sh="c" on /><Win x={250} y={174} w={14} f="p" sh="c" on /><Win x={284} y={174} w={14} f="p" sh="c" on={false} />
      <R x={232} y={214} w={90} h={48} f="p" /><R x={236} y={218} w={86} h={44} f={n ? 'd' : 'l'} o={n ? 1 : 0.75} /><L d="M264 218V262M292 218V262" s="p" w={1.6} />
      {/* The ground */}
      <R x={-60} y={262} w={420} h={12} f="b" /><R x={-60} y={274} w={420} h={180} f="d" />
      {n ? <><P d="M-20 274H80Q70 283 40 282T-20 286ZM120 276H236Q230 285 190 283T120 276Z" f="b" o={0.7} /><P d="M28 274h22l-4 9h-14Z" f="y" o={0.75} /><P d="M196 276h16l-3 6h-10Z" f="y" o={0.6} /><L d={Array.from({ length: 34 }, (_, i) => `M${(i * 53) % 320 - 10} ${(i * 37) % 300 - 40}l-2 9`).join('')} s="c" w={0.9} /></> : <P d="M-60 274H360V276H-60Z" f="c" />}
      {/* The café: its tables are full, then empty */}
      <P d="M228 206H330V222H236Z" f="k" /><P d="M228 206L236 222H330L330 222" f="k" />
      {[250, 288].map((x, i) => <g key={x}><L d={`M${x} 262V243M${x - 6} 262H${x + 6}`} s="d" w={2.2} /><R x={x - 11} y={240} w={22} h={3} f="d" />{!n && <><R x={x - 6} y={234} w={5} h={6} f="w" /><R x={x + 3} y={234} w={5} h={6} f="t" /></>}{n && i === 0 && <L d={`M${x - 14} 243V262M${x - 14} 252H${x - 6}V262`} s="d" w={1.8} />}</g>)}
      {!n && [[234, false, 'ines'], [306, true, 'paul']].map(([x, flip, who]) => <g key={String(who)}><L d={`M${Number(x) + (flip ? 5 : -5)} 262V228M${Number(x) + (flip ? 5 : -5)} 246h${flip ? -12 : 12}V262`} s="d" w={2} /><Person who={who as 'ines'} x={Number(x)} y={262} s={0.62} flip={!!flip} sit={25} rh={[17, -56]} lh={[20, -44]} mood="laugh" t={1} /></g>)}
      {/* The lamp */}
      {n && <P d="M22 158L-22 262H76L38 158Z" f="g" />}
      <L d="M30 262V160" s="k" w={3.4} /><R x={25} y={256} w={10} h={8} f="k" /><P d="M22 144H38L35 160H25Z" f={n ? 'y' : 'b'} /><P d="M20 144H40L34 136H26Z" f="k" />
      {/* A bin, a wall to write on, a white cat and a black one */}
      <P d="M4 262L1 238H19L16 262Z" f="c" /><R x={-1} y={235} w={22} h={4} f="k" />{n ? <><P d="M2 235Q-1 226 6 226Q6 219 12 224Q20 222 18 235Z" f="d" /><P d="M9 234l4 -11l4 1l-3 11Z" f="t" /></> : <P d="M-1 235L18 226L20 229.6L1 239Z" f="k" />}
      {n && <L d="M232 168q4 -11 9 -4t9 -6q5 9 11 0t9 4M276 168l6 -9l4 9l6 -9l5 9" s="t" w={2.4} />}
      <At x={92} y={274}><Cat side={n ? 'd' : 'w'} s={0.72} flip={!!n} /></At>
    </>
  );
}
