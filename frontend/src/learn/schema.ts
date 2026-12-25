// Structured data (schema.org) for the learning space, built from the text the
// pages display: courses as Course items (free or Premium, from access/), lessons as LearningResource,
// lists of courses as lists of pages (each course is described on its own page), breadcrumbs everywhere.
import { htmlLang } from '../locale/core';
import { LEVEL_TITLE, ORG_REF, absUrl, crumbs, graph, pageList } from './absUrl';
import { CATEGORIES, categoryPath, imageUrl } from './categories';
import { COURSES, courseAbout, coursePath, coursesOf } from './catalog';
import { ALL_LIBRARY_COLLECTIONS, THEME_COLLECTIONS, type LibraryCollection } from './libraryCatalog';
import { absoluteMediaUrl } from './mediaUrl';
import { hubPath, lessonPath, libraryCollectionPath, libraryPath, placementPath } from './paths';
import { categorySeo, collectionSeo, isFreeCourse } from './seoText';
import { tx, type CategoryMeta, type CourseMeta, type Lang, type Lesson } from './types';
import { UI } from './ui';
import { courseTier, lessonTier } from './access';

/** The page itself: a list of courses, of lessons or of games. */
const collectionPage = (lang: Lang, path: string, name: string, description: string) => ({
  '@type': 'CollectionPage', '@id': `${absUrl(path)}#webpage`, url: absUrl(path), name, description, inLanguage: htmlLang(lang),
});

/** What opening a course takes: nothing, a free account, or a Premium plan (which opens every course: no price of its own). */
function offerOf(c: CourseMeta) {
  if (isFreeCourse(c)) return { '@type': 'Offer', category: 'Free', price: 0, priceCurrency: 'USD' };
  return { '@type': 'Offer', category: courseTier(c.id) === 'premium' ? 'Subscription' : 'Partially Free' };
}

function courseNode(c: CourseMeta, lang: Lang) {
  return {
    '@type': 'Course',
    '@id': `${absUrl(coursePath(c, lang))}#course`,
    name: tx(c.title, lang),
    description: tx(courseAbout(c).description, lang),
    url: absUrl(coursePath(c, lang)),
    image: absoluteMediaUrl(imageUrl(c.image)),
    provider: ORG_REF,
    // The course teaches French; its explanations are in the language of the page.
    inLanguage: 'fr',
    availableLanguage: [htmlLang(lang)],
    educationalLevel: c.levels.map(l => LEVEL_TITLE[l]).join(', '),
    teaches: courseAbout(c).outcomes.map(o => tx(o, lang)),
    // Free: every lesson opens to visitors or with a free account.
    isAccessibleForFree: isFreeCourse(c),
    offers: [offerOf(c)],
    hasCourseInstance: [{ '@type': 'CourseInstance', courseMode: 'Online', courseWorkload: `PT${c.minutes}M` }],
  };
}

export function hubJsonLd(lang: Lang) {
  const ui = UI[lang];
  return graph(
    { ...collectionPage(lang, hubPath(lang), ui.hub.metaTitle, ui.hub.metaDescription), about: ORG_REF },
    // The paths: each one lists its courses on its own page.
    pageList(CATEGORIES.map(c => ({ name: tx(c.name, lang), path: categoryPath(c, lang) }))),
    { '@type': 'FAQPage', inLanguage: htmlLang(lang), mainEntity: ui.hub.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    crumbs([[ui.home, lang === 'fr' ? '/fr/' : '/'], [ui.learnHome, hubPath(lang)]]),
  );
}

export function categoryJsonLd(cat: CategoryMeta, lang: Lang) {
  const ui = UI[lang];
  return graph(
    collectionPage(lang, categoryPath(cat, lang), tx(cat.name, lang), categorySeo(cat, lang).description),
    pageList(coursesOf(cat.id).map(c => ({ name: tx(c.title, lang), path: coursePath(c, lang) }))),
    crumbs([[ui.home, lang === 'fr' ? '/fr/' : '/'], [ui.learnHome, hubPath(lang)], [tx(cat.name, lang), categoryPath(cat, lang)]]),
  );
}

export function courseJsonLd(c: CourseMeta, lessons: Lesson[], lang: Lang) {
  const ui = UI[lang];
  const cat = CATEGORIES.find(x => x.id === c.category)!;
  return graph(
    {
      ...courseNode(c, lang),
      syllabusSections: lessons.map(l => ({ '@type': 'Syllabus', name: tx(l.title, lang), description: tx(l.summary, lang), timeRequired: `PT${l.minutes}M` })),
    },
    crumbs([[ui.home, lang === 'fr' ? '/fr/' : '/'], [ui.learnHome, hubPath(lang)], [tx(cat.name, lang), categoryPath(cat, lang)], [tx(c.title, lang), coursePath(c, lang)]]),
  );
}

export function lessonJsonLd(c: CourseMeta, lesson: Lesson, lang: Lang) {
  const ui = UI[lang];
  const cat = CATEGORIES.find(x => x.id === c.category)!;
  return graph(
    {
      '@type': 'LearningResource',
      '@id': `${absUrl(lessonPath(c, lesson, lang))}#lesson`,
      name: tx(lesson.title, lang),
      description: tx(lesson.summary, lang),
      url: absUrl(lessonPath(c, lesson, lang)),
      image: absoluteMediaUrl(imageUrl(c.image)),
      learningResourceType: 'Interactive lesson',
      interactivityType: 'active',
      educationalLevel: (lesson.level ? [lesson.level] : c.levels).map(l => LEVEL_TITLE[l]).join(', '),
      inLanguage: 'fr',
      isAccessibleForFree: lessonTier(c.id, lesson) !== 'premium',
      timeRequired: `PT${lesson.minutes}M`,
      teaches: lesson.objectives.map(o => tx(o, lang)),
      isPartOf: { '@type': 'CreativeWork', '@id': `${absUrl(coursePath(c, lang))}#course`, name: tx(c.title, lang), url: absUrl(coursePath(c, lang)) },
      provider: ORG_REF,
    },
    crumbs([[ui.home, lang === 'fr' ? '/fr/' : '/'], [ui.learnHome, hubPath(lang)], [tx(cat.name, lang), categoryPath(cat, lang)], [tx(c.title, lang), coursePath(c, lang)], [tx(lesson.title, lang), lessonPath(c, lesson, lang)]]),
  );
}

export function placementJsonLd(lang: Lang) {
  const ui = UI[lang];
  return graph(
    {
      '@type': 'Quiz',
      name: ui.placement.title,
      description: ui.placement.metaDescription,
      url: absUrl(placementPath(lang)),
      educationalLevel: 'CEFR A1–C1',
      inLanguage: 'fr',
      // The test itself is open to everybody, without an account.
      isAccessibleForFree: true,
      provider: ORG_REF,
    },
    crumbs([[ui.home, lang === 'fr' ? '/fr/' : '/'], [ui.learnHome, hubPath(lang)], [ui.placement.eyebrow, placementPath(lang)]]),
  );
}

/** A level page: the courses and lessons of one CEFR level (optionally one path). */
export function levelJsonLd(o: { lang: Lang; path: string; name: string; description: string; items: { name: string; path: string }[]; trail: [string, string][] }) {
  return graph(collectionPage(o.lang, o.path, o.name, o.description), pageList(o.items), crumbs(o.trail));
}

/** The games hub, with its list of games (a game page: practice/itemSeo.ts). */
export function gamesJsonLd(o: { lang: Lang; path: string; name: string; description: string; trail: [string, string][]; items: { name: string; path: string }[] }) {
  return graph(collectionPage(o.lang, o.path, o.name, o.description), pageList(o.items), crumbs(o.trail));
}

export function libraryJsonLd(lang: Lang) {
  const ui = UI[lang];
  const n = COURSES.length;
  const label = lang === 'fr' ? 'Bibliothèque de cours' : 'Course library';
  const desc = lang === 'fr'
    ? `Explorez nos ${n} cours de français par thème de vie réelle, compétence linguistique, examen ou parcours guidé.`
    : `Explore ${n} interactive French courses by real-life theme, language skill, exam target or guided study path.`;
  return graph(
    collectionPage(lang, libraryPath(lang), label, desc),
    pageList([...THEME_COLLECTIONS, ...ALL_LIBRARY_COLLECTIONS.filter(c => c.kind !== 'theme' && c.goalId !== 'exams')].map(col => ({ name: tx(col.name, lang), path: libraryCollectionPath(col, lang) }))),
    crumbs([[ui.home, lang === 'fr' ? '/fr/' : '/'], [ui.learnHome, hubPath(lang)], [label, libraryPath(lang)]]),
  );
}

export function libraryCollectionJsonLd(col: LibraryCollection, lang: Lang) {
  const ui = UI[lang];
  const libLabel = lang === 'fr' ? 'Bibliothèque' : 'Library';
  const title = tx(col.name, lang);
  return graph(
    collectionPage(lang, libraryCollectionPath(col, lang), title, collectionSeo(col, lang).description),
    pageList(col.courses.map(c => ({ name: tx(c.title, lang), path: coursePath(c, lang) }))),
    crumbs([
      [ui.home, lang === 'fr' ? '/fr/' : '/'],
      [ui.learnHome, hubPath(lang)],
      [libLabel, libraryPath(lang)],
      [title, libraryCollectionPath(col, lang)],
    ]),
  );
}
