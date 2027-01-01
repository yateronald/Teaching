// Chapter 9: the rotary press, at night. The paper runs from one wheel to the next, and comes out as the front page.
import type { ReactElement } from 'react';
import { n1 } from '../engrave';
import { ENCRE, GREGE, Ln, LUEUR, OR, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Drawing, type Tone } from '../kit';
import { Walker } from '../walkers';

const K = ENCRE, VERT = '#2f5f50', D: [number, number] = [44, -24];
/** Its centre, its radius, and the side on which the paper goes round it: 1 over it, -1 under it. */
type Wheel = [x: number, y: number, r: number, over: 1 | -1];
const WHEELS: Wheel[] = [[52, 250, 62, 1], [150, 96, 36, 1], [204, 238, 30, -1], [262, 92, 36, 1], [322, 236, 30, -1], [392, 74, 28, 1], [548, 62, 24, 1], [640, 210, 20, -1]];
/** The front edge of the paper, point after point. */
const EDGE = (() => {
  const phi = WHEELS.slice(1).map(([x, y, r, s], i) => { const [a, b, q, o] = WHEELS[i], L = Math.hypot(x - a, y - b); return Math.atan2(y - b, x - a) + Math.asin((o * q - s * r) / L); });
  const at = (w: Wheel, f: number): [number, number] => [w[0] + w[3] * w[2] * Math.sin(f), w[1] - w[3] * w[2] * Math.cos(f)], out: [number, number][] = [];
  WHEELS.forEach((w, i) => { const a = i ? phi[i - 1] : phi[0] - 1.1, b = i < phi.length ? phi[i] : a, n = Math.max(1, Math.round(Math.abs(b - a) / 0.16)); for (let k = 0; k <= n; k++) out.push(at(w, a + ((b - a) * k) / n)); });
  return out;
})();
const P = (p: [number, number][]) => `M${p.map(([x, y]) => `${n1(x)} ${n1(y)}`).join('L')}Z`, plus = ([x, y]: [number, number], k = 1): [number, number] => [x + D[0] * k, y + D[1] * k];
const deep = (x: number, y: number) => (x * D[0] + y * D[1]) / Math.hypot(...D);
/** A wheel: its drum goes back into the machine; what is printed on its face turns. */
const Drum = ({ t, w: [x, y, r], i }: { t: Tone; w: Wheel; i: number }) => {
  const l = Math.hypot(...D), nx = (-D[1] / l) * r, ny = (D[0] / l) * r;
  return (
    <g>
      <Sh d={`M${n1(x - nx)} ${n1(y - ny)}L${n1(x - nx + D[0])} ${n1(y - ny + D[1])}A${r} ${r} 0 0 1 ${n1(x + nx + D[0])} ${n1(y + ny + D[1])}L${n1(x + nx)} ${n1(y + ny)}Z`} f={i ? '#8b8f98' : '#e9dfc6'} h={t(i ? 'e3' : 'g3')} k={K} w={1.300} />
      <circle cx={x} cy={y} r={r} fill={i ? '#b9bdc2' : '#efe6d0'} stroke={K} strokeWidth="1.700" /><circle cx={x} cy={y} r={r} fill={t(i ? 'e1' : 'g2')} />
      <g className="eq-wheel" style={{ transformOrigin: `${x}px ${y}px`, animationDuration: `${n1(r / 5.5)}s` }}>
        {i ? <><circle cx={x} cy={y} r={r * 0.72} fill="none" stroke={K} strokeWidth="1.200" />{[0, 1, 2, 3, 4, 5].map(k => { const a = (k * Math.PI) / 3; return <circle key={k} cx={n1(x + r * 0.5 * Math.cos(a))} cy={n1(y + r * 0.5 * Math.sin(a))} r={n1(r * 0.13)} fill="#4a4e57" stroke={K} strokeWidth="1" />; })}</>
          : <>{[0.86, 0.72, 0.58, 0.44].map(k => <circle key={k} cx={x + 1.5} cy={y} r={r * k} fill="none" stroke="#a2916b" strokeWidth="1" />)}<path d={`M${x} ${y - r * 0.9}V${y - r * 0.4}`} stroke="#a2916b" strokeWidth="1.400" /></>}
        <path d={`M${n1(x - r * 0.24)} ${y}H${n1(x + r * 0.24)}M${x} ${n1(y - r * 0.24)}V${n1(y + r * 0.24)}`} stroke={K} strokeWidth="2.400" />
      </g>
      <circle cx={x} cy={y} r={n1(r * 0.2)} fill={i % 2 ? ROUGE : OR} stroke={K} strokeWidth="1.200" />
    </g>
  );
};
const machine = (t: Tone) => {
  const list: { at: number; el: ReactElement }[] = WHEELS.map((w, i) => ({ at: deep(w[0], w[1]), el: <Drum key={`w${i}`} t={t} w={w} i={i} /> }));
  let run = 0;
  EDGE.slice(1).forEach((q, i) => {
    const p = EDGE[i], l = Math.hypot(q[0] - p[0], q[1] - p[1]);
    // Which face of the paper is turned towards us: the printed one, or its back.
    const face = (q[0] - p[0]) * D[1] - (q[1] - p[1]) * D[0] < 0, long = l > 30, marks: ReactElement[] = [];
    if (long) for (let s = 34 - (run % 34) || 34; s < l - 4; s += 34) {
      const k = s / l, m: [number, number] = [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k], u = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], go = (a: number, b: number): [number, number] => [m[0] + D[0] * a + u[0] * b, m[1] + D[1] * a + u[1] * b];
      marks.push(<g key={s}><path d={P([go(0.1, -28), go(0.9, -28), go(0.9, -23), go(0.1, -23)])} fill={K} /><path d={P([go(0.1, -19), go(0.46, -19), go(0.46, -7), go(0.1, -7)])} fill={[ROUGE, OR, SAPHIR][Math.round(s / 34) % 3]} stroke={K} strokeWidth=".6" /><Ln d={[-18, -14, -10, -6].map(b => { const a = go(0.55, b), z = go(0.9, b); return `M${n1(a[0])} ${n1(a[1])}L${n1(z[0])} ${n1(z[1])}`; }).join('')} k={K} w={1} /></g>);
    }
    run += l;
    list.push({ at: deep((p[0] + q[0]) / 2, (p[1] + q[1]) / 2) + 2, el: <g key={`p${i}`}><path d={P([p, q, plus(q), plus(p)])} fill={face ? '#fffdf6' : '#e0d6bf'} stroke={face ? '#fffdf6' : '#e0d6bf'} strokeWidth="0.6" />{!face && long && <path d={P([p, q, plus(q), plus(p)])} fill={t('e2')} />}{long && face && marks}</g> });
    list.push({ at: deep((p[0] + q[0]) / 2, (p[1] + q[1]) / 2) + (long ? 2.500 : 9), el: <path key={`e${i}`} d={`M${n1(p[0])} ${n1(p[1])}L${n1(q[0])} ${n1(q[1])}M${n1(p[0] + D[0])} ${n1(p[1] + D[1])}L${n1(q[0] + D[0])} ${n1(q[1] + D[1])}`} stroke={K} strokeWidth="1.500" strokeLinecap="round" /> });
  });
  return list.sort((a, b) => a.at - b.at).map(x => x.el);
};
const lamp = (x: number, y: number, l: number) => <g key={x}><path d={`M${x} -4V${y}`} stroke={K} strokeWidth="2.400" /><path d={`M${x - 20} ${y + 15}L${x - 20 - l * 0.42} ${y + l}H${x + 20 + l * 0.42}L${x + 20} ${y + 15}Z`} fill={LUEUR} opacity=".2" /><Sh d={`M${x - 9} ${y}H${x + 9}L${x + 21} ${y + 15}H${x - 21}Z`} f="#23211f" k={K} /><path d={`M${x - 10} ${y + 15}q10 9 20 0z`} fill="#fff6dc" stroke={K} strokeWidth="1" /></g>;
/** The scarf, in a small ad. 0 0 is its corner; 60 × 44. */
export const petite = () => <g><Sh d="M0 0H64V46H0Z" f="#fffdf6" k={K} w={1.400} /><text x="32" y="12" textAnchor="middle" fontSize="10" fontFamily="'Bk Display', Georgia, serif" fill={ROUGE}>PERDU</text><path d="M27 32l-3 11.500l7 1.500l4 -12z" fill={OR} stroke={K} strokeWidth="1" /><path d="M35 31l10 10l5.500 -5l-11 -9z" fill={OR} stroke={K} strokeWidth="1" /><path d="M24.500 41.500l-1 3M27.500 42.500l-1 3M30.500 43l-1 2.500M45.500 40.500l2.500 2M47.500 38.500l2.500 2M49.500 36.500l2.500 1.500" stroke={OR} strokeWidth="1.300" /><path d="M26.500 35.500l7 1.800M25.500 39l7 1.700M39 35l5 -4.500M42 38l5.500 -5" stroke="#8a5a1c" strokeWidth="1.300" />
  <path fillRule="evenodd" d="M17 20.500C17 13 47 13 47 20.500C47 28 38 31.500 32 31.500C26 31.500 17 28 17 20.500ZM23.500 20C23.500 23.500 28 25 32 25C36 25 40.500 23.500 40.500 20C40.500 17 23.500 17 23.500 20Z" fill={OR} stroke={K} strokeWidth="1" /><path d="M19.500 24l4 -2M44.500 24l-4 -2M25 28.500l2 -3.500M21 16.500l3.500 2M43 16.500l-3.500 2M32 15v2.600" stroke="#8a5a1c" strokeWidth="1.300" /><path d="M30 25.500q4 -2 8 .5l1.500 5.500q-5 3 -9.500 1.500z" fill={OR} stroke={K} strokeWidth="1" /></g>;
export const Presse = (side: 0 | 1): Drawing => t => (
  <g>
    <path d="M-10 -10H610V430H-10Z" fill="#6a4a3c" /><path d="M-10 -10H610V430H-10Z" fill={t('k3')} /><Ln d={Array.from({ length: 15 }, (_, r) => `M-10 ${r * 22 + 8}H610${Array.from({ length: 17 }, (_, i) => `M${i * 38 + (r % 2) * 19 - 8} ${r * 22 + 8}v22`).join('')}`).join('')} k="#4a3127" w={0.9} />
    {/* the night outside */}
    {[36, 170, 304, 438].map((x, i) => <g key={x}><Sh d={`M${x} 214V74Q${x} 14 ${x + 46} 14T${x + 92} 74V214Z`} f="#2c3e55" h={t('e2')} k={K} w={2.400} />{i === 2 && <circle cx={x + 34} cy="58" r="13" fill="#fff6dc" />}{[[14, 60], [62, 40], [72, 90], [24, 100], [52, 74]].map(([a, b]) => <circle key={a} cx={x + a} cy={b + i * 5} r="1.300" fill={PAPIER} />)}<path d={`M${x + 46} 14V214M${x} 74H${x + 92}M${x} 144H${x + 92}`} stroke={K} strokeWidth="2.600" /></g>)}
    {/* the frame behind the wheels */}
    <Sh d="M104 344V56Q104 40 120 40H440Q456 40 456 56V344H424V72H136V344Z" f={VERT} h={t('e2')} k={K} w={1.700} /><Sh d="M136 160H424V182H136Z" f={VERT} h={t('e3')} k={K} w={1.500} />{[120, 440].flatMap(x => [70, 110, 150, 210, 250, 290].map(y => <circle key={`${x}${y}`} cx={x} cy={y} r="4" fill={OR} stroke={K} strokeWidth="1.100" />))}
    {lamp(108, 20, 300)}{lamp(486, 2, 260)}
    {machine(t)}
    {/* the floor, and those who work */}
    <path d="M-10 318H610V430H-10Z" fill="#3a2a22" stroke={K} strokeWidth="1.400" /><path d="M-10 318H610V430H-10Z" fill={t('e2')} />
    <Walker t={t} x={262} y={336} s={1.02} coat={SAPHIR} hair="beanie" hat={ROUGE} dye="#3a1d14" skin={PEAU[2]} to={-1} with="paper" ink={K} tone="e2" cut="jacket" /><Walker t={t} x={128} y={338} s={0.98} coat={OR} hair="bun" dye="#8d8d92" skin={PEAU[0]} to={1} up ink={K} tone="k1" />
    {side === 1 && <>
      {[0, 1, 2, 3, 4, 5].map(i => <Sh key={i} d={`M${318 + (i % 2) * 4} ${408 - i * 6}h64v7h-64z`} f={i % 3 ? PAPIER : GREGE} k={K} w={1} />)}<path d="M350 372V414" stroke={ROUGE} strokeWidth="2.400" />
      <path d="M344 116L590 100L598 416H352Z" fill={K} opacity=".4" /><Sh d="M330 108L578 102L582 404L336 410Z" f="#fffdf6" k={K} w={1.800} /><path d="M340 117L569 111.500" stroke={K} strokeWidth="1.200" /><path d="M343 401L573 395.500" stroke={K} strokeWidth="1.200" />
      <g transform="translate(503 340) rotate(-1.4)">{petite()}</g>
      <Sh d="M352 100l12 -1l1 18l-12 1zM544 95l12 -1l1 18l-12 1z" f={OR} k={K} w={1.200} />
    </>}
    {side === 0 && <path d="M-2 340H302V421H-2Z" fill={K} />}
  </g>
);
/** Page seven, on the breakfast table. 300 × 92. */
export const coupure: Drawing = t => (
  <g>
    <path d="M0 0H300V92H0Z" fill="#8a5a2e" /><path d="M0 0H300V92H0Z" fill={t('k3')} />
    <Sh d="M-10 10L196 -8L210 96H-6Z" f="#fffdf6" k={K} w={1.400} /><path d="M0 24L190 8" stroke={K} strokeWidth="6" /><Ln d={[34, 41, 48, 55, 62, 69, 76, 83].map(y => `M4 ${y}L58 ${y - 5}M66 ${y - 5.500}L118 ${y - 10}`).join('')} k="#8b8477" w={1.500} /><path d="M1 30L191 14" stroke={K} strokeWidth="1" />
    <g transform="translate(126 26) rotate(-5) scale(1.120)">{petite()}</g>
    <path d="M120 21L203 13L211 77L127 86Z" fill="none" stroke={ROUGE} strokeWidth="2.600" strokeLinecap="round" />
    <ellipse cx="252" cy="52" rx="36" ry="28" fill={PAPIER} stroke={K} strokeWidth="1.500" /><ellipse cx="252" cy="51" rx="23" ry="18" fill={GREGE} stroke={K} strokeWidth="1.200" /><ellipse cx="252" cy="49" rx="18" ry="13.500" fill="#3a2418" stroke={K} strokeWidth="1.300" /><path d="M240 47q6 -6 12 -2t13 -2" fill="none" stroke="#c98d52" strokeWidth="2" /><path d="M274 44q11 -2 10 7t-14 6" fill="none" stroke={K} strokeWidth="2.800" />
    <Sh d="M196 88L230 66L235 72L202 95Z" f={ROUGE} h={t('k1')} k={K} w={1.200} /><Sh d="M196 88L193 94L202 95Z" f={PEAU[0]} k={K} w={0.9} />
  </g>
);
