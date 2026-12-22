// The learning space, downloaded on demand: picks the page for the address.
import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import NotFound from '../components/Landing/NotFound';
import { hasCourseContent, loadLessons, loadPlacement } from './content/registry';
import { resolveLearnPath } from './paths';
import { pathCourses } from './catalog';
import type { Lang } from './types';

/**
 * The "page not found" screen has no learning frame (shell.tsx), which is what
 * shows a learning page again on a device where someone signed in (index.html
 * hides it until the account is known): it is shown at once.
 */
function Missing({ lang }: { lang: Lang }) {
  useLayoutEffect(() => { document.documentElement.classList.remove('member-wait'); }, []);
  return <NotFound lang={lang} />;
}
import HubPage from './pages/HubPage';
import LibraryPage from './pages/LibraryPage';
import LibraryCollectionPage from './pages/LibraryCollectionPage';
import CategoryPage from './pages/CategoryPage';
import LevelPage, { ladderCoursesFor } from './pages/LevelPage';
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
import { drillPath } from './practice/drills/meta';
import { loadDrill } from './practice/drills/registry';
import { loadAdvanced } from './practice/listening/advanced';
import { loadText } from './practice/registry';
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
      return <Missing lang={lang} />;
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
    default: return <Missing lang={lang} />;
  }
}

/** Whatever a page needs before it can be shown exactly as pre-rendered (hydration). */
export async function prepareForPath(pathname: string) {
  const route = resolveLearnPath(pathname);
  if ((route.type === 'course' || route.type === 'lesson' || route.type === 'final') && hasCourseContent(route.course.id)) await loadLessons(route.course.id);
  if (route.type === 'placement') await loadPlacement();
  // A path page features its first course, whose outcomes may live in that course's module.
  if (route.type === 'category') {
    const first = pathCourses(route.category.id)[0];
    if (first && !first.outcomes && hasCourseContent(first.id)) await loadLessons(first.id);
  }
  if (route.type === 'text' && itemTier(`text:${route.text.id}`) === 'visitor') await loadText(route.text.id);
  if (route.type === 'ear-course' && itemTier(`ear:${route.ear.id}`) === 'visitor') await loadEar(route.ear.id);
  if (route.type === 'drill' && itemTier(`drill:${route.drill.id}`) === 'visitor') await loadDrill(route.drill.id);
  if (route.type === 'dialogue' && itemTier(`dialogue:${route.dialogue.id}`) === 'visitor') await loadDialogue(route.dialogue.id, route.dialogue.theme);
  if (route.type === 'listening-exercise' && route.exercise.lazy && itemTier(`doc:${route.exercise.id}`) === 'visitor') await loadAdvanced(route.exercise.level);
  // Level pages list the lesson of each levelled course at that level.
  if (route.type === 'level') await Promise.all(ladderCoursesFor(route.level, route.category).map(c => loadLessons(c.id)));
}
