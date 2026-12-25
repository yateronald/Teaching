// Where the learner stands in a study path: what is done, which module is next,
// which ones are open. The same answer on the Learn page and in the path window.
// The server says which module quizzes are passed and which modules are unlocked.
import { useMemo } from 'react';
import { useAccount } from '../account/store';
import type { ModuleMasteryEntry } from '../certificates/model';
import { usePathMastery } from '../certificates/usePathMastery';
import type { Lang } from '../types';
import { getStepCompletion, useActivitySnapshot } from './activityStore';
import type { StudyPlan } from './types';

export function usePathProgress(plan: StudyPlan, lang: Lang, mounted: boolean) {
  const account = useAccount();
  const signedIn = mounted && account.status === 'ready' && !!account.user;
  const snap = useActivitySnapshot();
  const mastery = usePathMastery(plan.goal, plan.level);

  const masteryById = useMemo(() => {
    const map = new Map<string, ModuleMasteryEntry>();
    for (const m of mastery.status?.modules ?? []) map.set(m.id, m);
    return map;
  }, [mastery.status]);

  // Live completion + module quizzes (SSR renders 0 completed cleanly)
  const evaluated = useMemo(() => {
    let completedSteps = 0;

    const modules = plan.modules.map((mod, mIdx) => {
      const mMastery = signedIn ? masteryById.get(mod.id) : undefined;
      const steps = mod.steps.map(step => {
        const comp = signedIn ? getStepCompletion(step, snap, lang) : { done: false, started: false };
        if (comp.done) completedSteps++;
        return { step, comp };
      });
      const doneInMod = steps.filter(x => x.comp.done).length;
      const startedInMod = steps.some(x => x.comp.started);
      const isComplete = steps.length > 0 && doneInMod === steps.length;
      const modQuizPassed = Boolean(mMastery?.passed);
      // Without an answer of the server, only the first module is open.
      const unlocked = mIdx === 0 || (signedIn
        && (mMastery ? mMastery.unlocked : Boolean(masteryById.get(plan.modules[mIdx - 1].id)?.passed)));
      return { mod, steps, doneInMod, startedInMod, isComplete, mMastery, modQuizPassed, unlocked };
    });

    return { modules, completedSteps };
  }, [plan, snap, lang, signedIn, masteryById]);

  const failed = signedIn && !mastery.status && mastery.error;
  // The module to do now: the first one whose quiz is not passed.
  const active = evaluated.modules.find(m => !m.modQuizPassed) ?? evaluated.modules.find(m => !m.isComplete);

  return {
    signedIn,
    snap,
    mastery,
    failed,
    /** Nothing is shown as locked or passed before the server has answered. */
    waiting: (account.status === 'unknown' && account.mode === null) || (signedIn && !mastery.status && !failed),
    evaluated,
    active,
    /** In the module to do now; none when only its quiz is left. */
    nextStep: active?.steps.find(x => !x.comp.done)?.step,
    modPassPct: mastery.status?.modulePassPercent ?? account.modulePassPercent,
    finalPassPct: mastery.status?.finalPassPercent ?? account.finalPassPercent,
    certsEnabled: mastery.status?.certificatesEnabled ?? account.certificatesEnabled,
  };
}

export type PathProgress = ReturnType<typeof usePathProgress>;
export type ModuleState = PathProgress['evaluated']['modules'][number];
