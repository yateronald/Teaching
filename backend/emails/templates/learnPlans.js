// Emails about the days of a plan (services/planNotices.js), in English or French:
//   trialStarted   the free trial of a new account: what it opens, until when
//   endingSoon     a trial, offered days, a plan or offered exam series that end in a few days
// Same layout as every other learner email (base.js).
const { baseHtml, detailCard, ctaButton, escapeHtml, BRAND } = require('./base');

const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

const hello = (fr, name) => `
      <p style="margin:0 0 14px; font-size:15px; color:#0f172a;">
        ${fr ? 'Bonjour' : 'Hi'} <strong>${escapeHtml(name || (fr ? '' : 'there'))}</strong>,
      </p>`;

const para = (html) => `
      <p style="margin:0 0 20px; font-size:14.5px; color:#475569; line-height:1.65;">${html}</p>`;

/** A last word under the button, as plain small text. */
const footnote = (html) => `
      <p style="margin:0 0 10px; font-family:${SANS}; font-size:13px; line-height:1.6; color:${BRAND.textMuted}; text-align:center;">${html}</p>`;

const link = (href, label) => `<a href="${escapeHtml(href)}" style="color:${BRAND.primary}; font-weight:600;">${escapeHtml(label)}</a>`;

/** lines: [{ label, value, strong? }], plain text. */
const lineRows = (lines) => lines.map((l) => ({ label: l.label, value: l.strong ? `<strong>${escapeHtml(l.value)}</strong>` : escapeHtml(l.value) }));
const lineText = (lines, fr) => lines.map((l) => `${l.label}${fr ? ' :' : ':'} ${l.value}`).join('\n');
const daysOf = (days, fr) => (fr ? `${days} jour${days > 1 ? 's' : ''}` : `${days} day${days > 1 ? 's' : ''}`);

/**
 * The free trial of a new account has started.
 *   lines    what it opens, part by part, and its last day
 *   reminds  true when an email will say that the end is near
 */
function trialStarted({ lang, name, days, untilLabel, lines, reminds, startUrl, plansUrl }) {
    const fr = lang === 'fr';
    const daysLabel = daysOf(days, fr);
    const subject = fr ? `Votre essai gratuit de ${daysLabel} a commencé` : `Your ${days}-day free trial has started`;
    const title = fr ? 'Bienvenue, votre essai gratuit a commencé' : 'Welcome, your free trial has started';
    const preheader = fr ? `Il est ouvert jusqu’au ${untilLabel}, sans paiement et sans carte.` : `It is open until ${untilLabel}, with no payment and no card.`;
    const after = fr
        ? `À la fin de l’essai, votre compte reste ouvert et devient gratuit : rien n’est facturé et votre progression reste enregistrée.${reminds ? ' Nous vous écrirons avant la fin.' : ''}`
        : `When the trial ends, your account stays open and becomes free: nothing is charged and your progress stays saved.${reminds ? ' We will write to you before it ends.' : ''}`;
    const bodyHtml = `
      ${hello(fr, name)}
      ${para(fr
        ? `Votre compte est prêt. Pour bien commencer, vous avez <strong>${escapeHtml(daysLabel)} d’essai gratuit</strong>, sans paiement et sans carte. Il est déjà ouvert.`
        : `Your account is ready. To start well, you have a <strong>${days}-day free trial</strong>, with no payment and no card. It is already open.`)}
      ${detailCard({ title: fr ? 'Votre essai gratuit' : 'Your free trial', rows: lineRows(lines) })}
      ${ctaButton({ label: fr ? 'Commencer à apprendre' : 'Start learning', href: startUrl })}
      ${footnote(`${after}<br />${link(plansUrl, fr ? 'Voir les formules' : 'See the plans')}`)}`;
    const text = fr
        ? `Bonjour ${name || ''},\n\nVotre compte est prêt, avec ${daysLabel} d’essai gratuit, sans paiement et sans carte.\n\n${lineText(lines, fr)}\n\nCommencer : ${startUrl}\n\n${after}\nLes formules : ${plansUrl}`
        : `Hi ${name || 'there'},\n\nYour account is ready, with a ${days}-day free trial, with no payment and no card.\n\n${lineText(lines, fr)}\n\nStart learning: ${startUrl}\n\n${after}\nThe plans: ${plansUrl}`;
    return {
        subject,
        html: baseHtml({ subject, preheader, eyebrow: fr ? 'ESSAI GRATUIT' : 'FREE TRIAL', title, bodyHtml, lang }),
        text,
    };
}

/**
 * Something ends soon.
 *   what      'trial' | 'offered' (days given or earned) | 'plan' | 'series'
 *   inLabel   "in 1 day", "in 12 hours"
 *   untilLabel  the day and the time
 *   planLabel   Standard, Exam Simulator or Premium (offered days, plan)
 *   lines     when it ends, what stays open after it
 */
function endingSoon({ lang, name, what, inLabel, untilLabel, planLabel, lines, plansUrl }) {
    const fr = lang === 'fr';
    const W = {
        trial: fr
            ? { s: 'Votre essai gratuit se termine', lead: 'Votre essai gratuit se termine', offer: 'Pour garder tous les cours et l’entraînement à l’examen, choisissez une formule avant cette date. Vous reprendrez là où vous en êtes.', cta: 'Voir les formules', eyebrow: 'ESSAI GRATUIT', foot: 'Sans formule, vous n’avez rien à faire : rien n’est facturé et votre compte reste ouvert.' }
            : { s: 'Your free trial ends', lead: 'Your free trial ends', offer: 'To keep every course and the exam practice, choose a plan before that date. You will carry on where you are.', cta: 'See the plans', eyebrow: 'FREE TRIAL', foot: 'If you do not want a plan, there is nothing to do: nothing is charged and your account stays open.' },
        offered: fr
            ? { s: `Vos jours offerts de ${planLabel} se terminent`, lead: `Vos jours offerts de ${planLabel} se terminent`, offer: 'Pour garder votre accès sans coupure, choisissez une formule avant cette date.', cta: 'Voir les formules', eyebrow: 'VOTRE ACCÈS', foot: 'Sans formule, vous n’avez rien à faire : rien n’est facturé et votre compte reste ouvert.' }
            : { s: `Your free days of ${planLabel} end`, lead: `Your free days of ${planLabel} end`, offer: 'To keep your access without a break, choose a plan before that date.', cta: 'See the plans', eyebrow: 'YOUR ACCESS', foot: 'If you do not want a plan, there is nothing to do: nothing is charged and your account stays open.' },
        plan: fr
            ? { s: `Votre formule ${planLabel} se termine`, lead: `Votre formule ${planLabel} se termine`, offer: 'Prolongez-la maintenant pour garder votre accès sans coupure : les nouveaux jours s’ajoutent après cette date, vous ne perdez rien.', cta: 'Prolonger ma formule', eyebrow: 'VOTRE FORMULE', foot: 'Rien n’est facturé sans votre accord.' }
            : { s: `Your ${planLabel} plan ends`, lead: `Your ${planLabel} plan ends`, offer: 'Extend it now to keep your access without a break: the new days are added after that date, so you lose nothing.', cta: 'Extend my plan', eyebrow: 'YOUR PLAN', foot: 'Nothing is charged without your agreement.' },
        series: fr
            ? { s: 'Vos séries offertes se ferment', lead: 'Vos séries offertes du TCF Canada se ferment', offer: 'Pour continuer à vous entraîner sur toutes les séries, choisissez une formule avec le Simulateur d’examen.', cta: 'Voir les formules', eyebrow: 'VOTRE ACCÈS', foot: 'Sans formule, vous n’avez rien à faire : les séries gratuites restent ouvertes.' }
            : { s: 'Your exam series close', lead: 'The TCF Canada series we gave you close', offer: 'To keep practising on every series, choose a plan with the Exam Simulator.', cta: 'See the plans', eyebrow: 'YOUR ACCESS', foot: 'If you do not want a plan, there is nothing to do: the free series stay open.' },
    }[what];
    const subject = `${W.s} ${inLabel}`;
    const preheader = fr ? `Fin le ${untilLabel}.` : `It ends on ${untilLabel}.`;
    const bodyHtml = `
      ${hello(fr, name)}
      ${para(`${escapeHtml(W.lead)} <strong>${escapeHtml(inLabel)}</strong>, ${fr ? 'le' : 'on'} ${escapeHtml(untilLabel)}. ${escapeHtml(W.offer)}`)}
      ${detailCard({ title: fr ? 'Ce qui change' : 'What changes', rows: lineRows(lines) })}
      ${ctaButton({ label: W.cta, href: plansUrl })}
      ${footnote(escapeHtml(W.foot))}`;
    const text = fr
        ? `Bonjour ${name || ''},\n\n${W.lead} ${inLabel}, le ${untilLabel}. ${W.offer}\n\n${lineText(lines, fr)}\n\n${W.cta} : ${plansUrl}\n\n${W.foot}`
        : `Hi ${name || 'there'},\n\n${W.lead} ${inLabel}, on ${untilLabel}. ${W.offer}\n\n${lineText(lines, fr)}\n\n${W.cta}: ${plansUrl}\n\n${W.foot}`;
    return {
        subject,
        html: baseHtml({ subject, preheader, eyebrow: W.eyebrow, title: subject, bodyHtml, lang }),
        text,
    };
}

module.exports = require('../language').inMailLanguage({ trialStarted, endingSoon });
