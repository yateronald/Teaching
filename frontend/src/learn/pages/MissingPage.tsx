import { useLayoutEffect } from 'react';
import NotFound from '../../components/Landing/NotFound';
import type { Lang } from '../types';

/**
 * The "page not found" screen has no learning frame (shell.tsx), which is what
 * shows a learning page again on a device where someone signed in (index.html
 * hides it until the account is known): it is shown at once.
 */
export default function MissingPage({ lang }: { lang: Lang }) {
  useLayoutEffect(() => { document.documentElement.classList.remove('member-wait'); }, []);
  return <NotFound lang={lang} />;
}
