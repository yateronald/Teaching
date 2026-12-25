// The content of each practice, one module each (content/<id>.ts, default export),
// downloaded when it is opened; the build-time pre-render registers them all up
// front (ssr.ts). Same pattern as the ear-training courses.
import { useEffect, useState } from 'react';
import type { Drill } from './types';

const loaders = import.meta.glob<{ default: Drill }>('./content/*.ts');
const cache = new Map<string, Drill>();
const pending = new Map<string, Promise<Drill | null>>();

export const getDrill = (id: string): Drill | undefined => cache.get(id);
export const registerDrill = (d: Drill) => { cache.set(d.id, d); };

export function loadDrill(id: string): Promise<Drill | null> {
  const hit = cache.get(id);
  if (hit) return Promise.resolve(hit);
  let p = pending.get(id);
  if (!p) {
    const loader = loaders[`./content/${id}.ts`];
    p = loader ? loader().then(m => { cache.set(id, m.default); return m.default; }) : Promise.resolve(null);
    pending.set(id, p);
  }
  return p;
}

/** A practice: immediately when already loaded (pre-render, hydration), else after download. */
export function useDrill(id: string): Drill | null {
  const [drill, setDrill] = useState<Drill | null>(() => cache.get(id) ?? null);
  useEffect(() => {
    let live = true;
    if (!drill || drill.id !== id) loadDrill(id).then(d => { if (live) setDrill(d); }).catch(() => { pending.delete(id); });
    return () => { live = false; };
  }, [id, drill]);
  return drill && drill.id === id ? drill : null;
}
