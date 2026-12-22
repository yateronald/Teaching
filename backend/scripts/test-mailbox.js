/**
 * Checks the school's own mailbox (emails/mailbox.js), the one that takes over when the
 * emails of the day are used up at Brevo.
 *
 *   node scripts/test-mailbox.js                 signs in only: nothing is sent
 *   node scripts/test-mailbox.js name@site.com   signs in, then sends ONE test email there
 *
 * The password is never shown.
 */
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env'), quiet: true });
const mailbox = require('../emails/mailbox');
const { brevoService } = require('../emails/brevoService');
const { baseHtml, infoStrip } = require('../emails/templates/base');

(async () => {
    const m = mailbox.describe();
    console.log(`Mailbox: ${m.address || '(no address)'} on ${m.host}:${m.port}, SSL`);
    if (!(await mailbox.ready({ urgent: true }))) {
        console.log(m.configured ? 'Not ready: the sign-in was refused.' : 'Not ready: mail and pwd_mail are missing in backend/.env.');
        process.exit(1);
    }
    console.log('Sign-in accepted.');
    const left = await brevoService.roomLeft();
    console.log(`Emails left at Brevo today: ${left === null ? 'not known' : left}`);

    const to = String(process.argv[2] || '').trim();
    if (!to) process.exit(0);
    const subject = 'Test: your own mailbox can send emails';
    const sent = await brevoService.sendByMailbox({
        to, subject, urgent: true,
        html: baseHtml({
            subject, title: 'Your mailbox works', preheader: 'Sent by your own mailbox, not by Brevo.', lang: 'en',
            bodyHtml: `
              <p style="margin:0 0 16px; font-size:14.5px; color:#475569; line-height:1.65;">This test was sent by your own mailbox over a secure (SSL) connection, not by Brevo.</p>
              <p style="margin:0 0 16px; font-size:14.5px; color:#475569; line-height:1.65;">When the emails of the day are used up at Brevo, the platform will send its emails this way: password codes, sign-up codes and the others.</p>
              ${infoStrip({ tone: 'muted', text: 'Please check that it arrived in your inbox and not in the spam folder.' })}`,
        }),
    });
    console.log('Accepted by the mail server:', !!sent.success);
    process.exit(0);
})().catch((err) => { console.error('Not sent:', err.message); process.exit(1); });
