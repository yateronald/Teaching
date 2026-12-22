// The free trial of a new account, in words: the plan's name, the days left, what it opens.
// Shared by the badge, the menu, the subscription page, the profile and the exam pages.
// Light on purpose: the public pages load it with the account menu.
import { dateTag, locale } from '../../locale/core';
import type { Lang } from '../types';
import type { TrialAccess } from './store';

/** « Every series » in the settings of the trial (examSeries.ALL_SERIES on the server). */
const EVERY = 999;

/** Full days left, the day it ends counting as one (never less than 1 while it runs). */
export const trialDaysLeft = (trial: TrialAccess, now = Date.now()): number =>
  Math.max(1, Math.ceil((new Date(trial.until).getTime() - now) / 86_400_000));

export const trialHasExam = (trial: TrialAccess): boolean => trial.ce > 0 || trial.co > 0 || trial.ee > 0 || trial.eo > 0;

export function trialCopy(lang: Lang) {
  const index = lang === 'fr' ? 1 : locale() === 'hi' ? 2 : locale() === 'pa' ? 3 : 0;
  const t = (en: string, fr: string, hi: string, pa: string) => [en, fr, hi, pa][index];
  const date = (iso: string) => new Date(iso).toLocaleDateString(dateTag(lang, 'en-CA', 'fr-CA'), { day: 'numeric', month: 'long', year: 'numeric' });
  /** « a, b and c » */
  const list = (parts: string[]) => (parts.length < 2 ? parts.join('')
    : `${parts.slice(0, -1).join(', ')} ${t('and', 'et', 'और', 'ਅਤੇ')} ${parts[parts.length - 1]}`);
  const reading = (n: number) => (n === EVERY
    ? t('every reading series', 'toutes les séries de compréhension écrite', 'पठन की सभी सीरीज़', 'ਪੜ੍ਹਨ ਦੀਆਂ ਸਾਰੀਆਂ ਸੀਰੀਜ਼')
    : t(`${n} more reading series`, `${n} série${n > 1 ? 's' : ''} de compréhension écrite en plus`, `पठन की ${n} और सीरीज़`, `ਪੜ੍ਹਨ ਦੀਆਂ ${n} ਹੋਰ ਸੀਰੀਜ਼`));
  const listening = (n: number) => (n === EVERY
    ? t('every listening series', 'toutes les séries de compréhension orale', 'श्रवण की सभी सीरीज़', 'ਸੁਣਨ ਦੀਆਂ ਸਾਰੀਆਂ ਸੀਰੀਜ਼')
    : t(`${n} more listening series`, `${n} série${n > 1 ? 's' : ''} de compréhension orale en plus`, `श्रवण की ${n} और सीरीज़`, `ਸੁਣਨ ਦੀਆਂ ${n} ਹੋਰ ਸੀਰੀਜ਼`));
  const writing = (n: number) => t(
    `${n} writing correction${n > 1 ? 's' : ''} by AI`, `${n} correction${n > 1 ? 's' : ''} d’expression écrite par l’IA`,
    `लेखन की ${n} AI जाँच`, `ਲਿਖਣ ਦੀ ${n} AI ਜਾਂਚ`);
  const speaking = (n: number) => t(
    `${n} speaking correction${n > 1 ? 's' : ''} by AI`, `${n} correction${n > 1 ? 's' : ''} d’expression orale par l’IA`,
    `बोलने की ${n} AI जाँच`, `ਬੋਲਣ ਦੀ ${n} AI ਜਾਂਚ`);
  return {
    name: t('Free trial', 'Essai gratuit', 'मुफ़्त ट्रायल', 'ਮੁਫ਼ਤ ਟ੍ਰਾਇਲ'),
    date,
    until: (iso: string) => t(`Until ${date(iso)}`, `Jusqu’au ${date(iso)}`, `${date(iso)} तक`, `${date(iso)} ਤੱਕ`),
    left: (n: number) => (n <= 1
      ? t('Last day', 'Dernier jour', 'आख़िरी दिन', 'ਆਖ਼ਰੀ ਦਿਨ')
      : t(`${n} days left`, `Encore ${n} jours`, `${n} दिन बाकी`, `${n} ਦਿਨ ਬਾਕੀ`)),
    /** « Every course, 3 more reading series and 2 writing corrections by AI. » */
    includes: (x: TrialAccess) => {
      const parts = [
        t('every course', 'tous les cours', 'सभी कोर्स', 'ਸਾਰੇ ਕੋਰਸ'),
        ...(x.ce > 0 ? [reading(x.ce)] : []), ...(x.co > 0 ? [listening(x.co)] : []),
        ...(x.ee > 0 ? [writing(x.ee)] : []), ...(x.eo > 0 ? [speaking(x.eo)] : []),
      ];
      return t(`Open during your trial: ${list(parts)}.`, `Ouverts pendant l’essai : ${list(parts)}.`,
        `ट्रायल के दौरान खुला: ${list(parts)}।`, `ਟ੍ਰਾਇਲ ਦੌਰਾਨ ਖੁੱਲ੍ਹਾ: ${list(parts)}।`);
    },
    keep: t(
      'Choose a plan before the end to keep everything open. Nothing is charged without your agreement.',
      'Choisissez une formule avant la fin pour tout garder ouvert. Rien n’est prélevé sans votre accord.',
      'सब कुछ खुला रखने के लिए ख़त्म होने से पहले प्लान चुनें। आपकी सहमति के बिना कोई भुगतान नहीं लिया जाता।',
      'ਸਭ ਕੁਝ ਖੁੱਲ੍ਹਾ ਰੱਖਣ ਲਈ ਖ਼ਤਮ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਪਲਾਨ ਚੁਣੋ। ਤੁਹਾਡੀ ਸਹਿਮਤੀ ਤੋਂ ਬਿਨਾਂ ਕੋਈ ਭੁਗਤਾਨ ਨਹੀਂ ਲਿਆ ਜਾਂਦਾ।'),
    seePlans: t('See the plans', 'Voir les formules', 'प्लान देखें', 'ਪਲਾਨ ਵੇਖੋ'),
    /** Beside a plan bought during the trial: it goes on until its own end. */
    beside: (iso: string) => t(
      `Your free trial also goes on until ${date(iso)}.`, `Votre essai gratuit continue aussi jusqu’au ${date(iso)}.`,
      `आपका मुफ़्त ट्रायल भी ${date(iso)} तक चलता रहेगा।`, `ਤੁਹਾਡਾ ਮੁਫ਼ਤ ਟ੍ਰਾਇਲ ਵੀ ${date(iso)} ਤੱਕ ਚੱਲਦਾ ਰਹੇਗਾ।`),
    ended: (iso: string) => t(
      `Your free trial ended on ${date(iso)}. Your progress is kept: choose a plan to open everything again.`,
      `Votre essai gratuit s’est terminé le ${date(iso)}. Vos progrès sont conservés : choisissez une formule pour tout rouvrir.`,
      `आपका मुफ़्त ट्रायल ${date(iso)} को ख़त्म हो गया। आपकी प्रगति सुरक्षित है: सब कुछ फिर खोलने के लिए प्लान चुनें।`,
      `ਤੁਹਾਡਾ ਮੁਫ਼ਤ ਟ੍ਰਾਇਲ ${date(iso)} ਨੂੰ ਖ਼ਤਮ ਹੋ ਗਿਆ। ਤੁਹਾਡੀ ਤਰੱਕੀ ਸੁਰੱਖਿਅਤ ਹੈ: ਸਭ ਕੁਝ ਮੁੜ ਖੋਲ੍ਹਣ ਲਈ ਪਲਾਨ ਚੁਣੋ।`),
    /** On a lesson that closed because the trial ended while it was open. */
    justEnded: t(
      'Your free trial has just ended. Choose a plan to continue this activity.',
      'Votre essai gratuit vient de se terminer. Choisissez une formule pour continuer cette activité.',
      'आपका मुफ़्त ट्रायल अभी ख़त्म हुआ है। यह गतिविधि जारी रखने के लिए प्लान चुनें।',
      'ਤੁਹਾਡਾ ਮੁਫ਼ਤ ਟ੍ਰਾਇਲ ਹੁਣੇ ਖ਼ਤਮ ਹੋਇਆ ਹੈ। ਇਹ ਗਤੀਵਿਧੀ ਜਾਰੀ ਰੱਖਣ ਲਈ ਪਲਾਨ ਚੁਣੋ।'),
  };
}
