// The games of « Où est le chat ? ». Each is an exercise of the book: what has been found is kept.
import type { CSSProperties, MouseEvent } from 'react';
import { chime } from '../../audio';
import { seeded } from '../art/geometry';
import { mixed } from '../inside/results';
import type { Exercise, Given } from '../inside/types';
import { typo } from '../inside/typo';
import { answer, useAnswers, useDraft } from '../store';
import { C } from './art/kit';
import { Face } from './art/people';
import { INKS } from './art/inks';
import { Pic } from './art/pics';
import { SCENES } from './art/places';
import { Montgolfiere, Onto } from './art/stages';
import { isHere, useRounds, voiceOf } from '../inside/rounds';
import { say, wait } from '../inside/voice';
import type { GameName, Games, Word } from './types';
import { Asked, Filou, French, Game, Say } from './ui';

type Play = Extract<Exercise, { kind: 'play' }>;
const game = <K extends GameName>(given: Given) => { const ex = given.data as Play; return { ...ex, d: ex.data as Games[K] }; };
const listOf = (s: string) => (s ? s.split(',').map(Number) : []);

/** Some pictures, and the one that is asked among them: never at the same place twice in a row. */
function among<T>(all: T[], right: T, n: number, key: string): T[] {
  const others = mixed(all.length, key).map(i => all[i]).filter(x => x !== right).slice(0, n - 1);
  const list = [right, ...others];
  return mixed(list.length, `${key}!`).map(i => list[i]);
}

/** Listen, and touch the picture. */
export function Hear(given: Given) {
  const { id, title, how, total, d } = game<'hear'>(given);
  const g = useRounds(id, total, i => { void say(voiceOf(d.rounds[i])); });
  const word = d.rounds[Math.min(g.at, total - 1)];
  return (
    <Game g={g} title={title} how={how}>
      <Asked word={word} />
      <div className={`kd-cards is-${d.show}`}>{among([...d.rounds, ...(d.more ?? [])], word, d.show, `${id}${g.at}`).map(w => {
        const good = g.won && w === word, bad = g.bad.includes(w.pic);
        return <button key={w.pic} type="button" className={`kd-card${good ? ' is-good' : ''}${bad ? ' is-bad' : ''}`} disabled={g.won || bad} aria-label={w.en} onClick={() => (w === word ? g.win(word) : g.miss(w.pic))}><Pic id={w.pic} /></button>;
      })}</div>
    </Game>
  );
}

/** The word and its picture, face down. */
export function Pairs(given: Given) {
  const { id, title, how, total, d } = game<'pairs'>(given);
  const answers = useAnswers(id);
  const [again, setAgain] = useDraft(`${id}/again`, '');
  const [seen, setSeen] = useDraft(`${id}/found`, '');
  const [upNow, setUp] = useDraft(`${id}/up`, '');
  const [last, setLast] = useDraft(`${id}/last`, '');
  const g = useRounds(`${id}/x`, 1);
  const found = again ? listOf(seen) : d.words.flatMap((_, i) => (answers[i] ? [i] : []));
  const up = listOf(upNow);
  const over = found.length === total && !upNow;
  const turn = async (card: number) => {
    if (up.length === 2 || up.includes(card)) return;
    const i = card % total, w = d.words[i], now = [...up, card];
    setUp(now.join());
    setLast('');
    if (now.length === 1) { void say(voiceOf(w)); return; }
    const same = now[0] % total === i;
    if (same) { if (again) setSeen([...found, i].join()); else answer(id, { [i]: 'right' }); }
    await wait(same ? 260 : 160);
    chime(same ? (found.length + 1 === total ? 'done' : 'right') : 'wrong');
    setLast(same ? 'happy' : 'oops');
    await wait(same ? 260 : 340);
    if (isHere(g.page)) await Promise.race([Promise.all([say(voiceOf(w)), wait(800)]), wait(3000)]);
    setUp('');
  };
  return (
    <Game g={{ ...g, over, won: last === 'happy', bad: last === 'oops' ? ['x'] : [], total, right: total, playAgain: () => { setAgain('1'); setSeen(''); setLast(''); } }} count={found.length} title={title} how={how}>
      <div className={`kd-memory is-${total * 2}`}>{mixed(total * 2, id).map(card => {
        const i = card % total, w = d.words[i], open = up.includes(card), mine = found.includes(i) && !open;
        return (
          <button key={card} type="button" className={`kd-flip${open || mine ? ' is-up' : ''}${mine ? ' is-mine' : ''}`} disabled={mine} onClick={() => { void turn(card); }} aria-label={open || mine ? (card < total ? w.en : w.fr) : 'A card, face down'}>
            <span className="kd-flip-in"><span className="kd-flip-back"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="M4 4H56V56H4Z" fill="none" stroke="#fff" strokeWidth="2" opacity=".55" /><path d="M30 28Q42 28 46 40Q48 50 38 49Q30 46 22 49Q12 50 14 40Q18 28 30 28ZM13 21a5 7 -20 1 0 .1 0ZM24 12a5 7 0 1 0 .1 0ZM36 12a5 7 0 1 0 .1 0ZM47 21a5 7 20 1 0 .1 0Z" fill="#fff" /></svg></span>
              <span className="kd-flip-front">{card < total ? <Pic id={w.pic} /> : <b><French text={w.fr} /></b>}</span></span>
          </button>
        );
      })}</div>
    </Game>
  );
}

/** The letters of a word, one after the other. */
export function Spell(given: Given) {
  const { id, title, how, total, d } = game<'spell'>(given);
  const [put, setPut] = useDraft(`${id}/put`, '');
  const [shake, setShake] = useDraft(`${id}/shake`, '');
  const g = useRounds(id, total, i => { void say(voiceOf({ fr: d.words[i].pre + d.words[i].word, say: d.words[i].say })); });
  const { pre, word, pic, say: heard } = d.words[Math.min(g.at, total - 1)];
  const all = { fr: pre + word, say: heard }, letters = [...word], used = listOf(put);
  const touch = (k: number) => {
    if (letters[k] !== letters[used.length]) { setShake(''); window.setTimeout(() => setShake(String(k)), 20); g.miss(`${used.length}.${k}`); return; }
    const now = [...used, k];
    setPut(now.join());
    setShake('');
    if (now.length === letters.length) g.win(all, () => setPut(''));
    else chime('right');
  };
  return (
    <Game g={g} title={title} how={how}>
      <div className="kd-spell"><Pic id={pic} /><Say text={voiceOf(all)} label="Listen to the word" /></div>
      <p className="kd-slots" lang="fr" aria-label={pre + used.map(k => letters[k]).join('')}>{pre && <i>{pre}</i>}{letters.map((_, i) => <b key={i} className={i < used.length ? 'is-on' : i === used.length ? 'is-due' : ''}>{i < used.length ? letters[used[i]] : ''}</b>)}</p>
      <div className="kd-tiles">{mixed(letters.length, `${id}${word}`).map((k, i) => <button key={k} type="button" style={{ '--i': i } as CSSProperties} className={shake === String(k) ? 'is-shaking' : ''} disabled={used.includes(k) || g.won} onClick={() => touch(k)}>{letters[k]}</button>)}</div>
    </Game>
  );
}

/** How many are there? Each thing that is touched is counted aloud. */
export function Count(given: Given) {
  const { id, title, how, total, d } = game<'count'>(given);
  const [touched, setTouched] = useDraft(`${id}/touched`, '');
  const g = useRounds(id, total);
  const round = d.rounds[Math.min(g.at, total - 1)], done = listOf(touched);
  const rnd = seeded(round.n * 7 + g.at);
  const wide = round.n > 6 ? 4 : round.n > 4 ? 3 : 2;
  return (
    <Game g={g} title={title} how={how}>
      <p className="kd-question">{typo(round.en)}</p>
      <div className="kd-field" style={{ '--wide': wide } as CSSProperties}>{Array.from({ length: round.n }, (_, i) => {
        const n = done.indexOf(i), style = { '--dx': `${((rnd() - 0.5) * 14).toFixed(0)}%`, '--dy': `${((rnd() - 0.5) * 16).toFixed(0)}%`, '--turn': `${((rnd() - 0.5) * 22).toFixed(0)}deg` } as CSSProperties;
        return <button key={`${g.at}.${i}`} type="button" style={style} className={n >= 0 ? 'is-counted' : ''} aria-label={n >= 0 ? d.names[n] : 'Count it'} disabled={g.won} onClick={() => { if (n < 0) { setTouched([...done, i].join()); void say(d.names[done.length]); } }}><Pic id={round.pic} />{n >= 0 && <b>{n + 1}</b>}</button>;
      })}</div>
      <div className="kd-numbers">{round.among.map(n => {
        const name = d.names[n - 1], bad = g.bad.includes(String(n));
        return <button key={n} type="button" className={`${bad ? 'is-bad' : ''}${g.won && n === round.n ? ' is-good' : ''}`} disabled={bad || g.won} onClick={() => (n === round.n ? g.win({ fr: name }, () => setTouched('')) : g.miss(n))}><b>{n}</b><span lang="fr">{name}</span></button>;
      })}</div>
    </Game>
  );
}

const WAGONS = [C.red, C.blue, C.green, C.orange, C.violet, C.teal, C.rose];
/** Everyone in the train, in the right order. */
export function Train(given: Given) {
  const { id, title, how, total, d } = game<'train'>(given);
  const answers = useAnswers(id);
  const [again, setAgain] = useDraft(`${id}/again`, '');
  const [bad, setBad] = useDraft(`${id}/tried`, '');
  const g = useRounds(`${id}/x`, 1);
  const kept = d.items.findIndex((_, i) => answers[i] === undefined);
  const at = again ? Number(again) : kept < 0 ? total : kept;
  const [gone, setGone] = useDraft(`${id}/gone`, '');
  const over = at >= total && !gone;
  const touch = (i: number) => {
    if (i !== at) { chime('wrong'); setBad(''); window.setTimeout(() => setBad(String(i)), 20); if (!again && answers[at] === undefined) setWrong('1'); return; }
    setBad('');
    if (again) setAgain(String(at + 1)); else answer(id, { [at]: wrong ? 'help' : 'right' });
    setWrong('');
    void say(voiceOf(d.items[i]));
    if (at + 1 === total) { setGone('1'); window.setTimeout(() => chime('done'), 700); window.setTimeout(() => setGone(''), 2600); }
  };
  const [wrong, setWrong] = useDraft(`${id}/wrong`, '');
  const short = total > 7;
  return (
    <Game g={{ ...g, over, won: !bad && at > 0, bad: bad ? [bad] : [], total, right: d.items.filter((_, i) => answers[i] === 'right').length, playAgain: () => { setAgain('0'); setBad(''); } }} count={at} title={title} how={how}>
      <ol className={`kd-train${gone ? ' is-gone' : ''}${short ? ' is-numbers' : ''}`}>
        <li className="kd-engine"><svg viewBox="0 0 96 66" aria-hidden="true"><g className="kd-puff" fill="#fff"><circle cx="76" cy="10" r="6" /><circle cx="86" cy="4" r="4" /></g><path d="M10 10H46V50H10Z" fill={C.red} /><path d="M6 6H50V13H6Z" fill="#b93520" /><path d="M16 17H40V34H16Z" fill={C.sky} /><path d="M46 26H84Q92 28 92 40V50H46Z" fill={C.blue} /><path d="M70 14H82V27H70Z" fill={C.ink} /><path d="M4 48H94V54H4Z" fill={C.ink} /><circle cx="24" cy="54" r="10" fill={C.yellow} stroke={C.ink} strokeWidth="4" /><circle cx="56" cy="56" r="8" fill={C.yellow} stroke={C.ink} strokeWidth="4" /><circle cx="78" cy="56" r="8" fill={C.yellow} stroke={C.ink} strokeWidth="4" /></svg></li>
        {d.items.map((w, i) => (
          <li key={w.fr} className={i < at ? 'is-on' : i === at ? 'is-due' : ''}><svg viewBox="0 0 70 60" preserveAspectRatio="none" aria-hidden="true"><path d="M3 6H67V46H3Z" fill={i < at ? WAGONS[i % WAGONS.length] : '#22304f1c'} /><path d="M0 44H70V49H0Z" fill={C.ink} /><circle cx="18" cy="51" r="7" fill={C.yellow} stroke={C.ink} strokeWidth="3" /><circle cx="52" cy="51" r="7" fill={C.yellow} stroke={C.ink} strokeWidth="3" /></svg><span lang="fr">{i < at ? (short ? <><b>{i + 1}</b>{w.fr}</> : w.fr) : ''}</span></li>
        ))}
      </ol>
      <div className={`kd-tiles is-words${short ? ' is-numbers' : ''}`}>{mixed(total, id).map((k, i) => <button key={k} type="button" lang="fr" style={{ '--i': i } as CSSProperties} className={bad === String(k) ? 'is-shaking' : ''} disabled={k < at} onClick={() => touch(k)}>{short && <b>{k + 1}</b>}{d.items[k].fr}</button>)}</div>
    </Game>
  );
}

/** Listen to the colour, take its pot: the part of the picture that is waiting is painted. */
export function Paint(given: Given) {
  const { id, title, how, total, d } = game<'paint'>(given);
  const g = useRounds(id, total, i => { void say(d.parts[i].fr); });
  const part = d.parts[Math.min(g.at, total - 1)];
  const inks = Object.fromEntries(d.parts.slice(0, g.at + (g.won ? 1 : 0)).map(p => [p.id, INKS[p.fr][0]]));
  return (
    <Game g={g} title={title} how={how}>
      <Montgolfiere inks={inks} at={g.won ? undefined : part.id} />
      <Asked word={part} />
      <div className="kd-pots">{mixed(Object.keys(INKS).length, id).map(i => Object.keys(INKS)[i]).map(name => {
        const bad = g.bad.includes(name);
        return <button key={name} type="button" className={bad ? 'is-bad' : g.won && name === part.fr ? 'is-good' : ''} disabled={bad || g.won} aria-label={name} onClick={() => (name === part.fr ? g.win() : g.miss(name))}><Pic id={`pot-${name}`} /></button>;
      })}</div>
    </Game>
  );
}

/** Find it in the picture: what counts is the thing that is nearest to the finger. */
export function Spot(given: Given) {
  const { id, title, how, total, d } = game<'spot'>(given);
  const g = useRounds(id, total, i => { void say(voiceOf(d.rounds[i])); });
  const word = d.rounds[Math.min(g.at, total - 1)], { art, spots, box: [w, h] = [300, 245] } = SCENES[d.scene];
  const small = d.scene === 'corps';
  const pick = (it: Word) => (it === word ? g.win(word) : g.miss(it.pic));
  const touch = (e: MouseEvent<SVGSVGElement>) => {
    // A screen reader touches the thing itself, not a point of the picture.
    const named = e.detail === 0 && d.rounds.find(r => r.fr === (e.target as Element).getAttribute('data-word'));
    if (named) { pick(named); return; }
    const at = e.currentTarget.getBoundingClientRect(), k = Math.min(at.width / w, at.height / h);
    const x = w / 2 + (e.clientX - at.left - at.width / 2) / k, y = h / 2 + (e.clientY - at.top - at.height / 2) / k;
    const far = d.rounds.map(r => { const s = spots[r.fr]; return { r, by: Math.min(...(s.hit ?? [[s.x, s.y, s.r]]).map(([a, b, c]) => Math.hypot(x - a, y - b) - c)) }; }).sort((a, b) => a.by - b.by)[0];
    if (far.by < 14) pick(far.r);
  };
  return (
    <Game g={g} title={title} how={how}>
      <Asked word={word} />
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid meet" className="kd-spot" role="group" aria-label="The picture" onClick={touch}>
        {art}
        {d.rounds.slice(0, g.at).map(r => { const s = spots[r.fr]; return <path key={r.fr} transform={`translate(${s.x + s.r * 0.8} ${s.y - s.r * 0.8}) scale(${small ? 0.6 : 0.9})`} d="M0 -10L2.8 -3.4L9.8 -3L4.4 1.6L6.2 8.6L0 4.8L-6.2 8.6L-4.4 1.6L-9.8 -3L-2.8 -3.4Z" fill={C.yellow} stroke="#fff" strokeWidth="1.6" />; })}
        {d.rounds.map(r => {
          const s = spots[r.fr];
          return <circle key={r.fr} data-word={r.fr} cx={s.x} cy={s.y} r={s.r} className={`kd-hot${g.won && r === word ? ' is-good' : ''}${g.bad.includes(r.pic) ? ' is-bad' : ''}`} role="button" tabIndex={0} aria-label={r.en} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(r); } }} />;
        })}
      </svg>
    </Game>
  );
}

/** Listen, take the right thing, and it goes to its place. */
export function Stick(given: Given) {
  const { id, title, how, total, d } = game<'stick'>(given);
  const g = useRounds(id, total, i => { void say(voiceOf(d.rounds[i])); });
  const word = d.rounds[Math.min(g.at, total - 1)], all: Word[] = [...d.rounds, ...(d.more ?? [])];
  const on = d.rounds.slice(0, g.at + (g.won ? 1 : 0)).map(w => w.pic);
  return (
    <Game g={g} title={title} how={how}>
      <Onto what={d.onto} on={on} />
      <Asked word={word} />
      <div className={`kd-tray is-${all.length}`}>{mixed(all.length, id).map(i => all[i]).map(w => {
        const bad = g.bad.includes(w.pic), gone = on.includes(w.pic);
        return <button key={w.pic} type="button" className={`${bad ? 'is-bad' : ''}${gone ? ' is-gone' : ''}`} disabled={bad || gone || g.won} aria-label={w.en} onClick={() => (w === word ? g.win(word) : g.miss(w.pic))}><Pic id={w.pic} /></button>;
      })}</div>
    </Game>
  );
}

/** A shadow, and three words. */
export function Shadow(given: Given) {
  const { id, title, how, total, d } = game<'shadow'>(given);
  const g = useRounds(id, total);
  const word = d.rounds[Math.min(g.at, total - 1)];
  return (
    <Game g={g} title={title} how={how}>
      <div className={`kd-shadow${g.won ? ' is-lit' : ''}`}><Pic key={word.pic} id={word.pic} shadow={!g.won} /></div>
      <div className="kd-choices">{among(d.rounds, word, 3, `${id}${g.at}`).map(w => {
        const bad = g.bad.includes(w.pic);
        return <button key={w.fr} type="button" className={bad ? 'is-bad' : g.won && w === word ? 'is-good' : ''} disabled={bad || g.won} onClick={() => { if (w === word) g.win(word); else { g.miss(w.pic); window.setTimeout(() => { if (isHere(g.page)) void say(voiceOf(w)); }, 350); } }}><French text={w.fr} /></button>;
      })}</div>
    </Game>
  );
}

/** Someone speaks: what does one answer? */
export function Reply(given: Given) {
  const { id, title, how, total, d } = game<'reply'>(given);
  const g = useRounds(id, total, i => { void say(voiceOf(d.rounds[i]), d.rounds[i].v); });
  const r = d.rounds[Math.min(g.at, total - 1)];
  return (
    <Game g={g} title={title} how={how}>
      <div className="kd-speaker">
        <button type="button" onClick={() => { void say(voiceOf(r), r.v); }} aria-label="Listen again">{r.who === 'filou' ? <Filou mood="happy" /> : <svg viewBox="-46 -54 92 100" aria-hidden="true"><Face who={r.who} /></svg>}</button>
        <div><p lang="fr">{typo(r.fr)}</p><small>{typo(r.en)}</small><Say text={voiceOf(r)} voice={r.v} /></div>
      </div>
      <div className="kd-choices is-lines">{mixed(r.options.length, `${id}${g.at}`).map(i => {
        const o = r.options[i], bad = g.bad.includes(String(i));
        return <button key={o.fr} type="button" className={bad ? 'is-bad' : g.won && i === r.ok ? 'is-good' : ''} disabled={bad || g.won} onClick={() => { if (i === r.ok) g.win(o); else { g.miss(i); window.setTimeout(() => { if (isHere(g.page)) void say(voiceOf(o)); }, 350); } }}><span lang="fr">{typo(o.fr)}</span><small>{bad || (g.won && i === r.ok) ? typo(o.en) : ' '}</small></button>;
      })}</div>
    </Game>
  );
}
