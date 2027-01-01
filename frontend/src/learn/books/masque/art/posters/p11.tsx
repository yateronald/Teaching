// 11. Embrasser: he had only come to say good evening. 300 by 250.
import { bars, C, dots, O, P, S } from '../kit';
import { Folk } from '../folk';

const Lips = ({ x, y, r = 0, s = 1, f = 'h' }: { x: number; y: number; r?: number; s?: number; f?: string }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-10 0Q-5 -8 0 -4Q5 -8 10 0Q0 4 -10 0ZM-9 1.500Q0 4.500 9 1.500Q4 9 0 9Q-4 9 -9 1.500Z" fill={C[f as 'h'] ?? f} /></g>;
export const Embrasser = () => (
  <>
    <P d="M-10 -160H310V262H-10Z" f="#4a37a3" /><P d={bars(-10, -160, 320, 440, 34, 16)} f="#5a45b8" /><O x={150} y={168} r={112} f="#ffe27a" /><P d={dots(50, 70, 200, 200, 22, 2.500)} f="#f5c94f" />
    <g transform="translate(150 258) scale(.76) translate(-150 -262)">
    {/* The two friends of the house */}
    <g transform="translate(80 290) scale(.86) rotate(12 0 -120)"><Folk skin="d" hair="bun" hc="n" top="h" skirt="w" look="shut" l={[[-48, -192], [-30, -156]]} r={[[56, -206], [92, -188]]} rh="flat"><O x={16} y={-261} r={5} f="r" /><O x={-19} y={-262} r={4} f="l" /></Folk></g>
    <g transform="translate(220 290) scale(-.86 .86) rotate(12 0 -120)"><Folk skin="a" hair="curly" hc="r" top="m" skirt="t" look="shut" l={[[-48, -192], [-30, -156]]} r={[[56, -206], [92, -188]]} rh="flat"><O x={16} y={-261} r={5} f="r" /></Folk></g>
    {/* The Englishman */}
    <g transform="translate(150 300) scale(.94)"><Folk skin="a" hair="short" hc="x" top="p" sleeve="p" low="n" look="oh" coat l={[[-40, -186], [-34, -140]]} r={[[40, -186], [34, -140]]} lh="flat" rh="flat"><g transform="translate(0 -272)"><P d="M-17 -10Q-17 -27 0 -27Q17 -27 17 -10Q17 12 6 20Q0 24 -6 20Q-17 12 -17 -10Z" f="#f0504f" o={0.55} /><O x={-7.5} y={-5} r={4.600} f="#fff" /><O x={7.5} y={-5} r={4.600} f="#fff" /><O x={-7.5} y={-5} r={1.900} f="n" /><O x={7.5} y={-5} r={1.900} f="n" /><O x={0} y={12.500} r={3} ry={3.800} f="w" /><S d="M-26 -20Q0 -28 26 -20L24 -15Q0 -23 -24 -15Z" f="n" sh={1} /><P d="M-18 -21Q-20 -46 0 -47Q20 -46 18 -21Q0 -27 -18 -21Z" f="n" /><P d="M-18.500 -26Q0 -32 18.500 -26L18 -21Q0 -27 -18 -21Z" f="h" /></g><P d="M-8 -238H8L4 -228L10 -176L0 -166L-10 -176L-4 -228Z" f="h" /></Folk></g>
    <Lips x={138} y={55} r={-24} s={0.48} f="r" /><Lips x={163} y={55} r={20} s={0.48} f="r" /></g>
    <Lips x={48} y={92} r={-18} s={1.1} f="b" /><Lips x={256} y={104} r={16} s={1.2} f="b" /><Lips x={30} y={186} r={14} s={0.8} f="h" /><Lips x={278} y={196} r={-14} s={0.8} f="h" />
  </>
);
