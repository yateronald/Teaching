// A street corner in Paris: a map held upside down, and somebody who knows the way.
import { dark, P } from './ink';
import { Person } from './people';
import { TOWN } from './things4';

/** 300 by 250. */
export const Rue = () => (
  <svg viewBox="0 0 300 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 0H300V250H0Z" fill="#bfdde2" />
    {/* the houses, and the bridge at the end of the street */}
    <path d="M118 104H196V150H118Z" fill={P.sea} /><g transform="translate(157 116) scale(1.18)">{TOWN.pont}</g><path d="M118 128H196V150H118Z" fill="#c2b3a2" />
    <path d="M0 22H120V172H0Z" fill={P.cream} /><path d="M0 0H112L120 24H0Z" fill="#6d8ca3" /><path d="M0 22H122V27H0Z" fill={P.white} />{[12, 48, 84].map(x => <g key={x}><path d={`M${x} 38h20v36h-20Z`} fill="#6d8ca3" /><path d={`M${x} 38h9l-9 22Z`} fill={P.ice} /><path d={`M${x - 3} 68h26v8h-26Z`} fill={P.ink} opacity=".75" /><path d={`M${x + 3} 4h14v14h-14Z`} fill={P.cream} /></g>)}
    <path d="M0 96H120V172H0Z" fill={P.brick} /><path d="M6 104H70V150H6Z" fill={P.ice} /><path d="M6 104H34L6 146Z" fill={P.white} /><path d="M12 148Q12 134 24 134T36 148ZM38 148Q40 138 48 138T58 148Z" fill={P.wood} /><path d="M80 104H108V172H80Z" fill={P.woodD} /><path d="M84 110H104V140H84Z" fill={P.ice} /><path d="M0 88H122V100Q117 106 112 100Q107 106 102 100Q97 106 92 100Q87 106 82 100Q77 106 72 100Q67 106 62 100Q57 106 52 100Q47 106 42 100Q37 106 32 100Q27 106 22 100Q17 106 12 100Q7 106 0 100Z" fill={P.sun} />
    <path d="M194 6H300V170H194Z" fill="#e7cfa8" /><path d="M188 6H300V0H200Z" fill="#6d8ca3" />{[206, 240, 274].map(x => <g key={x}><path d={`M${x} 20h18v32h-18Z`} fill={P.sea} /><path d={`M${x} 20h8l-8 20Z`} fill={P.ice} /><path d={`M${x} 66h18v28h-18Z`} fill={P.sea} /></g>)}
    {/* the mouth of the metro */}
    <path d="M206 116H300V170H206Z" fill={dark('#e7cfa8', 0.3)} /><path d="M214 128H300V170H214Z" fill={P.ink} /><path d="M218 170L244 146H300V152H250L238 162H300V168H232L226 170Z" fill={P.stone} opacity=".6" /><path d="M214 112H300V131H214Z" fill={P.green} /><text x="273" y="126.500" fontSize="13.500" textAnchor="middle" fill={P.sun} className="vy-poster">MÉTRO</text>
    {/* the ground */}
    <path d="M0 166H300V250H0Z" fill="#c9bdb0" /><path d="M0 166H300V170H0Z" fill="#a99c90" /><path d="M118 150H196L300 206V250H0V214Z" fill={P.slate} /><path d="M0 226H300V250H0Z" fill="#c9bdb0" /><path d="M0 222H300V227H0Z" fill="#a99c90" />
    <path d="M104 176L88 220H112L122 176ZM136 176L130 220H154L154 176ZM168 176L172 220H196L186 176ZM200 176L214 220H238L218 176Z" fill={P.white} />
    <g transform="translate(180 102) scale(1.2)">{TOWN.feu}</g><path d="M176.500 134H183.500V178H176.500Z" fill={P.slate} />
    <path d="M124 146l-3 -16h10l-3 16Z" fill={P.woodD} /><circle cx="126" cy="112" r="20" fill={P.green} /><path d="M126 92A20 20 0 0 0 126 132Q113 114 126 92Z" fill={P.forest} />
    <g transform="translate(38 254) scale(1.06)"><Person who="joseph" mood="calm" arm={[30, 104]} far={[40, 110]} hold={<g transform="rotate(8)"><path d="M-14 -24L2 -27L20 -23L36 -27V4L20 8L2 4L-14 8Z" fill={P.cream} /><path d="M2 -27L20 -23V8L2 4Z" fill={P.sand} /><path d="M-14 -10Q6 -17 36 -9" stroke={P.sea} strokeWidth="4" fill="none" /><path d="M-6 -24L-2 5M27 -25L24 6" stroke={P.white} strokeWidth="2" /><circle cx="12" cy="-8" r="2.600" fill={P.red} /></g>} /></g>
    <g transform="translate(128 256) scale(1.08)"><Person who="maya" mood="talk" arm={[20, 60]} far={[14, 40]} bag={P.sun} /></g>
    <g transform="translate(222 256) scale(1.08)"><Person who="dame" flip mood="smile" arm={[-54, -66]} far={[14, 40]} /></g>
  </svg>
);
