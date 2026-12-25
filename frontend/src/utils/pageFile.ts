/**
 * The code of a page, downloaded when the page is opened. When it cannot be had
 * (the tab was open while a new version was put online, or the network lost it),
 * the address is opened again from the server, once: the new page knows its files.
 */
const KEY = 'lfwn-page-file';

export async function pageFile<T>(load: () => Promise<T>): Promise<T> {
  try {
    const found = await load();
    try { sessionStorage.removeItem(KEY); } catch { /* nothing was kept */ }
    return found;
  } catch (error) {
    if (navigator.onLine === false) throw error;
    const here = window.location.pathname;
    let first = false;
    try {
      if (sessionStorage.getItem(KEY) !== here) {
        sessionStorage.setItem(KEY, here);
        first = sessionStorage.getItem(KEY) === here; // without storage, it would open again and again
      }
    } catch { /* storage closed */ }
    if (!first) throw error;
    window.location.reload();
    return new Promise<never>(() => {});
  }
}
