const { randomBytes, randomInt, randomUUID } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const bank = require('./learnPathAssessmentBank');
const storage = require('./certificateStorage');
const { renderCertificate } = require('./learningCertificatePdf');

const DEFAULT_PASS = 80;
const DEFAULT_MODULE_PASS = 80;
const MODULE_QUESTION_COUNT = 10;
const FINAL_QUESTION_COUNT = 20;
const MODULE_TIME_MINUTES = 15;
const FINAL_TIME_MINUTES = 35;

const PATHS = Object.freeze({
    complete: 'Complete French',
    exams: 'TCF & TEF Canada',
    tcf: 'TCF Canada',
    tef: 'TEF Canada',
    diploma: 'DELF & DALF Prep',
    fluency: 'Daily Fluency Studio',
});

const LEVELS = Object.freeze(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
const CANADA_EXAM_SECTIONS = Object.freeze([
    { id: 'listening', label: { en: 'Listening comprehension', fr: 'Compréhension orale' } },
    bank.SECTIONS.find(section => section.id === 'reading'),
    { id: 'writing', label: { en: 'Writing strategies', fr: 'Stratégies à l’écrit' } },
    { id: 'speaking', label: { en: 'Speaking strategies', fr: 'Stratégies à l’oral' } },
]);
const RESULT_SECTIONS = [...bank.SECTIONS, ...CANADA_EXAM_SECTIONS.filter(section => section.id !== 'reading')];
const isCanadaExam = goal => goal === 'tcf' || goal === 'tef';
const idAlphabet = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const certificateIdPattern = /^LFWN-[0-9A-HJKMNP-TV-Z]{5}-[0-9A-HJKMNP-TV-Z]{5}$/;

const PACK_DIR = path.resolve(process.env.LEARN_PRIVATE_DIR || path.join(__dirname, '..', '..', 'frontend', 'learn-private'));
let manifestCache = { mtime: 0, paths: {} };

function loadPathModulesManifest() {
    const file = path.join(PACK_DIR, 'path-modules.json');
    try {
        const stat = fs.statSync(file);
        if (stat.mtimeMs !== manifestCache.mtime) {
            const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
            manifestCache = { mtime: stat.mtimeMs, paths: parsed?.paths || {} };
        }
    } catch {
        // Fallback safely if path-modules.json has not been generated yet.
    }
    return manifestCache.paths;
}

function getPathModules(goal, level) {
    const all = loadPathModulesManifest();
    const list = all[`${goal}:${level}`];
    return Array.isArray(list) ? list : [];
}

function getModuleSpec(goal, level, moduleId) {
    return getPathModules(goal, level).find(m => m.id === moduleId) || null;
}

function newCertificateId() {
    const code = Array.from(randomBytes(10), byte => idAlphabet[byte % idAlphabet.length]).join('');
    return `LFWN-${code.slice(0, 5)}-${code.slice(5)}`;
}

function validPath(goal, level) {
    return Object.hasOwn(PATHS, goal) && LEVELS.includes(level);
}

function parsePercent(raw, fallback) {
    const num = Number(raw);
    return Number.isInteger(num) && num >= 1 && num <= 100 ? num : fallback;
}

async function getSettings(db) {
    let rows = [];
    try {
        rows = await db.all(
            `SELECT s.key, s.value, s.updated_at, u.first_name || ' ' || u.last_name AS updated_by_name
               FROM learn_settings s
               LEFT JOIN users u ON u.id = s.updated_by
              WHERE s.key IN ('certificates_enabled', 'certificate_pass_percent', 'module_pass_percent')`,
        );
    } catch {
        rows = [];
    }
    const map = new Map(rows.map(r => [r.key, r]));
    const enabledRow = map.get('certificates_enabled');
    const passRow = map.get('certificate_pass_percent');
    const modPassRow = map.get('module_pass_percent');

    const latestRow = rows.reduce((best, r) => {
        if (!r?.updated_at) return best;
        if (!best || new Date(r.updated_at) > new Date(best.updated_at)) return r;
        return best;
    }, null);

    return {
        certificatesEnabled: enabledRow ? enabledRow.value !== 'false' : true,
        passPercent: parsePercent(passRow?.value, DEFAULT_PASS),
        modulePassPercent: parsePercent(modPassRow?.value, DEFAULT_MODULE_PASS),
        updatedAt: latestRow?.updated_at ?? null,
        updatedBy: latestRow?.updated_by_name ?? null,
    };
}

async function upsertSetting(db, key, value, adminId) {
    await db.run(
        `INSERT INTO learn_settings(key, value, updated_by) VALUES ($1, $2, $3)
         ON CONFLICT(key) DO UPDATE SET value = EXCLUDED.value, updated_at = now(), updated_by = EXCLUDED.updated_by`,
        [key, String(value), adminId],
    );
}

async function updateSettings(db, patch, adminId) {
    if (typeof patch?.certificatesEnabled === 'boolean') {
        await upsertSetting(db, 'certificates_enabled', patch.certificatesEnabled ? 'true' : 'false', adminId);
    }
    if (patch?.passPercent !== undefined) {
        const val = Number(patch.passPercent);
        if (Number.isInteger(val) && val >= 1 && val <= 100) {
            await upsertSetting(db, 'certificate_pass_percent', val, adminId);
        }
    }
    if (patch?.modulePassPercent !== undefined) {
        const val = Number(patch.modulePassPercent);
        if (Number.isInteger(val) && val >= 1 && val <= 100) {
            await upsertSetting(db, 'module_pass_percent', val, adminId);
        }
    }
    const next = await getSettings(db);
    try {
        require('./learnEvents').broadcastCertificates({
            certificatesEnabled: next.certificatesEnabled,
            modulePassPercent: next.modulePassPercent,
            finalPassPercent: next.passPercent,
        });
    } catch { /* SSE optional during scripts/tests */ }
    return next;
}

async function setPassPercent(db, passPercent, adminId) {
    return updateSettings(db, { passPercent }, adminId);
}

function shuffled(values) {
    const result = [...values];
    for (let i = result.length - 1; i > 0; i--) {
        const j = randomInt(i + 1);
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

function hydratePoolQuestion(item) {
    const correctText = item.options[item.answer];
    const options = shuffled(item.options);
    return {
        id: randomUUID(),
        section: item.section || 'applied',
        ...(item.passage ? { passage: item.passage } : {}),
        ...(item.passageTitle ? { passageTitle: item.passageTitle } : {}),
        ...(item.audio ? { audio: item.audio } : {}),
        prompt: item.prompt,
        options,
        correct: options.indexOf(correctText),
        explain: item.explain || '',
    };
}

function promptKey(item) {
    return (typeof item.prompt === 'string' ? item.prompt : (item.prompt?.fr || item.prompt?.en || '')).trim().toLowerCase();
}

function selectQuestions(pool, count, usedPrompts = new Set()) {
    const selected = [];
    for (const item of pool) {
        if (selected.length >= count) break;
        const key = promptKey(item);
        if (!key || usedPrompts.has(key)) continue;
        usedPrompts.add(key);
        selected.push(hydratePoolQuestion(item));
    }
    return selected;
}

function moduleQuestionCount(spec) {
    if (!spec.examSkill) return MODULE_QUESTION_COUNT;
    const unique = new Set((spec.questionPool || []).map(promptKey).filter(Boolean));
    return Math.min(MODULE_QUESTION_COUNT, unique.size);
}

function buildModuleQuestions(spec, goal, level) {
    const pool = shuffled(spec.questionPool || []);
    const usedPrompts = new Set();
    const prioritized = spec.examSkill
        ? [...pool.filter(q => q.section === spec.examSkill), ...pool.filter(q => q.section !== spec.examSkill)]
        : pool;
    const selected = selectQuestions(prioritized, MODULE_QUESTION_COUNT, usedPrompts);

    if (!spec.examSkill && selected.length < MODULE_QUESTION_COUNT) {
        const extra = bank.buildModuleSupplementQuestions(goal, level, usedPrompts, MODULE_QUESTION_COUNT - selected.length);
        selected.push(...extra);
    }

    return selected;
}

function buildCanadaExamQuestions(goal, level) {
    const pool = getPathModules(goal, level).flatMap(mod => mod.questionPool || []);
    const usedPrompts = new Set();
    const target = FINAL_QUESTION_COUNT / CANADA_EXAM_SECTIONS.length;
    const questions = CANADA_EXAM_SECTIONS.flatMap(({ id }) =>
        selectQuestions(shuffled(pool.filter(q => q.section === id)), target, usedPrompts));
    if (questions.length !== FINAL_QUESTION_COUNT) {
        throw new Error(`Incomplete final assessment pool for ${goal} ${level}`);
    }
    return questions;
}

function publicAttempt(row) {
    return {
        id: row.id,
        createdAt: row.created_at,
        expiresAt: row.expires_at,
        passPercent: row.pass_percent,
        moduleId: row.module_id || undefined,
        moduleIndex: row.module_index || undefined,
        questions: (row.questions || []).map(({ id, section, passage, passageTitle, audio, prompt, options }) => ({
            id,
            section: section || 'applied',
            ...(passage ? { passage } : {}),
            ...(passageTitle ? { passageTitle } : {}),
            ...(audio ? { audio } : {}),
            prompt,
            options,
        })),
    };
}

function resultOf(row) {
    const total = Number(row.question_count) || 0;
    const correct = Number(row.correct) || 0;
    const scorePercent = Number.isInteger(row.score_percent)
        ? row.score_percent
        : (total > 0 ? Math.round((correct * 100) / total) : 0);
    return {
        correct,
        total,
        scorePercent,
        passed: !!row.passed,
        passPercent: row.pass_percent,
        ...(row.section_breakdown ? { sectionBreakdown: row.section_breakdown } : {}),
        ...(row.submitted_at ? { submittedAt: row.submitted_at } : {}),
    };
}

function publicRecord(row) {
    return {
        id: row.id,
        recipient: row.recipient,
        pathTitle: row.path_title,
        goal: row.goal,
        level: row.level,
        issuedAt: row.issued_at,
    };
}

function privateRecord(row) {
    return {
        ...publicRecord(row),
        ...resultOf({ ...row, passed: true }),
        ready: !!row.stored_at,
        ...(row.modules_passed != null ? { modulesPassed: row.modules_passed } : {}),
        ...(row.modules_total != null ? { modulesTotal: row.modules_total } : {}),
        ...(row.module_pass_percent != null ? { modulePassPercent: row.module_pass_percent } : {}),
    };
}

function currentCertificate(db, userId, goal, level) {
    return db.get('SELECT * FROM learn_path_certificates WHERE user_id = $1 AND goal = $2 AND level = $3', [userId, goal, level]);
}

function currentAttempt(db, userId, goal, level) {
    return db.get(
        `SELECT * FROM learn_path_assessment_attempts
          WHERE user_id = $1 AND goal = $2 AND level = $3 AND closed_at IS NULL AND expires_at > now()`,
        [userId, goal, level],
    );
}

function currentModuleAttempt(db, userId, goal, level, moduleId) {
    return db.get(
        `SELECT * FROM learn_module_assessment_attempts
          WHERE user_id = $1 AND goal = $2 AND level = $3 AND module_id = $4 AND closed_at IS NULL AND expires_at > now()`,
        [userId, goal, level, moduleId],
    );
}

async function getPathModulesStatus(db, userId, goal, level) {
    const specs = getPathModules(goal, level);
    const [settings, masteryRows, activeRows] = await Promise.all([
        getSettings(db),
        db.all(
            `SELECT * FROM learn_module_mastery WHERE user_id = $1 AND goal = $2 AND level = $3`,
            [userId, goal, level],
        ),
        db.all(
            `SELECT module_id FROM learn_module_assessment_attempts
              WHERE user_id = $1 AND goal = $2 AND level = $3 AND closed_at IS NULL AND expires_at > now()`,
            [userId, goal, level],
        ),
    ]);

    const masteryMap = new Map(masteryRows.map(r => [r.module_id, r]));
    const activeSet = new Set(activeRows.map(r => r.module_id));

    const modules = [];
    for (let i = 0; i < specs.length; i++) {
        const spec = specs[i];
        const m = masteryMap.get(spec.id);
        const unlocked = i === 0 ? true : Boolean(modules[i - 1]?.passed);
        const passed = Boolean(m?.passed);
        modules.push({
            id: spec.id,
            index: spec.index,
            title: spec.title,
            theme: spec.theme,
            stepCount: spec.stepCount,
            questionCount: moduleQuestionCount(spec),
            timeLimitMinutes: MODULE_TIME_MINUTES,
            passPercent: m?.pass_percent ?? settings.modulePassPercent,
            currentPassPercent: settings.modulePassPercent,
            unlocked,
            passed,
            bestCorrect: m ? m.best_correct : null,
            bestPercent: m ? m.best_percent : null,
            attemptsCount: m ? m.attempts_count : 0,
            passedAt: m?.passed_at ?? null,
            hasActiveAttempt: activeSet.has(spec.id),
        });
    }

    const passedCount = modules.filter(m => m.passed).length;
    const totalModules = modules.length;
    return {
        goal,
        level,
        modulePassPercent: settings.modulePassPercent,
        finalPassPercent: settings.passPercent,
        certificatesEnabled: settings.certificatesEnabled,
        passedCount,
        totalModules,
        allModulesPassed: totalModules > 0 && passedCount === totalModules,
        modules,
    };
}

async function getModuleAssessmentStatus(db, userId, goal, level, moduleId, effectiveLevel) {
    const spec = getModuleSpec(goal, level, moduleId);
    if (!spec) return null;

    const [pathStatus, active, latest] = await Promise.all([
        getPathModulesStatus(db, userId, goal, level),
        currentModuleAttempt(db, userId, goal, level, moduleId),
        db.get(
            `SELECT * FROM learn_module_assessment_attempts
              WHERE user_id = $1 AND goal = $2 AND level = $3 AND module_id = $4 AND submitted_at IS NOT NULL
              ORDER BY submitted_at DESC LIMIT 1`,
            [userId, goal, level, moduleId],
        ),
    ]);

    const modEntry = pathStatus.modules.find(m => m.id === moduleId);
    const prevMod = modEntry && modEntry.index > 1 ? pathStatus.modules[modEntry.index - 2] : null;
    const nextMod = modEntry && modEntry.index < pathStatus.modules.length ? pathStatus.modules[modEntry.index] : null;
    const hasAccess = modEntry.index === 1 ? true : effectiveLevel === 'premium';

    return {
        goal,
        level,
        module: modEntry,
        requiredModule: prevMod && !modEntry.unlocked ? { id: prevMod.id, index: prevMod.index, title: prevMod.title } : null,
        nextModule: nextMod ? { id: nextMod.id, index: nextMod.index, title: nextMod.title } : null,
        totalModules: pathStatus.totalModules,
        passedModulesCount: pathStatus.passedCount,
        allModulesPassed: pathStatus.allModulesPassed,
        certificatesEnabled: pathStatus.certificatesEnabled,
        finalPassPercent: pathStatus.finalPassPercent,
        passPercent: pathStatus.modulePassPercent,
        questionCount: modEntry.questionCount,
        timeLimitMinutes: MODULE_TIME_MINUTES,
        canStart: hasAccess && modEntry.unlocked,
        accessRequired: !hasAccess ? 'premium' : null,
        latest: latest ? resultOf(latest) : null,
        activeAttempt: active ? publicAttempt(active) : null,
    };
}

async function startModuleAttempt(db, userId, goal, level, moduleId) {
    const spec = getModuleSpec(goal, level, moduleId);
    if (!spec) return { missingModule: true };

    const pathStatus = await getPathModulesStatus(db, userId, goal, level);
    const entry = pathStatus.modules.find(m => m.id === moduleId);
    if (!entry) return { missingModule: true };

    if (!entry.unlocked) {
        const required = pathStatus.modules[entry.index - 2];
        return {
            locked: true,
            requiredModule: required ? { id: required.id, index: required.index, title: required.title } : null,
            modulePassPercent: pathStatus.modulePassPercent,
        };
    }

    const active = await currentModuleAttempt(db, userId, goal, level, moduleId);
    if (active) return { attempt: publicAttempt(active) };

    await db.run(
        `UPDATE learn_module_assessment_attempts SET closed_at = now()
          WHERE user_id = $1 AND goal = $2 AND level = $3 AND module_id = $4 AND closed_at IS NULL AND expires_at <= now()`,
        [userId, goal, level, moduleId],
    );

    const count = await db.get(
        `SELECT COUNT(*)::int AS total FROM learn_module_assessment_attempts
          WHERE user_id = $1 AND goal = $2 AND level = $3 AND module_id = $4 AND created_at > now() - interval '1 hour'`,
        [userId, goal, level, moduleId],
    );
    if (count.total >= 6) return { limited: true };

    const questions = buildModuleQuestions(spec, goal, level);
    if (questions.length === 0) throw new Error(`Empty module assessment pool for ${moduleId}`);
    const inserted = await db.get(
        `INSERT INTO learn_module_assessment_attempts
            (id, user_id, goal, level, module_id, module_index, questions, pass_percent, expires_at)
         VALUES ($1::uuid, $2::integer, $3::varchar, $4::char(2), $5::varchar, $6::smallint, $7::jsonb, $8::smallint, now() + interval '${MODULE_TIME_MINUTES} minutes')
         ON CONFLICT (user_id, goal, level, module_id) WHERE closed_at IS NULL DO NOTHING
         RETURNING *`,
        [randomUUID(), userId, goal, level, moduleId, spec.index, JSON.stringify(questions), pathStatus.modulePassPercent],
    );

    const attempt = inserted || await currentModuleAttempt(db, userId, goal, level, moduleId);
    return attempt ? { attempt: publicAttempt(attempt) } : { retry: true };
}

function gradeQuestions(questions, answers) {
    if (!answers || typeof answers !== 'object' || Array.isArray(answers) || Object.keys(answers).length !== questions.length) {
        return null;
    }
    let correct = 0;
    const sectionTotals = new Map();
    const items = [];

    for (const q of questions) {
        const ans = answers[q.id];
        if (!Number.isInteger(ans) || ans < 0 || ans >= q.options.length) return null;
        const isCorrect = ans === q.correct;
        if (isCorrect) correct++;

        const secId = q.section || 'applied';
        const cur = sectionTotals.get(secId) || { correct: 0, total: 0 };
        cur.total++;
        if (isCorrect) cur.correct++;
        sectionTotals.set(secId, cur);

        items.push({
            id: q.id,
            section: secId,
            prompt: q.prompt,
            ...(q.passage ? { passage: q.passage } : {}),
            ...(q.passageTitle ? { passageTitle: q.passageTitle } : {}),
            chosenIndex: ans,
            chosenOption: q.options[ans],
            isCorrect,
            correctIndex: q.correct,
            correctOption: q.options[q.correct],
            explain: q.explain || '',
        });
    }

    const sectionBreakdown = RESULT_SECTIONS
        .filter(s => sectionTotals.has(s.id))
        .map(s => {
            const st = sectionTotals.get(s.id);
            return {
                id: s.id,
                label: s.label,
                correct: st.correct,
                total: st.total,
                percent: Math.round((st.correct * 100) / st.total),
            };
        });

    const total = questions.length;
    const scorePercent = total > 0 ? Math.round((correct * 100) / total) : 0;
    return { correct, total, scorePercent, sectionBreakdown, items };
}

function formatReview(items, passed) {
    return items.map(item => ({
        id: item.id,
        section: item.section,
        prompt: item.prompt,
        ...(item.passage ? { passage: item.passage } : {}),
        ...(item.passageTitle ? { passageTitle: item.passageTitle } : {}),
        chosenIndex: item.chosenIndex,
        chosenOption: item.chosenOption,
        isCorrect: item.isCorrect,
        explain: item.explain,
        ...(item.isCorrect || passed ? { correctIndex: item.correctIndex, correctOption: item.correctOption } : {}),
    }));
}

async function finishModuleAttempt(db, user, attemptId, answers) {
    const read = () => db.get('SELECT * FROM learn_module_assessment_attempts WHERE id = $1 AND user_id = $2', [attemptId, user.id]);
    const entry = await read();
    if (!entry) return { missing: true };

    let resultRow = entry;
    let gradedDetails = null;

    if (!entry.submitted_at) {
        if (entry.closed_at) return { expired: true };
        const graded = gradeQuestions(entry.questions || [], answers);
        if (!graded) return { invalid: true };

        const passed = graded.correct * 100 >= entry.pass_percent * graded.total;
        gradedDetails = { ...graded, passed };

        resultRow = await db.get(
            `UPDATE learn_module_assessment_attempts
                SET submitted_at = now(), closed_at = now(),
                    correct = $3, question_count = $4, score_percent = $5, passed = $6,
                    section_breakdown = $7::jsonb, questions = '[]'::jsonb
              WHERE id = $1 AND user_id = $2 AND closed_at IS NULL AND expires_at > now()
              RETURNING *`,
            [attemptId, user.id, graded.correct, graded.total, graded.scorePercent, passed, JSON.stringify(graded.sectionBreakdown)],
        );
        if (!resultRow) {
            resultRow = await read();
            if (!resultRow?.submitted_at) return { expired: true };
            gradedDetails = null;
        } else {
            await db.run(
                `INSERT INTO learn_module_mastery
                    (user_id, goal, level, module_id, module_index, best_correct, question_count, best_percent, pass_percent, passed, attempts_count, last_attempt_id, passed_at, updated_at)
                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, 1, $11, CASE WHEN $10 THEN now() ELSE NULL END, now())
                 ON CONFLICT (user_id, goal, level, module_id) DO UPDATE SET
                    best_correct = CASE WHEN EXCLUDED.best_percent >= learn_module_mastery.best_percent THEN EXCLUDED.best_correct ELSE learn_module_mastery.best_correct END,
                    question_count = CASE WHEN EXCLUDED.best_percent >= learn_module_mastery.best_percent THEN EXCLUDED.question_count ELSE learn_module_mastery.question_count END,
                    best_percent = GREATEST(learn_module_mastery.best_percent, EXCLUDED.best_percent),
                    pass_percent = CASE WHEN learn_module_mastery.passed THEN learn_module_mastery.pass_percent ELSE EXCLUDED.pass_percent END,
                    passed = learn_module_mastery.passed OR EXCLUDED.passed,
                    attempts_count = learn_module_mastery.attempts_count + 1,
                    last_attempt_id = EXCLUDED.last_attempt_id,
                    passed_at = COALESCE(learn_module_mastery.passed_at, EXCLUDED.passed_at),
                    updated_at = now()`,
                [user.id, resultRow.goal, resultRow.level, resultRow.module_id, resultRow.module_index,
                    graded.correct, graded.total, graded.scorePercent, resultRow.pass_percent, passed, resultRow.id],
            );
        }
    }

    const pathStatus = await getPathModulesStatus(db, user.id, resultRow.goal, resultRow.level);
    const modEntry = pathStatus.modules.find(m => m.id === resultRow.module_id);
    const nextMod = modEntry && modEntry.index < pathStatus.modules.length ? pathStatus.modules[modEntry.index] : null;

    return {
        result: resultOf(resultRow),
        review: gradedDetails ? formatReview(gradedDetails.items, resultRow.passed) : [],
        mastery: modEntry || null,
        nextModuleUnlocked: nextMod && nextMod.unlocked ? { id: nextMod.id, index: nextMod.index, title: nextMod.title } : null,
        finalExamUnlocked: pathStatus.allModulesPassed,
        passedModulesCount: pathStatus.passedCount,
        totalModules: pathStatus.totalModules,
    };
}

async function allModulesPassedCheck(db, userId, goal, level) {
    const st = await getPathModulesStatus(db, userId, goal, level);
    return {
        allPassed: st.allModulesPassed,
        passedCount: st.passedCount,
        totalModules: st.totalModules,
        missingModules: st.modules.filter(m => !m.passed).map(m => ({ id: m.id, index: m.index, title: m.title, bestPercent: m.bestPercent, unlocked: m.unlocked })),
        nextIncompleteModule: st.modules.find(m => !m.passed) || null,
        settings: {
            certificatesEnabled: st.certificatesEnabled,
            passPercent: st.finalPassPercent,
            modulePassPercent: st.modulePassPercent,
        },
    };
}

async function getFinalAssessmentStatus(db, userId, goal, level, effectiveLevel) {
    const [modCheck, record, latest, active] = await Promise.all([
        allModulesPassedCheck(db, userId, goal, level),
        currentCertificate(db, userId, goal, level),
        db.get(
            `SELECT * FROM learn_path_assessment_attempts
              WHERE user_id = $1 AND goal = $2 AND level = $3 AND submitted_at IS NOT NULL
              ORDER BY submitted_at DESC LIMIT 1`,
            [userId, goal, level],
        ),
        currentAttempt(db, userId, goal, level),
    ]);

    return {
        certificatesEnabled: modCheck.settings.certificatesEnabled,
        passPercent: modCheck.settings.passPercent,
        modulePassPercent: modCheck.settings.modulePassPercent,
        questionCount: FINAL_QUESTION_COUNT,
        timeLimitMinutes: FINAL_TIME_MINUTES,
        sections: (isCanadaExam(goal) ? CANADA_EXAM_SECTIONS : bank.SECTIONS)
            .map(section => ({ ...section, target: FINAL_QUESTION_COUNT / 4 })),
        canStart: effectiveLevel === 'premium',
        allModulesPassed: modCheck.allPassed,
        passedModulesCount: modCheck.passedCount,
        totalModules: modCheck.totalModules,
        missingModules: modCheck.missingModules,
        certificate: record ? privateRecord(record) : null,
        latest: latest ? resultOf(latest) : null,
        activeAttempt: active ? publicAttempt(active) : null,
    };
}

async function startAttempt(db, userId, goal, level) {
    const existing = await currentCertificate(db, userId, goal, level);
    if (existing) return { certificate: privateRecord(existing) };

    const modCheck = await allModulesPassedCheck(db, userId, goal, level);
    if (!modCheck.settings.certificatesEnabled) return { disabled: true };
    if (!modCheck.allPassed) {
        return {
            modulesIncomplete: true,
            passedCount: modCheck.passedCount,
            totalModules: modCheck.totalModules,
            nextModule: modCheck.nextIncompleteModule,
        };
    }

    const active = await currentAttempt(db, userId, goal, level);
    if (active) return { attempt: publicAttempt(active) };

    await db.run(
        `UPDATE learn_path_assessment_attempts SET closed_at = now()
          WHERE user_id = $1 AND goal = $2 AND level = $3 AND closed_at IS NULL AND expires_at <= now()`,
        [userId, goal, level],
    );

    const count = await db.get(
        `SELECT COUNT(*)::int AS total FROM learn_path_assessment_attempts
          WHERE user_id = $1 AND goal = $2 AND level = $3 AND created_at > now() - interval '1 hour'`,
        [userId, goal, level],
    );
    if (count.total >= 4) return { limited: true };

    const questions = isCanadaExam(goal)
        ? buildCanadaExamQuestions(goal, level)
        : bank.buildFinalExamQuestions(goal, level, FINAL_QUESTION_COUNT);
    const inserted = await db.get(
        `INSERT INTO learn_path_assessment_attempts
            (id, user_id, goal, level, questions, pass_percent, expires_at)
         SELECT $1::uuid, $2::integer, $3::varchar, $4::char(2), $5::jsonb, $6::smallint, now() + interval '${FINAL_TIME_MINUTES} minutes'
         WHERE NOT EXISTS (SELECT 1 FROM learn_path_certificates WHERE user_id = $2 AND goal = $3 AND level = $4)
         ON CONFLICT (user_id, goal, level) WHERE closed_at IS NULL DO NOTHING RETURNING *`,
        [randomUUID(), userId, goal, level, JSON.stringify(questions), modCheck.settings.passPercent],
    );
    const attempt = inserted || await currentAttempt(db, userId, goal, level);
    if (attempt) return { attempt: publicAttempt(attempt) };
    const earned = await currentCertificate(db, userId, goal, level);
    return earned ? { certificate: privateRecord(earned) } : { retry: true };
}

function scoreAnswers(questions, answers) {
    const graded = gradeQuestions(questions, answers);
    return graded ? graded.correct : null;
}

async function finishAttempt(db, user, attemptId, answers) {
    const read = () => db.get('SELECT * FROM learn_path_assessment_attempts WHERE id = $1 AND user_id = $2', [attemptId, user.id]);
    const entry = await read();
    if (!entry) return { missing: true };

    let result = entry;
    let gradedDetails = null;

    if (!entry.submitted_at) {
        const modCheck = await allModulesPassedCheck(db, user.id, entry.goal, entry.level);
        if (!modCheck.settings.certificatesEnabled) return { disabled: true };
        if (!modCheck.allPassed) {
            return {
                modulesIncomplete: true,
                passedCount: modCheck.passedCount,
                totalModules: modCheck.totalModules,
            };
        }
        if (entry.closed_at) return { expired: true };

        const graded = gradeQuestions(entry.questions || [], answers);
        if (!graded) return { invalid: true };

        const passed = graded.correct * 100 >= entry.pass_percent * graded.total;
        gradedDetails = { ...graded, passed };

        const recipient = [user.first_name, user.last_name].filter(Boolean).join(' ').replace(/[\p{Cc}]/gu, '').trim().normalize('NFC');
        if (!recipient) return { nameRequired: true };

        const key = `certication/${randomBytes(24).toString('hex')}.pdf`;
        const finalize = () => db.get(
            `WITH graded AS (
                UPDATE learn_path_assessment_attempts
                SET submitted_at = now(), closed_at = now(),
                    correct = $3, question_count = $4, score_percent = $5, passed = $6,
                    section_breakdown = $7::jsonb, questions = '[]'::jsonb
                WHERE id = $1 AND user_id = $2 AND closed_at IS NULL AND expires_at > now()
                RETURNING *
            ), earned AS (
                INSERT INTO learn_path_certificates
                    (id, user_id, attempt_id, recipient, goal, level, path_title, correct, question_count, pass_percent,
                     modules_passed, modules_total, module_pass_percent, object_key)
                SELECT $8::varchar, user_id, id, $9::varchar, goal, level, $10::varchar, correct, question_count, pass_percent,
                       $11::smallint, $12::smallint, $13::smallint, $14::varchar
                  FROM graded WHERE passed
                ON CONFLICT (user_id, goal, level) DO NOTHING
            ) SELECT * FROM graded`,
            [
                attemptId, user.id, graded.correct, graded.total, graded.scorePercent, passed,
                JSON.stringify(graded.sectionBreakdown),
                newCertificateId(), recipient, PATHS[entry.goal],
                modCheck.passedCount, modCheck.totalModules, modCheck.settings.modulePassPercent, key,
            ],
        );

        try {
            result = await finalize();
        } catch (error) {
            if (error.code !== '23505' || error.constraint !== 'learn_path_certificates_pkey') throw error;
            result = await finalize();
        }
        if (!result) result = await read();
        if (!result?.submitted_at) return { expired: true };
    }

    const certificate = await currentCertificate(db, user.id, result.goal, result.level);
    const stored = certificate && await ensureStored(db, certificate);
    return {
        result: resultOf(result),
        review: gradedDetails ? formatReview(gradedDetails.items, result.passed) : [],
        certificate: stored ? privateRecord(stored) : null,
    };
}

async function ensureStored(db, row) {
    if (row.stored_at) return row;
    const lease = randomUUID();
    const claimed = await db.get(
        `UPDATE learn_path_certificates SET upload_token = $2, upload_until = now() + interval '90 seconds'
          WHERE id = $1 AND stored_at IS NULL AND (upload_until IS NULL OR upload_until < now()) RETURNING *`,
        [row.id, lease],
    );
    if (!claimed) return await db.get('SELECT * FROM learn_path_certificates WHERE id = $1', [row.id]) || row;
    try {
        await storage.put(row.object_key, await renderCertificate(row));
        return await db.get(
            `UPDATE learn_path_certificates SET stored_at = now(), upload_token = NULL, upload_until = NULL
              WHERE id = $1 AND upload_token = $2 RETURNING *`,
            [row.id, lease],
        ) || row;
    } catch (error) {
        console.error('[learning certificates] archive pending:', error.message);
        await db.run(
            `UPDATE learn_path_certificates SET upload_token = NULL, upload_until = NULL WHERE id = $1 AND upload_token = $2`,
            [row.id, lease],
        ).catch(() => {});
        return row;
    }
}

module.exports = {
    PATHS,
    LEVELS,
    QUESTION_COUNT: FINAL_QUESTION_COUNT,
    MODULE_QUESTION_COUNT,
    FINAL_QUESTION_COUNT,
    MODULE_TIME_MINUTES,
    FINAL_TIME_MINUTES,
    validPath,
    certificateIdPattern,
    getSettings,
    updateSettings,
    setPassPercent,
    getPathModules,
    getModuleSpec,
    getPathModulesStatus,
    getModuleAssessmentStatus,
    startModuleAttempt,
    finishModuleAttempt,
    getFinalAssessmentStatus,
    startAttempt,
    finishAttempt,
    currentAttempt,
    currentModuleAttempt,
    currentCertificate,
    publicAttempt,
    resultOf,
    publicRecord,
    privateRecord,
    ensureStored,
    scoreAnswers,
};
