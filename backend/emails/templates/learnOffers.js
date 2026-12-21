// Emails of the special offers (services/learnOffers.js), in English or French:
//   voucher      a code for the person, with what it takes off and until when
//   freeAccess   days of a plan offered to a free account
//   extension    more days on the plan the person already has
// Same layout as every other learner email (base.js).
const { baseHtml, detailCard, ctaButton, infoStrip, escapeHtml, BRAND } = require('./base');

const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const MONO = "'SFMono-Regular', Menlo, Consolas, monospace";

const hello = (fr, name) => `
      <p style="margin:0 0 14px; font-size:15px; color:#0f172a;">
        ${fr ? 'Bonjour' : 'Hi'} <strong>${escapeHtml(name || (fr ? '' : 'there'))}</strong>,
      </p>`;

const para = (html) => `
      <p style="margin:0 0 20px; font-size:14.5px; color:#475569; line-height:1.65;">${html}</p>`;

/** The words the team wrote for this offer, set apart as their own note. */
const note = (fr, message) => (message ? `
      <table width="100%" cellspacing="0" cellpadding="0" border="0" role="presentation" style="margin: 0 0 22px;">
        <tr>
          <td style="border-left: 3px solid ${BRAND.primary}; padding: 4px 0 4px 16px; font-family: ${SANS};">
            <span style="display:block; font-size:11px; font-weight:700; letter-spacing:0.9px; text-transform:uppercase; color:${BRAND.textMuted}; margin-bottom:6px;">${fr ? 'Un mot de l’équipe' : 'A note from the team'}</span>
            <span style="font-size:14.5px; line-height:1.65; color:${BRAND.textBody}; white-space:pre-line;">${escapeHtml(message)}</span>
          </td>
        </tr>
      </table>` : '');

/** The code itself, large and easy to copy. */
const codeBlock = (fr, code) => `
      <table width="100%" cellspacing="0" cellpadding="0" border="0" role="presentation" style="margin: 0 0 22px;">
        <tr>
          <td align="center" style="background:${BRAND.surface}; border: 1.5px dashed ${BRAND.primary}; border-radius: 10px; padding: 18px 16px;">
            <span style="display:block; font-family:${SANS}; font-size:11px; font-weight:700; letter-spacing:0.9px; text-transform:uppercase; color:${BRAND.textMuted}; margin-bottom:8px;">${fr ? 'Votre code' : 'Your code'}</span>
            <span style="font-family:${MONO}; font-size:26px; font-weight:700; letter-spacing:3px; color:${BRAND.primary};">${escapeHtml(code)}</span>
          </td>
        </tr>
      </table>`;

/**
 * A voucher for the person.
 *   discountLabel  "20 %" or "US$10.00"
 *   plansLabel     the plans it applies to ("every plan" when all)
 *   untilLabel     its last day, or null
 */
function voucher({ lang, name, title, message, code, discountLabel, plansLabel, untilLabel, uses, applyUrl }) {
    const fr = lang === 'fr';
    const subject = fr ? `${title} : ${discountLabel} de réduction pour vous` : `${title}: ${discountLabel} off for you`;
    const preheader = fr
        ? `Votre code ${code} vous fait profiter de ${discountLabel} de réduction${untilLabel ? ` jusqu’au ${untilLabel}` : ''}.`
        : `Your code ${code} takes ${discountLabel} off${untilLabel ? ` until ${untilLabel}` : ''}.`;
    const rows = [
        { label: fr ? 'Réduction' : 'Discount', value: `<strong>${escapeHtml(discountLabel)}</strong>` },
        { label: fr ? 'Valable sur' : 'Valid on', value: escapeHtml(plansLabel) },
        { label: fr ? 'Jusqu’au' : 'Valid until', value: untilLabel ? escapeHtml(untilLabel) : null },
        { label: fr ? 'Utilisation' : 'Use', value: uses > 1 ? escapeHtml(fr ? `${uses} paiements` : `${uses} payments`) : escapeHtml(fr ? 'Un paiement' : 'One payment') },
    ];
    const bodyHtml = `
      ${hello(fr, name)}
      ${para(fr
        ? 'Nous avons une offre spéciale pour vous. Saisissez ce code au moment de choisir votre formule : la réduction s’applique tout de suite, avant le paiement.'
        : 'We have a special offer for you. Enter this code when you choose your plan: the discount is applied straight away, before you pay.')}
      ${note(fr, message)}
      ${codeBlock(fr, code)}
      ${detailCard({ title: fr ? 'Votre offre' : 'Your offer', rows })}
      ${ctaButton({ label: fr ? 'Utiliser mon code' : 'Use my code', href: applyUrl })}
      ${infoStrip({
        tone: 'muted',
        text: fr
            ? 'Ce code est lié à votre compte : connectez-vous avec cette adresse email pour l’utiliser.'
            : 'This code is linked to your account: sign in with this email address to use it.',
      })}`;
    const text = fr
        ? `Bonjour ${name || ''},\n\nNous avons une offre spéciale pour vous : ${discountLabel} de réduction.\n\nVotre code : ${code}\nValable sur : ${plansLabel}${untilLabel ? `\nJusqu’au : ${untilLabel}` : ''}${message ? `\n\n${message}` : ''}\n\nUtiliser mon code : ${applyUrl}`
        : `Hi ${name || 'there'},\n\nWe have a special offer for you: ${discountLabel} off.\n\nYour code: ${code}\nValid on: ${plansLabel}${untilLabel ? `\nValid until: ${untilLabel}` : ''}${message ? `\n\n${message}` : ''}\n\nUse my code: ${applyUrl}`;
    return {
        subject,
        html: baseHtml({ subject, preheader, eyebrow: fr ? 'OFFRE SPÉCIALE' : 'SPECIAL OFFER', title, bodyHtml, lang }),
        text,
    };
}

/** Days of a plan offered to a free account. */
function freeAccess({ lang, name, title, message, days, planLabel, includes, untilLabel, credits, startUrl }) {
    const fr = lang === 'fr';
    const daysLabel = fr ? `${days} jour${days > 1 ? 's' : ''}` : `${days} day${days > 1 ? 's' : ''}`;
    const subject = fr ? `${daysLabel} de ${planLabel} offerts` : `${daysLabel} of ${planLabel}, on us`;
    const preheader = fr
        ? `Votre accès ${planLabel} est ouvert jusqu’au ${untilLabel}.`
        : `Your ${planLabel} access is open until ${untilLabel}.`;
    const rows = [
        { label: fr ? 'Formule' : 'Plan', value: `<strong>${escapeHtml(planLabel)}</strong>` },
        { label: fr ? 'Ce qui est ouvert' : 'What is open', value: escapeHtml(includes) },
        { label: fr ? 'Durée' : 'Length', value: escapeHtml(daysLabel) },
        { label: fr ? 'Jusqu’au' : 'Until', value: escapeHtml(untilLabel) },
        { label: fr ? 'Corrections IA' : 'AI corrections', value: credits ? escapeHtml(credits) : null },
    ];
    const bodyHtml = `
      ${hello(fr, name)}
      ${para(fr
        ? `Bonne nouvelle : nous vous offrons <strong>${escapeHtml(daysLabel)} de ${escapeHtml(planLabel)}</strong>. Votre accès est déjà ouvert, sans paiement et sans carte.`
        : `Good news: we are giving you <strong>${escapeHtml(daysLabel)} of ${escapeHtml(planLabel)}</strong>. Your access is already open, with no payment and no card.`)}
      ${note(fr, message)}
      ${detailCard({ title: fr ? 'Votre accès offert' : 'Your free access', rows })}
      ${ctaButton({ label: fr ? 'Commencer maintenant' : 'Start now', href: startUrl })}
      ${infoStrip({
        tone: 'muted',
        text: fr
            ? `À la fin de cette période, votre compte redevient gratuit, sans rien à faire. Votre progression reste enregistrée.`
            : 'When this period ends, your account simply goes back to free: there is nothing to cancel. Your progress stays saved.',
      })}`;
    const text = fr
        ? `Bonjour ${name || ''},\n\nNous vous offrons ${daysLabel} de ${planLabel} (${includes}), jusqu’au ${untilLabel}.${credits ? `\nCorrections IA : ${credits}` : ''}${message ? `\n\n${message}` : ''}\n\nCommencer : ${startUrl}`
        : `Hi ${name || 'there'},\n\nWe are giving you ${daysLabel} of ${planLabel} (${includes}), until ${untilLabel}.${credits ? `\nAI corrections: ${credits}` : ''}${message ? `\n\n${message}` : ''}\n\nStart now: ${startUrl}`;
    return {
        subject,
        html: baseHtml({ subject, preheader, eyebrow: fr ? 'ACCÈS OFFERT' : 'FREE ACCESS', title, bodyHtml, lang }),
        text,
    };
}

/**
 * More days on the plan the person has.
 *   lines  one per part extended: { label, untilLabel }
 */
function extension({ lang, name, title, message, days, lines, credits, accountUrl }) {
    const fr = lang === 'fr';
    const daysLabel = fr ? `${days} jour${days > 1 ? 's' : ''}` : `${days} day${days > 1 ? 's' : ''}`;
    const subject = fr ? `${daysLabel} de plus sur votre abonnement` : `${daysLabel} added to your subscription`;
    const preheader = fr
        ? `Nous avons ajouté ${daysLabel} à votre abonnement, offerts.`
        : `We have added ${daysLabel} to your subscription, on us.`;
    const rows = [
        { label: fr ? 'Jours ajoutés' : 'Days added', value: `<strong>+ ${escapeHtml(daysLabel)}</strong>` },
        ...lines.map((l) => ({
            label: escapeHtml(l.label),
            value: escapeHtml(fr ? `jusqu’au ${l.untilLabel}` : `until ${l.untilLabel}`),
        })),
        { label: fr ? 'Corrections IA en plus' : 'Extra AI corrections', value: credits ? escapeHtml(credits) : null },
    ];
    const bodyHtml = `
      ${hello(fr, name)}
      ${para(fr
        ? `Merci d’apprendre avec nous. Pour vous remercier, nous avons ajouté <strong>${escapeHtml(daysLabel)}</strong> à votre abonnement, sans frais.`
        : `Thank you for learning with us. As a thank-you, we have added <strong>${escapeHtml(daysLabel)}</strong> to your subscription, free of charge.`)}
      ${note(fr, message)}
      ${detailCard({ title: fr ? 'Ce qui est prolongé' : 'What is extended', rows })}
      ${ctaButton({ label: fr ? 'Voir mon abonnement' : 'View my subscription', href: accountUrl })}
      ${infoStrip({
        tone: 'muted',
        text: fr
            ? 'Rien n’est facturé pour ces jours, et votre prochain renouvellement ne change pas.'
            : 'Nothing is charged for these days, and nothing else about your plan changes.',
      })}`;
    const text = fr
        ? `Bonjour ${name || ''},\n\nNous avons ajouté ${daysLabel} à votre abonnement, sans frais.\n${lines.map((l) => `${l.label} : jusqu’au ${l.untilLabel}`).join('\n')}${credits ? `\nCorrections IA en plus : ${credits}` : ''}${message ? `\n\n${message}` : ''}\n\nMon abonnement : ${accountUrl}`
        : `Hi ${name || 'there'},\n\nWe have added ${daysLabel} to your subscription, free of charge.\n${lines.map((l) => `${l.label}: until ${l.untilLabel}`).join('\n')}${credits ? `\nExtra AI corrections: ${credits}` : ''}${message ? `\n\n${message}` : ''}\n\nMy subscription: ${accountUrl}`;
    return {
        subject,
        html: baseHtml({ subject, preheader, eyebrow: fr ? 'CADEAU' : 'A GIFT FOR YOU', title, bodyHtml, lang }),
        text,
    };
}

module.exports = { voucher, freeAccess, extension };
