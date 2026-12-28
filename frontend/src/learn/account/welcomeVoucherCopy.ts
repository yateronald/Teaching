// The welcome voucher of a new account, in words: the window shown after the sign-up, the
// line kept at the top of the learner's pages until it ends, the reminder of the last day
// and the summary before the payment. Four reading languages; plan names stay in Latin
// letters and prices in US dollars. Light on purpose: the frame of every page loads it.
import { dateTag, locale } from '../../locale/core';
import type { Lang } from '../types';
import type { BillingPeriod, PaidPlanTier } from './billingApi';
import type { WelcomeVoucher } from './store';

const TIER_NAME: Record<PaidPlanTier, string> = { standard: 'Standard', exam: 'Exam Simulator', premium: 'Premium' };

/** Full days left, the day it ends counting as one (never less than 1 while it runs). */
export const voucherDaysLeft = (v: Pick<WelcomeVoucher, 'ends_at'>, now = Date.now()): number =>
  Math.max(1, Math.ceil((new Date(v.ends_at).getTime() - now) / 86_400_000));

export function welcomeVoucherCopy(lang: Lang) {
  const index = lang === 'fr' ? 1 : locale() === 'hi' ? 2 : locale() === 'pa' ? 3 : 0;
  const t = (en: string, fr: string, hi: string, pa: string) => [en, fr, hi, pa][index];
  const tag = dateTag(lang, 'en-GB', 'fr-FR');
  const day = (iso: string) => new Date(iso).toLocaleDateString(tag, { day: 'numeric', month: 'long' });
  const date = (iso: string) => new Date(iso).toLocaleDateString(tag, { day: 'numeric', month: 'long', year: 'numeric' });
  // 24-hour clock in every language ("03:00 pm" is long, and unusual next to a date).
  const time = (iso: string) => new Date(iso).toLocaleTimeString(`${tag}-u-hc-h23`, { hour: '2-digit', minute: '2-digit' });
  const or = t('or', 'ou', 'या', 'ਜਾਂ');
  /** « Standard or Premium », « Standard, Exam Simulator or Premium » */
  const plans = (tiers: PaidPlanTier[]) => {
    const names = tiers.map(x => TIER_NAME[x]);
    return names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} ${or} ${names[names.length - 1]}`;
  };
  const off = (p: number) => t(`${p}% off`, `-${p} %`, `${p}% की छूट`, `${p}% ਛੋਟ`);
  const endsAt = (iso: string) => t(
    `Ends on ${day(iso)} at ${time(iso)}`, `Se termine le ${day(iso)} à ${time(iso)}`,
    `${day(iso)} को ${time(iso)} बजे समाप्त`, `${day(iso)} ਨੂੰ ${time(iso)} ਵਜੇ ਖ਼ਤਮ`);
  const validUntil = (iso: string) => t(
    `Valid until ${date(iso)}`, `Valable jusqu’au ${date(iso)}`, `${date(iso)} तक मान्य`, `${date(iso)} ਤੱਕ ਵੈਧ`);
  const left = (n: number) => (n <= 1
    ? t('last day', 'dernier jour', 'आख़िरी दिन', 'ਆਖ਼ਰੀ ਦਿਨ')
    : t(`${n} days left`, `encore ${n} jours`, `${n} दिन बाकी`, `${n} ਦਿਨ ਬਾਕੀ`));

  return {
    tierName: (tier: PaidPlanTier) => TIER_NAME[tier],
    /** The voucher among the learner's codes, and on the payment window. */
    name: t('Welcome voucher', 'Bon de bienvenue', 'वेलकम वाउचर', 'ਵੈਲਕਮ ਵਾਊਚਰ'),
    off,
    plans,
    validUntil,
    endsAt,
    /** « Valid until 4 January 2027 · 7 days left », or the hour on the last day. */
    when: (v: Pick<WelcomeVoucher, 'ends_at' | 'last_day'>) => (v.last_day ? endsAt(v.ends_at) : `${validUntil(v.ends_at)} · ${left(voucherDaysLeft(v))}`),
    close: t('Close', 'Fermer', 'बंद करें', 'ਬੰਦ ਕਰੋ'),

    // ── The window after the sign-up ──
    title: t('A welcome gift for you', 'Un cadeau de bienvenue pour vous', 'आपके लिए स्वागत उपहार', 'ਤੁਹਾਡੇ ਲਈ ਸੁਆਗਤ ਤੋਹਫ਼ਾ'),
    lead: t(
      'Thank you for joining us. Here is a gift voucher for your first plan.',
      'Merci de nous avoir rejoints. Voici un bon de réduction pour votre première formule.',
      'हमसे जुड़ने के लिए धन्यवाद। आपके पहले प्लान के लिए यह गिफ़्ट वाउचर है।',
      'ਸਾਡੇ ਨਾਲ ਜੁੜਨ ਲਈ ਧੰਨਵਾਦ। ਤੁਹਾਡੇ ਪਹਿਲੇ ਪਲਾਨ ਲਈ ਇਹ ਗਿਫ਼ਟ ਵਾਊਚਰ ਹੈ।'),
    /** Under the large figure: « on your first Standard or Premium plan ». */
    onPlans: (tiers: PaidPlanTier[]) => t(
      `on your first ${plans(tiers)} plan`, `sur votre première formule ${plans(tiers)}`,
      `आपके पहले ${plans(tiers)} प्लान पर`, `ਤੁਹਾਡੇ ਪਹਿਲੇ ${plans(tiers)} ਪਲਾਨ ਉੱਤੇ`),
    redeem: t('Redeem my voucher', 'Utiliser mon bon', 'वाउचर इस्तेमाल करें', 'ਵਾਊਚਰ ਵਰਤੋ'),
    later: t('Later', 'Plus tard', 'बाद में', 'ਬਾਅਦ ਵਿੱਚ'),
    stays: t(
      'No hurry: it stays at the top of your pages until it ends.',
      'Rien ne presse : il reste affiché en haut de vos pages jusqu’à sa date de fin.',
      'कोई जल्दी नहीं: यह समाप्त होने तक आपके पेजों के ऊपर दिखता रहेगा।',
      'ਕੋਈ ਕਾਹਲੀ ਨਹੀਂ: ਇਹ ਖ਼ਤਮ ਹੋਣ ਤੱਕ ਤੁਹਾਡੇ ਪੰਨਿਆਂ ਦੇ ਉੱਪਰ ਦਿਸਦਾ ਰਹੇਗਾ।'),

    // ── The reminder of the last day ──
    lastTitle: t('Last day for your welcome voucher', 'Dernier jour pour votre bon de bienvenue', 'आपके वेलकम वाउचर का आख़िरी दिन', 'ਤੁਹਾਡੇ ਵੈਲਕਮ ਵਾਊਚਰ ਦਾ ਆਖ਼ਰੀ ਦਿਨ'),
    lastText: (p: number, iso: string) => t(
      `Your ${p}% off ends on ${day(iso)} at ${time(iso)}. After that, plans are at their usual price.`,
      `Votre réduction de ${p} % se termine le ${day(iso)} à ${time(iso)}. Ensuite, les formules reviennent à leur prix habituel.`,
      `आपकी ${p}% की छूट ${day(iso)} को ${time(iso)} बजे समाप्त हो जाएगी। उसके बाद प्लान अपनी सामान्य क़ीमत पर मिलेंगे।`,
      `ਤੁਹਾਡੀ ${p}% ਛੋਟ ${day(iso)} ਨੂੰ ${time(iso)} ਵਜੇ ਖ਼ਤਮ ਹੋ ਜਾਵੇਗੀ। ਉਸ ਤੋਂ ਬਾਅਦ ਪਲਾਨ ਆਪਣੀ ਆਮ ਕੀਮਤ ਉੱਤੇ ਮਿਲਣਗੇ।`),
    redeemNow: t('Redeem now', 'En profiter maintenant', 'अभी इस्तेमाल करें', 'ਹੁਣੇ ਵਰਤੋ'),
    noThanks: t('No, thanks', 'Non, merci', 'नहीं, धन्यवाद', 'ਨਹੀਂ, ਧੰਨਵਾਦ'),

    // ── The line at the top of the pages ──
    bannerLabel: t('Your welcome voucher', 'Votre bon de bienvenue', 'आपका वेलकम वाउचर', 'ਤੁਹਾਡਾ ਵੈਲਕਮ ਵਾਊਚਰ'),
    banner: (p: number, tiers: PaidPlanTier[]) => t(
      `Welcome gift: ${p}% off your first ${plans(tiers)} plan`,
      `Cadeau de bienvenue : -${p} % sur votre première formule ${plans(tiers)}`,
      `स्वागत उपहार: आपके पहले ${plans(tiers)} प्लान पर ${p}% की छूट`,
      `ਸੁਆਗਤ ਤੋਹਫ਼ਾ: ਤੁਹਾਡੇ ਪਹਿਲੇ ${plans(tiers)} ਪਲਾਨ ਉੱਤੇ ${p}% ਛੋਟ`),
    /** Short, beside the line: « until 4 January », or the hour on the last day. */
    bannerWhen: (v: Pick<WelcomeVoucher, 'ends_at' | 'last_day'>) => (v.last_day
      ? t(`last day, until ${time(v.ends_at)}`, `dernier jour, jusqu’à ${time(v.ends_at)}`, `आख़िरी दिन, ${time(v.ends_at)} बजे तक`, `ਆਖ਼ਰੀ ਦਿਨ, ${time(v.ends_at)} ਵਜੇ ਤੱਕ`)
      : t(`until ${day(v.ends_at)}`, `jusqu’au ${day(v.ends_at)}`, `${day(v.ends_at)} तक`, `${day(v.ends_at)} ਤੱਕ`)),
    bannerRedeem: t('Redeem', 'En profiter', 'इस्तेमाल करें', 'ਵਰਤੋ'),

    // ── A voucher given by the team (by name, or to a group): the same line and the same summary ──
    offerLabel: t('Your offer', 'Votre offre', 'आपका ऑफ़र', 'ਤੁਹਾਡਾ ਆਫ਼ਰ'),
    /** « $5 off », for a voucher of a fixed amount (the amount already written as a price). */
    offAmount: (amount: string) => t(`${amount} off`, `-${amount}`, `${amount} की छूट`, `${amount} ਛੋਟ`),
    /** « New Year offer: 20% off Standard or Premium » — the name is the one the team gave. */
    offerBanner: (name: string, offText: string, tiers: PaidPlanTier[]) => t(
      `${name}: ${offText} ${plans(tiers)}`,
      `${name} : ${offText} sur ${plans(tiers)}`,
      `${name}: ${plans(tiers)} पर ${offText}`,
      `${name}: ${plans(tiers)} ਉੱਤੇ ${offText}`),
    /** Under the title of the summary: « 20% off · Valid until 4 January 2027 · 7 days left », or the discount alone when it has no end date. */
    offerWhen: (offText: string, v: { ends_at: string | null; last_day: boolean }) => (v.ends_at
      ? `${offText} · ${v.last_day ? endsAt(v.ends_at) : `${validUntil(v.ends_at)} · ${left(voucherDaysLeft({ ends_at: v.ends_at }))}`}`
      : offText),
    /** The line of the discount in the summary: « Offer code (−20%) », « Offer code (−$5) ». */
    offerLine: (p: number | null, amount: string) => {
      const minus = p == null ? `−${amount}` : t(`−${p}%`, `-${p} %`, `−${p}%`, `−${p}%`);
      return t(`Offer code (${minus})`, `Code de réduction (${minus})`, `ऑफ़र कोड (${minus})`, `ਆਫ਼ਰ ਕੋਡ (${minus})`);
    },

    // ── The summary before the payment ──
    sumTitle: t('Your welcome voucher', 'Votre bon de bienvenue', 'आपका वेलकम वाउचर', 'ਤੁਹਾਡਾ ਵੈਲਕਮ ਵਾਊਚਰ'),
    choosePlan: t('Choose your plan', 'Choisissez votre formule', 'अपना प्लान चुनें', 'ਆਪਣਾ ਪਲਾਨ ਚੁਣੋ'),
    duration: t('Duration', 'Durée', 'अवधि', 'ਮਿਆਦ'),
    period: (p: BillingPeriod | null, days: number) => {
      const months = p === 'monthly' ? 1 : p === 'quarterly' ? 3 : p === 'semiannual' ? 6 : p === 'yearly' ? 12 : 0;
      if (!months) return t(`${days} days`, `${days} jours`, `${days} दिन`, `${days} ਦਿਨ`);
      return months === 1
        ? t('1 month', '1 mois', '1 महीना', '1 ਮਹੀਨਾ')
        : t(`${months} months`, `${months} mois`, `${months} महीने`, `${months} ਮਹੀਨੇ`);
    },
    opens: (tier: PaidPlanTier) => (tier === 'standard'
      ? t('Every course from A1 to C2, the practice library and the dictations.',
        'Tous les cours de A1 à C2, les exercices et les dictées.',
        'A1 से C2 तक सभी कोर्स, अभ्यास और डिक्टेशन।',
        'A1 ਤੋਂ C2 ਤੱਕ ਸਾਰੇ ਕੋਰਸ, ਅਭਿਆਸ ਅਤੇ ਡਿਕਟੇਸ਼ਨ।')
      : tier === 'exam'
        ? t('The TCF Exam Simulator: reading, listening, writing and speaking.',
          'Le simulateur d’examen TCF : compréhension écrite et orale, expression écrite et orale.',
          'TCF Exam Simulator: पढ़ना, सुनना, लिखना और बोलना।',
          'TCF Exam Simulator: ਪੜ੍ਹਨਾ, ਸੁਣਨਾ, ਲਿਖਣਾ ਅਤੇ ਬੋਲਣਾ।')
        : t('Every course and the TCF Exam Simulator, together.',
          'Tous les cours et le simulateur d’examen TCF, réunis.',
          'सभी कोर्स और TCF Exam Simulator, एक साथ।',
          'ਸਾਰੇ ਕੋਰਸ ਅਤੇ TCF Exam Simulator, ਇਕੱਠੇ।')),
    linePlan: t('Plan', 'Formule', 'प्लान', 'ਪਲਾਨ'),
    lineAccess: t('Access', 'Accès', 'एक्सेस', 'ਪਹੁੰਚ'),
    days: (n: number) => t(`${n} days`, `${n} jours`, `${n} दिन`, `${n} ਦਿਨ`),
    linePrice: t('Usual price', 'Prix habituel', 'सामान्य क़ीमत', 'ਆਮ ਕੀਮਤ'),
    lineVoucher: (p: number) => t(`Welcome voucher (−${p}%)`, `Bon de bienvenue (-${p} %)`, `वेलकम वाउचर (−${p}%)`, `ਵੈਲਕਮ ਵਾਊਚਰ (−${p}%)`),
    lineTotal: t('You pay', 'Vous payez', 'आप चुकाएँगे', 'ਤੁਸੀਂ ਭਰੋਗੇ'),
    once: t('One payment. No automatic renewal.', 'Un seul paiement, sans renouvellement automatique.',
      'एक बार का भुगतान। अपने-आप नवीनीकरण नहीं।', 'ਇੱਕ ਵਾਰ ਦਾ ਭੁਗਤਾਨ। ਆਪਣੇ-ਆਪ ਨਵੀਨੀਕਰਨ ਨਹੀਂ।'),
    tax: t('Taxes may be added on the payment page, depending on your country.',
      'Des taxes peuvent s’ajouter sur la page de paiement, selon votre pays.',
      'आपके देश के अनुसार भुगतान पेज पर टैक्स जुड़ सकता है।',
      'ਤੁਹਾਡੇ ਦੇਸ਼ ਅਨੁਸਾਰ ਭੁਗਤਾਨ ਪੰਨੇ ਉੱਤੇ ਟੈਕਸ ਜੁੜ ਸਕਦਾ ਹੈ।'),
    trustPage: t('Encrypted payment page', 'Page de paiement chiffrée', 'एन्क्रिप्टेड भुगतान पेज', 'ਇਨਕ੍ਰਿਪਟਡ ਭੁਗਤਾਨ ਪੰਨਾ'),
    trustNow: t('Open as soon as the payment is confirmed', 'Accès dès la confirmation du paiement',
      'भुगतान की पुष्टि होते ही एक्सेस चालू', 'ਭੁਗਤਾਨ ਦੀ ਪੁਸ਼ਟੀ ਹੁੰਦੇ ਹੀ ਪਹੁੰਚ ਚਾਲੂ'),
    pay: (amount: string) => t(`Pay ${amount} securely`, `Payer ${amount} en toute sécurité`, `${amount} का सुरक्षित भुगतान करें`, `${amount} ਦਾ ਸੁਰੱਖਿਅਤ ਭੁਗਤਾਨ ਕਰੋ`),
    paying: t('Opening the secure payment…', 'Ouverture du paiement sécurisé…', 'सुरक्षित भुगतान खुल रहा है…', 'ਸੁਰੱਖਿਅਤ ਭੁਗਤਾਨ ਖੁੱਲ੍ਹ ਰਿਹਾ ਹੈ…'),
    notNow: t('Not now', 'Pas maintenant', 'अभी नहीं', 'ਹੁਣ ਨਹੀਂ'),
    compare: t('Compare the plans', 'Comparer les formules', 'प्लान की तुलना करें', 'ਪਲਾਨਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ'),
    gone: t(
      'This voucher can no longer be used. The plans are still available at their usual price.',
      'Ce bon ne peut plus être utilisé. Les formules restent disponibles à leur prix habituel.',
      'यह वाउचर अब इस्तेमाल नहीं किया जा सकता। प्लान अपनी सामान्य क़ीमत पर उपलब्ध हैं।',
      'ਇਹ ਵਾਊਚਰ ਹੁਣ ਵਰਤਿਆ ਨਹੀਂ ਜਾ ਸਕਦਾ। ਪਲਾਨ ਆਪਣੀ ਆਮ ਕੀਮਤ ਉੱਤੇ ਉਪਲਬਧ ਹਨ।'),
  };
}
