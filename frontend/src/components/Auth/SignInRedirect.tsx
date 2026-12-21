// /login was the address of the portal's own sign-in page. There is one sign-in
// page now, the website's (/learn/sign-in/, /fr/apprendre/connexion/): this
// address sends there, with the page of the portal that was asked for, so the
// person lands on it once signed in. A company's own page (/o/<slug>) is not
// concerned: it keeps its sign-in.
import { Navigate, useLocation } from 'react-router-dom';
import { accountPath } from '../../learn/account/paths';

export default function SignInRedirect() {
  const location = useLocation();
  const from = (location.state as { from?: { pathname?: string; search?: string } } | null)?.from;
  const back = from?.pathname?.startsWith('/app') ? `${from.pathname}${from.search || ''}` : '';
  let french = false;
  try { french = (localStorage.getItem('i18n_lang') || '').toLowerCase().startsWith('fr'); } catch { /* no storage: English */ }
  return <Navigate to={accountPath('signIn', french ? 'fr' : 'en', back || undefined)} replace />;
}
