/**
 * Zero-dependency event bus connecting local learning stores (`progress`,
 * `activityStore`, dialogues, ear, dictation) to authenticated server sync
 * without introducing circular module dependencies.
 */

const changeListeners = new Set<() => void>();
const resetListeners = new Set<() => void>();
let pauseDepth = 0;

/** Run a hydration/cache-clear callback without triggering an outbound PUT sync. */
export function withoutProgressSync<T>(fn: () => T): T {
  pauseDepth += 1;
  try {
    return fn();
  } finally {
    pauseDepth -= 1;
  }
}

/** Notify the sync controller that a signed-in user recorded new progress. */
export function notifyProgressChanged() {
  if (pauseDepth > 0 || typeof window === 'undefined') return;
  changeListeners.forEach(fn => {
    try { fn(); } catch { /* ignore */ }
  });
}

export function onProgressChanged(fn: () => void): () => void {
  changeListeners.add(fn);
  return () => { changeListeners.delete(fn); };
}

/** Notify the sync controller that the signed-in user explicitly reset progress. */
export function notifyProgressReset() {
  if (typeof window === 'undefined') return;
  resetListeners.forEach(fn => {
    try { fn(); } catch { /* ignore */ }
  });
}

export function onProgressReset(fn: () => void): () => void {
  resetListeners.add(fn);
  return () => { resetListeners.delete(fn); };
}
