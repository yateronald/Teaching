// The window that asks for feedback, now and then (feedback/usePrompt.ts says
// when). A small panel in the corner of the page: it does not cover the page
// and does not take the keyboard away; it can be closed ("not now"), or refused
// for good ("do not ask again"). Stars first; a comment, a feature request or a
// course request for those who want to say more.
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CheckOutlined, CloseOutlined, LoadingOutlined } from '@ant-design/icons';
import type { Lang } from '../types';
import { DEFAULT_LIMITS, KINDS, sendFeedback, type FeedbackKind } from './api';
import { feedbackCopy, feedbackError } from './copy';
import { Stars } from './parts';
import type { PromptClose } from './usePrompt';
import './feedback.css';

export default function FeedbackPrompt({ lang, onClose }: { lang: Lang; onClose: (how: PromptClose) => void }) {
  const c = feedbackCopy(lang);
  const [kind, setKind] = useState<FeedbackKind>('feedback');
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const panel = useRef<HTMLElement>(null);

  // Escape closes it when the keyboard is in it (it never takes the keyboard by itself).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && panel.current?.contains(document.activeElement)) onClose('later');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  // After the thanks, it leaves by itself.
  useEffect(() => {
    if (!sent) return;
    const timer = window.setTimeout(() => onClose('done'), 2800);
    return () => window.clearTimeout(timer);
  }, [sent, onClose]);

  const ready = kind === 'feedback' ? rating > 0 : comment.trim().length >= DEFAULT_LIMITS.commentMin;
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy || !ready) return;
    setBusy(true);
    setError(null);
    try {
      await sendFeedback({ kind, rating: kind === 'feedback' ? rating : null, comment: comment.trim(), source: 'prompt', lang, page: window.location.pathname });
      setSent(true);
    } catch (err) {
      setError(feedbackError(c, err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <aside className="fb-ask" ref={panel} role="dialog" aria-modal="false" aria-labelledby="fb-ask-h" aria-describedby="fb-ask-p">
      <button type="button" className="fb-ask-x" aria-label={c.askClose} onClick={() => onClose(sent ? 'done' : 'later')}><CloseOutlined aria-hidden /></button>
      {sent ? (
        <div className="fb-ask-thanks" role="status">
          <h2 id="fb-ask-h"><CheckOutlined aria-hidden /> {c.askThanks}</h2>
          <p id="fb-ask-p">{c.askThanksText}</p>
        </div>
      ) : (
        <form onSubmit={submit} noValidate>
          <h2 id="fb-ask-h">{kind === 'feedback' ? c.askTitle : c.kinds[kind].label}</h2>
          <p id="fb-ask-p">{kind === 'feedback' ? c.askText : c.kinds[kind].question}</p>

          {kind === 'feedback' && <Stars value={rating} onChange={setRating} c={c} label={c.rating} />}
          {(kind !== 'feedback' || rating > 0) && (
            <div className="fb-ask-more">
              <label htmlFor="fb-ask-comment">
                {kind === 'feedback' ? <>{c.askMore} <em>({c.optional})</em></> : <span className="fb-sr">{c.kinds[kind].question}</span>}
              </label>
              <textarea id="fb-ask-comment" value={comment} rows={3} maxLength={DEFAULT_LIMITS.commentMax}
                placeholder={c.kinds[kind].placeholder} onChange={e => { setComment(e.target.value); if (error) setError(null); }} />
            </div>
          )}

          {error && <p className="fb-err is-box" role="alert">{error}</p>}
          <div className="fb-ask-actions">
            <button type="submit" className="ws-btn is-primary" disabled={busy || !ready}>
              {busy && <LoadingOutlined aria-hidden />} {busy ? c.sending : c.send}
            </button>
            <button type="button" className="ws-btn is-quiet" onClick={() => onClose('later')} disabled={busy}>{c.askLater}</button>
          </div>
          <p className="fb-ask-links">
            {KINDS.filter(k => k !== kind).map(k => (
              <button key={k} type="button" onClick={() => { setKind(k); setError(null); }}>{c.kinds[k].label}</button>
            ))}
            <button type="button" onClick={() => onClose('never')} disabled={busy}>{c.askNever}</button>
          </p>
        </form>
      )}
    </aside>
  );
}
