// Vouchers (special offers) on the learner's side: the code box of the payment window
// and the codes chosen for the learner on their Subscription page, in the four reading
// languages of the learner's space. Prices in US dollars only.
import { locale } from '../../locale/core';
import type { Lang } from '../types';
import type { ApiError } from './api';
import { errorText } from './copy';
import { formatPrice, type MyVoucher, type VoucherQuote } from './billingApi';

export function voucherCopy(lang: Lang) {
  const index = lang === 'fr' ? 1 : locale() === 'hi' ? 2 : locale() === 'pa' ? 3 : 0;
  const t = (en: string, fr: string, hi: string, pa: string) => [en, fr, hi, pa][index];
  const dateLocale = ['en-GB', 'fr-FR', 'hi-IN', 'pa-IN'][index];
  const date = (iso: string) => {
    const d = new Date(iso);
    return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString(dateLocale, { day: 'numeric', month: 'long', year: 'numeric' });
  };
  const off = (v: Pick<MyVoucher, 'discount_type' | 'percent_off' | 'amount_off'>) => (v.discount_type === 'percent'
    ? t(`${v.percent_off}% off`, `-${v.percent_off} %`, `${v.percent_off}% की छूट`, `${v.percent_off}% ਛੋਟ`)
    : t(`${formatPrice(v.amount_off || 0, 'USD', 'en')} off`, `-${formatPrice(v.amount_off || 0, 'USD', 'fr')}`,
      `${formatPrice(v.amount_off || 0, 'USD', 'en')} की छूट`, `${formatPrice(v.amount_off || 0, 'USD', 'en')} ਛੋਟ`));

  return {
    // ── The payment window ──
    haveCode: t('Have a code?', 'Vous avez un code ?', 'क्या आपके पास कोड है?', 'ਕੀ ਤੁਹਾਡੇ ਕੋਲ ਕੋਡ ਹੈ?'),
    codeLabel: t('Offer code', 'Code de réduction', 'ऑफ़र कोड', 'ਆਫ਼ਰ ਕੋਡ'),
    codePlaceholder: t('Enter your code', 'Saisissez votre code', 'अपना कोड लिखें', 'ਆਪਣਾ ਕੋਡ ਲਿਖੋ'),
    apply: t('Apply', 'Appliquer', 'लागू करें', 'ਲਾਗੂ ਕਰੋ'),
    applying: t('Checking…', 'Vérification…', 'जाँच हो रही है…', 'ਜਾਂਚ ਹੋ ਰਹੀ ਹੈ…'),
    remove: t('Remove', 'Retirer', 'हटाएँ', 'ਹਟਾਓ'),
    /** The discount line of the order: "Code K7QP-M2XD" */
    line: (code: string) => t(`Code ${code}`, `Code ${code}`, `कोड ${code}`, `ਕੋਡ ${code}`),
    applied: (name: string) => t(`Offer applied: ${name}`, `Offre appliquée : ${name}`, `ऑफ़र लागू: ${name}`, `ਆਫ਼ਰ ਲਾਗੂ: ${name}`),
    until: (iso: string) => t(`Valid until ${date(iso)}`, `Valable jusqu’au ${date(iso)}`, `${date(iso)} तक मान्य`, `${date(iso)} ਤੱਕ ਵੈਧ`),
    off,

    // ── The Subscription page ──
    mineTitle: t('Your offer codes', 'Vos codes de réduction', 'आपके ऑफ़र कोड', 'ਤੁਹਾਡੇ ਆਫ਼ਰ ਕੋਡ'),
    mineText: t(
      'Chosen for your account. Pick a plan below: the code is already filled in on the payment window.',
      'Réservés à votre compte. Choisissez une formule ci-dessous : le code sera déjà saisi au moment du paiement.',
      'ये कोड आपके खाते के लिए हैं। नीचे एक प्लान चुनें: भुगतान विंडो में कोड पहले से भरा रहेगा।',
      'ਇਹ ਕੋਡ ਤੁਹਾਡੇ ਖਾਤੇ ਲਈ ਹਨ। ਹੇਠਾਂ ਇੱਕ ਪਲਾਨ ਚੁਣੋ: ਭੁਗਤਾਨ ਵਿੰਡੋ ਵਿੱਚ ਕੋਡ ਪਹਿਲਾਂ ਤੋਂ ਭਰਿਆ ਹੋਵੇਗਾ।',
    ),
    fromLink: t(
      'Your code is ready. Pick a plan below: it is already filled in on the payment window.',
      'Votre code est prêt. Choisissez une formule ci-dessous : il sera déjà saisi au moment du paiement.',
      'आपका कोड तैयार है। नीचे एक प्लान चुनें: भुगतान विंडो में यह पहले से भरा रहेगा।',
      'ਤੁਹਾਡਾ ਕੋਡ ਤਿਆਰ ਹੈ। ਹੇਠਾਂ ਇੱਕ ਪਲਾਨ ਚੁਣੋ: ਭੁਗਤਾਨ ਵਿੰਡੋ ਵਿੱਚ ਇਹ ਪਹਿਲਾਂ ਤੋਂ ਭਰਿਆ ਹੋਵੇਗਾ।',
    ),
    use: t('Use this code', 'Utiliser ce code', 'यह कोड इस्तेमाल करें', 'ਇਹ ਕੋਡ ਵਰਤੋ'),
    inUse: t('Selected', 'Sélectionné', 'चुना गया', 'ਚੁਣਿਆ ਗਿਆ'),
    oneTimeOnly: t(
      'Codes apply to one-time plans, not to plans that renew automatically.',
      'Les codes s’appliquent aux formules à paiement unique, pas aux formules renouvelées automatiquement.',
      'कोड केवल एक बार के भुगतान वाले प्लान पर लागू होते हैं, अपने-आप नवीनीकृत होने वाले प्लान पर नहीं।',
      'ਕੋਡ ਸਿਰਫ਼ ਇੱਕ ਵਾਰ ਦੇ ਭੁਗਤਾਨ ਵਾਲੇ ਪਲਾਨਾਂ ਉੱਤੇ ਲਾਗੂ ਹੁੰਦੇ ਹਨ, ਆਪਣੇ-ਆਪ ਨਵਿਆਏ ਜਾਣ ਵਾਲੇ ਪਲਾਨਾਂ ਉੱਤੇ ਨਹੀਂ।',
    ),

    /** The server's refusal of a code, in the reader's language. */
    error: (e: ApiError) => {
      switch (e?.code) {
        case 'VOUCHER_INVALID': return t('This code is not valid for your account.', 'Ce code n’est pas valable pour votre compte.', 'यह कोड आपके खाते के लिए मान्य नहीं है।', 'ਇਹ ਕੋਡ ਤੁਹਾਡੇ ਖਾਤੇ ਲਈ ਵੈਧ ਨਹੀਂ ਹੈ।');
        case 'VOUCHER_PAUSED': return t('This code cannot be used right now.', 'Ce code ne peut pas être utilisé pour le moment.', 'यह कोड अभी इस्तेमाल नहीं किया जा सकता।', 'ਇਹ ਕੋਡ ਹੁਣੇ ਵਰਤਿਆ ਨਹੀਂ ਜਾ ਸਕਦਾ।');
        case 'VOUCHER_NOT_STARTED': return t('This code cannot be used yet.', 'Ce code n’est pas encore utilisable.', 'यह कोड अभी शुरू नहीं हुआ है।', 'ਇਹ ਕੋਡ ਅਜੇ ਸ਼ੁਰੂ ਨਹੀਂ ਹੋਇਆ।');
        case 'VOUCHER_ENDED': return t('This code has ended.', 'Ce code a expiré.', 'इस कोड की अवधि समाप्त हो गई है।', 'ਇਸ ਕੋਡ ਦੀ ਮਿਆਦ ਖ਼ਤਮ ਹੋ ਗਈ ਹੈ।');
        case 'VOUCHER_RECURRING': return t(
          'A code cannot be used with a plan that renews automatically. Choose a one-time plan.',
          'Un code ne s’applique pas à une formule renouvelée automatiquement. Choisissez une formule à paiement unique.',
          'अपने-आप नवीनीकृत होने वाले प्लान पर कोड लागू नहीं होता। एक बार के भुगतान वाला प्लान चुनें।',
          'ਆਪਣੇ-ਆਪ ਨਵਿਆਏ ਜਾਣ ਵਾਲੇ ਪਲਾਨ ਉੱਤੇ ਕੋਡ ਲਾਗੂ ਨਹੀਂ ਹੁੰਦਾ। ਇੱਕ ਵਾਰ ਦੇ ਭੁਗਤਾਨ ਵਾਲਾ ਪਲਾਨ ਚੁਣੋ।',
        );
        case 'VOUCHER_PLAN': return t('This code does not apply to this plan.', 'Ce code ne s’applique pas à cette formule.', 'यह कोड इस प्लान पर लागू नहीं होता।', 'ਇਹ ਕੋਡ ਇਸ ਪਲਾਨ ਉੱਤੇ ਲਾਗੂ ਨਹੀਂ ਹੁੰਦਾ।');
        case 'VOUCHER_USED': return t('You have already used this code.', 'Vous avez déjà utilisé ce code.', 'आप यह कोड पहले ही इस्तेमाल कर चुके हैं।', 'ਤੁਸੀਂ ਇਹ ਕੋਡ ਪਹਿਲਾਂ ਹੀ ਵਰਤ ਚੁੱਕੇ ਹੋ।');
        case 'VOUCHER_FULL': return t('This code has been used as many times as it allows.', 'Ce code a atteint son nombre maximal d’utilisations.', 'यह कोड अपनी अधिकतम सीमा तक इस्तेमाल हो चुका है।', 'ਇਹ ਕੋਡ ਆਪਣੀ ਵੱਧ ਤੋਂ ਵੱਧ ਹੱਦ ਤੱਕ ਵਰਤਿਆ ਜਾ ਚੁੱਕਾ ਹੈ।');
        case 'VOUCHER_BUSY': return t('Too many payments with this code are open from your connection. Finish one, or try again in an hour.', 'Trop de paiements avec ce code sont ouverts depuis votre connexion. Terminez-en un, ou réessayez dans une heure.', 'आपके कनेक्शन से इस कोड के साथ बहुत सारे भुगतान खुले हैं। उनमें से एक पूरा करें, या एक घंटे बाद फिर कोशिश करें।', 'ਤੁਹਾਡੇ ਕਨੈਕਸ਼ਨ ਤੋਂ ਇਸ ਕੋਡ ਨਾਲ ਬਹੁਤ ਸਾਰੇ ਭੁਗਤਾਨ ਖੁੱਲ੍ਹੇ ਹਨ। ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ ਇੱਕ ਪੂਰਾ ਕਰੋ, ਜਾਂ ਇੱਕ ਘੰਟੇ ਬਾਅਦ ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ।');
        case 'TOO_MANY': return t('Too many codes tried. Please wait 15 minutes and try again.', 'Trop de codes essayés. Patientez 15 minutes avant de réessayer.', 'बहुत सारे कोड आज़माए गए। 15 मिनट बाद फिर कोशिश करें।', 'ਬਹੁਤ ਸਾਰੇ ਕੋਡ ਅਜ਼ਮਾਏ ਗਏ। 15 ਮਿੰਟ ਬਾਅਦ ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ।');
        case 'STAFF': return t('Team accounts already have everything.', 'Les comptes de l’équipe ont déjà tout.', 'टीम खातों के पास पहले से सब कुछ है।', 'ਟੀਮ ਖਾਤਿਆਂ ਕੋਲ ਪਹਿਲਾਂ ਹੀ ਸਭ ਕੁਝ ਹੈ।');
        default: return errorText(lang, e);
      }
    },
  };
}

/** A refusal that concerns the code itself (the payment window drops the code and says why). */
export const isVoucherError = (e: ApiError | null | undefined) => typeof e?.code === 'string' && /^VOUCHER_|^TOO_MANY$/.test(e.code);

/** The price shown with a code: the server's figures, never worked out on the page. */
export const quotedFor = (q: VoucherQuote | null, offerCode: string) => (q && q.offer === offerCode ? q : null);
