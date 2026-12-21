/**
 * Short-lived links to protected files.
 *
 * A picture, an audio clip, a video or a download that a browser (or the phone's
 * browser, or a media player) fetches by itself cannot send the Authorization
 * header, so its address has to carry the proof. That used to be the session
 * token itself: valid for days (six months on the phone), good for the whole
 * API, and left behind in browser history and server logs.
 *
 * A file link carries a ticket instead (`?ft=…`). A ticket:
 *   - opens one exact address and nothing else, and only for reading (GET/HEAD);
 *   - acts as the person who asked for it: every check of the file's route still
 *     runs on that person's account (role, owner, batch, company…);
 *   - dies with that person's sign-in (it names the session), and after a few
 *     minutes in any case;
 *   - can never be used as a sign-in token: it carries an audience, and the
 *     portal refuses every token that has one.
 *
 * Tickets are asked for with POST /api/file-links, which itself needs the
 * session token in the Authorization header, so a ticket cannot make tickets.
 */
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_key';
const AUDIENCE = 'lfwn-file-link';
const KIND = 'file_link';
/** Most addresses one request may ask links for (a series of 40 questions asks about 80). */
const MAX_PER_REQUEST = 200;

/**
 * The only addresses a link can open, and for how long (seconds). A download is
 * opened at once; a preview, a picture or a clip may be played again a little later.
 */
const FILES = [
    { pattern: /^\/api\/resources\/\d+\/download$/, seconds: 2 * 60 },
    { pattern: /^\/api\/resources\/\d+\/preview$/, seconds: 15 * 60 },
    { pattern: /^\/api\/tcf\/co\/questions\/\d+\/(audio|image)$/, seconds: 15 * 60 },
    { pattern: /^\/api\/tcf\/co\/series\/\d+\/intro-audio$/, seconds: 15 * 60 },
    // Reading-question pictures: the question keeps this address in its image_url.
    { pattern: /^\/api\/tcf\/kdrive\/\d+\/stream$/, seconds: 15 * 60 },
    // The class recording player; the page asks for a new link if one runs out mid-film.
    { pattern: /^\/api\/meetings\/recordings\/\d+\/stream$/, seconds: 15 * 60 },
];

const ruleFor = (pathname) => FILES.find(f => f.pattern.test(pathname)) || null;

/** The path of this request as the server received it, without its query. */
const requestPath = (req) => String(req.originalUrl || '').split('?')[0];

/**
 * An address as an app sends it: relative to the API ("/resources/12/preview"),
 * from the server root ("/api/resources/12/preview") or whole
 * ("https://…/api/tcf/kdrive/9/stream?ext=.png", as kept in image_url).
 * Returns the server path and the query to keep, or null.
 */
function parseAddress(address) {
    if (typeof address !== 'string' || !address || address.length > 1024) return null;
    let url;
    try {
        url = new URL(address, 'http://api.invalid');
    } catch {
        return null;
    }
    let pathname = url.pathname;
    if (!pathname.startsWith('/api/')) pathname = `/api${pathname}`;
    if (!ruleFor(pathname)) return null;
    const query = new URLSearchParams(url.search);
    // Whatever proof the address already had is dropped: the ticket replaces it.
    query.delete('token');
    query.delete('ft');
    return { pathname, query };
}

/**
 * A link for one address, for the person signed in on this request:
 * { url, expires_in } where url is relative to the API base (the app puts its own
 * API address in front, never the host written in the address it sent). Null
 * when no link can open that address.
 */
function issue(req, address) {
    const parsed = parseAddress(address);
    if (!parsed) return null;
    const rule = ruleFor(parsed.pathname);
    const claims = { kind: KIND, id: req.user.id, path: parsed.pathname };
    const jti = req.tokenClaims && req.tokenClaims.jti;
    if (jti) claims.jti = jti;
    const ticket = jwt.sign(claims, JWT_SECRET, { audience: AUDIENCE, expiresIn: rule.seconds });
    parsed.query.set('ft', ticket);
    return {
        url: `${parsed.pathname.slice('/api'.length)}?${parsed.query.toString()}`,
        expires_in: rule.seconds,
    };
}

/** The ticket this request carries in its address, if it may carry one at all. */
function fromRequest(req) {
    if (req.method !== 'GET' && req.method !== 'HEAD') return null;
    const ft = req.query && req.query.ft;
    return typeof ft === 'string' && ft && ft.length <= 4096 ? ft : null;
}

/**
 * The sign-in claims ({ id, jti }) a ticket stands for on this request, or null
 * when it is not a valid ticket for this very address.
 */
function verify(ticket, req) {
    try {
        const decoded = jwt.verify(ticket, JWT_SECRET, { audience: AUDIENCE });
        const path = requestPath(req);
        if (decoded.kind !== KIND || !decoded.id || decoded.path !== path || !ruleFor(path)) return null;
        return decoded.jti ? { id: decoded.id, jti: decoded.jti, file_link: true } : { id: decoded.id, file_link: true };
    } catch {
        return null;
    }
}

module.exports = { AUDIENCE, KIND, MAX_PER_REQUEST, FILES, parseAddress, issue, fromRequest, verify };
