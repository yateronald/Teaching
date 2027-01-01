// 3. Un préservatif: the pantry and the chemist’s, and one wall between them. 300 by 250.
import { At, bars, C, Clip, dots, P, S, scallop, star } from '../kit';
import { Tag } from '../letters';

const JAR = 'M-34 -86H34Q42 -84 42 -74V-8Q42 0 34 0H-34Q-42 0 -42 -8V-74Q-42 -84 -34 -86Z';
/** A jar of jam. `f`: the jam. */
const Jar = ({ x, y, s = 1, f = 'r', label }: { x: number; y: number; s?: number; f?: string; label?: boolean }) => (
  <At x={x} y={y} s={s}>
    <S d={JAR} f="#f7dfe0" sh={4} /><Clip d={JAR}><P d="M-50 -74H50V10H-50Z" f={f} /><P d={dots(-40, -70, 84, 70, 17, 4)} f="h" /><P d={dots(-34, -62, 84, 62, 17, 1.300)} f="l" /><P d="M4 -100H60V10H4Z" f="n" o={0.17} /><P d="M-36 -80H-29V-6H-36Z" f="#fff" o={0.6} /></Clip>
    <S d={scallop(-46, -84, 11.500, 8, 9, -108)} f="i" sh={2} /><P d={bars(-46, -108, 69, 24, 11.500, 5.700)} f="h" /><S d="M-40 -90H40V-85H-40Z" f="w" sh={1} /><S d="M30 -88l11 -7v14ZM30 -88l-11 -7v14Z" f="w" sh={1} />
    {label && <><S d="M-33 -56H33V-12H-33Z" f="i" sh={1} /><P d="M-30 -53H30V-15H-30ZM-29 -52V-16H29V-52Z" f="r" even /><Tag t="CONFITURE" x={0} y={-46.500} h={8.600} f={C.w} /><Tag t="SANS" x={0} y={-33.500} h={6} f={C.d} /><Tag t="CONSERVATEURS" x={0} y={-24.500} h={5.200} f={C.md} /></>}
  </At>
);
export const Preservatif = () => (
  <>
    {/* The pantry */}
    <P d="M0 -80H152V262H0Z" f="#7a2a12" /><P d={bars(4, -80, 150, 340, 30, 13)} f="#8a3216" />
    <S d="M-10 78H152V86H-10Z" f="x" /><S d="M-10 224H152V262H-10Z" f="x" /><P d="M-10 224H152V228H-10Z" f="l" />
    <Jar x={30} y={78} s={0.42} f="x" /><Jar x={74} y={78} s={0.42} f="w" /><Jar x={118} y={78} s={0.42} f="r" />
    <g transform="translate(20 97)">{[0, 1, 2, 3].map(i => <g key={i} transform={`translate(${i * 36} 0)`}><P d="M0 -8V6" f="n" /><path d="M0 -10V4" stroke={C.l} strokeWidth="2" /><S d={i % 2 ? 'M-9 4Q0 -2 9 4L5 26Q0 30 -5 26Z' : 'M-3 4H3V30Q0 34 -3 30Z'} f={i % 2 ? '#ff8a3c' : 'i'} sh={1.500} /></g>)}</g>
    <Jar x={76} y={225} s={1.08} label /><P d="M132 196q14 -3 14 14q0 14 -10 14q-12 0 -12 -14q0 -12 8 -14Z" f="h" /><P d="M124 200q6 -8 12 -2q6 -6 11 3l-9 3l-4 6l-3 -7Z" f="md" />
    {/* The chemist’s */}
    <P d="M148 -80H310V262H148Z" f="#e6f7f1" /><P d={bars(160, -80, 150, 340, 30, 15)} f="#d3efe6" />
    <g transform="translate(228 62)"><S d="M-13 -39H13V-13H39V13H13V39H-13V13H-39V-13H-13Z" f="m" sh={4} /><P d="M-7 -33H7V-7H33V7H7V33H-7V7H-33V-7H-7ZM-3 -29V-3H-29V3H-3V29H3V3H29V-3H3V-29Z" f="ml" even /></g>
    <S d="M152 128H310V134H152Z" f="md" />{[170, 190, 208, 230, 252, 272].map((x, i) => <g key={x}>{i % 2 ? <S d={`M${x - 7} 128V112H${x + 7}V128Z`} f={['i', 'm', 'z'][i % 3]} sh={1} /> : <><S d={`M${x - 6} 128V110H${x + 6}V128Z`} f={['h', 'x', 'y'][i % 3]} sh={1} /><P d={`M${x - 4} 110V106H${x + 4}V110Z`} f="n" /></>}<P d={`M${x - 3} 117H${x + 3}V119H${x - 3}Z`} f="n" o={0.4} /></g>)}
    <S d="M148 206H310V262H148Z" f="md" /><S d="M144 198H314V208H144Z" f="ml" sh={2} />
    <g transform="translate(226 198)"><S d="M-50 -40H36V0H-50Z" f="y" sh={3} /><P d="M36 -40L50 -48V-8L36 0Z" f="p" /><P d="M-50 -40L-36 -48H50L36 -40Z" f="z" /><P d="M-50 -30H36V-10H-50Z" f="i" /><Tag t="PRÉSERVATIFS" x={-7} y={-25} h={10} f={C.y} /></g>
    <g transform="translate(286 198)"><P d="M-1.500 -44H1.500V0H-1.500Z" f="n" o={0} /></g>
    <S d="M144 -80H156V262H144Z" f="n" sh={0} /><P d="M150 -80H156V262H150Z" f="p" />
    <P d={star(180, 32, 6, 4, 0.3) + star(282, 92, 5, 4, 0.3)} f="m" />
    <Tag t="L’ÉPICERIE" x={72} y={236} h={11} f="#5f2009" /><Tag t="LA PHARMACIE" x={232} y={222} h={11} f={C.ml} />
  </>
);
