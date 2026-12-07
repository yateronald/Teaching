/**
 * The language a visitor probably reads, from where their internet address is:
 * Hindi in Delhi or Uttar Pradesh, Punjabi in Punjab or Chandigarh, English
 * everywhere else (the rest of India included: Hindi is not the language of
 * Chennai). It is only a first guess: the website always shows a language menu,
 * and what the visitor picks there wins.
 *
 * Private by design: the address is compared with a table kept on this server
 * (data/india-languages.json.gz, built by scripts/build-india-languages.mjs). It
 * is sent to nobody and stored nowhere.
 */
const fs = require('fs');
const net = require('net');
const path = require('path');
const zlib = require('zlib');

const FILE = path.join(__dirname, '..', 'data', 'india-languages.json.gz');
let table = null;

/** Read on the first question, kept in memory (about 22,000 ranges). */
function load() {
    if (table) return table;
    try {
        const data = JSON.parse(zlib.gunzipSync(fs.readFileSync(FILE)).toString('utf8'));
        const big = (h) => BigInt(`0x${h}`);
        table = {
            v4: data.v4.map(([start, size, lang]) => ({ start, end: start + size, lang })),
            v6: data.v6.map(([start, size, lang]) => ({ start: big(start), end: big(start) + big(size), lang })),
        };
    } catch (err) {
        console.error('[visitor-language] table unreadable, everyone gets English:', err.message);
        table = { v4: [], v6: [] };
    }
    return table;
}

/** Binary search: the ranges are sorted and never overlap. */
function find(ranges, value) {
    let low = 0;
    let high = ranges.length - 1;
    while (low <= high) {
        const mid = (low + high) >> 1;
        const r = ranges[mid];
        if (value < r.start) high = mid - 1;
        else if (value > r.end) low = mid + 1;
        else return r.lang;
    }
    return null;
}

const v4Number = (ip) => ip.split('.').reduce((n, part) => n * 256 + Number(part), 0);

/** The first 64 bits of an IPv6 address. */
function v6Network(ip) {
    const [head, tail = null] = ip.split('%')[0].split('::');
    const groups = head ? head.split(':') : [];
    const after = tail ? tail.split(':') : [];
    const missing = tail === null ? 0 : 8 - groups.length - after.length;
    const all = [...groups, ...Array(Math.max(0, missing)).fill('0'), ...after].slice(0, 4);
    return all.reduce((n, g) => (n << 16n) | BigInt(parseInt(g || '0', 16) || 0), 0n);
}

/** 'hi', 'pa' or 'en'. */
function languageForAddress(address) {
    const ip = String(address || '').trim().replace(/^::ffff:(?=\d+\.)/i, '');
    const kind = net.isIP(ip);
    if (kind === 4) return find(load().v4, v4Number(ip)) || 'en';
    if (kind === 6) return find(load().v6, v6Network(ip)) || 'en';
    return 'en';
}

module.exports = { languageForAddress };
