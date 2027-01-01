// 5. Le collège: one goes up the French school step by step; the mask hangs too high. 300 by 250.
import { At, bars, C, P, S, star } from '../kit';
import { Tag } from '../letters';
import { Folk } from '../folk';

const Satchel = ({ x = 0, y = -196, f = 'r' }: { x?: number; y?: number; f?: string }) => <g transform={`translate(${x} ${y})`}><S d="M-30 -10H30V50Q30 58 22 58H-22Q-30 58 -30 50Z" f={f} /><P d="M-30 -10H30V18Q0 30 -30 18Z" f="n" o={0.2} /></g>;
const STEPS: [number, number, string, string, string, string][] = [[0, 217, '#8a6420', 'ÉCOLE', '6', '#f6c964'], [75, 197, '#0b6a5f', 'COLLÈGE', '11', '#b5efe0'], [150, 178, '#6b4a14', 'LYCÉE', '15', '#f6c964'], [225, 160, '#4d340b', 'FAC', '18', '#f6c964']];
export const College = () => (
  <>
    <P d="M-10 -160H310V262H-10Z" f="#3f470f" /><P d={bars(-10, -160, 320, 440, 40, 18)} f="#454d12" /><P d={star(62, 122, 4, 5) + star(160, 72, 4, 5) + star(18, 128, 3, 5) + star(166, 112, 3, 5) + star(222, 74, 3, 5) + star(200, 60, 3, 5) + star(284, 66, 3, 5)} f="l" />
    {STEPS.map(([x, y, f, name, age, g]) => <g key={name}><S d={`M${x} ${y}H310V270H${x}Z`} f={f} sh={-3} /><P d={`M${x} ${y}H310V${y + 5}H${x}Z`} f={g} o={name === 'COLLÈGE' ? 1 : 0.75} /><Tag t={name} x={x + 37} y={y + (name === 'ÉCOLE' ? 6 : 9)} h={name === 'COLLÈGE' ? 13 : name === 'ÉCOLE' ? 9 : 11} f={g} /><Tag t={age} x={x + 37} y={y + (name === 'ÉCOLE' ? 17 : 25)} h={name === 'COLLÈGE' ? 27 : name === 'ÉCOLE' ? 13 : 22} f={g} /></g>)}
    <At x={36} y={217} s={0.22}><Folk skin="b" hair="tail" hc="n" top="h" low="y" low2="p" look="smile" under={<Satchel f="l" />} /></At>
    <At x={96} y={197} s={0.27}><Folk skin="d" hair="curly" top="m" low="n" low2="n" look="smile" under={<Satchel f="r" />} r={[[44, -210], [70, -240]]} rh="open" /></At><At x={130} y={197} s={0.27}><Folk skin="a" hair="crop" hc="x" top="l" low="y" low2="p" look="calm" under={<Satchel f="z" />} /></At>
    <At x={186} y={178} s={0.285}><Folk skin="c" hair="long" top="z" skirt="w" look="calm" l={[[-38, -200], [-8, -176]]} lh="hold"><S d="M-20 -196H12V-156H-20Z" f="l" sh={1} /></Folk></At>
    <At x={262} y={160} s={0.285}><Folk skin="a" hair="short" hc="d" top="n" coat low="n" low2="n" look="smile" r={[[46, -214], [58, -256]]} rh="hold"><P d="M-34 -304L0 -318L34 -304L0 -290Z" f="n" /><P d="M-17 -300V-286Q0 -278 17 -286V-300Z" f="n" /><P d="M30 -304H32V-282H30Z" f="l" /><S d="M46 -278L74 -270L72 -262L44 -270Z" f="i" sh={1} /></Folk></At>
    {/* The English word points at the top of the stairs */}
    <P d="M42 -160H43.500V74H42ZM126 -160H127.500V74H126Z" f="b" /><S d="M22 72H134L148 87L134 102H22Z" f="h" sh={3} /><Tag t="COLLEGE ?" x={80} y={78} h={18} f={C.i} />
  </>
);
