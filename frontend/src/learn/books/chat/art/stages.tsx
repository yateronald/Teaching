// The little scenes where people talk, 300 by 180, and the places of some games.
import type { ReactNode } from 'react';
import type { Back, Speaker, Stage } from '../types';
import { CatCurl, CatPeek, CatSide, CatSit } from './cat';
import { C, Cloud, Cut, Flower, Sun, Tree } from './kit';
import { Baby, Doll } from './people';
import { PicAt } from './pics';

const Hill = ({ y, fill, up = 12 }: { y: number; fill: string; up?: number }) => <path d={`M-160 ${y}Q-50 ${y - up} 70 ${y - 2}T250 ${y - up / 2}T460 ${y}V200H-160Z`} fill={fill} />;
const Wall = ({ ink, floor, line = C.white, y = 132 }: { ink: string; floor: string; line?: string; y?: number }) => <><path d="M-160 -160H460V200H-160Z" fill={ink} /><path d={`M-160 ${y}H460V200H-160Z`} fill={floor} /><path d={`M-160 ${y - 4}H460V${y + 1}H-160Z`} fill={line} /></>;
export const Flags = ({ y }: { y: number }) => <><path d={`M-160 ${y - 26}Q-60 ${y + 14} -20 ${y}Q75 ${y + 34} 150 ${y + 12}T320 ${y}T460 ${y - 10}`} fill="none" stroke={C.cream} strokeWidth="1.6" />{[C.red, C.yellow, C.green, C.rose, C.blue, C.orange, C.violet].map((f, i) => { const x = 18 + i * 44, dy = [10, 20, 21, 15, 7, 4, 3][i]; return <path key={f} d={`M${x - 9} ${y + dy}H${x + 9}L${x} ${y + dy + 18}Z`} fill={f} />; })}</>;

const BACKS: Record<Back, ReactNode> = {
  jardin: <><path d="M-160 -160H460V200H-160Z" fill={C.sky} /><Sun x={262} y={34} r={14} /><Cloud x={70} y={34} s={0.8} className="kd-drift" /><Hill y={104} fill={C.leaf} up={18} /><Tree x={26} y={134} s={0.95} /><Hill y={136} fill={C.green} up={6} /><Flower x={222} y={164} /><Flower x={240} y={172} fill={C.white} s={0.9} /></>,
  chemin: <><path d="M-160 -160H460V200H-160Z" fill="#fbd9a0" /><Sun x={40} y={36} r={14} /><Hill y={100} fill="#a9cf7c" up={16} /><Cut text="123" x={150} y={26} size={64} middle inks={[C.red, C.blue, C.violet]} thick={28} seed={4} /><Hill y={132} fill={C.green} up={6} /></>,
  atelier: <><Wall ink="#f7efe0" floor={C.tan} line="#c08a4c" />{[[36, 40, 18, C.yellow], [262, 30, 14, C.rose], [272, 92, 11, C.leaf], [28, 100, 10, C.blue]].map(([x, y, r, f]) => <circle key={x} cx={x} cy={y} r={r} fill={String(f)} />)}<path d="M126 50L108 164H115L133 50ZM174 50L192 164H185L167 50Z" fill={C.brown} /><path d="M102 24H198V108H102Z" fill={C.white} stroke="#e2d9c4" strokeWidth="3" /><path d="M150 92Q128 78 134 62Q146 48 150 64Q154 48 166 62Q172 78 150 92Z" fill={C.blue} /></>,
  salon: <><Wall ink="#f4cdb0" floor="#b98144" /><PicAt id="fenetre" x={16} y={14} size={66} /><path d="M218 20H280V70H218Z" fill={C.cream} stroke={C.gold} strokeWidth="4" /><PicAt id="fleur" x={228} y={22} size={44} /><path d="M58 96Q150 84 242 96V146H58Z" fill="#a83428" /><path d="M42 112Q52 102 62 112V156H238V112Q248 102 258 112V160H42Z" fill={C.red} /></>,
  chambre: <><Wall ink="#c9b8de" floor={C.brown} /><PicAt id="fenetre" x={196} y={10} size={72} /><path d="M18 24H60V60H18Z" fill={C.cream} stroke={C.gold} strokeWidth="4" /><PicAt id="chat" x={24} y={26} size={32} /></>,
  ferme: <><path d="M-160 -160H460V200H-160Z" fill={C.sky} /><Cloud x={150} y={26} s={0.8} className="kd-drift" /><Hill y={96} fill="#a9cf7c" up={18} /><g transform="translate(12 12) scale(.82)"><path d="M0 56L20 22L58 4L96 22L116 56V134H0Z" fill={C.red} /><path d="M-6 58L16 18L58 -2L100 18L122 58L114 60L94 24L58 8L22 24L2 60Z" fill={C.white} /><path d="M34 74H82V134H34Z" fill="#7c2f3c" stroke={C.white} strokeWidth="4" /></g><Hill y={128} fill={C.leaf} up={6} /></>,
  bain: <><path d="M-160 -160H460V200H-160Z" fill="#bfe0dc" /><g stroke="#a8d1cc" strokeWidth="1.6">{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M-160 ${-100 + i * 22}H460`} />)}{Array.from({ length: 21 }, (_, i) => <path key={`v${i}`} d={`M${-150 + i * 30} -160V132`} />)}</g><path d="M-160 132H460V200H-160Z" fill="#8fb9c9" /><path d="M116 14H184V84H116Z" fill="#e8f5f7" stroke={C.gold} strokeWidth="5" /><path d="M126 76L156 20M138 78L172 22" stroke="#fff" strokeWidth="5" opacity=".7" /><path d="M104 96H196V106H104Z" fill={C.white} /><path d="M112 106H188L178 134H122Z" fill="#dfe9ee" /></>,
  neige: <><path d="M-160 -160H460V200H-160Z" fill="#8fb4d6" /><Hill y={104} fill="#c5dbee" up={18} />{[[34, 124, 0.9], [270, 122, 1], [236, 114, 0.7]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-4 0H4V-12H-4Z" fill={C.brown} /><path d="M0 -92L22 -52H12L30 -12H-30L-12 -52H-22Z" fill="#2c7f49" /><path d="M0 -92L22 -52Q10 -60 2 -54Q-8 -46 -22 -52Z" fill={C.white} /></g>)}<Hill y={134} fill={C.white} up={6} /><Cloud x={80} y={30} s={1.1} fill="#dfe8f0" className="kd-drift" /><Cloud x={214} y={22} s={0.9} fill="#dfe8f0" className="kd-drift" /></>,
  bois: <><path d="M-160 -160H460V200H-160Z" fill={C.sky} /><Cloud x={150} y={30} s={0.8} className="kd-drift" /><Hill y={104} fill="#a9cf7c" up={18} /><Tree x={22} y={146} s={0.9} /><Tree x={288} y={140} s={0.84} /><Tree x={150} y={118} s={0.5} fill="#4ea35f" />{[[8, 74], [36, 62], [30, 92], [274, 70], [296, 86], [282, 98]].map(([x, y]) => <g key={`${x}${y}`}><path d={`M${x} ${y - 4}Q${x + 2} ${y - 10} ${x + 6} ${y - 12}`} stroke="#2c7747" strokeWidth="1.6" fill="none" /><circle cx={x} cy={y} r="5" fill={C.red} /></g>)}<Hill y={138} fill={C.green} up={8} /><Flower x={56} y={168} fill={C.white} s={0.7} /><Flower x={236} y={170} s={0.7} fill={C.yellow} eye={C.white} /></>,
  marche: <><path d="M-160 -160H460V200H-160Z" fill="#fbe3b0" /><path d="M-160 128H460V200H-160Z" fill="#d6b98c" /><path d="M92 40H99V140H92ZM282 40H289V140H282Z" fill={C.brown} />{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${84 + i * 30} 18H${114 + i * 30}V48Q${99 + i * 30} 60 ${84 + i * 30} 48Z`} fill={i % 2 ? C.white : C.red} />)}<path d="M84 6H294V20H84Z" fill="#b93520" /></>,
  classe: <><Wall ink="#f3e3bd" floor="#c99257" /><path d="M66 14H214V94H66Z" fill={C.brown} /><path d="M73 21H207V87H73Z" fill="#2c5f4a" /><path d="M120 74Q112 56 122 46L120 34L132 40H148L160 34L158 46Q168 56 160 74Z" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinejoin="round" /><circle cx="133" cy="54" r="2" fill="#fff" /><circle cx="147" cy="54" r="2" fill="#fff" /><path d="M136 62Q140 66 144 62M112 56H124M112 62L124 60M168 56H156M168 62L156 60" stroke="#fff" strokeWidth="1.6" fill="none" /></>,
  parc: <><path d="M-160 -160H460V200H-160Z" fill={C.sky} /><Sun x={34} y={34} r={14} /><Cloud x={196} y={24} s={0.7} className="kd-drift" /><Hill y={106} fill="#a9cf7c" up={16} /><Tree x={240} y={138} s={1.3} /><Hill y={136} fill={C.green} up={5} /><Flower x={28} y={164} fill={C.white} /><Flower x={46} y={172} fill={C.rose} s={0.9} /></>,
  fete: <><path d="M-160 -160H460V200H-160Z" fill="#2f4d86" /><Hill y={118} fill="#2f7a4c" up={8} /><Flags y={6} /></>,
};

const HATS = {
  bonnet: <><path d="M-30 -8Q-32 -38 0 -39Q32 -38 30 -8Z" fill={C.blue} /><path d="M-32 -14H32V-3H-32Z" fill={C.white} /><circle cy="-41" r="7" fill={C.white} /></>,
  fete: <g transform="translate(0 -26)"><path d="M-12 1L0 -30L12 1Q0 5 -12 1Z" fill={C.rose} /><circle cy="-30" r="4.4" fill={C.yellow} /></g>,
};

export function StageArt({ stage: { back, cast, things, front, cat }, talking }: { stage: Stage; talking?: Speaker }) {
  return (
    <svg viewBox="0 10 300 170" preserveAspectRatio="xMidYMax meet" className="kd-stage" aria-hidden="true">
      {BACKS[back]}
      {things?.map(([id, x, y, size]) => <PicAt key={`${id}${x}`} id={id} x={x} y={y} size={size} />)}
      {cast.map(({ hold, hat, baby, y = 170, s = 0.8, ...a }) => <Doll key={a.who} {...a} y={y} s={s} talk={talking === a.who} hat={hat && HATS[hat]} hold={hold && <PicAt id={hold} x={-14} y={-24} size={34} />} over={baby && <Baby x={0} y={-88} s={0.62} />} />)}
      {cat && <g transform={`translate(${cat.x} ${cat.y}) scale(${cat.flip ? -(cat.s ?? 0.7) : cat.s ?? 0.7} ${cat.s ?? 0.7})`}><g className={talking === 'filou' ? 'kd-hop' : undefined}>
        {cat.pose === 'sit' ? <CatSit mood={cat.mood ?? 'happy'} hat={cat.hat} paw={talking === 'filou'} /> : cat.pose === 'side' ? <CatSide mood={cat.mood} /> : cat.pose === 'run' ? <CatSide run mood={cat.mood} /> : cat.pose === 'curl' ? <CatCurl /> : <CatPeek mood={cat.mood} />}
      </g></g>}
      {front?.map(([id, x, y, size]) => <PicAt key={`${id}${x}`} id={id} x={x} y={y} size={size} />)}
    </svg>
  );
}

/* ── The hot-air balloon to paint: every part has its colour ──────────────── */

const LINE = { stroke: C.ink, strokeWidth: 2.4, strokeLinejoin: 'round' as const };
/** `ink`: what a part has been painted with, or nothing yet. */
export function Montgolfiere({ inks, at }: { inks: Record<string, string>; at?: string }) {
  const part = (id: string, d: string) => <path key={id} d={d} fill={inks[id] ?? '#fffdf6'} {...LINE} className={at === id ? 'is-here' : undefined} />;
  return (
    <svg viewBox="0 0 300 250" className="kd-painting" aria-hidden="true">
      {part('ciel', 'M4 4H296V246H4Z')}
      {part('herbe', 'M4 214Q80 196 150 212T296 204V246H4Z')}
      {part('soleil', 'M56 34A22 22 0 1 0 56.1 34Z')}
      {part('nuage', 'M214 64Q206 46 224 44Q230 28 246 36Q264 30 266 48Q282 50 276 66Q270 72 226 72Q216 72 214 64Z')}
      {part('gauche', 'M150 22Q92 24 90 82Q92 118 126 146H138Q112 78 150 22Z')}
      {part('milieu', 'M150 22Q112 78 138 146H162Q188 78 150 22Z')}
      {part('droite', 'M150 22Q208 24 210 82Q208 118 174 146H162Q188 78 150 22Z')}
      <path d="M128 146L134 178M172 146L166 178M150 146V178" stroke={C.ink} strokeWidth="1.8" fill="none" />
      <svg x="126" y="142" width="48" height="37" viewBox="-24 -37 48 37"><g transform="translate(0 6) scale(.62)"><CatPeek paws={false} /></g></svg>
      {part('panier', 'M130 176H170L166 204H134Z')}
      {part('fleur', 'M236 190Q226 184 232 178Q230 168 240 170Q246 162 252 170Q262 168 260 178Q266 184 256 190Q256 200 246 196Q236 200 236 190Z')}
      <circle cx="246" cy="182" r="5" fill={C.yellow} {...LINE} strokeWidth="1.8" /><path d="M246 197V222" stroke={C.green} strokeWidth="4" />
    </svg>
  );
}

/* ── What the pieces are put on ───────────────────────────────────────────── */

const Snowman = ({ on }: { on: string[] }) => {
  const has = (id: string) => on.includes(id);
  return (
    <><path d="M-200 -300H500V260H-200Z" fill="#8fb4d6" /><path d="M-200 206Q80 190 160 204T360 198V600H-200Z" fill={C.white} />
      {has('bras-bois') && <g className="kd-land" stroke={C.brown} strokeWidth="6" strokeLinecap="round" fill="none"><path d="M106 156L62 122M76 133L70 114M196 156L240 122M226 133L232 114" /></g>}
      <path d="M92 172Q92 122 151 122Q210 122 210 172Q210 222 151 222Q92 222 92 172Z" fill="#fffefb" /><path d="M108 88Q108 44 151 44Q194 44 194 88Q194 128 151 128Q108 128 108 88Z" fill="#fffefb" /><path d="M194 78Q198 126 151 128Q180 118 180 88Q182 66 176 54Q190 62 194 78ZM210 172Q210 222 151 222Q188 208 186 168Q184 140 176 128Q208 140 210 172Z" fill="#d6e3ef" /><circle cx="150" cy="156" r="5" fill={C.ink} /><circle cx="150" cy="180" r="5" fill={C.ink} />
      {has('yeux') && <g className="kd-land"><circle cx="135" cy="78" r="5" fill={C.ink} /><circle cx="167" cy="78" r="5" fill={C.ink} /></g>}
      {has('bouche') && <path className="kd-land" d="M133 104Q151 118 169 104" fill="none" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />}
      {has('carotte') && <path className="kd-land" d="M148 86L190 95L148 98Z" fill={C.orange} />}
      {has('echarpe') && <g className="kd-land"><path d="M108 116Q151 140 194 116L198 130Q151 156 104 130Z" fill={C.green} /><path d="M170 136L182 182L198 176L188 130Z" fill="#2a7343" /></g>}
      {has('chapeau') && <g className="kd-land"><PicAt id="chapeau" x={106} y={-22} size={90} /></g>}</>
  );
};
const Dressed = ({ on }: { on: string[] }) => {
  const has = (id: string) => on.includes(id);
  return (
    <><path d="M-200 -300H500V260H-200Z" fill="#a9c6e2" /><path d="M-200 212Q80 198 160 210T360 206V600H-200Z" fill={C.white} />
      <Doll who="amina" x={150} y={240} s={1.5} left={[44, 34]} right={[44, 34]} mood={on.length > 4 ? 'happy' : 'sad'}
        hat={has('bonnet') ? <g className="kd-land">{HATS.bonnet}</g> : undefined}
        shoes={has('bottes') ? <g className="kd-land"><path d="M-17 -24H-2V0H-24V-6Q-18 -8 -17 -12ZM17 -24H2V0H24V-6Q18 -8 17 -12Z" fill={C.yellow} /><path d="M-24 -4H-2V1H-24ZM2 -4H24V1H2Z" fill="#d18f10" /></g> : undefined}
        over={<>{has('manteau') && <g className="kd-land"><path d="M-15 -96H15L18 -80L31 -24Q0 -16 -31 -24L-18 -80Z" fill={C.red} /><path d="M0 -92V-20" stroke="#b93520" strokeWidth="2" /><circle cx="-5" cy="-70" r="2.4" fill={C.yellow} /><circle cx="-5" cy="-54" r="2.4" fill={C.yellow} /><circle cx="-5" cy="-38" r="2.4" fill={C.yellow} /></g>}{has('echarpe') && <path className="kd-land" d="M-16 -97Q0 -85 16 -97L18 -86Q9 -80 5 -80L10 -50H-3L-4 -80Q-12 -82 -18 -87Z" fill={C.orange} />}</>}
        hold={has('gants') ? <path className="kd-land" d="M-9 -7Q9 -10 10 1Q10 11 0 12Q-10 10 -9 -7Z" fill={C.green} /> : undefined} holdLeft={has('gants') ? <path className="kd-land" d="M-10 -7Q9 -10 9 1Q10 11 0 12Q-10 10 -10 -7Z" fill={C.green} /> : undefined} /></>
  );
};
/** Things thrown in a basket or a school bag: they stand out of it. */
const Bag = ({ on, school }: { on: string[]; school?: boolean }) => (
  <><path d="M-200 -300H500V260H-200Z" fill={school ? '#f3e3bd' : '#fbe3b0'} /><path d="M-200 206H500V600H-200Z" fill={school ? '#c99257' : '#d6b98c'} />
    {!school && <path d="M66 142Q74 20 150 20Q226 20 234 142" fill="none" stroke={C.brown} strokeWidth="9" />}
    {school && <path d="M112 84Q112 34 150 34Q188 34 188 84" fill="none" stroke={C.ink} strokeWidth="10" />}
    {on.map((id, i) => <g key={id} transform={`rotate(${[-9, 7, -4, 10, -7, 5][i % 6]} ${84 + (i % 3) * 66} 110)`}><g className="kd-land"><PicAt id={id} x={[58, 122, 184, 88, 152, 118][i % 6]} y={i < 3 ? 70 : 92} size={64} /></g></g>)}
    {school ? <><path d="M54 132Q150 118 246 132L254 226H46Z" fill={C.teal} /><path d="M78 162H222V214H78Z" fill={C.yellow} /><path d="M78 162H222V180Q150 198 78 180Z" fill={C.orange} /><path d="M142 178H158V194H142Z" fill={C.ink} /></>
      : <><path d="M52 138H248L230 226H70Z" fill={C.tan} /><path d="M46 132H254V148H46Z" fill="#b98144" /><path d="M60 164H242M64 184H238M68 204H234" stroke="#b98144" strokeWidth="4" /><path d="M92 148L98 226M128 148V226M170 148V226M208 148L200 226" stroke="#c69054" strokeWidth="4" /></>}</>
);
export function Onto({ what, on }: { what: 'bonhomme' | 'amina' | 'panier' | 'sac'; on: string[] }) {
  return <svg viewBox="0 0 300 245" preserveAspectRatio="xMidYMax meet" className="kd-onto" aria-hidden="true">{what === 'bonhomme' ? <Snowman on={on} /> : what === 'amina' ? <Dressed on={on} /> : <Bag on={on} school={what === 'sac'} />}</svg>;
}
