// /learn/practice/<skill>/exams/: the exam series of a skill, by exam. ?series=<id> opens one
// of them (its page is only for the browser: the pre-rendered page is always the list).
import { useSearchParams } from 'react-router-dom';
import { imageUrl } from '../../categories';
import { PremiumInfoWidget } from '../../account/PremiumWidget';
import { absoluteMediaUrl } from '../../mediaUrl';
import { hubPath } from '../../paths';
import { Crumbs, LearnShell, useMounted } from '../../shell';
import { tx, type Lang } from '../../types';
import { UI } from '../../ui';
import { P } from '../copy';
import { SKILLS, practicePath, skillPath } from '../meta';
import { SkillTabs } from '../parts';
import { practiceListJsonLd } from '../schema';
import type { SkillId } from '../types';
import { SERIES_COPY } from './copy';
import { coverKey, seriesById, seriesListPath, seriesOf, seriesPath } from './meta';
import { seriesTitle } from './names';
import { SeriesGroups } from './SeriesGroups';
import { SeriesPage } from './SeriesPage';
import '../practice.css';
import '../drills/drills.css';
import './exams.css';

export default function SeriesListPage({ lang, skill }: { lang: Lang; skill: SkillId }) {
  const c = SERIES_COPY[lang];
  const s = c.list[skill];
  const [params] = useSearchParams();
  const mounted = useMounted();
  const all = seriesOf(skill);
  const chosen = mounted ? seriesById(params.get('series')) : undefined;
  if (chosen && chosen.skill === skill) return <SeriesPage key={chosen.id} lang={lang} meta={chosen} />;

  const area = SKILLS.find(x => x.id === skill)!;
  const href = seriesListPath(skill, lang);
  const jsonLd = practiceListJsonLd({
    lang, path: href, name: s.title, description: s.metaDescription, items: all.map(x => ({ name: seriesTitle(x, lang), path: seriesPath(x, lang) })),
    trail: [[P[lang].crumb, practicePath(lang)], [tx(area.name, lang), skillPath(area, lang)], [c.crumb, href]],
  });
  return (
    <LearnShell lang={lang} alternates={{ en: seriesListPath(skill, 'en'), fr: seriesListPath(skill, 'fr') }}
      seo={{ title: s.metaTitle, description: s.metaDescription, path: href, jsonLd, ...(all[0] ? { image: absoluteMediaUrl(imageUrl(coverKey(all[0]))) } : {}) }}>
      <div className="sx-list">
        <div className="lp-wrap">
          <div className="rx-hero-bar">
            <Crumbs lang={lang} items={[[UI[lang].learnHome, hubPath(lang)], [P[lang].crumb, practicePath(lang)], [tx(area.name, lang), skillPath(area, lang)], [c.crumb]]} />
            <SkillTabs lang={lang} active={skill} />
          </div>
          <header className="sx-list-head">
            <h1>{s.title}</h1>
            <p>{s.intro}</p>
          </header>
          <SeriesGroups lang={lang} skill={skill} />
          <PremiumInfoWidget lang={lang} variant="banner" />
        </div>
      </div>
    </LearnShell>
  );
}
