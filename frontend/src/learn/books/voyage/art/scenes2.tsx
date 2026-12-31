// The check-in desk, and the platform.
import { P } from './ink';
import { Case, Plane } from './kit';
import { Person } from './people';

/** The check-in desk: the suitcase is on the scales, and it is too heavy. */
export const Comptoir = () => (
  <svg viewBox="0 0 300 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 0H300V250H0Z" fill="#dcebee" />
    {/* the glass wall, and the plane that waits */}
    <path d="M0 0H188V150H0Z" fill="#8cc4cf" /><path d="M0 104Q60 92 188 100V150H0Z" fill={P.leaf} /><path d="M0 122H188V150H0Z" fill={P.stone} /><Plane x={150} y={62} s={0.72} turn={-14} tail={P.sun} />
    <path d="M58 0H63V150H58ZM122 0H127V150H122ZM0 44H188V48H0Z" fill={P.white} /><path d="M0 0H26L0 60ZM70 0H100L60 92V24Z" fill={P.white} opacity=".3" />
    {/* the departures */}
    <path d="M196 14H296V74H196Z" fill={P.ink} />{[0, 1, 2, 3].map(i => <g key={i}><path d={`M202 ${24 + i * 12}h16v5h-16Z`} fill={P.sun} /><path d={`M223 ${24 + i * 12}h${[30, 24, 34, 20][i]}v5h-${[30, 24, 34, 20][i]}Z`} fill={P.white} /><path d={`M264 ${24 + i * 12}h8v5h-8Z`} fill={P.white} /><circle cx="285" cy={26.5 + i * 12} r="2.6" fill={[P.leaf, P.red, P.leaf, P.sun][i]} /></g>)}<path d="M216 0H219V14H216ZM274 0H277V14H274Z" fill={P.slate} />
    <path d="M0 150H300V250H0Z" fill="#b9cdd4" /><path d="M0 150H300V154H0Z" fill="#9db4bd" /><path d="M40 154L0 218M120 154L84 250M200 154L196 250" stroke="#a6bcc5" strokeWidth="2" />
    {/* the desk */}
    <g transform="translate(236 236) scale(.98)"><Person who="agent" legs="none" flip mood="talk" arm={[40, 84]} far={[24, 60]} hold={<g transform="rotate(-8)"><path d="M-4 -9H9V8H-4Z" fill={P.plum} /><circle cx="2.4" cy="-2" r="3" fill="none" stroke={P.sun} strokeWidth="1.2" /></g>} /></g>
    <path d="M186 158H300V250H186Z" fill={P.sea} /><path d="M186 158H300V166H186Z" fill={P.navy} /><path d="M186 158H200V250H186Z" fill={P.navy} /><path d="M212 178H288V206H212Z" fill={P.white} /><path d="M220 186l12 2l10 5l-7 4l-15 -4Z" fill={P.sea} /><path d="M250 187H280M250 195H272" stroke={P.sea} strokeWidth="3.4" />
    <path d="M252 134H290V158H252Z" fill={P.ink} /><path d="M266 158H276V162H266Z" fill={P.slate} />
    {/* the belt and its scales */}
    <g transform="translate(0 -13)"><path d="M128 214H190V262H128Z" fill={P.slate} /><path d="M124 208H192V216H124Z" fill={P.ink} /><path d="M134 222H164V234H134Z" fill={P.ink} /><text x="149" y="232" textAnchor="middle" fontSize="10.5" className="vy-poster" fill={P.red}>26,0</text>
    <Case x={156} y={208} s={0.86} /><path d="M166 176L184 180L182 192L165 188Z" fill={P.white} /><path d="M169 180l10 2.4M168.4 184l8 1.8" stroke={P.ink} strokeWidth="1.4" /></g>
    <g transform="translate(44 252) scale(1.08)"><Person who="joseph" mood="oh" arm={[-6, 10]} far={[24, 40]} /></g>
    <g transform="translate(94 256) scale(1.1)"><Person who="maya" mood="talk" arm={[46, 92]} far={[20, 50]} hold={<g transform="rotate(8)"><path d="M-3 -6H12V5H-3Z" fill={P.white} /><path d="M-3 -6H12V-2.6H-3Z" fill={P.sun} /></g>} /></g>
  </svg>
);
