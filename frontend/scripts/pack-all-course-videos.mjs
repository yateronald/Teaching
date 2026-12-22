#!/usr/bin/env node
// Packages the rendered course videos into AES-128 encrypted HLS streams, and
// writes frontend/src/learn/video/courseVideosData.ts: which video each course
// plays and where its parts start (the titles come from the lessons).
//
// Usage:
//   node frontend/scripts/pack-all-course-videos.mjs [--concurrency=2] [--manifest-only] [--force]

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { captionsFile } from './course-captions.mjs';
import { packCourseVideo, probeDuration } from './pack-course-video.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..', '..');

const STUDIO_IDS = [
  'first-steps',
  'numbers-time',
  'everyday-life',
  'travel-french',
  'food-shopping',
  'body-health',
  'town-transport',
  'articles-gender',
  'negation',
  'object-pronouns',
  'reflexive-verbs',
  'adjectives-comparison',
  'relative-pronouns',
  'french-sounds',
  'liaison-intonation',
  'spelling-homophones',
  'small-talk',
  'french-idioms',
  'quebec-french',
  'job-interview',
  'colors-clothes',
  'weather-seasons',
  'jobs-work',
  'feelings-personality',
  'cooking-french',
  'essential-verbs',
  'spelling-accents',
  'spelling-agreement',
  'spelling-verb-endings',
  'survival-dialogues',
  'phone-french',
  'school-parents',
  'opinions-debate',
  'real-life-reading',
  'easy-news',
  'pro-emails',
  'customer-service-french',
  'healthcare-french',
  'delf-b1',
  'tef-speaking',
  'cj-futur-proche',
  'cj-passe-compose',
  'cj-imparfait',
  'cj-passe-recent',
  'cj-plus-que-parfait',
  'cj-futur-anterieur',
  'cj-conditionnel-passe',
  'cj-subjonctif-passe',
  'cj-modes-impersonnels',
  'cj-bilan',
  'cj-passe-simple',
  'cj-subjonctif-imparfait',
  'near-future',
  'recent-past-progressive',
  'g-ir-re-verbs',
  'plus-que-parfait',
  'gerund',
  'gr-past-infinitive-apres',
  'gr-reported-speech-past',
  'past-conditional',
  'futur-anterieur',
  'subjunctive-or-indicative',
  'participles',
  'gr-subjunctive-relatives-superlatives',
  'gr-participle-clauses',
  'gr-conditional-journalistic',
  'passe-simple',
  'g-tense-harmony',
  'gr-conditional-second-form',
  'cj2-er-stem-changers',
  'cj2-boire-voir-croire',
  'cj2-prendre-mettre-family',
  'cj2-reflexives-past-present',
  'cj2-etre-vs-avoir-traps',
  'cj2-modals-across-tenses',
  'cj2-story-past-contrast',
  'cj2-future-choices',
  'cj2-polite-conditional',
  'cj2-subjunctive-irregulars',
  'cj2-regrets-pluperfect',
  'cj2-indre-soudre-uire',
  'cj2-passive-pronominal-tenses',
  'cj2-passe-simple-reading',
  'cj2-rare-defective-verbs',
  'gr2-aspect-trio-tenses',
  'gr2-si-quand-lorsque',
  'gr2-subjunctive-real-talk',
  'gr2-subtleties-mood-c2',
  'time-expressions',
  'countries-cities',
  'partitive-articles',
  'prepositions-place',
  'gr-savoir-connaitre',
  'g-stressed-pronouns',
  'demonstratives',
  'gr-question-words',
  'double-pronouns',
  'gr2-bon-bien-meilleur',
  'quantities',
  'adverbs',
  'tout-tous',
  'passive-voice',
  'reported-speech',
  'demonstrative-pronouns',
  'possessive-pronouns',
  'concession',
  'cause-consequence',
  'complex-relatives',
  'emphasis',
  'fine-points-style',
  'gr-contracted-articles',
  'gr-adjective-position',
  'g-indirect-questions',
];

const EARLIER_SPECS = [
  {
    streamId: 'asking-questions',
    videoDir: 'asking-questions',
    mp4: 'videos/asking-questions/out/lesson-asking-questions.mp4',
    html: 'videos/asking-questions/index.html',
    kind: 'v2',
    courses: ['asking-questions'],
  },
  {
    streamId: 'false-friends',
    videoDir: 'false-friends',
    mp4: 'videos/false-friends/out/lesson-les-faux-amis.mp4',
    html: 'videos/false-friends/index.html',
    kind: 'v2',
    courses: ['false-friends'],
  },
  {
    streamId: 'spoken-french',
    videoDir: 'spoken-french',
    mp4: 'videos/spoken-french/out/lesson-real-spoken-french.mp4',
    html: 'videos/spoken-french/index.html',
    kind: 'v2',
    courses: ['spoken-french'],
  },
  {
    streamId: 'past-tenses',
    videoDir: 'pc-vs-imparfait',
    mp4: 'videos/pc-vs-imparfait/out/lesson-passe-compose-vs-imparfait.mp4',
    html: 'videos/pc-vs-imparfait/index.html',
    kind: 'v2',
    courses: ['past-tenses', 'cj-pc-imparfait'],
  },
  {
    streamId: 'cj-conditionnel',
    videoDir: 'conditionnel',
    mp4: 'videos/conditionnel/out/lesson-le-conditionnel-present.mp4',
    html: 'videos/conditionnel/index.html',
    kind: 'v2',
    courses: ['cj-conditionnel', 'future-conditional'],
  },
  {
    streamId: 'subjunctive',
    videoDir: 'subjonctif',
    mp4: 'videos/subjonctif/out/lesson-le-subjonctif-present.mp4',
    html: 'videos/subjonctif/index.html',
    kind: 'v2',
    courses: ['subjunctive', 'cj-subjonctif'],
  },
  {
    streamId: 'imperative',
    videoDir: 'imperatif',
    mp4: 'videos/imperatif/out/lesson-l-imperatif.mp4',
    html: 'videos/imperatif/index.html',
    kind: 'v2',
    courses: ['imperative', 'cj-imperatif'],
  },
  {
    streamId: 'present-tense',
    videoDir: 'present',
    mp4: 'videos/present/out/lesson-le-present.mp4',
    html: 'videos/present/index.html',
    kind: 'v1',
    courses: ['present-tense', 'cj-present'],
  },
  {
    streamId: 'cj-futur-simple',
    videoDir: 'futur-simple',
    mp4: 'videos/futur-simple/out/lesson-le-futur-simple.mp4',
    html: 'videos/futur-simple/index.html',
    kind: 'v1',
    courses: ['cj-futur-simple'],
  },
  {
    streamId: 'possessives',
    videoDir: 'mon-ton-son',
    mp4: 'videos/mon-ton-son/out/classroom-mon-ton-son.mp4',
    html: 'videos/mon-ton-son/index.html',
    kind: 'short',
    courses: ['possessives'],
  },
];

export const STREAMS = [
  ...STUDIO_IDS.map((id) => ({
    streamId: id,
    videoDir: id,
    mp4: `videos/${id}/out/final.mp4`,
    html: `videos/${id}/index.html`,
    kind: 'studio',
    courses: [id],
  })),
  ...EARLIER_SPECS,
];

/** How many lessons a course has: the video names them by number. */
function countCourseLessons(courseId) {
  const file = path.join(REPO_ROOT, 'frontend', 'src', 'learn', 'content', 'courses', `${courseId}.ts`);
  const txt = fs.readFileSync(file, 'utf8');
  const numbers = new Set([
    ...[...txt.matchAll(/lesson\(\s*(?:C|'[^']+')\s*,\s*(\d+)\s*,/g)].map((m) => Number(m[1])),
    ...[...txt.matchAll(new RegExp(`id:\\s*'${courseId}-(\\d+)'`, 'g'))].map((m) => Number(m[1])),
  ]);
  if (!numbers.size) throw new Error(`Could not find the lessons of ${file}`);
  return Math.max(...numbers);
}

function parseSceneStarts(htmlFile) {
  const html = fs.readFileSync(path.join(REPO_ROOT, htmlFile), 'utf8');
  const map = new Map();
  const rx = /<(?:section|div)\b[^>]*id="([^"]+)"[^>]*class="[^"]*\bclip\b[^"]*"[^>]*data-start="([^"]+)"[^>]*data-duration="([^"]+)"/gi;
  for (const m of html.matchAll(rx)) {
    map.set(m[1], { start: Number(m[2]), duration: Number(m[3]) });
  }
  const rx2 = /<(?:section|div)\b[^>]*class="[^"]*\bclip\b[^"]*"[^>]*id="([^"]+)"[^>]*data-start="([^"]+)"[^>]*data-duration="([^"]+)"/gi;
  for (const m of html.matchAll(rx2)) {
    if (!map.has(m[1])) map.set(m[1], { start: Number(m[2]), duration: Number(m[3]) });
  }
  return map;
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

/** Parts in order: [second it starts, kind, lesson number]. */
function tidyParts(raw, totalSec) {
  const parts = raw
    .map(([start, kind, lesson]) => [round2(Math.max(0, start)), kind, ...(lesson ? [lesson] : [])])
    .sort((a, b) => a[0] - b[0]);
  parts.forEach(([start], i) => {
    const end = i + 1 < parts.length ? parts[i + 1][0] : round2(totalSec);
    if (!(end > start)) throw new Error(`Part ${i + 1} starts at ${start}s and ends at ${end}s`);
  });
  return parts;
}

function buildParts({ stream, courseId, durationSec, lessonCount, scenes }) {
  const at = (id, otherwise) => scenes.get(id)?.start ?? otherwise;
  // A video with more parts than the course has lessons: the last lesson takes the rest.
  const lessonNo = (n) => Math.min(n, lessonCount);

  if (stream.kind === 'studio') {
    // The levelled course `tef-speaking`: its 3 parts teach the levels B1, B2 and C1 (lessons 3 to 5).
    const pick = (n) => (courseId === 'tef-speaking' ? lessonNo(n + 2) : lessonNo(n));
    const found = [1, 2, 3, 4, 5].filter((n) => scenes.has(`ch${n}`));
    const usual = { 1: 45, 2: 110, 3: 175, 4: 225, 5: 270 };
    const practice = at('practice', 245);
    return tidyParts([
      [0, 'intro'],
      ...(found.length ? found : [1, 2, 3]).map((n) => [at(`ch${n}`, usual[n]), 'lesson', pick(n)]),
      [at('dialogue', 215), 'dialogue'],
      [practice, 'practice'],
      [at('summary', Math.max(practice + 10, durationSec - 28)), 'summary'],
    ], durationSec);
  }

  if (stream.kind === 'v2') {
    const found = [1, 2, 3, 4, 5].filter((n) => scenes.has(`ch${n}_div`));
    const lastStart = at(`ch${found.at(-1)}_div`, 60);
    const practice = at('sc_pr_intro', Math.max(durationSec * 0.78, lastStart + 30));
    return tidyParts([
      [0, 'intro'],
      ...found.map((n) => [at(`ch${n}_div`), 'lesson', lessonNo(n)]),
      [practice, 'practice'],
      [at('sc_outro', Math.max(practice + 15, durationSec - 30)), 'summary'],
    ], durationSec);
  }

  if (stream.kind === 'v1') {
    const second = at('x0', round2(durationSec * 0.34));
    return tidyParts([
      [0, 'intro'],
      [at('b1a', round2(durationSec * 0.22)), 'lesson', 1],
      [second, 'lesson', lessonNo(2)],
      [(second + durationSec) / 2, 'lesson', lessonNo(3)],
    ], durationSec);
  }

  // short (`mon-ton-son` → `possessives`)
  return tidyParts([
    [0, 'intro'],
    [durationSec * 0.28, 'lesson', 1],
    [durationSec * 0.72, 'practice'],
  ], durationSec);
}

async function runPool(items, concurrency, workerFn) {
  let idx = 0;
  async function worker() {
    while (idx < items.length) {
      const i = idx++;
      await workerFn(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, () => worker()));
}

async function main() {
  const args = process.argv.slice(2);
  const manifestOnly = args.includes('--manifest-only');
  const force = args.includes('--force');
  const concArg = args.find((a) => a.startsWith('--concurrency='));
  const concurrency = concArg ? Math.max(1, Math.min(4, Number(concArg.split('=')[1]) || 2)) : 2;

  console.log(`▸ Processing ${STREAMS.length} video streams (concurrency=${concurrency})...`);

  const durations = new Map();
  let completed = 0;

  if (!manifestOnly) {
    await runPool(STREAMS, concurrency, async (stream) => {
      const res = await packCourseVideo({
        streamId: stream.streamId,
        videoFile: stream.mp4,
        htmlFile: stream.html,
        force,
        quiet: true,
      });
      durations.set(stream.streamId, res.durationSec);
      completed++;
      console.log(`  [${String(completed).padStart(2, '0')}/${STREAMS.length}] ${stream.streamId.padEnd(26)} | ${res.encoder.padEnd(10)} | ${res.segments} .ts | ${res.durationSec.toFixed(1)}s`);
    });
  } else {
    for (const stream of STREAMS) {
      const dur = await probeDuration(path.join(REPO_ROOT, stream.mp4));
      durations.set(stream.streamId, dur);
    }
  }

  // Check every stream, then list the courses
  const manifest = {};
  let totalHlsBytes = 0;
  let totalSegs = 0;

  for (const stream of STREAMS) {
    const keyFile = path.join(REPO_ROOT, 'backend', 'private', 'course-videos', `${stream.streamId}.key`);
    const outDir = path.join(REPO_ROOT, 'frontend', 'public', 'learn', 'video', 'hls', stream.streamId);
    if (!fs.existsSync(keyFile) || fs.statSync(keyFile).size !== 16) {
      throw new Error(`Security check failed: missing/invalid 16-byte key for ${stream.streamId}`);
    }
    const files = fs.readdirSync(outDir);
    if (files.some((f) => /\.(mp4|key)$/i.test(f))) {
      throw new Error(`Security check failed: raw .mp4 or .key found inside ${outDir}`);
    }
    if (!files.includes('index.m3u8') || !files.includes('poster.jpg')) {
      throw new Error(`Incomplete HLS directory for ${stream.streamId}`);
    }
    if (files.some((f) => /\.vtt$/i.test(f)) || !fs.existsSync(captionsFile(stream.streamId))) {
      throw new Error(`Captions of ${stream.streamId}: they belong in ${captionsFile(stream.streamId)}, not in the public folder`);
    }
    const segs = files.filter((f) => /^seg_\d+\.ts$/i.test(f));
    if (!segs.length) throw new Error(`No .ts segments in ${outDir}`);
    totalSegs += segs.length;
    for (const f of files) totalHlsBytes += fs.statSync(path.join(outDir, f)).size;

    const durationSec = round2(durations.get(stream.streamId) || 0);
    const scenes = parseSceneStarts(stream.html);

    for (const courseId of stream.courses) {
      manifest[courseId] = {
        ...(courseId !== stream.streamId ? { s: stream.streamId } : {}),
        d: durationSec,
        p: buildParts({ stream, courseId, durationSec, lessonCount: countCourseLessons(courseId), scenes }),
      };
    }
  }

  const outTsPath = path.join(REPO_ROOT, 'frontend', 'src', 'learn', 'video', 'courseVideosData.ts');
  fs.writeFileSync(outTsPath, [
    '// Written by frontend/scripts/pack-all-course-videos.mjs: do not edit by hand.',
    "import type { VideoEntry } from './courseVideos';",
    '',
    'export const COURSE_VIDEOS_DATA: Record<string, VideoEntry> = {',
    ...Object.entries(manifest).map(([id, entry]) => `  '${id}': ${JSON.stringify(entry)},`),
    '};',
    '',
  ].join('\n'), 'utf8');

  const gb = (totalHlsBytes / 1073741824).toFixed(2);
  console.log(`\n✓ Packaged ${STREAMS.length} protected streams (${totalSegs} .ts segments, ${(totalHlsBytes / 1048576).toFixed(1)} MB / ${gb} GiB).`);
  console.log(`✓ Generated ${outTsPath} covering ${Object.keys(manifest).length} courses with 0 errors.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error('✗ pack-all-course-videos failed:', err.message);
    process.exit(1);
  });
}
