// What every public page (home and topic pages) does besides rendering:
// the booking form, the visit count, the language of the rest of the app and
// the scroll position after a link from another page.
import { Suspense, lazy, useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { leavePage, trackPageView, type PageMeta } from '../../utils/siteAnalytics';
import type { BillingPeriod, PaidPlanTier, PlanCatalog } from '../../learn/account/billingApi';
import { htmlLang } from '../../locale/core';
import type { Lang } from './landingContent';

// The booking form is only needed after a click: it stays out of the first
// download and is fetched in the background once the page is idle.
const loadDemoModal = () => import('./DemoRequestModal');
const DemoRequestModal = lazy(loadDemoModal);

export interface DemoModalOptions {
  lang?: Lang;
  isPremiumMode?: boolean;
  examSalesEnabled?: boolean;
  catalog?: PlanCatalog | null;
  paymentsEnabled?: boolean;
  onPurchasePlan?: (tier: PaidPlanTier, period: BillingPeriod) => void;
}

export function useDemoModal(options?: DemoModalOptions) {
  const [open, setOpen] = useState(false);
  // Mounted on first open and kept, so its success message can outlive the form.
  const [mounted, setMounted] = useState(false);
  const [offer, setOffer] = useState<string>();
  const [initialInterest, setInitialInterest] = useState<'classes' | 'exam' | undefined>();
  useEffect(() => { if (open) setMounted(true); }, [open]);
  useEffect(() => {
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    const id = idle ? idle(() => { loadDemoModal(); }) : window.setTimeout(() => { loadDemoModal(); }, 2500);
    return () => { if (!idle) window.clearTimeout(id); };
  }, []);
  // A link with ?demo=1 (an email's « Book my trial class ») opens the form at once.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('demo') === '1') {
      setOffer(undefined);
      setInitialInterest(undefined);
      setOpen(true);
    }
  }, []);
  const openDemo = useCallback(() => {
    setOffer(undefined);
    setInitialInterest(undefined);
    setOpen(true);
  }, []);
  // « Book a free demo » beside the live classes: no need to ask what it is about.
  const openClasses = useCallback(() => {
    setOffer(undefined);
    setInitialInterest('classes');
    setOpen(true);
  }, []);
  const openExamOffer = useCallback((label: string) => {
    setOffer(label);
    setInitialInterest('exam');
    setOpen(true);
  }, []);
  const modal = (open || mounted) ? (
    <Suspense fallback={null}>
      <DemoRequestModal
        key={`${offer ?? 'demo'}|${initialInterest ?? ''}`}
        isOpen={open}
        onClose={() => setOpen(false)}
        initialInterest={initialInterest ?? (offer ? 'exam' : undefined)}
        offerLabel={offer}
        lang={options?.lang}
        isPremiumMode={options?.isPremiumMode}
        examSalesEnabled={options?.examSalesEnabled}
        catalog={options?.catalog}
        paymentsEnabled={options?.paymentsEnabled}
        onPurchasePlan={options?.onPurchasePlan}
      />
    </Suspense>
  ) : null;
  return { openDemo, openClasses, openExamOffer, modal };
}

export function usePublicPage(lang: Lang, meta?: PageMeta) {
  const { pathname, hash } = useLocation();

  // Count each page shown for the monitoring space — the first one and every
  // move inside the site. No cookie, no identifier that outlives the page
  // (see utils/siteAnalytics).
  const { area, kind, topic, title, category } = meta ?? {};
  useEffect(() => {
    // One page whatever its address (/learn/, /hi/learn/), with the language it is read in.
    trackPageView(pathname, htmlLang(lang), { area, kind, topic, title, category });
    return () => leavePage();
  }, [pathname, lang, area, kind, topic, title, category]);

  // The signed-in app (sign-in first) opens in the language of the page: its
  // translations (i18n.ts) read this key when they load. Not imported here, so
  // the public pages do not download the translation library.
  useEffect(() => {
    try { localStorage.setItem('i18n_lang', lang); } catch { /* storage unavailable */ }
  }, [lang]);

  // A link from another page opens this one at the top, not where the last one
  // was. The first page of the visit keeps what the browser restores on reload.
  // At once and before the page is painted: the page scrolls smoothly (CSS
  // scroll-behavior), which would show the new page sliding up from the old place.
  useLayoutEffect(() => {
    if (firstPage) { firstPage = false; return; }
    if (!hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);
}

let firstPage = true;
