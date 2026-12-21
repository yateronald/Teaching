// Paints the pictures of the learner home's big card (src/learn/workspace/heroTheme.ts):
// one per theme, in the style of the first one (src/assets/learn/montreal.webp, the
// travel theme), which is sent along as the style reference. Only missing pictures are
// made. Never runs during the build.
//
//   node scripts/learn-hero-images.mjs                  the missing ones
//   node scripts/learn-hero-images.mjs --only grammar,exam --force   paint some again
//
// Output: src/assets/learn/hero/<theme>.webp (1600 × 800) and <theme>-sm.webp (800 × 400).
// Key: the website key in backend/.env (as scripts/learn-media.mjs). One request at a
// time, LEARN_MEDIA_GAP_MS apart (4 s by default); the run stops at the first refusal.
// Needs ffmpeg on the PATH.
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const backend = path.resolve(root, '..', 'backend');
const req = createRequire(path.join(backend, 'package.json'));
req('dotenv').config({ path: path.join(backend, '.env'), quiet: true });
const { GoogleGenAI } = req('@google/genai');

const args = process.argv.slice(2);
const only = args.includes('--only') ? args[args.indexOf('--only') + 1].split(',') : null;
const force = args.includes('--force');

const KEY = process.env.VERTEX_API_KEY || process.env.GOOGLE_CLOUD_API_KEY || process.env.Google_cloud_key;
if (!KEY) { console.error('No Vertex key in backend/.env.'); process.exit(1); }
const ai = new GoogleGenAI({ apiKey: KEY, vertexai: true });
const MODEL = process.env.LEARN_IMAGE_MODEL || 'gemini-3.1-flash-image';
const GAP_MS = Number(process.env.LEARN_MEDIA_GAP_MS || 4000);

const OUT = path.join(root, 'src', 'assets', 'learn', 'hero');
const REFERENCE = path.join(root, 'src', 'assets', 'learn', 'montreal.webp');
const TMP = await fs.mkdtemp(path.join(os.tmpdir(), 'lfwn-hero-'));

/** The scenes. The travel theme is the reference picture itself. */
const SCENES = {
  welcome: 'Golden-hour Paris rooftops seen from a balcony full of flowers: zinc roofs, chimney pots, the Eiffel Tower soft in the distance, a small café table on the balcony with a cup of coffee and an open notebook, swallows in the sky. The feeling of a new beginning.',
  everyday: 'A sunny morning street in a French neighbourhood: a bakery with baguettes and croissants in the window, one neighbour greeting another, a bicycle with a basket of flowers, open shutters on cream stone buildings.',
  cafe: 'A lively open-air French market on a town square: stalls of colourful fruit and vegetables, cheeses and flowers, a vendor handing a paper bag to a customer, a café terrace with red awnings behind.',
  health: 'A calm, bright French pharmacy in an old town street: wooden shelves of plain jars and boxes, a green cross sign glowing outside (a plain cross shape), a friendly pharmacist in a white coat advising a customer, plants by the door.',
  work: 'A modern, light-filled Paris office with tall windows onto Haussmann buildings: three colleagues in a relaxed meeting around a wooden table with plain laptops and coffee cups, green plants, warm afternoon light.',
  grammar: 'A cosy old library study in Paris: tall wooden bookshelves with plain spines, a desk with open notebooks, coloured index cards and a brass lamp, a large window looking onto the rooftops, warm lamplight.',
  verbs: 'A lively Montmartre square full of action: a painter at an easel, a street musician playing the accordion, children running after pigeons, a couple dancing, a waiter carrying a tray. Each person does something different; the steps of the Sacré-Cœur in the distance.',
  spelling: 'A writing desk by a window in Lyon: a fountain pen, an ink bottle, a handwritten letter shown only as soft wavy lines, envelopes with wax seals, postcards and a cup of tea; the Saône river and colourful façades outside.',
  listening: 'A young woman with plain over-ear headphones sitting on a bench along the Seine at sunset, eyes closed, listening; a barge passing, trees and old stone bridges, music in the warm air.',
  reading: 'The green bouquiniste bookstalls along the Seine in Paris: open wooden boxes of old books and prints with plain covers, a reader leafing through a book, plane trees and the towers of Notre-Dame in warm autumn light.',
  pronunciation: 'A small Paris theatre under warm spotlights: a young actor rehearsing on stage with expressive gestures, a coach in the front row listening, red velvet seats and gilded balconies.',
  conversation: 'Friends talking with animation on a Paris café terrace: small round tables, coffee cups and croissants, laughter and expressive hand gestures, rattan chairs, a waiter in a long apron, Haussmann façades behind.',
  quebec: 'Old Québec City in winter at dusk: snow on steep roofs, the Château Frontenac warmly lit, people in warm coats and tuques walking on the snowy street, glowing lanterns, the Saint Lawrence river beyond.',
  exam: 'The grand sunlit reading room of a historic French library: long wooden tables with green lamps, students focused on their papers, tall arched windows, a calm and determined atmosphere.',
  games: 'A cosy Paris café in the evening where friends play a lively board game: a tall wooden tower of stacked blocks on the table, dice and blank cards, cups of hot chocolate, warm string lights.',
};

const STYLE = [
  'The attached picture is the ART-STYLE reference only: paint the new scene in exactly the same hand-painted illustration style',
  '(rich gouache and oil textures, warm saturated colours, fine detail, soft golden light, a slightly vintage travel-poster feel, deep navy shadows).',
  'Do not copy its buildings, bus, trees or layout.',
  'Composition for a wide website banner: the main subject and the richest detail sit in the right half; the left third is calmer and simpler (sky, shade, a wall or foliage), because dark text will cover it.',
  'Absolutely no text of any kind: no letters, words, numbers, writing on signs, books, shop fronts or screens, no logos, no watermarks.',
  'Natural anatomy, people relaxed and not looking at the viewer.',
].join(' ');

const sleep = ms => new Promise(r => setTimeout(r, ms));
function ffmpeg(...a) {
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', ...a], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(r.stderr || 'ffmpeg failed');
}

async function ask(parts) {
  for (let t = 1; ; t++) {
    try {
      return await ai.models.generateContent({ model: MODEL, contents: [{ role: 'user', parts }], config: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: '16:9' } } });
    } catch (e) {
      const m = String(e.message);
      if (/403|PERMISSION_DENIED|terms of use/i.test(m)) { console.error(`✗ Stopped: ${m.slice(0, 200)}`); process.exit(2); }
      if (t >= 3) throw e;
      await sleep(/429|RESOURCE_EXHAUSTED/i.test(m) ? 30000 * t : 3000 * t);
    }
  }
}

// The reference, as a JPEG the model reads well.
const refJpg = path.join(TMP, 'reference.jpg');
ffmpeg('-i', REFERENCE, '-vf', 'scale=1024:-2', '-q:v', '3', refJpg);
const reference = { inlineData: { mimeType: 'image/jpeg', data: (await fs.readFile(refJpg)).toString('base64') } };

await fs.mkdir(OUT, { recursive: true });
// The travel theme is the reference itself, cut to the same frames.
if (!existsSync(path.join(OUT, 'travel.webp'))) {
  ffmpeg('-i', REFERENCE, '-vf', 'scale=1600:800:force_original_aspect_ratio=increase,crop=1600:800', '-c:v', 'libwebp', '-quality', '80', path.join(OUT, 'travel.webp'));
  ffmpeg('-i', REFERENCE, '-vf', 'scale=800:400:force_original_aspect_ratio=increase,crop=800:400', '-c:v', 'libwebp', '-quality', '78', path.join(OUT, 'travel-sm.webp'));
}

const todo = Object.keys(SCENES).filter(k => (!only || only.includes(k)) && (force || !existsSync(path.join(OUT, `${k}.webp`))));
console.log(`Pictures to paint: ${todo.length}`);
let made = 0;
for (const key of todo) {
  const started = Date.now();
  try {
    const res = await ask([reference, { text: `New scene: ${SCENES[key]}\n\n${STYLE}` }]);
    const part = res.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
    if (!part) throw new Error('no picture returned');
    const src = path.join(TMP, `${key}.png`);
    await fs.writeFile(src, Buffer.from(part.inlineData.data, 'base64'));
    ffmpeg('-i', src, '-vf', 'scale=1600:800:force_original_aspect_ratio=increase,crop=1600:800', '-c:v', 'libwebp', '-quality', '80', path.join(OUT, `${key}.webp`));
    ffmpeg('-i', src, '-vf', 'scale=800:400:force_original_aspect_ratio=increase,crop=800:400', '-c:v', 'libwebp', '-quality', '78', path.join(OUT, `${key}-sm.webp`));
    made++;
    console.log(`✓ ${key} (${Math.round((Date.now() - started) / 1000)} s)`);
  } catch (e) {
    console.error(`✗ ${key}: ${String(e.message).slice(0, 200)}`);
  }
  await sleep(GAP_MS);
}
await fs.rm(TMP, { recursive: true, force: true });
console.log(`Done: ${made} painted, ${todo.length - made} failed.`);
