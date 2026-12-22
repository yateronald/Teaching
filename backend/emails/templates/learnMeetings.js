// Meeting emails of the learning space.
//   To the learner (in English, like every email: ../language.js): request received, other times
//   suggested, meeting scheduled, request declined, meeting cancelled; to a teacher asked to
//   lead a meeting; to a learner made a student.
//   To the team (English): a new request, new times offered, a suggested time confirmed,
//   a request cancelled.
// Times in the person's time zone, with the zone written next to them.
const { baseHtml, ctaButton, escapeHtml } = require('./base');

const p = (html) => `<p style="margin:0 0 16px; font-size:14.5px; color:#475569; line-height:1.65;">${html}</p>`;
const quote = (text) => `<div style="margin:0 0 20px; padding:14px 16px; background:#f8fafc; border-left:3px solid #183961; border-radius:6px; font-size:14.5px; color:#0f172a; line-height:1.65;">${escapeHtml(text).replace(/\n/g, '<br>')}</div>`;
const small = (html) => p(`<span style="font-size:13px; color:#64748b;">${html}</span>`);
const hello = (fr, name) => `<p style="margin:0 0 14px; font-size:15px; color:#0f172a;">${fr ? 'Bonjour' : 'Hi'} <strong>${escapeHtml(name || (fr ? '' : 'there'))}</strong>,</p>`;
const cut = (text, max) => (text.length > max ? `${text.slice(0, max).trimEnd()}…` : text);

function safeZone(tz) {
    try {
        new Intl.DateTimeFormat('en', { timeZone: tz });
        return tz;
    } catch {
        return 'UTC';
    }
}

/** "Monday 22 December 2026, 14:00 – 14:30 (Europe/Paris)", in the person's language and zone. */
function when(lang, start, end, timezone) {
    const tz = safeZone(timezone || 'UTC');
    const locale = lang === 'fr' ? 'fr-FR' : 'en-GB';
    const s = new Date(start);
    if (Number.isNaN(s.getTime())) return '';
    const day = new Intl.DateTimeFormat(locale, { timeZone: tz, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(s);
    const hour = (d) => new Intl.DateTimeFormat(locale, { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false }).format(d);
    const e = end ? new Date(end) : null;
    const span = e && !Number.isNaN(e.getTime()) ? `${hour(s)} – ${hour(e)}` : hour(s);
    return `${day}, ${span} (${tz})`;
}

/** The times of a request, one per line: "Monday 22 December 2026, 14:00 – 14:30 (Europe/Paris)". */
function times(lang, slots, minutes, timezone) {
    return (Array.isArray(slots) ? slots : []).map((s) => when(lang, s, new Date(Date.parse(s) + (Number(minutes) || 30) * 60e3).toISOString(), timezone)).filter(Boolean);
}
/** A numbered list of times, in the same box as the facts. */
function timeList(list) {
    const rows = list.map((t, i) => `
        <tr>
          <td style="padding:7px 12px 7px 0; width:22px; font-size:13px; color:#64748b; vertical-align:top;">${i + 1}.</td>
          <td style="padding:7px 0; font-size:14px; color:#0f172a; font-weight:600;">${escapeHtml(t)}</td>
        </tr>`).join('');
    return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 22px; width:100%; background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:8px 16px;">${rows}</table>`;
}
const plainList = (list) => list.map((t, i) => `${i + 1}. ${t}`).join('\n');

/** A box with the meeting's facts, one per line. */
function facts(rows) {
    const lines = rows.filter(([, v]) => v).map(([k, v]) => `
        <tr>
          <td style="padding:6px 12px 6px 0; font-size:13px; color:#64748b; white-space:nowrap; vertical-align:top;">${escapeHtml(k)}</td>
          <td style="padding:6px 0; font-size:14px; color:#0f172a; font-weight:600;">${escapeHtml(v)}</td>
        </tr>`).join('');
    return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 22px; width:100%; background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:10px 16px;">${lines}</table>`;
}

function render({ lang, subject, title, preheader, bodyHtml, text }) {
    return { subject, html: baseHtml({ subject, preheader, title, bodyHtml, lang: lang === 'fr' ? 'fr' : 'en' }), text };
}

/** To a learner or a student added to a meeting. `fromRequest`: it answers their own request. */
function meetingScheduled({ lang, name, title, start, end, timezone, hostName, description, url, fromRequest, changed = false }) {
    const fr = lang === 'fr';
    const time = when(lang, start, end, timezone);
    const subject = changed
        ? (fr ? `Votre réunion change : ${title}` : `Your meeting has changed: ${title}`)
        : (fr ? `Votre réunion est programmée : ${title}` : `Your meeting is scheduled: ${title}`);
    const intro = changed
        ? (fr ? 'Votre réunion a été modifiée. Voici le rendez-vous à jour.' : 'Your meeting has been changed. Here is the updated appointment.')
        : fromRequest
        ? (fr ? 'Bonne nouvelle&nbsp;: votre demande de réunion est acceptée. Voici le rendez-vous.' : 'Good news: your meeting request has been accepted. Here is your appointment.')
        : (fr ? 'Notre équipe vous invite à une réunion en ligne.' : 'You are invited to an online meeting with our team.');
    const bodyHtml = `
      ${hello(fr, name)}
      ${p(intro)}
      ${facts([[fr ? 'Réunion' : 'Meeting', title], [fr ? 'Quand' : 'When', time], [fr ? 'Avec' : 'With', hostName]])}
      ${description ? quote(cut(description, 1200)) : ''}
      ${p(fr
        ? 'Le jour venu, ouvrez la page Réunions de votre espace. Le bouton <strong>Rejoindre</strong> s’active quelques minutes avant l’heure&nbsp;: vous entrerez dès que la réunion commence.'
        : 'On the day, open the Meetings page of your space. The <strong>Join</strong> button becomes available a few minutes before the time: you will enter as soon as the meeting starts.')}
      ${ctaButton({ label: fr ? 'Voir mes réunions' : 'See my meetings', href: url })}
      ${small(fr ? 'Un empêchement&nbsp;? Écrivez-nous depuis la page Assistance de votre espace.' : 'Can’t make it? Write to us from the Support page of your space.')}`;
    const text = fr
        ? `Bonjour ${name || ''},\n\n${changed ? 'Votre réunion a été modifiée.' : fromRequest ? 'Votre demande de réunion est acceptée.' : 'Notre équipe vous invite à une réunion en ligne.'}\n\nRéunion : ${title}\nQuand : ${time}\nAvec : ${hostName || ''}\n\nVoir mes réunions : ${url}`
        : `Hi ${name || 'there'},\n\n${changed ? 'Your meeting has been changed.' : fromRequest ? 'Your meeting request has been accepted.' : 'You are invited to an online meeting with our team.'}\n\nMeeting: ${title}\nWhen: ${time}\nWith: ${hostName || ''}\n\nSee my meetings: ${url}`;
    return render({ lang, subject, title: changed ? (fr ? 'Réunion modifiée' : 'Meeting changed') : (fr ? 'Réunion programmée' : 'Meeting scheduled'), preheader: time, bodyHtml, text });
}

/** To the learner, right after they asked: what they sent, and what happens next. */
function requestReceived({ lang, name, subject: asked, slots, minutes, timezone, url }) {
    const fr = lang === 'fr';
    const list = times(lang, slots, minutes, timezone);
    const subject = fr ? `Demande de réunion reçue : ${asked}` : `Meeting request received: ${asked}`;
    const bodyHtml = `
      ${hello(fr, name)}
      ${p(fr
        ? `Nous avons bien reçu votre demande de réunion « ${escapeHtml(asked)} ». ${list.length > 1 ? 'Voici les créneaux que vous proposez&nbsp;:' : 'Voici le créneau que vous proposez&nbsp;:'}`
        : `We have received your meeting request “${escapeHtml(asked)}”. ${list.length > 1 ? 'These are the times you offered:' : 'This is the time you offered:'}`)}
      ${timeList(list)}
      ${p(fr
        ? 'Notre équipe retient l’un de ces créneaux ou vous en propose d’autres. Vous recevrez un email à chaque étape, et vous suivez votre demande depuis la page Réunions de votre espace.'
        : 'Our team will pick one of these times or suggest others. You will get an email at each step, and you can follow your request on the Meetings page of your space.')}
      ${ctaButton({ label: fr ? 'Suivre ma demande' : 'Follow my request', href: url })}`;
    const text = fr
        ? `Bonjour ${name || ''},\n\nNous avons bien reçu votre demande de réunion « ${asked} ».\n\n${plainList(list)}\n\nNotre équipe retient l’un de ces créneaux ou vous en propose d’autres.\n\nSuivre ma demande : ${url}`
        : `Hi ${name || 'there'},\n\nWe have received your meeting request "${asked}".\n\n${plainList(list)}\n\nOur team will pick one of these times or suggest others.\n\nFollow my request: ${url}`;
    return render({ lang, subject, title: fr ? 'Demande reçue' : 'Request received', preheader: asked, bodyHtml, text });
}

/** To the learner: the team suggests other times; they confirm one (or offer new ones). */
function timesProposed({ lang, name, subject: asked, slots, minutes, timezone, note, by, url }) {
    const fr = lang === 'fr';
    const list = times(lang, slots, minutes, timezone);
    const subject = fr ? `Un autre créneau pour votre réunion : ${asked}` : `Another time for your meeting: ${asked}`;
    const bodyHtml = `
      ${hello(fr, name)}
      ${p(fr
        ? `Les créneaux que vous proposiez pour « ${escapeHtml(asked)} » ne sont pas disponibles. ${escapeHtml(by || 'Notre équipe')} vous ${list.length > 1 ? 'propose ceux-ci' : 'propose celui-ci'}&nbsp;:`
        : `The times you offered for “${escapeHtml(asked)}” are not available. ${escapeHtml(by || 'Our team')} suggests ${list.length > 1 ? 'these instead' : 'this one instead'}:`)}
      ${timeList(list)}
      ${note ? quote(cut(note, 600)) : ''}
      ${p(fr
        ? `Confirmez ${list.length > 1 ? 'celui qui vous convient' : 'ce créneau'} depuis votre espace&nbsp;: nous programmons ensuite la réunion. Aucun ne vous convient&nbsp;? Proposez d’autres créneaux depuis la même page.`
        : `Confirm ${list.length > 1 ? 'the one that suits you' : 'this time'} from your space and we will schedule the meeting. None of them works? Offer other times from the same page.`)}
      ${ctaButton({ label: fr ? 'Choisir un créneau' : 'Choose a time', href: url })}`;
    const text = fr
        ? `Bonjour ${name || ''},\n\nPour « ${asked} », nous vous proposons :\n\n${plainList(list)}${note ? `\n\n${note}` : ''}\n\nChoisir un créneau : ${url}`
        : `Hi ${name || 'there'},\n\nFor "${asked}", we suggest:\n\n${plainList(list)}${note ? `\n\n${note}` : ''}\n\nChoose a time: ${url}`;
    return render({ lang, subject, title: fr ? 'Nouveau créneau proposé' : 'A new time suggested', preheader: list[0] || asked, bodyHtml, text });
}

/** To the learner: their request could not be accepted. */
function requestDeclined({ lang, name, subject: asked, note, url }) {
    const fr = lang === 'fr';
    const subject = fr ? `Votre demande de réunion : ${asked}` : `Your meeting request: ${asked}`;
    const bodyHtml = `
      ${hello(fr, name)}
      ${p(fr
        ? `Nous ne pouvons pas donner suite à votre demande de réunion « ${escapeHtml(asked)} ».`
        : `We can’t take your meeting request “${escapeHtml(asked)}” forward.`)}
      ${note ? quote(cut(note, 600)) : ''}
      ${p(fr ? 'Vous pouvez faire une nouvelle demande depuis la page Réunions de votre espace.' : 'You can make a new request from the Meetings page of your space.')}
      ${ctaButton({ label: fr ? 'Ouvrir mes réunions' : 'Open my meetings', href: url })}`;
    const text = fr
        ? `Bonjour ${name || ''},\n\nNous ne pouvons pas donner suite à votre demande de réunion « ${asked} ».${note ? `\n\n${note}` : ''}\n\nOuvrir mes réunions : ${url}`
        : `Hi ${name || 'there'},\n\nWe can't take your meeting request "${asked}" forward.${note ? `\n\n${note}` : ''}\n\nOpen my meetings: ${url}`;
    return render({ lang, subject, title: fr ? 'Demande de réunion' : 'Meeting request', preheader: asked, bodyHtml, text });
}

/** To a learner or a student: a meeting they were added to is cancelled. */
function meetingCancelled({ lang, name, title, start, end, timezone, url }) {
    const fr = lang === 'fr';
    const time = when(lang, start, end, timezone);
    const subject = fr ? `Réunion annulée : ${title}` : `Meeting cancelled: ${title}`;
    const bodyHtml = `
      ${hello(fr, name)}
      ${p(fr ? 'La réunion suivante est annulée&nbsp;:' : 'The following meeting is cancelled:')}
      ${facts([[fr ? 'Réunion' : 'Meeting', title], [fr ? 'Prévue le' : 'Planned for', time]])}
      ${p(fr ? 'Vous pouvez demander un nouveau rendez-vous depuis la page Réunions de votre espace.' : 'You can ask for a new appointment from the Meetings page of your space.')}
      ${ctaButton({ label: fr ? 'Ouvrir mes réunions' : 'Open my meetings', href: url })}`;
    const text = fr
        ? `Bonjour ${name || ''},\n\nLa réunion « ${title} » (${time}) est annulée.\n\nOuvrir mes réunions : ${url}`
        : `Hi ${name || 'there'},\n\nThe meeting "${title}" (${time}) is cancelled.\n\nOpen my meetings: ${url}`;
    return render({ lang, subject, title: fr ? 'Réunion annulée' : 'Meeting cancelled', preheader: time, bodyHtml, text });
}

/** To a teacher (or another administrator) asked to lead a meeting. */
function hostAssigned({ lang, name, title, start, end, timezone, people, assignedBy, description, url }) {
    const fr = lang === 'fr';
    const time = when(lang, start, end, timezone);
    const subject = fr ? `Vous animez une réunion : ${title}` : `You will lead a meeting: ${title}`;
    const list = (people || []).slice(0, 30).join(', ');
    const bodyHtml = `
      ${hello(fr, name)}
      ${p(fr
        ? `${escapeHtml(assignedBy || 'Notre équipe')} vous a confié cette réunion. C’est vous qui la lancez&nbsp;: les participants entrent dès que vous la démarrez.`
        : `${escapeHtml(assignedBy || 'Our team')} has asked you to lead this meeting. You start it: participants enter as soon as you do.`)}
      ${facts([[fr ? 'Réunion' : 'Meeting', title], [fr ? 'Quand' : 'When', time], [fr ? 'Participants' : 'Participants', list]])}
      ${description ? quote(cut(description, 1200)) : ''}
      ${ctaButton({ label: fr ? 'Ouvrir mes réunions' : 'Open my meetings', href: url })}`;
    const text = fr
        ? `Bonjour ${name || ''},\n\nVous animez la réunion « ${title} ».\nQuand : ${time}\nParticipants : ${list}\n\nOuvrir mes réunions : ${url}`
        : `Hi ${name || 'there'},\n\nYou will lead the meeting "${title}".\nWhen: ${time}\nParticipants: ${list}\n\nOpen my meetings: ${url}`;
    return render({ lang, subject, title: fr ? 'Réunion à animer' : 'Meeting to lead', preheader: time, bodyHtml, text });
}

/**
 * For the team (English), one email per step of a request:
 *   new        a learner asked for a meeting (the times they offer);
 *   retimed    the learner offered new times (none of the suggested ones suited them);
 *   confirmed  the learner confirmed a suggested time: it is ready to schedule;
 *   cancelled  the learner cancelled their request.
 */
function teamRequest({ kind, from, email, subject: asked, slots, chosen, minutes, timezone, message, url }) {
    const list = times('en', kind === 'confirmed' ? [chosen] : slots, minutes, timezone);
    const who = `<strong>${escapeHtml(from)}</strong>${email ? ` (${escapeHtml(email)})` : ''}`;
    const copy = {
        new: { subject: `New meeting request: ${asked}`, title: 'New meeting request', intro: `${who} asks for a meeting. ${list.length > 1 ? 'The times they offer, in their time zone:' : 'The time they offer, in their time zone:'}`, cta: 'Answer the request' },
        retimed: { subject: `New times offered: ${asked}`, title: 'New times offered', intro: `${who} offers new times for their request. ${list.length > 1 ? 'The times, in their time zone:' : 'The time, in their time zone:'}`, cta: 'Answer the request' },
        confirmed: { subject: `Time confirmed, ready to schedule: ${asked}`, title: 'Time confirmed', intro: `${who} confirmed the time you suggested. Schedule the meeting to send them the invitation:`, cta: 'Schedule the meeting' },
        cancelled: { subject: `Request cancelled: ${asked}`, title: 'Request cancelled', intro: `${who} cancelled their meeting request. Nothing to do.`, cta: 'Open the requests' },
    }[kind] || null;
    if (!copy) throw new Error(`Unknown request email: ${kind}`);
    const bodyHtml = `
      ${p(copy.intro)}
      ${kind === 'cancelled' ? facts([['Subject', asked]]) : `${facts([['Subject', asked], ['Length', `${minutes} min`]])}${timeList(list)}`}
      ${message && kind === 'new' ? quote(cut(message, 1200)) : ''}
      ${ctaButton({ label: copy.cta, href: url })}`;
    const text = `${from}${email ? ` (${email})` : ''}: ${copy.title.toLowerCase()}.\nSubject: ${asked}${kind === 'cancelled' ? '' : `\nLength: ${minutes} min\n\n${plainList(list)}`}${message && kind === 'new' ? `\n\n${message}` : ''}\n\n${copy.cta}: ${url}`;
    return render({ lang: 'en', subject: copy.subject, title: copy.title, preheader: list[0] || asked, bodyHtml, text });
}

/** To a learner made a student: their student space is open. */
function studentAccess({ lang, name, url, needsPassword }) {
    const fr = lang === 'fr';
    const subject = fr ? 'Votre espace étudiant est ouvert' : 'Your student space is open';
    const bodyHtml = `
      ${hello(fr, name)}
      ${p(fr
        ? 'Vous faites maintenant partie des étudiants de notre institut. En plus des cours en ligne, vous avez accès à l’espace étudiant&nbsp;: vos classes, vos réunions et vos devoirs.'
        : 'You are now a student of our school. On top of the online courses, you have the student space: your classes, your meetings and your homework.')}
      ${needsPassword ? p(fr
        ? 'Votre compte n’a pas encore de mot de passe (vous vous connectiez avec Google). Sur la page de connexion, choisissez <strong>Mot de passe oublié&nbsp;?</strong> pour en créer un&nbsp;: l’espace étudiant s’ouvre avec votre email et ce mot de passe.'
        : 'Your account has no password yet (you signed in with Google). On the sign-in page, choose <strong>Forgot password?</strong> to create one: the student space opens with your email and that password.') : ''}
      ${ctaButton({ label: fr ? 'Se connecter' : 'Sign in', href: url })}`;
    const text = fr
        ? `Bonjour ${name || ''},\n\nVous faites maintenant partie des étudiants de notre institut : l’espace étudiant est ouvert.${needsPassword ? '\n\nVotre compte n’a pas encore de mot de passe : sur la page de connexion, choisissez « Mot de passe oublié ? » pour en créer un.' : ''}\n\nSe connecter : ${url}`
        : `Hi ${name || 'there'},\n\nYou are now a student of our school: the student space is open.${needsPassword ? '\n\nYour account has no password yet: on the sign-in page, choose "Forgot password?" to create one.' : ''}\n\nSign in: ${url}`;
    return render({ lang, subject, title: subject, preheader: subject, bodyHtml, text });
}

module.exports = {
    ...require('../language').inMailLanguage({ meetingScheduled, requestReceived, timesProposed, requestDeclined, meetingCancelled, hostAssigned, teamRequest, studentAccess }),
    when, times,
};
