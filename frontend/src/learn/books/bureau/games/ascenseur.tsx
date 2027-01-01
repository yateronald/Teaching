// 1. The lift: a sentence that is finished sends it one floor up.
import { typo } from '../../inside/typo';
import type { Given } from '../../inside/types';
import { C } from '../art/ink';
import { At, Balloon, L, P, Plant, T } from '../art/kit';
import { Mini } from '../art/mini';
import { Portrait, type Mood, type Who } from '../art/people';
import { RoofArt } from '../art/rooms';
import { cx, Game } from '../ui';
import { Gap, Note, useTurns, type Round } from './shared';

interface Data { rounds: (Round & { who: Who; mood?: Mood; options: string[] })[] }
const NAMES: Partial<Record<Who, string>> = { priya: 'Priya', odette: 'Odette', karim: 'Karim', solene: 'Solène', theo: 'Théo', helene: 'Hélène Verrier' };
const H = 50, Y = (level: number) => 398 - level * H;
/** The building seen from the shaft: level 0 is the basement, level 7 the roof. 130 × 420. */
function Shaft({ level, ok, who }: { level: number; ok: boolean; who: Who }) {
  return (
    <svg viewBox="0 0 130 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <P d="M0 0H130V420H0Z" f={C.cel} /><P d="M0 348H130V420H0Z" f={C.ink} />{level > 6 && <><P d="M-4 45H134V53H-4Z" f={C.ink} /><L d="M-4 34H32M98 34H134M4 34V46M14 34V46M24 34V46M106 34V46M116 34V46M126 34V46" w={1.4} /><Balloon x={113} y={17} s={0.36} r={6} tail={26} /></>}<P d={level > 6 ? 'M34 50H96V404H34Z' : 'M34 34H96V404H34Z'} f={C.ink} /><P d={`M38 ${level > 6 ? 50 : 40}H92V398H38Z`} f={C.dusk} /><L d={Array.from({ length: 43 }, (_, i) => `M38 ${54 + i * 8}H92`).join('')} s={C.ink2} w={0.5} />
      {Array.from({ length: 7 }, (_, i) => { const y = Y(i), lit = i <= level; return <g key={i}><P d={`M-4 ${y - H + 5}H34V${y}H-4ZM96 ${y - H + 5}H134V${y}H96Z`} f={lit ? C.lampL : C.night} /><P d={`M-4 ${y - 11}H34V${y}H-4ZM96 ${y - 11}H134V${y}H96Z`} f={lit ? C.woodL : C.dusk} /><P d={`M-4 ${y}H38V${y + 5}H-4ZM92 ${y}H134V${y + 5}H92Z`} f={C.ink} /><P d={`M12 ${y - H + 5}H13V${y - 38}H12ZM6 ${y - 34}Q6 ${y - 40} 12.500 ${y - 40}T19 ${y - 34}ZM116 ${y - H + 5}H117V${y - 38}H116ZM110 ${y - 34}Q110 ${y - 40} 116.500 ${y - 40}T123 ${y - 34}Z`} f={C.ink} /><T x={117} y={y - 13} size={19} f={lit ? C.lamp : C.dusk}>{i ? i - 1 : '−1'}</T></g>; })}
      <At x={16} y={Y(1)} s={0.55}><Plant age={1} /></At><P d={`M4 ${Y(3)}V${Y(3) - 20}H26V${Y(3)}Z`} f={C.deep} /><P d={`M6 ${Y(5)}V${Y(5) - 26}H22V${Y(5)}Z`} f={C.ink2} /><P d={`M8 ${Y(5) - 23}H20V${Y(5) - 15}H8Z`} f={C.lamp} /><P d={`M4 ${Y(4) - 14}H30V${Y(4) - 11.500}H4ZM7 ${Y(4) - 11}V${Y(4)}M27 ${Y(4) - 11}V${Y(4)}`} f={C.wood} /><P d={`M4 ${Y(0)}V${Y(0) - 26}H17V${Y(0)}ZM18 ${Y(0)}V${Y(0) - 26}H31V${Y(0)}Z`} f={C.deep} /><P d={`M6 ${Y(6)}V${Y(6) - 14}H22V${Y(6)}Z`} f={C.coral} /><P d={`M8 ${Y(2)}V${Y(2) - 15}H24V${Y(2)}Z`} f={C.wood} />
      {/* the counterweight goes the other way */}
      <g className="bu-lift-go" style={{ transform: `translateY(${level * H - 300}px)` }}>{level < 7 && <L d="M88 -300V348" s={C.cel} w={0.7} />}<P d="M85.500 348H90.500V378H85.500Z" f={C.night} /></g>
      <g className="bu-lift-go" style={{ transform: `translateY(${-level * H}px)` }}>
        {level < 7 && <L d="M63 352V-60" s={C.cel1} w={1} />}<Balloon x={75} y={318} s={0.5} r={5} tail={30} /><P d="M41 351H84V400H41Z" f={C.ink} /><P d="M43.500 354H81.500V397H43.500Z" f={C.lampL} /><P d="M43.500 354H81.500V356H43.500Z" f="#fff" /><P d="M43.500 384H81.500V385.500H43.500Z" f={C.wood} />
        <Mini who="priya" pose="stand" x={55} y={397} s={0.225} />{who !== 'priya' && <Mini who={who} pose="wait" x={71} y={397} s={0.225} flip />}
        <g className={cx('bu-lift-doors', ok && 'is-shut')}><path d="M43.500 354H62.500V397H43.500Z" fill={C.cel} className="is-l" /><path d="M62.500 354H81.500V397H62.500Z" fill={C.cel1} className="is-r" /></g>
      </g>
      {level < 7 && <><P d="M26 26H104V40H26Z" f={C.ink} /><circle cx="63" cy="33" r="5" fill={C.cel} /><circle cx="63" cy="33" r="1.600" fill={C.ink} /></>}
    </svg>
  );
}
export function Ascenseur({ data }: Given) {
  const { ex, g, r, take, mark, note } = useTurns<Data>(data, 'The lift sinks a little, thinks, and comes back. Try another word.');
  const level = Math.min(7, g.at + (g.won ? 1 : 0)), who = r.who;
  return (
    <Game g={g} title={ex.title} how={ex.how} className="bu-ascenseur" bravo="Le toit !" of="annonce" after={<><div className="bu-lift"><Shaft level={7} ok={false} who="priya" /></div><svg className="bu-roof" viewBox="84 0 132 76" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><RoofArt on /></svg></>}>
      <div className={cx('bu-lift', !g.won && g.bad.length > 0 && 'is-bad')} key={g.bad.length}><Shaft level={level} ok={g.won} who={who} /></div>
      <div className="bu-panel">
        <div className="bu-panel-who"><Portrait who={who} mood={g.won ? 'smile' : g.bad.length ? 'worry' : r.mood ?? 'talk'} flip bg="#c6e2d4" /><p><b>{NAMES[who]}</b>{who === 'priya' ? 'is alone, for once.' : 'gets in, and says:'}</p></div>
        <Gap q={r.q} word={r.options[Number(r.ok)]} won={g.won} />
        <p className="bu-panel-en">{typo(r.en)}</p>
        <div className="bu-buttons">{r.options.map((o, i) => <button key={o} type="button" lang="fr" data-c={i} className={mark(i)} disabled={g.won || g.bad.includes(String(i))} onClick={() => take(i)}><i aria-hidden="true" />{typo(o)}</button>)}</div>
        <Note note={note} idle="The doors are open. The lift is waiting." />
      </div>
    </Game>
  );
}
