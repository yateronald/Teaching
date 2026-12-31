// The cover of « Le jour et la nuit »: one house, cut in two by the light. What is white on one
// side is dark on the other. Each finished chapter lights one of its twelve windows.
// The library loads this file for everybody: it borrows nothing from the pages.
import { memo, type ReactNode } from 'react';
import './cover.css';

const K = '#10163a', W = '#fffaf0', Y = '#ffc629', M = 155.5;
const DAY = { sky: W, ink: K, wall: K, glass: W, far: '#dfe4f3' }, NIGHT: typeof DAY = { sky: K, ink: W, wall: W, glass: K, far: '#232c66' };
const COLS = [110, M, 201], ROWS = [234, 268, 302];

/** The whole picture, in the colours of one side: it is printed twice, and each half shows its own. */
function House({ c, won, night }: { c: typeof DAY; won: boolean[]; night?: boolean }) {
  return (
    <>
      <path d="M0 0H305.5V431H0Z" fill={c.sky} />
      <circle cx={M} cy="252" r="99" fill={night ? '#8d9ad8' : Y} />
      {night && <g fill="#7a88ca"><circle cx="239" cy="246" r="7" /><circle cx="236" cy="278" r="5" /><circle cx="214" cy="180" r="4" /><circle cx="238" cy="214" r="3" /></g>}
      {night ? [[270, 168, 1.4], [288, 186, 1.7], [292, 250, 1.1], [276, 222, 1.3], [283, 292, 1.6]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill={W} />) : <path d="M12 196q5 -6 9 0q4 -6 9 0M32 180q4 -5 7 0q4 -5 7 0" fill="none" stroke={K} strokeWidth="2" strokeLinecap="round" />}
      <path d="M-4 384V332L14 318L32 332V322H56V346H78V384ZM310 384V326H288V340L272 328L256 340V330H232V384Z" fill={c.far} />
      <g fill={c.wall}><path d="M84 384V222H227V384Z" /><path d="M78 224V217H88L101 178H210L223 217H233V224Z" /><path d="M112 180V160H124V180ZM188 180V166H198V180ZM109 157H127V162H109ZM185.5 163H200.5V168H185.5Z" /></g>
      <path d="M88 222.5H223" stroke={c.glass} strokeWidth="2" />
      {/* The twelve windows: three under the roof, nine below */}
      {[...COLS.map(x => [x, 191, 16, 20]), ...ROWS.flatMap(y => COLS.map(x => [x, y, 19, 25]))].map(([x, y, w, h], i) => {
        // The first chapters light the ground floor, the last ones the roof.
        const lit = won[(3 - Math.floor(i / 3)) * 3 + (i % 3)], bar = lit ? K : c.wall;
        return <g key={i}><path d={i < 3 ? `M${x - w / 2} ${y + h}V${y + 6}Q${x} ${y - 7} ${x + w / 2} ${y + 6}V${y + h}Z` : `M${x - w / 2} ${y}h${w}v${h}h${-w}Z`} fill={lit ? Y : c.glass} stroke={lit && night ? K : 'none'} strokeWidth="1.6" /><path d={`M${x} ${y - (i < 3 ? 1 : 0)}V${y + h}M${x - w / 2} ${y + h * 0.42}h${w}`} stroke={bar} strokeWidth="1.5" /></g>;
      })}
      <path d="M142 384V350Q155.5 334 169 350V384Z" fill={c.glass} /><path d="M145 384V351Q155.5 338.5 166 351V384Z" fill={night ? '#e8ecfd' : '#27306c'} />
      <path d="M0 384H305.5V431H0Z" fill={c.ink} />
      <text x="155.5" y="414" textAnchor="middle" fontSize="11.5" className="mt-cover-line" fill={c.sky}>Learn French with Natives</text>
      <g textAnchor="middle" fill={c.ink}>
        <text x={M} y="64" fontSize="61" className="bk-cover-serif">Le jour</text><text x={M} y="113" fontSize="61" className="bk-cover-serif">et la nuit</text>
        <text x={M} y="140" fontSize="19.5" className="mt-poster" letterSpacing="-.2">Les Contraires</text>
      </g>
    </>
  );
}
const Half = ({ x, w, children }: { x: number; w: number; children: ReactNode }) => <svg x={x} y="0" width={w} height="431" viewBox={`${x} 0 ${w} 431`} overflow="hidden">{children}</svg>;

export const CoverArt = memo(function CoverArt({ won }: { won: boolean[] }) {
  return (
    <svg className="bk-cover-art" viewBox="0 0 305.5 431" preserveAspectRatio="none" aria-hidden="true">
      <Half x={0} w={M}><House c={DAY} won={won} /></Half>
      <Half x={M} w={150}><House c={NIGHT} won={won} night /></Half>
      {/* The postwoman comes home when the nurse goes to work */}
      <g strokeLinecap="round" strokeLinejoin="round" fill="none">
        <g transform="translate(47 384)">
          <path d="M-4 -26L-9 -13L-15 -3M4 -26L8 -13L10 -2" stroke="#7683b6" strokeWidth="6.5" /><path d="M-19 1l1 -6l6 3l-1 3ZM7 0v-4h5q6 1 6 4Z" fill={K} />
          <path d="M-9 -54Q0 -60 9 -54L13 -21Q0 -17 -13 -21Z" fill={Y} stroke={K} strokeWidth="1.4" /><path d="M-7 -51Q-19 -44 -15 -32" stroke={K} strokeWidth="8.4" /><path d="M-7 -51Q-19 -44 -15 -32" stroke={Y} strokeWidth="5.8" />
          <path d="M-9 -55L9 -34" stroke={K} strokeWidth="2.2" /><path d="M-2 -38H18V-22H-2Z" fill="#f0573a" /><path d="M-2 -38L8 -29L18 -38" stroke={K} strokeWidth="1.4" />
          <circle cx="-3" cy="-79" r="4.5" fill="#c3cae4" /><circle cx="1" cy="-66" r="8.4" fill="#ffd6b5" /><path d="M-7.5 -65Q-9 -76 1 -75.5Q9 -75.5 9.4 -68Q4 -72 -1 -70Q-5 -69 -7.5 -65Z" fill="#c3cae4" /><circle cx="5" cy="-66" r="1.1" fill={K} /><path d="M2.5 -61.5q2.5 1.8 4.6 -.4" stroke={K} strokeWidth="1.1" />
        </g>
        <g transform="translate(261 384)">
          <path d="M4 -40L9 -20L15 -3M-4 -40L-8 -20L-10 -2" stroke={W} strokeWidth="7" /><path d="M19 1l-1 -6l-6 3l1 3ZM-7 0v-4h-5q-6 1 -6 4Z" fill="#8f9bd0" />
          <path d="M10 -72Q0 -79 -10 -72L-9 -38H10Z" fill="#7683b6" /><path d="M8 -70Q19 -60 14 -44" stroke="#5f6ca6" strokeWidth="6.6" /><path d="M8 -46H22V-30H8Z" fill={Y} /><path d="M11 -46q4 -6 8 0" stroke={Y} strokeWidth="2" />
          <path d="M-3 -80H4V-70H-3Z" fill="#c98a5c" /><circle cx="-1" cy="-85" r="9" fill="#e0a273" /><path d="M8.6 -82Q12 -98 1 -98Q-4 -102 -10 -97Q-13 -93 -9.4 -89Q-4 -92 2 -90.5Q5 -89 5.4 -84Z" fill="#060920" /><circle cx="-5.5" cy="-85" r="1.2" fill="#060920" /><path d="M-7 -80q2 1.8 4.6 .2" stroke="#060920" strokeWidth="1.2" />
        </g>
      </g>
      {/* The cat, on the doorstep: white on one side, black on the other */}
      <g transform="translate(155.5 385) scale(.86)"><path d="M10 -4Q27 -3 25 -18" stroke="#060920" strokeWidth="5" strokeLinecap="round" fill="none" /><path d="M0 0H-14Q-17 -14 -9 -25Q-14 -30 -12 -46L-5 -40.5H0Z" fill="#fff" /><path d="M0 0H14Q17 -14 9 -25Q14 -30 12 -46L5 -40.5H0Z" fill="#060920" /><circle cx="-4.6" cy="-32" r="1.8" fill={K} /><circle cx="4.6" cy="-32" r="1.8" fill={Y} /><path d="M-1.8 -28H1.800L0 -25.600Z" fill="#f0573a" /></g>
      {/* The hinge of the board */}
      <path d="M0 0H15V431H0Z" fill="#0b1030" opacity=".1" /><path d="M15 0H18V431H15Z" fill="#0b1030" opacity=".28" /><path d="M18 0H20V431H18Z" fill="#fff" opacity=".4" />
    </svg>
  );
});

export const SpineArt = memo(function SpineArt() {
  return (
    <svg className="bk-cover-art" viewBox="0 0 46 431" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 0H46V136H0Z" fill={W} /><path d="M0 136H46V431H0Z" fill={K} />
      <g className="bk-cover-serif" fontSize="30"><text transform="translate(14 128) rotate(90)" textAnchor="end" fill={K}>Le jour</text><text transform="translate(14 143) rotate(90)" fill={W}>et la nuit</text></g>
      <g transform="translate(23 389)"><path d="M0 -17A17 17 0 0 0 0 17Z" fill={Y} /><path d="M0 -17A17 17 0 0 1 0 17Z" fill="#e8ecfd" /></g>
    </svg>
  );
});
