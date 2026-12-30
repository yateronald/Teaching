// The nine pictures that open the chapters, in the same flat colours as the
// pictures of the topics.
import type { ReactNode } from 'react';
import { MAPLE, ticks } from '../../art/geometry';
import { B, C, G, GD, ICONS, K, M, N, S } from './iconList';
import { IconAt } from './Icons';
import { slice } from './slice';

const lines = (x: number, y: number, w: number[], step = 8) => w.map((n, i) => `M${x} ${y + i * step}h${n}`).join('');

/** A fountain pen lying down, its tip at 0 0, 150 long. */
const Pen = ({ body = GD, nib = M }: { body?: string; nib?: string }) => (
  <g>
    <path d="M0 0C10 -2 20 -8 30 -8V8C20 8 10 2 0 0Z" fill={nib} /><path d="M2 0H20" stroke="#6b4312" strokeWidth=".8" /><circle cx="21" cy="0" r="1.8" fill="#6b4312" />
    <path d="M30 -8.5H38V8.500H30Z" fill={K} /><path d="M38 -9.5H140a9.5 9.5 0 0 1 0 19H38Z" fill={body} /><path d="M42 -6H138" stroke="#fff" strokeWidth="1.8" opacity=".28" strokeLinecap="round" /><path d="M84 -9.5H90V9.500H84Z" fill={M} />
  </g>
);

function TheTest() {
  const parts: [number, number, string][] = [[0, 2, K], [2, 12, G], [12, 30, M], [30, 55, C], [55, 60, B]];
  return (
    <>
      <rect width="240" height="300" fill={N} />
      <g transform="translate(120 96)">
        <circle r="78" fill="#142345" /><circle r="74" fill={K} />
        {parts.map(([a, b, ink]) => <path key={a} d={slice(0, 0, 40, 68, a, b)} fill={ink} stroke={K} strokeWidth="1.4" />)}
        <path d={ticks(0, 0, 69.5, 73, 60)} stroke={N} strokeWidth=".9" /><path d={ticks(0, 0, 68, 73.5, 12)} stroke={N} strokeWidth="1.8" />
        <circle r="38" fill={N} /><text y="9" textAnchor="middle" fontSize="35" className="bk-cover-serif" fill={K}>60</text><text y="21" textAnchor="middle" fontSize="7" className="bk-cover-caps" fill={M}>minutes</text>
      </g>
      <g transform="translate(66 240) rotate(-14)"><path d="M-32 -42H32V60H-32Z" fill={K} /><path d="M-32 -42H32V-30H-32Z" fill={G} /><path d={lines(-24, -18, [46, 40, 48, 30], 9)} stroke={B} strokeWidth="2" /><text x="-25" y="45" fontSize="26" className="bk-cover-serif" fill={G}>1</text></g>
      <g transform="translate(176 240) rotate(13)"><path d="M-32 -42H32V60H-32Z" fill={K} /><path d="M-32 -42H32V-30H-32Z" fill={C} /><path d={lines(-24, -18, [48, 42, 46, 34], 9)} stroke={B} strokeWidth="2" /><text x="12" y="45" fontSize="26" className="bk-cover-serif" fill={C}>3</text></g>
      <g transform="translate(120 238)"><path d="M-34 -44H34V66H-34Z" fill={K} /><path d="M-34 -44H34V-31H-34Z" fill={M} /><path d={lines(-26, -18, [50, 44, 52, 48, 28], 9)} stroke={B} strokeWidth="2" /><text x="-6" y="48" fontSize="28" className="bk-cover-serif" fill="#b87508">2</text></g>
      <g transform="translate(140 262) rotate(-32)"><Pen /></g>
    </>
  );
}

function Letter() {
  return (
    <>
      <rect width="240" height="300" fill={G} />
      <path d="M0 214H240V300H0Z" fill={GD} />
      <g stroke={K} strokeWidth="1.5" fill="none" opacity=".5"><path d="M146 38q10-6 20 0t20 0 20 0 20 0 20 0M146 48q10-6 20 0t20 0 20 0 20 0 20 0M146 58q10-6 20 0t20 0 20 0 20 0 20 0" /></g>
      <circle cx="128" cy="48" r="22" fill="none" stroke={K} strokeWidth="1.5" opacity=".6" /><circle cx="128" cy="48" r="15" fill="none" stroke={K} strokeWidth="1" opacity=".6" /><path d={MAPLE} transform="translate(128 48) scale(17)" fill={K} opacity=".7" />
      <path d="M34 146L120 78L206 146Z" fill="#c9a05a" />
      <path d="M50 60H190V210H50Z" fill={K} />
      <g><path d={lines(62, 80, [44])} stroke={C} strokeWidth="4" /><path d={lines(62, 96, [96, 70], 9)} stroke={M} strokeWidth="3.6" /><path d={lines(62, 118, [112, 106, 88], 9)} stroke={G} strokeWidth="3.6" /><path d={lines(62, 149, [80], 9)} stroke={B} strokeWidth="3.6" /></g>
      <path d="M34 146L120 204L206 146V252H34Z" fill={S} /><path d="M34 252L104 192M206 252L136 192" stroke="#c9a05a" strokeWidth="1.6" /><path d="M34 146L120 208L206 146" fill="none" stroke="#c9a05a" strokeWidth="1.6" />
      <circle cx="120" cy="208" r="15" fill={C} /><text x="120" y="214.5" textAnchor="middle" fontSize="18" className="bk-cover-serif" fill={K}>1</text>
      <g transform="translate(24 282) rotate(-7)"><Pen body={N} /></g>
    </>
  );
}

const BOXES = Array.from({ length: 12 }, (_, i) => `t1-${i + 1}`);
function LetterBoxes() {
  return (
    <>
      <rect width="240" height="300" fill={B} />
      <path d="M12 12H228V278H12Z" fill={GD} />
      {BOXES.map((id, i) => {
        const x = 20 + (i % 3) * 68, y = 20 + Math.floor(i / 3) * 64;
        return (
          <g key={id}>
            <path d={`M${x} ${y}h64v60h-64z`} fill={i % 2 ? '#c79a4a' : '#d9b062'} />
            <path d={`M${x + 8} ${y + 6}h48v5h-48z`} fill={GD} />
            <IconAt id={id} x={x + 14} y={y + 15} s={36} />
            <path d={`M${x + 14} ${y + 15}h36v36h-36z`} fill="none" stroke={GD} strokeWidth="1.2" />
            <circle cx={x + 57} cy={y + 34} r="2.2" fill={GD} /><text x={x + 32} y={y + 58} textAnchor="middle" fontSize="6" className="bk-cover-serif" fill={GD}>{i + 1}</text>
          </g>
        );
      })}
      <path d="M43 28L70 22L73 34L46 40Z" fill={K} transform="translate(0 -12)" /><path d="M176 158L208 154L209 166L177 170Z" fill={K} transform="translate(-2 -8)" />
      <path d="M0 284H240V300H0Z" fill={C} />
    </>
  );
}

function Road() {
  return (
    <>
      <rect width="240" height="300" fill={M} />
      <circle cx="158" cy="78" r="34" fill={K} />
      <path d="M0 122Q50 84 106 112T240 96V200H0Z" fill={C} /><path d="M0 146Q70 112 140 142T240 128V220H0Z" fill="#b8432f" />
      <path d="M0 172Q60 150 130 170T240 160V300H0Z" fill={GD} />
      {/* The road comes out of the notebook. */}
      <path d="M118 206C84 196 74 184 104 176C134 168 150 164 128 156C112 150 122 145 134 141L138 142C130 147 126 151 142 157C166 166 150 176 126 184C108 190 122 198 146 206Z" fill={K} />
      <path d="M20 214Q70 194 120 212Q170 194 220 214V288Q170 270 120 288Q70 270 20 288Z" fill={N} />
      <path d="M26 208Q72 190 120 208Q168 190 214 208V280Q168 262 120 280Q72 262 26 280Z" fill={K} /><path d="M120 208V280" stroke={S} strokeWidth="2" />
      <path d="M110 204.5C112 214 104 224 88 232C74 239 58 244 44 262" fill="none" stroke={C} strokeWidth="3" strokeLinecap="round" strokeDasharray="6 5" />
      <path d="M130 222q38-12 74-1M130 234q38-12 74-1M130 246q38-12 74-1M130 258q30-10 50-5" fill="none" stroke={B} strokeWidth="2.4" />
      <path d="M36 218q20-7 40-4M36 230q12-4 24-4" fill="none" stroke={B} strokeWidth="2.4" />
      <g fill={N}><path d="M58 152l2-16h2l2 16zM56 126h14l5 5-5 5h-14z" /><path d="M196 146l1.6-13h2l1.6 13zM206 124h-13l-4.5 4.5 4.5 4.5h13z" /></g>
      <path d="M52 40q9-9 16 0q7-9 16 0M92 58q6-6 11 0q5-6 11 0" fill="none" stroke={N} strokeWidth="2.4" strokeLinecap="round" />
    </>
  );
}

function Photos() {
  const rows = [[34, ['t2-1', 't2-2', 't2-3']], [110, ['t2-4', 't2-5', 't2-6', 't2-7']], [190, ['t2-8', 't2-9', 't2-10']]] as const;
  return (
    <>
      <rect width="240" height="300" fill={N} />
      <path d="M0 268H240V300H0Z" fill="#142345" />
      {rows.map(([y, list], r) => {
        const s = list.length === 4 ? 40 : 52, gap = 240 / list.length;
        return (
          <g key={r}>
            <path d={`M-4 ${y - 12}Q120 ${y + 12} 244 ${y - 12}`} fill="none" stroke={K} strokeWidth="1.2" />
            {list.map((id, i) => {
              const x = gap * (i + 0.5), top = y - 12 + 12 * (1 - ((x - 120) / 124) ** 2), tilt = [-3, 2.5, -2, 3.5][(i + r) % 4];
              return (
                <g key={id} transform={`translate(${x.toFixed(1)} ${top.toFixed(1)}) rotate(${tilt})`}>
                  <path d={`M${-s / 2 - 4} 2h${s + 8}v${s + 15}h${-s - 8}z`} fill={K} /><IconAt id={id} x={-s / 2} y={6} s={s} />
                  <path d="M-2.5 -5h5v12h-5z" fill={M} />
                </g>
              );
            })}
          </g>
        );
      })}
    </>
  );
}

function Balance() {
  const pan = (x: number, y: number, ink: string, sign: ReactNode) => (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 -62L-34 0M0 -62L34 0" stroke={N} strokeWidth="1.5" fill="none" />
      <path d="M-22 -46H22V-2H-22Z" fill={K} /><path d="M-22 -46H22V-38H-22Z" fill={ink} /><path d={lines(-16, -31, [32, 26, 30, 18], 7)} stroke={B} strokeWidth="2" />
      <path d="M-38 0H38C34 15 18 20 0 20S-34 15 -38 0Z" fill={ink} />{sign}
    </g>
  );
  return (
    <>
      <rect width="240" height="300" fill={S} />
      <path d="M0 0H120V300H0Z" fill="#f3e2b8" />
      <path d="M0 252H240V300H0Z" fill={C} /><path d="M120 252H240V300H120Z" fill="#c24a37" />
      {/* The pillar is a pen, its nib up. */}
      <g transform="translate(120 44) rotate(90)"><path d="M0 0C14 -3 30 -13 44 -12V12C30 13 14 3 0 0Z" fill={M} /><path d="M3 0H29" stroke="#6b4312" strokeWidth="1" /><circle cx="31" cy="0" r="2.4" fill="#6b4312" /><path d="M44 -12.5H54V12.500H44Z" fill={K} /><path d="M54 -13H198V13H54Z" fill={G} /><path d="M54 -13H198V-5H54Z" fill="#fff" opacity=".12" /><path d="M98 -13H106V13H98Z" fill={M} /></g>
      <path d="M78 252C82 236 96 232 104 232H136C144 232 158 236 162 252Z" fill={GD} />
      <g transform="rotate(-5 120 106)"><path d="M52 102H188a4 4 0 0 1 0 8H52a4 4 0 0 1 0-8Z" fill={N} /></g>
      <circle cx="120" cy="106" r="8" fill={M} />
      {pan(54, 176, N, <path d="M-5 10H5" stroke={K} strokeWidth="2.4" />)}
      {pan(186, 164, C, <path d="M-5 10H5M0 5V15" stroke={K} strokeWidth="2.4" />)}
    </>
  );
}

function Debates() {
  const cells: (string | { t: string; ink: string })[] = ['t3-1', 't3-3', 't3-5', 't3-6', { t: 'pour', ink: G }, 't3-4', 't3-8', { t: 'contre', ink: C }, 't3-10', 't3-2', 't3-9', 't3-7'];
  return (
    <>
      <rect width="240" height="300" fill={K} />
      {cells.map((c, i) => {
        const x = 7 + (i % 3) * 76, y = 7 + Math.floor(i / 3) * 72;
        return typeof c === 'string'
          ? <svg key={i} x={x} y={y} width="74" height="70" viewBox="0 2 64 60"><rect width="64" height="64" fill={ICONS[c].b} />{ICONS[c].art}</svg>
          : <g key={i}><path d={`M${x} ${y}h74v70h-74z`} fill={c.ink} /><text x={x + 37} y={y + 43} textAnchor="middle" fontSize={c.t === 'pour' ? 27 : 23} className="bk-cover-serif" fill={K}>{c.t}</text></g>;
      })}
    </>
  );
}

function TypeCase() {
  const glyphs = ['é', 'à', 'ç', 'è', 'ê', 'œ', 'ù', '«', '»', 'î', '’', 'ë', 'â', 'ô', '?', '!'];
  const inks = [C, K, M, B, K, C, B, M];
  return (
    <>
      <rect width="240" height="300" fill={GD} />
      <path d="M10 10H230V290H10Z" fill="#7a4a26" /><path d="M16 16H224V284H16Z" fill="#5e3719" />
      {glyphs.map((g, i) => {
        const x = 19 + (i % 4) * 51, y = 19 + Math.floor(i / 4) * 66;
        return (
          <g key={g}>
            <path d={`M${x} ${y}h48.500v63.500h-48.5z`} fill="#8f5a30" /><path d={`M${x} ${y}h48.500v7h-48.5z`} fill="#472810" opacity=".55" />
            <path d={`M${x + 8} ${y + 13}h33v42h-33z`} fill={inks[(i * 3 + Math.floor(i / 4)) % 8]} /><path d={`M${x + 8} ${y + 50}h33v5h-33z`} fill="#2b1708" opacity=".28" />
            <text x={x + 24.5} y={y + 43} textAnchor="middle" fontSize="31" className="bk-cover-serif" fill={inks[(i * 3 + Math.floor(i / 4)) % 8] === K ? N : i % 3 ? N : K}>{g}</text>
          </g>
        );
      })}
    </>
  );
}

function Kit() {
  return (
    <>
      <rect width="240" height="300" fill={M} />
      {/* alarm clock */}
      <g transform="translate(66 76)"><path d="M-34 -32L-18 -46M34 -32L18 -46" stroke={GD} strokeWidth="12" strokeLinecap="round" /><path d="M-22 34L-30 46M22 34L30 46" stroke={N} strokeWidth="6" strokeLinecap="round" /><circle r="40" fill={C} /><circle r="31" fill={K} /><path d={ticks(0, 0, 24, 28, 12)} stroke={N} strokeWidth="2" /><path d="M0 0V-20M0 0L14 6" stroke={N} strokeWidth="3.4" strokeLinecap="round" /><circle r="3.2" fill={C} /></g>
      {/* bottle */}
      <g transform="translate(188 24)"><path d="M-10 0H10V12H-10Z" fill={N} /><path d="M-9 12H9C9 24 18 28 18 40V112a7 7 0 0 1-7 7H-11a7 7 0 0 1-7-7V40C-18 28 -9 24 -9 12Z" fill={B} /><path d="M-18 56H18V88H-18Z" fill={K} /><path d="M0 62C-5 69 -8 72 -8 76a8 7 0 0 0 16 0C8 72 5 69 0 62Z" fill={G} /></g>
      {/* passport */}
      <g transform="translate(66 204) rotate(-9)"><path d="M-32 -44H32V48H-32Z" fill={GD} /><path d="M-32 -44H-26V48H-32Z" fill="#052e22" /><circle cy="-6" r="17" fill="none" stroke={M} strokeWidth="2.4" /><path d="M-17 -6H17M0 -23C-10 -14 -10 2 0 11C10 2 10 -14 0 -23" fill="none" stroke={M} strokeWidth="1.9" /><path d="M-15 26H17M-9 33H11" stroke={M} strokeWidth="2.6" /></g>
      {/* convocation */}
      <g transform="translate(168 214) rotate(6)"><path d="M-44 -52H44V60H-44Z" fill={K} /><path d="M-36 -44H-10V-34H-36Z" fill={C} /><path d={lines(-36, -22, [72, 60, 68, 40], 9)} stroke={B} strokeWidth="2.6" /><path d="M10 24H36V50H10Z" fill="none" stroke={N} strokeWidth="2" /><path d="M16 37L21 43L31 30" fill="none" stroke={G} strokeWidth="3.6" /><path d="M-36 28H-2M-36 38H-10" stroke={N} strokeWidth="2.6" /></g>
      <g transform="translate(84 286) rotate(-9)"><Pen body={N} nib={K} /></g>
      {/* rubber */}
      <g transform="translate(34 280) rotate(12)"><path d="M-20 -9H20V9H-20Z" fill={K} /><path d="M-20 -9H2V9H-20Z" fill={C} /></g>
    </>
  );
}

const PLATES: Record<string, () => ReactNode> = {
  test: TheTest, 'task-1': Letter, 'topics-1': LetterBoxes, 'task-2': Road, 'topics-2': Photos, 'task-3': Balance, 'topics-3': Debates, lexicon: TypeCase, kit: Kit,
};
export function Plate({ id }: { id: string }) {
  const Art = PLATES[id];
  return <svg className="bk-plate-art" viewBox="0 0 240 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><Art /></svg>;
}
