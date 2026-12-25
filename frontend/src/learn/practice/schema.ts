// Structured data (schema.org) for the practice space: the reading library
// as a list of texts with its FAQ, each exercise as a LearningResource (free or
// Premium, from access/), breadcrumbs everywhere.
import { htmlLang } from '../../locale/core';
import { LEVEL_TITLE, ORG_REF, absUrl, crumbs, graph, pageList } from '../absUrl';
import { itemTier } from '../access';
import { imageUrl } from '../categories';
import { absoluteMediaUrl } from '../mediaUrl';
import { hubPath } from '../paths';
import type { Lang, Level } from '../types';
import { UI } from '../ui';
import { P } from './copy';
import { TEXTS, practicePath, readingPath, textPath } from './meta';

/** One exercise of the practice space, or a game: what its page says of it, never its content. */
export interface PracticeItem {
  /** As in access/: "text:<id>", "dialogue:<id>"… */
  itemKey: string;
  /** The name shown on the page. */
  title: string;
  description: string;
  path: string;
  /** "Reading passage", "Dictation"… (schema.org values are in English). */
  resourceType: string;
  /** "A1", or the levels it goes through. */
  levels: Level[];
  /** What it works on, in a few words. */
  teaches?: string;
  minutes?: number;
  /** Picture key. */
  image?: string;
  /** The list it belongs to. */
  list: { name: string; path: string };
}

// The recordings are not listed: they are not offered as files (useNarration.ts).
export function itemJsonLd(o: PracticeItem, lang: Lang) {
  const ui = UI[lang];
  const game = o.itemKey.startsWith('game:');
  return graph(
    {
      '@type': 'LearningResource',
      '@id': `${absUrl(o.path)}#resource`,
      name: o.title,
      description: o.description,
      url: absUrl(o.path),
      ...(o.image ? { image: absoluteMediaUrl(imageUrl(o.image)) } : {}),
      learningResourceType: o.resourceType,
      interactivityType: 'active',
      educationalLevel: o.levels.map(l => LEVEL_TITLE[l]).join(', '),
      inLanguage: 'fr',
      isAccessibleForFree: itemTier(o.itemKey) !== 'premium',
      ...(o.minutes ? { timeRequired: `PT${o.minutes}M` } : {}),
      ...(o.teaches ? { teaches: o.teaches } : {}),
      isPartOf: { '@type': 'CollectionPage', name: o.list.name, url: absUrl(o.list.path) },
      provider: ORG_REF,
    },
    crumbs([
      [ui.home, lang === 'fr' ? '/fr/' : '/'], [ui.learnHome, hubPath(lang)],
      ...(game ? [] : [[P[lang].crumb, practicePath(lang)] as [string, string]]),
      [o.list.name, o.list.path], [o.title, o.path],
    ]),
  );
}

/** A list of exercises: the practice space, or one of its libraries. */
export function practiceListJsonLd(o: { lang: Lang; path: string; name: string; description: string; items: { name: string; path: string }[]; trail: [string, string][]; faq?: [string, string][] }) {
  const ui = UI[o.lang];
  return graph(
    { '@type': 'CollectionPage', url: absUrl(o.path), name: o.name, description: o.description, inLanguage: htmlLang(o.lang) },
    pageList(o.items),
    ...(o.faq ? [{ '@type': 'FAQPage', inLanguage: htmlLang(o.lang), mainEntity: o.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] : []),
    crumbs([[ui.home, o.lang === 'fr' ? '/fr/' : '/'], [ui.learnHome, hubPath(o.lang)], ...o.trail]),
  );
}

export function libraryJsonLd(lang: Lang) {
  const c = P[lang].library;
  return practiceListJsonLd({
    lang, path: readingPath(lang), name: c.metaTitle, description: c.metaDescription, faq: c.faq,
    items: TEXTS.map(t => ({ name: t.title, path: textPath(t, lang) })),
    trail: [[P[lang].crumb, practicePath(lang)], [P[lang].text.eyebrow, readingPath(lang)]],
  });
}
