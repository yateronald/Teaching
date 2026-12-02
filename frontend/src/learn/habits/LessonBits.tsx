// Small pieces of the lesson page: the star that saves a word to "My words",
// and the note at the end of a lesson (new words to review, mistakes to fix).
import { Link } from 'react-router-dom';
import { BookOutlined, StarFilled, StarOutlined, ToolOutlined } from '@ant-design/icons';
import { useAccount } from '../account/store';
import { habitPath } from '../paths';
import { useProgress } from '../progress';
import type { Lang } from '../types';
import { habitsCopy } from './copy';
import { hasWord, removeWord, saveWord } from './store';
import { wordKey } from './model';
import './habits.css';

export function SaveWordButton({ lang, w, e, f, s, p }: { lang: Lang; w: string; e?: string; f?: string; s?: string; p?: string }) {
  const t = habitsCopy(lang).words;
  const account = useAccount();
  const progress = useProgress();
  if (!account.user) return null;
  const on = hasWord(progress, w);
  return (
    <button
      type="button"
      className={`hb-save${on ? ' is-on' : ''}`}
      aria-pressed={on}
      aria-label={`${on ? t.saved : t.save}: ${w}`}
      title={on ? t.saved : t.save}
      onClick={() => (on ? removeWord(wordKey(w)) : saveWord({ w, e, f, s, p }))}
    >
      {on ? <StarFilled /> : <StarOutlined />}
    </button>
  );
}

export function LessonEndNote({ lang, words, mistakes }: { lang: Lang; words: number; mistakes: number }) {
  const t = habitsCopy(lang);
  if (!words && !mistakes) return null;
  return (
    <div className="hb-endnote" role="status">
      {words > 0 && (
        <span><BookOutlined aria-hidden /> {t.words.newWords(words)} · <Link to={habitPath('words', lang)}>{t.words.openReview}</Link></span>
      )}
      {mistakes > 0 && (
        <span><ToolOutlined aria-hidden /> <Link to={habitPath('mistakes', lang)}>{t.today.mistakesOpen(mistakes)}</Link></span>
      )}
    </div>
  );
}
