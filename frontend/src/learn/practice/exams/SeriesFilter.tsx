// The filter "Exam series" of the five practice libraries: its button in the bar of the
// library, and the list it opens in the place of the other activities.
import { FileDoneOutlined } from '@ant-design/icons';
import { PremiumInfoWidget } from '../../account/PremiumWidget';
import type { Lang } from '../../types';
import type { SkillId } from '../types';
import { SERIES_COPY } from './copy';
import { seriesCount } from './meta';
import { SeriesGroups } from './SeriesGroups';

export function SeriesFilterButton({ lang, skill, on, onSelect }: { lang: Lang; skill: SkillId; on: boolean; onSelect: () => void }) {
  return (
    <button type="button" className={`sx-filter${on ? ' is-on' : ''}`} aria-pressed={on} onClick={onSelect}>
      <FileDoneOutlined aria-hidden /> {SERIES_COPY[lang].crumb} <span>{seriesCount(skill)}</span>
    </button>
  );
}

/** The bar of the libraries that have one other kind of activity: dictation, grammar, vocabulary. */
export function SeriesFilterBar({ lang, skill, others, value, onChange }: {
  lang: Lang; skill: SkillId; others: number; value: 'all' | 'own' | 'series'; onChange: (next: 'all' | 'own' | 'series') => void;
}) {
  const c = SERIES_COPY[lang];
  return (
    <nav className="rxl-track-bar" aria-label={c.filterLabel}>
      <div className="lp-wrap rxl-track-bar-in">
        <button type="button" className={value === 'all' ? 'is-on' : ''} aria-pressed={value === 'all'} onClick={() => onChange('all')}>
          {c.filterAll} <span>{others + seriesCount(skill)}</span>
        </button>
        <button type="button" className={value === 'own' ? 'is-on' : ''} aria-pressed={value === 'own'} onClick={() => onChange('own')}>
          {skill === 'dictation' ? c.filterDictations : c.filterExercises} <span>{others}</span>
        </button>
        <SeriesFilterButton lang={lang} skill={skill} on={value === 'series'} onSelect={() => onChange('series')} />
      </div>
    </nav>
  );
}

export function SeriesSection({ lang, skill }: { lang: Lang; skill: SkillId }) {
  const s = SERIES_COPY[lang].list[skill];
  return (
    <section className="lp-wrap sx-in-library" aria-labelledby="sx-library-title">
      <header className="sx-list-head">
        <h2 id="sx-library-title">{s.title}</h2>
        <p>{s.intro}</p>
      </header>
      <SeriesGroups lang={lang} skill={skill} heading="h3" />
      <PremiumInfoWidget lang={lang} variant="banner" />
    </section>
  );
}
