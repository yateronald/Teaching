// Generates the media of the free courses with Google's models (Vertex AI,
// key from backend/.env): pictures, French audio for every phrase, and the
// hub video. Only what is missing is generated; run it again after adding
// content. Never runs during the build.
//
//   node scripts/learn-media.mjs              pictures + audio
//   node scripts/learn-media.mjs --images     pictures only
//   node scripts/learn-media.mjs --audio      audio only
//   node scripts/learn-media.mjs --audio --course-prefix scene- --keys-file <file>
//   node scripts/learn-media.mjs --video      the hub video (Veo)
//   node scripts/learn-media.mjs --only key1,key2 --force   regenerate some pictures
//   node scripts/learn-media.mjs --audio --max-words 3 --before 2026-11-12T07:50   new takes of the short phrases recorded before that time
//
// Output: public/learn/img/<key>.webp (+ -640.webp), public/learn/audio/<key>.mp3,
// public/learn/video/hub.mp4, src/learn/audio-manifest.json, src/learn/image-versions.json.
// Needs ffmpeg on the PATH.
import { createServer } from 'vite';
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import { existsSync, statSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promptsOf } from './exams/lib.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const backend = path.resolve(root, '..', 'backend');
const req = createRequire(path.join(backend, 'package.json'));
req('dotenv').config({ path: path.join(backend, '.env'), quiet: true });
const { GoogleGenAI } = req('@google/genai');

const args = process.argv.slice(2);
const has = f => args.includes(f);
const opt = f => has(f) ? args[args.indexOf(f) + 1] : undefined;
const coursePrefix = opt('--course-prefix');
const keysFile = opt('--keys-file');
const only = args.includes('--only') ? args[args.indexOf('--only') + 1].split(',') : null;
const force = has('--force');
// Short phrases are the ones the voice can misread: they can be recorded again in bulk.
const maxWords = has('--max-words') ? Number(args[args.indexOf('--max-words') + 1]) : 0;
const before = has('--before') ? new Date(args[args.indexOf('--before') + 1]).getTime() : Date.now();
const wordCount = t => t.split(/[\s’'-]+/).filter(w => /\p{L}/u.test(w)).length;
const doImages = has('--images') || (!has('--audio') && !has('--video'));
const doAudio = has('--audio') || (!has('--images') && !has('--video'));
const doVideo = has('--video');

if (has('--course-prefix') && (!coursePrefix || coursePrefix.startsWith('--') || !has('--audio') || doImages || doVideo)) {
  throw new Error('--course-prefix requires a prefix and an audio-only run.');
}
if (has('--keys-file') && (!keysFile || keysFile.startsWith('--') || !doAudio)) {
  throw new Error('--keys-file requires a path and audio generation.');
}

const KEY = process.env.VERTEX_API_KEY || process.env.GOOGLE_CLOUD_API_KEY || process.env.Google_cloud_key;
const PROJECT = process.env.VERTEX_PROJECT;
if (!KEY) { console.error('No Vertex key in backend/.env (VERTEX_API_KEY or Google_cloud_key).'); process.exit(1); }
const ai = new GoogleGenAI({ apiKey: KEY, vertexai: true });

const IMG_DIR = path.join(root, 'public', 'learn', 'img');
const AUDIO_DIR = path.join(root, 'public', 'learn', 'audio');
const VIDEO_DIR = path.join(root, 'public', 'learn', 'video');
const MANIFEST = path.join(root, 'src', 'learn', 'audio-manifest.json');
const TMP = await fs.mkdtemp(path.join(os.tmpdir(), 'learn-media-'));

const ffmpeg = (...a) => {
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', ...a], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`ffmpeg failed: ${r.stderr || r.error}`);
};
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function pool(items, n, fn) {
  let i = 0, done = 0, failed = 0;
  await Promise.all(Array.from({ length: n }, async () => {
    while (i < items.length) {
      const item = items[i++];
      try { await fn(item); done++; } catch (e) { failed++; console.warn(`  ✗ ${item.key ?? item}: ${String(e.message || e).slice(0, 160)}`); }
      if ((done + failed) % 25 === 0) console.log(`  … ${done + failed}/${items.length}`);
    }
  }));
  return { done, failed };
}

// Gentle pace: at most one request every GAP_MS across the whole run, so a
// bulk run never looks like abuse (the project was suspended once, 2026-10).
const GAP_MS = Number(process.env.LEARN_MEDIA_GAP_MS || 1100);
let nextSlot = 0;
async function throttle() {
  const now = Date.now();
  const at = Math.max(now, nextSlot);
  nextSlot = at + GAP_MS;
  if (at > now) await sleep(at - now);
}

async function retry(fn, tries = 4) {
  for (let t = 1; ; t++) {
    try { await throttle(); return await fn(); } catch (e) {
      // Refused by policy: stop the whole run at once instead of insisting.
      if (/403|PERMISSION_DENIED|terms of use/i.test(String(e.message))) { console.error(`✗ Stopped: ${String(e.message).slice(0, 200)}`); process.exit(2); }
      if (t >= tries) throw e;
      if (/429|RESOURCE_EXHAUSTED/i.test(String(e.message))) { await sleep(30000 * t); continue; }
      await sleep(1500 * t * t);
    }
  }
}

// ── Load the content through Vite (TypeScript, import.meta.glob) ──
// No file watcher: on this OneDrive folder it makes module loading time out.
const vite = await createServer({ root, configFile: false, optimizeDeps: { noDiscovery: true }, logLevel: 'error', server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom' });
const { collectMedia, lessonAudioKeys } = await vite.ssrLoadModule('/src/learn/mediaSources.ts');
const media = collectMedia();
// The exam series (frontend/exams): the cover of each one, and the scenes of its picture questions.
const examPrompts = {};
for (const f of (await fs.readdir(path.join(root, 'exams')).catch(() => [])).filter(f => f.endsWith('.json'))) {
  const paper = JSON.parse(await fs.readFile(path.join(root, 'exams', f), 'utf8'));
  Object.assign(examPrompts, promptsOf(paper));
}
media.images.push(...Object.keys(examPrompts));
const courseAudioKeys = new Set();
if (coursePrefix) {
  const courseFiles = await fs.readdir(path.join(root, 'src/learn/content/courses'));
  for (const file of courseFiles.filter(f => f.startsWith(coursePrefix) && f.endsWith('.ts'))) {
    const { default: lessons } = await vite.ssrLoadModule(`/src/learn/content/courses/${file}`);
    for (const lesson of lessons) for (const key of lessonAudioKeys(lesson)) courseAudioKeys.add(key);
  }
  if (courseAudioKeys.size === 0) throw new Error(`No audio for courses with prefix ${coursePrefix}`);
}
await vite.close();
const selectedAudio = coursePrefix ? media.audio.filter(a => courseAudioKeys.has(a.key)) : media.audio;
console.log(`Content: ${media.images.length} pictures, ${media.audio.length} audio phrases.`);

// ── Pictures ──
const PHOTO_STYLE = 'Editorial documentary photograph, natural light, 35mm lens, shallow depth of field, realistic skin and textures, warm muted colours with deep navy and cream accents, calm and premium, candid (people not looking at the camera unless stated). Absolutely no text, letters, words, captions, logos or watermarks anywhere in the image. Laptops, phones and objects are plain and unbranded, with no logo of any kind (no apple on a laptop lid, no brand name on headphones, radios or screens). Natural anatomy: each person has exactly two arms and two hands, every hand fully visible or naturally hidden.';
const GRAPHIC_STYLE = 'Modern award-winning editorial graphic poster design and tactile studio illustration for a prestigious French language academy, 16:9 widescreen composition. Bold, razor-sharp, perfectly spelled French typography as the central hero element, paired with rich multi-color geometric color-blocking, subtle tactile paper/ceramic/matte-acrylic textures, and clean minimalist symbolic objects. Display ONLY the exact quoted text specified in the prompt, rendered once; leave all surrounding tiles, ribbons, banners, blocks, and background shapes completely blank with zero extra words, filler text, or random letters. Vibrant harmonious palette (deep French navy, crimson, warm cream, cobalt, teal, saffron gold, coral, emerald), generous uncluttered safe margins so every letter is effortlessly legible at small card thumbnail size. STRICTLY NO human beings, NO busts, NO statues, NO faces, NO silhouettes of people, NO hands, no watermarks, no third-party brand logos.';

// Nano Banana 2 (gemini-3.1-flash-image): far more photographic than 2.5.
const IMAGE_MODEL = process.env.LEARN_IMAGE_MODEL || 'gemini-3.1-flash-image';

async function genImage(key, prompt) {
  const isGraphic = prompt.startsWith('GRAPHIC:');
  const body = isGraphic ? prompt.slice(8).trim() : prompt;
  const style = isGraphic ? GRAPHIC_STYLE : PHOTO_STYLE;
  const res = await retry(() => ai.models.generateContent({
    model: IMAGE_MODEL,
    contents: [{ role: 'user', parts: [{ text: `${body}\n\n${style}` }] }],
    config: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: '16:9' } },
  }));
  const part = res.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
  if (!part) throw new Error('no image returned');
  const src = path.join(TMP, `${key}.png`);
  await fs.writeFile(src, Buffer.from(part.inlineData.data, 'base64'));
  ffmpeg('-i', src, '-vf', 'scale=1200:-2', '-c:v', 'libwebp', '-quality', '80', path.join(IMG_DIR, `${key}.webp`));
  ffmpeg('-i', src, '-vf', 'scale=640:-2', '-c:v', 'libwebp', '-quality', '78', path.join(IMG_DIR, `${key}-640.webp`));
}

if (doImages) {
  await fs.mkdir(IMG_DIR, { recursive: true });
  const prompts = { ...JSON.parse(await fs.readFile(path.join(root, 'scripts', 'learn-images.json'), 'utf8')), ...examPrompts };
  const wanted = media.images.filter(k => (only ? only.includes(k) : true));
  const missingPrompt = wanted.filter(k => !prompts[k]);
  if (missingPrompt.length) console.warn(`  ⚠ no prompt for: ${missingPrompt.join(', ')}`);
  const todo = wanted.filter(k => prompts[k] && (force || !existsSync(path.join(IMG_DIR, `${k}.webp`)))).map(key => ({ key }));
  console.log(`Pictures to generate: ${todo.length}`);
  const r = await pool(todo, 2, ({ key }) => genImage(key, prompts[key]));
  console.log(`✓ pictures: ${r.done} generated, ${r.failed} failed`);
}

// ── Audio ──
// Chosen by ear-test (Gemini 3.8 judged 24 voices, 3–5 times each, on how
// native French they sound): Sulafat and Schedar scored highest overall.
const VOICES = { f: 'Sulafat', m: 'Schedar', f2: 'Aoede', m2: 'Sadaltager' };
const TTS_MODELS = ['gemini-3.8-flash-tts'];

function pcmFrom(buf) {
  if (buf.length < 44 || buf.toString('ascii', 0, 4) !== 'RIFF') return buf;
  let off = 12;
  while (off + 8 <= buf.length) {
    const id = buf.toString('ascii', off, off + 4);
    const len = buf.readUInt32LE(off + 4);
    if (id === 'data') return buf.subarray(off + 8, off + 8 + len);
    off += 8 + len + (len % 2);
  }
  return buf.subarray(44);
}

// Practice recordings (`sealed`: listening passages, mission documents) are
// published scrambled as <key>.dat, not as a playable mp3: the page undoes it
// (src/learn/sealedAudio.ts, same key as scripts/practice-audio.mjs).
const MASK = Buffer.from('lfwn-lecture-2026', 'utf8');
const scramble = buf => { const out = Buffer.from(buf); for (let i = 0; i < out.length; i++) out[i] ^= MASK[i % MASK.length] ^ (i & 0xff); return out; };
const mp3Of = key => path.join(AUDIO_DIR, `${key}.mp3`);
const datOf = key => path.join(AUDIO_DIR, `${key}.dat`);
/** Puts a recording in the form its phrase needs (the transform is its own inverse). */
async function settle({ key, sealed }) {
  const [from, to] = sealed ? [mp3Of(key), datOf(key)] : [datOf(key), mp3Of(key)];
  if (!existsSync(from)) return;
  await fs.writeFile(to, scramble(await fs.readFile(from)));
  await fs.rm(from);
}
const recorded = a => existsSync(mp3Of(a.key)) || existsSync(datOf(a.key));
const fileOf = a => (existsSync(datOf(a.key)) ? datOf(a.key) : mp3Of(a.key));

let ttsModel = 0;
async function genAudio({ key, text, voice, sealed }) {
  // The bare text: an instruction before it is sometimes read aloud too.
  const prompt = text;
  const res = await retry(async () => {
    try {
      return await ai.models.generateContent({
        model: TTS_MODELS[ttsModel],
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        // The language is stated: without it a short word (« dire », « la rue ») can be read as English.
        config: { responseModalities: ['AUDIO'], speechConfig: { languageCode: 'fr-FR', voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICES[voice] || 'Kore' } } } },
      });
    } catch (e) {
      if (/404|not found/i.test(String(e.message)) && ttsModel < TTS_MODELS.length - 1) { ttsModel++; throw new Error(`model fallback to ${TTS_MODELS[ttsModel]}`); }
      throw e;
    }
  }, 5);
  const data = res.candidates?.[0]?.content?.parts?.find(p => p.inlineData)?.inlineData;
  if (!data) throw new Error('no audio returned');
  const rate = Number(/rate=(\d+)/.exec(data.mimeType || '')?.[1] || 24000);
  const raw = path.join(TMP, `${key}.pcm`);
  await fs.writeFile(raw, pcmFrom(Buffer.from(data.data, 'base64')));
  // Trim leading/trailing silence, normalise loudness, small mono mp3.
  ffmpeg('-f', 's16le', '-ar', String(rate), '-ac', '1', '-i', raw,
    '-af', 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.12,areverse,loudnorm=I=-17:TP=-1.5:LRA=11',
    '-ar', '24000', '-ac', '1', '-b:a', '48k', mp3Of(key));
  await settle({ key, sealed });
}

// A recording kept from before is put in the form its phrase needs (sealed or
// not), whatever this run does: never recorded again for that.
if (existsSync(AUDIO_DIR)) for (const a of selectedAudio) await settle(a);

if (doAudio) {
  await fs.mkdir(AUDIO_DIR, { recursive: true });
  const todo = selectedAudio.filter(a => {
    if (force || !recorded(a)) return true;
    return maxWords > 0 && wordCount(a.text) <= maxWords && statSync(fileOf(a)).mtimeMs < before;
  });
  console.log(`Audio to generate: ${todo.length}`);
  const r = await pool(todo, 2, genAudio);
  console.log(`✓ audio: ${r.done} generated, ${r.failed} failed (model ${TTS_MODELS[ttsModel]})`);
  if (r.failed) process.exitCode = 1;
  if (keysFile) {
    const objects = selectedAudio.filter(recorded).map(a => `learn/audio/${a.key}.${a.sealed ? 'dat' : 'mp3'}`);
    await fs.writeFile(keysFile, `${JSON.stringify(objects.sort(), null, 2)}\n`);
  }
}

// The manifest lists the recordings that exist, whatever this run did.
{
  const files = existsSync(AUDIO_DIR) ? (await fs.readdir(AUDIO_DIR)).filter(f => /\.(mp3|dat)$/.test(f)) : [];
  const used = new Map(media.audio.map(a => [a.key, a]));
  // A sealed phrase is listed once its .dat exists, a plain one once its mp3 does.
  const fits = f => { const a = used.get(f.slice(0, -4)); return !!a && f.endsWith(a.sealed ? '.dat' : '.mp3'); };
  const keys = files.filter(fits).map(f => f.slice(0, -4)).sort();
  const sealed = keys.filter(k => used.get(k).sealed);
  // Recordings no phrase uses any more (text edited) are removed.
  const unused = coursePrefix ? [] : files.filter(f => !used.has(f.slice(0, -4)));
  for (const f of unused) await fs.rm(path.join(AUDIO_DIR, f));
  await fs.writeFile(MANIFEST, `${JSON.stringify({ keys, sealed })}\n`);
  console.log(`✓ audio manifest: ${keys.length} recordings, ${sealed.length} sealed (${unused.length} unused removed)`);
}

// Picture versions: the server caches .webp for a year, so each URL carries a
// hash of the file (?v=…) and a regenerated picture reaches every visitor.
{
  const out = {};
  const names = existsSync(IMG_DIR) ? (await fs.readdir(IMG_DIR)).filter(f => f.endsWith('.webp') && !f.endsWith('-640.webp')).sort() : [];
  for (const f of names) {
    const key = f.slice(0, -5);
    const h = createHash('sha1').update(await fs.readFile(path.join(IMG_DIR, f)));
    if (existsSync(path.join(IMG_DIR, `${key}-640.webp`))) h.update(await fs.readFile(path.join(IMG_DIR, `${key}-640.webp`)));
    out[key] = h.digest('hex').slice(0, 8);
  }
  await fs.writeFile(path.join(root, 'src', 'learn', 'image-versions.json'), `${JSON.stringify(out, null, 0)}
`);
  console.log(`✓ image versions: ${names.length} pictures`);
}

// ── Video (Veo, regional endpoint) ──
if (doVideo) {
  await fs.mkdir(VIDEO_DIR, { recursive: true });
  const regional = new GoogleGenAI({ apiKey: KEY, vertexai: true, httpOptions: { baseUrl: 'https://us-central1-aiplatform.googleapis.com/' } });
  const model = `projects/${PROJECT}/locations/us-central1/publishers/google/models/veo-3.1-fast-generate-001`;
  const videos = JSON.parse(await fs.readFile(path.join(root, 'scripts', 'learn-videos.json'), 'utf8'));
  for (const [name, prompt] of Object.entries(videos)) {
    if (!force && existsSync(path.join(VIDEO_DIR, `${name}.mp4`))) continue;
    console.log(`Video ${name}: generating (a few minutes)…`);
    let op = await regional.models.generateVideos({ model, prompt, config: { numberOfVideos: 1, durationSeconds: 8, aspectRatio: '16:9', generateAudio: false } });
    while (!op.done) { await sleep(10000); op = await regional.operations.getVideosOperation({ operation: op }); }
    const v = op.response?.generatedVideos?.[0]?.video;
    if (!v) { console.warn(`  ✗ ${name}: ${JSON.stringify(op.error || op.response).slice(0, 200)}`); continue; }
    const src = path.join(TMP, `${name}-src.mp4`);
    if (v.videoBytes) await fs.writeFile(src, Buffer.from(v.videoBytes, 'base64'));
    else if (v.uri) { const r = await fetch(v.uri); await fs.writeFile(src, Buffer.from(await r.arrayBuffer())); }
    ffmpeg('-i', src, '-an', '-vf', 'scale=1280:-2', '-c:v', 'libx264', '-preset', 'slow', '-crf', '28', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(VIDEO_DIR, `${name}.mp4`));
    console.log(`✓ video ${name}`);
  }
}

await fs.rm(TMP, { recursive: true, force: true });
