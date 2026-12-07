import { StrictMode, useEffect } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import App from './App.tsx'
import { brandingUtils } from './utils/branding'
import { isLearnPath, preloadLearn } from './learn/entry'
import { isLegalPath, preloadLegal } from './legal/entry'
import { chooseLocale, showInEnglish } from './locale/choice'
import { locale, setLocale } from './locale/core'
import { loadInterface, loadLetters } from './locale/packs'

const Boot = () => {
  useEffect(() => {
    // React now owns the page: the class that hid the pre-rendered page on app
    // routes (index.html) must not hide a public page reached later by a link.
    document.documentElement.classList.remove('app-route', 'lang-wait')
    brandingUtils.applyCSSVariables()
  }, [])
  return <App />
}

// Head tags written by the build-time pre-render (scripts/prerender.mjs) are
// replaced by the ones React renders, so none of them ends up duplicated.
document.querySelectorAll('head [data-prerender]').forEach(node => node.remove())
if (!document.querySelector('title') && document.documentElement.classList.contains('app-route')) document.title = 'Learn French with Natives'

const container = document.getElementById('root')!
const tree = (
  <StrictMode>
    <HelmetProvider>
      <Boot />
    </HelmetProvider>
  </StrictMode>
)

// A page pre-rendered for this very address (data-page, see index.html) is
// already on screen: React takes it over as it is (hydration) instead of
// drawing it a second time, so it appears as soon as the HTML arrives.
// Everything else (the signed-in app, the 404 page) is drawn by React.
const page = document.documentElement.dataset.page
const hydrate = page && page !== '*' && location.pathname.replace(/\/?$/, '/') === page && container.firstElementChild
const draw = () => createRoot(container, {
  onUncaughtError: error => {
    reportError(error)
    if (locale() !== 'en') showInEnglish()
  },
}).render(tree)
const start = () => (hydrate ? hydrateRoot(container, tree) : draw())
// A learning page needs its code and its course before React can take over
// the pre-rendered HTML; the page stays visible meanwhile.
const open = (show: () => void) => {
  if (isLearnPath(location.pathname)) preloadLearn(location.pathname).then(show, show)
  else if (isLegalPath(location.pathname)) preloadLegal().then(show, show)
  else show()
}
// Hindi and Punjabi readers: the pre-rendered page is in English, so it is drawn
// again in their language, once its dictionary is there (src/locale).
const language = chooseLocale(location.pathname, location.search)
if (!language) open(start)
else {
  language.then(async found => {
    if (found === 'en') { open(start); return }
    await Promise.all([loadInterface(), loadLetters()])
    open(draw)
  }).catch(() => { setLocale('en'); open(start) })
}
