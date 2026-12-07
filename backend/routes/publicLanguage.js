/**
 * GET /api/public/language → { language: 'en' | 'hi' | 'pa' }
 *
 * Asked by the website once, by visitors in India who have not chosen a language
 * yet (frontend/src/locale/choice.ts). Nothing is stored about who asked.
 */
const express = require('express');
const { languageForAddress } = require('../services/visitorLanguage');

const router = express.Router();

router.get('/', (req, res) => {
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ language: languageForAddress(req.ip) });
});

module.exports = router;
