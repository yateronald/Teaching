// The police station in the evening, with two wet travellers.
import { dark, P } from './ink';
import { Person } from './people';

/** 300 by 250. */
export const Commissariat = () => (
  <svg viewBox="0 0 300 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 0H300V250H0Z" fill="#c9d8dd" /><path d="M0 128H300V206H0Z" fill="#8fb0bd" /><path d="M0 124H300V130H0Z" fill="#6d93a3" /><path d="M0 206H300V250H0Z" fill="#54707f" /><path d="M0 206H300V210H0Z" fill="#435d6b" />
    {/* the window: night, rain, the bridge */}
    <path d="M10 22H98V110H10Z" fill="#fffdf6" /><path d="M16 28H92V104H16Z" fill="#1b2f52" /><path d="M16 72H92V78H16ZM22 78H26V104H22ZM42 78H46V104H42ZM62 78H66V104H62ZM82 78H86V104H82Z" fill="#c98a5c" /><path d="M26 78a8 10 0 0 1 16 0ZM46 78a8 10 0 0 1 16 0ZM66 78a8 10 0 0 1 16 0Z" fill="#c98a5c" transform="translate(0 6) scale(1 .96)" /><circle cx="76" cy="44" r="7" fill="#fdf0c8" /><path d="M24 34l-4 11M38 40l-4 11M52 32l-4 11M66 52l-4 11M84 58l-4 11M30 56l-4 11M46 86l-4 11M72 84l-4 11M58 58l-4 11" stroke="#a9c4dc" strokeWidth="1.800" /><path d="M52 28H56V104H52Z" fill="#fffdf6" />
    {/* the clock, the notice */}
    <circle cx="128" cy="42" r="17" fill={P.ink} /><circle cx="128" cy="42" r="13.500" fill="#fff" /><path d="M128 33V42L121 47" stroke={P.ink} strokeWidth="2.600" fill="none" strokeLinecap="round" />
    <path d="M162 20H214V88H162Z" fill="#fff" /><path d="M162 20H214V34H162Z" fill={P.red} /><text x="188" y="31" textAnchor="middle" fontSize="9.500" className="vy-poster" fill="#fff">PERDU</text><path d="M176 40H200V62H176Z" fill={P.ice} /><path d="M180 60Q180 46 188 46T196 60ZM182 48L179 42L186 46ZM194 48L197 42L190 46Z" fill={P.orange} /><circle cx="185" cy="53" r="1.200" fill={P.ink} /><circle cx="191" cy="53" r="1.200" fill={P.ink} /><path d="M170 69H206M170 75H200M170 81H204" stroke={P.slate} strokeWidth="2" />
    {/* the shelves of files */}
    <path d="M232 24H300V118H232Z" fill={P.wood} /><path d="M237 29H300V66H237ZM237 72H300V113H237Z" fill={dark(P.wood, 0.4)} />{[240, 249, 258, 267, 276, 285].map((x, i) => <g key={x}><path d={`M${x} 36h7v30h-7Z`} fill={[P.sea, P.red, P.sea, P.sun, P.plum, P.sea][i]} /><path d={`M${x + 1.500} 42h4v7h-4Z`} fill="#fff" /></g>)}{[240, 249, 270, 279, 288].map((x, i) => <path key={x} d={`M${x} 82h7v31h-7Z`} fill={[P.leaf, P.sea, P.red, P.leaf, P.sun][i]} />)}
    {/* the bench */}
    <path d="M0 172H52V179H0ZM0 150H52V158H0Z" fill={P.woodD} /><path d="M40 179H46V212H40ZM44 150H49V179H44Z" fill={P.ink} />
    {/* the desk and the officer */}
    <g transform="translate(236 256) scale(1.06)"><Person who="policier" legs="none" flip mood="calm" arm={[34, 74]} far={[30, 70]} hold={<path d="M-1 0L10 -16L13 -14L2 2Z" fill={P.sun} />} /></g>
    <path d="M168 166H300V250H168Z" fill={P.navy} /><path d="M162 160H300V169H162Z" fill="#2c6a8c" /><path d="M168 169H180V250H168Z" fill={dark(P.navy)} /><path d="M194 184H284V224H194Z" fill="#2c6a8c" /><path d="M200 154L224 152L230 160H198Z" fill="#fff" /><path d="M204 156H222" stroke={P.slate} strokeWidth="1.400" /><path d="M256 130H292V158H256Z" fill={P.ink} /><path d="M270 158H280V161H270Z" fill={P.slate} />
    <path d="M176 160V152H186V160ZM186 154q6 0 5 3t-5 2" fill="#fff" stroke="#fff" strokeWidth="1.200" />
    {/* the two of them, wet */}
    <g transform="translate(76 250) scale(1.08)"><Person who="joseph" mood="sad" hat={null} look={{ scarf: P.red }} arm={[40, 100]} far={[60, 130]} /></g><g transform="translate(130 250) scale(1.1)"><Person who="maya" mood="talk" arm={[30, 84]} far={[20, 50]} hold={<g transform="rotate(4)"><path d="M-2 -5H18L16 34Q7 42 -1 34Z" fill={P.plum} /><path d="M6 -5H11L9 36L6 36Z" fill={dark(P.plum)} /><path d="M8 36V46" stroke={P.ink} strokeWidth="2.400" /><path d="M8 -5V-14" stroke={P.ink} strokeWidth="2.400" /></g>} /></g>
    <path d="M96 226q-3 6 0 8q3 -2 0 -8ZM60 214q-3 6 0 8q3 -2 0 -8ZM154 222q-3 6 0 8q3 -2 0 -8Z" fill="#a9d3e2" /><ellipse cx="82" cy="246" rx="34" ry="4" fill="#a9d3e2" opacity=".6" />
  </svg>
);
