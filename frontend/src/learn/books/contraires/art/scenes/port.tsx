// 6. The harbour. By day everything is possible; by night the picture is upside down, and the boats sail in the sky.
import { At, Cat, Cloud, L, O, P, R, seeded, useNight } from '../kit';
import { Person } from '../people';

const Boat = ({ x, y, s = 1, f = 't', sail }: { x: number; y: number; s?: number; f?: string; sail?: boolean }) => (
  <At x={x} y={y} s={s}>
    {sail ? <><L d="M0 -8V-70" s="d" w={2.4} /><P d="M3 -68V-14H38Q32 -46 3 -68Z" f="w" /><P d="M-3 -60V-14H-26Q-20 -40 -3 -60Z" f="y" /></> : <><R x={-20} y={-30} w={26} h={22} f="w" /><R x={-15} y={-25} w={7} h={8} f="l" /><R x={-4} y={-25} w={7} h={8} f="l" /><R x={-23} y={-33} w={32} h={4} f={f} /><L d="M20 -8V-40M20 -38L36 -10" s="d" w={1.8} /></>}
    <P d="M-38 -9H42L32 8H-28Z" f={f} /><P d="M-36 -6H40L38.5 -3H-34.500Z" f="w" />
  </At>
);
const Fish = ({ x, y, s = 1, r = 0, f = '#ff9d2e' }: { x: number; y: number; s?: number; r?: number; f?: string }) => <At x={x} y={y} s={s} r={r}><P d="M-14 0Q-4 -11 10 -1L18 -8V8L10 1Q-4 11 -14 0Z" f={f} /><O x={-7} y={-1} r={1.4} f="d" /></At>;

export function Port() {
  const n = !!useNight(), rnd = seeded(5);
  return (
    <>
      <g transform={n ? 'rotate(180 150 150)' : undefined}>
        <R x={-160} y={-300} w={620} h={452} f={n ? 'p' : '#cfe8fb'} />
        {n && Array.from({ length: 34 }, (_, i) => <O key={i} x={+(rnd() * 420 - 60).toFixed(1)} y={+(rnd() * 330 - 190).toFixed(1)} r={i % 4 ? 1 : 1.7} f="w" o={i % 3 ? 0.6 : 1} />)}
        {n ? <><O x={62} y={34} r={30} f="w" /><O x={52} y={26} r={5} f="a" o={0.25} /><O x={74} y={46} r={7} f="a" o={0.2} /></> : <><O x={62} y={34} r={24} f="y" /><Cloud x={226} y={42} s={0.9} f="w" /><Cloud x={126} y={66} s={0.55} f="w" /></>}
        {/* the hills, the lighthouse, the sea */}
        <P d="M-160 150V128Q-90 104 -20 126T90 136V150Z" f={n ? 'b' : '#7cc9a2'} /><P d="M214 150Q230 120 262 122T360 118V150Z" f={n ? 'c' : '#46b483'} />
        <At x={270} y={124} s={0.82}><P d="M-11 0L-7 -58H7L11 0Z" f="w" /><P d="M-9.5 -20L-8.3 -38H8.300L9.5 -20Z" f="t" /><R x={-10} y={-62} w={20} h={5} f="d" /><R x={-6} y={-74} w={12} h={12} f="y" /><P d="M-9 -74L0 -84L9 -74Z" f="t" />{n && <P d="M0 -68L-150 -96V-40Z" f="g" />}</At>
        <R x={-160} y={148} w={620} h={100} f={n ? 'c' : '#4f9fe0'} />{[[10, 166], [120, 172], [226, 164], [60, 196], [176, 204], [262, 190], [-60, 182], [340, 178]].map(([x, y]) => <L key={x} d={`M${x} ${y}q7 -5 14 0t14 0`} s="w" w={2} o={0.7} />)}
        <Boat x={104} y={170} s={0.8} sail /><Boat x={196} y={184} s={0.95} f="t" /><Boat x={36} y={194} s={0.62} f="y" />
        {/* the quay */}
        <R x={-160} y={236} w={620} h={400} f="d" /><R x={-160} y={232} w={620} h={9} f="r" />{[-90, -10, 70, 150, 230, 310].map(x => <P key={x} d={`M${x} 262h44v3h-44Z`} f="e" />)}
        <P d="M214 236v-14q-4 -8 6 -8h12q10 0 6 8v14Z" f="t" />
        <Person who="hugo" x={98} y={236} s={0.86} sit={18} mood="smile" t={1} lh={[16, -56]} rh={[20, -60]} held={<><L d="M12 -54L64 -98" s="r" w={2} /><L d="M64 -98V-34" s="w" w={0.9} /></>} /><R x={76} y={218} w={30} h={18} f="r" /><L d="M76 224H106M76 230H106" s="#00000033" w={1.4} />
        <Person who="kid" x={252} y={236} s={0.98} flip mood="laugh" lh={[-14, -74]} rh={[14, -46]} le={1} />
        {!n && <Cat x={36} y={236} s={0.74} side="w" />}
        {!n && [[180, 92], [204, 104], [158, 108]].map(([x, y]) => <L key={x} d={`M${x} ${y}q6 -7 10 0q4 -7 10 0`} s="d" w={2} />)}
      </g>
      {n && <><Cat x={238} y={238} s={0.95} side="d" /><Fish x={60} y={196} s={1.1} r={-12} /><Fish x={110} y={236} s={0.8} r={8} f="#f1573a" /><Fish x={172} y={186} s={0.7} r={-6} f="y" /></>}
    </>
  );
}
