/**
 * The language of the emails.
 *
 * Every email the platform sends by itself is in English, whatever language the
 * person uses on the site (the owner's decision, 21 December 2026). Only the
 * words change: the buttons still open the person's own version of the site.
 *
 * The templates that know French keep it, and are exported through
 * `inMailLanguage`, which decides for all of them: a caller cannot send another
 * language by mistake. Labels worked out before a template is called (dates, plan
 * names, prices) use MAIL_LANG too. Marketing campaigns are not concerned: an
 * administrator writes them and chooses their language there.
 */
const MAIL_LANG = 'en';

const inMailLanguage = (templates) => Object.fromEntries(
    Object.entries(templates).map(([name, build]) => [name, (args) => build({ ...args, lang: MAIL_LANG })]));

module.exports = { MAIL_LANG, inMailLanguage };
