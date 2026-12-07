/**
 * The lessons in Hindi and Punjabi (frontend/learn-private/i18n, written by the
 * frontend build from frontend/locales). A lesson's translation is as protected
 * as the lesson: it is only read here, after the account has been checked.
 *
 * A file maps the key of an English text (frontend/src/locale/core.ts) to its
 * translation; the website keeps English for whatever is missing.
 */
const LANGUAGES = new Set(['hi', 'pa']);

/** The language asked for, or null for English and French (nothing to add). */
const languageAsked = (value) => (LANGUAGES.has(value) ? value : null);

/** A translation that cannot be read never blocks a lesson: it stays in English. */
function read(readPack, ...segments) {
    try { return readPack(['i18n', ...segments].join('/')) || null; } catch (err) {
        console.error(`[learn-texts] ${segments.join('/')} unreadable:`, err.message);
        return null;
    }
}

/** The texts of the lessons this account may open. */
function courseTexts(readPack, language, courseId, lessonIds) {
    const byLesson = read(readPack, language, 'courses', `${courseId}.json`);
    if (!byLesson) return {};
    return Object.assign({}, ...lessonIds.map(id => byLesson[id] || {}));
}

const practiceTexts = (readPack, language, kind, id) => read(readPack, language, 'practice', kind, `${id}.json`) || {};

/** Some texts by their keys: the words of a review, the questions of a quiz. */
function textsFor(readPack, language, keys) {
    const words = read(readPack, language, 'words.json') || {};
    const quiz = read(readPack, language, 'quiz.json') || {};
    const found = {};
    for (const k of keys) {
        const text = Object.hasOwn(words, k) ? words[k] : Object.hasOwn(quiz, k) ? quiz[k] : undefined;
        if (text !== undefined) found[k] = text;
    }
    return found;
}

module.exports = { languageAsked, courseTexts, practiceTexts, textsFor };
