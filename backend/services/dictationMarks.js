/**
 * Correction of a dictation, word by word: the text written by the learner is laid beside the
 * text that was read. Same rules as the dictation practice of the website
 * (frontend/src/learn/practice/dictation/diff.ts): a right word counts 1, a word whose only
 * fault is an accent 0.75, a word too many takes 0.25 off.
 *
 * It runs here, not in the page: the text of an exam dictation is only sent with its correction.
 */
const norm = (s) => s.normalize('NFC').replace(/['‘ʼ`´]/g, '’');
const core = (w) => norm(w).replace(/^[«»"“”()[\],.;:!?…—–-]+|[«»"“”()[\],.;:!?…—–-]+$/g, '').trim();
const words = (text) => norm(text).trim().split(/\s+/).map(core).filter(Boolean);
const canonical = (w) => w.toLowerCase();
const folded = (w) => canonical(w).replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/\p{M}/gu, '');

/** 'ok', 'accent' (only an accent is wrong) or 'wrong'. */
function compare(typed, expected) {
    if (canonical(typed) === canonical(expected)) return 'ok';
    return folded(typed) === folded(expected) ? 'accent' : 'wrong';
}

/** Longest piece of text accepted: far more than any dictation, far less than what could slow the server. */
const MAX_WORDS = 400;

function markDictation(written, expected) {
    const exp = words(expected);
    const got = words(written).slice(0, MAX_WORDS);
    const n = exp.length, m = got.length;
    const same = Array.from({ length: n }, (_, i) => Array.from({ length: m }, (_, j) => compare(got[j], exp[i]) !== 'wrong'));
    const best = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) best[i][j] = same[i][j] ? best[i + 1][j + 1] + 1 : Math.max(best[i + 1][j], best[i][j + 1]);

    const tokens = [];
    let i = 0, j = 0;
    while (i < n || j < m) {
        if (i < n && j < m && same[i][j]) {
            tokens.push({ status: compare(got[j], exp[i]), expected: exp[i], typed: got[j] });
            i++; j++;
            continue;
        }
        // Everything up to the next word in common: paired as « one word written for another ».
        const missed = [], added = [];
        while ((i < n || j < m) && !(i < n && j < m && same[i][j])) {
            if (i < n && (j === m || best[i + 1][j] >= best[i][j + 1])) missed.push(exp[i++]);
            else added.push(got[j++]);
        }
        const pairs = Math.min(missed.length, added.length);
        for (let k = 0; k < pairs; k++) tokens.push({ status: 'wrong', expected: missed[k], typed: added[k] });
        missed.slice(pairs).forEach(w => tokens.push({ status: 'missing', expected: w }));
        added.slice(pairs).forEach(w => tokens.push({ status: 'extra', typed: w }));
    }
    const count = (s) => tokens.filter(t => t.status === s).length;
    const right = count('ok'), accents = count('accent');
    const points = Math.max(0, right + accents * 0.75 - count('extra') * 0.25);
    return {
        tokens, words: n, right, accents, wrong: count('wrong'), missing: count('missing'), extra: count('extra'),
        // Out of 20, to the half point.
        mark: n ? Math.round((points / n) * 40) / 2 : 0,
    };
}

module.exports = { markDictation };
