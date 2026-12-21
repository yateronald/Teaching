const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const fileLinks = require('../services/fileLinks');

const router = express.Router();

// POST /api/file-links  { paths: ["/resources/12/preview", …] }
//   → { links: [{ url: "/resources/12/preview?ft=…", expires_in: 900 } | null, …] }
//
// Short-lived links for the files an app must open by address (a picture, an
// audio clip, a video, a download), in the order asked. A path no link can open
// gets null. The session token stays in the Authorization header: this route
// is a POST, so a file link can never be used to ask for more links.
// See services/fileLinks.js for what a link can and cannot do.
router.post('/', authenticateToken, (req, res) => {
    const paths = req.body && req.body.paths;
    if (!Array.isArray(paths) || paths.length === 0 || paths.length > fileLinks.MAX_PER_REQUEST) {
        return res.status(400).json({ error: `Send between 1 and ${fileLinks.MAX_PER_REQUEST} file addresses.` });
    }
    const links = paths.map(p => fileLinks.issue(req, p));
    res.set('Cache-Control', 'no-store');
    res.json({ links });
});

module.exports = router;
