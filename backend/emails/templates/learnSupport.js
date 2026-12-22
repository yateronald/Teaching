// Support emails of the learning space: "you have an answer" to the learner,
// and (only when an address is configured) "a new ticket" to the team.
// In English, like every email (../language.js).
const { baseHtml, ctaButton, escapeHtml } = require('./base');

const p = (html) => `<p style="margin:0 0 16px; font-size:14.5px; color:#475569; line-height:1.65;">${html}</p>`;
const quote = (text) => `<div style="margin:0 0 20px; padding:14px 16px; background:#f8fafc; border-left:3px solid #183961; border-radius:6px; font-size:14.5px; color:#0f172a; line-height:1.65;">${escapeHtml(text).replace(/\n/g, '<br>')}</div>`;
const cut = (text, max) => (text.length > max ? `${text.slice(0, max).trimEnd()}…` : text);

/** Support answered: the answer itself, and the way back to the conversation. */
function supportReply({ lang, name, ref, subject, body, url, resolved }) {
    const fr = lang === 'fr';
    const title = fr ? 'Vous avez une réponse' : 'You have an answer';
    const mailSubject = fr ? `Réponse à votre demande ${ref} : ${subject}` : `An answer to your request ${ref}: ${subject}`;
    const excerpt = cut(body, 1200);
    const bodyHtml = `
      <p style="margin:0 0 14px; font-size:15px; color:#0f172a;">${fr ? 'Bonjour' : 'Hi'} <strong>${escapeHtml(name || (fr ? '' : 'there'))}</strong>,</p>
      ${p(fr
        ? `Notre équipe a répondu à votre demande <strong>${escapeHtml(ref)}</strong> (« ${escapeHtml(subject)} »)&nbsp;:`
        : `Our team has answered your request <strong>${escapeHtml(ref)}</strong> (“${escapeHtml(subject)}”):`)}
      ${quote(excerpt)}
      ${resolved ? p(fr
        ? 'Nous avons marqué cette demande comme résolue. Si ce n’est pas le cas, répondez simplement dans la conversation&nbsp;: elle sera rouverte.'
        : 'We marked this request as resolved. If it is not, simply reply in the conversation: it will open again.') : ''}
      ${ctaButton({ label: fr ? 'Ouvrir la conversation' : 'Open the conversation', href: url })}
      ${p(`<span style="font-size:13px; color:#64748b;">${fr
        ? 'Pour répondre, utilisez la page Assistance de votre espace&nbsp;: les réponses à cet email ne sont pas lues.'
        : 'To reply, use the Support page of your space: replies to this email are not read.'}</span>`)}`;
    const text = fr
        ? `Bonjour ${name || ''},\n\nNotre équipe a répondu à votre demande ${ref} (« ${subject} ») :\n\n${excerpt}\n\nOuvrir la conversation : ${url}\n\nPour répondre, utilisez la page Assistance de votre espace.`
        : `Hi ${name || 'there'},\n\nOur team has answered your request ${ref} ("${subject}"):\n\n${excerpt}\n\nOpen the conversation: ${url}\n\nTo reply, use the Support page of your space.`;
    return {
        subject: mailSubject,
        html: baseHtml({ subject: mailSubject, preheader: cut(body.replace(/\s+/g, ' '), 110), title, bodyHtml, lang: fr ? 'fr' : 'en' }),
        text,
    };
}

/** For the team (English): a learner opened a ticket. */
function supportNewTicket({ ref, subject, body, from, url }) {
    const mailSubject = `New support ticket ${ref}: ${subject}`;
    const excerpt = cut(body, 1200);
    const bodyHtml = `
      ${p(`<strong>${escapeHtml(from)}</strong> opened the ticket <strong>${escapeHtml(ref)}</strong> (“${escapeHtml(subject)}”):`)}
      ${quote(excerpt)}
      ${ctaButton({ label: 'Open the ticket', href: url })}`;
    return {
        subject: mailSubject,
        html: baseHtml({ subject: mailSubject, preheader: cut(body.replace(/\s+/g, ' '), 110), title: 'New support ticket', bodyHtml, lang: 'en' }),
        text: `${from} opened the ticket ${ref} ("${subject}"):\n\n${excerpt}\n\nOpen the ticket: ${url}`,
    };
}

module.exports = require('../language').inMailLanguage({ supportReply, supportNewTicket });
