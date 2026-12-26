// The way from a practice library to its exam series: one line above the list.
import { Link } from 'react-router-dom';
import { ArrowRightOutlined, FileDoneOutlined } from '@ant-design/icons';
import type { Lang } from '../../types';
import type { SkillId } from '../types';
import { SERIES_COPY } from './copy';
import { seriesListPath, seriesOf } from './meta';

export function SeriesStrip({ lang, skill }: { lang: Lang; skill: SkillId }) {
  const c = SERIES_COPY[lang];
  if (!seriesOf(skill).length) return null;
  return (
    <Link to={seriesListPath(skill, lang)} className="sx-strip">
      <FileDoneOutlined aria-hidden />
      <span><b>{c.list[skill].title}</b><span>{c.strip[skill]}</span></span>
      <em>{c.stripGo} <ArrowRightOutlined aria-hidden /></em>
    </Link>
  );
}
