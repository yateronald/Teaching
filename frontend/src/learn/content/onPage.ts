// The courses whose content a page shows before anything is clicked. Their files
// (and their Hindi or Punjabi texts) are there before the page is: the browser
// downloads them (LearnApp.tsx, prepareForPath) and the build reads them
// (entry-prerender.tsx), so both draw the same page.
import type { LearnRoute } from '../paths';
import { pathCourses } from '../catalog';
import { ladderCoursesFor } from '../pages/LevelPage';
import { hasCourseContent } from './registry';

export function coursesOnPage(route: LearnRoute): string[] {
  const ids = (() => {
    switch (route.type) {
      case 'course': case 'lesson': case 'final': return [route.course.id];
      // A path page features its first course, whose outcomes may live in that course's module.
      case 'category': return pathCourses(route.category.id).slice(0, 1).filter(c => !c.outcomes).map(c => c.id);
      // Level pages list the lesson of each levelled course at that level.
      case 'level': return ladderCoursesFor(route.level, route.category).map(c => c.id);
      default: return [];
    }
  })();
  return ids.filter(hasCourseContent);
}
