// Exercises on a text: complete the document, find the mistakes, rewrite the
// sentence, fill in the table.
import React, { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { chime } from '../../audio';
import { AccentKeys, Rich, compare, seededShuffle } from '../../player/common';
import { tx } from '../../types';
import type { ActivityHandle, ActivityProps, Miss } from './activity';
import { Paper, Prompt } from './activityParts';
import { useDigits } from './useDigits';
import { DRILL_COPY } from './copy';
import { afterWord, sentenceCorrected, sentenceWithGap } from './sentences';
import type { ClozeStep, HuntStep, RewriteStep, TableStep } from './types';

// ── Complete a document ──

export const Cloze = forwardRef<ActivityHandle, ActivityProps<ClozeStep>>(function Cloze({ step, lang, seed, locked, onReady }, ref) {
  const c = DRILL_COPY[lang];
  const total = step.gaps.length;
  const bank = useMemo(() => (step.bank ? seededShuffle([...step.gaps.map(g => g.a), ...step.bank], seed) : null), [step, seed]);
  const [given, setGiven] = useState<({ w: string; i: number } | null)[]>(() => step.gaps.map(() => null));
  const [at, setAt] = useState(0);
  const moved = useRef(false);
  const gapRefs = useRef<(HTMLButtonElement | null)[]>([]);
  /** Each gap carries its number: « ___3_ ». */
  const numbered = useMemo(() => { let n = 0; return step.text.replace(/___/g, () => `___${n++}_`); }, [step.text]);
  const options = useMemo(() => bank ?? seededShuffle(step.gaps[at].o ?? [], `${seed}-${at}`), [bank, step, at, seed]);
  const isRight = (i: number) => given[i]?.w === step.gaps[i].a;

  useEffect(() => { onReady(given.every(Boolean)); }, [given, onReady]);
  // The gap being filled stays in view (not on opening: the learner reads from the top).
  useEffect(() => { if (moved.current) gapRefs.current[at]?.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, [at]);

  useImperativeHandle(ref, () => ({
    check: () => {
      if (!given.every(Boolean)) return null;
      const misses: Miss[] = [];
      step.gaps.forEach((g, i) => { if (!isRight(i)) misses.push({ q: sentenceWithGap(step, i), yours: given[i]!.w, answer: g.a, why: g.why }); });
      moved.current = true;
      setAt(Math.max(0, step.gaps.findIndex((_, i) => !isRight(i))));
      return { got: total - misses.length, of: total, misses, explain: c.gapWhy };
    },
  }));

  const choose = (k: number) => {
    if (locked) return;
    const next = given.map((g, i) => (i === at ? { w: options[k], i: k } : bank && g?.i === k ? null : g));
    setGiven(next);
    const empty = [...next.keys()].map(d => (at + 1 + d) % total).find(i => !next[i]);
    if (empty !== undefined) { moved.current = true; setAt(empty); }
  };
  useDigits(options.length, choose, !locked && !bank);

  return (
    <div className="dr-cloze">
      <Prompt text={step.prompt} help={bank ? c.bank : undefined} lang={lang} />
      <Paper look={step.look} title={step.title} text={numbered} lang={lang} line={(chunk, key) => chunk.split(/___(\d+)_/).map((part, k, all) => {
        // Odd places are the numbers of the gaps, each one after the words before it.
        if (k % 2) return null;
        const i = k < all.length - 1 ? Number(all[k + 1]) : -1;
        const g = i >= 0 ? given[i] : null;
        const before = k ? Number(all[k - 1]) : -1;
        const state = i < 0 ? '' : locked ? (isRight(i) ? ' is-ok' : ' is-no') : g ? ' is-set' : '';
        return (
          <React.Fragment key={`${key}-${k}`}>
            <Rich text={before < 0 ? part : afterWord(locked ? step.gaps[before].a : given[before]?.w, part)} />
            {i >= 0 && (
              <button type="button" ref={el => { gapRefs.current[i] = el; }} className={`dr-gap${state}${at === i ? ' is-at' : ''}`} onClick={() => setAt(i)}
                aria-label={`${c.gapN(i + 1, total)}${g ? ` : ${g.w}` : ''}`} aria-pressed={at === i}>
                {locked && !isRight(i) ? <><s>{g?.w}</s> {step.gaps[i].a}</> : g?.w ?? i + 1}
              </button>
            )}
          </React.Fragment>
        );
      })} />
      <div className="dr-tray" aria-live="polite">
        <p className="dr-tray-k">{c.gapN(at + 1, total)}</p>
        {locked ? (
          <div className="dr-tray-why">
            <p lang="fr"><Rich text={sentenceWithGap(step, at)} /></p>
            <p><Rich text={tx(step.gaps[at].why, lang)} /></p>
          </div>
        ) : (
          <div className="dr-tray-words" lang="fr">
            {options.map((w, k) => {
              const used = !!bank && given.some((g, i) => g?.i === k && i !== at);
              return <button key={`${w}-${k}`} type="button" className={`lx-word${given[at]?.i === k && given[at]?.w === w ? ' is-selected' : ''}${used ? ' is-used' : ''}`} onClick={() => choose(k)}>{w}</button>;
            })}
          </div>
        )}
      </div>
    </div>
  );
});

// ── Find and correct the mistakes ──

type Mark = 'ok' | 'bad' | 'missed';
interface HuntWord { w: string; err: number }
/** The words of a line, those of a mistake carrying its number: « [[3#wrong words]] ». */
const huntWords = (chunk: string): HuntWord[] => chunk.split(/(\[\[.*?\]\])/g).filter(Boolean).flatMap(part => {
  const hit = part.match(/^\[\[(\d+)#(.*)\]\]$/);
  return (hit ? hit[2] : part).split(/(\s+)/).filter(Boolean).map(w => ({ w, err: hit ? Number(hit[1]) : -1 }));
});

export const Hunt = forwardRef<ActivityHandle, ActivityProps<HuntStep>>(function Hunt({ step, lang, seed, locked, onDone }, ref) {
  const c = DRILL_COPY[lang];
  const total = step.errors.length;
  const [marks, setMarks] = useState<Record<number, Mark>>({});
  const [yours, setYours] = useState<Record<number, string>>({});
  const [open, setOpen] = useState<number | null>(null);
  const [tries, setTries] = useState(Math.max(4, total));
  const [fine, setFine] = useState<string | null>(null);
  const [seen, setSeen] = useState<number | null>(null);
  const over = useRef(false);
  useImperativeHandle(ref, () => ({ check: () => null }), []);
  const wrongWords = useMemo(() => [...step.text.matchAll(/\[\[(.*?)\]\]/g)].map(m => m[1]), [step.text]);
  const numbered = useMemo(() => { let n = 0; return step.text.replace(/\[\[/g, () => `[[${n++}#`); }, [step.text]);

  const end = (m: Record<number, Mark>, y: Record<number, string>) => {
    if (over.current) return;
    over.current = true;
    const all: Record<number, Mark> = {};
    step.errors.forEach((_, i) => { all[i] = m[i] ?? 'missed'; });
    const misses = step.errors.flatMap((e, i): Miss[] => (all[i] === 'ok' ? [] : [{ q: sentenceCorrected(step, i), yours: y[i] ?? wrongWords[i], answer: e.o[0], why: e.why }]));
    setMarks(all);
    setOpen(null);
    setFine(null);
    setSeen(Math.max(0, step.errors.findIndex((_, i) => all[i] !== 'ok')));
    onDone({ got: total - misses.length, of: total, misses, explain: c.huntDone(total - misses.length, total) });
  };
  const tap = (t: HuntWord) => {
    if (t.err >= 0 && (locked || marks[t.err])) { setOpen(null); setFine(null); setSeen(t.err); return; }
    if (locked) return;
    setSeen(null);
    if (t.err >= 0) { setFine(null); setOpen(t.err); return; }
    setOpen(null);
    setFine(t.w.replace(/^[«(]+|[».,;:!?)]+$/g, ''));
    chime('wrong');
    setTries(tries - 1);
    if (tries - 1 <= 0) end(marks, yours);
  };
  const fix = (w: string) => {
    if (open === null) return;
    const ok = w === step.errors[open].o[0];
    const m = { ...marks, [open]: (ok ? 'ok' : 'bad') as Mark };
    const y = ok ? yours : { ...yours, [open]: w };
    chime(ok ? 'right' : 'wrong');
    setMarks(m);
    setYours(y);
    setSeen(open);
    setOpen(null);
    if (Object.keys(m).length === total) end(m, y);
  };

  const found = Object.values(marks).filter(v => v !== 'missed').length;
  return (
    <div className="dr-hunt">
      <Prompt text={step.prompt} help={locked ? undefined : c.huntHelp} lang={lang} />
      <p className="dr-hunt-count" role="status"><b>{c.huntFound(found, total)}</b>{!locked && <span>{c.huntTries(tries)}</span>}</p>
      <Paper look={step.look} title={step.title} text={numbered} lang={lang} line={(chunk, key) => {
        const words = huntWords(chunk);
        return words.map((t, k) => {
          const mark = t.err >= 0 ? marks[t.err] : undefined;
          if (mark) {
            // A corrected mistake shows its correction once, in place of its first word.
            if (words.slice(0, k).some(x => x.err === t.err)) return null;
            return (
              <button key={`${key}-${k}`} type="button" className={`dr-fixed is-${mark}${seen === t.err ? ' is-at' : ''}`} onClick={() => tap(t)}>
                <s>{wrongWords[t.err]}</s> <b>{step.errors[t.err].o[0]}</b>
              </button>
            );
          }
          if (/^\s+$/.test(t.w)) return ' ';
          return <button key={`${key}-${k}`} type="button" className={`dr-hw${open !== null && t.err === open ? ' is-at' : ''}`} onClick={() => tap(t)}>{t.w}</button>;
        });
      }} />
      <div className="dr-tray" aria-live="polite">
        {open !== null ? (
          <>
            <p className="dr-tray-k">{c.huntFix(wrongWords[open])}</p>
            <div className="dr-tray-words" lang="fr">
              {seededShuffle(step.errors[open].o, `${seed}-${open}`).map(w => <button key={w} type="button" className="lx-word" onClick={() => fix(w)}>{w}</button>)}
            </div>
          </>
        ) : seen !== null ? (
          <div className="dr-tray-why">
            <p lang="fr"><s>{wrongWords[seen]}</s> <b>{step.errors[seen].o[0]}</b>{marks[seen] === 'missed' && <small>{c.huntMissed}</small>}</p>
            <p><Rich text={tx(step.errors[seen].why, lang)} /></p>
          </div>
        ) : <p className="dr-tray-note">{fine === null ? c.huntHelp : c.huntFine(fine)}</p>}
        {!locked && open === null && found > 0 && <button type="button" className="lx-link dr-tray-end" onClick={() => end(marks, yours)}>{c.huntShow}</button>}
      </div>
    </div>
  );
});

// ── Rewrite the sentence ──

export const Rewrite = forwardRef<ActivityHandle, ActivityProps<RewriteStep>>(function Rewrite({ step, lang, locked, onReady }, ref) {
  const c = DRILL_COPY[lang];
  const [r, setR] = useState(0);
  const [text, setText] = useState('');
  const [verdict, setVerdict] = useState('');
  const field = useRef<HTMLTextAreaElement>(null);
  const round = step.rounds[r];
  const full = (a: string) => (round.start ? `${round.start}${/[’']$/.test(round.start) ? '' : ' '}${a}` : a);
  useEffect(() => { onReady(text.trim().length > 0); }, [text, onReady]);
  useEffect(() => { field.current?.focus({ preventScroll: true }); }, [r]);
  useImperativeHandle(ref, () => ({
    check: () => {
      if (!text.trim()) return null;
      // The start is already on the page, but some learners write it again.
      const { match, best } = compare(text, [...round.answers, ...(round.start ? round.answers.map(full) : [])]);
      const good = match !== 'no';
      setVerdict(good ? ' is-ok' : ' is-no');
      const answer = full(round.answers[0]);
      return {
        got: good ? 1 : 0, of: 1, answer, explain: tx(round.why, lang) || undefined, warning: match === 'accents' ? `${c.accents} ${best}` : undefined,
        misses: good ? [] : [{ q: round.from, yours: full(text.trim()), answer, why: round.why }],
      };
    },
    next: () => { if (r + 1 >= step.rounds.length) return false; setR(r + 1); setText(''); setVerdict(''); return true; },
  }));
  return (
    <div className="dr-rewrite">
      <Prompt text={step.prompt} lang={lang} />
      {step.rounds.length > 1 && <p className="dr-round">{c.rounds(r + 1, step.rounds.length)}</p>}
      <p className="dr-from" lang="fr"><Rich text={round.from} /></p>
      <label className={`dr-write${locked ? verdict : ''}`} lang="fr">
        {round.start && <span>{round.start}</span>}
        <textarea ref={field} rows={2} value={text} disabled={locked} onChange={e => setText(e.target.value.replace(/\n/g, ' '))}
          onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); e.currentTarget.closest('.lx-player')?.querySelector<HTMLButtonElement>('.lx-pbtn')?.click(); } }}
          placeholder={round.start ? '' : c.writeHere} aria-label={c.writeHere} autoComplete="off" autoCapitalize="off" spellCheck={false} />
      </label>
      {!locked && <AccentKeys target={field} lang={lang} />}
    </div>
  );
});

// ── Fill in the table ──

export const Table = forwardRef<ActivityHandle, ActivityProps<TableStep>>(function Table({ step, lang, locked, onReady }, ref) {
  const c = DRILL_COPY[lang];
  const blanks = useMemo(() => step.rows.flatMap((row, i) => row.flatMap((cell, j) => (typeof cell === 'string' ? [] : [{ id: `${i}-${j}`, i, j, a: cell.a }]))), [step]);
  /** Long answers: on a phone, the box takes the whole line. */
  const long = blanks.some(b => b.a[0].length > 17);
  const [given, setGiven] = useState<Record<string, string>>({});
  const last = useRef<HTMLInputElement | null>(null);
  useEffect(() => { onReady(blanks.every(b => given[b.id]?.trim())); }, [given, blanks, onReady]);
  const match = (id: string, a: string[]) => compare(given[id] ?? '', a).match;
  useImperativeHandle(ref, () => ({
    check: () => {
      if (!blanks.every(b => given[b.id]?.trim())) return null;
      const misses = blanks.filter(b => match(b.id, b.a) === 'no').map((b): Miss => ({
        q: step.rows[b.i].map((cell, j) => (j === b.j ? '…' : typeof cell === 'string' ? cell : cell.a[0])).join(' · '), yours: given[b.id], answer: b.a[0], why: step.why,
      }));
      const near = blanks.filter(b => match(b.id, b.a) === 'accents').map(b => b.a[0]);
      return { got: blanks.length - misses.length, of: blanks.length, misses, explain: tx(step.why, lang) || undefined, warning: near.length ? `${c.accents} ${near.join(', ')}` : undefined };
    },
  }));
  return (
    <div className={`dr-table${long ? ' is-long' : ''}`}>
      <Prompt text={step.prompt} lang={lang} />
      <table>
        <thead><tr>{step.cols.map((h, j) => <th key={j} scope="col">{tx(h, lang)}</th>)}</tr></thead>
        <tbody lang="fr">
          {step.rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => {
                if (typeof cell === 'string') return <td key={j} data-h={tx(step.cols[j], lang)}>{cell}</td>;
                const id = `${i}-${j}`;
                const ok = match(id, cell.a) !== 'no';
                return (
                  <td key={j} data-h={tx(step.cols[j], lang)} className={locked ? (ok ? 'is-ok' : 'is-no') : undefined}>
                    <input value={given[id] ?? ''} disabled={locked} onFocus={e => { last.current = e.currentTarget; }}
                      onChange={e => { const v = e.target.value; setGiven(g => ({ ...g, [id]: v })); }}
                      aria-label={`${c.toWrite} : ${tx(step.cols[j], lang)}`} autoComplete="off" autoCapitalize="off" spellCheck={false} />
                    {locked && !ok && <b>{cell.a[0]}</b>}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {!locked && <AccentKeys target={last} lang={lang} />}
    </div>
  );
});
