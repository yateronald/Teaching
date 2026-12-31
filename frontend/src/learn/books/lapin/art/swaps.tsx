// The drawings of two games: the scenes with one thing missing, and the pots of colour.
import type { ComponentType, ReactNode } from 'react';
import { Apple, Bread, Cake, Carrot, Cheese, Cherry, Jar, Onion, Peach, Pear, Strawberry } from './food';
import { At, Bg, Dots, Floor, L, Rays, S, T, Under } from './ink';
import { CAST, Head, Person } from './people';
import { Hill } from './things';

const Tomato = () => <g><S d="M0 -36Q-26 -42 -28 -20Q-28 0 0 0Q28 0 28 -20Q26 -42 0 -36Z" f="r" /><S d="M-14 -40L-3 -35L0 -46L3 -35L14 -40L6 -30H-6Z" f="a" /></g>;
/** The things, on their button: `0 0` is the ground under them. */
export const THINGS: Record<string, ComponentType> = {
  pomme: () => <At s={1.3}><Apple /></At>, poire: () => <At s={1.1}><Pear /></At>, carotte: () => <Carrot />, cerise: () => <At s={1.05}><Cherry /></At>, fraise: () => <At s={1.3}><Strawberry /></At>, oignon: () => <Onion f="p" leaf="b" />,
  peche: () => <At s={1.05}><Peach /></At>, tomate: () => <At s={1.2}><Tomato /></At>, moutarde: () => <At s={1.2}><Jar f="b" /></At>, confiture: () => <At s={1.2}><Jar f="r" /></At>, soupe: () => <At s={1.1}><S d="M-32 -30H32Q30 0 0 0Q-30 0 -32 -30Z" f="p" /><S d="M-32 -30A32 6 0 0 1 32 -30A32 6 0 0 1 -32 -30Z" f="al" /></At>,
  fromage: () => <Cheese w={34} h={34} />, gateau: () => <At s={0.6}><Cake /></At>, pain: () => <At s={0.7}><Bread /></At>,
};
const Thing = ({ pic, x, y, s = 1, r }: { pic?: string; x: number; y: number; s?: number; r?: number }) => {
  const D = pic ? THINGS[pic] : undefined;
  return <At x={x} y={y} s={s} r={r}>{D ? <D /> : <path d="M-22 -22a22 22 0 1 0 44 0a22 22 0 1 0 -44 0" stroke="var(--xk)" strokeWidth={2.4 / s} strokeDasharray={`${1 / s} ${7 / s}`} />}</At>;
};
const CURL: Record<string, string> = { moutarde: 'b', confiture: 'r', soupe: 'al' };

/** The scene, with the thing the reader has put in it. */
export const SCENES: Record<string, (p: { pic?: string }) => ReactNode> = {
  'table-pommes': ({ pic }) => (
    <><Bg f="al" /><Floor f="b" /><Under x={150} y={205} r={128} />
      {[[52, 205], [92, 205], [132, 205], [172, 205], [212, 205], [252, 205], [72, 176], [112, 174], [192, 174], [234, 176]].map(([x, y]) => <Thing key={`${x}.${y}`} pic={pic} x={x} y={y} s={0.84} />)}
      <Person who="marc" x={176} y={132} r={-72} lh={[-30, 38, 1]} rh={[34, -86, -1]} rg="open" lg="open" lf={[-16, 62, 1]} rf={[24, 54, -1]} mood="sick" t={0.3} /></>
  ),
  'table-gateau': ({ pic }) => <><Bg f="bl" /><Floor f="a" /><Under x={150} y={205} r={94} /><At x={150} y={203} s={1.36}><Cake /></At><Thing pic={pic} x={150} y={99} s={1.25} /><Rays x={150} y={64} r1={58} r2={72} n={7} from={-90} to={90} /></>,
  'table-peche': ({ pic }) => <><Bg f="al" /><Dots d="M150 100m-128 0a128 128 0 1 0 256 0a128 128 0 1 0 -256 0" f="p" r={1.7} g={6} /><Floor f="a" /><Thing pic={pic} x={150} y={96} s={1.5} /><Person who="lin" x={150} y={152} lh={[-42, -64, 1]} rh={[42, -64, -1]} lg="flat" rg="flat" lf={[-30, 50, -1]} rf={[12, 53, -1]} toe={[180, 0]} mood={pic === 'peche' ? 'laugh' : 'worry'} t={0.2} wears={{ bot: 'b', top: 'p', pat: undefined }} /></>,
  'table-oignons': ({ pic }) => (
    <><Bg f="al" /><Hill x={150} w={520} h={56} f="a" /><Floor f="b" line={false} /><L d="M-900 205H1200" />
      <Person who="awa" x={62} y={139} rh={[48, -14, -1]} lh={[34, -6, -1]} mood={pic === 'oignon' ? 'smile' : 'worry'} t={0.9} up={2} wears={{ top: 'p', wrap: 'b' }} hold={<g transform="translate(48 -8)"><S d="M-14 -16H16V10H-14Z" f="b" /><L d="M-14 -10Q-28 -6 -14 6" w={4} /><S d="M16 0L34 -14L38 -9L16 8Z" f="b" /></g>} />
      <L d="M108 124l3 12M116 126l3 14M124 128l2 12" w={2.6} l="p" /><Thing pic={pic} x={132} y={206} s={0.98} /><Thing pic={pic} x={188} y={206} s={1.1} /><Thing pic={pic} x={244} y={206} s={0.98} /></>
  ),
  'table-moutarde': ({ pic }) => (
    <><Bg f="a" /><At x={186} y={92} s={2.7}><Head look={{ ...CAST.papi, s: 's1', hc: 'p' }} mood="angry" t={-0.9} /></At><S d="M120 192Q186 226 256 190L330 330H50Z" f="p" />
      {pic && <T d="M66 166Q62 128 96 132Q124 136 122 112Q122 104 134 104" w={24} f={CURL[pic]} l={3.4} />}<Thing pic={pic} x={66} y={236} s={1.25} /></>
  ),
  'table-fromage': ({ pic }) => (
    <><Bg f="bl" /><Floor f="p" /><Under x={170} y={205} r={120} />{pic === 'fromage' ? <At x={178} y={203}><Cheese w={110} h={66} f="b" /></At> : pic === 'gateau' ? <At x={186} y={203} s={1.3}><Cake /></At> : pic ? <At x={178} y={203} s={2.1}><Bread /></At> : <path d="M72 200V130L230 100Q282 110 284 134V200Z" stroke="var(--xk)" strokeWidth="2.6" strokeDasharray="1 8" />}
      {pic && <Person who="marc" x={196} y={pic === 'fromage' ? 78 : pic === 'gateau' ? 62 : 118} s={0.6} lh={[-44, -76, 1]} rh={[44, -72, -1]} lg="open" rg="open" mood="shout" t={-0.4} lf={[-16, 64, 1]} rf={[16, 66, -1]} />}<Person who="lin" x={34} y={150} s={0.84} lh={[-14, 6, 1]} rh={[22, 14, -1]} mood="calm" t={0.8} up={-2} wears={{ top: 'a', pat: undefined, bot: 'k' }} /></>
  ),
};
/** What is in the pots, and its tint. The words agree with what they paint. */
const [WHITE, BLACK, YELLOW, RED, BLUE, PINK, GREEN, GREY]: [string, string][] = [['#ffffff', '#f3f3ee'], ['#2c3240', '#9299a8'], ['#ffd21f', '#fff0a8'], ['#d0321a', '#ffb9a8'], ['#3d86d6', '#c4dcf8'], ['#ff8fb8', '#ffd7e6'], ['#3a9a50', '#c4e6c1'], ['#8b93a1', '#dfe2e8']];
export const POTS: Record<string, [string, string]> = { blanc: WHITE, blanche: WHITE, noir: BLACK, noire: BLACK, jaune: YELLOW, rouge: RED, bleu: BLUE, bleue: BLUE, rose: PINK, vert: GREEN, verte: GREEN, gris: GREY, grise: GREY };
