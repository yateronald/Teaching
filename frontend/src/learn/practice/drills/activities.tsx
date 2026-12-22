// Every exercise of the grammar and vocabulary practice, by kind. Four come from the
// lessons (choose, build, match, sort); the others are made for this space.
import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from 'react';
import { Mcq } from '../../player/stepsBasic';
import { Categorize, Match, Order } from '../../player/stepsBuild';
import type { StepHandle } from '../../player/stepTypes';
import { tx, type CategorizeStep, type MatchStep, type McqStep, type OrderStep } from '../../types';
import { Flash, Odd, Place, Rank, Talk } from './activitiesPlay';
import { Cloze, Hunt, Rewrite, Table } from './activitiesText';
import { pointsOf, type ActivityHandle, type ActivityProps, type Miss } from './activity';
import type { DrillStep } from './types';

const FromLesson = forwardRef<ActivityHandle, ActivityProps<McqStep | OrderStep | CategorizeStep>>(function FromLesson({ step, lang, seed, locked, onReady }, ref) {
  const inner = useRef<StepHandle>(null);
  useImperativeHandle(ref, () => ({
    check: () => {
      const r = inner.current?.check();
      if (!r) return null;
      const of = pointsOf(step);
      const got = step.kind === 'categorize' ? r.got ?? 0 : r.correct ? 1 : 0;
      const q = step.kind === 'mcq' && step.fr ? step.fr.replace('___', '…') : tx(step.prompt, lang);
      // Sorting: one mistake per item out of place, the rule said once at the end.
      const misses: Miss[] = r.misplaced?.length
        ? r.misplaced.map((m, i, all) => ({ q: m.item, yours: m.yours, answer: m.right, why: i === all.length - 1 ? step.explain : undefined }))
        : [{ q, yours: r.yours, answer: r.answer ?? '', why: step.explain }];
      // Sorting: only the items out of place, with where they go.
      return { got, of, answer: r.misplaced?.length ? r.misplaced.map(m => `${m.item} → ${m.right}`).join(' · ') : r.answer, explain: r.explain, warning: r.warning, misses: got === of ? [] : misses };
    },
  }));
  const common = { ref: inner, lang, locked, seed, onReady };
  if (step.kind === 'mcq') return <Mcq step={step} {...common} />;
  if (step.kind === 'order') return <Order step={step} {...common} />;
  return <Categorize step={step} {...common} />;
});

const FromMatch = forwardRef<ActivityHandle, ActivityProps<MatchStep>>(function FromMatch({ step, lang, seed, locked, onDone }, ref) {
  const score = useRef(1);
  const told = useRef(false);
  const done = useRef(onDone);
  useEffect(() => { done.current = onDone; });
  useImperativeHandle(ref, () => ({ check: () => null }), []);
  const onScore = useCallback((f: number) => { score.current = f; }, []);
  const onReady = useCallback((ready: boolean) => {
    if (!ready || told.current) return;
    told.current = true;
    const of = pointsOf(step);
    done.current({ got: Math.round(score.current * of), of, misses: [] });
  }, [step]);
  return <Match step={step} lang={lang} locked={locked} seed={seed} onReady={onReady} onScore={onScore} />;
});

export const Activity = forwardRef<ActivityHandle, ActivityProps<DrillStep>>(function Activity({ step, ...rest }, ref) {
  switch (step.kind) {
    case 'cloze': return <Cloze ref={ref} step={step} {...rest} />;
    case 'hunt': return <Hunt ref={ref} step={step} {...rest} />;
    case 'place': return <Place ref={ref} step={step} {...rest} />;
    case 'rank': return <Rank ref={ref} step={step} {...rest} />;
    case 'flash': return <Flash ref={ref} step={step} {...rest} />;
    case 'odd': return <Odd ref={ref} step={step} {...rest} />;
    case 'rewrite': return <Rewrite ref={ref} step={step} {...rest} />;
    case 'table': return <Table ref={ref} step={step} {...rest} />;
    case 'talk': return <Talk ref={ref} step={step} {...rest} />;
    case 'match': return <FromMatch ref={ref} step={step} {...rest} />;
    default: return <FromLesson ref={ref} step={step} {...rest} />;
  }
});
