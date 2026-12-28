// Emails that bring a learner back to a plan (services/learnOfferEmails.js), in English like
// every automatic email (../language.js):
//   welcomeVoucher     a new account has received its welcome voucher
//   voucherEnding      the welcome voucher ends in about a day and was not used
//   unfinishedPayment  a payment page was opened and nothing was paid
// Same layout as the other offer emails (learnOffers.js, base.js): a greeting, one paragraph,
// one card, one button, a last word in small centred text. No coloured side bar.
const { baseHtml, detailCard, ctaButton, escapeHtml, BRAND } = require('./base');

const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

const hello = (name) => `
      <p style="margin:0 0 14px; font-size:15px; color:#0f172a;">
        Hi <strong>${escapeHtml(name || 'there')}</strong>,
      </p>`;

const para = (html) => `
      <p style="margin:0 0 20px; font-size:14.5px; color:#475569; line-height:1.65;">${html}</p>`;

/** A last word under the button, as plain small text. */
const footnote = (html) => `
      <p style="margin:0 0 10px; font-family:${SANS}; font-size:13px; line-height:1.6; color:${BRAND.textMuted}; text-align:center;">${html}</p>`;

/** Why the person receives this email, and where they stop it (their own email choices). */
const stopLine = (prefsUrl) => (prefsUrl ? `
      <p style="margin:18px 0 0; font-family:${SANS}; font-size:12px; line-height:1.6; color:${BRAND.textLight}; text-align:center;">
        You receive this email because you have an account on Learn French with Natives.
        <a href="${escapeHtml(prefsUrl)}" style="color:${BRAND.textMuted};">Manage or stop these emails</a>.
      </p>` : '');
const stopText = (prefsUrl) => (prefsUrl ? `\n\nManage or stop these emails: ${prefsUrl}` : '');

/** lines: [{ label, value, strong? }], plain text. */
const lineRows = (lines) => lines.map((l) => ({ label: l.label, value: l.strong ? `<strong>${escapeHtml(l.value)}</strong>` : escapeHtml(l.value) }));
const lineText = (lines) => lines.map((l) => `${l.label}: ${l.value}`).join('\n');

/** The lines of a welcome voucher: what it takes off, on which plans, until when, and a price for each plan. */
function voucherLines({ percentLabel, plansLabel, untilLabel, untilWord, prices }) {
    return [
        { label: 'Discount', value: `${percentLabel} off`, strong: true },
        { label: 'Valid on', value: plansLabel },
        { label: untilWord, value: untilLabel },
        ...(prices || []).map((p) => ({ label: p.plan, value: `From ${p.after} instead of ${p.before}` })),
        { label: 'Use', value: 'One payment' },
    ];
}

/**
 * The welcome voucher of a new account.
 *   percentLabel  "20%"
 *   plansLabel    "Standard and Premium"
 *   untilLabel    its end, with the time: "4 January 2027 at 14:30"
 *   prices        [{ plan: 'Standard', before: '$15.00', after: '$12.00' }], the cheapest plan of each kind
 *   applyUrl      the person's Subscription page, with the voucher applied
 */
function welcomeVoucher({ lang, name, percentLabel, plansLabel, untilLabel, prices, applyUrl, prefsUrl }) {
    const subject = `Your welcome gift: ${percentLabel} off your first plan`;
    const preheader = `Valid on ${plansLabel} until ${untilLabel}. It is already on your account.`;
    const lines = voucherLines({ percentLabel, plansLabel, untilLabel, untilWord: 'Valid until', prices });
    const last = 'The voucher is linked to your account: sign in with this email address to use it. If you do not want a plan, there is nothing to do: your account stays open and free.';
    const bodyHtml = `
      ${hello(name)}
      ${para(`Welcome to Learn French with Natives. To help you start, we are giving you <strong>${escapeHtml(percentLabel)} off your first plan</strong>. The discount is already on your account: there is no code to type, and you see the price before you pay.`)}
      ${detailCard({ title: 'Your welcome voucher', rows: lineRows(lines) })}
      ${ctaButton({ label: 'Use my voucher', href: escapeHtml(applyUrl) })}
      ${footnote(escapeHtml(last))}
      ${stopLine(prefsUrl)}`;
    const text = `Hi ${name || 'there'},\n\nWelcome to Learn French with Natives. To help you start, we are giving you ${percentLabel} off your first plan. The discount is already on your account: there is no code to type.\n\n${lineText(lines)}\n\nUse my voucher: ${applyUrl}\n\n${last}${stopText(prefsUrl)}`;
    return {
        subject,
        html: baseHtml({ subject, preheader, eyebrow: 'WELCOME VOUCHER', title: `${percentLabel} off your first plan`, bodyHtml, lang }),
        text,
    };
}

/**
 * The welcome voucher ends soon and was not used.
 *   leftLabel   "tomorrow", or "in 13 hours" for a short voucher
 */
function voucherEnding({ lang, name, percentLabel, plansLabel, untilLabel, leftLabel, prices, applyUrl, prefsUrl }) {
    const subject = `Your ${percentLabel} welcome voucher ends ${leftLabel}`;
    const preheader = `It ends on ${untilLabel}, and you have not used it yet.`;
    const lines = voucherLines({ percentLabel, plansLabel, untilLabel, untilWord: 'Ends on', prices });
    const last = 'After that date, the plans are at their usual price. If you do not want a plan, there is nothing to do: your account stays open and free.';
    const bodyHtml = `
      ${hello(name)}
      ${para(`Your welcome voucher of <strong>${escapeHtml(percentLabel)} off</strong> ends <strong>${escapeHtml(leftLabel)}</strong>, on ${escapeHtml(untilLabel)}. You have not used it yet: it is still on your account, for one payment.`)}
      ${detailCard({ title: 'Your welcome voucher', rows: lineRows(lines) })}
      ${ctaButton({ label: 'Use my voucher', href: escapeHtml(applyUrl) })}
      ${footnote(escapeHtml(last))}
      ${stopLine(prefsUrl)}`;
    const text = `Hi ${name || 'there'},\n\nYour welcome voucher of ${percentLabel} off ends ${leftLabel}, on ${untilLabel}. You have not used it yet: it is still on your account, for one payment.\n\n${lineText(lines)}\n\nUse my voucher: ${applyUrl}\n\n${last}${stopText(prefsUrl)}`;
    return {
        subject,
        html: baseHtml({ subject, preheader, eyebrow: 'WELCOME VOUCHER', title: `Your welcome voucher ends ${leftLabel}`, bodyHtml, lang }),
        text,
    };
}

/**
 * A payment page was opened and nothing was paid.
 *   planLabel    Standard, Exam Simulator or Premium
 *   lengthLabel  "1 month", "3 months"…
 *   priceLabel   "$15.00", or null when the price is not in US dollars
 *   deal         the voucher that still applies to this plan, or null:
 *                { offLabel: '20% off', afterLabel: '$12.00', untilLabel: '4 January 2027 at 14:30' | null }
 *   resumeUrl    the person's Subscription page, with the same plan chosen
 */
function unfinishedPayment({ lang, name, planLabel, lengthLabel, priceLabel, deal, resumeUrl, prefsUrl }) {
    const subject = `Your ${planLabel} payment was not completed`;
    const preheader = 'We did not receive your payment. Your plan is still chosen: you can finish in a minute.';
    const lines = [
        { label: 'Plan', value: planLabel, strong: true },
        { label: 'Length', value: lengthLabel },
        { label: deal ? 'Usual price' : 'Price', value: priceLabel },
        ...(deal ? [
            { label: 'Your voucher', value: deal.untilLabel ? `${deal.offLabel}, until ${deal.untilLabel}` : deal.offLabel },
            { label: 'Price with your voucher', value: deal.afterLabel, strong: true },
        ] : []),
    ].filter((l) => l.value);
    const last = 'If your card or the payment page gave you trouble, or if you think you were charged, reply to this email: we will check it with you. If you changed your mind, there is nothing to do.';
    const bodyHtml = `
      ${hello(name)}
      ${para(`You started to pay for the <strong>${escapeHtml(planLabel)}</strong> plan, and <strong>we did not receive the payment</strong>. If you still want it, your plan is already chosen: you only have to check it and pay.`)}
      ${detailCard({ title: 'Your plan', rows: lineRows(lines) })}
      ${ctaButton({ label: 'Finish my payment', href: escapeHtml(resumeUrl) })}
      ${footnote(escapeHtml(last))}
      ${stopLine(prefsUrl)}`;
    const text = `Hi ${name || 'there'},\n\nYou started to pay for the ${planLabel} plan, and we did not receive the payment. If you still want it, your plan is already chosen: you only have to check it and pay.\n\n${lineText(lines)}\n\nFinish my payment: ${resumeUrl}\n\n${last}${stopText(prefsUrl)}`;
    return {
        subject,
        html: baseHtml({ subject, preheader, eyebrow: 'YOUR PLAN', title: 'Your payment was not completed', bodyHtml, lang }),
        text,
    };
}

module.exports = require('../language').inMailLanguage({ welcomeVoucher, voucherEnding, unfinishedPayment });
