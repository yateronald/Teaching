// 10. The weather of M. Vasseur: from the storm to fair.
import { typo } from '../../inside/typo';
import type { Given } from '../../inside/types';
import type { Said } from '../types';
import { HOUR } from '../art/hours';
import { C, mix, n1 } from '../art/ink';
import { L, P, Rain, T } from '../art/kit';
import { Outside } from '../art/outside';
import { Bust, type Mood } from '../art/people';
import { Fr, Game } from '../ui';
import { Answers, Note, useTurns, type Round } from './shared';

interface Data { rounds: (Round & { ask: Said; options: string[] })[] }
const H = HOUR.tempete, MOODS: Mood[] = ['stern', 'stern', 'stern', 'worry', 'calm', 'calm', 'smile'];
/** `n`: from 0, the storm, to 6, fair weather. 300 × 132. */
function Weather({ n, bad }: { n: number; bad: boolean }) {
  const t = n / 6, sky = t < 0.99 ? { ...H, storm: undefined, night: t < 0.6 ? H.night : undefined, lit: t < 0.8 ? H.lit : undefined, sky: H.sky.map((c, i) => mix(c, ['#f7b27a', '#fbd3a0', '#fdeccb'][i], t)), far: mix(H.far, '#7f8fb8', t), roof: mix(H.roof, '#c97f63', t), town: mix(H.town, '#f3d9b8', t) } : HOUR.courriels;
  const turn = -112 + t * 224 - (bad ? 16 : 0), at = (deg: number, r: number) => { const a = (deg - 90) * Math.PI / 180; return `${n1(70 + Math.cos(a) * r)} ${n1(66 + Math.sin(a) * r)}`; };
  return (
    <svg viewBox="0 0 300 132" aria-hidden="true">
      <P d="M0 0H300V132H0Z" f={mix('#a9acd0', '#f6e6cf', t)} /><P d="M134 8H292V116H134Z" f={C.ink2} /><svg x="139" y="13" width="148" height="98" viewBox="70 0 180 119" preserveAspectRatio="xMidYMid slice"><Outside h={sky} trees={false} />{n < 5 && <Rain x={60} y={-6} w={210} h={130} n={[150, 120, 80, 46, 20][n]} o={0.55} len={18} />}{(n < 2 || bad) && <P d="M184 0L166 34H177L160 72L194 28H181L200 0Z" f="#fff4c9" />}{n >= 5 && <circle cx="118" cy="24" r="12" fill="#fff4c9" />}</svg><P d="M211 13H215V111H211Z" f={C.ink2} /><P d="M128 114H298V121H128Z" f={C.dusk} />
      <circle cx="70" cy="66" r="58" fill={C.woodD} /><circle cx="70" cy="66" r="52" fill={C.lamp} /><circle cx="70" cy="66" r="48.500" fill="#fffdf6" /><L d={Array.from({ length: 29 }, (_, i) => { const d = -112 + i * 8; return `M${at(d, 47)}L${at(d, i % 7 ? 43 : 39)}`; }).join('')} s={C.ink} w={1.2} />
      {([['orage', -80, C.coralD, 23], ['pluie', -46, C.dusk, 27], ['variable', 0, C.dusk, 32], ['beau', 80, C.woodD, 26]] as [string, number, string, number][]).map(([w, d, f, r]) => { const [x, y] = at(d, r).split(' ').map(Number); return <T key={w} x={x} y={y + 3} size={10.5} f={f}>{w}</T>; })}
      <g className="bu-needle" style={{ transform: `rotate(${turn}deg)`, transformOrigin: '70px 66px' }}><P d="M68 74L70 22L72 74Z" f={C.coralD} /></g><circle cx="70" cy="66" r="5" fill={C.ink} /><T x={70} y={101} size={11}>Vasseur</T>
      <g transform="translate(250 98) scale(-.84 .84)"><Bust who="vasseur" mood={bad ? 'stern' : MOODS[n]} /></g><P d="M128 121H300V132H128Z" f={mix('#8f92c4', '#d9a877', t)} />
    </svg>
  );
}
export function Barometre({ data }: Given) {
  const { ex, g, r, take, mark, note } = useTurns<Data>(data, 'The needle drops, and somewhere a window bangs. Another sentence.');
  return (
    <Game g={g} title={ex.title} how={ex.how} className="bu-barometre" of="tempete" bravo="Grand beau temps" after={<div className="bu-scenery"><Weather n={6} bad={false} /></div>}>
      <div className="bu-scenery"><Weather n={g.at + (g.won ? 1 : 0)} bad={!g.won && g.bad.length > 0} /></div>
      <p className="bu-ask"><Fr s={r.ask} /></p>
      <Answers list={r.options.map(typo)} mark={mark} take={take} off={g.won} bad={g.bad} />
      <Note note={note} idle="What do you answer? Watch the needle." />
    </Game>
  );
}
