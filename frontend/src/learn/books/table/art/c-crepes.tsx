// Chapter 1, the large pictures: the table of the two first pages, the kitchen of Annick seen from
// above on the second of February, Annick on the telephone, and the table of the last game.
import { Linen } from './cloth';
import { Annick, Cooking, Gabin, Lou, Mixing } from './crepes';
import { Crepe, Folded, LemonHalf, Butter } from './food';
import { At, Bilig, C, CastRound, Cast, FaienceRim, Flat, Ladle, NIGHT, Plate, Rozell, Spanell } from './kit';
import type { TableArt } from './large';
import { blob, circle, dots, flecks, inBox } from './pen';
import { COAT, Person, Wool } from './people';
import { Bottle, Napkin } from './pots';
import { BottleF, BowlF, Front, Guest, JarF, Rect, Screen, Sea, Shelf, Wall, Window } from './rooms';
import { Bolee, ButterSlab, Crumbs, Eggs, FlourBag, Fork, Glass, Jug, Lemon, SugarBowl } from './things';

/** A pile of crêpes: only the first one is painted with care. */
const Pile = ({ n, r }: { n: number; r: number }) => <>{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${(-i * r * 0.03).toFixed(1)} ${(-i * r * 0.032).toFixed(1)})`}><path d={blob(20 + i, r - i * 0.3, { wob: 0.02, n: 14 })} transform="translate(2.4 2.6)" fill={NIGHT} opacity=".3" />{i < n - 1 ? <><path d={blob(20 + i, r - i * 0.3, { wob: 0.02, n: 14 })} fill="#b9691f" /><path d={blob(20 + i, r * 0.97 - i * 0.3, { wob: 0.02, n: 14 })} fill="#f4c466" /></> : <Crepe r={r * 0.98} seed={8} />}</g>)}</>;
export const Opening = () => (
  <>
    <Bilig x={136} y={296} r={122}><Crepe r={101} seed={5} /></Bilig>
    <Rozell x={352} y={352} turn={18} />
    <Spanell x={84} y={352} turn={24} len={226} h={8} /><Annick x={306} y={450} turn={-67} s={0.98} pose="grip" />
    <g transform="translate(300 214)"><Plate r={74} h={7} rim={<FaienceRim r={74} n={28} />} /><Pile n={5} r={56} /><Butter x={-6} y={-8} s={1.3} /></g>
    <Bolee x={414} y={378} r={33} /><SugarBowl x={522} y={272} r={31} /><Lemon x={566} y={378} r={23} turn={-24} /><LemonHalf x={502} y={376} r={23} turn={20} />
    <ButterSlab x={398} y={292} s={0.92} turn={-20} /><Crumbs x={450} y={330} r={34} n={12} seed={4} /><path d={dots(9, 30, inBox(486, 300, 70, 40))} stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
    <Lou x={572} y={300} turn={-72} s={0.7} />
  </>
);

/** The floor: large slabs of slate. */
const Slabs = ({ w, h, c = ['#6f8296', '#5d7085', '#8698aa'] }: { w: number; h: number; c?: string[] }) => { const out: string[] = ['', '', '']; for (let y = 0, r = 0; y < h; y += 52, r++) for (let x = -(r % 2) * 38, i = 0; x < w; i++) { const l = [76, 54, 92, 66][(i + r * 3) % 4]; out[(i * 5 + r * 2) % 3] += `M${x + 1.5} ${y + 1.5}H${x + l - 1.5}V${y + 50.5}H${x + 1.5}Z`; x += l; } return <><Rect x={0} y={0} w={w} h={h} fill="#465668" /><path d={out[0]} fill={c[0]} /><path d={out[1]} fill={c[1]} /><path d={out[2]} fill={c[2]} /><path d={flecks(4, 90, inBox(0, 0, w, h), [4, 14])} stroke="#93a4b5" strokeWidth="1" strokeLinecap="round" opacity=".5" /></>; };
const Stool = ({ x, y, r = 24, c = '#c98f4a' }: { x: number; y: number; r?: number; c?: string }) => <g transform={`translate(${x} ${y})`}><CastRound r={r} h={14} /><circle r={r} fill="#8f5926" /><circle cx="-.8" cy="-.8" r={r - 1.4} fill={c} /><path d={circle(r * 0.7, 0, 0) + circle(r * 0.35, 1, 1)} fill="none" stroke="#a96c2c" strokeWidth="1.2" /></g>;
/** Annick’s kitchen, the second of February: everybody has a coin in one hand. */
export const Scene = () => (
  <>
    <Slabs w={600} h={420} />
    <Cast d="M0 0H600V74H0Z" h={9} /><Rect x={0} y={0} w={600} h={74} fill="#8f5926" /><Rect x={0} y={0} w={600} h={68} fill="#dba262" /><path d="M0 20H600M0 46H600" stroke="#c58843" strokeWidth="1.4" />
    <Flat x={16} y={6} h={3} d="M0 0H172V58H0Z" fill="#33333f" side="#1c1b2e" lift={1.2}><g fill="none" stroke="#5a5a69" strokeWidth="3"><circle cx="43" cy="29" r="20" /><circle cx="128" cy="29" r="20" /></g></Flat>
    <Cooking state="gold" x={62} y={42} r={36} turn={84} long={44} /><At x={146} y={36} s={0.62}><Cooking state="raw" r={40} turn={100} long={36} /></At>
    <g transform="translate(236 34) scale(.72)"><FlourBag /></g><g transform="translate(290 40) scale(.62)"><Eggs n={4} r={15} /></g><g transform="translate(562 36) scale(.8)"><Jug r={27} band={C.blue} /></g>
    <Flat x={352} y={4} h={2} d="M0 0H150V62H0Z" fill="#c3cbd6" side="#8c93a6" lift={1.4}><path d="M14 10H92V52H14Z" fill="#8c98ab" /><path d="M16 13H92V52H18Z" fill="#a9d2e6" /><path d="M104 14V48M114 14V48M124 14V48M134 14V48" stroke="#8c93a6" strokeWidth="2" strokeLinecap="round" /></Flat>
    <Person x={92} y={130} turn={180} hair="grey" style="long" wear={['#f6f4ec', '#d5d2c4', '#fff']} skin="rosy" left={[-12, 46]} right={[22, 50]} s={1.2} knit={<path d="M-24 -4H24M-26 2H26M-24 8H24" stroke="#2b5fc0" strokeWidth="2" />} />
    <Cast d="M150 176H492V352H150Z" h={16} /><Rect x={150} y={176} w={342} h={176} fill="#c9d2de" /><svg x="150" y="176" width="338" height="172" viewBox="0 0 338 172"><Linen w={338} h={172} s={1.1} /></svg>
    <g transform="translate(320 258)"><Plate r={44} rim={<FaienceRim r={44} n={22} />} /><Pile n={5} r={33} /></g><At x={222} y={222} s={0.62}><Mixing state="batter" r={46} /></At><Ladle x={216} y={226} turn={-150} r={9} long={34} inside="#f6e2ae" />
    <Bolee x={404} y={210} r={17} /><Bolee x={196} y={306} r={17} /><Bolee x={448} y={322} r={17} /><Bottle x={262} y={318} turn={76} s={0.62} c={['#a9742a', '#6d441c', '#e9c37a']} /><SugarBowl x={402} y={276} r={17} /><ButterSlab x={262} y={262} s={0.5} /><Crumbs x={350} y={318} r={26} n={9} />
    <g transform="translate(446 256)"><Plate r={26} /><Folded r={23} x={-12} y={2} seed={3} /></g><g transform="translate(330 330)"><Plate r={24} /></g><Napkin x={366} y={222} s={0.55} turn={14} />
    <Person x={536} y={250} turn={90} hair="brown" style="curly" wear={COAT.green} left={[-16, 40]} right={[14, 58]} s={1.18} />
    <Person x={318} y={394} turn={180} hair="black" style="tails" skin="olive" wear={COAT.yellow} left={[-34, 36]} right={[18, 44]} s={0.92} /><g transform="translate(350 356)"><CastRound r={5} h={3} /><circle r="5" fill="#b98608" /><circle r="4" fill="#f3c84a" /></g>
    <Person x={116} y={272} turn={-90} hair="white" wear={COAT.night} hat={<Wool c={COAT.blue} />} left={[-20, 44]} right={[18, 50]} s={1.14} />
    <Stool x={214} y={392} /><Stool x={446} y={396} c="#d9a964" />
    <Person x={550} y={112} turn={38} hair="red" style="long" wear={COAT.red} left={[-24, 22]} right={[24, 34]} s={1.1} />
    <Flat x={32} y={330} turn={-8} h={4} d="M0 0H64V44H0Z" fill="#8f5926" side="#5f3a22" lift={1.6}><path d="M8 8H56V36H8Z" fill="none" stroke="#c98f4a" strokeWidth="2" strokeDasharray="4 3" /></Flat>
  </>
);

/** Annick in her kitchen, on the screen of the telephone. */
export const Talk = () => (
  <>
    <Wall c="#bfe0ee" d="#a5cfe1" low={122} c2="#f4f1e6" tile={undefined} /><path d="M-40 122H340" stroke="#7fb4cc" strokeWidth="4" />
    <Window x={22} y={24} w={78} h={72}><Sea w={78} h={72} sky="#c9d6e2" sea="#4f8fb4" /></Window>
    <Shelf x={196} y={48} w={92}><BowlF x={16} y={0} /><BowlF x={16} y={-13} /><BowlF x={46} y={0} band="#d9391f" /><JarF x={73} y={0} s={0.9} c="#fdfcf7" lid="#1f4fb0" /></Shelf>
    
    <Guest x={144} y={80} s={1.2} who="annick" mood="laugh" lean={-5} />
    <Front y={178} /><BottleF x={44} y={180} s={1.05} c={['#a9742a', '#f0cf8e']} />
    <g transform="translate(86 182)"><path d="M-26 -3Q0 -9 26 -3L24 2Q0 -4 -24 2Z" fill="#b9691f" /><path d="M-26 -5Q0 -11 26 -5L25 -1Q0 -7 -25 -1Z" fill="#f4c466" /><path d="M-25 -8Q0 -14 25 -8L24 -4Q0 -10 -24 -4Z" fill="#e8a94b" /><path d="M-33 3H33Q28 10 0 10T-33 3Z" fill="#fdfcf7" /></g>
    <Screen lou />
  </>
);

/** The table of the crêpes: the pile gets lower at each round, and a small hand helps itself. `state`: how many are on your plate. */
export const Table: TableArt = ({ state, left, won }) => (
  <g transform="translate(0 6) scale(1)">
    <Plate x={150} y={66} r={52} rim={<FaienceRim r={52} n={24} />}>{left > 0 ? <Pile n={left} r={38} /> : <Crumbs r={22} n={12} />}</Plate>
    <Plate x={150} y={160} r={40} rim={<circle r={37} fill="none" stroke={C.blue} strokeWidth="2" />}>{Array.from({ length: Number(state) || 0 }, (_, i) => <Folded key={i} r={34} x={-20 + i * 6} y={i * 5} turn={-14 + i * 26} seed={4 + i} />)}</Plate>
    <Bolee x={246} y={140} r={19} /><SugarBowl x={240} y={26} r={18} /><Lemon x={58} y={30} r={15} /><Glass x={52} y={136} r={15} /><Fork x={92} y={150} turn={4} s={0.5} /><Crumbs x={210} y={104} r={18} n={7} />
    <Gabin x={-8} y={64} turn={78} s={0.52} left />{won ? <Lou x={226} y={76} turn={-82} s={0.52} /> : <Lou x={296} y={70} turn={-66} s={0.52} />}
  </g>
);
