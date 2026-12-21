import { useSyncExternalStore } from 'react';

const changed = 'lfwn:bookmarks';
function subscribe(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(changed, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(changed, callback);
  };
}

// Keep device preferences separate from graded progress and from other accounts.
export function useBookmarks(userId: number) {
  const key = 'lfwn:saved-courses:' + userId;
  const raw = useSyncExternalStore(subscribe, () => {
    try { return localStorage.getItem(key) || ''; } catch { return ''; }
  }, () => '');
  const ids = raw.split(',').filter(Boolean);
  function toggle(id: string) {
    const next = ids.includes(id) ? ids.filter(x => x !== id) : [id, ...ids];
    try {
      localStorage.setItem(key, next.join(','));
      window.dispatchEvent(new Event(changed));
      return true;
    } catch { return false; }
  }
  return { ids, toggle };
}
