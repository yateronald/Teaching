// The languages of the site: plain links, followed by visitors and search
// engines. English and French are two sets of pages. Hindi and Punjabi are the
// English pages read in another language (src/locale): the main ones have their
// own address (/hi/…, /pa/…); for the others the choice is kept in this browser
// and the page opens again.
import React, { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckOutlined, CloseOutlined, DownOutlined, GlobalOutlined } from '@ant-design/icons';
import { isLocalized, publicAddress } from '../../locale/addresses';
import { confirmLocale, currentChoice, pageOnScreen, pickLocale } from '../../locale/choice';
import { locale, type Locale } from '../../locale/core';
import { PATHS, type Lang } from './landingContent';

type Language = Locale | 'fr';
interface Entry { id: Language; name: string; code: string; hint: string }
/** Every language is written in its own script: that is how its readers find it. */
const LANGUAGES: Entry[] = [
  { id: 'en', name: 'English', code: 'EN', hint: 'English' },
  { id: 'fr', name: 'Français', code: 'FR', hint: 'French' },
  { id: 'hi', name: 'हिन्दी', code: 'हिन्दी', hint: 'Hindi' },
  { id: 'pa', name: 'ਪੰਜਾਬੀ', code: 'ਪੰਜਾਬੀ', hint: 'Punjabi' },
];

interface Props {
  lang: Lang;
  /** This page in English and in French. */
  alternates: Record<Lang, string>;
}

const currentOf = (lang: Lang): Language => (lang === 'fr' ? 'fr' : locale());

/** A click that opens a new tab or window is left to the browser. */
const plainClick = (e: React.MouseEvent) => !(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button);
/** The language is kept, then the page opens in it. Without JavaScript, or for a search engine, the link is enough. */
const pickOnClick = (id: Language, to: () => string) => (e: React.MouseEvent) => {
  if (!plainClick(e)) return;
  e.preventDefault();
  pickLocale(id, to());
};

function LanguageItem({ entry, lang, alternates, className, children }: Props & { entry: Entry; className?: string; children: React.ReactNode }) {
  const current = currentOf(lang) === entry.id;
  const cls = `${className ?? ''}${current ? ' is-current' : ''}`.trim() || undefined;
  const { id } = entry;
  if ((id === 'hi' || id === 'pa') && isLocalized(alternates.en)) {
    return (
      <a href={publicAddress(alternates.en, id)} hrefLang={id} lang={id} className={cls} aria-current={current ? 'page' : undefined}
        onClick={current ? undefined : pickOnClick(id, () => alternates.en)}>{children}</a>
    );
  }
  if (id === 'hi' || id === 'pa') {
    return <button type="button" lang={id} className={cls} aria-current={current || undefined} onClick={() => { if (!current) pickLocale(id, alternates.en); }}>{children}</button>;
  }
  // From Hindi or Punjabi, the page is drawn again. Not a <Link>: it would show the address of the language on screen.
  if (id === 'en' && locale() !== 'en') {
    return <a href={alternates.en} hrefLang="en" lang="en" className={cls} onClick={pickOnClick('en', () => alternates.en)}>{children}</a>;
  }
  // Already in English: an ordinary link.
  const onClick = (e: React.MouseEvent) => { if (id === 'en' && plainClick(e)) confirmLocale('en'); };
  return <Link to={alternates[id]} hrefLang={id} lang={id} className={cls} aria-current={current ? 'page' : undefined} onClick={onClick}>{children}</Link>;
}

/** The menu of the header. */
export function LanguageMenu({ lang, alternates, label }: Props & { label: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const current = LANGUAGES.find(x => x.id === currentOf(lang)) ?? LANGUAGES[0];

  useEffect(() => setOpen(false), [alternates.en]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); button.current?.focus(); } };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <div className="lp-langs" ref={root}>
      <button ref={button} type="button" className={`lp-langs-btn${open ? ' is-open' : ''}`} aria-expanded={open} aria-controls={listId} aria-label={`${label}: ${current.name}`} onClick={() => setOpen(o => !o)}>
        <GlobalOutlined aria-hidden />
        <span>{current.code}</span>
        <DownOutlined className={`lp-um-caret${open ? ' is-open' : ''}`} aria-hidden />
      </button>
      <ul id={listId} className="lp-langs-panel" hidden={!open} aria-label={label}>
        {LANGUAGES.map(entry => (
          <li key={entry.id}>
            <LanguageItem entry={entry} lang={lang} alternates={alternates} className="lp-langs-item">
              <span>{entry.name}{entry.hint !== entry.name && <small lang="en">{entry.hint}</small>}</span>
              {entry.id === current.id && <CheckOutlined aria-hidden />}
            </LanguageItem>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The four languages side by side: the menu of phones. */
export function LanguageRow({ lang, alternates, label }: Props & { label: string }) {
  return (
    <div className="lp-lang" role="group" aria-label={label}>
      {LANGUAGES.map(entry => <LanguageItem key={entry.id} entry={entry} lang={lang} alternates={alternates}>{entry.name}</LanguageItem>)}
    </div>
  );
}

/** The list of the footer. */
export function LanguageLinks({ lang }: { lang: Lang }) {
  // From an English page the same page opens; from a French one, the home page.
  const here = () => (lang === 'fr' ? PATHS.en : pageOnScreen());
  return (
    <ul className="lp-footer-langs">
      <li>{locale() === 'en'
        ? <Link to={PATHS.en} hrefLang="en" lang="en">English</Link>
        : <a href={PATHS.en} hrefLang="en" lang="en" onClick={pickOnClick('en', here)}>English</a>}</li>
      <li><Link to={PATHS.fr} hrefLang="fr" lang="fr">Français</Link></li>
      {LANGUAGES.slice(2).map(x => <li key={x.id}><a href={publicAddress(PATHS.en, x.id === 'pa' ? 'pa' : 'hi')} hrefLang={x.id} lang={x.id} onClick={pickOnClick(x.id, here)}>{x.name}</a></li>)}
    </ul>
  );
}

const NOTICE: Record<'hi' | 'pa', { text: string; close: string }> = {
  hi: { text: 'यह वेबसाइट आपके लिए हिन्दी में दिखाई जा रही है। दूसरी भाषा चाहिए?', close: 'ठीक है, बंद करें' },
  pa: { text: 'ਇਹ ਵੈੱਬਸਾਈਟ ਤੁਹਾਡੇ ਲਈ ਪੰਜਾਬੀ ਵਿੱਚ ਦਿਖਾਈ ਜਾ ਰਹੀ ਹੈ। ਹੋਰ ਭਾਸ਼ਾ ਚਾਹੀਦੀ ਹੈ?', close: 'ਠੀਕ ਹੈ, ਬੰਦ ਕਰੋ' },
};

/** The language was found, not chosen: say it once, and let the visitor change it. */
export function LanguageNotice({ lang }: { lang: Lang }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const { from } = currentChoice();
    setShown(lang === 'en' && locale() !== 'en' && (from === 'place' || from === 'browser'));
  }, [lang]);
  const now = locale();
  if (!shown || now === 'en') return null;
  return (
    <div className="lp-suggest lp-lang-notice" role="note" lang={now}>
      <div>
        <p>{NOTICE[now].text}</p>
        <div className="lp-lang-notice-row">
          {LANGUAGES.filter(x => x.id === 'en' || ((x.id === 'hi' || x.id === 'pa') && x.id !== now)).map(x => (
            <button key={x.id} type="button" lang={x.id} className="lp-lang-notice-pick" onClick={() => pickLocale(x.id, pageOnScreen())}>{x.name}</button>
          ))}
          {currentChoice().from === 'place' && <a href="https://db-ip.com" target="_blank" rel="noopener noreferrer" lang="en" className="lp-lang-credit">IP Geolocation by DB-IP</a>}
        </div>
      </div>
      <button type="button" onClick={() => { confirmLocale(now); setShown(false); }} aria-label={NOTICE[now].close}><CloseOutlined /></button>
    </div>
  );
}
