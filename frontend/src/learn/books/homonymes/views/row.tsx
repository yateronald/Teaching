// A few cards lying above an exercise: their pictures only, for the words would say too much.
import type { Given } from '../../inside/types';
import { Card } from '../art/card';
import { Defs } from '../art/ink';
import type { Tone } from '../types';

export function Row({ data }: Given) {
  const d = data as { pics: string[]; tone: Tone; sign: string };
  return <div className="hm-lie" aria-hidden="true"><Defs />{d.pics.map(p => <Card key={p} pic={p} tone={d.tone} sign={d.sign} />)}</div>;
}
