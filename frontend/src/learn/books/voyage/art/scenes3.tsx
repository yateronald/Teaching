// In the train, along the lake: first class, with the wrong tickets.
import { dark, P } from './ink';
import { House } from './kit';
import { Person } from './people';

const Seat = ({ x, flip }: { x: number; flip?: boolean }) => (
  <g transform={`translate(${x} 0)${flip ? ' scale(-1 1)' : ''}`}><path d="M-22 112Q-22 104 -13 104H-4Q3 104 4 112L10 190H-18Z" fill={P.red} /><path d="M-22 112Q-22 104 -13 104H-9L-8 190H-18Z" fill={dark(P.red)} /><path d="M-21 108Q-20 104 -13 104H-4Q3 104 4 110L5 126H-20Z" fill={P.white} /><path d="M-16 190H46Q52 190 52 198V208H-16Z" fill={dark(P.red, 0.34)} /><path d="M-10 208H-4V250H-10ZM34 208H40V250H34Z" fill={P.slate} /></g>
);
/** 300 by 250. */
export const Wagon = () => (
  <svg viewBox="0 0 300 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 0H300V250H0Z" fill="#e6e1d3" /><path d="M0 0H300V22H0Z" fill="#cfc8b6" />
    {/* the lake through the window */}
    <path d="M10 34H202V146H10Z" fill="#a9d6de" /><path d="M10 92L46 62L70 80L104 50L140 84L166 66L202 90V104H10Z" fill="#6f9fb4" /><path d="M46 62L58 71L50 74L42 72L36 70ZM104 50L118 63L108 66L100 64L92 60Z" fill={P.white} /><path d="M10 102H202V146H10Z" fill={P.sea} /><path d="M26 112H60M86 120H140M150 110H190M30 130H74" stroke="#7fc0d0" strokeWidth="2.400" />
    <path d="M122 118L122 92Q138 104 142 118Z" fill={P.white} /><path d="M112 120H146L140 126H118Z" fill={P.orange} />
    <path d="M10 146V138Q60 126 110 137T202 134V146Z" fill={P.green} /><House x={162} y={139} w={13} h={10} c={P.white} roof={P.brick} /><House x={181} y={138} w={11} h={9} c={P.cream} roof={P.brick} />
    <path d="M10 34H40L10 100ZM74 34H122L62 146H26Z" fill={P.white} opacity=".22" /><path d="M10 34H202V146H10Z" fill="none" stroke="#fffdf6" strokeWidth="7" /><path d="M106 34V146" stroke="#fffdf6" strokeWidth="6" />
    {/* the luggage rack, and the door */}
    <path d="M0 24H214V29H0Z" fill={P.slate} /><path d="M20 4H62V24H20Z" fill={P.orange} /><path d="M20 4H30V24H20Z" fill={dark(P.orange)} /><path d="M34 0H48V4H34Z" fill={P.ink} /><path d="M76 24Q74 8 88 8H108Q120 8 118 24Z" fill={P.lagoon} />
    <path d="M216 22H300V250H216Z" fill="#b9c6c9" /><path d="M226 40H300V250H226Z" fill={P.ice} /><path d="M226 40H258L226 120Z" fill={P.white} opacity=".6" /><path d="M240 12a15 15 0 1 0 .01 0Z" fill={P.sun} /><text x="240" y="34" fontSize="20" textAnchor="middle" fill={P.ink} className="vy-poster">1</text>
    <path d="M0 206H300V250H0Z" fill="#8a95a0" /><path d="M0 206H300V210H0Z" fill="#6d7883" />
    <Seat x={26} /><Seat x={196} flip />
    <g transform="translate(38 232) scale(1.02)"><Person who="joseph" legs="sit" mood="smile" arm={[10, 60]} far={[24, 80]} hat={null} /></g>
    <g transform="translate(184 232) scale(1.02)"><Person who="maya" legs="sit" flip mood="oh" arm={[24, 100]} far={[24, 60]} hold={<g transform="rotate(-14)"><path d="M-3 -6H15V5H-3Z" fill={P.white} /><path d="M-3 -6H2V5H-3Z" fill={P.sun} /></g>} /></g>
    {/* the table between them, with the hat on it */}
    <path d="M88 184H134V190H88Z" fill={P.wood} /><path d="M108 190H114V250H108Z" fill={P.slate} /><path d="M92 184Q93 177 101 177Q101 167 111 168T121 177Q130 177 131 184Z" fill={P.cream} /><path d="M101 177Q111 180 121 177V173Q111 176 101 173Z" fill={P.ink} />
    <g transform="translate(258 254) scale(1.12)"><Person who="controleur" flip mood="talk" arm={[30, 88]} far={[16, 40]} hold={<g><path d="M-3 -12H10V7H-3Z" fill={P.ink} /><path d="M-1 -10H8V2H-1Z" fill={P.lagoon} /></g>} /></g>
  </svg>
);
