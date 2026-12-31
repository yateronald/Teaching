// The games of « Poser un lapin ». Each is an exercise of the book: what has been found is kept.
import type { CSSProperties } from 'react';
import { mixed } from '../inside/results';
import { useRounds, type Rounds } from '../inside/rounds';
import { Rich } from '../inside/Text';
import type { Exercise, Given } from '../inside/types';
import { typo } from '../inside/typo';
import { useDraft } from '../store';
import { Print } from './art/ink';
import { PLATES, SPOTS } from './art/plates';
import { POTS, SCENES, THINGS } from './art/swaps';
import { placeOf } from './chapters';
import type { GameName, Games } from './types';
import { chapterOfN, classes, Draw, Game, Lapin, voiceFor } from './ui';

type Play = Extract<Exercise, { kind: 'play' }>;
const game = <K extends GameName>(given: Given) => { const ex = given.data as Play; return { ...ex, d: ex.data as Games[K] }; };
const shuffle = <T,>(list: T[], key: string): [T, number][] => mixed(list.length, key).map(i => [list[i], i]);
const found = (g: Rounds, i: number) => i < g.at || (g.won && i === g.at);
/** What is said when a round is won, by the voice that has it. */
const spoken = (r: { fr: string; say?: string }) => { const text = r.say ?? r.fr, v = voiceFor(text); return v ? { fr: text, v } : undefined; };

/** The answers of a round, one under the other. */
function Answers({ g, id, options, fr, ok }: { g: Rounds; id: string; options: string[]; fr?: boolean; ok: () => void }) {
  return (
    <div className="xp-answers">{shuffle(options, `${id}${g.at}`).map(([o, i]) => (
      <button key={o} type="button" lang={fr ? 'fr' : undefined} className={classes(g.won && i === 0 && 'is-good', g.bad.includes(String(i)) && 'is-bad')} disabled={g.won || g.bad.includes(String(i))} onClick={() => (i === 0 ? ok() : g.miss(i))}><Rich text={o} /></button>
    ))}</div>
  );
}
/** The drawings of a game, once it is over. */
const Gallery = ({ list }: { list: { n: number; fr: string }[] }) => <ul className="xp-gallery" style={{ '--cols': list.length > 4 ? 3 : 2 } as CSSProperties}>{list.map(r => <li key={r.n}><div><Draw n={r.n} /></div><span lang="fr">{typo(r.fr)}</span></li>)}</ul>;

/** Look at the drawing, and guess. */
export function Guess(given: Given) {
  const { id, title, how, total, d } = game<'guess'>(given);
  const g = useRounds(id, total), r = d.rounds[Math.min(g.at, total - 1)];
  return (
    <Game g={g} c={chapterOfN(r.n)} title={title} how={how} className="xp-guess" after={<Gallery list={d.rounds} />}>
      <div className="xp-frame"><Draw n={r.n} /></div>
      <p className="xp-ask" lang="fr">{typo(r.fr)}</p>
      <Answers g={g} id={id} options={r.options} ok={() => g.win(spoken(r))} />
    </Game>
  );
}

/** The other way round: the drawing and the meaning are there, the words are not. */
export function Name(given: Given) {
  const { id, title, how, total, d } = game<'name'>(given);
  const g = useRounds(id, total), r = d.rounds[Math.min(g.at, total - 1)];
  return (
    <Game g={g} c={11} title={title} how={how} className="xp-guess" after={<ul className="xp-solved">{d.rounds.map(q => <li key={q.n}><b lang="fr">{typo(q.options[0])}</b><small>{typo(q.en)}</small></li>)}</ul>}>
      <div className="xp-frame"><Draw n={r.n} line={!g.won} /></div>
      <p className="xp-ask">{typo(r.en)}</p>
      <Answers g={g} id={id} options={r.options} fr ok={() => g.win(spoken({ fr: r.options[0] }))} />
    </Game>
  );
}

/** Something to find in the opening picture. */
export function Find(given: Given) {
  const { id, title, how, total, d } = game<'find'>(given);
  const g = useRounds(id, total), r = d.rounds[Math.min(g.at, total - 1)], Art = PLATES[d.plate];
  const picture = (
    <div className="xp-scene"><div className="xp-scene-in">
      <Print view="0 0 300 300"><Art /></Print>
      {Object.entries(SPOTS[d.plate]).map(([key, [x, y, w, h]]) => {
        const got = d.rounds.findIndex(q => q.spot === key), mine = got >= 0 && found(g, got);
        const style = { left: `${x / 3}%`, top: `${y / 3}%`, width: `${w / 3}%`, height: `${h / 3}%` };
        return mine || g.over ? (mine && <span key={key} className="xp-spot is-found" style={style} />) : <button key={key} type="button" className={classes('xp-spot', g.bad.includes(key) && 'is-bad')} style={style} aria-label={d.names[key]} disabled={g.won || g.bad.includes(key)} onClick={() => (key === r.spot ? g.win(spoken(r)) : g.miss(key))} />;
      })}
    </div></div>
  );
  return (
    <Game g={g} c={placeOf(d.plate)} title={title} how={how} className="xp-find" after={picture}>
      {picture}
      <p className="xp-ask">{g.won ? <span lang="fr">{typo(r.fr)}</span> : <Rich text={r.ask} />}</p>
    </Game>
  );
}

/** Nine drawings to look at; then they are turned over. */
export function Memory(given: Given) {
  const { id, title, how, total, d } = game<'memory'>(given);
  const g = useRounds(id, total), r = d.rounds[Math.min(g.at, total - 1)];
  const [hidden, hide] = useDraft(`${id}/hidden`, '');
  const shut = !!hidden || g.at > 0;
  return (
    <Game g={g} c={chapterOfN(d.cards[0])} title={title} how={how} className="xp-memory" after={<Gallery list={d.rounds.slice(0, 6)} />}>
      <ul className="xp-cards">{shuffle(d.cards, id).map(([n], place) => {
        const got = d.rounds.findIndex(q => q.n === n), seen = !shut || (got >= 0 && found(g, got)) || g.bad.includes(String(n));
        return (
          <li key={n}>{seen ? <div className={g.bad.includes(String(n)) ? 'is-bad' : g.won && n === r.n ? 'is-good' : ''}><Draw n={n} /></div>
            : <button type="button" aria-label={`Card ${place + 1}`} disabled={g.won} onClick={() => (n === r.n ? g.win(spoken(r)) : g.miss(n))}><Lapin /></button>}</li>
        );
      })}</ul>
      {shut ? <p className="xp-ask" lang="fr">{typo(r.fr)}<small lang="en">{g.won ? typo(r.en) : 'Which card was it on?'}</small></p>
        : <button type="button" className="xp-btn" onClick={() => hide('1')}>I have looked: turn them over</button>}
    </Game>
  );
}

/** A story in pictures. Its captions have fallen off. */
export function Strip(given: Given) {
  const { id, title, how, total, d } = game<'strip'>(given);
  const g = useRounds(id, total), r = d.rounds[Math.min(g.at, total - 1)];
  const left = [...d.rounds.map((q, i) => ({ text: q.fr, i })).filter(q => !found(g, q.i) || q.i === g.at), ...d.extra.map((text, i) => ({ text, i: total + i }))];
  // Four captions at a time: the right one, and three others.
  const offer = [...left.filter(q => q.i === g.at), ...mixed(left.length, `${id}${g.at}+`).map(k => left[k]).filter(q => q.i !== g.at).slice(0, 3)];
  const strip = <ol className={`xp-strip${total > 4 ? ' is-six' : ''}`}>{d.rounds.map((q, i) => <li key={i}><div><Draw n={q.n} /></div><p><span lang="fr">{typo(q.fr)}</span><small>{typo(q.en)}</small></p></li>)}</ol>;
  return (
    <Game g={g} c={chapterOfN(r.n)} title={title} how={how} className="xp-story" after={strip}>
      <ol className="xp-film">{d.rounds.map((q, i) => <li key={i} className={classes(i === g.at && 'is-now')}><Draw n={q.n} line={i > g.at} at="xMidYMid slice" /></li>)}</ol>
      <div className="xp-frame"><Draw n={r.n} /></div>
      <p className="xp-before" lang="fr">{g.at > 0 && `${typo(d.rounds[g.at - 1].fr)} →`}</p>
      <div className="xp-answers is-close">{shuffle(offer, `${id}${g.at}`).map(([{ text, i }]) => (
        <button key={text} type="button" lang="fr" className={classes(g.won && i === g.at && 'is-good', g.bad.includes(String(i)) && 'is-bad')} disabled={g.won || g.bad.includes(String(i))} onClick={() => (i === g.at ? g.win(spoken(r)) : g.miss(i))}>{typo(text)}</button>
      ))}</div>
    </Game>
  );
}

/** Put the right thing in the drawing. A wrong one is drawn too. */
export function Swap(given: Given) {
  const { id, title, how, total, d } = game<'swap'>(given);
  const g = useRounds(id, total), r = d.rounds[Math.min(g.at, total - 1)], Scene = SCENES[r.scene];
  const last = g.won ? 0 : g.bad.length ? Number(g.bad[g.bad.length - 1]) : -1;
  const [before, after] = r.fr.split('___');
  return (
    <Game g={g} c={placeOf(d.rounds[0].scene.split('-')[0])} title={title} how={how} className="xp-swap" after={<ul className="xp-solved">{d.rounds.map(q => <li key={q.fr}><b lang="fr">{typo(q.fr.replace('___', q.options[0].fr))}</b><small>{typo(q.en)}</small></li>)}</ul>}>
      <div className="xp-frame"><Print><Scene pic={last < 0 ? undefined : r.options[last].pic} /></Print></div>
      <p className="xp-ask" lang="fr">{typo(before)}<u className={last === 0 ? 'is-set' : ''}>{last === 0 ? typo(r.options[0].fr) : '\u2003\u2003\u2003'}</u>{typo(after ?? '')}</p>
      <p className="xp-why">{last === 0 ? <Rich text={r.why} /> : last > 0 ? 'Funny, but nobody says that.' : typo(r.en)}</p>
      <div className="xp-things">{shuffle(r.options, `${id}${g.at}`).map(([o, i]) => {
        const Thing = THINGS[o.pic];
        return <button key={o.pic} type="button" className={classes(g.won && i === 0 && 'is-good', g.bad.includes(String(i)) && 'is-bad')} disabled={g.won || g.bad.includes(String(i))} onClick={() => (i === 0 ? g.win(spoken({ fr: r.say ?? r.fr.replace('___', o.fr) })) : g.miss(i))}><Print view="-40 -76 80 80"><Thing /></Print><span lang="fr">{typo(o.fr)}</span></button>;
      })}</div>
    </Game>
  );
}

/** The drawing has lost its colour. */
export function Paint(given: Given) {
  const { id, title, how, total, d } = game<'paint'>(given);
  const g = useRounds(id, total), r = d.rounds[Math.min(g.at, total - 1)];
  const last = g.won ? 0 : g.bad.length ? Number(g.bad[g.bad.length - 1]) : -1;
  const [before, after] = r.fr.split('___');
  return (
    <Game g={g} c={6} title={title} how={how} className="xp-paint" after={<Gallery list={d.rounds.map(q => ({ n: q.n, fr: q.fr.replace('___', q.options[0]) }))} />}>
      <div className={classes('xp-frame', last > 0 && 'is-poured')} style={last > 0 ? { '--p1': POTS[r.options[last]][0], '--p2': POTS[r.options[last]][1] } as CSSProperties : undefined}><Draw n={r.n} line={last < 0} /></div>
      <p className="xp-ask" lang="fr">{typo(before)}<u className={last === 0 ? 'is-set' : ''}>{last === 0 ? typo(r.options[0]) : '\u2003\u2003\u2003'}</u>{typo(after ?? '')}<small lang="en">{typo(r.en)}</small></p>
      <div className="xp-pots">{shuffle(r.options, `${id}${g.at}`).map(([o, i]) => (
        <button key={o} type="button" lang="fr" className={classes(g.won && i === 0 && 'is-good', g.bad.includes(String(i)) && 'is-bad')} disabled={g.won || g.bad.includes(String(i))} onClick={() => (i === 0 ? g.win(spoken({ fr: r.say ?? r.fr.replace('___', o) })) : g.miss(i))}>
          <svg viewBox="0 0 48 44" aria-hidden="true"><path d="M5 12V36Q5 42 24 42Q43 42 43 36V12" fill="#fff" stroke="var(--xk)" strokeWidth="2.6" /><ellipse cx="24" cy="12" rx="19" ry="6" fill={POTS[o][0]} stroke="var(--xk)" strokeWidth="2.6" /><path d="M30 17V28Q30 32 33 32Q36 32 36 28V15" fill={POTS[o][0]} stroke="var(--xk)" strokeWidth="2.6" /></svg><span>{o}</span>
        </button>
      ))}</div>
    </Game>
  );
}

/** Three reels: the verb, the little word, the noun. */
export function Machine(given: Given) {
  const { id, title, how, total, d } = game<'machine'>(given);
  const g = useRounds(id, total), r = d.rounds[Math.min(g.at, total - 1)];
  const [set, setReels] = useDraft(`${id}/reels`, '0,0,0');
  const reels = r.reels.map((words, k) => shuffle(words, `${id}${g.at}${k}`)), now = set.split(',').map(Number);
  const turn = (k: number) => setReels(now.map((v, i) => (i === k ? (v + 1) % reels[k].length : v)).join());
  const chosen = reels.map((words, k) => words[now[k] % words.length]);
  const pull = () => { if (chosen.every(([, i]) => i === 0)) void g.win(spoken({ fr: r.say ?? chosen.map(([w]) => w).join(' ').replace(/’ /g, '’') }), () => setReels('0,0,0')); else g.miss(chosen.map(([w]) => w).join(' ')); };
  return (
    <Game g={g} c={chapterOfN(r.n)} title={title} how={how} className="xp-machine" after={<Gallery list={d.rounds.map(q => ({ n: q.n, fr: q.reels.map(x => x[0]).join(' ').replace(/’ /g, '’') }))} />}>
      <div className={classes('xp-frame', !g.won && 'is-line')}><Draw n={r.n} line={!g.won} /></div>
      <p className="xp-ask">{typo(r.en)}</p>
      <div className="xp-reels" lang="fr">{chosen.map(([w], k) => (
        <button key={k} type="button" disabled={g.won} onClick={() => turn(k)} aria-label={`${w}. Touch for the next word`}><i aria-hidden="true">{typo(reels[k][(now[k] + reels[k].length - 1) % reels[k].length][0])}</i><b>{typo(w)}</b><i aria-hidden="true">{typo(reels[k][(now[k] + 1) % reels[k].length][0])}</i></button>
      ))}</div>
      <button type="button" className="xp-btn" disabled={g.won} onClick={pull}>Pull</button>
      <p className="xp-why" role="status">{g.won ? 'That is it!' : g.bad.length ? 'Not yet: look at the drawing again.' : 'Touch a word to turn its reel.'}</p>
    </Game>
  );
}
