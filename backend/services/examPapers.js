/**
 * The exam series of Practice (frontend/learn-private/exams/<id>.json, written by the frontend build
 * from frontend/exams). A paper leaves the server without anything that gives an answer: no place of
 * the right choice, no explanation, no transcript of a recording, no text of a dictation, no choice
 * that must be heard. They are only sent with the correction, once the learner has answered.
 */
const fs = require('fs');
const path = require('path');
const { cefrForPoints, nclcForPoints } = require('./examScale');
const { markDictation } = require('./dictationMarks');

const PACK = path.resolve(process.env.LEARN_PRIVATE_DIR || path.join(__dirname, '..', '..', 'frontend', 'learn-private'));
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const ID = /^[a-z0-9][a-z0-9-]{0,79}$/;

const cache = new Map();
/** A paper, or null when there is none of that name. Read again when a build replaced it. */
function readPaper(id) {
    if (!ID.test(id)) return null;
    const file = path.join(PACK, 'exams', `${id}.json`);
    let stat;
    try { stat = fs.statSync(file); } catch { return null; }
    const hit = cache.get(id);
    if (hit && hit.mtime === stat.mtimeMs) return hit.paper;
    const paper = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (cache.size > 300) cache.clear();
    cache.set(id, { mtime: stat.mtimeMs, paper });
    return paper;
}

/** A text of the correction in the reader's language, English when it is not translated. */
const say = (t, language) => (t ? t[language] ?? t.en ?? '' : '');

const itemsOf = (paper) => paper.parts.flatMap(p => p.items);
const questionsOf = (paper) => itemsOf(paper).flatMap(item => item.qs.map(q => ({ item, q })));
/** How many answers a question offers. */
const sizeOf = (item, q) => (item.layout === 'match' ? item.choices.length : q.options.length);

/** What the learner's browser receives before answering. Built field by field: a new field stays private until it is added here. */
function publicPaper(paper) {
    const head = { id: paper.id, skill: paper.skill, exam: paper.exam, n: paper.n, level: paper.level, seconds: paper.seconds };
    if (paper.skill === 'dictation') {
        return { ...head, title: paper.title, given: paper.given, words: paper.words, sound: paper.sound };
    }
    return {
        ...head,
        questions: paper.questions,
        parts: paper.parts.map(p => ({
            title: p.title,
            say: p.say,
            ...(p.sound ? { sound: p.sound } : {}),
            ...(p.points ? { points: p.points } : {}),
            items: p.items.map(item => ({
                level: item.level,
                ...(item.layout ? { layout: item.layout, choices: item.choices } : {}),
                ...(item.sound
                    ? { sound: item.sound, plays: item.plays, before: item.before, after: item.after, ...(item.gap ? { gap: item.gap } : {}), ...(item.picture ? { picture: item.picture } : {}), ...(item.heard ? { heard: true } : {}) }
                    : item.doc ? { doc: item.doc } : {}),
                qs: item.qs.map(q => ({
                    no: q.no,
                    ...(q.task ? { task: q.task, fr: q.fr } : {}),
                    ...(q.q ? { q: q.q } : {}),
                    // Choices that are only heard in the exam: their number, never their text.
                    ...(item.layout === 'match' ? {} : item.heard ? { size: q.options.length } : { options: q.options }),
                })),
            })),
        })),
    };
}

/** One question corrected. */
function correction(item, q, pick, language) {
    return {
        no: q.no,
        level: item.level,
        pick,
        answer: q.answer,
        ok: pick === q.answer,
        why: say(q.why, language),
        ...(q.point ? { point: say(q.point, language) } : {}),
        ...(q.fix ? { fix: q.fix } : {}),
        ...(item.heard ? { options: q.options } : {}),
    };
}

/** What was heard, for the correction. */
const transcript = (item, language) => (item.sound && item.doc?.lines?.length ? { effect: item.doc.effect, scene: say(item.doc.scene, language), lines: item.doc.lines } : null);

/** The answers sent by the page: { "1": 2, … } → Map(question → choice), or null when they make no sense. */
function readPicks(paper, raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    const sizes = new Map(questionsOf(paper).map(({ item, q }) => [q.no, sizeOf(item, q)]));
    const picks = new Map();
    for (const [k, v] of Object.entries(raw)) {
        const no = Number(k);
        if (!sizes.has(no) || !Number.isInteger(v) || v < 0 || v >= sizes.get(no)) return null;
        picks.set(no, v);
    }
    return picks;
}

/** One question of the training mode, corrected at once. Null: no such question or choice. */
function checkOne(paper, no, pick, language) {
    if (paper.skill === 'dictation') return null;
    const hit = questionsOf(paper).find(({ q }) => q.no === no);
    if (!hit || !Number.isInteger(pick) || pick < 0 || pick >= sizeOf(hit.item, hit.q)) return null;
    return { ...correction(hit.item, hit.q, pick, language), heard: transcript(hit.item, language) };
}

/** Weight of a question in the estimate out of 699 points: the harder, the more it counts. */
const WEIGHT = { A1: 3, A2: 9, B1: 15, B2: 21, C1: 26, C2: 33 };

/** The result as the exam gives it: TCF points (an estimate), DELF points, or right answers. */
function scoreOf(paper, rows) {
    if (['listening', 'reading'].includes(paper.skill) && /^tcf/.test(paper.exam)) {
        const total = rows.reduce((n, r) => n + WEIGHT[r.level], 0);
        // The TCF IRN stops at B2: its scale ends at 499.
        const max = paper.exam === 'tcf-irn' ? 499 : 699;
        const points = total ? Math.round((max * rows.filter(r => r.ok).reduce((n, r) => n + WEIGHT[r.level], 0)) / total) : 0;
        return {
            kind: 'tcf', points, max, cefr: points >= 100 ? cefrForPoints(points) : null,
            ...(paper.exam === 'tcf-canada' ? { nclc: nclcForPoints(paper.skill === 'reading' ? 'ce' : 'co', points) } : {}),
        };
    }
    if (paper.exam === 'delf' || paper.exam === 'dalf') {
        const worth = new Map(questionsOf(paper).map(({ q }) => [q.no, q.points]));
        const points = rows.filter(r => r.ok).reduce((n, r) => n + worth.get(r.no), 0);
        // The DALF C2 has no paper of questions of its own: a mark out of 25, without the rule of the diploma.
        if (paper.level === 'C2') return { kind: 'count', points, max: paper.points };
        // 5 out of 25 is the least the diploma accepts in one test.
        return { kind: 'delf', points, max: paper.points, least: 5 };
    }
    return { kind: 'count', points: rows.filter(r => r.ok).length, max: rows.length };
}

/** The whole paper corrected, or only the questions taken again (`only`). */
function markPaper(paper, picks, { language = 'en', only = null } = {}) {
    const asked = questionsOf(paper).filter(({ q }) => !only || only.has(q.no));
    const rows = asked.map(({ item, q }) => correction(item, q, picks.has(q.no) ? picks.get(q.no) : null, language));
    const levels = LEVELS.map(level => ({ level, of: rows.filter(r => r.level === level).length, got: rows.filter(r => r.level === level && r.ok).length })).filter(x => x.of);
    const heard = {};
    for (const item of new Set(asked.map(x => x.item))) {
        const t = transcript(item, language);
        if (t) heard[item.qs[0].no] = t;
    }
    return { got: rows.filter(r => r.ok).length, of: rows.length, ...(only ? {} : { score: scoreOf(paper, rows) }), levels, questions: rows, heard };
}

/** A dictation corrected, with the rule behind each trap. */
function markText(paper, written, language) {
    const { tokens, ...marks } = markDictation(written, paper.text.replace(/\u00a0/g, ' '));
    return {
        got: marks.right, of: marks.words, score: { kind: 'dictation', points: marks.mark, max: 20 },
        marks, tokens, text: paper.text, traps: paper.traps.map(t => ({ word: t.word, why: say(t.why, language) })),
    };
}

module.exports = { readPaper, publicPaper, readPicks, checkOne, markPaper, markText };
