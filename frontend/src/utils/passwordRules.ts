/**
 * The portal's password rules, as the server applies them (backend/services/passwordPolicy.js):
 * at least 10 characters, not trivial, not in a known data breach.
 */
export const MIN_PASSWORD = 10;

type Tr = (en: string, fr: string) => string;

/** What to tell the person when the server refused the new password (null: another refusal). */
export function passwordRefusal(code: string | undefined | null, tr: Tr): string | null {
  switch (code) {
    case 'PASSWORD_TOO_SHORT':
      return tr(`Use at least ${MIN_PASSWORD} characters.`, `Utilisez au moins ${MIN_PASSWORD} caractères.`);
    case 'PASSWORD_TOO_LONG':
      return tr('Use at most 128 characters.', 'Utilisez au plus 128 caractères.');
    case 'PASSWORD_TOO_SIMPLE':
      return tr('This password is too easy to guess. Mix words, numbers or symbols.',
        'Ce mot de passe est trop facile à deviner. Mélangez des mots, des chiffres ou des symboles.');
    case 'PASSWORD_BREACHED':
      return tr('This password appeared in a data breach elsewhere. Choose another one.',
        'Ce mot de passe figure dans une fuite de données ailleurs. Choisissez-en un autre.');
    case 'PASSWORD_SAME':
      return tr('Choose a password different from the current one.', 'Choisissez un mot de passe différent de l’actuel.');
    default:
      return null;
  }
}
