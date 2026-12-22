/**
 * The occasions an offer can be sent for: New Year, Christmas, Eid, Canada Day…
 *
 * An administrator may choose one for a voucher or a gift (services/learnOffers.js). Its email
 * then opens with the wishes of the day and says that the offer is made for it, under a picture
 * of the occasion. Without one, the email is the standard one, unchanged.
 *
 *   key       what is stored (learn_vouchers.occasion, learn_gifts.occasion): never renamed
 *   name      what the administrator reads
 *   on        its day in a year: [month, day], or null when it is not known
 *   around    true when the day depends on a calendar or a country (shown as "around …")
 *   after     how many days after it the occasion is still offered first in the list
 *   picture   frontend/public/assets/email/<picture>.png (made by scripts/build-occasion-pictures.js)
 *   greeting  the title of the email, and the start of its subject
 *   wish      the first words of the email
 *   lead      "To celebrate Christmas," followed by what the person receives
 *
 * The words are in English only, like every automatic email (emails/language.js).
 */

const MAX_GREETING = 60;

// ── Days that move ──

/** The nth weekday of a month (n = -1: the last one). weekday: 0 is Sunday. */
function nthWeekday(year, month, weekday, n) {
    if (n < 0) {
        const last = new Date(Date.UTC(year, month, 0));
        return [month, last.getUTCDate() - ((last.getUTCDay() - weekday + 7) % 7)];
    }
    const first = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
    return [month, 1 + ((weekday - first + 7) % 7) + (n - 1) * 7];
}

/** Easter Sunday (Gregorian calendar). */
function easter(year) {
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    return [Math.floor((h + l - 7 * m + 114) / 31), ((h + l - 7 * m + 114) % 31) + 1];
}

/** The day after American Thanksgiving, and the Monday that follows it. */
const afterThanksgiving = (year, days) => {
    const [m, d] = nthWeekday(year, 11, 4, 4);
    const at = new Date(Date.UTC(year, m - 1, d + days));
    return [at.getUTCMonth() + 1, at.getUTCDate()];
};

// Festivals that follow the moon. After the last year known here, the occasion stays in the
// list without a date. (The real day of Eid is known a day or two before, when the moon is seen.)
const MOON = {
    lunar_new_year: { 2026: [2, 17], 2027: [2, 6], 2028: [1, 26], 2029: [2, 13], 2030: [2, 3], 2031: [1, 23], 2032: [2, 11] },
    holi: { 2026: [3, 4], 2027: [3, 22], 2028: [3, 11], 2029: [3, 1], 2030: [3, 20], 2031: [3, 9], 2032: [3, 27] },
    eid_al_fitr: { 2026: [3, 20], 2027: [3, 9], 2028: [2, 26], 2029: [2, 14], 2030: [2, 4], 2031: [1, 24], 2032: [1, 14] },
    eid_al_adha: { 2026: [5, 27], 2027: [5, 16], 2028: [5, 5], 2029: [4, 24], 2030: [4, 13], 2031: [4, 2], 2032: [3, 22] },
    diwali: { 2026: [11, 8], 2027: [10, 29], 2028: [10, 17], 2029: [11, 5], 2030: [10, 26], 2031: [11, 14], 2032: [11, 2] },
};
const moon = (key) => (year) => MOON[key][year] || null;
const fixed = (month, day) => () => [month, day];

// ── The occasions ──
const OCCASIONS = [
    {
        key: 'new_year', name: 'New Year', on: fixed(1, 1), after: 15, picture: 'new-year',
        greeting: 'Happy New Year',
        wish: 'The whole team wishes you a happy New Year: good health, good moments, and a lot of progress in French.',
        lead: 'To start the year well,',
    },
    {
        key: 'lunar_new_year', name: 'Lunar New Year', on: moon('lunar_new_year'), around: true, after: 7, picture: 'lunar-new-year',
        greeting: 'Happy Lunar New Year',
        wish: 'To everyone celebrating, the whole team wishes a happy Lunar New Year, full of health, joy and success.',
        lead: 'To celebrate this new year with you,',
    },
    {
        key: 'valentines_day', name: 'Valentine’s Day', on: fixed(2, 14), after: 1, picture: 'valentines-day',
        greeting: 'Happy Valentine’s Day',
        wish: 'French is often called the language of love: a lovely reason to learn a few more words of it.',
        lead: 'For Valentine’s Day,',
    },
    {
        key: 'womens_day', name: 'International Women’s Day', on: fixed(3, 8), after: 1, picture: 'womens-day',
        greeting: 'Happy International Women’s Day',
        wish: 'On this day we celebrate the women who learn, teach, work and open the way for others. Thank you for being part of our community.',
        lead: 'To mark the day,',
    },
    {
        key: 'holi', name: 'Holi', on: moon('holi'), around: true, after: 2, picture: 'holi',
        greeting: 'Happy Holi',
        wish: 'To everyone celebrating, the whole team wishes a joyful Holi, full of colour, laughter and good company.',
        lead: 'To celebrate the festival of colours,',
    },
    {
        key: 'francophonie_day', name: 'International Francophonie Day', on: fixed(3, 20), after: 5, picture: 'francophonie-day',
        greeting: 'Happy International Francophonie Day',
        wish: 'On 20 March, French speakers all over the world celebrate the language they share. You are learning it, so this day is yours too.',
        lead: 'To celebrate it with you,',
    },
    {
        key: 'easter', name: 'Easter', on: easter, after: 1, picture: 'easter',
        greeting: 'Happy Easter',
        wish: 'The whole team wishes you a happy Easter and a restful holiday with the people you love.',
        lead: 'For Easter,',
    },
    {
        key: 'eid_al_fitr', name: 'Eid al-Fitr', on: moon('eid_al_fitr'), around: true, after: 3, picture: 'eid-al-fitr',
        greeting: 'Eid Mubarak',
        wish: 'To everyone celebrating Eid al-Fitr, the whole team wishes peace, joy and beautiful moments with family and friends.',
        lead: 'To share this celebration with you,',
    },
    {
        key: 'vaisakhi', name: 'Vaisakhi', on: fixed(4, 14), around: true, after: 2, picture: 'vaisakhi',
        greeting: 'Happy Vaisakhi',
        wish: 'To everyone celebrating, the whole team wishes a happy Vaisakhi, full of joy, prosperity and good harvests.',
        lead: 'To celebrate with you,',
    },
    {
        key: 'mothers_day', name: 'Mother’s Day', on: (y) => nthWeekday(y, 5, 0, 2), around: true, after: 1, picture: 'mothers-day',
        greeting: 'Happy Mother’s Day',
        wish: 'To every mother, and to everyone who cares for a child: thank you. We wish you a beautiful day.',
        lead: 'For Mother’s Day,',
    },
    {
        key: 'eid_al_adha', name: 'Eid al-Adha', on: moon('eid_al_adha'), around: true, after: 4, picture: 'eid-al-adha',
        greeting: 'Eid Mubarak',
        wish: 'To everyone celebrating Eid al-Adha, the whole team wishes peace, health and happy moments with family and friends.',
        lead: 'To share this celebration with you,',
    },
    {
        key: 'fathers_day', name: 'Father’s Day', on: (y) => nthWeekday(y, 6, 0, 3), around: true, after: 1, picture: 'fathers-day',
        greeting: 'Happy Father’s Day',
        wish: 'To every father, and to everyone who plays that part for a child: thank you. We wish you a wonderful day.',
        lead: 'For Father’s Day,',
    },
    {
        key: 'summer', name: 'Summer', on: fixed(6, 21), after: 60, picture: 'summer',
        greeting: 'Have a great summer',
        wish: 'The sunny days are here. Whether you are travelling or staying at home, a few minutes of French a day are enough to keep moving forward.',
        lead: 'To go with you through the summer,',
    },
    {
        key: 'quebec_day', name: 'Quebec’s National Holiday', on: fixed(6, 24), after: 1, picture: 'quebec-day',
        greeting: 'Happy Quebec National Holiday',
        wish: 'On 24 June, Quebec celebrates its history, its music and its French. We wish you a wonderful holiday, wherever you are.',
        lead: 'To celebrate with you,',
    },
    {
        key: 'canada_day', name: 'Canada Day', on: fixed(7, 1), after: 1, picture: 'canada-day',
        greeting: 'Happy Canada Day',
        wish: 'Whether Canada is your home or your next project, the whole team wishes you a happy Canada Day.',
        lead: 'For the occasion,',
    },
    {
        key: 'bastille_day', name: 'Bastille Day (14 July)', on: fixed(7, 14), after: 1, picture: 'bastille-day',
        greeting: 'Happy Bastille Day',
        wish: 'On 14 July, France celebrates its national day, with fireworks, music and dancing in the streets. Enjoy the day with us, wherever you are.',
        lead: 'To celebrate with you,',
    },
    {
        key: 'back_to_school', name: 'Back to school', on: fixed(9, 1), after: 21, picture: 'back-to-school',
        greeting: 'A good start to the new school year',
        wish: 'September is a new start for everyone, and the best time to set yourself a goal in French.',
        lead: 'To help you start well,',
    },
    {
        key: 'languages_day', name: 'European Day of Languages', on: fixed(9, 26), after: 2, picture: 'francophonie-day',
        greeting: 'Happy European Day of Languages',
        wish: 'Every language you learn opens a door. On this day we celebrate all of them, and everyone who takes the time to learn one.',
        lead: 'To celebrate your efforts in French,',
    },
    {
        key: 'thanksgiving_canada', name: 'Thanksgiving (Canada)', on: (y) => nthWeekday(y, 10, 1, 2), after: 1, picture: 'thanksgiving',
        greeting: 'Happy Thanksgiving',
        wish: 'Thank you for learning with us. The whole team wishes you a happy Thanksgiving with the people who matter to you.',
        lead: 'To say thank you,',
    },
    {
        key: 'diwali', name: 'Diwali', on: moon('diwali'), around: true, after: 3, picture: 'diwali',
        greeting: 'Happy Diwali',
        wish: 'To everyone celebrating, the whole team wishes a happy Diwali. May this festival of lights bring you joy, health and success.',
        lead: 'To celebrate with you,',
    },
    {
        key: 'halloween', name: 'Halloween', on: fixed(10, 31), after: 0, picture: 'halloween',
        greeting: 'Happy Halloween',
        wish: 'This Halloween, only the pumpkins should be scary. French grammar should not!',
        lead: 'No trick, only a treat:',
    },
    {
        key: 'thanksgiving_us', name: 'Thanksgiving (United States)', on: (y) => nthWeekday(y, 11, 4, 4), after: 0, picture: 'thanksgiving',
        greeting: 'Happy Thanksgiving',
        wish: 'Thank you for learning with us. The whole team wishes you a happy Thanksgiving with the people who matter to you.',
        lead: 'To say thank you,',
    },
    {
        key: 'black_friday', name: 'Black Friday', on: (y) => afterThanksgiving(y, 1), after: 2, picture: 'black-friday',
        greeting: 'It’s Black Friday',
        wish: 'It is the time of year for good deals, and the best one is an investment in yourself.',
        lead: 'For Black Friday,',
    },
    {
        key: 'cyber_monday', name: 'Cyber Monday', on: (y) => afterThanksgiving(y, 4), after: 1, picture: 'black-friday',
        greeting: 'It’s Cyber Monday',
        wish: 'All your French lessons are online, so Cyber Monday is a little bit your day.',
        lead: 'For Cyber Monday,',
    },
    {
        key: 'christmas', name: 'Christmas', on: fixed(12, 25), after: 1, picture: 'christmas',
        greeting: 'Merry Christmas',
        wish: 'The whole team wishes you a merry Christmas, full of warmth and good moments with the people you love.',
        lead: 'For Christmas,',
    },
    {
        key: 'end_of_year', name: 'End-of-year holidays', on: fixed(12, 20), after: 11, picture: 'end-of-year',
        greeting: 'Happy Holidays',
        wish: 'As the year comes to an end, the whole team thanks you for learning with us and wishes you happy holidays.',
        lead: 'To end the year on a good note,',
    },
    {
        // Any other day: the administrator writes the greeting (occasion_greeting).
        key: 'custom', name: 'Another occasion', on: () => null, after: 0, picture: 'celebration', custom: true,
        greeting: null,
        wish: null,
        lead: 'For the occasion,',
    },
];

const BY_KEY = new Map(OCCASIONS.map((o) => [o.key, o]));
const find = (key) => BY_KEY.get(String(key || '')) || null;

const DAY = 864e5;
const at = (year, md) => (md ? Date.UTC(year, md[0] - 1, md[1]) : null);

/** The next day of an occasion (or the one just past, while it still counts), as YYYY-MM-DD. */
function nextDate(occasion, now = new Date()) {
    const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
    for (const year of [now.getUTCFullYear() - 1, now.getUTCFullYear(), now.getUTCFullYear() + 1]) {
        const day = at(year, occasion.on(year));
        if (day !== null && day + occasion.after * DAY >= today) return new Date(day).toISOString().slice(0, 10);
    }
    return null;
}

/** The list for the administrator: the nearest one first, those without a date at the end. */
function upcoming(now = new Date()) {
    return OCCASIONS
        .map((o) => ({ key: o.key, name: o.name, date: nextDate(o, now), around: !!o.around, custom: !!o.custom, greeting: o.greeting, picture: o.picture }))
        .sort((a, b) => (a.custom - b.custom) || (a.date || '9999').localeCompare(b.date || '9999'));
}

const pictureUrl = (name) => {
    const site = String(process.env.FRONTEND_URL || 'https://learnfrenchwithnatives.com').trim().replace(/\/+$/, '');
    return `${site}/assets/email/${name}.png`;
};

/**
 * What the email of an offer needs to know about its occasion, or null for the standard email:
 * no occasion, or one this server does not know.
 *   row  a voucher or a gift: { occasion, occasion_greeting }
 */
function forEmail(row) {
    const o = find(row?.occasion);
    if (!o) return null;
    const greeting = o.custom ? String(row.occasion_greeting || '').trim() : o.greeting;
    if (!greeting) return null;
    return { key: o.key, name: o.custom ? null : o.name, greeting, wish: o.wish, lead: o.lead, picture: pictureUrl(o.picture) };
}

module.exports = { OCCASIONS, MAX_GREETING, find, nextDate, upcoming, forEmail, nthWeekday, easter };
