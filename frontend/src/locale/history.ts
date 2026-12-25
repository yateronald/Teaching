// The history of the browser, with the addresses of Hindi and Punjabi
// (addresses.ts): the site moves between its English addresses, the address bar
// and the links show /hi/… or /pa/… for the pages that exist there.
import { createPath, UNSAFE_createBrowserHistory, type Location, type To } from 'react-router-dom';
import { publicAddress, readAddress } from './addresses';
import { locale } from './core';

const inside = (location: Location): Location => ({ ...location, pathname: readAddress(location.pathname).pathname });
const outside = (to: To): To => {
  if (typeof to === 'string') return publicAddress(to);
  // A move that only changes "?…" or "#…" has no path: it stays on its page.
  return to.pathname ? { ...to, pathname: publicAddress(to.pathname) } : to;
};

/** For the links of a page made at build time (entry-prerender.tsx). */
export const linkTo = (to: To): string => publicAddress(typeof to === 'string' ? to : createPath(to));

type BrowserHistory = ReturnType<typeof UNSAFE_createBrowserHistory>;

export function createSiteHistory(): BrowserHistory {
  const browser = UNSAFE_createBrowserHistory({ window, v5Compat: true });
  return {
    get action() { return browser.action; },
    get location() { return inside(browser.location); },
    createHref: to => browser.createHref(outside(to)),
    createURL: to => browser.createURL(outside(to)),
    // The router compares what this returns with the page on screen: an inside address.
    encodeLocation: to => browser.encodeLocation(to),
    push: (to, state) => browser.push(outside(to), state),
    replace: (to, state) => browser.replace(outside(to), state),
    go: delta => browser.go(delta),
    listen: fn => browser.listen(update => {
      const { prefix } = readAddress(update.location.pathname);
      // "Back" to a Hindi page from a French one that was loaded on its own: the words are not here, the page opens again.
      if (prefix && prefix !== locale()) window.location.reload();
      else fn({ ...update, location: inside(update.location) });
    }),
  };
}
