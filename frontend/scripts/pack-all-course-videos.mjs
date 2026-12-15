#!/usr/bin/env node
// Packages all 50 rendered course videos into AES-128 encrypted HLS streams
// and generates frontend/src/learn/video/courseVideosData.ts mapping all 55 matching courses.
//
// Usage:
//   node frontend/scripts/pack-all-course-videos.mjs [--concurrency=2] [--manifest-only] [--force]

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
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

const STREAMS = [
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

function extractCourseLessons(courseId) {
  const file = path.join(REPO_ROOT, 'frontend', 'src', 'learn', 'content', 'courses', `${courseId}.ts`);
  const txt = fs.readFileSync(file, 'utf8');
  const out = [];
  if (txt.includes("from '../dsl'") || txt.includes('lesson(')) {
    const rx = /lesson\(\s*C\s*,\s*(\d+)\s*,\s*\[[^\]]+\]\s*,\s*b\(\s*'((?:\\'|[^'])*)'\s*,\s*'((?:\\'|[^'])*)'\s*\)\s*,\s*b\(\s*'((?:\\'|[^'])*)'\s*,\s*'((?:\\'|[^'])*)'\s*\)/g;
    for (const m of txt.matchAll(rx)) {
      out.push({
        id: `${courseId}-${m[1]}`,
        title: { en: m[2].replace(/\\'/g, "'"), fr: m[3].replace(/\\'/g, "'") },
        subtitle: { en: m[4].replace(/\\'/g, "'"), fr: m[5].replace(/\\'/g, "'") },
      });
    }
  }
  if (!out.length) {
    const rx = /\{\s*id:\s*'([a-z0-9-]+)'[\s\S]{0,300}?title:\s*b\(\s*'((?:\\'|[^'])*)'\s*,\s*'((?:\\'|[^'])*)'\s*\)\s*,\s*summary:\s*b\(\s*'((?:\\'|[^'])*)'\s*,\s*'((?:\\'|[^'])*)'\s*\)/g;
    for (const m of txt.matchAll(rx)) {
      out.push({
        id: m[1],
        title: { en: m[2].replace(/\\'/g, "'"), fr: m[3].replace(/\\'/g, "'") },
        subtitle: { en: m[4].replace(/\\'/g, "'"), fr: m[5].replace(/\\'/g, "'") },
      });
    }
  }
  if (!out.length) throw new Error(`Could not extract lessons from ${file}`);
  return out;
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

function formatDurationLabel(sec) {
  const whole = Math.max(1, Math.round(sec));
  const m = Math.floor(whole / 60);
  const s = whole % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

function normalizeChapters(rawChapters, totalSec) {
  const sorted = rawChapters
    .map((c) => ({ ...c, startSec: round2(Math.max(0, c.startSec)) }))
    .sort((a, b) => a.startSec - b.startSec);

  return sorted.map((c, i) => {
    const nextStart = i + 1 < sorted.length ? sorted[i + 1].startSec : round2(totalSec);
    const endSec = round2(Math.max(c.startSec + 0.5, nextStart));
    return { ...c, endSec };
  });
}

function lessonSlice(lessons, idx) {
  return lessons[Math.min(idx, lessons.length - 1)];
}

function buildChaptersForCourse({ stream, courseId, durationSec, lessons, scenes }) {
  if (stream.kind === 'studio') {
    // Ladder course `tef-speaking` maps its 3 core exam modules (A -> B -> C1/C2) to levels B1/B2/C1
    const lessonPick = (n) => {
      if (courseId === 'tef-speaking') {
        const targetIdx = Math.min(lessons.length - 1, n + 1); // 1->idx 2 (B1), 2->idx 3 (B2), 3->idx 4 (C1)
        return lessons[targetIdx];
      }
      return lessonSlice(lessons, n - 1);
    };
    const l1 = lessonPick(1);
    const l2 = lessonPick(2);
    const l3 = lessonPick(3);

    const ch1 = scenes.get('ch1')?.start ?? 45;
    const ch2 = scenes.get('ch2')?.start ?? 110;
    const ch3 = scenes.get('ch3')?.start ?? 175;
    const dlg = scenes.get('dialogue')?.start ?? 215;
    const pr = scenes.get('practice')?.start ?? 245;
    const sum = scenes.get('summary')?.start ?? Math.max(pr + 10, durationSec - 28);

    return normalizeChapters([
      {
        id: 'intro',
        startSec: 0,
        kind: 'intro',
        title: { en: 'Welcome & Course Roadmap', fr: 'Bienvenue et plan du cours' },
        subtitle: { en: 'Overview of the lessons and practice goals', fr: 'Aperçu des leçons et des objectifs' },
      },
      {
        id: 'lesson-1',
        startSec: ch1,
        kind: 'lesson',
        lessonId: l1.id,
        lessonNum: 1,
        title: { en: `Lesson 1 · ${l1.title.en}`, fr: `Leçon 1 · ${l1.title.fr}` },
        subtitle: l1.subtitle,
      },
      {
        id: 'lesson-2',
        startSec: ch2,
        kind: 'lesson',
        lessonId: l2.id,
        lessonNum: 2,
        title: { en: `Lesson 2 · ${l2.title.en}`, fr: `Leçon 2 · ${l2.title.fr}` },
        subtitle: l2.subtitle,
      },
      {
        id: 'lesson-3',
        startSec: ch3,
        kind: 'lesson',
        lessonId: l3.id,
        lessonNum: 3,
        title: { en: `Lesson 3 · ${l3.title.en}`, fr: `Leçon 3 · ${l3.title.fr}` },
        subtitle: l3.subtitle,
      },
      {
        id: 'dialogue',
        startSec: dlg,
        kind: 'dialogue',
        title: { en: 'Real-Life Dialogue', fr: 'Dialogue en situation réelle' },
        subtitle: { en: 'Hear the core patterns in natural speech', fr: 'Écoutez les structures en contexte réel' },
      },
      {
        id: 'practice',
        startSec: pr,
        kind: 'practice',
        title: { en: 'Guided Spoken Drills', fr: 'Exercices oraux guidés' },
        subtitle: { en: '3-second active recall speaking prompts', fr: 'Répétition active chronométrée en 3 secondes' },
      },
      {
        id: 'summary',
        startSec: sum,
        kind: 'summary',
        title: { en: 'Course Summary & Key Takeaways', fr: 'Résumé du cours et points clés' },
        subtitle: { en: 'Recap before taking your 10-question quiz', fr: 'Bilan avant le quiz final de 10 questions' },
      },
    ], durationSec);
  }

  if (stream.kind === 'v2') {
    const chDivs = [1, 2, 3, 4, 5]
      .map((n) => ({ n, scene: scenes.get(`ch${n}_div`) }))
      .filter((x) => Boolean(x.scene));

    const pr = scenes.get('sc_pr_intro')?.start ?? Math.max(durationSec * 0.78, (chDivs.at(-1)?.scene.start || 60) + 30);
    const sum = scenes.get('sc_outro')?.start ?? Math.max(pr + 15, durationSec - 30);

    const list = [
      {
        id: 'intro',
        startSec: 0,
        kind: 'intro',
        title: { en: 'Welcome & Course Roadmap', fr: 'Bienvenue et plan du cours' },
        subtitle: { en: 'How every part of this lesson fits together', fr: 'Comment chaque étape du cours s’articule' },
      },
    ];

    for (const { n, scene } of chDivs) {
      const targetLesson = lessonSlice(lessons, n - 1);
      list.push({
        id: `lesson-${n}`,
        startSec: scene.start,
        kind: 'lesson',
        lessonId: targetLesson.id,
        lessonNum: n,
        title: { en: `Part ${n} · ${targetLesson.title.en}`, fr: `Partie ${n} · ${targetLesson.title.fr}` },
        subtitle: targetLesson.subtitle,
      });
    }

    list.push(
      {
        id: 'practice',
        startSec: pr,
        kind: 'practice',
        title: { en: 'Guided Spoken Drills', fr: 'Exercices oraux guidés' },
        subtitle: { en: 'Active recall speaking check before the quiz', fr: 'Entraînement oral rapide avant le quiz' },
      },
      {
        id: 'summary',
        startSec: sum,
        kind: 'summary',
        title: { en: 'Course Summary & Key Takeaways', fr: 'Résumé du cours et points clés' },
        subtitle: { en: 'Final recap before testing yourself', fr: 'Bilan final avant votre évaluation' },
      }
    );

    return normalizeChapters(list, durationSec);
  }

  if (stream.kind === 'v1') {
    const b1a = scenes.get('b1a')?.start ?? round2(durationSec * 0.22);
    const x0 = scenes.get('x0')?.start ?? round2(durationSec * 0.34);
    const mid = round2((x0 + durationSec) / 2);
    const l1 = lessonSlice(lessons, 0);
    const l2 = lessonSlice(lessons, 1);
    const l3 = lessonSlice(lessons, 2);

    return normalizeChapters([
      {
        id: 'intro',
        startSec: 0,
        kind: 'intro',
        title: { en: 'Overview & Core Mechanics', fr: 'Vue d’ensemble et mécanisme' },
        subtitle: { en: 'Concept introduction and formation rules', fr: 'Présentation du principe et règles de base' },
      },
      {
        id: 'lesson-1',
        startSec: b1a,
        kind: 'lesson',
        lessonId: l1.id,
        lessonNum: 1,
        title: { en: `Lesson 1 · ${l1.title.en}`, fr: `Leçon 1 · ${l1.title.fr}` },
        subtitle: l1.subtitle,
      },
      {
        id: 'lesson-2',
        startSec: x0,
        kind: 'lesson',
        lessonId: l2.id,
        lessonNum: 2,
        title: { en: `Lesson 2 · ${l2.title.en}`, fr: `Leçon 2 · ${l2.title.fr}` },
        subtitle: l2.subtitle,
      },
      {
        id: 'lesson-3',
        startSec: mid,
        kind: 'lesson',
        lessonId: l3.id,
        lessonNum: 3,
        title: { en: `Lesson 3 · ${l3.title.en}`, fr: `Leçon 3 · ${l3.title.fr}` },
        subtitle: l3.subtitle,
      },
    ], durationSec);
  }

  // short (`mon-ton-son` -> `possessives`)
  const l1 = lessonSlice(lessons, 0);
  return normalizeChapters([
    {
      id: 'intro',
      startSec: 0,
      kind: 'intro',
      title: { en: 'Core Rule: Noun Agreement', fr: 'Règle clé : l’accord avec le nom' },
      subtitle: { en: 'Understanding mon, ma, mes in everyday French', fr: 'Comprendre mon, ma, mes au quotidien' },
    },
    {
      id: 'lesson-1',
      startSec: round2(durationSec * 0.28),
      kind: 'lesson',
      lessonId: l1.id,
      lessonNum: 1,
      title: { en: `Lesson 1 · ${l1.title.en}`, fr: `Leçon 1 · ${l1.title.fr}` },
      subtitle: l1.subtitle,
    },
    {
      id: 'practice',
      startSec: round2(durationSec * 0.72),
      kind: 'practice',
      title: { en: 'Quick Spoken Check', fr: 'Mise en pratique rapide' },
      subtitle: { en: 'Follow straight into the full interactive course', fr: 'Passez ensuite au quiz interactif complet' },
    },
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

  console.log(`▸ Processing ${STREAMS.length} video streams covering 55 courses (concurrency=${concurrency})...`);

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

  // Audit security + build 55-course manifest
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
    if (!files.includes('index.m3u8') || !files.includes('poster.jpg') || !files.includes('en.vtt')) {
      throw new Error(`Incomplete HLS directory for ${stream.streamId}`);
    }
    const segs = files.filter((f) => /^seg_\d+\.ts$/i.test(f));
    if (!segs.length) throw new Error(`No .ts segments in ${outDir}`);
    totalSegs += segs.length;
    for (const f of files) totalHlsBytes += fs.statSync(path.join(outDir, f)).size;

    const durationSec = round2(durations.get(stream.streamId) || 0);
    const scenes = parseSceneStarts(stream.html);

    for (const courseId of stream.courses) {
      const lessons = extractCourseLessons(courseId);
      const validIds = new Set(lessons.map((l) => l.id));
      const chapters = buildChaptersForCourse({ stream, courseId, durationSec, lessons, scenes });

      // Validate chapter monotonic timing and lessonId integrity
      for (const ch of chapters) {
        if (!(ch.endSec > ch.startSec)) {
          throw new Error(`Invalid chapter bounds in ${courseId}:${ch.id}`);
        }
        if (ch.lessonId && !validIds.has(ch.lessonId)) {
          throw new Error(`Invalid lessonId ${ch.lessonId} referenced in ${courseId}:${ch.id}`);
        }
      }

      manifest[courseId] = {
        courseId,
        ...(courseId !== stream.streamId ? { streamId: stream.streamId } : {}),
        durationSec,
        durationLabel: formatDurationLabel(durationSec),
        posterPath: `/learn/video/hls/${stream.streamId}/poster.jpg`,
        captionsPath: `/learn/video/hls/${stream.streamId}/en.vtt`,
        chapters,
      };
    }
  }

  const outTsPath = path.join(REPO_ROOT, 'frontend', 'src', 'learn', 'video', 'courseVideosData.ts');
  const fileHeader = [
    '// Auto-generated by frontend/scripts/pack-all-course-videos.mjs — do not edit manually.',
    "import type { CourseVideoMeta } from './courseVideos';",
    '',
    'export const COURSE_VIDEOS_DATA: Record<string, CourseVideoMeta> = ',
  ].join('\n');
  fs.writeFileSync(outTsPath, `${fileHeader}${JSON.stringify(manifest, null, 2)};\n`, 'utf8');

  const gb = (totalHlsBytes / 1073741824).toFixed(2);
  console.log(`\n✓ Packaged ${STREAMS.length} protected streams (${totalSegs} .ts segments, ${(totalHlsBytes / 1048576).toFixed(1)} MB / ${gb} GiB).`);
  console.log(`✓ Generated ${outTsPath} covering ${Object.keys(manifest).length} courses with 0 errors.`);
}

main().catch((err) => {
  console.error('✗ pack-all-course-videos failed:', err.message);
  process.exit(1);
});
