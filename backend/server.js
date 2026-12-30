const express = require('express');
const cors = require('cors');
const path = require('path');
const http = require('http');
const { Server } = require('socket.io');
require('dotenv').config();

// Force the Node runtime to UTC so any date math that touches the host clock
// zone (logging, server-local computations, third-party libraries) is
// timezone-neutral. The DB column is `timestamptz` and PG NOW() returns UTC,
// so we normalize the entire JS process to UTC for consistency.
process.env.TZ = 'UTC';

// Database initialization - PostgreSQL only
const PostgreSQLDatabase = require('./database/init-postgres');
const database = new PostgreSQLDatabase();
console.log('📊 Using PostgreSQL database');

const QuizReminderScheduler = require('./services/quizReminderScheduler');
const reminderService = require('./services/reminderService');
const authRoutes = require('./routes/auth');
const profilePhotoRoutes = require('./routes/profilePhoto');
const userRoutes = require('./routes/users');
const batchRoutes = require('./routes/batches');
const quizRoutes = require('./routes/quizzes');
const resourceRoutes = require('./routes/resources');
const scheduleRoutes = require('./routes/schedules');
const attendanceRoutes = require('./routes/attendance');
const adminSettingsRoutes = require('./routes/adminSettings');
const demoRequestRoutes = require('./routes/demoRequests');
const AttendanceService = require('./services/attendanceService');

const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// Every login token is signed with JWT_SECRET. A missing, public or placeholder secret
// (the code's development fallback, the deploy template's CHANGE_ME value) would let anyone
// forge an admin session: refuse to run in production.
const jwtSecret = process.env.JWT_SECRET || '';
if (!jwtSecret || jwtSecret === 'dev_secret_key' || /^change[_-]?me/i.test(jwtSecret) || jwtSecret.length < 16) {
    if (IS_PRODUCTION) {
        console.error('❌ JWT_SECRET is missing, too short or a placeholder. Set a long random secret (e.g. `openssl rand -hex 48`) in .env and restart.');
        process.exit(1);
    }
    console.warn('⚠️  JWT_SECRET is missing, too short or a placeholder. Never deploy like this.');
}

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 5000;

// Do not advertise the framework; basic protective headers on every API response.
app.disable('x-powered-by');
app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'no-referrer');
    next();
});

// Behind nginx in production: trust the X-Forwarded-* headers so
// req.protocol returns 'https' (not 'http') and req.get('host') gets
// the public hostname. This is critical for building absolute URLs
// like the recording download URL — without it, signed download
// links resolve against http://localhost:5000 instead of
// https://api.learnfrenchwithnatives.com.
app.set('trust proxy', 1);

// ─────────────────────────────────────────────────────────────────────────
// CORS: allow the production domains (apex + www + any subdomain), plus
// localhost on any port for dev. Extra origins can be added via the
// ALLOWED_ORIGINS env var (comma-separated full origins).
// ─────────────────────────────────────────────────────────────────────────
const DEFAULT_ALLOWED_ORIGINS = [
    'https://learnfrenchwithnatives.com',
    'https://www.learnfrenchwithnatives.com',
];
const EXTRA_ORIGINS = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);
const ALLOWED_ORIGINS = [...new Set([...DEFAULT_ALLOWED_ORIGINS, ...EXTRA_ORIGINS])];

// Origin check that:
//   - allows requests with no Origin header (curl, server-to-server, mobile webview)
//   - matches the explicit allowlist
//   - matches the site (with or without www) and the API's own address — not every
//     sub-domain: a page on any of them (n8n, livekit, media…) would otherwise be able
//     to call the API with the visitor's session. Others go in ALLOWED_ORIGINS.
//   - matches localhost / 127.0.0.1 on any port for local dev (Vite, etc.) — never in production
const PROD_HOST_REGEX = /^https:\/\/(www\.|api\.)?learnfrenchwithnatives\.com$/i;
const LOCAL_HOST_REGEX = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i;
function isOriginAllowed(origin) {
    if (!origin) return true;
    if (ALLOWED_ORIGINS.includes(origin)) return true;
    if (PROD_HOST_REGEX.test(origin)) return true;
    if (!IS_PRODUCTION && LOCAL_HOST_REGEX.test(origin)) return true;
    return false;
}

const corsOriginFn = (origin, callback) => {
    if (isOriginAllowed(origin)) return callback(null, true);
    console.warn(`[CORS] blocked origin: ${origin}`);
    return callback(new Error(`CORS blocked: ${origin}`));
};

// Setup Socket.IO with CORS
const io = new Server(server, {
    cors: {
        origin: corsOriginFn,
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
    },
});

// Middleware
const corsOptions = {
    origin: corsOriginFn,
    credentials: true,
    methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'Origin', 'Range'],
    exposedHeaders: ['Content-Range', 'Accept-Ranges', 'Content-Length'],
    optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));
// Explicitly handle OPTIONS preflight for every route — some hosts/proxies
// drop the response unless the app answers it directly. Express 5 requires
// a named splat pattern instead of the bare '*' used by Express 4.
app.options(/.*/, cors(corsOptions));
// The public website beacon gets its own tiny parser, registered first so the
// generous app-wide limit can never apply to an unauthenticated endpoint. It
// accepts text/plain because that is what navigator.sendBeacon sends.
app.use('/api/site', express.json({ limit: '4kb', type: ['application/json', 'text/plain'] }));
app.use('/api/site', (err, _req, res, next) => {
    // A malformed or oversized beacon is simply ignored — never an error page.
    if (err) return res.status(204).end();
    return next();
});

// Same for the public marketing endpoints: small bodies only, and a beacon may say text/plain.
app.use('/api/public/promotions', express.json({ limit: '8kb', type: ['application/json', 'text/plain'] }));
app.use('/api/public/promotions', (err, _req, res, next) => {
    if (err) return res.status(400).json({ error: 'Invalid request' });
    return next();
});

// Public meetings & single-use demo availability links: strictly small JSON payloads.
app.use('/api/public/meetings', express.json({ limit: '16kb' }));
app.use('/api/public/demo-availability', express.json({ limit: '16kb' }));

// Paystack's payment notifications are signed over their exact bytes: that one
// route keeps the raw body (read before the JSON parser below).
app.use('/api/learn/billing/webhook', express.raw({ type: '*/*', limit: '256kb' }));
app.use('/api/learn/certificates', express.json({ limit: '16kb' }));
app.use('/api/learn/progress', express.json({ limit: '1mb' }));
// Learning emails, invitations, AI partner: small JSON only (the one-click unsubscribe is a tiny form).
app.use('/api/learn/habits', express.json({ limit: '32kb' }));
app.use('/api/learn/habits', express.urlencoded({ extended: false, limit: '2kb' }));
app.use('/api/admin/learn-insights', express.json({ limit: '8kb' }));
// Points program: tiny learner requests; the administrator's rules fit in 32 kB.
app.use('/api/learn/points', express.json({ limit: '4kb' }));
// Exam section of the learner's space: the answers of one test at most.
app.use('/api/learn/exam', express.json({ limit: '64kb' }));
// Exam series of Practice: the answers of one paper, or the text of a dictation.
app.use('/api/learn/series', express.json({ limit: '16kb' }));
app.use('/api/admin/learn-points', express.json({ limit: '32kb' }));
// Support and feedback: a subject, a message, a comment. Plain text of a few thousand characters at most.
app.use('/api/learn/support', express.json({ limit: '24kb' }));
app.use('/api/learn/feedback', express.json({ limit: '16kb' }));
// Meeting requests of the learner's space: a subject, a time, a short message.
app.use('/api/learn/meetings', express.json({ limit: '8kb' }));
// The interactive books: the answers and the texts the learner leaves in one of them.
app.use('/api/learn/books', express.json({ limit: '700kb' }));
app.use('/api/admin/learn-support', express.json({ limit: '24kb' }));
app.use('/api/admin/learn-feedback', express.json({ limit: '16kb' }));
// Short-lived file links: a list of file addresses, nothing more.
app.use('/api/file-links', express.json({ limit: '64kb' }));
// Payments and special offers: a plan and a code; an administrator's voucher with its list of people.
app.use('/api/learn/billing', express.json({ limit: '8kb' }));
app.use('/api/admin/offers', express.json({ limit: '64kb' }));
// Sign-in, sign-up and password routes, open to anyone: small bodies only.
app.use('/api/site-auth', express.json({ limit: '16kb' }));
app.use('/api/password-reset', express.json({ limit: '4kb' }));
app.use('/api/email-change', express.json({ limit: '4kb' }));
app.use('/api/auth/login', express.json({ limit: '8kb' }));
app.use('/api/auth/identify', express.json({ limit: '4kb' }));

// The large limit below is for the portal's own tools (imports, long documents). A body
// over 1 MB is only read for a request carrying a valid portal token: anyone else
// could otherwise make the server hold hundreds of megabytes before any sign-in check.
// (File uploads are multipart and go through their own limits.)
const BIG_BODY_BYTES = 1024 * 1024;
app.use((req, res, next) => {
    if (req._body) return next(); // already read by one of the parsers above
    const type = String(req.headers['content-type'] || '');
    if (!/json|urlencoded/i.test(type)) return next();
    // No body at all (a GET sent with a JSON type, as some calls do): nothing to read.
    const chunked = req.headers['transfer-encoding'] !== undefined;
    if (!chunked && req.headers['content-length'] === undefined) return next();
    const length = Number(req.headers['content-length']);
    if (!chunked && Number.isFinite(length) && length <= BIG_BODY_BYTES) return next();
    const token = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
    try {
        const claims = token ? require('jsonwebtoken').verify(token, process.env.JWT_SECRET || 'dev_secret_key') : null;
        if (claims && claims.id && claims.aud === undefined) return next();
    } catch { /* not a portal token */ }
    return res.status(413).json({ error: 'Request too large' });
});
app.use(express.json({ limit: '200mb' }));
app.use(express.urlencoded({ extended: true, limit: '200mb' }));

// Static files for uploaded resources
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Make database and Socket.IO instance available to routes
app.use((req, res, next) => {
    req.db = database;
    // Expose io so REST endpoints can emit real-time events (e.g., after uploads)
    req.io = io;
    next();
});

// Brute-force and spam protection on the public, unauthenticated endpoints (per IP).
// Login only counts failed attempts, so a whole class signing in from one network is fine.
const rateLimit = require('express-rate-limit');
const limiter = (windowMinutes, limit, message, extra = {}) => rateLimit({
    windowMs: windowMinutes * 60 * 1000,
    limit,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: message },
    ...extra,
});
app.use('/api/auth/login', limiter(15, 30, 'Too many failed sign-in attempts. Please wait 15 minutes and try again.', { skipSuccessfulRequests: true }));
// Email-first sign-in: generous for a person (a few emails), tight for anyone
// trying a list of addresses, and per email so one address cannot be probed
// from many networks either.
app.use('/api/auth/identify', limiter(15, 60, 'Too many attempts. Please wait a few minutes and try again.'));
app.use('/api/auth/identify', limiter(15, 20, 'Too many attempts. Please wait a few minutes and try again.', {
    keyGenerator: (req) => `identify:${String(req.body?.email || '').trim().toLowerCase().slice(0, 254)}`,
}));
app.use('/api/password-reset/request', limiter(15, 8, 'Too many reset requests. Please wait 15 minutes and try again.'));
app.use('/api/password-reset', limiter(15, 40, 'Too many attempts. Please wait 15 minutes and try again.'));
// Changing an account's email sends a code: a person needs a few tries, not hundreds.
app.use('/api/email-change', limiter(15, 20, 'Too many attempts. Please wait 15 minutes and try again.'));
app.post('/api/demo-requests', limiter(60, 10, 'Too many requests. Please try again later.'));
// Marketing campaigns: registrations are rare and typed by hand; views and clicks are beacons.
// Case-insensitive, trailing slash allowed: the route itself answers /REGISTER and /register/ too.
app.post(/^\/api\/public\/promotions\/[^/]+\/register\/?$/i, limiter(60, 12, 'Too many registrations from this connection. Please try again later.'));
app.use('/api/public/language', limiter(5, 120, 'Too many requests'));
app.use('/api/public/promotions/track', limiter(5, 300, 'Too many requests', { handler: (_req, res) => res.status(204).end() }));
// The website beacon: generous enough for a real visitor reading several
// pages, and silent when exceeded so a flood learns nothing from the answer.
const quietBeaconLimit = (_req, res) => res.status(204).end();
app.use('/api/site', limiter(5, 300, 'Too many requests', {
    handler: quietBeaconLimit,
    skip: req => req.body?.kind === 'presence',
}));
app.use('/api/site', limiter(1, require('./services/analyticsService').MAX_PRESENCE_HITS_PER_MINUTE, 'Too many requests', {
    handler: quietBeaconLimit,
    skip: req => req.body?.kind !== 'presence',
}));
// Email campaigns: opens and clicks come from people (and their mail programs' proxies);
// unsubscribing and the Brevo events are rare.
app.use('/api/public/email/u', limiter(15, 60, 'Too many requests. Please try again later.'));
app.post(/^\/api\/public\/email\/form\/[^/]+$/, limiter(15, 20, 'Too many answers from this connection. Please try again later.'));
app.use('/api/public/email/brevo', limiter(1, 600, 'Too many requests'));
app.use('/api/public/email', limiter(5, 600, 'Too many requests'));
// Website accounts (the courses): sign-ups and codes are rare and typed by hand;
// sign-in only counts failures, like the portal's.
// 30 an hour per connection: a class signing up together from one school network still fits.
app.post('/api/site-auth/signup', limiter(15, 10, 'Too many sign-up attempts from this connection. Please wait a few minutes and try again.'));
app.post('/api/site-auth/signup', limiter(60, 25, 'Too many sign-ups from this connection. Please try again later.'));
app.use('/api/site-auth/signup/verify', limiter(15, 30, 'Too many attempts. Please wait a few minutes and try again.'));
app.use('/api/site-auth/signup/confirm', limiter(15, 30, 'Too many attempts. Please wait a few minutes and try again.'));
app.use('/api/site-auth/signup/resend', limiter(60, 15, 'Too many codes requested. Please try again later.'));
app.use('/api/site-auth/login', limiter(15, 30, 'Too many failed sign-in attempts. Please wait 15 minutes and try again.', { skipSuccessfulRequests: true }));
app.use('/api/site-auth/password', limiter(15, 20, 'Too many attempts. Please wait 15 minutes and try again.'));
app.use('/api/site-auth/google', limiter(15, 60, 'Too many attempts. Please wait a few minutes and try again.'));
app.get('/api/site-auth/events', limiter(5, 120, 'Too many live stream connections. Please wait a moment.'));
app.use('/api/site-auth', limiter(5, 300, 'Too many requests. Please wait a moment.', { skip: (req) => req.path === '/events' }));
// Payments: a person starts few checkouts; Paystack's notifications are never throttled hard.
app.post('/api/learn/billing/checkout', limiter(60, 20, 'Too many payment attempts. Please try again later.'));
// Voucher codes: a person types a few; anyone trying many codes is stopped early (per address here, per account in the route).
app.post('/api/learn/billing/voucher', limiter(15, 20, 'Too many codes tried. Please wait 15 minutes and try again.'));
app.use('/api/learn/billing/callback', limiter(15, 60, 'Too many requests. Please wait a moment.'));
// Invoices and receipts: each download builds a PDF (and may ask Polar for the tax of an older payment).
app.use('/api/learn/billing/payments', limiter(15, 40, 'Too many downloads. Please wait a few minutes and try again.'));
app.use('/api/learn/billing/webhook', limiter(5, 1000, 'Too many requests'));

// Every API request is timed for the monitoring space (route pattern only —
// no user, no address, no body).
app.use(require('./middleware/apiMetrics').track);

// Routes
app.use('/api/site', require('./routes/siteCollect'));
app.use('/api/monitoring', require('./routes/monitoring'));
app.use('/api/auth', authRoutes);
// Profile photo upload/stream/delete — mounted under /api/auth so URLs are /api/auth/profile-photo
app.use('/api/auth', profilePhotoRoutes);
// Short-lived links for files opened by address (pictures, audio, video, downloads).
app.use('/api/file-links', require('./routes/fileLinks'));
app.use('/api/users', userRoutes);
app.use('/api/email-change', require('./routes/emailChange'));
app.use('/api/password-reset', require('./routes/passwordReset'));
app.use('/api/batches', batchRoutes);
app.use('/api/quizzes', quizRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/schedules', scheduleRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/admin/settings', adminSettingsRoutes);
// Which AI engine the platform uses: Gemini Developer API or Google Cloud Vertex AI
app.use('/api/admin/ai-engine', require('./routes/aiEngine'));
app.use('/api/demo-requests', demoRequestRoutes);

app.use('/api/notifications', require('./routes/notifications'));

const aiCreditsRoutes = require('./routes/aiCredits');
app.use('/api/ai-credits', aiCreditsRoutes);

const tcfExamPrepRoutes = require('./routes/tcfExamPrep');
app.use('/api/tcf', tcfExamPrepRoutes);

const tcfResultsRoutes = require('./routes/tcfResults');
app.use('/api/tcf-results', tcfResultsRoutes);

// The learner's own exam dashboard and results (exam candidates and students)
app.use('/api/exam-space', require('./routes/examSpace'));

const meetingRoutes = require('./routes/meetings');
app.use('/api/meetings', meetingRoutes);
app.use('/api/public/meetings', require('./routes/publicMeetings'));
app.use('/api/public/demo-availability', require('./routes/demoAvailabilityPublic'));

// LiveKit webhooks (PUBLIC — verified by LiveKit signature, NOT JWT-authed).
// req.db and req.io are already attached by the global middleware above.
const livekitWebhookRoutes = require('./routes/livekitWebhook');
app.use('/api/webhooks', livekitWebhookRoutes);

const eoSimulationRoutes = require('./routes/eoSimulation');
app.use('/api/eo-simulation', eoSimulationRoutes);

// Companies: the administrator's pages, the company's own space, and the
// public branding of a company's sign-in page (name and logo only).
app.use('/api/admin/organizations', require('./routes/organizations'));
app.use('/api/org', require('./routes/orgPortal'));
app.use('/api/public/org', require('./routes/orgPublic'));

// Marketing campaigns: the administrator's console and what the public site shows
app.use('/api/admin/promotions', require('./routes/promotions'));
app.use('/api/public/promotions', require('./routes/promotionsPublic'));

// Email campaigns: the administrator's console, and the links in the emails (tracking, unsubscribe)
app.use('/api/admin/email-campaigns', require('./routes/emailCampaigns'));
app.use('/api/public/email', require('./routes/emailPublic'));

// The public website's accounts (sign-up, Google, My account), its protected
// lessons, and the administrator's page for website learners and Premium.
app.use('/api/site-auth', require('./routes/siteAuth'));
app.use('/api/learn/billing', require('./routes/billing'));
app.use('/api/learn/certificates', require('./routes/learnPathCertificates'));
app.use('/api/learn/progress', require('./routes/learnProgress'));
app.use('/api/learn/habits', require('./routes/learnHabits'));
app.use('/api/learn/points', require('./routes/learnPoints'));
app.use('/api/learn/video', require('./routes/learnVideo'));
app.use('/api/learn/exam', require('./routes/learnExam'));
// Exam series of Practice: papers without their answers, marked here.
app.use('/api/learn/series', require('./routes/learnSeries'));
// Support (tickets) and feedback of the learner's space.
app.use('/api/learn/support', require('./routes/learnSupport'));
app.use('/api/learn/feedback', require('./routes/learnFeedback'));
// Live meetings of the learner's space: the ones they were added to, and their requests.
app.use('/api/learn/meetings', require('./routes/learnMeetings'));
// What the learner does in the interactive books, and the figures of « Book progress ».
app.use('/api/learn/books', require('./routes/learnBooks'));
app.use('/api/learn', require('./routes/learnContent'));
// The language of a visitor's region (Hindi, Punjabi or English).
app.use('/api/public/language', require('./routes/publicLanguage'));
app.use('/api/admin/learners', require('./routes/adminLearners'));
app.use('/api/admin/offers', require('./routes/adminOffers'));
app.use('/api/admin/learn-insights', require('./routes/adminLearnInsights'));
app.use('/api/admin/learn-points', require('./routes/adminLearnPoints'));
app.use('/api/admin/learn-support', require('./routes/adminLearnSupport'));
app.use('/api/admin/learn-feedback', require('./routes/adminLearnFeedback'));

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'French Teaching System API is running' });
});

// Error handling middleware
//
// Critical: when a downstream middleware (multer, express.json size limit,
// route handler throw, etc.) errors out, this handler fires. We must
// explicitly re-apply the Access-Control-Allow-* headers here, because
// the browser will reject the error response otherwise — masking the real
// problem behind a misleading "blocked by CORS" message.
app.use((err, req, res, next) => {
    // A page on an address we do not trust: refused, already noted in one line above (corsOriginFn).
    if (err && /^CORS blocked:/.test(err.message || '')) {
        return res.status(403).json({ error: 'Request refused.', code: 'BAD_ORIGIN' });
    }
    console.error(err.stack || err.message || err);

    // Re-apply CORS headers on error responses so the browser surfaces
    // the actual status/message instead of a generic CORS failure.
    const origin = req.headers.origin;
    if (origin && isOriginAllowed(origin)) {
        res.setHeader('Access-Control-Allow-Origin', origin);
        res.setHeader('Access-Control-Allow-Credentials', 'true');
        res.setHeader('Vary', 'Origin');
    }

    // Multer file-filter / size errors → 400 with a clear message
    if (err && (err.name === 'MulterError' || /File type not allowed/i.test(err.message || ''))) {
        return res.status(400).json({
            error: 'Upload rejected',
            message: err.message,
            code: err.code || 'UPLOAD_ERROR',
        });
    }
    // Body-parser payload too large → 413
    if (err && err.type === 'entity.too.large') {
        return res.status(413).json({
            error: 'Payload too large',
            message: 'The request body exceeds the size limit. Try a smaller file.',
        });
    }

    res.status(err.status || 500).json({
        error: 'Something went wrong!',
        message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
    });
});

// 404 handler — also must re-apply CORS so the frontend can read the 404
// instead of getting a confusing CORS error.
app.use((req, res) => {
    const origin = req.headers.origin;
    if (origin && isOriginAllowed(origin)) {
        res.setHeader('Access-Control-Allow-Origin', origin);
        res.setHeader('Access-Control-Allow-Credentials', 'true');
        res.setHeader('Vary', 'Origin');
    }
    res.status(404).json({ error: 'Route not found' });
});

// --- Socket.IO: authenticated real-time layer for live classes ---
// (JWT on every connection, server-side permissions; see services/meetingRealtime.js)
require('./services/meetingRealtime').attachMeetingRealtime(io, database);

// --- Oral-exam examiner relay (Vertex AI engine): single-use tickets, see services/liveRelay.js ---
require('./services/liveRelay').attach(server, { isOriginAllowed });

// --- Quiz Auto-Reconciliation (auto-submit + auto-grade) ---
const AUTO_RECONCILE_INTERVAL_MS = 60 * 1000; // 1 minute
let reconcileTimer = null;

async function calculateQuizResultsServer(db, submissionId) {
    const submission = await db.get(
        'SELECT id, quiz_id FROM quiz_submissions WHERE id = ?',
        [submissionId]
    );
    if (!submission) return { totalScore: 0, maxScore: 0, percentage: 0 };

    const maxScoreRow = await db.get(
        'SELECT COALESCE(SUM(marks), 0) AS max_score FROM questions WHERE quiz_id = ?',
        [submission.quiz_id]
    );
    const maxScore = Number(maxScoreRow?.max_score) || 0;

    const answers = await db.all(`
        SELECT sa.*, q.marks, q.question_type, q.correct_answer
        FROM student_answers sa
        JOIN questions q ON sa.question_id = q.id
        WHERE sa.submission_id = ?
    `, [submissionId]);

    let totalScore = 0;

    for (const answer of answers) {
        let isCorrect = false;
        let marksAwarded = 0;
        const marks = Number(answer.marks) || 0;

        if (answer.question_type === 'yes_no') {
            isCorrect = answer.answer_text === answer.correct_answer;
            marksAwarded = isCorrect ? marks : 0;
        } else if (answer.question_type === 'mcq_single' || answer.question_type === 'mcq_multiple') {
            let selectedOptions = [];
            try { selectedOptions = JSON.parse(answer.selected_options || '[]') || []; } catch {}

            const correctOptions = await db.all(
                'SELECT id FROM question_options WHERE question_id = ? AND is_correct = TRUE',
                [answer.question_id]
            );
            const correctIds = correctOptions.map(opt => opt.id);

            if (answer.question_type === 'mcq_single') {
                isCorrect = selectedOptions.length === 1 && correctIds.includes(selectedOptions[0]);
                marksAwarded = isCorrect ? marks : 0;
            } else {
                const totalCorrect = correctIds.length || 1;
                const correctSelected = selectedOptions.filter(id => correctIds.includes(id)).length;
                const incorrectSelected = selectedOptions.filter(id => !correctIds.includes(id)).length;

                const positive = (correctSelected / totalCorrect) * marks;
                const negative = (incorrectSelected / totalCorrect) * marks;
                const rawScore = positive - negative;
                marksAwarded = Math.max(0, Math.min(marks, rawScore));
                isCorrect = correctSelected === totalCorrect && incorrectSelected === 0;
            }
        }

        // Keep the core scoring invariant aligned with the quiz route grader.
        if (isCorrect) marksAwarded = marks;

        await db.run(
            'UPDATE student_answers SET marks_awarded = ?, is_correct = ? WHERE id = ?',
            [marksAwarded, isCorrect, answer.id]
        );
        totalScore += marksAwarded;
    }

    const percentageRaw = maxScore > 0 ? (Number(totalScore) / Number(maxScore)) * 100 : 0;
    const percentage = Math.min(100, Math.max(0, Number.isFinite(percentageRaw) ? Number(percentageRaw.toFixed(2)) : 0));

    await db.run(
        "UPDATE quiz_submissions SET total_score = ?, max_score = ?, percentage = ?, status = 'graded', updated_at = CURRENT_TIMESTAMP WHERE id = ?",
        [Number(totalScore) || 0, Number(maxScore) || 0, percentage, submissionId]
    );

    return { totalScore, maxScore, percentage };
}

async function reconcileOverdueQuizzes(db) {
    const nowIso = new Date().toISOString();
    try {
        // 1) Auto-submit overdue in-progress submissions (duration exceeded OR end_date passed)
        const overdueInProgress = await db.all(`
            SELECT qs.id AS submission_id, qs.quiz_id, qs.started_at, q.duration_minutes, q.end_date
            FROM quiz_submissions qs
            JOIN quizzes q ON qs.quiz_id = q.id
            WHERE qs.status = 'in_progress' AND q.status = 'published' AND q.auto_submit = true
              AND (
                (q.duration_minutes IS NOT NULL AND qs.started_at + INTERVAL '1 minute' * q.duration_minutes <= NOW())
                OR (q.end_date IS NOT NULL AND q.end_date <= NOW())
              )
        `);

        for (const row of overdueInProgress) {
            const submission = await db.get('SELECT id, auto_saved_data, started_at, quiz_id FROM quiz_submissions WHERE id = ?', [row.submission_id]);
            let answers = [];
            try { answers = submission?.auto_saved_data ? JSON.parse(submission.auto_saved_data) : []; } catch {}

            const validQuestions = await db.all('SELECT id FROM questions WHERE quiz_id = ?', [row.quiz_id]);
            const validQuestionIds = new Set(validQuestions.map(q => q.id));
            const validAnswers = answers.filter(ans => ans.question_id && validQuestionIds.has(ans.question_id));

            for (const ans of validAnswers) {
                await db.run(`
                    INSERT INTO student_answers (submission_id, question_id, answer_text, selected_options)
                    VALUES (?, ?, ?, ?)
                    ON CONFLICT (submission_id, question_id)
                    DO UPDATE SET 
                      answer_text = EXCLUDED.answer_text,
                      selected_options = EXCLUDED.selected_options,
                      updated_at = CURRENT_TIMESTAMP
                `, [
                    row.submission_id, 
                    ans.question_id, 
                    ans.answer_text || null, 
                    ans.selected_options ? JSON.stringify(ans.selected_options) : null
                ]);
            }

            // Compute time taken up to the hard deadline
            const startMs = submission?.started_at ? new Date(submission.started_at).getTime() : Date.now();
            const nominalEndMs = row.duration_minutes ? startMs + (Number(row.duration_minutes) * 60 * 1000) : startMs;
            const hardEndMs = row.end_date ? Math.min(nominalEndMs, new Date(row.end_date).getTime()) : nominalEndMs;
            const timeTakenMin = Math.max(0, Math.round((hardEndMs - startMs) / (1000 * 60)));

            await db.run(
                "UPDATE quiz_submissions SET status = 'auto_submitted', submitted_at = ?, time_taken_minutes = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
                [nowIso, timeTakenMin, row.submission_id]
            );

            await calculateQuizResultsServer(db, row.submission_id);
        }

        // 2) Quizzes that ended but never started (mark graded with zero)
        const neverStarted = await db.all(`
            SELECT qs.id AS submission_id, qs.quiz_id
            FROM quiz_submissions qs
            JOIN quizzes q ON qs.quiz_id = q.id
            WHERE (qs.status = 'not_started' OR qs.status = 'assigned')
              AND q.status = 'published' AND q.auto_submit = true
              AND q.end_date IS NOT NULL AND q.end_date <= NOW()
        `);

        for (const row of neverStarted) {
            // Ensure max_score is present
            const maxScoreRow = await db.get('SELECT COALESCE(SUM(marks), 0) AS max_score FROM questions WHERE quiz_id = ?', [row.quiz_id]);
            const maxScore = maxScoreRow?.max_score || 0;
            await db.run(
                "UPDATE quiz_submissions SET status = 'auto_submitted', submitted_at = ?, time_taken_minutes = 0, total_score = 0, max_score = ?, percentage = 0, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
                [nowIso, maxScore, row.submission_id]
            );
            // Finalize as graded
            await db.run(
                "UPDATE quiz_submissions SET status = 'graded', updated_at = CURRENT_TIMESTAMP WHERE id = ?",
                [row.submission_id]
            );
        }

        // 3) Submissions stuck in 'submitted' but not graded (legacy path)
        const submittedNotGraded = await db.all(`
            SELECT id AS submission_id FROM quiz_submissions WHERE (status = 'submitted' OR status = 'auto_submitted') AND (percentage IS NULL OR max_score IS NULL)
        `);
        for (const row of submittedNotGraded) {
            await calculateQuizResultsServer(db, row.submission_id);
        }

        // Also finalize any lingering auto_submitted submissions that already have computed scores
        const leftoverAutoSubmitted = await db.all(`
            SELECT id AS submission_id FROM quiz_submissions WHERE status = 'auto_submitted' AND percentage IS NOT NULL AND max_score IS NOT NULL
        `);
        for (const row of leftoverAutoSubmitted) {
            await calculateQuizResultsServer(db, row.submission_id);
        }

    } catch (err) {
        console.error('Quiz auto-reconcile error:', err);
    }
}

// Start server
async function startServer() {
    try {
        await database.initialize();

        // The AI engine chosen by the administrator (Gemini Developer API by default)
        await require('./services/aiEngineChoice').init(database);

        const attendanceService = new AttendanceService(database);
        
        // Initialize quiz reminder scheduler
        const quizReminderScheduler = new QuizReminderScheduler(database);
        console.log('📅 Quiz reminder scheduler initialized');
        // Initialize class reminder service
        reminderService.start();
        console.log('📅 Class reminder service initialized');

        // Initialize meeting recording cleanup (30-day retention)
        const recordingCleanupService = require('./services/recordingCleanupService');
        recordingCleanupService.start(database);

        // Live classes left open (never started, or nobody ended them) are tidied every 5 minutes
        require('./services/meetingLifecycle').startMeetingSweeper(database, io);

        // Expired sign-ins are closed and old ones forgotten, once a day
        require('./services/sessionService').startSessionSweeper(database);

        // Companies whose access ends within 14 days are warned (once per end date)
        require('./services/organizationReminder').start(database);

        // Website monitoring: API timings are written once a minute, and old
        // visit rows (and the salts that made them) are forgotten twice a day.
        require('./middleware/apiMetrics').startApiMetrics(database);
        require('./services/analyticsService').startAnalyticsSweeper(database);

        // Email campaigns go out in the background, at a steady pace
        require('./services/emailCampaignSender').start(database);

        // Website accounts: expired sign-ups and codes are forgotten once a day
        require('./services/learnHousekeeping').start(database);

        // Learning emails (streak, comeback, weekly report; off until an admin turns them on) and invitation rewards
        require('./services/learnReminders').start(database);

        // Monthly-drip AI credit refills (every 30 days on active multi-month Premium licenses)
        require('./services/creditRenewalService').start(database);

        // Special offers: a gift of days left half done by a restart carries on
        require('./services/learnOffers').resumeGifts(database);

        server.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);
        });
        // Start periodic auto-reconciliation job and run once on startup
        if (!reconcileTimer) {
            reconcileTimer = setInterval(() => {
                reconcileOverdueQuizzes(database).catch((e) => console.error('Auto-reconcile tick failed:', e));
                attendanceService.autoEndExpiredSessions().catch((e) => console.error('Auto-end sessions failed:', e));
                attendanceService.autoProcessAbsentStudents().catch((e) => console.error('Auto-process absences failed:', e));
            }, AUTO_RECONCILE_INTERVAL_MS);
            reconcileOverdueQuizzes(database).catch(() => {});
            attendanceService.autoEndExpiredSessions().catch(() => {});
            attendanceService.autoProcessAbsentStudents().catch(() => {});
        }
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

// Graceful shutdown
process.on('SIGINT', async () => {
    if (reconcileTimer) clearInterval(reconcileTimer);
    reminderService.stop();
    try { require('./services/recordingCleanupService').stop(); } catch {}
    try { require('./services/meetingLifecycle').stopMeetingSweeper(); } catch {}
    try { require('./services/emailCampaignSender').stop(); } catch {}
    try { require('./services/creditRenewalService').stop(); } catch {}
    // The API timings of the last minute or two, before the restart loses them.
    try { await require('./middleware/apiMetrics').flush(database, { all: true }); } catch {}
    await database.close();
    process.exit(0);
});

process.on('SIGTERM', async () => {
    if (reconcileTimer) clearInterval(reconcileTimer);
    reminderService.stop();
    try { require('./services/recordingCleanupService').stop(); } catch {}
    try { require('./services/meetingLifecycle').stopMeetingSweeper(); } catch {}
    try { require('./services/emailCampaignSender').stop(); } catch {}
    try { require('./services/creditRenewalService').stop(); } catch {}
    // The API timings of the last minute or two, before the restart loses them.
    try { await require('./middleware/apiMetrics').flush(database, { all: true }); } catch {}
    await database.close();
    process.exit(0);
});

startServer();
