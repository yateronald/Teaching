// The pictures of the scenes, 300 wide and 250 high: the kitchen in Bruxelles.
import { dark, mix, P } from './ink';
import { Person } from './people';

/** Joseph’s kitchen: the wall of posters, and the one that fell. */
export const Cuisine = () => (
  <svg viewBox="0 0 300 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 0H300V250H0Z" fill={P.lagoon} /><path d="M0 0H72L236 200H0Z" fill="#62c0c0" />
    {/* the wall: twelve posters, less one */}
    {[[P.navy, P.sun], [P.red, P.cream], [P.sea, P.white], [P.plum, P.pink], [P.ice, P.red], [P.violet, P.sun], [P.orange, P.plum], [P.green, P.sun], [P.night, P.ice], [P.sun, P.brick], [P.rose, P.white], [P.forest, P.leaf]].map(([a, b], i) => (
      <g key={i} transform={`translate(${98 + (i % 4) * 45} ${14 + Math.floor(i / 4) * 50}) scale(.94)`}>{i === 5 ? <path d="M0 0H36V46H0Z" fill="#3a9095" /> : <><path d="M-2 -2H38V48H-2Z" fill={P.white} /><path d="M0 0H36V46H0Z" fill={a} /><path d={i % 3 === 0 ? 'M0 46L12 20L21 33L28 24L36 46Z' : i % 3 === 1 ? 'M0 34H36V46H0ZM18 9a8.4 8.4 0 1 0 .1 0Z' : 'M5 46V22H13V46ZM15 46V14H22V46ZM24 46V27H31V46Z'} fill={b} /><path d="M36 0V46H31Z" fill={dark(a, 0.2)} opacity=".5" /></>}</g>
    ))}
    {/* the window */}
    <g transform="translate(0 -8)"><path d="M10 22H80V146H10Z" fill={P.white} /><path d="M15 27H75V141H15Z" fill="#fbd27a" /><path d="M15 141V110H26V101H31V92H38V101H44V113H50V96L58 84L66 96V104H75V141Z" fill={P.brick} /><path d="M20 118h5v9h-5ZM30 108h5v9h-5ZM54 104h7v11h-7Z" fill={P.sun} /><path d="M42 27H48V141H42ZM15 74H75V78H15Z" fill={P.white} /><path d="M6 146H84V152H6Z" fill={P.white} />
    <path d="M22 146L25 130H45L48 146Z" fill={P.orange} /><path d="M35 131Q22 122 24 108Q34 114 35 126Q36 108 48 104Q50 120 35 131Z" fill={P.green} /></g>
    <g transform="translate(0 -46)"><path d="M262 0V148" stroke={P.ink} strokeWidth="2.4" /><path d="M234 172Q236 148 262 148T290 172Z" fill={P.red} /><path d="M234 172Q236 148 262 148Q246 156 246 172Z" fill={P.brick} /><path d="M234 172H290L322 246H198Z" fill={P.cream} opacity=".28" /></g>
    <g transform="translate(82 314) scale(1.4)"><Person who="maya" mood="talk" legs="none" arm={[36, 104]} far={[26, 78]} look={{ wear: 'shirt', top: P.white, under: P.sun }} hold={<g transform="rotate(-10)"><path d="M-3 -10H12V9H-3Z" fill={P.ink} /><path d="M-1.2 -8H10.2V6H-1.2Z" fill={P.ice} /></g>} /></g>
    <g transform="translate(214 314) scale(1.4)"><Person who="joseph" mood="smile" legs="none" flip hat={null} arm={[38, 112]} far={[20, 60]} look={{ wear: 'vest', top: P.white, legs: P.brick, under: P.white }} /></g>
    {/* the table: the fallen poster, a calendar, two cups */}
    <g transform="translate(0 -44)"><path d="M0 238H300V300H0Z" fill={P.wood} /><path d="M0 238H300V244H0Z" fill="#c4895a" /><path d="M0 252H300V300H0Z" fill={dark(P.wood, 0.12)} />
    <path d="M96 292L116 246H188L202 292Z" fill={P.white} /><path d="M102 289L120 249H184L196 289Z" fill={P.red} /><path d="M108 275L113 265H189L193 279L196 289H102Z" fill={P.plum} /><path d="M148 267a14 8 0 1 0 .1 0Z" fill={P.sun} /><path d="M122 265V256H128V265ZM131 265V252H137V265ZM170 265V255H176V265Z" fill={P.ink} />
    <g transform="translate(46 280) scale(1.35)"><path d="M-10 -15H10V-3Q10 2 5 2H-5Q-10 2 -10 -3Z" fill={P.white} /><path d="M10 -12Q17 -12 16 -6T9 -2" fill="none" stroke={P.white} strokeWidth="2.6" /><path d="M-10 -15H-5V2Q-10 2 -10 -3Z" fill={P.stone} /><path d="M-15 3H15L12 6H-12Z" fill={P.white} /></g>
    <g transform="translate(246 286)"><path d="M-26 -34H20L26 2H-20Z" fill={P.white} /><path d="M-26 -34H20L21.6 -24H-24.4Z" fill={P.red} />{[0, 1, 2].map(r => [0, 1, 2, 3, 4].map(c => <path key={`${r}.${c}`} d={`M${-20 + c * 8.4 + r * 1.6} ${-19 + r * 7}h5v4h-5Z`} fill={r === 1 && c === 3 ? P.orange : mix(P.slate, '#ffffff', 0.55)} />))}</g></g>
  </svg>
);
