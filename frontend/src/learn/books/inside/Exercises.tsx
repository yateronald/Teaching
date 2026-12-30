// The exercises printed on the pages. Every answer is corrected at once, on the
// slip of paper at the foot of the page, with the reason. The answers live in
// the store: a page can be turned in the middle of an exercise.
import { answer, startAgain, useAnswers, useDraft } from '../store';
import { useBook } from './book';
import { DayDial } from './DayDial';
import { checkTyped, firstGap, GAP, gapParts, missing, mixed, resultOf, rightFirst } from './results';
import { Rich } from './Text';
import type { Exercise } from './types';
import { lead, typo } from './typo';

/** The punctuation that follows a gap goes with it: a line never starts with a comma. */
const tail = (s: string | undefined) => s?.match(/^ ?[,.;:!?»)]+/)?.[0] ?? '';
/** The text between two gaps, without what goes with the gap before it and with the gap after it. */
const between = (parts: string[], k: number) => parts[k].slice(k ? tail(parts[k]).length : 0, parts[k].length - (parts[k + 1] ? lead(parts[k]).length : 0));

type Of<K extends Exercise['kind']> = Extract<Exercise, { kind: K }>;

/** The correction: kept as text with the answer, `+` right, `~` almost, `-` wrong. */
const say = (id: string, mark: '+' | '~' | '-', text: string, change: Record<string, string> = {}) => answer(id, { ...change, last: mark + text });

export function Slip({ ex }: { ex: Exercise }) {
  const { last } = useAnswers(ex.id);
  const mark = last?.[0];
  return (
    <div className={`bk-slip${last ? ' is-on' : ''}`} role="status">
      {last
        ? <><b className={mark === '+' ? 'is-right' : 'is-wrong'}>{mark === '+' ? 'Right.' : mark === '~' ? 'Almost.' : 'Not this one.'}</b> <Rich text={last.slice(1)} /></>
        : <span>The correction is written here.</span>}
    </div>
  );
}

export function ExerciseHead({ ex }: { ex: Exercise }) {
  const a = useAnswers(ex.id);
  const r = resultOf(ex, a);
  return (
    <div className="bk-ex-head">
      <p className="bk-kicker">Exercise</p>
      <h3>{typo(ex.title)}</h3>
      <p className="bk-ex-how"><Rich text={ex.how} /></p>
      <p className="bk-ex-score">
        <span>{r.done === r.total ? `${r.right} right out of ${r.total}` : `${r.done} of ${r.total}`}</span>
        {(r.done > 0 || !!a.last) && <button type="button" className="bk-link" onClick={() => startAgain(ex.id)}>Start again</button>}
      </p>
    </div>
  );
}

/* ── Choose ───────────────────────────────────────────────────────────────── */

function Choose({ ex, i }: { ex: Of<'choose'>; i: number }) {
  const a = useAnswers(ex.id);
  const item = ex.items[i];
  const given = a[i] === undefined ? -1 : Number(a[i]);
  return (
    <div className="bk-choose" role="group" aria-label={`Question ${i + 1}`}>
      <p><span className="bk-n">{i + 1}</span><Rich text={item.q} /></p>
      <div>
        {item.options.map((o, k) => {
          const state = given < 0 ? '' : o.ok ? ' is-right' : k === given ? ' is-wrong' : ' is-out';
          return (
            <button key={o.text} type="button" className={`bk-option${state}`} lang={item.fr ? 'fr' : undefined} aria-pressed={k === given}
              onClick={() => say(ex.id, o.ok ? '+' : '-', o.why, given < 0 ? { [i]: String(k) } : {})}>{typo(o.text)}</button>
          );
        })}
      </div>
    </div>
  );
}

/* ── Write ────────────────────────────────────────────────────────────────── */

function Type({ ex, i }: { ex: Of<'type'>; i: number }) {
  const a = useAnswers(ex.id);
  const item = ex.items[i];
  const [draft, setDraft] = useDraft(`${ex.id}/${i}`, '');
  const given = a[i];
  const [before, after] = item.q.split('___');
  const check = () => {
    if (!draft.trim() || given !== undefined) return;
    const typed = checkTyped(item.answers, draft);
    if (typed === 'accent') say(ex.id, '~', 'The letters are right, but an accent is missing or is not the right one. Correct it and press Enter.');
    else say(ex.id, typed === 'right' ? '+' : '-', typed === 'right' ? item.why : `It is **${item.answers[0]}**. ${item.why}`, { [i]: draft.trim() });
  };
  const right = given !== undefined && checkTyped(item.answers, given) === 'right';
  return (
    <form className="bk-type" lang="fr" onSubmit={e => { e.preventDefault(); check(); }}>
      <span className="bk-n">{i + 1}</span>
      <p>
        {typo(before.slice(0, before.length - lead(before).length))}
        {given === undefined
          ? <span className="bk-held">{typo(lead(before))}<span className="bk-field"><input value={draft} onChange={e => setDraft(e.target.value)} aria-label={`${item.verb}, sentence ${i + 1}`} style={{ width: `${Math.max(5.5, item.answers[0].length * 0.62 + 1)}em` }} autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} enterKeyHint="done" />{draft.trim() && <button type="submit" lang="en">Check</button>}</span>{typo(tail(after))}</span>
          : <span className="bk-held">{typo(lead(before))}<button type="button" className={`bk-typed ${right ? 'is-right' : 'is-wrong'}`} onClick={() => say(ex.id, right ? '+' : '-', right ? item.why : `It is **${item.answers[0]}**. ${item.why}`)}>{!right && <s>{given}</s>}<b>{typo(item.answers[0])}</b></button></span>}
        {typo(given === undefined ? after.slice(tail(after).length) : after)} <small>({item.verb})</small>
      </p>
    </form>
  );
}

const ACCENTS = ['é', 'è', 'ê', 'ç', 'à', 'û'];
/** The accents of French, for keyboards that do not have them. They go where the cursor was. */
export function Accents({ name, letters = ACCENTS }: { name: string; letters?: string[] }) {
  const put = (c: string) => {
    const field = document.activeElement;
    if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) || !field.closest('.bk-type, .bk-write')) return;
    const at = field.selectionStart ?? field.value.length;
    const set = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(field), 'value')!.set!;
    set.call(field, field.value.slice(0, at) + c + field.value.slice(field.selectionEnd ?? at));
    field.dispatchEvent(new Event('input', { bubbles: true }));
    requestAnimationFrame(() => field.setSelectionRange(at + 1, at + 1));
  };
  return (
    <div className="bk-accents" role="group" aria-label={`Accents, ${name}`}>
      {/* mousedown is stopped so that the field keeps the cursor */}
      {letters.map(c => <button key={c} type="button" tabIndex={-1} onMouseDown={e => e.preventDefault()} onClick={() => put(c)} lang="fr">{c}</button>)}
    </div>
  );
}

/* ── Cross one out ────────────────────────────────────────────────────────── */

function Cross({ ex, i }: { ex: Of<'cross'>; i: number }) {
  const a = useAnswers(ex.id);
  let gap = ex.items.slice(0, i).join('').split(GAP).filter(p => p.startsWith('[')).length;
  return (
    <p className={`bk-cross${ex.story ? ' is-story' : ''}`} lang="fr">
      {!ex.story && <span className="bk-n">{i + 1}</span>}
      {ex.items[i].split(GAP).map((part, k, parts) => {
        if (!part.startsWith('[')) return <span key={k}>{typo(between(parts, k))}</span>;
        const n = gap++;
        const [right, wrong, why] = gapParts(part);
        const given = a[n];
        const word = (text: string, isRight: boolean) => (
          <button key={text} type="button" className={given === undefined ? '' : isRight ? 'is-kept' : 'is-struck'}
            onClick={() => (given === undefined
              ? say(ex.id, isRight ? '-' : '+', isRight ? `Keep **${right}**. ${why}` : why, { [n]: isRight ? 'wrong' : 'right' })
              : say(ex.id, given === 'right' ? '+' : '-', given === 'right' ? why : `Keep **${right}**. ${why}`))}>{typo(text)}</button>
        );
        const pair = rightFirst(ex.id + n) ? [word(right, true), word(wrong, false)] : [word(wrong, false), word(right, true)];
        return <span key={k} className={`bk-pair${given ? ` is-${given}` : ''}`}><span className="bk-held">{typo(lead(parts[k - 1]))}{pair[0]}</span><i aria-hidden="true">/</i><span className="bk-held">{pair[1]}{typo(tail(parts[k + 1]))}</span></span>;
      })}
    </p>
  );
}

/* ── Put back in order ────────────────────────────────────────────────────── */

function Order({ ex, i }: { ex: Of<'order'>; i: number }) {
  const a = useAnswers(ex.id);
  const item = ex.items[i];
  const [draft, setDraft] = useDraft(`${ex.id}/${i}`, '');
  const done = a[i] !== undefined;
  const placed = done ? item.words.map((_, k) => k) : draft.split(',').filter(Boolean).map(Number);
  // The pieces in the tray: mixed, always the same way, never in the right order.
  const tray = item.words.map((_, k) => k).sort((x, y) => ((x * 7 + i * 3 + 2) % 5) - ((y * 7 + i * 3 + 2) % 5));
  const put = (k: number) => {
    const next = [...placed, k];
    setDraft(next.join(','));
    if (next.length < item.words.length) return;
    if (next.every((w, at) => w === at)) say(ex.id, '+', item.why, { [i]: a[`missed${i}`] ? 'helped' : 'right' });
    else say(ex.id, '-', `${item.why} Touch a piece to take it back.`, { [`missed${i}`]: '1' });
  };
  return (
    <div className="bk-order" role="group" aria-label={item.en}>
      <p><span className="bk-n">{i + 1}</span>{typo(item.en)}</p>
      <div className={`bk-order-line${done ? ' is-done' : ''}`} lang="fr">
        {placed.map((k, at) => <button key={k} type="button" disabled={done} className={!done && placed.length === item.words.length && k !== at ? 'is-off-place' : ''} onClick={() => setDraft(placed.filter(x => x !== k).join(','))}>{typo(item.words[k])}</button>)}
      </div>
      {!done && <div className="bk-order-tray" lang="fr">
        {tray.map(k => <button key={k} type="button" disabled={placed.includes(k)} onClick={() => put(k)}>{typo(item.words[k])}</button>)}
      </div>}
    </div>
  );
}

/* ── Tie the thread ───────────────────────────────────────────────────────── */

const ROW = 40;
/** The right column: mixed, with no pair face to face. */
function apart(n: number, key: string) {
  const list = mixed(n, key);
  for (let turn = 0; turn < n; turn++) {
    const turned = [...list.slice(turn), ...list.slice(0, turn)];
    if (turned.every((x, i) => x !== i)) return turned;
  }
  return list.map((_, i) => (i + 1) % n);
}
/** Half a sentence, quoted inside another one: without its last comma or full stop. */
const half = (s: string) => s.replace(/[,.]$/, '');
function Match({ ex }: { ex: Of<'match'> }) {
  const a = useAnswers(ex.id);
  const [held, hold] = useDraft(`${ex.id}/held`, '');
  const n = ex.pairs.length;
  const wide = ex.en || ex.wide;
  const right = apart(n, ex.id);
  const pick = (k: number) => {
    if (!held) { say(ex.id, '~', ex.start); return; }
    const from = Number(held);
    if (from === k) { say(ex.id, '+', ex.pairs[k].why, { [k]: a[`missed${k}`] ? 'helped' : 'right' }); hold(''); }
    else say(ex.id, '-', `${ex.en ? `“${half(ex.pairs[k].right)}”` : `*${half(ex.pairs[k].right)}*`} goes with *${half(ex.pairs[k].left)}*. Look for another one for *${half(ex.pairs[from].left)}*.`, { [`missed${from}`]: '1' });
  };
  return (
    <div className={`bk-match${wide ? ' is-wide' : ''}`} style={wide ? undefined : { aspectRatio: `400 / ${n * ROW}` }}>
      <svg viewBox={`0 0 400 ${n * ROW}`} preserveAspectRatio="none" aria-hidden="true">
        {ex.pairs.map((_, k) => a[k] !== undefined && (() => {
          const y1 = k * ROW + ROW / 2, y2 = right.indexOf(k) * ROW + ROW / 2;
          return <path key={k} d={wide ? `M182 ${y1}C194 ${y1 + 6} 206 ${y2 + 6} 218 ${y2}` : `M136 ${y1}C190 ${y1 + 14} 214 ${y2 + 14} 264 ${y2}`} />;
        })())}
      </svg>
      <div>{ex.pairs.map((p, k) => <button key={p.left} type="button" lang="fr" aria-pressed={held === String(k)} className={a[k] ? 'is-tied' : ''} onClick={() => (a[k] ? say(ex.id, '+', p.why) : hold(held === String(k) ? '' : String(k)))}>{typo(p.left)}</button>)}</div>
      <div>{right.map(k => <button key={k} type="button" lang={ex.en ? undefined : 'fr'} disabled={!!a[k]} className={a[k] ? 'is-tied' : ''} onClick={() => pick(k)}>{typo(ex.pairs[k].right)}</button>)}</div>
    </div>
  );
}

/* ── The letter with mistakes ─────────────────────────────────────────────── */

const SPOT = /(\[[^\]]+\]|\([^)|]+\|(?:[^()]|\([^)]*\))*\))/;
function Spot({ ex }: { ex: Of<'spot'> }) {
  const a = useAnswers(ex.id);
  let n = 0;
  const words = (text: string, key: string) => text.split(/(\s+)/).map((w, k) => {
    if (!/[a-zà-ÿœ]/i.test(w)) return typo(w);
    return <button key={`${key}-${k}`} type="button" onClick={() => say(ex.id, '-', ex.miss)}>{typo(w)}</button>;
  });
  return (
    <div className="bk-spot" lang="fr">
      {ex.text.map((line, l) => (
        <p key={l}>
          {typo(line).split(SPOT).map((part, k) => {
            if (part.startsWith('[')) {
              const i = n++;
              const [pair, why] = part.slice(1, -1).split('|');
              const [wrong, right] = pair.split('=>');
              return a[i] === undefined
                ? <button key={k} type="button" onClick={() => say(ex.id, '+', `It should be **${right}**. ${why}`, { [i]: 'right' })}>{wrong}</button>
                : <button key={k} type="button" className="is-fixed" onClick={() => say(ex.id, '+', `It should be **${right}**. ${why}`)}><s>{wrong}</s> <b>{right}</b></button>;
            }
            if (part.startsWith('(') && part.includes('|')) {
              const at = part.indexOf('|');
              return <button key={k} type="button" onClick={() => say(ex.id, '-', part.slice(at + 1, -1))}>{part.slice(1, at)}</button>;
            }
            return <span key={k}>{words(part, `${l}-${k}`)}</span>;
          })}
        </p>
      ))}
    </div>
  );
}

/* ── The cards ────────────────────────────────────────────────────────────── */

function Sort({ ex }: { ex: Of<'sort'> }) {
  const a = useAnswers(ex.id);
  // It opens on the first card left. Answering keeps the card (setAt), so that its back can be read.
  const [at, setAt] = useDraft(`${ex.id}/at`, String(Math.max(0, ex.cards.findIndex((_, k) => a[k] === undefined))));
  const i = Number(at);
  const card = ex.cards[i];
  const given = a[i];
  const next = ex.cards.findIndex((_, k) => k !== i && a[k] === undefined);
  const right = given !== undefined && Number(given) === card.tray;
  const settled = (tray: number) => ex.cards.filter((c, k) => a[k] !== undefined && c.tray === tray).length;
  return (
    <div className="bk-sort">
      <div className={`bk-card${given !== undefined ? ' is-turned' : ''}`} key={i}>
        <div className="bk-card-in">
          <p className="bk-card-front" aria-hidden={given !== undefined}><small>{i + 1} / {ex.cards.length}</small><span lang={ex.fr ? 'fr' : undefined}><Rich text={card.front} /></span></p>
          <p className={`bk-card-back ${right ? 'is-right' : 'is-wrong'}`} aria-hidden={given === undefined} lang="fr"><small lang="en">{ex.trays[card.tray]}</small><span><Rich text={card.back} /></span></p>
        </div>
      </div>
      <div className="bk-trays">
        {ex.trays.map((t, k) => (
          <button key={t} type="button" disabled={given !== undefined} className={given !== undefined && card.tray === k ? 'is-right' : ''}
            onClick={() => { setAt(at); say(ex.id, k === card.tray ? '+' : '-', card.why, { [i]: String(k) }); }}>
            <span lang={ex.en ? undefined : 'fr'}>{typo(t)}</span><small>{settled(k)} {settled(k) === 1 ? 'card' : 'cards'}</small>
          </button>
        ))}
      </div>
      <button type="button" className="bk-link bk-next" disabled={given === undefined || next < 0} onClick={() => setAt(String(next))}>{next < 0 && given !== undefined ? 'All the cards are sorted' : 'Next card'}</button>
    </div>
  );
}

/* ── Set the hand ─────────────────────────────────────────────────────────── */

function Dial({ ex }: { ex: Of<'dial'> }) {
  const a = useAnswers(ex.id);
  const [at, setAt] = useDraft(`${ex.id}/at`, String(Math.max(0, ex.items.findIndex((_, k) => a[k] === undefined))));
  const i = Number(at);
  const item = ex.items[i];
  const given = a[i];
  const next = ex.items.findIndex((_, k) => k !== i && a[k] === undefined);
  return (
    <div className="bk-setdial">
      <p className="bk-setdial-q"><small>{i + 1} / {ex.items.length}</small><span lang="fr">{typo(item.q)}</span></p>
      <DayDial name={item.q} at={given === undefined ? -1 : item.at}
        onSet={k => { if (given !== undefined) return; setAt(at); say(ex.id, k === item.at ? '+' : '-', item.why, { [i]: String(k) }); }} />
      <button type="button" className="bk-link bk-next" disabled={given === undefined || next < 0} onClick={() => setAt(String(next))}>{next < 0 && given !== undefined ? 'All the sentences are done' : 'Next sentence'}</button>
    </div>
  );
}

/* ── The gaps ─────────────────────────────────────────────────────────────── */

/** In the bank, nothing shows which phrase opens a sentence. The names of people keep their capital. */
const NAMES = /^(Émilie|Lucia|Ahmed|Mei|Marcel|Julien|Nadia|Hélène|Thomas|Claire|Patrick|Isabelle|Samuel|Sarah|Karim|Andrés|Valérie|Bernard|Léo|Françoise|Montréal|Québec)/;
const inBank = (s: string) => (NAMES.test(s) ? s : s[0].toLowerCase() + s.slice(1));
const same = (x: string, y: string) => inBank(x) === inBank(y);

function Fill({ ex, i }: { ex: Of<'fill'>; i: number }) {
  const a = useAnswers(ex.id);
  const item = ex.items[i];
  const first = firstGap(ex, i);
  const gaps = missing(item.text);
  const [chosen, choose] = useDraft(`${ex.id}/${i}`, '');
  const open = gaps.findIndex((_, k) => a[first + k] === undefined);
  const now = chosen && a[first + Number(chosen)] === undefined ? Number(chosen) : open;
  const pieces = [...gaps, ...(item.extra ?? [])];
  const bank = mixed(pieces.length, ex.id + i);
  // The phrases already back in the text. The same words can be needed twice.
  const used = new Set<number>();
  gaps.forEach((g, k) => { if (a[first + k] !== undefined) used.add(bank.find(b => !used.has(b) && same(pieces[b], g))!); });
  const put = (b: number) => {
    if (now < 0) return;
    if (same(pieces[b], gaps[now])) { say(ex.id, '+', item.en[now], { [first + now]: a[`missed${first + now}`] ? 'helped' : 'right' }); choose(''); }
    else say(ex.id, '-', `*${inBank(pieces[b])}* does not go there. The sentence means: ${item.en[now]}`, { [`missed${first + now}`]: '1' });
  };
  let n = 0;
  return (
    <div className="bk-fill">
      <div className="bk-fill-text" lang="fr">
        {item.text.map((para, p) => (
          <p key={p}>{para.split(GAP).map((part, k, parts) => {
            if (!part.startsWith('[')) return <span key={k}>{typo(between(parts, k))}</span>;
            const g = n++;
            const start = typo(lead(parts[k - 1]));
            const after = typo(tail(parts[k + 1]));
            return a[first + g] === undefined
              ? <span key={k} className="bk-held">{start}<button type="button" className="bk-gap" aria-pressed={g === now} aria-label={`Gap ${first + g + 1}`} onClick={() => choose(String(g))}><i aria-hidden="true" /></button>{after}</span>
              : <span key={k}>{start}<b className={a[first + g] === 'right' ? 'is-right' : 'is-helped'}>{typo(gaps[g])}</b>{after}</span>;
          })}</p>
        ))}
      </div>
      {open >= 0 && <div className="bk-bank" lang="fr" role="group" aria-label="Phrases to put back">{bank.map(b => <button key={b} type="button" disabled={used.has(b)} onClick={() => put(b)}>{typo(inBank(pieces[b]))}</button>)}</div>}
    </div>
  );
}

/* ── The lines of a message ───────────────────────────────────────────────── */

function Steps({ ex }: { ex: Of<'steps'> }) {
  const a = useAnswers(ex.id);
  const next = ex.lines.findIndex((_, k) => a[k] === undefined);
  const placed = next < 0 ? ex.lines.length : next;
  const left = mixed(ex.lines.length, ex.id).filter(k => k >= placed);
  const pick = (k: number) => (k === next
    ? say(ex.id, '+', ex.lines[k].why, { [k]: a[`missed${k}`] ? 'helped' : 'right' })
    : say(ex.id, '-', `Something else comes first. Look for this: ${ex.lines[next].why}`, { [`missed${next}`]: '1' }));
  return (
    <div className="bk-steps" lang="fr">
      <div className="bk-steps-done">{ex.lines.slice(0, placed).map((l, k) => <p key={k}>{typo(l.text)}</p>)}</div>
      {left.length > 0 && <div className="bk-steps-left">{left.map(k => <button key={k} type="button" onClick={() => pick(k)}>{typo(ex.lines[k].text)}</button>)}</div>}
    </div>
  );
}

/* ── One card at a time ───────────────────────────────────────────────────── */

function Pick({ ex }: { ex: Of<'pick'> }) {
  const a = useAnswers(ex.id);
  const [at, setAt] = useDraft(`${ex.id}/at`, String(Math.max(0, ex.cards.findIndex((_, k) => a[k] === undefined))));
  const i = Number(at);
  const card = ex.cards[i];
  const given = a[i] === undefined ? -1 : Number(a[i]);
  const next = ex.cards.findIndex((_, k) => k !== i && a[k] === undefined);
  const [before, after] = card.front.split('___');
  // The answers are printed without a capital; the sentence gives it back.
  const filled = /(^|[.!?] )$/.test(before) ? card.options[card.ok][0].toUpperCase() + card.options[card.ok].slice(1) : card.options[card.ok];
  return (
    <div className="bk-pick">
      <div className="bk-pick-card">
        <small>{i + 1} / {ex.cards.length}</small>
        <p lang={ex.enFront ? undefined : 'fr'}><Rich text={before} />{after !== undefined && <>{given < 0 ? <span className="bk-held"><i className="bk-blank" aria-label="gap" />{typo(tail(after))}</span> : <><b>{typo(filled)}</b>{typo(tail(after))}</>}<Rich text={after.slice(tail(after).length)} /></>}</p>
        {card.hint && <p className="bk-pick-hint">{typo(card.hint)}</p>}
      </div>
      <div className={`bk-pick-options${ex.same ? ' is-same' : ''}${card.options.length === 3 ? ' is-three' : ''}`}>
        {card.options.map((o, k) => (
          <button key={o} type="button" lang={ex.enOptions ? undefined : 'fr'} aria-pressed={k === given} className={`bk-option${given < 0 ? '' : k === card.ok ? ' is-right' : k === given ? ' is-wrong' : ' is-out'}`}
            onClick={() => { setAt(at); say(ex.id, k === card.ok ? '+' : '-', card.why, given < 0 ? { [i]: String(k) } : {}); }}>{typo(o)}</button>
        ))}
      </div>
      <button type="button" className="bk-link bk-next" disabled={given < 0 || next < 0} onClick={() => setAt(String(next))}>{next < 0 && given >= 0 ? 'All the cards are done' : 'Next card'}</button>
    </div>
  );
}

function Play({ ex }: { ex: Of<'play'> }) {
  const View = useBook().views[ex.game];
  return <View arg={ex.id} data={ex} />;
}

export function ExercisePart({ ex, part }: { ex: Exercise; part: number }) {
  switch (ex.kind) {
    case 'choose': return <Choose ex={ex} i={part} />;
    case 'type': return <Type ex={ex} i={part} />;
    case 'cross': return <Cross ex={ex} i={part} />;
    case 'order': return <Order ex={ex} i={part} />;
    case 'match': return <Match ex={ex} />;
    case 'spot': return <Spot ex={ex} />;
    case 'sort': return <Sort ex={ex} />;
    case 'dial': return <Dial ex={ex} />;
    case 'fill': return <Fill ex={ex} i={part} />;
    case 'steps': return <Steps ex={ex} />;
    case 'pick': return <Pick ex={ex} />;
    case 'play': return <Play ex={ex} />;
  }
}
