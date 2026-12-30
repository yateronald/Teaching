// Addresses of the learning space, in the language of each page:
//   /learn/                                   /fr/apprendre/
//   /learn/french-grammar/                    /fr/apprendre/grammaire-francaise/
//   /learn/french-grammar/<course>/           (course page)
//   /learn/french-grammar/<course>/<lesson>/  (lesson)
//   /learn/french-level-test/                 /fr/apprendre/test-de-niveau/
//   /learn/my-progress/                       /fr/apprendre/ma-progression/
//   /learn/level/b2/                          /fr/apprendre/niveau/b2/
//   /learn/games/                             /fr/apprendre/jeux/
//   /learn/games/le-or-la/                    /fr/apprendre/jeux/le-ou-la/
//   /learn/tcf-canada/level-b2/               /fr/apprendre/tcf-canada/niveau-b2/
import { BOOKS_HOME, BOOKS_SLUG } from './books/menu';
import { BOOKS_SAMPLE } from './books/sample';
import { CATEGORIES, LEARN_BASE, categoryPath } from './categories';
import { COURSES, coursePath } from './catalog';
import { collectionBySlug, type LibraryCollection } from './libraryCatalog';
import { categoryLevels, LEVEL_SLUG, levelFromSlug } from './levels';
import { GAMES, GAMES_SLUG, type GameMeta } from './games/meta';
import { PRACTICE_SLUG, SKILLS, TEXTS, skillById } from './practice/meta';
import { MISSIONS, type ReadingMission } from './practice/missions';
import { LISTENING } from './practice/listening/catalog';
import type { ListeningExercise } from './practice/listening/types';
import { EAR, EAR_SLUG } from './practice/ear/meta';
import type { EarMeta } from './practice/ear/types';
import { DIALOGUES, DIALOGUE_SLUG } from './practice/dialogues/meta';
import type { DialogueMeta } from './practice/dialogues/types';
import { DICTATIONS } from './practice/dictation/catalog';
import type { DictationCourse } from './practice/dictation/types';
import { DRILLS } from './practice/drills/meta';
import type { DrillMeta, DrillSkill } from './practice/drills/types';
import { SERIES_SLUG } from './practice/exams/meta';
import type { SkillId, TextMeta } from './practice/types';
import type { CategoryMeta, CourseMeta, Lang, Lesson, Level } from './types';
import { accountPageOf, type AccountPage } from './account/paths';
import { HABIT_SLUG, PROGRESS_SLUG, habitPath, progressPath, type HabitPage } from './memberPaths';
import { STUDY_GOALS, type StudyGoalId } from './studyPath/types';

export { LEARN_BASE, categoryPath, coursePath };
export { HABIT_SLUG, PROGRESS_SLUG, habitPath, progressPath, type HabitPage };

export const PLACEMENT_SLUG: Record<Lang, string> = { en: 'french-level-test', fr: 'test-de-niveau' };
export const LIBRARY_SLUG: Record<Lang, string> = { en: 'library', fr: 'bibliotheque' };
/**
 * The AI conversation partner is disabled on the website (owner's decision,
 * 2026-12-02): no page, no dashboard tile, the server refuses it too
 * (AI_PARTNER_ENABLED in backend/services/learnConversation.js). To bring it
 * back, set both to true.
 */
export const AI_PARTNER_ENABLED: boolean = false;
export { BOOKS_SAMPLE };
export const booksPath = (lang: Lang, book?: string) => `${BOOKS_HOME[lang]}${book ? `${book}/` : ''}`;
/** « Book progress », beside the books. */
export const BOOK_PROGRESS_SLUG: Record<Lang, string> = { en: 'progress', fr: 'suivi' };
export const bookProgressPath = (lang: Lang) => booksPath(lang, BOOK_PROGRESS_SLUG[lang]);
/** The learner pages that exist right now. */
export const habitPages = () => (Object.keys(HABIT_SLUG) as HabitPage[]).filter(k => k !== 'conversation' || AI_PARTNER_ENABLED);

/** Link state: open the lesson player straight away (one click from a course to the exercise). */
export const AUTOSTART = { autostart: true } as const;
export const hasAutostart = (state: unknown) => !!(state as { autostart?: boolean } | null)?.autostart;

export const hubPath = (lang: Lang) => LEARN_BASE[lang];
export const placementPath = (lang: Lang) => `${LEARN_BASE[lang]}${PLACEMENT_SLUG[lang]}/`;
export const libraryPath = (lang: Lang) => `${LEARN_BASE[lang]}${LIBRARY_SLUG[lang]}/`;
export const libraryCollectionPath = (col: Pick<LibraryCollection, 'slug'>, lang: Lang) => `${libraryPath(lang)}${col.slug[lang]}/`;
export const lessonPath = (course: CourseMeta, lesson: Lesson, lang: Lang) => `${coursePath(course, lang)}${lesson.slug[lang]}/`;
/** The final assessment of a course has its own address. */
export const FINAL_SLUG: Record<Lang, string> = { en: 'final-assessment', fr: 'evaluation-finale' };
export const finalPath = (course: CourseMeta, lang: Lang) => `${coursePath(course, lang)}${FINAL_SLUG[lang]}/`;
export const PATH_ASSESSMENT_SLUG: Record<Lang, string> = { en: 'path-assessment', fr: 'evaluation-du-parcours' };
export const MODULE_ASSESSMENT_SLUG: Record<Lang, string> = { en: 'module-assessment', fr: 'evaluation-du-module' };
export const pathAssessmentPath = (goal: StudyGoalId, level: Level, lang: Lang) =>
  `${LEARN_BASE[lang]}${PATH_ASSESSMENT_SLUG[lang]}/${goal}/${level.toLowerCase()}/`;
export const moduleAssessmentPath = (goal: StudyGoalId, level: Level, moduleId: string, lang: Lang) =>
  `${LEARN_BASE[lang]}${MODULE_ASSESSMENT_SLUG[lang]}/${goal}/${level.toLowerCase()}/${encodeURIComponent(moduleId)}/`;

export type LearnRoute =
  | { type: 'hub'; lang: Lang }
  | { type: 'library'; lang: Lang }
  | { type: 'library-collection'; lang: Lang; collection: LibraryCollection }
  | { type: 'placement'; lang: Lang }
  | { type: 'progress'; lang: Lang }
  | { type: 'habit'; lang: Lang; page: HabitPage }
  | { type: 'category'; lang: Lang; category: CategoryMeta }
  | { type: 'level'; lang: Lang; level: Level; category?: CategoryMeta }
  | { type: 'games'; lang: Lang }
  | { type: 'game'; lang: Lang; game: GameMeta }
  | { type: 'course'; lang: Lang; category: CategoryMeta; course: CourseMeta }
  | { type: 'lesson'; lang: Lang; category: CategoryMeta; course: CourseMeta; lessonSlug: string }
  | { type: 'final'; lang: Lang; category: CategoryMeta; course: CourseMeta }
  | { type: 'module-assessment'; lang: Lang; goal: StudyGoalId; level: Level; moduleId: string }
  | { type: 'path-assessment'; lang: Lang; goal: StudyGoalId; level: Level }
  | { type: 'practice'; lang: Lang }
  | { type: 'reading'; lang: Lang }
  | { type: 'text'; lang: Lang; text: TextMeta }
  | { type: 'reading-mission'; lang: Lang; mission: ReadingMission }
  | { type: 'listening'; lang: Lang }
  | { type: 'listening-exercise'; lang: Lang; exercise: ListeningExercise }
  | { type: 'ear-course'; lang: Lang; ear: EarMeta }
  | { type: 'dialogue'; lang: Lang; dialogue: DialogueMeta }
  | { type: 'dictation'; lang: Lang }
  | { type: 'dictation-course'; lang: Lang; dictation: DictationCourse }
  | { type: 'drills'; lang: Lang; skill: DrillSkill }
  | { type: 'drill'; lang: Lang; drill: DrillMeta }
  | { type: 'exam-series'; lang: Lang; skill: SkillId }
  | { type: 'books'; lang: Lang; book?: string }
  | { type: 'account'; lang: Lang; page: AccountPage }
  | { type: 'none'; lang: Lang };

/** What an address of the learning space shows. Lessons are checked once their course is loaded. */
export function resolveLearnPath(pathname: string): LearnRoute {
  const lang: Lang = pathname.startsWith(LEARN_BASE.fr) || pathname === '/fr/apprendre' ? 'fr' : 'en';
  const rest = pathname.slice(LEARN_BASE[lang].length - 1).split('/').filter(Boolean);
  if (rest.length === 0) return { type: 'hub', lang };
  if (rest.length === 1 && rest[0] === PLACEMENT_SLUG[lang]) return { type: 'placement', lang };
  if (rest.length === 1 && rest[0] === PROGRESS_SLUG[lang]) return { type: 'progress', lang };
  if (BOOKS_SAMPLE && rest.length <= 2 && rest[0] === BOOKS_SLUG[lang]) return { type: 'books', lang, book: rest[1] };
  if (rest.length === 1) {
    const habit = habitPages().find(k => HABIT_SLUG[k][lang] === rest[0]);
    if (habit) return { type: 'habit', lang, page: habit };
  }
  if (rest[0] === MODULE_ASSESSMENT_SLUG[lang]) {
    const goal = STUDY_GOALS.find(id => id === rest[1]);
    const level = rest.length === 4 ? levelFromSlug(rest[2]) : undefined;
    const rawId = rest.length === 4 ? rest[3] : '';
    let moduleId = rawId;
    try { moduleId = decodeURIComponent(rawId); } catch { moduleId = rawId; }
    return goal && level && moduleId ? { type: 'module-assessment', lang, goal, level, moduleId } : { type: 'none', lang };
  }
  if (rest[0] === PATH_ASSESSMENT_SLUG[lang]) {
    const goal = STUDY_GOALS.find(id => id === rest[1]);
    const level = rest.length === 3 ? levelFromSlug(rest[2]) : undefined;
    return goal && level ? { type: 'path-assessment', lang, goal, level } : { type: 'none', lang };
  }
  if (rest[0] === LIBRARY_SLUG[lang]) {
    if (rest.length === 1) return { type: 'library', lang };
    const collection = rest.length === 2 ? collectionBySlug(rest[1], lang) : undefined;
    return collection ? { type: 'library-collection', lang, collection } : { type: 'none', lang };
  }
  const accountPage = rest.length === 1 ? accountPageOf(rest[0], lang) : null;
  if (accountPage) return { type: 'account', lang, page: accountPage };
  if (rest[0] === GAMES_SLUG[lang]) {
    if (rest.length === 1) return { type: 'games', lang };
    const game = rest.length === 2 ? GAMES.find(x => x.slug[lang] === rest[1]) : undefined;
    return game ? { type: 'game', lang, game } : { type: 'none', lang };
  }
  // Each practice library has its own routes and exercise format.
  if (rest[0] === PRACTICE_SLUG[lang]) {
    if (rest.length === 1) return { type: 'practice', lang };
    // Exam series: /learn/practice/<skill>/exams/ (the series itself is ?series=<id>)
    if (rest.length === 3 && rest[2] === SERIES_SLUG[lang]) {
      const area = SKILLS.find(s => s.slug[lang] === rest[1]);
      return area ? { type: 'exam-series', lang, skill: area.id } : { type: 'none', lang };
    }
    if (rest[1] === skillById('listening').slug[lang]) {
      if (rest.length === 2) return { type: 'listening', lang };
      // Ear training: /learn/practice/listening/ear-training/<id>/
      if (rest[2] === EAR_SLUG[lang]) {
        const course = rest.length === 4 ? EAR.find(e => e.id === rest[3]) : undefined;
        return course ? { type: 'ear-course', lang, ear: course } : { type: 'none', lang };
      }
      // Everyday dialogues: /learn/practice/listening/dialogues/<id>/
      if (rest[2] === DIALOGUE_SLUG[lang]) {
        const dialogue = rest.length === 4 ? DIALOGUES.find(d => d.id === rest[3]) : undefined;
        return dialogue ? { type: 'dialogue', lang, dialogue } : { type: 'none', lang };
      }
      const exercise = rest.length === 3 ? LISTENING.find(item => item.id === rest[2]) : undefined;
      return exercise ? { type: 'listening-exercise', lang, exercise } : { type: 'none', lang };
    }
    if (rest[1] === skillById('dictation').slug[lang]) {
      if (rest.length === 2) return { type: 'dictation', lang };
      const dictation = rest.length === 3 ? DICTATIONS.find(d => d.slug === rest[2]) : undefined;
      return dictation ? { type: 'dictation-course', lang, dictation } : { type: 'none', lang };
    }
    // Grammar and vocabulary: /learn/practice/grammar/<id>/
    const skill = (['grammar', 'vocabulary'] as const).find(id => rest[1] === skillById(id).slug[lang]);
    if (skill) {
      if (rest.length === 2) return { type: 'drills', lang, skill };
      const drill = rest.length === 3 ? DRILLS.find(d => d.skill === skill && d.id === rest[2]) : undefined;
      return drill ? { type: 'drill', lang, drill } : { type: 'none', lang };
    }
    if (rest[1] !== skillById('reading').slug[lang]) return { type: 'none', lang };
    if (rest.length === 2) return { type: 'reading', lang };
    if (rest[2] === 'mission' && rest.length === 4) {
      const mission = MISSIONS.find(m => m.id === rest[3]);
      return mission ? { type: 'reading-mission', lang, mission } : { type: 'none', lang };
    }
    const text = rest.length === 3 ? TEXTS.find(t => t.slug === rest[2]) : undefined;
    return text ? { type: 'text', lang, text } : { type: 'none', lang };
  }
  if (rest[0] === LEVEL_SLUG[lang]) {
    const level = rest.length === 2 ? levelFromSlug(rest[1]) : undefined;
    return level ? { type: 'level', lang, level } : { type: 'none', lang };
  }
  const category = CATEGORIES.find(c => c.slug[lang] === rest[0]);
  if (!category) return { type: 'none', lang };
  if (rest.length === 1) return { type: 'category', lang, category };
  if (rest.length === 2 && rest[1].startsWith(`${LEVEL_SLUG[lang]}-`)) {
    const level = levelFromSlug(rest[1].slice(LEVEL_SLUG[lang].length + 1));
    return level && categoryLevels(category).includes(level) ? { type: 'level', lang, level, category } : { type: 'none', lang };
  }
  const course = COURSES.find(c => c.category === category.id && c.slug[lang] === rest[1]);
  if (!course) return { type: 'none', lang };
  if (rest.length === 2) return { type: 'course', lang, category, course };
  if (rest.length === 3 && rest[2] === FINAL_SLUG[lang] && !course.ladder) return { type: 'final', lang, category, course };
  if (rest.length === 3) return { type: 'lesson', lang, category, course, lessonSlug: rest[2] };
  return { type: 'none', lang };
}

