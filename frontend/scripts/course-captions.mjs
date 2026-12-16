#!/usr/bin/env node
// The subtitles (CC) of the course videos: backend/data/course-captions/<id>.vtt.
//
// The words come from the script of each voice line (spec.mjs or parts.mjs), and
// the times from timing.json: the moments where the voice speaks, between two
// silences. timing.json also has a text for each moment, written by a speech
// model, but it is only a hint: in long lines the model often starts the sentence
// again from the beginning. So the script is laid over the moments in order, once,
// using the length of the words, the punctuation and that hint where it agrees.
//
// Every voice line gets subtitles, the dialogue and the speaking practice too.
// This never touches the video, its segments or its key.
//
// Usage:
//   node frontend/scripts/course-captions.mjs [--check] [id …]
//   --check  writes nothing: says what would change.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const VIDEOS = path.join(REPO_ROOT, 'videos');

/** The captions of a video: kept by the server, never in the public folder. */
export const captionsFile = (streamId) => path.join(REPO_ROOT, 'backend', 'data', 'course-captions', `${streamId}.vtt`);

// ── The script over the silences ───────────────────────────────────────────

const bare = (word) => word.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/œ/g, 'oe').replace(/[^a-z0-9]/g, '');

/** Syllables heard, about: the groups of vowels, without a silent ending. */
const syllables = (key) => (/^\d+$/.test(key) ? key.length * 1.7 : Math.max(1, (key.replace(key.length > 3 ? /e?s?$/ : /$^/, '').match(/[aeiouy]+/g) ?? []).length));

/** The words of a script line, each with the punctuation that follows it and the time it takes to say. */
export function scriptWords(text) {
  const words = [];
  for (const piece of text.replace(/\s+/g, ' ').trim().split(' ')) {
    // « — », « ? », « : » alone (French spacing) belong to the word before.
    if (!bare(piece) && words.length) words[words.length - 1].t += ` ${piece}`;
    else words.push({ t: piece });
  }
  for (const w of words) {
    const end = w.t.replace(/[»”"')\]]+$/g, '').trim();
    w.key = bare(w.t);
    w.pause = /[.!?…]$/.test(end) ? 3 : /[:;—–]$/.test(end) ? 2 : /,$/.test(end) ? 1 : 0;
    // Measured on the voice lines of the videos (least squares over 7,000 moments).
    w.len = 0.046 + 0.043 * syllables(w.key) + 0.043 * w.key.length - (w.key.length <= 2 ? 0.032 : 0)
      + (/[A-ZÀ-Ý]{3}/.test(w.t) ? 0.175 : 0) + 0.27 * (w.t.match(/\d/g) ?? []).length;
  }
  return words;
}

const START = 0.18; // what a moment of speech adds to its words
const MAX_WORDS = 34;

// How often the voice stops after a word, by its punctuation (none, comma, colon or dash, end of sentence), and for how long.
const STOPS = [0.11, 0.8, 0.97, 0.98];
const GAP_STEPS = [0.2, 0.3, 0.45, 0.65, 1];
const GAPS = [
  [0.257, 0.319, 0.239, 0.119, 0.057, 0.009],
  [0.112, 0.226, 0.317, 0.244, 0.096, 0.01],
  [0.06, 0.126, 0.204, 0.289, 0.278, 0.042],
  [0.067, 0.106, 0.193, 0.282, 0.284, 0.068],
];
const gapStep = (gap) => { const i = GAP_STEPS.findIndex((s) => gap < s); return i < 0 ? GAP_STEPS.length : i; };
const stopCost = (pause, gap) => -Math.log(STOPS[pause] * GAPS[pause][gapStep(gap)]);
const goOnCost = STOPS.map((p) => -Math.log(1 - p));
/** How unlikely it is that words of `want` seconds take `dur` seconds. */
const lengthCost = (want, dur) => {
  const s = 0.1 + 0.17 * want;
  return Math.log(s) + 3.5 * Math.log(1 + (want - dur) ** 2 / (3.4 * s * s));
};

const partsOf = (text) => text.split(/[\s’'-]+/).map(bare).filter(Boolean);

/**
 * For each moment of speech, the index after its last word. A moment may have
 * no word (a breath).
 */
export function align(words, chunks, useHint = true) {
  const n = words.length;
  const m = chunks.length;
  const sum = [0];
  for (const w of words) sum.push(sum.at(-1) + w.len);
  const speech = chunks.reduce((s, c) => s + (c.b - c.a), 0);
  // Each line is said faster or slower than the others.
  const pace = Math.min(1.6, Math.max(0.7, (speech - START * m * 0.9) / sum[n]));
  const goOn = [0];
  for (const w of words) goOn.push(goOn.at(-1) + goOnCost[w.pause]);
  const keys = words.map((w) => partsOf(w.t));
  const hints = chunks.map((c) => {
    if (!useHint || !c.t || c.t === '?') return { keys: [], trust: 0 };
    // A long sentence in half a second: the model invented it.
    const want = START + pace * scriptWords(c.t).reduce((s, w) => s + w.len, 0);
    const off = (want - (c.b - c.a)) / (0.2 + 0.3 * Math.min(want, c.b - c.a));
    return { keys: partsOf(c.t), trust: 6 / (1 + off ** 4) };
  });

  let cost = new Float64Array(n + 1).fill(Infinity);
  cost[0] = 0;
  const from = [];
  for (let j = 0; j < m; j++) {
    const dur = chunks[j].b - chunks[j].a;
    const gap = j + 1 < m ? chunks[j + 1].a - chunks[j].b : 0;
    const { keys: hint, trust } = hints[j];
    const next = new Float64Array(n + 1).fill(Infinity);
    const back = new Int32Array(n + 1).fill(-1);
    for (let k = 0; k <= n; k++) {
      if (cost[k] === Infinity) continue;
      let row = new Uint16Array(hint.length + 1);
      let size = 0;
      for (let i = k; i <= Math.min(n, k + MAX_WORDS); i++) {
        if (i > k && trust > 0.05) {
          // The words shared with the hint, in order (longest common subsequence).
          for (const key of keys[i - 1]) {
            size++;
            const fresh = new Uint16Array(hint.length + 1);
            for (let h = 1; h <= hint.length; h++) fresh[h] = hint[h - 1] === key ? row[h - 1] + 1 : Math.max(row[h], fresh[h - 1]);
            row = fresh;
          }
        }
        let c;
        if (i === k) c = 3.2 + dur * 9;
        else {
          c = lengthCost(START + pace * (sum[i] - sum[k]), dur) + goOn[i - 1] - goOn[k];
          if (j + 1 < m) c += stopCost(words[i - 1].pause, gap);
          if (trust > 0.05) c -= trust * ((2 * row[hint.length]) / (hint.length + size)) ** 2;
        }
        const total = cost[k] + c;
        if (total < next[i]) { next[i] = total; back[i] = k; }
      }
    }
    cost = next;
    from.push(back);
  }
  if (cost[n] === Infinity) return null;
  const ends = new Array(m);
  let at = n;
  for (let j = m - 1; j >= 0; j--) { ends[j] = at; at = from[j][at]; }
  return ends;
}

/** The moments of a voice line with the words really said in them. */
export function trueChunks(text, chunks) {
  const words = scriptWords(text);
  const ends = align(words, chunks);
  if (!ends) return null;
  return chunks.map((c, j) => ({ a: c.a, b: c.b, t: words.slice(j ? ends[j - 1] : 0, ends[j]).map((w) => w.t).join(' ') }));
}

// ── From the voice lines to the subtitles ──────────────────────────────────

/** In a drill the teacher says « nous plus partager »: shown as « nous + partager ». Not « plus tard », « plus d'eau ». */
const DRILL_PLUS = / plus (?=(?:verb|(?:se )?[\p{L}]+(?:er|ir|re))(?![\p{L}]))/gu;

function tidy(text, id) {
  return (/^pr_q/.test(id) ? text.replace(DRILL_PLUS, ' + ') : text)
    .replace(/([.!?:;,…»”])\s*[—–](?=\s|$)/g, '$1')
    .replace(/\s+[—–]\s+/g, ', ')
    .replace(/\s*[—–]$/g, '')
    .replace(/'/g, '’')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Cues of one or two lines, long enough to be read. */
export function cuesOf(id, start, text, chunks) {
  const said = trueChunks(text, chunks);
  if (!said) return null;
  const cues = [];
  for (const c of said) {
    const last = cues.at(-1);
    if (!c.t) { if (last) last.b = c.b; continue; }
    const closed = last && /[.!?…]["”»)]*$/.test(last.t);
    const joined = last ? last.t.length + 1 + c.t.length : 0;
    if (last && ((c.b - last.a <= (closed ? 3.2 : 4.6) && joined <= 84) || (last.b - last.a < 1 && joined <= 96))) {
      last.b = c.b;
      last.t = `${last.t} ${c.t}`;
    } else cues.push({ a: c.a, b: c.b, t: c.t });
  }
  // A long moment without a silence: cut where the sentence breathes.
  const short = cues.flatMap((c) => split(c));
  return short.map((c, i) => {
    const after = short[i + 1];
    const read = c.a + 0.6 + 0.28 * c.t.split(' ').length;
    const end = Math.max(c.b + 0.15, read);
    return { a: start + Math.max(0, c.a - 0.03), b: start + (after ? Math.min(end, after.a - 0.03) : Math.min(end, c.b + 0.7)), t: tidy(c.t, id) };
  }).filter((c) => c.t && c.b > c.a);
}

function split(cue) {
  if (cue.t.length <= 92) return [cue];
  const words = scriptWords(cue.t);
  const total = words.reduce((s, w) => s + w.len, 0);
  let best = null;
  let done = 0;
  words.slice(0, -1).forEach((w, i) => {
    done += w.len;
    const score = Math.abs(done / total - 0.5) - w.pause * 0.1;
    if (!best || score < best.score) best = { score, i, share: done / total };
  });
  const mid = cue.a + (cue.b - cue.a) * best.share;
  const text = (from, to) => words.slice(from, to).map((w) => w.t).join(' ');
  return [...split({ a: cue.a, b: mid, t: text(0, best.i + 1) }), ...split({ a: mid, b: cue.b, t: text(best.i + 1) })];
}

const vttTime = (sec) => {
  const ms = Math.round(Math.max(0, sec) * 1000);
  const two = (v) => String(Math.floor(v)).padStart(2, '0');
  return `${two(ms / 3600000)}:${two((ms % 3600000) / 60000)}:${two((ms % 60000) / 1000)}.${String(ms % 1000).padStart(3, '0')}`;
};

export const toVtt = (cues) => ['WEBVTT', '', ...cues.flatMap((c, i) => [String(i + 1), `${vttTime(c.a)} --> ${vttTime(c.b)}`, c.t, ''])].join('\n');

/**
 * The script of every voice line of a video: { id: text }. The three oldest
 * videos only have it in make-voice.mjs (which starts a recording when it is
 * imported, so it is read as text) and have subtitles written by hand.
 */
export async function scriptOf(videoDir) {
  const dir = path.resolve(VIDEOS, videoDir);
  for (const [file, pick] of [['spec.mjs', (m) => m.SPEC.parts], ['parts.mjs', (m) => m.PARTS]]) {
    const at = path.join(dir, file);
    if (!fs.existsSync(at)) continue;
    const parts = pick(await import(pathToFileURL(at).href));
    return { lines: Object.fromEntries(Object.entries(parts).map(([id, p]) => [id, typeof p === 'string' ? p : p.text])), byHand: false };
  }
  const voice = fs.readFileSync(path.join(dir, 'make-voice.mjs'), 'utf8');
  const lines = Object.fromEntries([...voice.matchAll(/^ {2}([a-z]\w*): '((?:[^'\\]|\\.)*)',$/gm)].map((m) => [m[1], m[2].replace(/\\(.)/g, '$1')]));
  if (!Object.keys(lines).length) throw new Error(`${videoDir}: no script found`);
  return { lines, byHand: true };
}

const plainText = (html) => html
  .replace(/<[^>]+>/g, '')
  .replace(/&nbsp;/gi, ' ').replace(/&lt;/gi, '<').replace(/&gt;/gi, '>').replace(/&quot;/gi, '"').replace(/&(?:apos|rsquo|#0?39);/gi, '\u2019').replace(/&amp;/gi, '&')
  .replace(/\s+/g, ' ').trim();

/**
 * The videos made with videos/_atelier come with their own subtitles: each voice
 * line is a recording of its own, so the times are exact and nothing is guessed.
 */
function ownCaptions(videoDir) {
  const file = path.resolve(VIDEOS, videoDir, 'captions.vtt');
  if (!fs.existsSync(file) || fs.existsSync(path.resolve(VIDEOS, videoDir, 'timing.json'))) return null;
  const sec = (t) => t.split(':').reduce((sum, n) => sum * 60 + Number(n), 0);
  const cues = [...fs.readFileSync(file, 'utf8').replace(/\r/g, '').matchAll(/^([\d:.]+) --> ([\d:.]+)\n([\s\S]*?)(?:\n\n|\s*$(?![\s\S]))/gm)]
    .map((m) => ({ a: sec(m[1]), b: sec(m[2]), t: m[3].trim() }));
  if (!cues.length) throw new Error(`${videoDir}: captions.vtt is empty`);
  return cues;
}

/** All the subtitles of a video. */
export async function buildCaptions(videoDir) {
  const own = ownCaptions(videoDir);
  if (own) return own;
  const { lines, byHand } = await scriptOf(videoDir);
  const html = fs.readFileSync(path.resolve(VIDEOS, videoDir, 'index.html'), 'utf8');
  const timing = JSON.parse(fs.readFileSync(path.resolve(VIDEOS, videoDir, 'timing.json'), 'utf8'));
  const voices = [...html.matchAll(/<audio\b[^>]*\bid="v-([^"]+)"[^>]*\bdata-start="([^"]+)"[^>]*\bdata-duration="([^"]+)"/g)]
    .map((m) => ({ id: m[1], a: Number(m[2]), b: Number(m[2]) + Number(m[3]) }));
  // The small subtitles inside the picture.
  const drawn = [...html.matchAll(/<div\b[^>]*class="[^"]*\bclip\s+cap\b[^"]*"[^>]*data-start="([^"]+)"[^>]*data-duration="([^"]+)"[^>]*>([\s\S]*?)<\/div>/gi)]
    .map((m) => ({ a: Number(m[1]), b: Number(m[1]) + Number(m[2]), t: tidy(plainText(m[3]), '') }))
    .filter((c) => c.t && c.b > c.a);
  const during = (v) => drawn.filter((c) => (c.a + c.b) / 2 > v.a - 0.3 && (c.a + c.b) / 2 < v.b + 0.3);

  const cues = [];
  for (const v of voices) {
    if (byHand && during(v).length) { cues.push(...during(v)); continue; }
    if (!lines[v.id] || !timing[v.id]?.chunks?.length) throw new Error(`${videoDir}: voice line « ${v.id} » has no script or no timing`);
    const own = cuesOf(v.id, v.a, lines[v.id], timing[v.id].chunks);
    if (!own) throw new Error(`${videoDir}: could not place the words of « ${v.id} »`);
    cues.push(...own);
  }
  // A presenter filmed with sound has no voice line: the subtitles of the picture are kept there.
  cues.push(...drawn.filter((c) => !voices.some((v) => during(v).includes(c))));
  cues.sort((x, y) => x.a - y.a);
  cues.forEach((c, i) => { if (cues[i + 1]) c.b = Math.min(c.b, cues[i + 1].a - 0.02); });
  return cues.filter((c) => c.b - c.a > 0.1);
}

export async function writeCaptions(streamId, videoDir) {
  const cues = await buildCaptions(videoDir);
  fs.mkdirSync(path.dirname(captionsFile(streamId)), { recursive: true });
  fs.writeFileSync(captionsFile(streamId), toVtt(cues), 'utf8');
  return cues;
}

// ── Run on its own: write the subtitles again, without packing the videos ───

async function main() {
  const { STREAMS } = await import('./pack-all-course-videos.mjs');
  const args = process.argv.slice(2);
  const check = args.includes('--check');
  const only = args.filter((x) => !x.startsWith('--'));
  let changed = 0;
  for (const s of STREAMS) {
    if (only.length && !only.includes(s.streamId)) continue;
    const cues = await buildCaptions(s.videoDir);
    const file = captionsFile(s.streamId);
    const before = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
    const gap = cues.reduce((g, c, i) => Math.max(g, c.a - (cues[i - 1]?.b ?? 0)), 0);
    if (before !== toVtt(cues)) changed++;
    if (!check) await writeCaptions(s.streamId, s.videoDir);
    console.log(`${s.streamId.padEnd(40)} ${String(cues.length).padStart(4)} subtitles (before ${(before.match(/-->/g) ?? []).length}), longest silence ${gap.toFixed(1)}s`);
  }
  console.log(`${check ? 'Would change' : 'Wrote'} ${changed} files.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => { console.error('✗ course-captions failed:', err.message); process.exit(1); });
}
