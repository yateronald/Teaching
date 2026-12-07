// Translates the English texts of the site into Hindi and Punjabi (Gemini on
// Vertex, key from backend/.env) and keeps them in locales/<hi|pa>/.
// Never runs during the build; run it after adding lessons:
//
//   node scripts/locale/translate.mjs                    everything that is missing
//   node scripts/locale/translate.mjs --only interface,catalog,courses/<id>
//   node scripts/locale/translate.mjs --max 3            three requests, then stop
//   node scripts/locale/translate.mjs --dry              what it would do
//
// Gentle on purpose: two requests at a time at most, GAP_MS between two starts,
// and it stops for good at the first refusal (403). Everything received is saved
// at once, so it can be stopped (create .cache/locale/STOP, or close it) and
// started again: it goes on where it was.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { extract } from './extract.mjs';
import { readGroup, readStore, root, writeGroup } from './load.mjs';

const req = createRequire(path.join(root, '..', 'backend', 'package.json'));
req('dotenv').config({ path: path.join(root, '..', 'backend', '.env'), quiet: true });
const { GoogleGenAI } = req('@google/genai');

const args = process.argv.slice(2);
const opt = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback);
const ONLY = opt('--only', '')?.split(',').filter(Boolean) ?? [];
const MAX = Number(opt('--max', 0)) || Infinity;
const DRY = args.includes('--dry');
const MODEL = process.env.LOCALE_MODEL || 'gemini-3.8-flash';
const GAP_MS = Number(process.env.LOCALE_GAP_MS || 8000);
const PARALLEL = Math.min(2, Number(process.env.LOCALE_PARALLEL || 2));
const BATCH_CHARS = Number(process.env.LOCALE_BATCH_CHARS || 8000);
const BATCH_ITEMS = 110;
const WORK = path.join(root, '.cache', 'locale');
const STOP = path.join(WORK, 'STOP');
fs.mkdirSync(WORK, { recursive: true });

const KEY = process.env.VERTEX_API_KEY || process.env.GOOGLE_CLOUD_API_KEY || process.env.Google_cloud_key;
if (!KEY && !DRY) { console.error('No Vertex key in backend/.env.'); process.exit(1); }
const ai = KEY ? new GoogleGenAI({ apiKey: KEY, vertexai: true }) : null;

const log = (...m) => console.log(new Date().toISOString().slice(11, 19), ...m);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

// ── What the translator is told ────────────────────────────────────────────

const SYSTEM = `You localise a website that teaches FRENCH. Its learners now include people from India who study French THROUGH Hindi or THROUGH Punjabi. You receive texts written for English-speaking learners; you write, for each one, what a Hindi-speaking learner and a Punjabi-speaking learner must read instead.

LANGUAGES
- "hi": natural modern Hindi in Devanagari, as a good Indian language teacher speaks: clear, warm, everyday words. Polite form (आप). Not Sanskritised, not bookish. Keep everyday English loanwords people really use, written in Devanagari (कोर्स, टेस्ट, ऑडियो, ईमेल, लेवल, क्लिक).
- "pa": natural modern Punjabi in GURMUKHI script, as spoken in Indian Punjab. Polite form (ਤੁਸੀਂ). Same warmth; everyday loanwords in Gurmukhi (ਕੋਰਸ, ਟੈਸਟ, ਆਡੀਓ). It must be real Punjabi, not Hindi written in Gurmukhi; prefer the usage of Indian Punjab over Urdu formulas (ਸ਼ੁਭ ਰਾਤ, not ਸ਼ੱਬਾ ਖ਼ੈਰ).

FRENCH STAYS FRENCH (most important rule)
- Every French word, phrase, sentence, ending or letter being taught stays exactly as it is, in Latin letters with its accents: avoir, « Je suis allé », -er, qu’, nous. Never translate it, never transliterate it into Devanagari or Gurmukhi.
- When the field "fr" is given, it is the French version or the French word the text goes with: use it only to understand the meaning (is "light" léger or lumière? is "you" tu or vous?). Do not copy it into your answer unless the English text already contains those French words.
- A text that is only a gloss (the meaning of a French word) gets a short, dictionary-like meaning: "to run" → दौड़ना / ਦੌੜਨਾ; "the bread" → रोटी (ब्रेड) only if it helps, otherwise ब्रेड / ਬ੍ਰੈੱਡ.

THE LEARNER'S LANGUAGE IS NOW HINDI / PUNJABI
- Where the text speaks of English as the learner's own language ("English translation", "in English", "match with its English meaning", "Show English"), say Hindi in "hi" and Punjabi in "pa".
- Where English itself is the point (a false friend, a comparison of French and English grammar), keep the comparison with English, with the English word in Latin letters.
- A pronunciation hint based on English sounds ("like oo in food") becomes a hint with sounds of Hindi or Punjabi when you are sure; otherwise keep it.

KEEP EXACTLY
- **bold** and __highlight__ markers, around the matching words, the same number of times; ___ (blanks); {0} {1} placeholders; line breaks; « » quotes, and the FRENCH inside them (English inside « » is translated like the rest); numbers (Western digits), prices, emojis, arrows (→), codes.
- A placeholder described as a plural ending (for example n > 1 ? "s" : "") may be left out, because Hindi and Punjabi do not need it.
- Names: Learn French with Natives, TCF Canada, TEF, DELF, DALF, CLB, NCLC, IRCC, Premium, A1 to C2, CE, CO, EE, EO, people and cities stay in Latin letters, except very common place names (कनाडा / ਕੈਨੇਡਾ, फ़्रांस / ਫ਼ਰਾਂਸ, पेरिस / ਪੈਰਿਸ).

STYLE
- The language being taught is called फ़्रेंच in Hindi and ਫ਼ਰੈਂਚ in Punjabi.
- Grammar words: संज्ञा/ਨਾਂਵ, क्रिया/ਕਿਰਿਆ, विशेषण/ਵਿਸ਼ੇਸ਼ਣ, पुल्लिंग/ਪੁਲਿੰਗ, स्त्रीलिंग/ਇਸਤਰੀਲਿੰਗ, एकवचन/ਇੱਕਵਚਨ, बहुवचन/ਬਹੁਵਚਨ, सर्वनाम/ਪੜਨਾਂਵ. Names of French tenses and moods are in French, even where the English text has them in English: present conditional → conditionnel présent, future perfect → futur antérieur, pluperfect → plus-que-parfait, the subjunctive → subjonctif, past participle → participe passé, near future → futur proche; so are liaison and élision. (The past, the present, the future as moments in time: भूतकाल, वर्तमान, भविष्य / ਭੂਤਕਾਲ, ਵਰਤਮਾਨ, ਭਵਿੱਖ.)
- Use the same word every time, in Hindi / in Punjabi: dictation डिक्टेशन / ਡਿਕਟੇਸ਼ਨ (never इमला, श्रुतलेख, ਇਮਲਾ); tense काल / ਕਾਲ; conjugation क्रिया-रूप / ਕਿਰਿਆ-ਰੂਪ; subject कर्ता / ਕਰਤਾ; object कर्म / ਕਰਮ; auxiliary सहायक क्रिया / ਸਹਾਇਕ ਕਿਰਿਆ; infinitive मूल रूप (infinitif) / ਮੂਲ ਰੂਪ (infinitif); ending प्रत्यय / ਪਿਛੇਤਰ; stem धातु / ਧਾਤੂ; adverb क्रियाविशेषण / ਕਿਰਿਆ ਵਿਸ਼ੇਸ਼ਣ; article आर्टिकल / ਆਰਟੀਕਲ; preposition प्रीपोज़िशन / ਪ੍ਰੀਪੋਜ਼ੀਸ਼ਨ; clause उपवाक्य / ਉਪਵਾਕ; vowel स्वर / ਸਵਰ; consonant व्यंजन / ਵਿਅੰਜਨ; syllable शब्दांश / ਸ਼ਬਦਾਂਸ਼; silent letter मौन अक्षर / ਚੁੱਪ ਅੱਖਰ; linking word जोड़ने वाला शब्द / ਜੋੜਨ ਵਾਲਾ ਸ਼ਬਦ; homophones एक जैसी आवाज़ वाले शब्द / ਇੱਕੋ ਜਿਹੀ ਆਵਾਜ਼ ਵਾਲੇ ਸ਼ਬਦ; formal औपचारिक / ਰਸਮੀ, informal अनौपचारिक / ਗ਼ੈਰ-ਰਸਮੀ; native speaker नेटिव स्पीकर / ਨੇਟਿਵ ਸਪੀਕਰ.
- NO ENGLISH GRAMMAR WORD in Latin letters (conditional, subjunctive, imperative, participle, infinitive, reflexive, object, stressed pronoun, passive, relative, possessive, tense names…), also inside ** ** and in formulas such as "si + present": use the words above or the FRENCH term taught in class. conditional → conditionnel; imperative → impératif; imperfect → imparfait; present tense → présent; simple future → futur simple; participle → participe; present participle → participe présent; past infinitive → infinitif passé; past subjunctive → subjonctif passé; imperfect subjunctive → subjonctif imparfait; past conditional → conditionnel passé; verbal adjective → adjectif verbal; stressed pronoun → pronom tonique; reflexive verb → pronominal क्रिया / ਕਿਰਿਆ; direct object → COD; indirect object → COI; indirect or reported speech → discours indirect; inversion → उलटा क्रम (inversion) / ਉਲਟਾ ਕ੍ਰਮ (inversion); relative pronoun → संबंधवाचक सर्वनाम / ਸੰਬੰਧਵਾਚਕ ਪੜਨਾਂਵ; relative clause → संबंधवाचक उपवाक्य / ਸੰਬੰਧਵਾਚਕ ਉਪਵਾਕ; possessive → स्वामित्व वाले शब्द / ਮਾਲਕੀ ਵਾਲੇ ਸ਼ਬਦ; passive → कर्मवाच्य / ਕਰਮਵਾਚ; comparative → तुलना / ਤੁਲਨਾ; superlative → superlatif; person (1st, 3rd) → व्यक्ति / ਪੁਰਖ.
- Agreement in grammar (accord: of an adjective, of a participle) is मेल / ਮੇਲ; "agrees with the noun" is संज्ञा के अनुसार बदलता है / ਨਾਂਵ ਦੇ ਅਨੁਸਾਰ ਬਦਲਦਾ ਹੈ. Never समझौता, सहमति, ਸਮਝੌਤਾ: those are agreements between people.
- One script per answer: no Gurmukhi letter or sign in "hi", no Devanagari letter or sign in "pa".
- Buttons and menu labels stay as short as the English. Titles read like titles.
- Same meaning, nothing added, nothing left out. Never use the long dash (—).

ANSWER: a JSON array, one object per input item, same order: {"i": <number>, "hi": "...", "pa": "..."}.`;

const context = (u) => (u.group === 'interface' ? 'Words of the website (buttons, titles, messages).'
  : u.group === 'catalog' ? 'Titles and descriptions of courses, paths, exercises and games, and words of the games.'
  : u.group.startsWith('courses/') ? `Lessons of the French course "${u.group.slice(8)}" (explanations, instructions, meanings of words, feedback).`
  : `Practice exercises (${u.group.slice(9)}).`);

// ── Is a translation safe to show? ─────────────────────────────────────────

const DEVANAGARI = /[ऀ-ॿ]/;
const GURMUKHI = /[਀-੿]/;
/** A letter of any other alphabet (Bengali, Urdu, Chinese…) the model slips in now and then. */
const STRANGE = /[^\p{Script=Latin}\p{Script=Devanagari}\p{Script=Gurmukhi}\p{Script=Greek}\p{Script=Common}\p{Script=Inherited}]/u;
const count = (s, re) => (s.match(re) || []).length;
const flatten = (s) => s.replace(/\s+/g, ' ').replace(/ ,/g, ',');
const quoted = (s) => (flatten(s).match(/«[^»]*»/g) || []);
const ENGLISH = /\b(the|of|and|is|are|was|to|with|without|it|that|this|than|for|in|you|we|they|he|she|my|your|not|but)\b/i;
/** What is between « » is kept when it is French: the French version of the text has it too. */
const isFrench = (q, fr) => (fr ? flatten(fr).includes(q) : /[àâçéèêëîïôûùœ]/i.test(q) || !ENGLISH.test(q));

function problem(unit, text, lang) {
  if (typeof text !== 'string' || !text.trim()) return 'empty';
  const own = lang === 'hi' ? DEVANAGARI : GURMUKHI;
  const other = lang === 'hi' ? GURMUKHI : DEVANAGARI;
  // The danda (।) is shared by both scripts.
  if (other.test(text.replace(/[।॥]/g, ''))) return 'wrong script';
  const strange = [...text].find(c => STRANGE.test(c) && !unit.en.includes(c));
  if (strange) return `foreign letter ${strange}`;
  if (!own.test(text) && count(unit.en, /\p{L}{3,}/gu) >= 2 && text.trim() === unit.en.trim() && unit.en.length > 24) return 'not translated';
  for (const p of text.match(/\{\d+\}/g) || []) if (!unit.en.includes(p)) return `placeholder ${p}`;
  for (const p of new Set(unit.en.match(/\{\d+\}/g) || [])) {
    const value = unit.values?.[Number(p.slice(1, -1))] ?? '';
    const ending = /\?\s*["'`]{2}\s*:|:\s*["'`]{2}/.test(value) || /\?\s*["'`](s|es|y|ies|a|an)["'`]/.test(value);
    if (!text.includes(p) && !ending) return `lost ${p}`;
  }
  if (count(text, /\*\*/g) !== count(unit.en, /\*\*/g)) return 'bold';
  if (count(text.replace(/_{3,}/g, ''), /__/g) !== count(unit.en.replace(/_{3,}/g, ''), /__/g)) return 'highlight';
  if (count(text, /_{3,}/g) !== count(unit.en, /_{3,}/g)) return 'blank';
  const flat = flatten(text);
  for (const q of quoted(unit.en)) if (isFrench(q, unit.fr) && !flat.toLowerCase().includes(q.toLowerCase())) return `quote ${q}`;
  if (text.length > unit.en.length * 3 + 60) return 'too long';
  return null;
}
/** No long dash outside French quotes: a dialogue line begins with "- ", elsewhere a comma. */
const tidy = (s) => s.trim().replace(/^— */gm, '- ').split(/(«[^»]*»)/).map((part, i) => (i % 2 ? part
  : part.replace(/([?!।…:]) *— */g, '$1 ').replace(/\s*—\s*/g, ', ').replace(/\s+([।,])/g, '$1'))).join('');
/** A letter of the other script slips in now and then (अਠारह): the two alphabets are laid out alike in Unicode, 0x100 apart. */
function oneScript(s, lang) {
  const stray = s.match(lang === 'hi' ? /[਀-੿]/g : /[ऀ-ॣ०-ॿ]/g);
  if (!stray || stray.length > 5 || stray.length * 8 > s.length) return s;
  if (lang === 'hi') return s.replace(/ਸ਼|ਸ਼/g, 'श').replace(/ੰ/g, 'ं').replace(/[ਁ-੍]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x100));
  return s.replace(/श/g, 'ਸ਼').replace(/[ँ-्]/g, c => { const to = String.fromCharCode(c.charCodeAt(0) + 0x100); return /\p{L}|\p{M}/u.test(to) ? to : c; });
}

// ── One request ────────────────────────────────────────────────────────────

let nextSlot = 0;
const usage = { requests: 0, input: 0, output: 0, thinking: 0 };
async function ask(batch) {
  const items = batch.map((u, i) => ({
    i, en: u.en,
    ...(u.fr && u.en.length <= 140 && u.fr.length <= 200 ? { fr: u.fr } : {}),
    ...(u.values ? { placeholders: Object.fromEntries(u.values.map((v, k) => [`{${k}}`, v])) } : {}),
  }));
  for (let t = 1; ; t++) {
    const now = Date.now();
    const at = Math.max(now, nextSlot);
    nextSlot = at + GAP_MS;
    if (at > now) await sleep(at - now);
    try {
      usage.requests++;
      const res = await ai.models.generateContent({
        model: MODEL,
        contents: [{ role: 'user', parts: [{ text: `${context(batch[0])}\n\n${JSON.stringify(items)}` }] }],
        config: {
          systemInstruction: SYSTEM,
          temperature: 0.3,
          maxOutputTokens: 60000,
          thinkingConfig: { thinkingLevel: 'low' },
          responseMimeType: 'application/json',
          responseSchema: { type: 'ARRAY', items: { type: 'OBJECT', properties: { i: { type: 'INTEGER' }, hi: { type: 'STRING' }, pa: { type: 'STRING' } }, required: ['i', 'hi', 'pa'] } },
        },
      });
      const m = res.usageMetadata || {};
      usage.input += m.promptTokenCount || 0;
      usage.output += m.candidatesTokenCount || 0;
      usage.thinking += m.thoughtsTokenCount || 0;
      return JSON.parse(res.text || '[]');
    } catch (e) {
      const m = String(e?.message || e);
      if (/403|PERMISSION_DENIED|terms of use/i.test(m)) { log(`✗ Refused, stopped for good: ${m.slice(0, 200)}`); fs.writeFileSync(STOP, m.slice(0, 500)); process.exit(2); }
      if (t >= 4) { log(`  request failed: ${m.slice(0, 160)}`); return []; }
      await sleep(/429|RESOURCE_EXHAUSTED/i.test(m) ? 60000 * t : 5000 * t * t);
    }
  }
}

// ── The run ────────────────────────────────────────────────────────────────

const units = await extract();
const done = { hi: readStore('hi'), pa: readStore('pa') };
const wanted = units.filter(u => (!ONLY.length || ONLY.some(g => u.group === g || u.group.startsWith(`${g}/`))) && !(done.hi.has(u.key) && done.pa.has(u.key)));
const batches = [];
for (const u of wanted) {
  const b = batches.at(-1);
  const size = b ? b.reduce((n, x) => n + x.en.length + 20, 0) : 0;
  if (b && b[0].group === u.group && b.length < BATCH_ITEMS && size + u.en.length <= BATCH_CHARS) b.push(u);
  // Small neighbours (the end of a course and the start of the next) share a request.
  else if (b && size < BATCH_CHARS / 3 && b[0].group.split('/')[0] === u.group.split('/')[0] && u.group.includes('/')) b.push(u);
  else batches.push([u]);
}
log(`${wanted.length} texts to translate in ${batches.length} requests`);
if (DRY) process.exit(0);
if (fs.existsSync(STOP)) { console.error(`Not started: ${STOP} exists (${fs.readFileSync(STOP, 'utf8').slice(0, 120)}). Delete it to start again.`); process.exit(3); }

const failures = new Map(); // key → times refused
const retry = [];
const report = path.join(WORK, 'report.json');
let saved = 0;

function save(batch, answers) {
  const byId = new Map((Array.isArray(answers) ? answers : []).map(a => [a.i, a]));
  const groups = new Map();
  batch.forEach((u, i) => {
    const a = byId.get(i);
    const hi = a ? oneScript(tidy(a.hi ?? ''), 'hi') : '';
    const pa = a ? oneScript(tidy(a.pa ?? ''), 'pa') : '';
    const bad = problem(u, hi, 'hi') ?? problem(u, pa, 'pa');
    if (bad) {
      const n = (failures.get(u.key)?.n ?? 0) + 1;
      failures.set(u.key, { n, why: bad, en: u.en, hi, pa });
      if (n < 3) retry.push(u);
      return;
    }
    failures.delete(u.key);
    const g = groups.get(u.group) ?? groups.set(u.group, []).get(u.group);
    g.push([u.key, hi, pa]);
    saved++;
  });
  for (const [group, rows] of groups) {
    for (const [lang, at] of [['hi', 1], ['pa', 2]]) {
      const store = readGroup(lang, group);
      for (const r of rows) store[r[0]] = r[at];
      writeGroup(lang, group, store);
    }
  }
}

let sent = 0;
const started = Date.now();
async function worker() {
  for (;;) {
    if (fs.existsSync(STOP)) return;
    if (sent >= MAX) return;
    let batch = batches.shift();
    if (!batch && retry.length) batch = retry.splice(0, 40);
    if (!batch) return;
    sent++;
    const before = saved;
    save(batch, await ask(batch));
    const left = batches.length;
    const each = (Date.now() - started) / sent;
    log(`${batch[0].group}: ${saved - before}/${batch.length} saved · ${sent} sent, ${left} left (~${((left * each) / 3600000).toFixed(1)} h) · tokens in ${usage.input} out ${usage.output} thinking ${usage.thinking}`);
    fs.writeFileSync(report, JSON.stringify({ at: new Date().toISOString(), sent, left, saved, retry: retry.length, usage, failures: [...failures.values()].slice(-300) }, null, 1));
  }
}
await Promise.all(Array.from({ length: PARALLEL }, worker));
log(`Finished: ${saved} texts saved, ${failures.size} left in English. ${JSON.stringify(usage)}`);
process.exit(0);
