// The filter "Exam series" of a practice library. It is kept in the address
// (/learn/practice/reading/#exam-series): coming back from a series finds it again.
import { useCallback, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useMounted } from '../../shell';

const HASH = '#exam-series';

/** How far the page is below the start of its lists: more than 0 once the bar sticks to the top. */
function pastStart() {
  const bar = document.querySelector('.rxl-track-bar');
  const above = bar?.previousElementSibling;
  return bar && above ? parseFloat(getComputedStyle(bar).top) - above.getBoundingClientRect().bottom : 0;
}
const toStart = () => window.scrollBy({ top: -pastStart(), behavior: 'instant' });

export function useSeriesFilter(): [boolean, (on: boolean) => void] {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  // Far down in a list, another choice in the bar starts its own list from the beginning.
  // Done again after the change: an address that loses its hash goes to the top of the page.
  const stuck = useRef(false);
  useLayoutEffect(() => {
    if (!stuck.current) return;
    stuck.current = false;
    toStart();
  }, [hash]);
  // The pre-rendered page knows no hash: the filter starts once the page is alive.
  const on = useMounted() && hash === HASH;
  const set = useCallback((next: boolean) => {
    const far = pastStart() > 0;
    if (far) toStart();
    // The address itself, not `hash`: after two quick clicks the page may not have caught up yet.
    if (next === (window.location.hash === HASH)) return;
    stuck.current = far;
    navigate({ pathname, search, hash: next ? HASH : '' }, { replace: true });
  }, [navigate, pathname, search]);
  return [on, set];
}
