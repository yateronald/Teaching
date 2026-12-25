// A real exercise of the courses, playable on the home page: put the words in
// order to buy a croissant. Nothing is saved.
import React, { useLayoutEffect, useRef, useState } from 'react';
import type { Lang } from '../landingContent';
import { WORDS } from './homeContent';
import { wantsCalm } from './motion';
import bakery560 from '../../../assets/landing/home/bakery-560.webp';
import bakery900 from '../../../assets/landing/home/bakery-900.webp';

// The French being taught: the same in every language of the site.
const PIECES = ['Je', 'voudrais', 'un', 'croissant,', 's’il vous plaît.'];
const MIXED = [3, 0, 4, 2, 1];
const BRAVO = 'Parfait !';

export const WordOrder: React.FC<{ lang: Lang }> = ({ lang }) => {
  const c = WORDS[lang].online;
  const [placed, setPlaced] = useState<number[]>([]);
  const words = useRef(new Map<number, HTMLButtonElement>());
  const before = useRef<{ from: Map<number, DOMRect>; moved: number } | null>(null);

  const full = placed.length === PIECES.length;
  const right = full && placed.every((word, i) => word === i);

  const move = (word: number) => {
    before.current = { from: new Map([...words.current].map(([id, el]) => [id, el.getBoundingClientRect()])), moved: word };
    setPlaced(list => (list.includes(word) ? list.filter(w => w !== word) : [...list, word]));
  };

  // Each word slides from where it was to where it is now, and the one touched keeps the keyboard.
  useLayoutEffect(() => {
    const step = before.current;
    before.current = null;
    if (!step) return;
    words.current.get(step.moved)?.focus({ preventScroll: true });
    if (wantsCalm()) return;
    words.current.forEach((el, id) => {
      const from = step.from.get(id);
      const to = el.getBoundingClientRect();
      if (!from || typeof el.animate !== 'function') return;
      const x = from.left - to.left;
      const y = from.top - to.top;
      if (x || y) el.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }], { duration: id === step.moved ? 320 : 220, easing: 'cubic-bezier(.22, 1, .36, 1)' });
    });
  }, [placed]);

  const word = (id: number) => (
    <button key={id} type="button" className="hp-word" lang="fr" translate="no" disabled={right} onClick={() => move(id)}
      ref={el => { if (el) words.current.set(id, el); else words.current.delete(id); }}>
      {PIECES[id]}
    </button>
  );

  return (
    <div className="hp-try" data-state={right ? 'right' : full ? 'wrong' : undefined}>
      <div className="hp-try-picture"><img src={bakery900} srcSet={`${bakery560} 560w, ${bakery900} 900w`} sizes="(max-width: 940px) 92vw, 560px" width="900" height="502" alt={c.tryAlt} loading="lazy" decoding="async" /></div>
      <div className="hp-try-text">
        <h3>{c.tryTitle}</h3>
        <p>{c.tryHelp}</p>
        <div className="hp-slot" role="group" aria-label={c.trySlot}>{placed.map(word)}</div>
        <div className="hp-bank" role="group" aria-label={c.tryBank}>{MIXED.filter(id => !placed.includes(id)).map(word)}</div>
        <div className="hp-verdict">
          <p role="status">
            {!full && c.tryHint}
            {right && <><b lang="fr" translate="no">{BRAVO}</b> {c.good}</>}
            {full && !right && <><b>{c.almost}</b> {placed[0] === 0 ? c.almostOrder : c.almostStart}</>}
          </p>
          {full && <button type="button" onClick={() => setPlaced([])}>{right ? c.again : c.retry}</button>}
        </div>
      </div>
    </div>
  );
};
