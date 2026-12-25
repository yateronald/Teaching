import { StrictMode, useEffect } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import App from './App.tsx'
import { brandingUtils } from './utils/branding'
import { isLearnPath, preloadLearn } from './learn/entry'
import { isLegalPath, preloadLegal } from './legal/entry'
import { readAddress } from './locale/addresses'
import { chooseLocale, keepClickedLanguage, showAddress, showInEnglish } from './locale/choice'
import { locale, setLocale } from './locale/core'
import { allArrived, askLostAgain, loadInterface, loadLetters, readableMeanwhile } from './locale/packs'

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
// replaced by the ones React renders, so none of them ends up duplicated. They
// leave at the last moment: a page still waiting for its code keeps its title.
const dropHead = () => {
  document.querySelectorAll('head [data-prerender]').forEach(node => node.remove())
  if (!document.querySelector('title') && document.documentElement.classList.contains('app-route')) document.title = 'Learn French with Natives'
}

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
const { prefix, pathname } = readAddress(location.pathname)
const ready = page && page !== '*' && location.pathname.replace(/\/?$/, '/') === page && container.firstElementChild
// Never a blank screen: a page that React could not draw says so, and can be opened again.
const showTrouble = () => {
  if (container.childElementCount) return
  document.documentElement.classList.remove('app-route', 'lang-wait', 'member-wait')
  const fr = document.documentElement.lang === 'fr'
  const box = document.createElement('div')
  box.className = 'app-trouble'
  box.setAttribute('role', 'alert')
  const title = document.createElement('h1')
  title.textContent = fr ? 'Cette page ne s’est pas ouverte.' : 'This page did not open.'
  const text = document.createElement('p')
  text.textContent = fr ? 'Vérifiez votre connexion, puis rechargez la page.' : 'Check your connection, then reload the page.'
  const button = document.createElement('button')
  button.type = 'button'
  button.textContent = fr ? 'Recharger la page' : 'Reload the page'
  button.addEventListener('click', () => window.location.reload())
  box.append(title, text, button)
  container.append(box)
}
// A page that cannot be shown in Hindi or Punjabi opens in English.
const options = {
  onUncaughtError: (error: unknown) => {
    reportError(error)
    if (locale() !== 'en' && showInEnglish()) return
    window.setTimeout(showTrouble)
  },
}
// The page of /hi/… and /pa/… is pre-rendered in its language, the others in English or French.
const start = () => {
  const hydrate = ready && (prefix ?? 'en') === locale()
  showAddress(locale())
  dropHead()
  if (hydrate) hydrateRoot(container, tree, options)
  else createRoot(container, options).render(tree)
}
// A learning page needs its code and its course before React can take over
// the pre-rendered HTML; the page stays visible meanwhile.
const code = async () => {
  try {
    if (isLearnPath(pathname)) await preloadLearn(pathname)
    else if (isLegalPath(pathname)) await preloadLegal()
    return true
  } catch { return false }
}
// On a bad network, what is missing is asked again after a pause, or when the network is back.
const PAUSES = [2000, 5000, 15_000, 30_000, 60_000]
const pause = (ms: number) => new Promise(next => { window.setTimeout(next, ms); window.addEventListener('online', next, { once: true }) })
// Without its code, a page that arrived ready stays as it is (its links work): React would
// only make it disappear. The others are drawn by React, which asks again (utils/pageFile.ts).
const arrived = async () => {
  if (await code() || !ready) return true
  for (const ms of PAUSES) {
    await pause(ms)
    if (await code()) return true
  }
  return false
}
const open = () => {
  if (isLearnPath(pathname) || isLegalPath(pathname)) void arrived().then(yes => { if (yes) start() })
  else start()
}
// A page ready in Hindi or Punjabi is being read while its dictionary travels, and stays
// as it is when it is lost: without the words, React would put the English page in its place.
const openReadable = async () => {
  readableMeanwhile(true)
  await Promise.all([loadInterface(), loadLetters().catch(() => {})])
  if (!await arrived()) return
  for (const ms of PAUSES) {
    if (allArrived()) break
    await pause(ms)
    await askLostAgain()
  }
  if (!allArrived()) return
  readableMeanwhile(false)
  start()
}
// Hindi and Punjabi readers: a page with an address in their language arrives ready
// (/hi/learn/, src/locale/addresses.ts); the others are pre-rendered in English and drawn
// again in their language. Both need the dictionary first (src/locale).
keepClickedLanguage()
const language = chooseLocale(location.pathname, location.search)
if (!language) open()
else {
  language.then(async found => {
    if (found === 'en') { open(); return }
    if (ready && prefix === found) { await openReadable(); return }
    await Promise.all([loadInterface(), loadLetters()])
    open()
  }).catch(() => { setLocale('en'); open() })
}
