// 11. Caramel: the flea market, on a Sunday morning under the plane trees.
import { F, P, tone } from './people';
import { Awning, Car, Clock, Frame, Gizmo, Globe, Horse, LampOld, Phono, Teapot } from './puces';
import { House } from './s03';
import { At, Chair, L, Many, O, R } from './things';

export function P11() {
  return (
    <>
      <R x={-60} y={-20} w={420} h={380} t={2} /><circle cx="196" cy="44" r="34" fill="#fff" />
      {/* the square behind */}
      {[[-30, 62, 96, 3], [32, 54, 118, 4], [86, 60, 90, 3], [146, 66, 108, 4], [212, 56, 92, 3], [268, 62, 116, 4]].map(([x, w, h, t]) => <At key={x} x={x} y={166}><House w={w} h={h} t={t} roof={t + 3} win={1} rows={3} cols={3} /></At>)}
      <F t={3} d="M-60 160H360V360H-60Z" /><g fill={tone(4)}><Many n={46} make={(a, b, c, i) => <ellipse key={i} cx={-20 + a * 340} cy={168 + b * 150} rx={5 + c * 9} ry={1.4 + c * 1.6} />} /></g>
      {/* people and stalls far away */}
      <At x={112} y={176} s={0.62}><Car t={7} /></At><Awning x0={176} x1={262} y={112} t={6} h={16} /><R x={180} y={128} w={3} h={52} t={8} /><R x={256} y={128} w={3} h={52} t={8} /><R x={176} y={158} w={86} h={22} t={7} />{[[192, 5], [212, 7], [230, 4], [246, 6]].map(([x, t]) => <At key={x} x={x} y={158} s={0.5}>{x % 4 ? <LampOld t={t - 2} /> : <Teapot t={t} />}</At>)}
      <P who="mei" x={196} y={186} s={0.42} mood="smile" more={{ top: 8, skin: 2 }} /><P who="leo" x={222} y={187} s={0.43} flip sun={-1} mood="smile" more={{ top: 2, skin: 3 }} />
      {/* the trunk and the leaves of the plane tree */}
      <F t={6} d="M274 214Q282 120 270 60L286 56Q300 120 298 214Z" /><g fill={tone(4)}><path d="M280 90q8 6 6 16q-8 -4 -6 -16ZM286 130q8 6 6 16q-8 -4 -6 -16ZM278 160q8 6 6 16q-8 -4 -6 -16Z" /></g><g fill={tone(6)}><Many n={26} make={(a, b, c, i) => <circle key={i} cx={190 + a * 160} cy={-16 + b * 74 * a} r={11 + c * 10} />} /></g><g fill={tone(5)}><Many n={22} make={(a, b, c, i) => <circle key={i} cx={196 + b * 150} cy={-18 + a * 60 * b} r={7 + c * 8} />} /></g><g fill={tone(5)}><Many n={9} make={(a, b, c, i) => <path key={i} d="M0 0Q-5 -6 0 -13Q5 -6 0 0Z" transform={`translate(${40 + a * 240} ${70 + b * 130}) rotate(${c * 300})`} />} /></g>
      {/* Paul's stall */}
      <R x={-16} y={96} w={5} h={170} t={8} /><R x={150} y={96} w={5} h={170} t={8} /><Awning x0={-26} x1={166} y={62} t={7} h={34} />
      <At x={20} y={150} s={0.8}><Frame w={40} h={44}><F t={5} d="M-16 -4V-14Q0 -28 16 -12V-4Z" /><circle cx="6" cy="-32" r="4" fill="#fff" /></Frame></At><At x={126} y={152} s={0.8}><Frame w={36} h={46} t={8}><F t={6} d="M-10 -4Q-10 -18 0 -18Q10 -18 10 -4ZM-6 -26A6 7 0 1 0 6 -26A6 7 0 1 0 -6 -26Z" /></Frame></At><path d="M20 104V114M126 104V114" stroke={tone(8)} strokeWidth="1.400" />
      <P who="paul" x={74} y={268} s={0.98} mood="talk" pose={{ lean: 4, near: [-46, 28], far: [92, 120] }} more={{ top: 2, skin: 2, ink: 8, hat: 'felt', hatT: 7 }} />
      <R x={-60} y={214} w={226} h={62} t={6} /><F t={7} d="M-60 214H166V220H-60ZM0 220V276H8V220ZM60 220V276H68V220ZM120 220V276H128V220Z" /><At x={14} y={215} s={0.92}><Phono /></At><At x={48} y={214} s={0.8}><Teapot t={3} /></At><At x={118} y={214} s={0.94}><Globe t={5} /></At><At x={148} y={214} s={0.94}><LampOld t={2} /></At>
      {/* Lou rides, Diallo tries a hat, Basile holds… something */}
      <P who="diallo" x={270} y={266} s={0.86} flip sun={-1} mood="smile" pose={{ near: [40, 158], far: [10, 20] }} more={{ top: 8, skin: 8, hatT: 2 }} />
      <P who="basile" x={208} y={300} s={1.08} flip sun={-1} mood="think" pose={{ tilt: -4, near: [44, 128], far: [18, 30] }} inNear={<g transform="translate(2 -4) rotate(-10) scale(1.150)"><Gizmo /></g>} />
      <At x={262} y={310} s={1}><Horse t={2} /></At><P who="lou" x={260} y={304} s={1.02} hips={38} mood="joy" pose={{ lean: 6, near: [60, 96], far: [70, 104], legN: [66, -50], legF: [74, -56] }} more={{ top: 7, skin: 7 }} />
      <At x={36} y={312} s={0.98}><Clock t={8} /></At><At x={98} y={314} s={0.62}><Chair t={7} /></At><At x={128} y={318} s={0.8}><Teapot t={4} /></At><O x={150} y={326} rx={150} ry={4} t={4} /><L d="M-60 340H360" t={4} w={8} />
    </>
  );
}
