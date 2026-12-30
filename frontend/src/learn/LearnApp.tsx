// The learning space, downloaded on demand: picks the page for the address.
import { lazy, Suspense } from 'react';
import { useLocation } from 'react-router-dom';
import { loadLessons, loadPlacement } from './content/registry';
import { coursesOnPage } from './content/onPage';
import { books, loadBooks } from './books/load';
import { resolveLearnPath } from './paths';
import type { Lang } from './types';

import HubPage from './pages/HubPage';
import MissingPage from './pages/MissingPage';
import LibraryPage from './pages/LibraryPage';
import LibraryCollectionPage from './pages/LibraryCollectionPage';
import CategoryPage from './pages/CategoryPage';
import LevelPage from './pages/LevelPage';
import CoursePage from './pages/CoursePage';
import LessonPage from './pages/LessonPage';
import FinalPage from './pages/FinalPage';
import ModuleAssessmentPage from './certificates/ModuleAssessmentPage';
import PathAssessmentPage from './certificates/PathAssessmentPage';
import PlacementPage from './pages/PlacementPage';
import ProgressPage from './pages/ProgressPage';
import GamesHubPage from './pages/GamesHubPage';
import GamePage from './pages/GamePage';
import ReadingLibraryPage from './practice/pages/ReadingLibraryPage';
import PracticeHubPage from './practice/pages/PracticeHubPage';
import ReadingTextPage from './practice/pages/ReadingTextPage';
import ReadingMissionPage from './practice/pages/ReadingMissionPage';
import ListeningLibraryPage from './practice/listening/ListeningLibraryPage';
import ListeningExercisePage from './practice/listening/ListeningExercisePage';
import EarCoursePage from './practice/ear/EarCoursePage';
import { loadEar } from './practice/ear/registry';
import DialoguePage from './practice/dialogues/DialoguePage';
import { loadDialogue } from './practice/dialogues/registry';
import DictationLibraryPage from './practice/dictation/DictationLibraryPage';
import DictationCoursePage from './practice/dictation/DictationCoursePage';
import DrillLibraryPage from './practice/drills/DrillLibraryPage';
import DrillPage from './practice/drills/DrillPage';
import SeriesListPage from './practice/exams/SeriesListPage';
import { drillPath } from './practice/drills/meta';
import { loadDrill } from './practice/drills/registry';
import { loadAdvanced } from './practice/listening/advanced';
import { loadText } from './practice/registry';
import { loadIntro, type IntroKind } from './practice/intro';
import { itemTier } from './access';
import AccountRoute from './account/AccountPages';
import { ItemGate } from './account/ItemGate';
import { tx } from './types';
import { textPath } from './practice/meta';
import { missionCoverKey, missionPath } from './practice/missions';
import { exercisePath, listeningCoverKey } from './practice/listening/catalog';
import { earPath } from './practice/ear/meta';
import { dialogueCoverKey, dialoguePath } from './practice/dialogues/meta';
import { dictationCoursePath } from './practice/dictation/catalog';
import { gamePath } from './games/meta';
import WordsPage from './habits/WordsPage';
import MistakesPage from './habits/MistakesPage';
import WelcomePage from './habits/WelcomePage';
import EmailPrefsPage from './habits/EmailPrefsPage';
import PointsPage from './points/PointsPage';
import { RewardFlash } from './points/RewardFlash';
import { HabitsBoot } from './habits/HabitsBoot';
import { ExamRoute } from './exam/PortalHandoff';
import SupportPage from './support/SupportPage';
import MeetingsPage from './meetings/MeetingsPage';
import FeedbackPage from './feedback/FeedbackPage';
import { useStudyClock } from './habits/useStudyClock';

const BooksPage = loadBooks && lazy(loadBooks);

/** Pages where time counts as study time (lessons count inside their player). */
const STUDY_ROUTES = new Set<string>([
  'game', 'text', 'reading-mission', 'listening-exercise', 'ear-course', 'dialogue', 'dictation-course',
  'placement', 'module-assessment', 'path-assessment', 'final',
]);

/** Both languages' addresses of an item. */
const both = <X,>(x: X, f: (x: X, l: Lang) => string) => ({ en: f(x, 'en'), fr: f(x, 'fr') });

export default function LearnApp({ lang }: { lang: Lang }) {
  const { pathname } = useLocation();
  const route = resolveLearnPath(pathname);
  useStudyClock(STUDY_ROUTES.has(route.type));
  return (
    <>
      <HabitsBoot lang={route.lang} />
      <RewardFlash lang={route.lang} />
      <LearnPage lang={lang} route={route} />
    </>
  );
}

function LearnPage({ lang, route }: { lang: Lang; route: ReturnType<typeof resolveLearnPath> }) {
  // Practice exercises and games outside the free modules need an account or Premium.
  const gate = (key: string, title: string, alternates: Record<Lang, string>, page: React.ReactNode, image?: string) => (
    <ItemGate key={key} lang={route.lang} itemKey={key} title={title} alternates={alternates} image={image}>{page}</ItemGate>
  );
  switch (route.type) {
    case 'account': return <AccountRoute lang={route.lang} page={route.page} />;
    case 'hub': return <HubPage lang={route.lang} />;
    case 'library': return <LibraryPage lang={route.lang} />;
    case 'library-collection': return <LibraryCollectionPage key={route.collection.id} lang={route.lang} collection={route.collection} />;
    case 'placement': return <PlacementPage lang={route.lang} />;
    case 'progress': return <ProgressPage lang={route.lang} />;
    case 'habit':
      switch (route.page) {
        case 'words': return <WordsPage lang={route.lang} />;
        case 'mistakes': return <MistakesPage lang={route.lang} />;
        case 'welcome': return <WelcomePage lang={route.lang} />;
        // 'conversation' (AI partner): disabled, see AI_PARTNER_ENABLED in paths.ts.
        case 'emails': return <EmailPrefsPage lang={route.lang} />;
        case 'points': return <PointsPage lang={route.lang} />;
        // A student whose exams the school set up is sent to the portal's Exam Preparation.
        case 'examPractice': return <ExamRoute lang={route.lang} page="examPractice" />;
        case 'examDashboard': return <ExamRoute lang={route.lang} page="examDashboard" />;
        case 'support': return <SupportPage lang={route.lang} />;
        case 'meetings': return <MeetingsPage lang={route.lang} />;
        case 'feedback': return <FeedbackPage lang={route.lang} />;
      }
      return <MissingPage lang={lang} />;
    case 'games': return <GamesHubPage lang={route.lang} />;
    case 'game': return gate(`game:${route.game.id}`, tx(route.game.title, route.lang), both(route.game, gamePath), <GamePage key={route.game.id} lang={route.lang} game={route.game} />, route.game.id === 'story' ? 'story-airport' : 'games-hero');
    case 'category': return <CategoryPage lang={route.lang} category={route.category} />;
    case 'level': return <LevelPage key={`${route.level}-${route.category?.id ?? 'all'}`} lang={route.lang} level={route.level} category={route.category} />;
    case 'course': return <CoursePage key={route.course.id} lang={route.lang} course={route.course} />;
    case 'lesson': return <LessonPage key={route.course.id} lang={route.lang} course={route.course} lessonSlug={route.lessonSlug} />;
    case 'final': return <FinalPage key={route.course.id} lang={route.lang} course={route.course} />;
    case 'module-assessment': return <ModuleAssessmentPage key={`${route.goal}-${route.level}-${route.moduleId}`} lang={route.lang} goal={route.goal} level={route.level} moduleId={route.moduleId} />;
    case 'path-assessment': return <PathAssessmentPage key={`${route.goal}-${route.level}`} lang={route.lang} goal={route.goal} level={route.level} />;
    case 'practice': return <PracticeHubPage lang={route.lang} />;
    case 'reading': return <ReadingLibraryPage lang={route.lang} />;
    case 'text': return gate(`text:${route.text.id}`, route.text.title, both(route.text, textPath), <ReadingTextPage key={route.text.id} lang={route.lang} meta={route.text} />, route.text.image);
    case 'reading-mission': return gate(`mission:${route.mission.id}`, tx(route.mission.title, route.lang), both(route.mission, missionPath), <ReadingMissionPage key={route.mission.id} lang={route.lang} mission={route.mission} />, missionCoverKey(route.mission));
    case 'listening': return <ListeningLibraryPage lang={route.lang} />;
    case 'listening-exercise': return gate(`doc:${route.exercise.id}`, tx(route.exercise.title, route.lang), both(route.exercise, exercisePath), <ListeningExercisePage key={route.exercise.id} lang={route.lang} exercise={route.exercise} />, listeningCoverKey(route.exercise));
    case 'ear-course': return gate(`ear:${route.ear.id}`, route.ear.title, both(route.ear, earPath), <EarCoursePage key={route.ear.id} lang={route.lang} meta={route.ear} />);
    case 'dialogue': return gate(`dialogue:${route.dialogue.id}`, route.dialogue.title, both(route.dialogue, dialoguePath), <DialoguePage key={route.dialogue.id} lang={route.lang} meta={route.dialogue} />, dialogueCoverKey(route.dialogue));
    case 'dictation': return <DictationLibraryPage lang={route.lang} />;
    case 'dictation-course': return gate(`dictation:${route.dictation.id}`, route.dictation.title, both(route.dictation, dictationCoursePath), <DictationCoursePage key={route.dictation.id} lang={route.lang} course={route.dictation} />, route.dictation.image);
    case 'drills': return <DrillLibraryPage key={route.skill} lang={route.lang} skill={route.skill} />;
    case 'drill': return gate(`drill:${route.drill.id}`, route.drill.title, both(route.drill, drillPath), <DrillPage key={route.drill.id} lang={route.lang} meta={route.drill} />, route.drill.image);
    case 'books': {
      const Page = books.Page ?? BooksPage;
      return Page ? <Suspense fallback={null}><Page lang={route.lang} slug={route.book} /></Suspense> : <MissingPage lang={lang} />;
    }
    case 'exam-series': return <SeriesListPage key={route.skill} lang={route.lang} skill={route.skill} />;
    default: return <MissingPage lang={lang} />;
  }
}

/** Whatever a page needs before it can be shown exactly as pre-rendered (hydration). */
export async function prepareForPath(pathname: string) {
  const route = resolveLearnPath(pathname);
  await Promise.all(coursesOnPage(route).map(id => loadLessons(id)));
  // A practice item: the exercise when it is open to everybody, else what its page says before it opens (ItemGate).
  const item = (kind: IntroKind, id: string, open: () => Promise<unknown>) => (itemTier(`${kind}:${id}`) === 'visitor' ? open() : loadIntro(kind, id));
  switch (route.type) {
    case 'placement': await loadPlacement(); break;
    case 'text': await item('text', route.text.id, () => loadText(route.text.id)); break;
    case 'ear-course': await item('ear', route.ear.id, () => loadEar(route.ear.id)); break;
    case 'drill': await item('drill', route.drill.id, () => loadDrill(route.drill.id)); break;
    case 'dialogue': await item('dialogue', route.dialogue.id, () => loadDialogue(route.dialogue.id, route.dialogue.theme)); break;
    case 'listening-exercise': await item('doc', route.exercise.id, async () => { if (route.exercise.lazy) await loadAdvanced(route.exercise.level); }); break;
    case 'dictation-course': await item('dictation', route.dictation.id, async () => {}); break;
    case 'books': if (loadBooks) books.Page = (await loadBooks()).default; break;
  }
}
