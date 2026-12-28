// Emails of the special offers (services/learnOffers.js), in English or French:
//   voucher      a code for the person, with what it takes off and until when
//   freeAccess   days of a plan offered to a free account
//   examSeries   reading and listening series of the exam practice, on their own
//   extension    more days on the plan the person already has
// Same layout as every other learner email (base.js).
//
// occasion (services/learnOccasions.js, forEmail), when the offer is made for one: the email
// opens with its picture, its greeting as the title and its wishes, then says that the offer is
// for the day; the name of the offer moves to the card. Null: the standard email.
const { baseHtml, detailCard, ctaButton, escapeHtml, BRAND } = require('./base');

const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const MONO = "'SFMono-Regular', Menlo, Consolas, monospace";

const hello = (fr, name) => `
      <p style="margin:0 0 14px; font-size:15px; color:#0f172a;">
        ${fr ? 'Bonjour' : 'Hi'} <strong>${escapeHtml(name || (fr ? '' : 'there'))}</strong>,
      </p>`;

const para = (html) => `
      <p style="margin:0 0 20px; font-size:14.5px; color:#475569; line-height:1.65;">${html}</p>`;

/** The words the team wrote for this offer: read as a short personal message, signed by the team. */
const note = (fr, message) => (message ? `
      <table width="100%" cellspacing="0" cellpadding="0" border="0" role="presentation" style="margin: 0 0 26px;">
        <tr>
          <td style="font-family: ${SANS};">
            <span style="display:block; font-size:16px; line-height:1.6; color:${BRAND.text}; white-space:pre-line; word-break:break-word;">${escapeHtml(message)}</span>
            <span style="display:block; font-size:13px; line-height:1.5; font-weight:600; color:${BRAND.primary}; margin-top:8px;">${fr ? 'L’équipe Learn French with Natives' : 'The Learn French with Natives team'}</span>
          </td>
        </tr>
      </table>` : '');

/**
 * The parts of an email that an occasion changes.
 *   what      what the person receives, as the end of a sentence ("we are giving you …"), in HTML
 *   after     the sentence that follows it
 *   standard  the same parts of the standard email: { opening, subject, eyebrow, title, cardTitle }
 * Returns { opening, subject, eyebrow, title, cardTitle, picture, text }.
 */
function dressed(occasion, { what, after = '', name, subject, standard }) {
    if (!occasion) return { ...standard, picture: null, text: '' };
    const { greeting, wish, lead } = occasion;
    return {
        opening: `${wish ? para(escapeHtml(wish)) : ''}${para(`${escapeHtml(lead)} ${what}${after ? ` ${after}` : ''}`)}`,
        subject: `${greeting}: ${subject}`,
        eyebrow: occasion.name ? occasion.name.toUpperCase() : standard.eyebrow,
        title: greeting,
        cardTitle: name && name.trim().toLowerCase() !== greeting.toLowerCase() ? name : standard.cardTitle,
        picture: occasion.picture || null,
        text: `${greeting}!\n\n${wish ? `${wish}\n\n` : ''}`,
    };
}

/** A last word under the button, as plain small text. */
const footnote = (text) => `
      <p style="margin:0 0 10px; font-family:${SANS}; font-size:13px; line-height:1.6; color:${BRAND.textMuted}; text-align:center;">${text}</p>`;

/** Why the person receives an offer sent to many people, and where they stop these emails (their own choices). */
const stopLine = (fr, prefsUrl) => (prefsUrl ? `
      <p style="margin:18px 0 0; font-family:${SANS}; font-size:12px; line-height:1.6; color:${BRAND.textMuted}; text-align:center;">
        ${fr ? 'Vous recevez cet e-mail car vous avez un compte sur Learn French with Natives.' : 'You receive this email because you have an account on Learn French with Natives.'}
        <a href="${escapeHtml(prefsUrl)}" style="color:${BRAND.textMuted};">${fr ? 'Gérer ou arrêter ces e-mails' : 'Manage or stop these emails'}</a>.
      </p>` : '');
const stopText = (fr, prefsUrl) => (prefsUrl ? `\n\n${fr ? 'Gérer ou arrêter ces e-mails' : 'Manage or stop these emails'}${fr ? ' :' : ':'} ${prefsUrl}` : '');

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
 *   prefsUrl       for an offer sent to a whole group: the person's page of email choices
 */
function voucher({ lang, name, title, message, code, discountLabel, plansLabel, untilLabel, uses, applyUrl, occasion = null, prefsUrl = null }) {
    const fr = lang === 'fr';
    const look = dressed(fr ? null : occasion, {
        name: title,
        subject: `${discountLabel} off for you`,
        what: `we are offering you <strong>${escapeHtml(discountLabel)} off</strong>.`,
        after: 'Enter this code when you choose your plan: the discount is applied straight away, before you pay.',
        standard: {
            opening: para(fr
                ? 'Nous avons une offre spéciale pour vous. Saisissez ce code au moment de choisir votre formule : la réduction s’applique tout de suite, avant le paiement.'
                : 'We have a special offer for you. Enter this code when you choose your plan: the discount is applied straight away, before you pay.'),
            subject: fr ? `${title} : ${discountLabel} de réduction pour vous` : `${title}: ${discountLabel} off for you`,
            eyebrow: fr ? 'OFFRE SPÉCIALE' : 'SPECIAL OFFER',
            title,
            cardTitle: fr ? 'Votre offre' : 'Your offer',
        },
    });
    const { subject } = look;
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
      ${look.opening}
      ${note(fr, message)}
      ${codeBlock(fr, code)}
      ${detailCard({ title: look.cardTitle, rows })}
      ${ctaButton({ label: fr ? 'Utiliser mon code' : 'Use my code', href: applyUrl })}
      ${footnote(fr
        ? 'Ce code est lié à votre compte : connectez-vous avec cette adresse email pour l’utiliser.'
        : 'This code is linked to your account: sign in with this email address to use it.')}
      ${stopLine(fr, prefsUrl)}`;
    const text = (fr
        ? `Bonjour ${name || ''},\n\nNous avons une offre spéciale pour vous : ${discountLabel} de réduction.\n\nVotre code : ${code}\nValable sur : ${plansLabel}${untilLabel ? `\nJusqu’au : ${untilLabel}` : ''}${message ? `\n\n${message}` : ''}\n\nUtiliser mon code : ${applyUrl}`
        : `Hi ${name || 'there'},\n\n${look.text}We have a special offer for you: ${discountLabel} off.\n\nYour code: ${code}\nValid on: ${plansLabel}${untilLabel ? `\nValid until: ${untilLabel}` : ''}${message ? `\n\n${message}` : ''}\n\nUse my code: ${applyUrl}`) + stopText(fr, prefsUrl);
    return {
        subject,
        html: baseHtml({ subject, preheader, eyebrow: look.eyebrow, title: look.title, bodyHtml, lang, picture: look.picture }),
        text,
    };
}

/** The lines of a gift (services/learnOffers.js, giftLines), as the card and as plain text. */
const lineRows = (lines) => lines.map((l) => ({ label: l.label, value: l.strong ? `<strong>${escapeHtml(l.value)}</strong>` : escapeHtml(l.value) }));
const lineText = (lines, fr) => lines.map((l) => `${l.label}${fr ? ' :' : ':'} ${l.value}`).join('\n');
const daysOf = (days, fr) => (fr ? `${days} jour${days > 1 ? 's' : ''}` : `${days} day${days > 1 ? 's' : ''}`);

/** Days of a plan offered to a free account. lines: what is included and what is not. */
function freeAccess({ lang, name, title, message, days, planLabel, untilLabel, lines, startUrl, occasion = null }) {
    const fr = lang === 'fr';
    const daysLabel = daysOf(days, fr);
    const plain = fr ? `${daysLabel} de ${planLabel} offert${days > 1 ? 's' : ''}` : `${daysLabel} of ${planLabel}, on us`;
    const look = dressed(fr ? null : occasion, {
        name: title,
        subject: plain,
        what: `we are giving you <strong>${escapeHtml(daysLabel)} of ${escapeHtml(planLabel)}</strong>.`,
        after: 'Your access is already open, with no payment and no card.',
        standard: {
            opening: para(fr
                ? `Bonne nouvelle : nous vous offrons <strong>${escapeHtml(daysLabel)} de ${escapeHtml(planLabel)}</strong>. Votre accès est déjà ouvert, sans paiement et sans carte.`
                : `Good news: we are giving you <strong>${escapeHtml(daysLabel)} of ${escapeHtml(planLabel)}</strong>. Your access is already open, with no payment and no card.`),
            subject: plain,
            eyebrow: fr ? 'ACCÈS OFFERT' : 'FREE ACCESS',
            title,
            cardTitle: fr ? 'Votre accès offert' : 'Your free access',
        },
    });
    const { subject } = look;
    const preheader = fr
        ? `Votre accès ${planLabel} est ouvert jusqu’au ${untilLabel}.`
        : `Your ${planLabel} access is open until ${untilLabel}.`;
    const bodyHtml = `
      ${hello(fr, name)}
      ${look.opening}
      ${note(fr, message)}
      ${detailCard({ title: look.cardTitle, rows: lineRows(lines) })}
      ${ctaButton({ label: fr ? 'Commencer maintenant' : 'Start now', href: startUrl })}
      ${footnote(fr
        ? `À la fin de cette période, votre compte redevient gratuit, sans rien à faire. Votre progression reste enregistrée.`
        : 'When this period ends, your account simply goes back to free: there is nothing to cancel. Your progress stays saved.')}`;
    const text = fr
        ? `Bonjour ${name || ''},\n\nNous vous offrons ${daysLabel} de ${planLabel}, jusqu’au ${untilLabel}.\n\n${lineText(lines, fr)}${message ? `\n\n${message}` : ''}\n\nCommencer : ${startUrl}`
        : `Hi ${name || 'there'},\n\n${look.text}We are giving you ${daysLabel} of ${planLabel}, until ${untilLabel}.\n\n${lineText(lines, fr)}${message ? `\n\n${message}` : ''}\n\nStart now: ${startUrl}`;
    return {
        subject,
        html: baseHtml({ subject, preheader, eyebrow: look.eyebrow, title: look.title, bodyHtml, lang, picture: look.picture }),
        text,
    };
}

/**
 * Reading and listening series of the exam practice, on their own: for a free account, or for
 * someone whose plan has the courses only (hasPlan).
 */
function examSeries({ lang, name, title, message, days, untilLabel, lines, hasPlan, startUrl, occasion = null }) {
    const fr = lang === 'fr';
    const daysLabel = daysOf(days, fr);
    const plain = fr ? `${daysLabel} d’entraînement au TCF Canada offert${days > 1 ? 's' : ''}` : `${daysLabel} of TCF Canada practice, on us`;
    const look = dressed(fr ? null : occasion, {
        name: title,
        subject: plain,
        what: `we are giving you <strong>${escapeHtml(daysLabel)} of TCF Canada practice</strong>.`,
        after: 'Your series are already open, with no payment and no card.',
        standard: {
            opening: para(fr
                ? `Bonne nouvelle : nous vous offrons <strong>${escapeHtml(daysLabel)} d’entraînement au TCF Canada</strong>. Vos séries sont déjà ouvertes, sans paiement et sans carte.`
                : `Good news: we are giving you <strong>${escapeHtml(daysLabel)} of TCF Canada practice</strong>. Your series are already open, with no payment and no card.`),
            subject: plain,
            eyebrow: fr ? 'CADEAU' : 'A GIFT FOR YOU',
            title,
            cardTitle: fr ? 'Ce que vous recevez' : 'What you receive',
        },
    });
    const { subject } = look;
    const preheader = fr
        ? `Vos séries sont ouvertes jusqu’au ${untilLabel}.`
        : `Your series are open until ${untilLabel}.`;
    const after = hasPlan
        ? (fr ? 'Votre formule Standard continue comme avant : seules ces séries se ferment à la fin de la période. Vos résultats restent enregistrés.'
            : 'Your Standard plan continues as before: only these series close when the period ends. Your results stay saved.')
        : (fr ? 'À la fin de cette période, les séries gratuites restent ouvertes et vos résultats restent enregistrés. Vous n’avez rien à faire.'
            : 'When this period ends, the free series stay open and your results stay saved. There is nothing to cancel.');
    const bodyHtml = `
      ${hello(fr, name)}
      ${look.opening}
      ${note(fr, message)}
      ${detailCard({ title: look.cardTitle, rows: lineRows(lines) })}
      ${ctaButton({ label: fr ? 'Ouvrir mes séries' : 'Open my series', href: startUrl })}
      ${footnote(after)}`;
    const text = fr
        ? `Bonjour ${name || ''},\n\nNous vous offrons ${daysLabel} d’entraînement au TCF Canada, jusqu’au ${untilLabel}.\n\n${lineText(lines, fr)}${message ? `\n\n${message}` : ''}\n\n${after}\n\nOuvrir mes séries : ${startUrl}`
        : `Hi ${name || 'there'},\n\n${look.text}We are giving you ${daysLabel} of TCF Canada practice, until ${untilLabel}.\n\n${lineText(lines, fr)}${message ? `\n\n${message}` : ''}\n\n${after}\n\nOpen my series: ${startUrl}`;
    return {
        subject,
        html: baseHtml({ subject, preheader, eyebrow: look.eyebrow, title: look.title, bodyHtml, lang, picture: look.picture }),
        text,
    };
}

/**
 * More days on the plan the person has.
 *   lines  each part extended with its new end, the part left as it was, what is not included
 *   on     what was extended when the person holds both halves: 'standard' the courses only,
 *          'exam' the Exam Simulator only; 'plan' otherwise
 */
function extension({ lang, name, title, message, days, lines, on = 'plan', accountUrl, occasion = null }) {
    const fr = lang === 'fr';
    const daysLabel = daysOf(days, fr);
    const to = {
        standard: fr ? 'à votre accès aux cours' : 'to your courses',
        exam: fr ? 'à votre Simulateur d’examen' : 'to your Exam Simulator',
        plan: fr ? 'à votre abonnement' : 'to your subscription',
    }[on];
    const plain = fr ? `${daysLabel} ajouté${days > 1 ? 's' : ''} ${to}` : `${daysLabel} added ${to}`;
    const look = dressed(fr ? null : occasion, {
        name: title,
        subject: plain,
        what: `we have added <strong>${escapeHtml(daysLabel)}</strong> ${to}, free of charge.`,
        standard: {
            opening: para(fr
                ? `Merci d’apprendre avec nous. Pour vous remercier, nous avons ajouté <strong>${escapeHtml(daysLabel)}</strong> ${to}, sans frais.`
                : `Thank you for learning with us. As a thank-you, we have added <strong>${escapeHtml(daysLabel)}</strong> ${to}, free of charge.`),
            subject: plain,
            eyebrow: fr ? 'CADEAU' : 'A GIFT FOR YOU',
            title,
            cardTitle: fr ? 'Votre cadeau' : 'Your gift',
        },
    });
    const { subject } = look;
    const preheader = fr
        ? `Nous avons ajouté ${daysLabel} ${to}, sans frais.`
        : `We have added ${daysLabel} ${to}, on us.`;
    const bodyHtml = `
      ${hello(fr, name)}
      ${look.opening}
      ${note(fr, message)}
      ${detailCard({ title: look.cardTitle, rows: lineRows(lines) })}
      ${ctaButton({ label: fr ? 'Voir mon abonnement' : 'View my subscription', href: accountUrl })}
      ${footnote(fr
        ? 'Rien n’est facturé pour ces jours, et rien d’autre ne change dans votre abonnement.'
        : 'Nothing is charged for these days, and nothing else about your plan changes.')}`;
    const text = fr
        ? `Bonjour ${name || ''},\n\nNous avons ajouté ${daysLabel} ${to}, sans frais.\n\n${lineText(lines, fr)}${message ? `\n\n${message}` : ''}\n\nMon abonnement : ${accountUrl}`
        : `Hi ${name || 'there'},\n\n${look.text}We have added ${daysLabel} ${to}, free of charge.\n\n${lineText(lines, fr)}${message ? `\n\n${message}` : ''}\n\nMy subscription: ${accountUrl}`;
    return {
        subject,
        html: baseHtml({ subject, preheader, eyebrow: look.eyebrow, title: look.title, bodyHtml, lang, picture: look.picture }),
        text,
    };
}

module.exports = require('../language').inMailLanguage({ voucher, freeAccess, examSeries, extension });
