// /learn/my-words/ and /fr/apprendre/mes-mots/: the learner's word deck and
// its review session (spaced repetition: each word comes back just before it
// would be forgotten).
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRightOutlined, CheckCircleFilled, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { AudioButton } from '../player/common';
import { accountPath } from '../account/paths';
import { ACCOUNT_COPY } from '../account/copy';
import { useAccount } from '../account/store';
import { habitPath, hubPath, progressPath } from '../paths';
import { useProgress } from '../progress';
import { Crumbs, LearnShell, useMounted } from '../shell';
import { UI } from '../ui';
import { loadWordTexts } from '../../locale/packs';
import type { Lang } from '../types';
import { habitsCopy } from './copy';
import { DAY_MS, dueQueue, isLearned, isMastered, liveWords, previewIntervals, wordKey, type Grade, type WordCard } from './model';
import { gradeWord, removeWord, saveWord, summarize, wordMeaning } from './store';
import { useStudyClock } from './useStudyClock';
import './habits.css';
import { ReviewSummary, ReviewTools } from '../workspace/Personal';
import { PageHead, ReviewTabs } from '../workspace/Page';
import { workspaceCopy } from '../workspace/copy';
import { PageSkeleton } from '../workspace/Skeleton';

const GRADES: Grade[] = ['again', 'hard', 'good', 'easy'];

function Session({ lang, queue, onEnd }: { lang: Lang; queue: string[]; onEnd: () => void }) {
  const t = habitsCopy(lang).words;
  const p = useProgress();
  const [order, setOrder] = useState<string[]>(queue);
  const [pos, setPos] = useState(0);
  const [shown, setShown] = useState(false);
  const [stats, setStats] = useState({ n: 0, ok: 0 });
  useStudyClock(pos < order.length);

  const key = order[pos];
  const card: WordCard | undefined = key ? p.words?.[key] : undefined;
  const intervals = useMemo(() => (card ? previewIntervals(card) : null), [card]);

  const grade = useCallback((g: Grade) => {
    if (!key) return;
    gradeWord(key, g);
    setStats(s => ({ n: s.n + 1, ok: s.ok + (g === 'again' ? 0 : 1) }));
    // A forgotten word comes back at the end of this session.
    if (g === 'again') setOrder(o => [...o, key]);
    setShown(false);
    setPos(x => x + 1);
  }, [key]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.repeat || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if ((e.key === ' ' || e.key === 'Enter') && e.target instanceof Element && e.target.closest('a,button')) return;
      if (!card) return;
      if (!shown && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); setShown(true); return; }
      if (shown && ['1', '2', '3', '4'].includes(e.key)) { e.preventDefault(); grade(GRADES[Number(e.key) - 1]); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [card, shown, grade]);

  if (!card) {
    return (
      <div className="hb-card hb-session-done">
        <CheckCircleFilled aria-hidden />
        <h2 className="hb-h2">{t.doneTitle}</h2>
        <p className="hb-sub">{t.doneText(stats.n, stats.ok)}</p>
        <div className="hb-share" style={{ justifyContent: 'center' }}>
          <button type="button" className="hb-btn hb-btn-primary" onClick={onEnd}>{t.back}</button>
          <Link to={progressPath(lang)} className="hb-btn hb-btn-ghost">{UI[lang].progress.title}</Link>
        </div>
      </div>
    );
  }

  const meaning = wordMeaning(card, lang);
  return (
    <div className="hb-session">
      <div className="hb-session-top">
        <button type="button" className="hb-btn hb-btn-ghost hb-btn-sm" onClick={onEnd}>{t.quit}</button>
        <div className="hb-session-bar" role="progressbar" aria-valuemin={0} aria-valuemax={order.length} aria-valuenow={pos}>
          <i style={{ width: `${Math.round((pos * 100) / Math.max(1, order.length))}%` }} />
        </div>
        <span className="hb-session-count">{t.progress(Math.min(pos + 1, order.length), order.length)}</span>
      </div>
      <div className="hb-flash" aria-live="polite">
        <p className="hb-flash-word" lang="fr">{card.w}</p>
        <div className="hb-flash-audio"><AudioButton text={card.w} lang={lang} /><AudioButton text={card.w} lang={lang} slow /></div>
        {shown ? (
          <>
            {meaning && <p className="hb-flash-meaning">{meaning}</p>}
            {card.x && <p className="hb-flash-ex" lang="fr">{card.x}</p>}
            {card.p && <p className="hb-flash-src">{t.fromLesson}: <Link to={card.p}>{card.p.split('/').filter(Boolean).slice(-1)[0]?.replace(/-/g, ' ')}</Link></p>}
          </>
        ) : (
          <div>
            <button type="button" className="hb-btn hb-btn-primary" onClick={() => setShown(true)} autoFocus>{t.reveal}</button>
            <p className="hb-note"><span className="hb-kbd">{t.revealKey}</span></p>
          </div>
        )}
      </div>
      {shown && intervals && (
        <>
          <p className="hb-sub" style={{ textAlign: 'center', marginTop: 14 }}>{t.howWell}</p>
          <div className="hb-grades">
            {GRADES.map((g, i) => (
              <button key={g} type="button" className={`hb-grade is-${g}`} onClick={() => grade(g)}>
                {t.grade[g]}
                <small>{t.interval(intervals[g])} · <span className="hb-kbd">{i + 1}</span></small>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function WordsPage({ lang }: { lang: Lang }) {
  const t = habitsCopy(lang).words;
  const account = useAccount();
  const mounted = useMounted();
  const p = useProgress();
  const { pathname } = useLocation();
  const [session, setSession] = useState<string[] | null>(null);
  const copy = workspaceCopy(lang);
  const [filter, setFilter] = useState('all');
  const [message, setMessage] = useState('');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(60);
  const [fr, setFr] = useState('');
  const [meaning, setMeaning] = useState('');
  const ready = mounted && account.status !== 'unknown';
  const signedIn = ready && !!account.user;
  const sum = summarize(p);
  const now = Date.now();
  const due = new Set(dueQueue(p.words, now, Infinity));
  const queue = Array.from(due).slice(0, 20);

  // Hindi and Punjabi readers: the meanings of their words.
  const [, setTexts] = useState(0);
  useEffect(() => {
    let on = true;
    void loadWordTexts(liveWords(p.words).map(([, c]) => c)).then(() => { if (on) setTexts(n => n + 1); });
    return () => { on = false; };
  }, [p.words]);

  const q = query.trim().toLowerCase();
  const list = liveWords(p.words)
      .filter(([, c]) => !q || c.w.toLowerCase().includes(q) || (c.e ?? '').toLowerCase().includes(q) || (c.f ?? '').toLowerCase().includes(q) || wordMeaning(c, lang).toLowerCase().includes(q))
      .sort((a, b) => (a[1].t === 0 ? 1 : 0) - (b[1].t === 0 ? 1 : 0) || a[1].d - b[1].d);
  const filtered = list.filter(([k, c]) => filter === 'all' || (filter === 'due' ? due.has(k)
    : filter === 'learned' ? isLearned(c) : isMastered(c)));

  const dueLabel = (k: string, c: WordCard) => {
    if (due.has(k)) return { cls: 'is-due', text: t.due };
    if (c.t === 0) return { cls: '', text: copy.fresh };
    if (isMastered(c)) return { cls: 'is-mastered', text: `★ ${t.next(Math.ceil((c.d - now) / DAY_MS))}` };
    return { cls: '', text: t.next(Math.ceil((c.d - now) / DAY_MS)) };
  };

  return (
    <LearnShell
      lang={lang}
      alternates={{ en: habitPath('words', 'en'), fr: habitPath('words', 'fr') }}
      seo={{ title: t.metaTitle, description: t.metaDesc, path: habitPath('words', lang), noindex: true }}
    >
      <section className={signedIn ? "ps-page" : "hb-page"}>
        <div className={signedIn ? "lp-wrap ws-section" : "lp-wrap"}>
          {signedIn ? <><PageHead title={copy.review} sub={copy.reviewSub} /><ReviewTabs lang={lang} active="words" /></> : <div className="hb-page-head">
            <Crumbs lang={lang} items={[[UI[lang].learnHome, hubPath(lang)], [UI[lang].progress.title, progressPath(lang)], [t.crumb]]} />
            <h1>{t.title}</h1>
            <p>{t.sub}</p>
          </div>}

          {!ready ? <PageSkeleton lang={lang} kind="words" title={false} /> : !signedIn ? (
            <div className="hb-card">
              <p className="hb-sub" style={{ marginTop: 0 }}>{t.signIn}</p>
              <div className="hb-share" style={{ marginTop: 12 }}>
                <Link to={accountPath('signIn', lang, pathname)} className="hb-btn hb-btn-primary">{ACCOUNT_COPY[lang].signIn}</Link>
                <Link to={accountPath('signUp', lang, pathname)} className="hb-btn hb-btn-ghost">{ACCOUNT_COPY[lang].signUp}</Link>
              </div>
            </div>
          ) : session ? (
            <Session lang={lang} queue={session} onEnd={() => setSession(null)} />
          ) : (
            <>
              <ReviewSummary kind="words" heading={queue.length || !sum.words ? copy.flashcards : t.nothingDue}
                detail={!sum.words ? t.empty : queue.length ? copy.wordHint : t.nothingDueSub}
                stats={[[t.stats.total, sum.words], [t.stats.due, due.size], [t.stats.learned, sum.learned]]}
                progress={{ label: t.stats.mastered, done: sum.mastered, total: sum.words }} note={copy.wordStates}>
                {queue.length > 0 ? (
                  <button type="button" className="hb-btn" onClick={() => setSession(queue)}>{t.start(queue.length)} <ArrowRightOutlined /></button>
                ) : <Link to={hubPath(lang)} className="hb-btn">{copy.resume} <ArrowRightOutlined /></Link>}
                <button type="button" className="ps-add-link" onClick={() => document.getElementById('ps-term')?.focus()}>
                  <PlusOutlined /> {t.add}
                </button>
              </ReviewSummary>
              <div className="hb-grid-2">
              <div>
                <ReviewTools filters={[[ 'all', copy.allItems, sum.words], ['due', t.stats.due, due.size],
                  ['learned', t.stats.learned, sum.learned], ['mastered', t.stats.mastered, sum.mastered]]}
                  active={filter} select={setFilter} query={query} onQuery={setQuery} placeholder={t.search} />
                {filtered.length === 0 ? (
                  <div className="hb-card"><p className="hb-sub" style={{ margin: 0 }}>{sum.words || query ? copy.noMatches : t.sub}</p></div>
                ) : (
                  <>
                    <ul className="hb-word-list">
                      {filtered.slice(0, limit).map(([k, c]) => {
                        const due = dueLabel(k, c);
                        return (
                          <li key={k}>
                            <div className="hb-word-main">
                              <strong lang="fr">{c.w}</strong>
                              <span>{wordMeaning(c, lang)}</span>
                            </div>
                            {/* Only words that have a recording can be heard: the button sits beside
                                the status, so a word without one leaves no hole in the row. */}
                            <span className="ps-pronounce"><AudioButton text={c.w} lang={lang} size="sm" label={`${copy.listen}: ${c.w}`} /></span>
                            <span className={`hb-word-due ${due.cls}`}>{due.text}</span>
                            <button
                              type="button"
                              className="hb-icon-btn"
                              aria-label={`${t.remove}: ${c.w}`}
                              title={t.remove}
                              onClick={() => { if (window.confirm(t.removeConfirm)) removeWord(k); }}
                            >
                              <DeleteOutlined />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                    {filtered.length > limit && (
                      <div className="hb-more"><button type="button" className="hb-btn hb-btn-ghost hb-btn-sm" onClick={() => setLimit(l => l + 120)}>+ {Math.min(120, filtered.length - limit)}</button></div>
                    )}
                  </>
                )}
              </div>
              <aside>
                <form
                  className="hb-card hb-add"
                  onSubmit={e => {
                    e.preventDefault();
                    if (!fr.trim()) return;
                    const existing = p.words?.[wordKey(fr.trim())];
                    if (existing && !existing.x0) {
                      setMessage(copy.duplicate);
                      return;
                    }
                    saveWord(lang === 'fr' ? { w: fr, f: meaning.trim() || undefined } : { w: fr, e: meaning.trim() || undefined });
                    setMessage(t.saved);
                    setFr('');
                    setMeaning('');
                    setFilter('all');
                    setQuery('');
                  }}
                >
                  <h2 className="hb-h2" style={{ fontSize: 17 }}><PlusOutlined aria-hidden /> {t.add}</h2>
                  <label>{t.addFr}<input className="hb-input" id="ps-term" lang="fr" value={fr} maxLength={80} onChange={e => { setFr(e.target.value); setMessage(''); }} required /></label>
                  <label>{t.addMeaning}<input className="hb-input" value={meaning} maxLength={120} onChange={e => setMeaning(e.target.value)} /></label>
                  <button type="submit" disabled={!fr.trim()} className="hb-btn hb-btn-primary hb-btn-sm">{t.addSave}</button>
                  {message && <span role="status">{message}</span>}
                </form>
              </aside>
              </div>
            </>
          )}
        </div>
      </section>
    </LearnShell>
  );
}
