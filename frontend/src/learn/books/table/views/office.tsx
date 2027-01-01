// The pages of the pantry: the button of the oven, the recipes on cards, the menu of the restaurant, and the recipe of the reader.
import { useRef } from 'react';
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft, useKept, useNote } from '../../store';
import { CLOTHS } from '../art/cloth';
import { DISHES } from '../art/dishes';
import { NIGHT } from '../art/kit';
import { Pic } from '../art/pics';
import { placeOf, RECIPES } from '../chapters';
import type { CardsData, MenuData, MineData, OvenData } from '../types';
import { cx, Head, Page, Say, Spoken } from '../ui';

const HERE = placeOf('office');
const turnOf = (c: number) => (c > 250 ? 135 : -135 + (c - 50) * 1.2), at = (r: number, deg: number) => { const a = ((deg - 90) * Math.PI) / 180; return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; };
/** The button of the oven. The pointer turns to what is cooked. */
const Knob = ({ c }: { c: number }) => (
  <svg viewBox="-108 -106 224 200" className="rc-knob" aria-hidden="true">
    <path d={`M${at(76, -135)}A76 76 0 1 1 ${at(76, 105)}`} fill="none" stroke="#d9d4c4" strokeWidth="7" strokeLinecap="round" /><path d={`M${at(76, 45)}A76 76 0 0 1 ${at(76, 105)}`} fill="none" stroke="#e2562f" strokeWidth="7" strokeLinecap="round" /><path d={`M${at(76, -15)}A76 76 0 0 1 ${at(76, 45)}`} fill="none" stroke="#f0a21c" strokeWidth="7" />
    {[50, 100, 150, 200, 250].map(t => { const [x, y] = at(t === 250 ? 98 : 93, turnOf(t)).split(' '); return <g key={t}><path d={`M${at(70, turnOf(t))}L${at(82, turnOf(t))}`} stroke={NIGHT} strokeWidth="2.4" strokeLinecap="round" /><text x={x} y={+y + 4.5} fontSize="14" textAnchor="middle" fill={NIGHT} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>{t}</text></g>; })}
    <g transform="translate(62 66)"><path d="M-14 -9H14M-14 -3H14" stroke={NIGHT} strokeWidth="2.4" strokeLinecap="round" /><path d="M-10 2l0 7M-3.5 2l0 7M3.5 2l0 7M10 2l0 7" stroke="#e2562f" strokeWidth="3" strokeLinecap="round" /></g>
    <circle cx="9" cy="11" r="56" fill={NIGHT} opacity=".27" /><circle r="56" fill="#1a3f94" /><circle cx="-1" cy="-1" r="54" fill="#1f4fb0" /><circle r="42" fill="#173a86" /><circle cx="1" cy="1.4" r="41" fill="#2a5cc0" />
    <g className="rc-knob-turn" style={{ transform: `rotate(${turnOf(c)}deg)` }}><path d="M-11 -46Q0 -56 11 -46L9 42Q0 50 -9 42Z" fill={NIGHT} opacity=".26" transform="translate(3 3)" /><path d="M-11 -46Q0 -56 11 -46L9 42Q0 50 -9 42Z" fill="#fdfcf7" /><path d="M3 -51Q9 -49 11 -46L9 42Q6 46 2 47Z" fill="#d5d6e2" /><path d="M0 -42V-24" stroke="#d9391f" strokeWidth="5" strokeLinecap="round" /></g>
    <path d="M-44 -30A54 54 0 0 1 -16 -51" stroke="#9db8ea" strokeWidth="4" strokeLinecap="round" fill="none" />
  </svg>
);
export function Oven({ data, arg }: Given) {
  const { fr, en, stops, rules } = data as OvenData, [now, set] = useDraft(`${arg}/oven`, '0'), n = Math.min(stops.length - 1, +now || 0), one = stops[n];
  return (
    <Page cloth={HERE} className="rc-oven">
      <Head fr={fr} en={en} />
      <div className="rc-oven-top"><Knob c={one.c} />
        <div className="rc-oven-read" aria-live="polite"><b>{one.c > 250 ? 'le gril' : `${one.c} °C`}</b><span>{one.c > 250 ? 'the grill' : `${one.f} °F`}</span><span>{one.c > 250 ? 'from above, very hot' : `thermostat ${one.th}`}</span><i lang="fr">{typo(one.dish)}</i></div></div>
      <p className="rc-oven-say"><b lang="fr">{one.who}</b><span lang="fr"><Spoken s={one.say} /></span><small>{typo(one.say.en)}</small></p>
      <div className="rc-oven-stops" role="group" aria-label="Turn the button">{stops.map((s, i) => <button key={s.dish} type="button" aria-pressed={i === n} className={cx(i === n && 'is-on')} onClick={() => set(String(i))}><Pic name={s.pic} cloth={HERE} /><span>{s.c > 250 ? 'gril' : `${s.c} °C`}</span></button>)}</div>
      <ul className="rc-oven-rules">{rules.map(t => <li key={t}><Rich text={t} /></li>)}</ul>
    </Page>
  );
}

/** A figure and its unit stay on the same line. */
const tight = (t: string) => typo(t).replace(/(\d|½) (?=(?:g|kg|cl|dl|l|min|h|°C|c\.|œufs|tomates|oignons?|piment|gousses?|cives|personnes)(?![a-zà-ÿ]))/g, '$1\u00a0');
export function Cards({ data }: Given) {
  const { cards } = data as CardsData, { go } = useNav();
  return (
    <Page bare cloth={HERE} className="rc-cards">
      <ul>{cards.map(c => { const i = placeOf(c.id), K = CLOTHS[i], r = RECIPES[i]; return (
        <li key={c.id}>
          <svg viewBox="0 0 74 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><K w={74} h={130} s={0.62} /><g transform="translate(37 50) scale(1.16)">{DISHES[i]}</g></svg>
          <div><h4 lang="fr"><button type="button" onClick={() => go(`${c.id}-recette`)} aria-label={`${r.name}: open the recipe`}><b aria-hidden="true">{i + 1}</b>{typo(r.name)}</button></h4><p className="rc-cards-time" lang="fr">{tight(c.time)}</p><p lang="fr">{tight(c.needs)}</p><ol lang="fr">{c.steps.map(t => <li key={t}>{tight(t)}</li>)}</ol></div>
        </li>
      ); })}</ul>
    </Page>
  );
}

export function MenuPage({ data }: Given) {
  const { fr, en, deals, parts, foot } = data as MenuData;
  return (
    <Page bare cloth={HERE} className="rc-menu">
      <div className="rc-menu-card">
        <h3 lang="fr">{typo(fr)}</h3><p className="rc-menu-sub">{typo(en)}</p>
        <div className="rc-menu-deals"><b lang="fr">Les formules</b>{deals.map(([a, b]) => <p key={a}><span lang="fr">{typo(a)}</span><i aria-hidden="true" /><b>{typo(b)}</b></p>)}</div>
        {parts.map(([name, gloss, ...rows]) => <section key={name as string}><h4><span lang="fr">{name as string}</span><small>{gloss as string}</small></h4>{(rows as [string, string][]).map(([a, b]) => <p key={a}><span lang="fr">{typo(a)}</span><i aria-hidden="true" /><b>{typo(b)}</b></p>)}</section>)}
        <p className="rc-menu-foot"><span lang="fr">{typo(foot.fr)}</span><small><Rich text={foot.en} /></small></p>
      </div>
    </Page>
  );
}

/** Recipe number thirteen: the reader writes it. */
export function Mine({ data }: Given) {
  const { fr, en, title, needs, steps, tip } = data as MineData, name = useKept(k => k.name), box = useRef<HTMLDivElement>(null);
  const [a, setA] = useNote('rec:title'), [b, setB] = useNote('rec:needs'), [c, setC] = useNote('rec:steps');
  return (
    <Page at={box} cloth={HERE} className="rc-mine">
      <Head fr={fr} en={en}><b className="rc-mine-n" aria-hidden="true">13</b></Head>
      <div className="rc-mine-leaf">
        <label><span lang="fr">{title.fr}</span><small>{title.en}</small><input value={a} onChange={e => setA(e.target.value)} maxLength={48} autoComplete="off" lang="fr" /></label>
        {name && <p className="rc-mine-by">{name}</p>}
        <label><span lang="fr">{needs.fr}</span><small>{needs.en}</small><textarea value={b} onChange={e => setB(e.target.value)} maxLength={400} rows={4} lang="fr" spellCheck={false} /></label>
        <label className="is-tall"><span lang="fr">{steps.fr}</span><small>{steps.en}</small><textarea value={c} onChange={e => setC(e.target.value)} maxLength={900} rows={7} lang="fr" spellCheck={false} /></label>
      </div>
      <p className="rc-hand"><span lang="fr">{typo(tip.fr)}<Say s={tip} /></span><small>{typo(tip.en)}</small></p>
    </Page>
  );
}
