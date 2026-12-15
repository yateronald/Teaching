/**
 * Protected HLS course video streaming & AES-128 key delivery.
 *
 * Raw .mp4 files are never served on the website. Instead, each course video is
 * encrypted with AES-128-CBC HLS segments, while the 16-byte decryption key lives
 * exclusively under backend/private/course-videos/<id>.key and is delivered
 * only after course-tier authorization and short-lived HMAC playback tokens.
 * The captions are the whole script in clear: they stay on the server too and
 * need the same access as the video.
 */
const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const rateLimit = require('express-rate-limit');
const { ipKeyGenerator } = require('express-rate-limit');
const site = require('../services/siteSession');
const { reaches } = require('../services/learnAccess');
const { getMode } = require('../services/learnMode');
const { PACK } = require('./learnContent');

const router = express.Router();

const HLS_ROOT = path.resolve(
    process.env.LEARN_HLS_DIR || path.join(__dirname, '..', '..', 'frontend', 'public', 'learn', 'video', 'hls')
);
const KEY_ROOT = path.resolve(
    process.env.LEARN_VIDEO_KEY_DIR || path.join(__dirname, '..', 'private', 'course-videos')
);

const CAPTIONS_ROOT = path.join(__dirname, '..', 'data', 'course-captions');

const COURSE_ID_RX = /^[a-z0-9][a-z0-9-]{0,79}$/;
const SEG_FILE_RX = /^[a-z0-9_-]+\.ts$/i;
const TIER_RANK = { visitor: 0, free: 1, premium: 2 };
const PLAYBACK_TTL_SEC = 600;
// Without a secret (a test run), tokens last as long as the process: never a known value.
const HMAC_SECRET = process.env.JWT_SECRET || crypto.randomBytes(32).toString('hex');

function subjectKeyOf(req) {
    return req.siteUser ? `u:${req.siteUser.id}` : `ip:${ipKeyGenerator(req.ip)}`;
}

function subjectHash(subjectKey) {
    return crypto.createHash('sha256').update(String(subjectKey)).digest('base64url').slice(0, 16);
}

function signPlaybackToken(courseId, subjectKey) {
    const exp = Math.floor(Date.now() / 1000) + PLAYBACK_TTL_SEC;
    const payload = `${courseId}.${exp}.${subjectHash(subjectKey)}`;
    const sig = crypto.createHmac('sha256', HMAC_SECRET).update(payload).digest('base64url');
    return `${payload}.${sig}`;
}

function verifyPlaybackToken(tok, courseId, subjectKey) {
    if (typeof tok !== 'string') return false;
    const parts = tok.split('.');
    if (parts.length !== 4) return false;
    const [tokId, expStr, tokSub, sig] = parts;
    if (tokId !== courseId) return false;
    const exp = Number(expStr);
    if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) return false;
    if (tokSub !== subjectHash(subjectKey)) return false;
    const expected = crypto.createHmac('sha256', HMAC_SECRET).update(`${tokId}.${expStr}.${tokSub}`).digest('base64url');
    const a = Buffer.from(sig, 'utf8');
    const b = Buffer.from(expected, 'utf8');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// Lists written by the website build (frontend/scripts/learn-pack.mjs), read again
// when a build replaced them. Missing or unreadable: an empty list, which opens nothing.
const packLists = new Map();
function packList(name) {
    const file = path.join(PACK, name);
    try {
        const { mtimeMs } = fs.statSync(file);
        const hit = packLists.get(name);
        if (hit?.mtimeMs === mtimeMs) return hit.list;
        const list = JSON.parse(fs.readFileSync(file, 'utf8'));
        packLists.set(name, { mtimeMs, list });
        return list;
    } catch {
        return {};
    }
}

// Which video each course plays: { courseId: streamId }.
const courseVideoList = () => packList('course-videos.json');

/**
 * The course in the address decides which account is needed, so it must be a course
 * that really plays this video. Otherwise ?course=<an open course> opens every video.
 * Without the list, only a course and its own video match.
 */
function coursePlaysVideo(courseId, streamId) {
    return courseId === streamId || courseVideoList()[courseId] === streamId;
}

function courseRequiredTier(id) {
    try {
        const packFile = path.join(PACK, 'courses', `${id}.json`);
        if (fs.existsSync(packFile)) {
            const course = JSON.parse(fs.readFileSync(packFile, 'utf8'));
            const tiers = Object.values(course?.tiers || {});
            if (tiers.length) {
                return tiers.reduce((lowest, t) => (
                    (TIER_RANK[t] ?? 2) < (TIER_RANK[lowest] ?? 2) ? t : lowest
                ), 'premium');
            }
        }
    } catch {
        // Fallback below when private pack is absent
    }
    // A course open to everyone has no private pack: the access lists say which ones.
    const open = packList('access.json')?.visitor?.courses;
    return Array.isArray(open) && open.includes(id) ? 'visitor' : 'premium';
}

function setNoStoreHeaders(res) {
    res.setHeader('Cache-Control', 'private, no-store, no-cache, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Vary', 'Cookie, Origin');
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
}

const playlistKeyLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 120,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    keyGenerator: subjectKeyOf,
    message: { error: 'Too many video playback requests. Please wait a moment.', code: 'TOO_MANY' },
});

const segLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 600,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    keyGenerator: subjectKeyOf,
    message: { error: 'Too many segment requests. Please wait a moment.', code: 'TOO_MANY' },
});

const playlistCache = new Map();

async function loadRawPlaylist(id, r2Base) {
    const playlistFile = path.join(HLS_ROOT, id, 'index.m3u8');
    if (fs.existsSync(playlistFile)) {
        return fs.readFileSync(playlistFile, 'utf8');
    }
    if (!r2Base) return null;
    const hit = playlistCache.get(id);
    if (hit && Date.now() - hit.at < 3600 * 1000) return hit.raw;
    const res = await fetch(`${r2Base}/learn/video/hls/${id}/index.m3u8`).catch(() => null);
    if (!res || !res.ok) return null;
    const raw = await res.text();
    if (playlistCache.size > 200) playlistCache.clear();
    playlistCache.set(id, { raw, at: Date.now() });
    return raw;
}

/** Lets a request through when its account may open the course this video belongs to. */
async function mayWatch(req, res, next) {
    const id = String(req.params.id || '');
    const courseId = String(req.query.course || id);
    if (!COURSE_ID_RX.test(id) || !COURSE_ID_RX.test(courseId) || !coursePlaysVideo(courseId, id)) {
        return res.status(404).json({ error: 'Not found', code: 'NOT_FOUND' });
    }

    const mode = await getMode(req.db, { fresh: true });
    setNoStoreHeaders(res);
    res.setHeader('X-Learn-Mode', mode);

    const level = mode === 'free' ? 'premium' : (req.siteAccess?.level || 'visitor');
    const needed = mode === 'free' ? 'visitor' : courseRequiredTier(courseId);
    if (!reaches(level, needed)) {
        if (!req.siteUser) return res.status(401).json({ error: 'Please sign in to watch this video.', code: 'SIGN_IN', needed });
        return res.status(403).json({ error: 'This course video is part of Premium.', code: 'PREMIUM', needed });
    }
    return next();
}

router.get('/:id/playlist.m3u8', site.siteAuth(), playlistKeyLimiter, mayWatch, async (req, res) => {
    const id = req.params.id;

    const mediaBase = String(
        process.env.LEARN_MEDIA_BASE_URL
        || (process.env.NODE_ENV === 'production' ? (process.env.R2_PUBLIC_URL || 'https://media.learnfrenchwithnatives.com') : '')
    ).trim().replace(/\/+$/, '');

    const raw = await loadRawPlaylist(id, mediaBase || 'https://media.learnfrenchwithnatives.com');
    if (!raw) {
        return res.status(404).json({ error: 'Video not available yet.', code: 'NOT_FOUND' });
    }

    const tok = signPlaybackToken(id, subjectKeyOf(req));
    const qTok = encodeURIComponent(tok);

    const lines = raw.split(/\r?\n/).map((line) => {
        if (line.startsWith('#EXT-X-KEY:')) {
            return line.replace(/URI="[^"]+"/, `URI="key?tok=${qTok}"`);
        }
        const trimmed = line.trim();
        if (trimmed && !trimmed.startsWith('#') && SEG_FILE_RX.test(trimmed)) {
            return mediaBase
                ? `${mediaBase}/learn/video/hls/${id}/${trimmed}`
                : `seg/${trimmed}?tok=${qTok}`;
        }
        return line;
    });

    res.setHeader('Content-Type', 'application/vnd.apple.mpegurl; charset=utf-8');
    return res.send(lines.join('\n'));
});

router.get('/:id/key', site.siteAuth(), playlistKeyLimiter, (req, res) => {
    const id = String(req.params.id || '');
    if (!COURSE_ID_RX.test(id)) return res.status(404).end();
    setNoStoreHeaders(res);

    if (req.headers['sec-fetch-mode'] === 'navigate') {
        return res.status(403).json({ error: 'Direct download forbidden.', code: 'FORBIDDEN' });
    }
    if (!verifyPlaybackToken(req.query.tok, id, subjectKeyOf(req))) {
        return res.status(403).json({ error: 'Playback session expired.', code: 'TOKEN_EXPIRED' });
    }

    const keyFile = path.join(KEY_ROOT, `${id}.key`);
    if (!fs.existsSync(keyFile)) return res.status(404).end();

    res.setHeader('Content-Type', 'application/octet-stream');
    res.setHeader('Content-Disposition', 'inline');
    return res.send(fs.readFileSync(keyFile));
});

router.get('/:id/seg/:file', site.siteAuth(), segLimiter, (req, res) => {
    const id = String(req.params.id || '');
    const file = String(req.params.file || '');
    if (!COURSE_ID_RX.test(id) || !SEG_FILE_RX.test(file)) return res.status(404).end();

    if (req.headers['sec-fetch-mode'] === 'navigate') {
        return res.status(403).json({ error: 'Direct download forbidden.', code: 'FORBIDDEN' });
    }
    if (!verifyPlaybackToken(req.query.tok, id, subjectKeyOf(req))) {
        return res.status(403).json({ error: 'Playback session expired.', code: 'TOKEN_EXPIRED' });
    }

    const segFile = path.join(HLS_ROOT, id, file);
    if (!fs.existsSync(segFile)) return res.status(404).end();

    res.setHeader('Cache-Control', 'private, max-age=300');
    res.setHeader('Vary', 'Cookie, Origin');
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    res.setHeader('Content-Type', 'video/mp2t');
    res.setHeader('Content-Disposition', 'inline');
    return fs.createReadStream(segFile).pipe(res);
});

router.get('/:id/captions.vtt', site.siteAuth(), playlistKeyLimiter, mayWatch, (req, res) => {
    const vttFile = path.join(CAPTIONS_ROOT, `${req.params.id}.vtt`);
    if (!fs.existsSync(vttFile)) return res.status(404).end();

    res.setHeader('Content-Type', 'text/vtt; charset=utf-8');
    return res.send(fs.readFileSync(vttFile, 'utf8'));
});

module.exports = router;
