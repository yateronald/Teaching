// What one sees through the windows: Lyon, its hill, its roofs, at the hour of the chapter. 300 × 150.
import { memo } from 'react';
import type { Hour } from './hours';
import { C, mix, n1, seeded } from './ink';
import { L, P, Rain } from './kit';

/** Fourvière: the basilica and its four towers, and the small tower of iron beside it. */
const Hill = ({ f }: { f: string }) => <P f={f} d="M0 92C40 78 70 66 104 62L108 62V50H110V44L112.500 41L115 44V50H119V46H123V38L125.500 35L128 38V46H142V38L144.500 35L147 38V46H151V50H155V44L157.500 41L160 44V50H162V62C176 63 184 64 192 66L194 30L195 22L196 30L199 67C230 74 262 84 300 88V150H0Z" />;
/** A row of old houses: tall, narrow, with their chimneys. */
function Houses({ h, y, seed, n, tone, win }: { h: Hour; y: number; seed: number; n: number; tone: string; win: number }) {
  const rnd = seeded(seed), walls: string[] = [], roofs: string[] = [], dark: string[] = [], lit: string[] = [], pots: string[] = [];
  let x = -6;
  for (let i = 0; i < n; i++) {
    const w = 24 + rnd() * 16, t = y - rnd() * 16;
    walls.push(`M${n1(x)} ${n1(t)}H${n1(x + w)}V150H${n1(x)}Z`); roofs.push(`M${n1(x - 1.500)} ${n1(t)}L${n1(x + 3)} ${n1(t - 6)}H${n1(x + w - 3)}L${n1(x + w + 1.500)} ${n1(t)}Z`);
    for (let k = 0; k < 2; k++) { const c = x + 5 + rnd() * (w - 12); pots.push(`M${n1(c)} ${n1(t - 4)}V${n1(t - 12)}H${n1(c + 4)}V${n1(t - 4)}Z`); }
    for (let r = 0; r < 5; r++) for (let q = 0; q < 3; q++) { const a = x + w * (0.14 + q * 0.28), b = t + 6 + r * 12; if (b < 146) (h.lit && rnd() < win ? lit : dark).push(`M${n1(a)} ${n1(b)}h${n1(w * 0.14)}v7h${n1(-w * 0.14)}Z`); }
    x += w;
  }
  return <><P d={pots.join('')} f={mix(tone, C.ink, 0.12)} /><P d={walls.join('')} f={tone} /><P d={roofs.join('')} f={h.roof} /><P d={dark.join('')} f={mix(tone, h.night ? '#0e1730' : C.night, h.night ? 0.35 : 0.42)} />{lit.length > 0 && <P d={lit.join('')} f={h.lit!} />}</>;
}
export const Tree = ({ x, y, s = 1, h, bare }: { x: number; y: number; s?: number; h: Hour; bare?: boolean }) => {
  const f = h.blossom ?? h.leaf, d = f ? mix(f, C.ink, 0.2) : '';
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) scale(${s})`}>
      <L d="M0 0C1 -14 -1 -22 0 -34M0 -16L-11 -30M0 -20L12 -34M-6 -24L-15 -26M7 -28L16 -28M0 -30L-4 -44M0 -32L6 -46" s={h.night ? mix(C.woodD, '#1a2040', 0.4) : C.woodD} w={2.2} />
      {f && !bare ? <><path d="M-2 -62C10 -64 18 -56 18 -48C26 -44 24 -30 14 -28C8 -20 -10 -20 -15 -27C-26 -28 -27 -42 -18 -46C-18 -56 -10 -62 -2 -62Z" fill={f} /><path d="M-2 -62C-10 -62 -18 -56 -18 -46C-27 -42 -26 -28 -15 -27C-10 -20 0 -20 6 -23C-6 -28 -12 -38 -2 -62Z" fill={d} opacity=".6" />{h.blossom && <path d="M5 -52a1.300 1.300 0 1 0 .1 0ZM-7 -39a1.300 1.300 0 1 0 .1 0ZM12 -37a1.300 1.300 0 1 0 .1 0ZM-13 -33a1.300 1.300 0 1 0 .1 0ZM1 -31a1.300 1.300 0 1 0 .1 0ZM-5 -55a1.300 1.300 0 1 0 .1 0ZM17 -45a1.300 1.300 0 1 0 .1 0ZM3 -43a1.300 1.300 0 1 0 .1 0ZM-16 -41a1.300 1.300 0 1 0 .1 0ZM9 -29a1.300 1.300 0 1 0 .1 0ZM-2 -47a1.300 1.300 0 1 0 .1 0ZM10 -56a1.300 1.300 0 1 0 .1 0Z" fill="#fff" opacity=".85" />}</> : h.snow && <L d="M-11 -31L-3 -20M12 -35L3 -23M-15 -27L-7 -25M16 -29L8 -29" s="#fff" w={1.6} />}
    </g>
  );
};
export const Outside = memo(function Outside({ h, trees = true, near = true }: { h: Hour; trees?: boolean; near?: boolean }) {
  const n = h.sky.length, step = 96 / n, rnd = seeded(9);
  return (
    <>
      {h.sky.map((f, i) => <P key={f} d={`M0 ${n1(i * step)}H300V150H0Z`} f={f} />)}
      {h.disc && <circle cx={h.disc[0]} cy={h.disc[1]} r={h.disc[2]} fill={h.disc[3]} />}
      {h.night && h.disc && h.sky[0] < '#30' && <P d={Array.from({ length: 26 }, () => `M${n1(rnd() * 300)} ${n1(rnd() * 56)}h1.300v1.300h-1.300Z`).join('')} f="#fff" o={0.7} />}
      {h.storm && <g className="bu-bolt"><P d="M214 0L196 34H207L190 72L224 28H211L230 0Z" f="#fff4c9" /><L d="M199 40L182 48L176 62M210 22L228 30L232 44" s="#fff4c9" w={1.4} /></g>}
      <Hill f={h.far} />{h.snow && <P d="M108 62C104 62 70 66 40 78C70 70 90 67 104 66ZM110 50H119V52H110ZM123 46H128V48H123ZM142 46H147V48H142ZM128 46H142V48.500H128ZM151 50H160V52H151ZM192 66C230 74 262 84 300 88V91C262 87 226 78 192 70Z" f="#fff" />}
      <Houses h={h} y={92} seed={4} n={12} tone={mix(h.town, h.far, 0.35)} win={0.2} />
      {near && <Houses h={h} y={114} seed={23} n={12} tone={h.town} win={0.3} />}
      {trees && [30, 118, 236].map((x, i) => <Tree key={x} x={x} y={152} s={0.86 + (i % 2) * 0.16} h={h} />)}
      {h.storm && <Rain x={-6} y={-8} w={330} h={150} n={120} o={0.42} len={16} />}
      {h.snow && <P d={Array.from({ length: 70 }, () => { const r = n1(0.8 + rnd() * 1.1); return `M${n1(rnd() * 300)} ${n1(rnd() * 140)}a${r} ${r} 0 1 0 .1 0Z`; }).join('')} f="#fff" o={0.95} />}
      {h.fog && <><path d="M0 70H300V150H0Z" fill={h.sky[1]} opacity=".55" /><path d="M0 96H300V150H0Z" fill={h.sky[2]} opacity=".6" /></>}
    </>
  );
});
