// Build time only (entry-prerender.tsx): the files the text of a page comes from.
// The sitemap dates each page by them (scripts/sitemap-dates.mjs): only what this
// page says, not the lists and screens shared by thousands of pages, which would
// make every page look new each time one of them changes.
import { COURSES } from './learn/catalog';
import { ladderCoursesFor } from './learn/pages/LevelPage';
import { resolveLearnPath } from './learn/paths';
import type { CourseMeta } from './learn/types';
import type { PublicPage } from './components/Landing/sitePages';

/** Every kind but `page` also has a day before which none of its pages can be dated (sitemap-dates.mjs, REWRITTEN). */
export interface PageSources { kind: 'page' | 'course' | 'category' | 'level' | 'list' | 'lesson' | 'item'; files: string[] }

const LEARN = 'src/learn';
const PRACTICE = `${LEARN}/practice`;
const LANDING = 'src/components/Landing';
const content = (courses: CourseMeta[]) => courses.map(c => `${LEARN}/content/courses/${c.id}.ts`);
const CATALOG = ['catalog', 'catalogExtra', 'categories'].map(f => `${LEARN}/${f}.ts`);
const page = (...files: string[]): PageSources => ({ kind: 'page', files });
const list = (...files: string[]): PageSources => ({ kind: 'list', files });
const item = (...files: string[]): PageSources => ({ kind: 'item', files: files.map(f => `${PRACTICE}/${f}.ts`) });

function learnSources(path: string): PageSources {
  const route = resolveLearnPath(path);
  switch (route.type) {
    case 'lesson': return { kind: 'lesson', files: content([route.course]) };
    case 'course': case 'final': return { kind: 'course', files: content([route.course]) };
    // A path, a level: as recent as the latest course they list.
    case 'category': return { kind: 'category', files: content(COURSES.filter(c => c.category === route.category.id)) };
    case 'level': return { kind: 'level', files: content(route.category
      ? COURSES.filter(c => c.category === route.category!.id && c.levels.includes(route.level))
      : ladderCoursesFor(route.level)) };
    case 'games': case 'game': return page(`${LEARN}/games/meta.ts`);
    case 'placement': return page(`${LEARN}/content/placement.ts`, `${LEARN}/pages/PlacementPage.tsx`);
    case 'library-collection': case 'library': return page(...CATALOG, `${LEARN}/libraryCatalog.ts`);
    case 'practice': case 'reading': return list(`${PRACTICE}/meta.ts`);
    case 'listening': return list(`${PRACTICE}/listening/catalog.ts`, `${PRACTICE}/ear/meta.ts`, `${PRACTICE}/dialogues/meta.ts`);
    case 'dictation': return list(`${PRACTICE}/dictation/catalog.ts`);
    case 'drills': return list(`${PRACTICE}/drills/meta.ts`);
    case 'books': return page(`${LEARN}/books/catalog.ts`, `${LEARN}/books/descriptions.ts`);
    case 'text': return item(`texts/${route.text.id}`);
    case 'ear-course': return item(`ear/courses/${route.ear.id}`);
    case 'dialogue': return item(`dialogues/content/${route.dialogue.theme}`);
    case 'drill': return item(`drills/content/${route.drill.id}`);
    case 'dictation-course': {
      const level = route.dictation.level;
      return item(...['', 'Batch3', ...(level.startsWith('C') ? [] : ['Extra'])].map(part => `dictation/data${level}${part}`));
    }
    case 'listening-exercise': {
      const level = route.exercise.level.toLowerCase();
      return item(`listening/${level}`, level.startsWith('c') ? 'listening/advanced-meta' : 'listening/series2');
    }
    default: return page(...CATALOG);
  }
}

export function sourcesOf(p: Pick<PublicPage, 'path' | 'topic' | 'offers' | 'examSimulator' | 'legal'>): PageSources {
  if (/^\/(learn|fr\/apprendre)\//.test(p.path)) return learnSources(p.path);
  if (p.topic) return page(`${LANDING}/topicContent.ts`);
  if (p.offers) return page('src/promo/OffersPage.tsx', 'src/promo/copy.ts');
  if (p.examSimulator) return page(`${LANDING}/examSimulatorContent.ts`, `${LANDING}/ExamSimulatorPage.tsx`);
  if (p.legal) return page('src/legal/content.ts');
  return page(`${LANDING}/LandingPage.tsx`, `${LANDING}/landingContent.ts`, `${LANDING}/home/homeContent.ts`, `${LANDING}/home/facts.ts`);
}
