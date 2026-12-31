// The seven pictures that open the chapters, in the same flat colours as the
// pictures of the scenes and of the themes.
import type { ReactNode } from 'react';
import { MAPLE, seeded, ticks } from '../../art/geometry';
import { slice } from '../../tcf/art/slice';
import { B, C, K, M, N, P, PD, S, T, TD, W } from './iconList';
import { IconAt } from './Icons';
import { Microphone } from './Microphone';

const rows = (x: number, y: number, w: number[], step = 8) => w.map((n, i) => `M${x} ${y + i * step}h${n}`).join('');
/** From one minute of the test to another, on a dial of twelve minutes. */
const part = (a: number, b: number) => slice(0, 0, 44, 74, a * 5, b * 5);

function TheTest() {
  const parts: [number, number, string][] = [[0, 2, '#8b7f9e'], [2, 7.5, T], [7.5, 12, C]];
  return (
    <>
      <rect width="240" height="300" fill={P} />
      <path d="M0 244H240V300H0Z" fill={PD} />
      <g transform="translate(120 112)">
        <circle r="88" fill={PD} /><circle r="84" fill={K} />
        {parts.map(([a, b, ink]) => <path key={a} d={part(a, b)} fill={ink} stroke={K} strokeWidth="2" />)}
        <path d={part(2, 4)} fill="#fff" opacity=".3" />
        <path d={ticks(0, 0, 77, 81.5, 12)} stroke={PD} strokeWidth="2.200" /><path d={ticks(0, 0, 78.500, 81.500, 60)} stroke={PD} strokeWidth=".8" />
        <circle r="41" fill={PD} /><text y="8" textAnchor="middle" fontSize="38" className="bk-cover-serif" fill={K}>12</text><text y="21" textAnchor="middle" fontSize="7.500" className="bk-cover-caps" fill={M}>minutes</text>
        <g className="bk-cover-serif" fill={K} fontSize="20" textAnchor="middle"><text x="29.500" y="-44">1</text><text x="30" y="58">2</text><text x="-54" y="-17">3</text></g>
      </g>
      <g transform="translate(60 252)"><path d="M-34 -22H34V48H-34Z" fill={K} /><path d="M-34 -22H34V-10H-34Z" fill={T} /><path d={rows(-26, 3, [50, 42, 52, 30], 9)} stroke={B} strokeWidth="2.400" /></g>
      <g transform="translate(180 252)"><path d="M-34 -22H34V48H-34Z" fill={K} /><path d="M-34 -22H34V-10H-34Z" fill={C} /><path d={rows(-26, 3, [48, 52, 40, 34], 9)} stroke={B} strokeWidth="2.400" /></g>
      <g transform="translate(120 226) scale(.92)"><Microphone body={N} head={M} mesh={PD} band={K} /></g>
    </>
  );
}

/** A lamp in the shape of a question, over two chairs. */
function TheQuestion() {
  const chair = (flip: 1 | -1) => (
    <g transform={`translate(${120 + flip * 76} 232) scale(${-flip} 1)`}>
      <path d="M-16 -46H-10V54H-16Z" fill={W} /><path d="M-17 -48H-9V-8H-17Z" fill={M} /><path d="M-16 0H20V8H-16Z" fill={M} /><path d="M14 8H20V54H14Z" fill={W} />
    </g>
  );
  return (
    <>
      <rect width="240" height="300" fill={T} />
      <path d="M120 150L236 300H4Z" fill={B} opacity=".45" /><path d="M120 150L190 300H50Z" fill={K} opacity=".4" />
      <path d="M0 278H240V300H0Z" fill={TD} />
      <path d="M120 0V8" stroke={PD} strokeWidth="3" />
      <path d="M84 62C84 32 100 18 122 18C146 18 160 34 160 56C160 86 120 84 120 118" fill="none" stroke={K} strokeWidth="19" strokeLinecap="round" />
      <path d="M84 62C84 32 100 18 122 18C146 18 160 34 160 56C160 86 120 84 120 118" fill="none" stroke={C} strokeWidth="2.200" strokeLinecap="round" strokeDasharray="1 7" />
      <circle cx="120" cy="150" r="13" fill={M} /><path d={ticks(120, 150, 18, 25, 16)} stroke={M} strokeWidth="2.200" strokeLinecap="round" />
      {chair(-1)}{chair(1)}
      <path d="M78 218H162V226H78Z" fill={PD} /><path d="M114 226H126V280H114ZM100 280H140V286H100Z" fill={PD} />
      <path d="M92 212.500L112 209L114 217L94 218Z" fill={K} /><path d="M136 206H146L144.500 218H137.500Z" fill={C} /><path d="M146 209a4 4 0 0 1-.8 6" fill="none" stroke={C} strokeWidth="2" />
    </>
  );
}

/** A house with fifteen windows: one scene behind each of them. */
function TheHouse() {
  return (
    <>
      <rect width="240" height="300" fill={B} />
      <circle cx="206" cy="24" r="13" fill={M} />
      <path d="M22 26H218V300H22Z" fill={C} /><path d="M16 16H224V27H16Z" fill={PD} /><path d="M44 4H60V16H44ZM176 6H190V16H176Z" fill={PD} />
      {Array.from({ length: 15 }, (_, i) => {
        const x = 34 + (i % 3) * 60, y = 34 + Math.floor(i / 3) * 50;
        return (
          <g key={i}>
            <path d={`M${x - 3} ${y - 3}h58v45h-58z`} fill={K} /><IconAt id={`s-${i + 1}`} x={x} y={y} w={52} h={39} box="0 4 64 48" />
            <path d={`M${x + 26} ${y}v39M${x} ${y + 13}h52`} stroke={K} strokeWidth="1.100" opacity=".55" /><path d={`M${x - 6} ${y + 42}h64v3.500h-64z`} fill={PD} opacity=".55" />
          </g>
        );
      })}
      <path d="M0 292H240V300H0Z" fill={PD} />
    </>
  );
}

/** Three waves carry the voice: the idea, the explanation, the example. */
function TheVoice() {
  const wave = (y: number, h: number, ink: string) => <path d={`M0 ${y}C30 ${y - h} 50 ${y - h} 80 ${y}S130 ${y + h} 160 ${y}S210 ${y - h} 240 ${y}V300H0Z`} fill={ink} />;
  return (
    <>
      <rect width="240" height="300" fill={S} />
      <circle cx="120" cy="88" r="76" fill="#f3e2b8" /><circle cx="120" cy="88" r="57" fill={S} /><circle cx="120" cy="88" r="42" fill="#f3e2b8" />
      <g transform="translate(120 84) scale(1.120)"><Microphone body={PD} head={K} mesh={P} band={M} /></g>
      <path d="M108 172H132V206H108Z" fill={PD} />
      {wave(196, 15, C)}{wave(229, 17, M)}{wave(262, 16, T)}
      <g className="bk-cover-serif" fontSize="19" fill={K}><text x="14" y="219" fill={K}>l’idée</text><text x="114" y="257" fill={PD}>l’explication</text><text x="22" y="287">l’exemple</text></g>
    </>
  );
}

function Themes() {
  const cells: (string | { t: string; ink: string })[] = ['d-1', 'd-7', 'd-3', { t: 'oui,', ink: T }, 'd-4', 'd-5', 'd-6', 'd-2', { t: 'mais…', ink: C }, 'd-9', 'd-8', 'd-10'];
  return (
    <>
      <rect width="240" height="300" fill={K} />
      {cells.map((c, i) => {
        const x = 7 + (i % 3) * 76, y = 7 + Math.floor(i / 3) * 72;
        return typeof c === 'string'
          ? <IconAt key={i} id={c} x={x} y={y} w={74} h={70} box="0 2 64 60" />
          : <g key={i}><path d={`M${x} ${y}h74v70h-74z`} fill={c.ink} /><text x={x + 37} y={y + 43} textAnchor="middle" fontSize={i === 3 ? 31 : 23} className="bk-cover-serif" fill={K}>{c.t}</text></g>;
      })}
    </>
  );
}

/** Three shelves of words. */
const SPINES = (() => {
  const next = seeded(11), inks = [C, T, M, K, P, B, N];
  let last = '';
  return [0, 1, 2].map(row => {
    const list: { x: number; w: number; h: number; ink: string; mark: number }[] = [];
    for (let x = 20; x < 214;) {
      const w = 11 + Math.floor(next() * 9), h = 54 + Math.floor(next() * 20);
      let ink = inks[Math.floor(next() * inks.length)];
      if (ink === last) ink = inks[(inks.indexOf(ink) + 1) % inks.length];
      last = ink;
      if (x + w > 221) break;
      list.push({ x, w, h, ink, mark: Math.floor(next() * 3) });
      x += w + 1.2;
    }
    return { y: 96 + row * 92, list };
  });
})();
function Shelves() {
  return (
    <>
      <rect width="240" height="300" fill={PD} />
      <path d="M8 6H232V294H8Z" fill={W} /><path d="M16 14H224V286H16Z" fill="#5e3719" />
      {SPINES.map(({ y, list }) => (
        <g key={y}>
          {list.map(s => (
            <g key={s.x}>
              <path d={`M${s.x} ${y - s.h}h${s.w}v${s.h}h${-s.w}z`} fill={s.ink} /><path d={`M${s.x} ${y - s.h}h2.400v${s.h}h-2.400z`} fill="#fff" opacity=".18" />
              {s.mark === 0 && <path d={`M${s.x} ${y - s.h + 8}h${s.w}M${s.x} ${y - 9}h${s.w}`} stroke={s.ink === M ? PD : M} strokeWidth="2" />}
              {s.mark === 1 && <path d={`M${s.x + s.w / 2 - 2} ${y - s.h + 12}h4v26h-4z`} fill={s.ink === K ? C : K} />}
              {s.mark === 2 && <circle cx={s.x + s.w / 2} cy={y - 14} r="3" fill={s.ink === M ? P : M} />}
            </g>
          ))}
          <path d={`M12 ${y}H228V${y + 8}H12Z`} fill={W} /><path d={`M12 ${y + 8}H228V${y + 11}H12Z`} fill={PD} opacity=".4" />
        </g>
      ))}
    </>
  );
}

/** The table on the day: the microphone, a glass of water, the passport, the clock. */
function TheDay() {
  return (
    <>
      <rect width="240" height="300" fill={M} />
      <path d="M136 22H220V126H136Z" fill={K} /><path d="M141 27H215V121H141Z" fill={B} /><circle cx="196" cy="54" r="13" fill={C} /><path d="M141 98Q160 82 178 96T215 90V121H141Z" fill={T} /><path d="M178 27V121M141 70H215" stroke={K} strokeWidth="3.600" />
      <g transform="translate(66 70)"><circle r="45" fill={PD} /><circle r="39" fill={K} /><path d={ticks(0, 0, 31, 35.500, 12)} stroke={PD} strokeWidth="2.600" /><path d="M0 0V-25M0 0L-17 -9" stroke={PD} strokeWidth="4" strokeLinecap="round" /><circle r="3.600" fill={C} /></g>
      <path d="M0 214H240V300H0Z" fill={P} /><path d="M0 214H240V221H0Z" fill="#fff" opacity=".12" />
      <path d="M92 262a30 8 0 0 0 60 0a30 8 0 0 0-60 0" fill={PD} /><path d="M118.500 222H125.500V262H118.500Z" fill={PD} /><g transform="translate(122 150)"><Microphone body={N} head={K} mesh={P} band={C} /></g>
      <g transform="translate(196 178)"><path d="M-17 0H17L13 62H-13Z" fill="#fff" opacity=".45" /><path d="M-15.300 24H15.300L13 62H-13Z" fill={B} /><path d="M-17 0H17L13 62H-13Z" fill="none" stroke={K} strokeWidth="2.400" /></g>
      <g transform="translate(48 244) rotate(-9)"><path d="M-28 -36H28V38H-28Z" fill={T} /><path d="M-28 -36H-23V38H-28Z" fill={TD} /><path d={MAPLE} transform="translate(2 -7) scale(27)" fill={M} /><path d="M-12 20H16M-7 27H11" stroke={M} strokeWidth="2.600" /></g>
      <g transform="translate(182 274) rotate(5)"><path d="M-42 -20H42V30H-42Z" fill={K} /><path d="M-34 -12H-8V-5H-34Z" fill={C} /><path d={rows(-34, 4, [66, 52], 8)} stroke={B} strokeWidth="2.800" /></g>
    </>
  );
}

const PLATES: Record<string, () => ReactNode> = { oral: TheTest, ask: TheQuestion, scenes: TheHouse, argue: TheVoice, themes: Themes, words: Shelves, day: TheDay };
export function Plate({ id }: { id: string }) {
  const Art = PLATES[id];
  return <svg className="bk-plate-art" viewBox="0 0 240 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><Art /></svg>;
}
