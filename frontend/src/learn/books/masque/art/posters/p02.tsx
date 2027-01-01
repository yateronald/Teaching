// 2. Une veste: the same five letters in London, in New York and in Paris. 300 by 250.
import type { ReactNode } from 'react';
import { At, bars, C, Clip, L, O, P, S, star } from '../kit';
import { Tag } from '../letters';
import { VESTIAIRE } from '../rooms/vestiaire';

const Panel = ({ x, f, children }: { x: number; f: string; children: ReactNode }) => <g transform={`translate(${x} 0)`}><P d="M0 -60H100V260H0Z" f={f} /><Clip d="M0 -60H100V260H0Z">{children}</Clip></g>;
const JACKET = 'M40 22L20 32Q8 74 11 124L26 128L31 86L28 142H82L79 86L84 128L99 124Q102 74 90 32L70 22L55 84Z';
const Under = 'M40 20L36 44Q30 58 22 62L24 138H86L88 62Q80 58 74 44L70 20L63 22Q62 48 55 48Q48 48 47 22Z';
const Hook = () => <><path d="M55 14Q55 9 59 7Q62 3 57 1Q52 0 51 4" fill="none" stroke={C.l} strokeWidth="2.600" strokeLinecap="round" /><S d="M55 12L85 27Q88 31 83 32H27Q22 31 25 27Z" f="d" sh={1.500} /></>;
const Name = ({ t, x, f, g }: { t: string; x: number; f: string; g: string }) => <><L d={`M${x} 194V204`} s="l" w={1.400} /><S d={`M${x - 34} 208L${x - 26} 203H${x + 34}V227H${x - 34}Z`} f={f} /><Tag t={t} x={x} y={209} h={12} f={g} /></>;
export const Veste = () => {
  const Us = VESTIAIRE.things.gilet.b;
  return (
    <>
      <Panel x={0} f="#7d4a12"><P d="M12 260V120H30V96L39 60L48 96V120H66V260ZM70 260V160H104V260Z" f="d" /><O x={39} y={110} r={7} f="x" /><P d={bars(16, 134, 46, 120, 11, 3)} f="#7d4a12" /></Panel>
      <Panel x={100} f="#9a5d15"><P d="M6 260V140H26V260ZM34 260V90H40V74H47V46H51V74H58V90H64V260ZM72 260V122H94V260Z" f="#7d4a12" /><P d={bars(38, 98, 22, 160, 7, 2.500) + bars(10, 148, 14, 110, 6, 2) + bars(76, 130, 16, 130, 6, 2)} f="#9a5d15" /></Panel>
      <Panel x={200} f="md"><P d="M8 260Q40 180 46 60H54Q60 180 92 260H76Q62 214 50 214Q38 214 24 260Z" f="m" o={0.55} /><P d="M34 150H66V156H34ZM26 192H74V199H26ZM48 40H52V62H48Z" f="m" o={0.55} /></Panel>
      <P d="M98.500 -60H101.500V260H98.500ZM198.500 -60H201.500V260H198.500Z" f="n" o={0.45} />
      <P d="M-10 65H310V70H-10Z" f="n" o={0.35} /><S d="M-10 58H310V65H-10Z" f="l" sh={0} />
      <At x={-3} y={61} s={0.95}><Hook /><S d={Under} f="i" sh={3} /><Clip d={Under}><P d="M55 0H100V150H55Z" f="n" o={0.13} /><P d="M10 126H100V130H10Z" f="k" /></Clip></At>
      <At x={98} y={61} s={0.95}><Us /></At>
      <At x={196} y={61} s={0.95}><Hook /><P d="M42 22L55 84L68 22Q55 32 42 22Z" f="i" /><S d={JACKET} f="h" sh={3} /><Clip d={JACKET}><P d={bars(6, 20, 100, 124, 12, 1.600)} f="b" o={0.6} /><P d="M55 0H110V150H55Z" f="n" o={0.17} /></Clip><S d="M40 22L28 44L37 50L32 55L55 92L48 46ZM70 22L82 44L73 50L78 55L55 92L62 46Z" f="r" sh={1.500} /><O x={51} y={104} r={2.600} f="l" /><O x={51} y={118} r={2.600} f="l" /><P d="M30 106H45V111H30ZM65 106H80V111H65Z" f="w" /></At>
      <Name t="VEST" x={50} f="i" g={C.d} /><Name t="VEST" x={150} f="i" g={C.d} /><Name t="VESTE" x={250} f="ml" g={C.md} />
      <g transform="translate(50 238)"><Tag t="LONDRES" x={0} y={-4} h={8} f={C.l} /></g><g transform="translate(150 238)"><Tag t="NEW YORK" x={0} y={-4} h={8} f={C.l} /></g><g transform="translate(250 238)"><Tag t="PARIS" x={0} y={-4} h={8} f={C.ml} /></g>
      <P d={star(286, 84, 6, 4, 0.3) + star(212, 100, 4, 4, 0.3)} f="ml" />
    </>
  );
};
