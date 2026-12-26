// The voices of the exam series: one line at a time, kept in .cache/exams/ so that nothing is
// ever paid twice, asked for slowly (the Google project was suspended once for its volume).
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { ROOT } from './lib.mjs';

const req = createRequire(path.join(ROOT, '..', 'backend', 'package.json'));
req('dotenv').config({ path: path.join(ROOT, '..', 'backend', '.env'), quiet: true });
const { GoogleGenAI } = req('@google/genai');
export const ai = new GoogleGenAI({ apiKey: process.env.VERTEX_API_KEY || process.env.Google_cloud_key, vertexai: true, httpOptions: { timeout: 120000 } });

export const CACHE = path.join(ROOT, '.cache', 'exams');
export const RATE = 24000;
const MODEL = 'gemini-3.8-flash-tts';
const sleep = ms => new Promise(r => setTimeout(r, ms));

const GAP = Number(process.env.LEARN_MEDIA_GAP_MS || 1200);
let slot = 0;
async function turn() { const at = Math.max(Date.now(), slot); slot = at + GAP; if (at > Date.now()) await sleep(at - Date.now()); }
export async function ask(fn, tries = 5) {
  for (let t = 1; ; t++) {
    await turn();
    try { return await fn(); } catch (e) {
      const m = String(e.message || e);
      // Refused: the whole run stops at once instead of insisting.
      if (/403|PERMISSION_DENIED|terms of use/i.test(m)) { console.error(`✗ stopped: ${m.slice(0, 200)}`); process.exit(2); }
      if (t >= tries) throw e;
      await sleep(/429|RESOURCE_EXHAUSTED/i.test(m) ? 30000 * t : 2000 * t * t);
    }
  }
}

function pcmFrom(buf) {
  if (buf.length < 44 || buf.toString('ascii', 0, 4) !== 'RIFF') return buf;
  for (let off = 12; off + 8 <= buf.length;) {
    const id = buf.toString('ascii', off, off + 4), len = buf.readUInt32LE(off + 4);
    if (id === 'data') return buf.subarray(off + 8, off + 8 + len);
    off += 8 + len + (len % 2);
  }
  return buf.subarray(44);
}

const W = RATE / 200; // 5 ms
const level = (s, a, n = W) => { let e = 0; for (let i = a; i < a + n && i < s.length; i++) e += (s[i] / 32768) ** 2; return 10 * Math.log10(e / n + 1e-12); };
/**
 * A recording without what the model leaves around it: a click in the first milliseconds and
 * about 0.17 s of loud noise at the very end, after a silence. What stays starts and ends on the voice.
 */
export function clean(pcm) {
  const s = new Int16Array(pcm.buffer.slice(pcm.byteOffset, pcm.byteOffset + pcm.length - (pcm.length % 2)));
  // The end noise: loud again in the last 260 ms, after at least 40 ms of silence.
  let end = s.length;
  let g = Math.max(0, s.length - Math.round(0.26 * RATE));
  while (g + W <= s.length && level(s, g) < -30) g += W;
  let hush = 0;
  for (let k = g - W; k >= 0 && level(s, k) < -38; k -= W) hush++;
  const noise = g + W <= s.length && (s.length - g) / RATE < 0.215 && hush * 5 >= 40;
  if (noise) end = g;
  let a = Math.round(0.03 * RATE);
  while (a + W < end && level(s, a) < -42) a += W;
  let b = end - W;
  while (b > a && level(s, b) < -46) b -= W;
  a = Math.max(Math.round(0.03 * RATE), a - Math.round(0.03 * RATE));
  b = Math.min(end, b + Math.round(0.09 * RATE));
  const out = s.slice(a, b);
  const fade = Math.round(0.012 * RATE);
  for (let i = 0; i < fade && i < out.length; i++) { out[i] = Math.round(out[i] * (i / fade)); out[out.length - 1 - i] = Math.round(out[out.length - 1 - i] * (i / fade)); }
  return { samples: out, noise };
}

/** What the voices have cost since the start of the run. */
export const spent = { calls: 0, seconds: 0, input: 0, output: 0 };
/** A line said by a Google voice: samples at 24 kHz, from the cache when it was already recorded. */
export async function say(text, voice, { fresh = false } = {}) {
  const key = createHash('sha256').update(`${MODEL}|${voice}|${text}`).digest('hex').slice(0, 32);
  const file = path.join(CACHE, `${key}.pcm`);
  if (fresh || !fs.existsSync(file)) {
    const res = await ask(async () => {
      const r = await ai.models.generateContent({
        model: MODEL,
        contents: [{ role: 'user', parts: [{ text }] }],
        config: { responseModalities: ['AUDIO'], speechConfig: { languageCode: 'fr-FR', voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } } },
      });
      if (!r.candidates?.[0]?.content?.parts?.some(p => p.inlineData)) throw new Error('no audio returned');
      return r;
    });
    spent.calls++;
    spent.input += res.usageMetadata?.promptTokenCount ?? 0;
    spent.output += res.usageMetadata?.candidatesTokenCount ?? 0;
    const data = res.candidates[0].content.parts.find(p => p.inlineData).inlineData;
    const pcm = pcmFrom(Buffer.from(data.data, 'base64'));
    spent.seconds += pcm.length / 2 / RATE;
    fs.mkdirSync(CACHE, { recursive: true });
    fs.writeFileSync(file, pcm);
  }
  const { samples, noise } = clean(fs.readFileSync(file));
  return { samples, noise, file };
}

/** 16-bit mono wave file. */
export function wav(samples) {
  const head = Buffer.alloc(44), body = Buffer.from(samples.buffer, samples.byteOffset, samples.length * 2);
  head.write('RIFF', 0); head.writeUInt32LE(36 + body.length, 4); head.write('WAVEfmt ', 8); head.writeUInt32LE(16, 16); head.writeUInt16LE(1, 20); head.writeUInt16LE(1, 22);
  head.writeUInt32LE(RATE, 24); head.writeUInt32LE(RATE * 2, 28); head.writeUInt16LE(2, 32); head.writeUInt16LE(16, 34); head.write('data', 36); head.writeUInt32LE(body.length, 40);
  return Buffer.concat([head, body]);
}
