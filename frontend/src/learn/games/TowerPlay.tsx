// La Tour: the interactive challenges (typed answers, pairs, quick sort, chat).
// Each one reports its result once with onDone(ok, picked). A help ("Indice")
// arrives as `hinted` turning true. The question card in LaTour.tsx owns the
// timer, the audio and the helps.
import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeftOutlined, ArrowRightOutlined, CheckOutlined, CloseOutlined, SendOutlined } from '@ant-design/icons';
import { chime, speak, hasRecording } from '../audio';
import { AccentKeys, compare, seededShuffle, wordDiff } from '../player/common';
import { tx, type Lang } from '../types';
import type { TowerMatch, TowerMcq, TowerSort, TowerType } from './tower';
import { TOWER } from './towerCopy';

interface PlayProps { lang: Lang; locked: boolean; hinted: boolean; seed: string; onDone: (ok: boolean, picked: string) => void }

/** "Nous avons un chat." → "N___ a____ u_ c___." */
const firstLetters = (s: string) => s.replace(/\p{L}+/gu, w => w[0] + '_'.repeat(w.length - 1));

// ── Typed answer: a flash dictation or a word to write in a gap ──

export function TypeAnswer({ q, lang, locked, hinted, onDone, onDraft, spell }: PlayProps & { q: TowerType; onDraft: (s: string) => void; spell: boolean }) {
  const t = TOWER[lang];
  const input = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState('');
  const [result, setResult] = useState<'exact' | 'accents' | 'no' | null>(null);
  const accepted = [q.answer, ...(q.also ?? [])];
  const dictation = !!q.audio;
  // The help gives the first letters of the answer (two for a word, one per word for a sentence).
  const clue = hinted ? (dictation ? firstLetters(q.answer) : `${q.answer.slice(0, 2)}${'_'.repeat(Math.max(0, q.answer.length - 2))}`) : null;

  useEffect(() => { if (!dictation) input.current?.focus({ preventScroll: true }); }, [dictation]);

  const submit = () => {
    if (locked || !value.trim()) return;
    const { match } = compare(value, accepted);
    setResult(match);
    onDone(match !== 'no', value.trim());
  };
  const diff = useMemo(() => (dictation && locked && value ? wordDiff(value, q.answer) : null), [dictation, locked, value, q.answer]);
  const parts = q.fr ? q.fr.split('___') : null;

  return (
    <div className={`lt-type${result ? ` is-${result}` : ''}`}>
      {parts && (
        <p className="lt-fr" lang="fr">
          {parts[0]}
          <b className={`lt-gap${locked ? ' is-ok' : ' is-typing'}`}>{locked ? q.answer : value || ' '}</b>
          {parts[1]}
        </p>
      )}
      {(spell || clue) && <p className="lt-clue" lang="fr">{spell && !clue && <span>{t.noSoundSpell}</span>}<code>{clue ?? firstLetters(q.answer)}</code></p>}
      <form className="lt-type-row" onSubmit={e => { e.preventDefault(); submit(); }}>
        <input
          ref={input}
          className="lt-input"
          lang="fr"
          value={value}
          disabled={locked}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder={t.typeHere}
          aria-label={t.typeHere}
          onChange={e => { setValue(e.target.value); onDraft(e.target.value); }}
        />
        {!locked && <button type="submit" className="lt-btn" disabled={!value.trim()}><CheckOutlined />{t.check}</button>}
      </form>
      {!locked && <AccentKeys target={input} lang={lang} />}
      {locked && result === 'accents' && <p className="lt-accent-note">{t.accentsNote}</p>}
      {diff && result !== 'exact' && (
        <p className="lt-diff" lang="fr" aria-label={t.answerIs}>
          {diff.map((w, i) => <span key={i} className={w.ok ? 'is-ok' : 'is-no'}>{w.word}</span>)}
        </p>
      )}
    </div>
  );
}

// ── Pairs: tap a French word, then its partner ──

export function MatchPairs({ q, lang, locked, hinted, seed, onDone, onDraft }: PlayProps & { q: TowerMatch; onDraft: (s: string) => void }) {
  const t = TOWER[lang];
  const n = q.pairs.length;
  const left = useMemo(() => seededShuffle(q.pairs.map((_, i) => i), `${seed}-${q.id}-l`), [q, seed]);
  const right = useMemo(() => seededShuffle(q.pairs.map((_, i) => i), `${seed}-${q.id}-r`), [q, seed]);
  const [sel, setSel] = useState<{ side: 'l' | 'r'; i: number } | null>(null);
  const [made, setMade] = useState<number[]>([]);
  const [shake, setShake] = useState<{ l: number; r: number } | null>(null);
  const [slips, setSlips] = useState(0);
  const pictures = q.pairs.every(([, r]) => /^\p{Extended_Pictographic}/u.test(r));
  const done = useRef(false);

  const finish = (s: number) => {
    if (done.current) return;
    done.current = true;
    onDone(s <= 1, s === 0 ? '' : t.slips(s));
  };

  // The help makes one pair.
  useEffect(() => {
    if (!hinted || locked) return;
    const free = q.pairs.map((_, i) => i).find(i => !made.includes(i));
    if (free === undefined) return;
    const next = [...made, free];
    setMade(next);
    setSel(null);
    if (next.length === n) finish(slips);
    // Only when the help is used.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hinted]);

  const tap = (side: 'l' | 'r', i: number) => {
    if (locked || made.includes(i)) return;
    if (side === 'l' && hasRecording(q.pairs[i][0])) speak(q.pairs[i][0]);
    if (!sel || sel.side === side) { setSel({ side, i }); return; }
    const l = side === 'l' ? i : sel.i;
    const r = side === 'r' ? i : sel.i;
    setSel(null);
    if (l === r) {
      const next = [...made, l];
      setMade(next);
      chime('right');
      onDraft(`${next.length}/${n}`);
      if (next.length === n) finish(slips);
    } else {
      const s = slips + 1;
      setSlips(s);
      setShake({ l, r });
      chime('wrong');
      window.setTimeout(() => setShake(null), 450);
      onDraft(t.slips(s));
      // Two slips: the pair game is lost.
      if (s >= 2) finish(s);
    }
  };

  const card = (side: 'l' | 'r', i: number, k: number) => {
    const text = q.pairs[i][side === 'l' ? 0 : 1];
    const isMade = made.includes(i);
    const isSel = sel?.side === side && sel.i === i;
    const isShake = shake && (side === 'l' ? shake.l : shake.r) === i;
    const reveal = locked && !isMade;
    return (
      <motion.button
        key={`${side}${i}`}
        type="button"
        className={`lt-pair${isMade ? ' is-made' : ''}${isSel ? ' is-sel' : ''}${reveal ? ' is-reveal' : ''}${side === 'r' && pictures ? ' is-pic' : ''}`}
        style={isMade || reveal ? { ['--pair' as string]: `var(--pair-${i % 4})` } : undefined}
        disabled={locked || isMade}
        onClick={() => tap(side, i)}
        initial={{ opacity: 0, y: 8 }}
        animate={isShake ? { opacity: 1, y: 0, x: [0, -7, 7, -4, 4, 0] } : { opacity: 1, y: 0, scale: isMade ? [1, 1.06, 1] : 1 }}
        transition={{ delay: isShake || isMade ? 0 : 0.04 * k, duration: isShake ? 0.4 : 0.28 }}
        lang="fr"
      >
        {(isMade || reveal) && <i className="lt-pair-dot" aria-hidden>{i + 1}</i>}
        <span>{text}</span>
      </motion.button>
    );
  };

  return (
    <div className="lt-match">
      {!locked && <p className="lt-hintline">{t.matchHint} <b className="lt-slip-count">{slips > 0 ? t.slips(slips) : ''}</b></p>}
      <div className="lt-match-cols">
        <div className="lt-match-col">{left.map((i, k) => card('l', i, k))}</div>
        <div className="lt-match-col">{right.map((i, k) => card('r', i, k))}</div>
      </div>
    </div>
  );
}

// ── Quick sort: send each card left or right ──

export function QuickSort({ q, lang, locked, hinted, seed, onDone, onDraft }: PlayProps & { q: TowerSort; onDraft: (s: string) => void }) {
  const t = TOWER[lang];
  const deck = useMemo(() => seededShuffle(q.items.map((_, i) => i), `${seed}-${q.id}`), [q, seed]);
  const [pos, setPos] = useState(0);
  const [placed, setPlaced] = useState<{ i: number; side: 0 | 1; ok: boolean; auto?: boolean }[]>([]);
  const [fly, setFly] = useState<0 | 1>(0);
  const [flash, setFlash] = useState<'ok' | 'no' | null>(null);
  const done = useRef(false);

  const finish = (all: typeof placed) => {
    if (done.current) return;
    done.current = true;
    const slips = all.filter(p => !p.ok).length;
    onDone(slips <= 1, slips === 0 ? '' : t.slips(slips));
  };

  const send = (side: 0 | 1, auto = false) => {
    if (locked || done.current || pos >= deck.length) return;
    const i = deck[pos];
    const ok = q.items[i][1] === side;
    const all = [...placed, { i, side, ok, auto }];
    setFly(side);
    setPlaced(all);
    setPos(pos + 1);
    if (!auto) {
      setFlash(ok ? 'ok' : 'no');
      chime(ok ? 'right' : 'wrong');
      window.setTimeout(() => setFlash(null), 380);
    }
    const slips = all.filter(p => !p.ok).length;
    onDraft(slips ? t.slips(slips) : '');
    if (slips >= 2 || all.length === deck.length) finish(all);
  };

  // The help sorts the next two cards.
  useEffect(() => {
    if (!hinted || locked) return;
    let p = pos;
    const extra: typeof placed = [];
    for (let k = 0; k < 2 && p < deck.length; k++, p++) extra.push({ i: deck[p], side: q.items[deck[p]][1], ok: true, auto: true });
    const all = [...placed, ...extra];
    setPlaced(all);
    setPos(p);
    if (all.length === deck.length) finish(all);
    // Only when the help is used.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hinted]);

  useEffect(() => {
    if (locked) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); send(0); }
      if (e.key === 'ArrowRight') { e.preventDefault(); send(1); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const current = pos < deck.length && !locked ? deck[pos] : null;
  const bin = (side: 0 | 1) => (
    <div className={`lt-bin is-${side ? 'right' : 'left'}`}>
      <button type="button" className="lt-bin-head" disabled={locked || current === null} onClick={() => send(side)}>
        {side === 0 && <ArrowLeftOutlined aria-hidden />}
        <span lang="fr">{tx(q.bins[side], lang)}</span>
        {side === 1 && <ArrowRightOutlined aria-hidden />}
      </button>
      <ul className="lt-bin-list" lang="fr">
        {placed.filter(p => p.side === side).map(p => (
          <motion.li key={p.i} className={p.ok ? 'is-ok' : 'is-no'} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}>
            {p.ok ? <CheckOutlined aria-hidden /> : <CloseOutlined aria-hidden />} {q.items[p.i][0]}
          </motion.li>
        ))}
        {/* After the end: the cards that were missed or not reached, in their right place. */}
        {locked && [...placed.filter(p => !p.ok).map(p => p.i), ...deck.slice(pos)].filter(i => q.items[i][1] === side).map(i => <li key={`r${i}`} className="is-reveal">{q.items[i][0]}</li>)}
      </ul>
    </div>
  );

  return (
    <div className={`lt-sort${flash ? ` is-${flash}` : ''}`}>
      {!locked && <p className="lt-hintline">{t.sortHint}</p>}
      <div className="lt-sort-board">
        {bin(0)}
        <div className="lt-sort-deck" aria-live="polite">
          <AnimatePresence mode="popLayout" custom={fly}>
            {current !== null && (
              <motion.div
                key={current}
                className="lt-sort-card"
                lang="fr"
                custom={fly}
                initial={{ opacity: 0, y: 24, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                variants={{ out: (dir: 0 | 1) => ({ opacity: 0, x: dir ? 140 : -140, rotate: dir ? 12 : -12, transition: { duration: 0.25 } }) }}
                exit="out"
                drag="x"
                dragSnapToOrigin
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={(_, info) => { if (info.offset.x < -70) send(0); else if (info.offset.x > 70) send(1); }}
              >
                {q.items[current][0]}
              </motion.div>
            )}
          </AnimatePresence>
          {!locked && <span className="lt-sort-left">{t.sortLeft(deck.length - pos)}</span>}
        </div>
        {bin(1)}
      </div>
    </div>
  );
}

// ── Chat: a message thread, then the reply to choose ──

export function ChatThread({ q, lang, locked, picked }: { q: TowerMcq; lang: Lang; locked: boolean; picked: string | null }) {
  const t = TOWER[lang];
  const chat = q.chat!;
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (shown >= chat.lines.length) return;
    const id = window.setTimeout(() => setShown(s => s + 1), shown === 0 ? 450 : 1100);
    return () => window.clearTimeout(id);
  }, [shown, chat.lines.length]);
  const initials = chat.from.replace(/\(.*\)/, '').trim().split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  return (
    <div className="lt-chat" lang="fr">
      <header className="lt-chat-head">
        <span className="lt-chat-avatar" aria-hidden>{initials}</span>
        <b>{chat.from}</b>
      </header>
      <div className="lt-chat-body">
        {chat.lines.slice(0, shown).map((line, i) => (
          <motion.p key={i} className="lt-bubble is-them" initial={{ opacity: 0, y: 8, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}>{line}</motion.p>
        ))}
        {shown < chat.lines.length && (
          <p className="lt-bubble is-them is-typing" aria-label={`${chat.from} ${t.chatTyping}`}><i /><i /><i /></p>
        )}
        {locked && picked && (
          <motion.p className={`lt-bubble is-me${picked === q.options[0] ? ' is-ok' : ' is-no'}`} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <SendOutlined aria-hidden /> {picked}
          </motion.p>
        )}
      </div>
    </div>
  );
}
