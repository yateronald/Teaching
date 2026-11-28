/**
 * Detailed exam-attempt review loaders shared by organization managers (and any
 * other authorized reviewer) to inspect a learner's completed CE, CO, EE, or EO
 * simulations with the exact same correction and AI feedback payload the learner sees.
 *
 * Callers MUST verify authorization for `studentId` before invoking these helpers.
 */
const path = require('path');
const { hasTable, hasColumn } = require('./schemaFeatures');
const examScale = require('./examScale');
const { getKDriveService } = require('./kdriveService');

const CE_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

const EE_TYPE_LABEL = {
    message_court: 'Message',
    narration: 'Récit et impressions',
    argumentation: 'Point de vue argumenté',
};

const EE_T3_CONSIGNE =
    'Lisez les deux documents. Rédigez un texte en deux parties : présentez et comparez objectivement les deux points de vue (40 à 60 mots), puis donnez votre opinion de façon argumentée (80 à 120 mots).';

const DEFAULT_T1_POINTS = [
    { number: 1, title: 'Identité', subtitle: 'Nom, âge, lieu de vie, famille' },
    { number: 2, title: 'Parcours', subtitle: 'Études, travail' },
    { number: 3, title: 'Loisirs', subtitle: 'Centres d’intérêt, activités' },
    { number: 4, title: 'Projets', subtitle: 'Objectifs, projet au Canada' },
];

const IMAGE_MIME = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.gif': 'image/gif',
    '.webp': 'image/webp',
    '.avif': 'image/avif',
};

const parseJson = (v) => {
    if (!v) return null;
    if (typeof v !== 'string') return v;
    try { return JSON.parse(v); } catch { return null; }
};

/** CE images are stored as ".../api/tcf/kdrive/<fileId>/stream?ext=.png". */
const ceImageRef = (imageUrl) => {
    const id = String(imageUrl || '').match(/\/kdrive\/(\d+)\/stream/);
    const ext = String(imageUrl || '').match(/[?&]ext=(\.[a-z0-9]+)/i);
    return id ? { fileId: id[1], ext: ext ? ext[1].toLowerCase() : '' } : null;
};

const ceLearnerQuestion = ({ image_url, passage_text, ...q }) => ({
    ...q,
    passage_text: passage_text || null,
    has_audio: false,
    has_image: !!ceImageRef(image_url),
});

function ceLevels(graded) {
    return CE_LEVELS.map(level => {
        const items = graded.filter(a => a.cefr_level === level);
        const right = items.filter(a => a.is_correct);
        return {
            level,
            questions: items.length,
            correct: right.length,
            points: right.reduce((s, a) => s + Number(a.points || 0), 0),
            max_points: items.reduce((s, a) => s + Number(a.points || 0), 0),
        };
    }).filter(l => l.questions > 0);
}

function eeTaskView(t) {
    let documents = [t.argument_text_1, t.argument_text_2].filter(s => s && String(s).trim());
    let consigne = String(t.prompt_text || '').trim();
    let lead = null;
    if (t.task_number === 3 || t.task_type === 'argumentation') {
        if (!documents.length) {
            const paragraphs = consigne.split(/\n\s*\n|\n/).map(s => s.trim()).filter(Boolean);
            if (paragraphs.length >= 3 && paragraphs[0].length < 140) {
                lead = paragraphs.shift().replace(/^[«"\s]+|[»"\s]+$/g, '');
            }
            documents = paragraphs.length >= 2 ? [paragraphs[0], paragraphs.slice(1).join('\n')] : paragraphs;
        }
        consigne = EE_T3_CONSIGNE;
    }
    return {
        id: t.id,
        task_number: t.task_number,
        task_type: t.task_type,
        task_type_label: EE_TYPE_LABEL[t.task_type] || 'Tâche',
        title: t.task_number === 3 ? (String(t.question_text || '').trim().replace(/\.$/, '') || lead || null) : null,
        consigne,
        documents,
        prompt_text: t.prompt_text,
        question_text: t.question_text,
        argument_text_1: documents[0] || null,
        argument_text_2: documents[1] || null,
        min_words: t.min_words,
        max_words: t.max_words,
        duration_minutes: t.duration_minutes,
    };
}

function cleanSujet(text) {
    return String(text || '')
        .replace(/\((?:[^()]*?)(ton dernier sujet|probablement|chatgpt|voici le sujet)[^()]*\)?/gi, '')
        .replace(/\s+/g, ' ')
        .trim();
}

async function getCeAttemptCorrection(db, studentId, attemptId) {
    if (!(await hasTable(db, 'tcf_ce_quiz_attempts'))) return null;
    const attempt = await db.get(
        `SELECT a.*, s.name AS series_name
           FROM tcf_ce_quiz_attempts a
           JOIN tcf_ce_series s ON s.id = a.series_id
          WHERE a.id = $1 AND a.student_id = $2 AND a.completed_at IS NOT NULL`,
        [attemptId, studentId]
    );
    if (!attempt) return null;

    const withText = (await hasColumn(db, 'tcf_ce_questions', 'passage_text'))
        && (await hasColumn(db, 'tcf_ce_questions', 'explanation'));
    const rows = await db.all(
        `SELECT id, question_order, question_text, option_a, option_b, option_c, option_d,
                correct_answer, cefr_level, points, image_url
                ${withText ? ', passage_text, explanation' : ''}
           FROM tcf_ce_questions WHERE series_id = $1 ORDER BY question_order ASC`,
        [attempt.series_id]
    );
    const questions = rows.map(ceLearnerQuestion);
    const answers = parseJson(attempt.answers) || [];
    const earned = Number(attempt.earned_points) || 0;
    return {
        ...attempt,
        cefr_level: examScale.cefrForPoints(earned),
        nclc: examScale.nclcForPoints('ce', earned),
        next: examScale.nextPointSteps('ce', earned),
        levels: ceLevels(answers),
        questions,
        answers,
    };
}

async function getCoAttemptCorrection(db, studentId, attemptId) {
    const attempt = await db.get(
        `SELECT a.*, s.name AS series_name, s.cefr_thresholds
           FROM tcf_co_quiz_attempts a
           JOIN tcf_co_series s ON s.id = a.series_id
          WHERE a.id = $1 AND a.student_id = $2 AND a.completed_at IS NOT NULL`,
        [attemptId, studentId]
    );
    if (!attempt) return null;

    const questions = await db.all(
        `SELECT id, question_order, question_text, option_a, option_b, option_c, option_d,
                correct_answer, cefr_level, points,
                CASE WHEN audio_kdrive_file_id IS NOT NULL THEN true ELSE false END AS has_audio,
                CASE WHEN image_kdrive_file_id IS NOT NULL THEN true ELSE false END AS has_image
           FROM tcf_co_questions WHERE series_id = $1 ORDER BY question_order ASC`,
        [attempt.series_id]
    );
    const answers = parseJson(attempt.answers) || [];
    const earned = Number(attempt.earned_points) || 0;
    return {
        ...attempt,
        cefr_level: examScale.cefrForPoints(earned),
        nclc: examScale.nclcForPoints('co', earned),
        next: examScale.nextPointSteps('co', earned),
        questions,
        answers,
    };
}

async function getEeSimulationResult(db, studentId, simId) {
    const sim = await db.get(
        `SELECT s.*, c.name AS combinaison_name, m.month_name, y.year
           FROM tcf_ee_simulations s
           JOIN tcf_ee_combinaisons c ON s.combinaison_id = c.id
           JOIN tcf_ee_months m ON c.month_id = m.id
           JOIN tcf_ee_years y ON m.year_id = y.id
          WHERE s.id = $1 AND s.student_id = $2 AND s.status = 'completed'`,
        [simId, studentId]
    );
    if (!sim) return null;

    const taches = await db.all(
        `SELECT id, task_number, task_type, prompt_text, question_text, argument_text_1, argument_text_2,
                min_words, max_words, duration_minutes, correction_text
           FROM tcf_ee_taches WHERE combinaison_id = $1 ORDER BY task_number ASC`,
        [sim.combinaison_id]
    );

    return {
        id: sim.id,
        status: sim.status,
        combinaison: {
            id: sim.combinaison_id,
            name: sim.combinaison_name,
            month_name: sim.month_name,
            year: sim.year,
        },
        started_at: sim.started_at,
        submitted_at: sim.submitted_at,
        time_used_seconds: sim.time_used_seconds,
        average_score: parseFloat(sim.average_score) || 0,
        overall_level: sim.overall_level || 'A1',
        report: parseJson(sim.evaluation),
        tasks: [1, 2, 3].map(n => {
            const raw = taches.find(t => t.task_number === n);
            const view = raw ? eeTaskView(raw) : { task_number: n, documents: [] };
            const fb = parseJson(sim[`task${n}_feedback`]) || {};
            return {
                ...view,
                student_answer: sim[`task${n}_answer`] || '',
                score: parseFloat(sim[`task${n}_score`]) || 0,
                level: sim[`task${n}_level`] || 'A1',
                positives: fb.positives || [],
                improvements: fb.improvements || [],
                correction_text: raw?.correction_text || null,
            };
        }),
    };
}

async function getEoSimulationResult(db, studentId, simId) {
    const sim = await db.get(
        `SELECT s.*, s2.prompt_text AS tache2_prompt, s3.prompt_text AS tache3_prompt,
                p.name AS partie_name, m.month_name, y.year, t1.prompt_text AS tache1_prompt
           FROM eo_simulations s
           LEFT JOIN tcf_eo_sujets s2 ON s.tache2_sujet_id = s2.id
           LEFT JOIN tcf_eo_sujets s3 ON s.tache3_sujet_id = s3.id
           LEFT JOIN tcf_eo_parties p ON s.partie_id = p.id
           LEFT JOIN tcf_eo_months m ON p.month_id = m.id
           LEFT JOIN tcf_eo_years y ON m.year_id = y.id
           LEFT JOIN tcf_eo_taches t1 ON s.tache1_tache_id = t1.id
          WHERE s.id = $1 AND s.user_id = $2 AND s.status = 'completed'`,
        [simId, studentId]
    );
    if (!sim) return null;

    let tache1Points = DEFAULT_T1_POINTS;
    if (sim.tache1_tache_id) {
        const rows = await db.all(
            'SELECT point_number, title, subtitle FROM tcf_eo_points_aborder WHERE tache_id = $1 ORDER BY point_number',
            [sim.tache1_tache_id]
        );
        if (rows.length) {
            tache1Points = rows.map(p => ({ number: p.point_number, title: p.title, subtitle: p.subtitle }));
        }
    }
    sim.tache1_points = tache1Points;
    sim.tache2_prompt = cleanSujet(sim.tache2_prompt);
    sim.tache3_prompt = cleanSujet(sim.tache3_prompt);
    if (typeof sim.evaluation === 'string') sim.evaluation = parseJson(sim.evaluation);
    if (typeof sim.transcript === 'string') sim.transcript = parseJson(sim.transcript);
    return sim;
}

async function getAttemptDetail(db, studentId, skill, attemptId) {
    switch (skill) {
        case 'ce': return getCeAttemptCorrection(db, studentId, attemptId);
        case 'co': return getCoAttemptCorrection(db, studentId, attemptId);
        case 'ee': return getEeSimulationResult(db, studentId, attemptId);
        case 'eo': return getEoSimulationResult(db, studentId, attemptId);
        default: return null;
    }
}

async function getCeQuestionImageForLearner(db, studentId, questionId) {
    if (!(await hasTable(db, 'tcf_ce_quiz_attempts'))) return null;
    const question = await db.get('SELECT series_id, image_url FROM tcf_ce_questions WHERE id = $1', [questionId]);
    const ref = question && ceImageRef(question.image_url);
    if (!ref) return null;
    const completed = await db.get(
        `SELECT 1 AS ok FROM tcf_ce_quiz_attempts
          WHERE student_id = $1 AND series_id = $2 AND completed_at IS NOT NULL LIMIT 1`,
        [studentId, question.series_id]
    );
    if (!completed) return null;
    const buf = await getKDriveService().downloadFileAsBuffer(ref.fileId);
    return { buf, contentType: IMAGE_MIME[ref.ext] || 'image/png' };
}

async function getCoQuestionMediaForLearner(db, studentId, questionId, kind) {
    const question = await db.get(
        'SELECT series_id, audio_kdrive_file_id, image_kdrive_file_id, image_file_name FROM tcf_co_questions WHERE id = $1',
        [questionId]
    );
    if (!question) return null;
    const fileId = kind === 'audio' ? question.audio_kdrive_file_id : question.image_kdrive_file_id;
    if (!fileId) return null;
    const completed = await db.get(
        `SELECT 1 AS ok FROM tcf_co_quiz_attempts
          WHERE student_id = $1 AND series_id = $2 AND completed_at IS NOT NULL LIMIT 1`,
        [studentId, question.series_id]
    );
    if (!completed) return null;
    const buf = await getKDriveService().downloadFileAsBuffer(fileId);
    if (kind === 'audio') {
        return { buf, contentType: 'audio/mpeg' };
    }
    const ext = path.extname(question.image_file_name || '').toLowerCase();
    return { buf, contentType: IMAGE_MIME[ext] || 'image/png' };
}

module.exports = {
    getAttemptDetail,
    getCeAttemptCorrection,
    getCoAttemptCorrection,
    getEeSimulationResult,
    getEoSimulationResult,
    getCeQuestionImageForLearner,
    getCoQuestionMediaForLearner,
};
