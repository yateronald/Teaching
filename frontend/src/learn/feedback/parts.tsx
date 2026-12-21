// The part the Feedback page and the window that asks for feedback share: the five stars.
import { useRef, useState, type KeyboardEvent } from 'react';
import { StarFilled, StarOutlined } from '@ant-design/icons';
import type { FeedbackCopy } from './copy';
import './feedback.css';

/**
 * Five stars to choose from: a group of radio buttons for the keyboard and for
 * screen readers (the arrows move, each star says "3 stars"), with the word of
 * the rating beside them.
 */
export function Stars({ value, onChange, c, label, invalid = false }: {
  value: number; onChange: (n: number) => void; c: FeedbackCopy; label: string; invalid?: boolean;
}) {
  const [hover, setHover] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const shown = hover || value;
  const move = (e: KeyboardEvent<HTMLButtonElement>) => {
    const step = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = Math.min(5, Math.max(1, (value || (step > 0 ? 0 : 2)) + step));
    onChange(next);
    buttons.current[next - 1]?.focus();
  };
  return (
    <div className={`fb-stars${invalid ? ' is-invalid' : ''}`}>
      <div role="radiogroup" aria-label={label} onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map(n => (
          <button key={n} type="button" role="radio" aria-checked={value === n} aria-label={c.stars(n)}
            ref={el => { buttons.current[n - 1] = el; }}
            tabIndex={value === n || (!value && n === 1) ? 0 : -1}
            className={n <= shown ? 'is-on' : undefined}
            onMouseEnter={() => setHover(n)} onClick={() => onChange(n)} onKeyDown={move}>
            {n <= shown ? <StarFilled aria-hidden /> : <StarOutlined aria-hidden />}
          </button>
        ))}
      </div>
      <span className="fb-stars-word" aria-live="polite">{shown ? c.ratingWords[shown - 1] : ''}</span>
    </div>
  );
}

/** Stars already given (read only). */
export function StarsShown({ value, c }: { value: number; c: FeedbackCopy }) {
  return (
    <span className="fb-stars-shown" role="img" aria-label={c.stars(value)}>
      {[1, 2, 3, 4, 5].map(n => (n <= value ? <StarFilled key={n} aria-hidden className="is-on" /> : <StarOutlined key={n} aria-hidden />))}
    </span>
  );
}
