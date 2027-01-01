// A few things in a row, on their line, above an exercise.
import type { Given } from '../../inside/types';
import { Thing } from '../art/things-of';

export const Row = ({ data }: Given) => <div className="mv-row" aria-hidden="true">{(data as string[]).map(x => { const [scene, id] = x.split('/'); return <Thing key={x} scene={scene} id={id} pad={2} />; })}</div>;
