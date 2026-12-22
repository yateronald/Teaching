/**
 * How often one address may ask for a password code: three times an hour, whether it has an
 * account or not, so that the answer says nothing about anyone.
 *
 * The routes also count the codes of an account in the database. That count alone was silent:
 * the page said "a code is on its way" for a fourth code that was never sent. This one is
 * told to the person. It is kept in memory (one server process); after a restart the count
 * in the database still holds.
 */
const { createHash } = require('crypto');
const { emailKey } = require('./emailIdentity');

const PER_HOUR = 3;
const HOUR_MS = 60 * 60 * 1000;
const MAX_ADDRESSES = 20000;
const MESSAGE = 'You have already asked for 3 codes in the last hour. Use the latest one, or try again in an hour.';

const asks = new Map(); // address (hashed) → times
const keyOf = (email) => createHash('sha256').update(String(emailKey(email) || '')).digest('base64');
const recent = (key) => (asks.get(key) || []).filter((t) => Date.now() - t < HOUR_MS);

const full = (email) => recent(keyOf(email)).length >= PER_HOUR;

function add(email) {
    const key = keyOf(email);
    if (asks.size >= MAX_ADDRESSES) for (const k of asks.keys()) if (!recent(k).length) asks.delete(k);
    if (asks.size >= MAX_ADDRESSES) asks.delete(asks.keys().next().value);
    asks.set(key, [...recent(key), Date.now()]);
}

module.exports = { full, add, MESSAGE, PER_HOUR };
