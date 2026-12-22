// Learning emails of the website (opt-out in every email and in the account):
// the streak reminder, the comeback nudge and the weekly progress report.
// In English, like every email (../language.js).
const { baseHtml, ctaButton, infoStrip, escapeHtml } = require('./base');

const p = (html) => `<p style="margin:0 0 16px; font-size:14.5px; color:#475569; line-height:1.65;">${html}</p>`;
const hello = (name, fr) => `<p style="margin:0 0 14px; font-size:15px; color:#0f172a;">${fr ? 'Bonjour' : 'Hi'} <strong>${escapeHtml(name || (fr ? '' : 'there'))}</strong>,</p>`;

function footer({ fr, prefsUrl }) {
    return `<p style="margin:22px 0 0; font-size:12px; color:#94a3b8; line-height:1.6;">${fr
        ? `Vous recevez cet email car les rappels d’apprentissage sont activés sur votre compte. <a href="${prefsUrl}" style="color:#64748b;">Gérer ou arrêter ces emails</a>.`
        : `You get this email because learning reminders are on for your account. <a href="${prefsUrl}" style="color:#64748b;">Manage or stop these emails</a>.`}</p>`;
}

function statsTable(rows) {
    const cells = rows.map(([label, value]) => `
        <td align="center" style="padding:12px 6px; border:1px solid #e2e8f0; border-radius:10px; background:#f8fafc;">
          <div style="font-size:22px; font-weight:800; color:#0f172a;">${escapeHtml(String(value))}</div>
          <div style="font-size:11.5px; color:#64748b; text-transform:uppercase; letter-spacing:0.04em;">${escapeHtml(label)}</div>
        </td>`).join('<td width="8"></td>');
    return `<table width="100%" cellspacing="0" cellpadding="0" role="presentation" style="margin:0 0 20px;"><tr>${cells}</tr></table>`;
}

/** The streak ends at midnight: a few minutes save it. */
function streakReminder({ lang, name, streak, continueUrl, continueTitle, prefsUrl }) {
    const fr = lang === 'fr';
    const subject = fr ? `🔥 Votre série de ${streak} jours se termine ce soir` : `🔥 Your ${streak}-day streak ends tonight`;
    const preheader = fr ? 'Cinq minutes suffisent pour la garder.' : 'Five minutes are enough to keep it.';
    const bodyHtml = `
      ${hello(name, fr)}
      ${p(fr
        ? `Vous apprenez le français depuis <strong>${streak} jours d’affilée</strong>. Bravo ! Il vous reste jusqu’à minuit pour garder votre série : une leçon ou une révision de quelques mots suffit.`
        : `You have studied French <strong>${streak} days in a row</strong>. Great work! You have until midnight to keep your streak: one lesson or a quick word review is enough.`)}
      ${continueTitle ? p(`${fr ? 'Reprendre là où vous en étiez :' : 'Pick up where you left off:'} <strong>${escapeHtml(continueTitle)}</strong>`) : ''}
      ${ctaButton({ label: fr ? 'Continuer maintenant' : 'Continue now', href: continueUrl })}
      ${footer({ fr, prefsUrl })}`;
    const text = fr
        ? `Bonjour ${name || ''},\n\nVotre série de ${streak} jours se termine ce soir. Quelques minutes suffisent : ${continueUrl}\n\nGérer ces emails : ${prefsUrl}`
        : `Hi ${name || 'there'},\n\nYour ${streak}-day streak ends tonight. A few minutes are enough: ${continueUrl}\n\nManage these emails: ${prefsUrl}`;
    return { subject, html: baseHtml({ subject, preheader, title: fr ? 'Gardez votre série' : 'Keep your streak', bodyHtml, lang }), text };
}

/** A few days away: an easy way back in. */
function comeback({ lang, name, days, continueUrl, continueTitle, prefsUrl, wordsDue }) {
    const fr = lang === 'fr';
    const subject = fr ? 'Votre français vous attend' : 'Your French is waiting for you';
    const preheader = fr ? 'Reprenez en cinq minutes, là où vous vous êtes arrêté.' : 'Get back in five minutes, right where you stopped.';
    const bodyHtml = `
      ${hello(name, fr)}
      ${p(fr
        ? `Cela fait ${days} jours depuis votre dernière séance. Pas de souci : le plus important est de reprendre, même cinq minutes.`
        : `It has been ${days} days since your last session. No problem: what matters is getting back to it, even for five minutes.`)}
      ${continueTitle ? p(`${fr ? 'Votre prochaine étape :' : 'Your next step:'} <strong>${escapeHtml(continueTitle)}</strong>`) : ''}
      ${wordsDue > 0 ? p(fr ? `${wordsDue} mot${wordsDue > 1 ? 's' : ''} vous attendent aussi dans « Mes mots ».` : `${wordsDue} word${wordsDue > 1 ? 's are' : ' is'} also waiting in “My words”.`) : ''}
      ${ctaButton({ label: fr ? 'Reprendre' : 'Pick up again', href: continueUrl })}
      ${footer({ fr, prefsUrl })}`;
    const text = fr
        ? `Bonjour ${name || ''},\n\nVotre français vous attend. Reprenez ici : ${continueUrl}\n\nGérer ces emails : ${prefsUrl}`
        : `Hi ${name || 'there'},\n\nYour French is waiting. Pick up here: ${continueUrl}\n\nManage these emails: ${prefsUrl}`;
    return { subject, html: baseHtml({ subject, preheader, title: fr ? 'On reprend ?' : 'Shall we continue?', bodyHtml, lang }), text };
}

/** Monday morning: last week in numbers, and the next step. */
function weeklyReport({ lang, name, minutes, activeDays, lessons, xp, words, streak, continueUrl, continueTitle, dashboardUrl, prefsUrl }) {
    const fr = lang === 'fr';
    const subject = fr ? `Votre semaine de français : ${minutes} min, ${lessons} leçon${lessons > 1 ? 's' : ''}` : `Your French week: ${minutes} min, ${lessons} lesson${lessons === 1 ? '' : 's'}`;
    const preheader = fr ? 'Votre bilan de la semaine et votre prochaine étape.' : 'Your weekly progress and your next step.';
    const praise = activeDays >= 5
        ? (fr ? 'Quelle régularité, bravo !' : 'What a steady week, well done!')
        : activeDays >= 2
            ? (fr ? 'Belle semaine. Un jour de plus cette semaine ?' : 'Nice week. One more day this week?')
            : (fr ? 'Chaque minute compte : on vise deux jours cette semaine ?' : 'Every minute counts: shall we aim for two days this week?');
    const bodyHtml = `
      ${hello(name, fr)}
      ${p(praise)}
      ${statsTable(fr
        ? [['Minutes', minutes], ['Jours actifs', `${activeDays}/7`], ['Leçons', lessons], ['XP', xp]]
        : [['Minutes', minutes], ['Active days', `${activeDays}/7`], ['Lessons', lessons], ['XP', xp]])}
      ${p(fr
        ? `Série en cours : <strong>${streak} jour${streak > 1 ? 's' : ''}</strong> · mots révisés : <strong>${words}</strong>.`
        : `Current streak: <strong>${streak} day${streak === 1 ? '' : 's'}</strong> · words reviewed: <strong>${words}</strong>.`)}
      ${continueTitle ? p(`${fr ? 'Votre prochaine étape :' : 'Your next step:'} <strong>${escapeHtml(continueTitle)}</strong>`) : ''}
      ${ctaButton({ label: fr ? 'Continuer' : 'Continue', href: continueUrl })}
      ${p(`<a href="${dashboardUrl}" style="color:#4338ca;">${fr ? 'Voir mon tableau de bord' : 'Open my dashboard'}</a>`)}
      ${infoStrip({ tone: 'muted', text: fr ? 'Astuce : un objectif de 10 minutes par jour suffit pour progresser vite.' : 'Tip: 10 minutes a day is enough to make fast progress.' })}
      ${footer({ fr, prefsUrl })}`;
    const text = fr
        ? `Bonjour ${name || ''},\n\nVotre semaine : ${minutes} min, ${activeDays}/7 jours actifs, ${lessons} leçons, ${xp} XP.\nContinuer : ${continueUrl}\n\nGérer ces emails : ${prefsUrl}`
        : `Hi ${name || 'there'},\n\nYour week: ${minutes} min, ${activeDays}/7 active days, ${lessons} lessons, ${xp} XP.\nContinue: ${continueUrl}\n\nManage these emails: ${prefsUrl}`;
    return { subject, html: baseHtml({ subject, preheader, title: fr ? 'Votre bilan de la semaine' : 'Your weekly report', bodyHtml, lang }), text };
}

module.exports = require('../language').inMailLanguage({ streakReminder, comeback, weeklyReport });
