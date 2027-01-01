// The picture above an exercise: it follows the answers.
import { exercisesIn, useBook } from '../../inside/book';
import { resultOf } from '../../inside/results';
import type { Given } from '../../inside/types';
import { useAnswers } from '../../store';
import { FRIEZES, type St } from '../art/friezes';
import { FRIEZES_EYE } from '../art/friezes2';
import { FRIEZES_TEST } from '../art/friezes3';
import { Picture } from '../art/kit';

export function Band({ arg, data }: Given) {
  const book = useBook(), a = useAnswers(arg), ex = exercisesIn(book).find(e => e.ex.id === arg)?.ex, name = (data as { band: string }).band, f = FRIEZES[name] ?? FRIEZES_EYE[name] ?? FRIEZES_TEST[name];
  if (!ex) return null;
  const st = Array.from({ length: resultOf(ex, {}).total }, (_, i): St => (a[i] === undefined ? undefined : resultOf(ex, { [i]: a[i] }).right ? 'right' : 'help'));
  return <div className="eq-frise is-free" aria-hidden="true"><Picture box="0 0 300 56" draw={f.draw(st)} wavy={f.wavy} /></div>;
}
