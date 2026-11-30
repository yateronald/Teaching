const express = require('express');
const rateLimit = require('express-rate-limit');
const site = require('../services/siteSession');
const { contentLevel } = require('../services/learnMode');
const certificates = require('../services/learnPathCertificates');
const storage = require('../services/certificateStorage');

const router = express.Router();
router.use(site.siteWriteGuard, (req, res, next) => {
    res.setHeader('Cache-Control', 'private, no-store');
    next();
});

const verifyLimit = rateLimit({
    windowMs: 60000,
    limit: 30,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Please wait before verifying more certificates.', code: 'TOO_MANY' },
});
const requireAccount = site.siteAuth({ required: true });
const writeLimit = rateLimit({
    windowMs: 60000,
    limit: 80,
    keyGenerator: req => String(req.siteUser.id),
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Please wait a moment and try again.', code: 'TOO_MANY' },
});

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

router.get('/status', async (req, res) => {
    try {
        const s = await certificates.getSettings(req.db);
        res.json({
            certificatesEnabled: s.certificatesEnabled,
            modulePassPercent: s.modulePassPercent,
            passPercent: s.passPercent,
            moduleQuestionCount: certificates.MODULE_QUESTION_COUNT,
            finalQuestionCount: certificates.FINAL_QUESTION_COUNT,
            moduleTimeMinutes: certificates.MODULE_TIME_MINUTES,
            finalTimeMinutes: certificates.FINAL_TIME_MINUTES,
        });
    } catch {
        res.json({
            certificatesEnabled: true,
            modulePassPercent: 80,
            passPercent: 80,
            moduleQuestionCount: certificates.MODULE_QUESTION_COUNT,
            finalQuestionCount: certificates.FINAL_QUESTION_COUNT,
            moduleTimeMinutes: certificates.MODULE_TIME_MINUTES,
            finalTimeMinutes: certificates.FINAL_TIME_MINUTES,
        });
    }
});

router.get('/verify/:id', verifyLimit, async (req, res) => {
    const id = req.params.id.toUpperCase();
    if (!certificates.certificateIdPattern.test(id)) return res.status(404).json({ code: 'NOT_FOUND' });
    const row = await req.db.get('SELECT * FROM learn_path_certificates WHERE id = $1 AND stored_at IS NOT NULL', [id]);
    if (!row) return res.status(404).json({ code: 'NOT_FOUND' });
    res.json({ certificate: certificates.publicRecord(row) });
});

router.use(requireAccount);

router.get('/', async (req, res) => {
    const [rows, settings] = await Promise.all([
        req.db.all('SELECT * FROM learn_path_certificates WHERE user_id = $1 ORDER BY issued_at DESC', [req.siteUser.id]),
        certificates.getSettings(req.db),
    ]);
    res.json({
        certificates: rows.map(certificates.privateRecord),
        certificatesEnabled: settings.certificatesEnabled,
        modulePassPercent: settings.modulePassPercent,
        passPercent: settings.passPercent,
    });
});

// ── Path Module Mastery & Sequential Assessments ──

router.get('/path/:goal/:level/modules', async (req, res) => {
    const { goal, level } = req.params;
    if (!certificates.validPath(goal, level)) return res.status(404).json({ code: 'UNKNOWN_PATH' });
    const [status, effective, cert] = await Promise.all([
        certificates.getPathModulesStatus(req.db, req.siteUser.id, goal, level),
        contentLevel(req.db, req.siteAccess),
        certificates.currentCertificate(req.db, req.siteUser.id, goal, level),
    ]);
    res.json({
        ...status,
        effectiveLevel: effective,
        certificate: cert ? certificates.privateRecord(cert) : null,
    });
});

router.get('/module/:goal/:level/:moduleId', async (req, res) => {
    const { goal, level, moduleId } = req.params;
    if (!certificates.validPath(goal, level)) return res.status(404).json({ code: 'UNKNOWN_PATH' });
    const effective = await contentLevel(req.db, req.siteAccess);
    const status = await certificates.getModuleAssessmentStatus(req.db, req.siteUser.id, goal, level, moduleId, effective);
    if (!status) return res.status(404).json({ code: 'UNKNOWN_MODULE' });
    res.json(status);
});

router.post('/module/:goal/:level/:moduleId/start', writeLimit, async (req, res) => {
    const { goal, level, moduleId } = req.params;
    if (!certificates.validPath(goal, level)) return res.status(404).json({ code: 'UNKNOWN_PATH' });
    const spec = certificates.getModuleSpec(goal, level, moduleId);
    if (!spec) return res.status(404).json({ code: 'UNKNOWN_MODULE' });

    if (spec.index > 1) {
        const effective = await contentLevel(req.db, req.siteAccess, { fresh: true });
        if (effective !== 'premium') {
            return res.status(403).json({ code: 'PREMIUM_REQUIRED', error: 'Premium access is required for modules after Module 1.' });
        }
    }

    const started = await certificates.startModuleAttempt(req.db, req.siteUser.id, goal, level, moduleId);
    if (started.missingModule) return res.status(404).json({ code: 'UNKNOWN_MODULE' });
    if (started.locked) {
        return res.status(403).json({
            code: 'MODULE_LOCKED',
            error: `Pass Module ${started.requiredModule?.index || spec.index - 1} (${started.modulePassPercent}%) to unlock this module assessment.`,
            requiredModule: started.requiredModule,
            modulePassPercent: started.modulePassPercent,
        });
    }
    if (started.limited) return res.status(429).json({ code: 'ATTEMPT_LIMIT', error: 'You can start up to six attempts per module each hour.' });
    if (started.retry) return res.status(409).json({ code: 'TRY_AGAIN', error: 'Please try again.' });
    res.json(started);
});

router.post('/module-assessment/:id/submit', writeLimit, async (req, res) => {
    const id = req.params.id;
    if (!UUID_RE.test(id)) return res.status(404).json({ code: 'NOT_FOUND' });

    const attempt = await req.db.get('SELECT goal, level, module_index FROM learn_module_assessment_attempts WHERE id = $1 AND user_id = $2', [id, req.siteUser.id]);
    if (!attempt) return res.status(404).json({ code: 'NOT_FOUND' });
    if (attempt.module_index > 1) {
        const effective = await contentLevel(req.db, req.siteAccess, { fresh: true });
        if (effective !== 'premium') {
            return res.status(403).json({ code: 'PREMIUM_REQUIRED', error: 'Premium access is required to submit this module assessment.' });
        }
    }

    const result = await certificates.finishModuleAttempt(req.db, req.siteUser, id, req.body?.answers);
    if (result.missing) return res.status(404).json({ code: 'NOT_FOUND' });
    if (result.expired) return res.status(409).json({ code: 'ATTEMPT_EXPIRED', error: 'This attempt has expired. Start a new assessment.' });
    if (result.invalid) return res.status(400).json({ code: 'INVALID_ANSWERS', error: 'Choose one answer for every question.' });
    res.json(result);
});

// ── Final Path Examination & Certificate Issuance ──

router.get('/assessment/:goal/:level', async (req, res) => {
    const { goal, level } = req.params;
    if (!certificates.validPath(goal, level)) return res.status(404).json({ code: 'UNKNOWN_PATH' });
    const effective = await contentLevel(req.db, req.siteAccess);
    res.json(await certificates.getFinalAssessmentStatus(req.db, req.siteUser.id, goal, level, effective));
});

async function requireAssessmentAccess(req, res, next) {
    if (await contentLevel(req.db, req.siteAccess, { fresh: true }) === 'premium') return next();
    res.status(403).json({ code: 'PREMIUM_REQUIRED', error: 'Premium access is required to take a path final exam.' });
}

router.post('/assessment/:goal/:level/start', writeLimit, requireAssessmentAccess, async (req, res) => {
    const { goal, level } = req.params;
    if (!certificates.validPath(goal, level)) return res.status(404).json({ code: 'UNKNOWN_PATH' });
    const started = await certificates.startAttempt(req.db, req.siteUser.id, goal, level);
    if (started.disabled) {
        return res.status(403).json({
            code: 'CERTIFICATES_DISABLED',
            error: 'Certificates and final path examinations are currently paused by the administrator.',
        });
    }
    if (started.modulesIncomplete) {
        return res.status(403).json({
            code: 'MODULES_INCOMPLETE',
            error: 'Pass every module assessment in this study path before starting the final exam.',
            passedCount: started.passedCount,
            totalModules: started.totalModules,
            nextModule: started.nextModule,
        });
    }
    if (started.limited) return res.status(429).json({ code: 'ATTEMPT_LIMIT', error: 'You can start up to four final exam attempts per path each hour.' });
    if (started.retry) return res.status(409).json({ code: 'TRY_AGAIN', error: 'Please try again.' });
    res.json(started);
});

router.post('/assessment/:id/submit', writeLimit, requireAssessmentAccess, async (req, res) => {
    const id = req.params.id;
    if (!UUID_RE.test(id)) return res.status(404).json({ code: 'NOT_FOUND' });
    const result = await certificates.finishAttempt(req.db, req.siteUser, id, req.body?.answers);
    if (result.missing) return res.status(404).json({ code: 'NOT_FOUND' });
    if (result.disabled) {
        return res.status(403).json({
            code: 'CERTIFICATES_DISABLED',
            error: 'Certificates and final path examinations are currently paused by the administrator.',
        });
    }
    if (result.modulesIncomplete) {
        return res.status(403).json({
            code: 'MODULES_INCOMPLETE',
            error: 'Pass every module assessment in this path before submitting the final exam.',
            passedCount: result.passedCount,
            totalModules: result.totalModules,
        });
    }
    if (result.expired) return res.status(409).json({ code: 'ATTEMPT_EXPIRED', error: 'This attempt has expired. Start a new assessment.' });
    if (result.invalid) return res.status(400).json({ code: 'INVALID_ANSWERS', error: 'Choose one answer for every question.' });
    if (result.nameRequired) return res.status(400).json({ code: 'NAME_REQUIRED', error: 'Add your first and last name to your account before requesting a certificate.' });
    res.json(result);
});

async function owned(req) {
    if (!certificates.certificateIdPattern.test(req.params.id)) return null;
    return req.db.get('SELECT * FROM learn_path_certificates WHERE id = $1 AND user_id = $2', [req.params.id, req.siteUser.id]);
}

router.post('/:id/archive', writeLimit, async (req, res) => {
    const row = await owned(req);
    if (!row) return res.status(404).json({ code: 'NOT_FOUND' });
    res.json({ certificate: certificates.privateRecord(await certificates.ensureStored(req.db, row)) });
});

router.get('/:id/pdf', async (req, res) => {
    const row = await owned(req);
    if (!row) return res.status(404).json({ code: 'NOT_FOUND' });
    if (!row.stored_at) return res.status(409).json({ code: 'ARCHIVE_PENDING', error: 'The PDF is still being prepared.' });
    try {
        const pdf = await storage.get(row.object_key);
        res.setHeader('Content-Disposition', `attachment; filename="${row.id}.pdf"`);
        res.setHeader('Content-Type', 'application/pdf');
        res.send(pdf);
    } catch (error) {
        console.error('[learning certificates] download unavailable:', error.message);
        res.status(503).json({ code: 'UNAVAILABLE', error: 'Please try downloading again in a moment.' });
    }
});

module.exports = router;
