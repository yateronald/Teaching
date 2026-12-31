// 1. Things: a dog, a glass, some hair, a shirt, a book, a pair of shoes.
import { At, L, O, P, R } from '../kit';
import type { Two } from '.';

const Dog = ({ s, f, ear }: { s: number; f: string; ear: string }) => (
  <At x={60} y={82} s={s}>
    <P d="M-22 0Q-26 -34 -14 -42H14Q26 -34 22 0Z" f={f} /><P d="M-15 0V-22M15 0V-22" f="n" s={ear} w={1.6} /><P d="M-8 0Q-9 -26 0 -30Q9 -26 8 0Z" f="w" />
    <P d="M-17 -66Q-34 -66 -31 -40Q-22 -34 -15 -48ZM17 -66Q34 -66 31 -40Q22 -34 15 -48Z" f={ear} />
    <P d="M-18 -56Q-18 -76 0 -76Q18 -76 18 -56Q18 -34 0 -34Q-18 -34 -18 -56Z" f={f} /><P d="M-9 -46Q-9 -56 0 -56Q9 -56 9 -46Q9 -35 0 -35Q-9 -35 -9 -46Z" f="w" />
    <O x={-8} y={-60} r={2.2} f="d" /><O x={8} y={-60} r={2.2} f="d" /><P d="M-4 -52H4Q3 -46.5 0 -46.5T-4 -52Z" f="d" /><L d="M0 -47V-42M-4 -41Q0 -38 4 -41" s="d" w={1.4} />
    <P d="M-14 -34Q0 -28 14 -34L13 -29Q0 -23 -13 -29Z" f="t" /><O y={-25} r={3} f="y" />
  </At>
);
const face = (hair: 0 | 1) => (
  <At x={60} y={52}>
    {!hair && <P d="M-24 -14Q-28 -36 0 -37Q28 -36 24 -14Q34 14 30 46H-30Q-34 14 -24 -14Z" f="v" />}
    <P d="M-26 46Q-24 26 -8 24H8Q24 26 26 46Z" f="t" /><P d="M-6 12H6V26Q0 31 -6 26Z" f="s2" />
    <P d="M-18 -12Q-18 -32 0 -32Q18 -32 18 -12Q17 16 0 18Q-17 16 -18 -12Z" f="s2" />
    {hair ? <P d="M-19 -8Q-23 -36 0 -36Q23 -36 19 -8Q17 -20 10 -23Q0 -20 -10 -23Q-17 -20 -19 -8Z" f="v" /> : <P d="M-19 -2Q-24 -36 0 -36Q24 -36 19 -2Q18 -18 0 -30Q-18 -18 -19 -2Z" f="v" />}
    <O x={-7} y={-5} r={1.7} ry={2.1} f="d" /><O x={7} y={-5} r={1.7} ry={2.1} f="d" /><L d="M-5 8Q0 12 5 8" s="d" w={1.6} /><L d="M0 -3V2" s="#0003" w={1.4} />
  </At>
);
const shirt = (dirty: 0 | 1) => (
  <At x={60} y={8}>
    <L d="M0 -4Q8 -4 6 3Q4 7 0 8" s={dirty ? 'c' : 'r'} w={2} /><P d="M-14 8L-40 20L-34 40L-24 36V72H24V36L34 40L40 20L14 8Q0 16 -14 8Z" f="w" /><P d="M-14 8L-4 22L0 13L4 22L14 8L8 5H-8Z" f="b" /><L d="M0 15V72" s="b" w={1.2} />{[28, 42, 56].map(y => <O key={y} y={y} r={1.5} f="c" />)}
    {!!dirty && <><P d="M8 30q9 -5 13 2q5 8 -3 11q-10 3 -11 -4q-3 -5 1 -9Z" f="#a8683f" /><P d="M6 58q6 -3 9 2q2 6 -5 6q-7 0 -4 -8Z" f="#a8683f" /><P d="M-20 44q6 -4 9 1q2 6 -5 7q-7 -1 -4 -8Z" f="#a8683f" /><O x={20} y={50} r={2} f="#a8683f" /></>}
  </At>
);
const book = (h: number, f: string) => (
  <At x={60} y={78}><R x={-34} y={-h} w={68} h={h} r={1} f={f} /><P d={`M-28 ${-h + 4}H36V-4H-28Z`} f="w" /><L d={Array.from({ length: Math.max(1, Math.floor((h - 8) / 5)) }, (_, i) => `M-24 ${-h + 7 + i * 5}H36`).join('')} s="b" w={0.9} /><R x={-34} y={-h} w={72} h={4} r={1} f={f} /><R x={-34} y={-4} w={72} h={4} r={1} f={f} /><P d={`M8 ${-4}v-${Math.min(h - 6, 8)}h7v${Math.min(h - 6, 8) + 9}l-3.5 -3l-3.5 3Z`} f="y" /></At>
);
/** A pair of shoes, seen from above. */
const shoe = (x: number, old: 0 | 1, flip?: boolean) => (
  <At x={x} y={46} flip={flip}>
    <P d="M-13 34Q-16 8 -14 -14Q-12 -35 1 -36Q14 -34 14 -14Q12 8 11 34Q0 42 -13 34Z" f={old ? 'b' : 't'} /><P d="M-12 -18Q-10 -34 1 -34Q13 -33 13 -18Q0 -12 -12 -18Z" f="w" />
    <P d="M-8 32Q-10 12 -6 6H6Q9 12 7 32Q0 37 -8 32Z" f={old ? 'd' : 'v'} /><L d="M-7 -8H8M-7 -2H8M-7 4H8" s="w" w={2.2} />
    {!!old && <><P d="M-6 -30q5 -4 9 0q2 8 -4 9q-7 -1 -5 -9Z" f="d" /><O x={-1} y={-26} r={3.2} f="s1" /><L d="M12 12l-5 3M-13 18l4 2" s="d" w={1.4} /><L d="M8 -8q12 4 8 14" s="w" w={2} /></>}
    {!old && <L d="M-20 -30l-5 -5M-23 -20h-7" s="d" w={2} />}
  </At>
);
export const GRAND: Record<string, Two> = {
  chien: n => <><R x={-60} y={82} w={240} h={20} f="b" />{n ? <Dog s={0.5} f="r" ear="#8b5a32" /> : <Dog s={1} f="r" ear="#8b5a32" />}</>,
  verre: n => <><R x={-60} y={80} w={240} h={20} f="b" /><P d="M36 12H84L78 80H42Z" f="w" o={n ? 0.28 : 0.9} />{!n && <><P d="M38 24H82L77.5 77H42.5Z" f="#ff9d2e" /><O x={60} y={24} r={22} ry={3} f="#ffc06b" /><P d="M70 -6L62 60" f="n" s="t" w={4} /></>}{!!n && <L d="M70 -6L63 72" s="t" w={4} />}<L d="M36 12L42 79H78L84 12" s={n ? 'c' : 'b'} w={2} /></>,
  cheveux: n => face(n),
  chemise: n => shirt(n),
  livre: n => <><R x={-60} y={78} w={240} h={20} f="b" />{n ? book(12, 't') : book(58, 't')}</>,
  chaussures: n => <>{shoe(38, n)}{shoe(82, n, true)}</>,
};
