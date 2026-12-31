// At the doctor's in Québec: a table, a swollen ankle, and the snow behind the window.
import { dark, P } from './ink';
import { Person } from './people';

/** 300 by 250. */
export const Clinique = () => (
  <svg viewBox="0 0 300 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 0H300V250H0Z" fill="#dcebee" /><path d="M0 132H300V208H0Z" fill="#a9d0d2" /><path d="M0 129H300V134H0Z" fill="#fff" /><path d="M0 208H300V250H0Z" fill="#7f9fae" /><path d="M0 208H300V212H0Z" fill="#fff" />
    {/* the window */}
    <path d="M14 18H94V114H14Z" fill="#fff" /><path d="M20 24H88V108H20Z" fill="#9fc3dd" /><path d="M20 78L36 60L52 78V108H20ZM56 84L70 68L88 84V108H56Z" fill={P.brick} /><path d="M17 80L36 56L56 80L52 82L36 63L21 82ZM52 87L70 64L88 82V88L70 71L56 90Z" fill="#fff" /><path d="M31 84h9v11h-9ZM66 90h9v10h-9Z" fill="#fbd98a" /><path d="M20 100Q48 92 88 101V108H20Z" fill="#fff" />{Array.from({ length: 16 }, (_, i) => <circle key={i} cx={24 + (i * 23) % 62} cy={28 + (i * 17) % 66} r={1.500} fill="#fff" />)}<path d="M52 24H56V108H52Z" fill="#fff" /><path d="M10 112H98V119H10Z" fill="#fff" />
    {/* the letters to read */}
    <path d="M122 20H164V94H122Z" fill="#fff" /><g fill={P.ink} fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" textAnchor="middle"><text x="143" y="42" fontSize="20">E</text><text x="143" y="57" fontSize="12.500">L I V</text><text x="143" y="69" fontSize="9">R O N D</text><text x="143" y="79" fontSize="6.500">N E I G E S</text></g><path d="M129 86H157" stroke={P.red} strokeWidth="2" />
    {/* the cupboard */}
    <path d="M232 16H300V78H232Z" fill="#fff" /><path d="M237 21H266V73H237ZM270 21H300V73H270Z" fill="#cfe3e6" /><path d="M273 34H296M273 52H296" stroke="#fff" strokeWidth="3" /><path d="M275 24h6v10h-6ZM284 27h7v7h-7ZM276 42h8v10h-8ZM287 40h5v12h-5Z" fill={P.lagoon} />
    {/* the scales */}
    <path d="M24 214V150" stroke={P.slate} strokeWidth="5" /><path d="M8 210H46V220H8Z" fill={P.ink} /><circle cx="24" cy="148" r="12" fill={P.ink} /><circle cx="24" cy="148" r="9" fill="#fff" /><path d="M24 148L29 142" stroke={P.red} strokeWidth="2" />
    {/* the table */}
    <path d="M72 176H204V190H72Z" fill={P.sea} /><path d="M72 186H204V190H72Z" fill={dark(P.sea)} /><path d="M80 190H90V242H80ZM186 190H196V242H186Z" fill={P.slate} /><path d="M72 171Q138 164 204 171V179H72Z" fill="#fff" /><path d="M64 156Q66 150 78 152L98 166Q100 174 92 176H70Z" fill="#fff" />
    <g transform="translate(118 224) scale(1.02)"><Person who="joseph" legs="sit" mood="oh" hat="tuque" look={{ hatInk: P.red, wear: undefined }} arm={[26, 60]} far={[-28, -10]} /></g>
    {/* the bad ankle on a stool */}
    <path d="M146 232H186V240H146Z" fill={P.ink} /><path d="M152 240L148 262M180 240L184 262" stroke={P.slate} strokeWidth="4" />
    <g transform="translate(254 252) scale(1.12)"><Person who="medecin" flip mood="talk" arm={[36, 62]} far={[30, 84]} /></g><path d="M244 122q-3 20 6 22t9 -20" stroke={P.ink} strokeWidth="2.800" fill="none" /><circle cx="250" cy="146" r="4.600" fill={P.slate} />
    <g transform="translate(60 254) scale(1.12)"><Person who="maya" mood="smile" arm={[24, 66]} far={[10, 40]} hold={<g transform="translate(2 -2) rotate(12)"><path d="M-14 -4H16L18 34H-16Z" fill={P.sea} /><path d="M-14 -4H-4L-5 34H-16Z" fill={dark(P.sea)} /><path d="M4 2H12M4 12H13" stroke="#fff" strokeWidth="1.800" /></g>} /></g>
  </svg>
);
