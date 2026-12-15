// Run from frontend after learn-pack.mjs. Verify the same lessons, permissions
// and assessment data that the public site and the private API will consume.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createServer } from 'vite';
import { LANGS } from './locale/load.mjs';
import { walk } from './locale/walk.mjs';

const json = file => JSON.parse(readFileSync(file, 'utf8'));
const { paths } = json('learn-private/path-modules.json');
const versions = json('src/learn/image-versions.json');
const recordings = new Set(json('src/learn/audio-manifest.json').keys);
const vite = await createServer({
  configFile: false, optimizeDeps: { noDiscovery: true }, appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
});
try {
  const { TCF_LABS } = await vite.ssrLoadModule('/src/learn/catalogTcfLabs.ts');
  const { canadaExamModules } = await vite.ssrLoadModule('/src/learn/studyPath/canadaExamTracks.ts');
  const { audioKey } = await vite.ssrLoadModule('/src/learn/audio.ts');
  const { COURSES, coursePath } = await vite.ssrLoadModule('/src/learn/catalog.ts');
  const { textKeys } = await vite.ssrLoadModule('/src/locale/core.ts');
  const locales = LANGS.map(lang => {
    const pub = 'learn-private/public/i18n/' + lang;
    const own = 'learn-private/i18n/' + lang;
    const catalog = json(pub + '/catalog.json');
    const common = [catalog, json(pub + '/interface.json')];
    const quiz = json(own + '/quiz.json');
    const alphabet = lang === 'hi' ? /[अ-ह]/ : /[ਅ-ਹ]/;
    const check = (id, value, packs) => walk(value, (en, fr) => {
      const keys = textKeys(en, fr);
      if (en.includes('\n« ')) keys.push(...textKeys(en.split('\n« ')[0], fr?.split('\n« ')[0]));
      const translation = keys.flatMap(k => packs.map(p => p?.[k])).find(t => t !== undefined);
      assert.match(translation ?? '', alphabet, lang + ' ' + id + ': ' + en);
    });
    return {
      module({ id, title, theme, questionPool }) {
        check(id, [title, theme], common);
        check(id, questionPool, [...common, quiz]);
      },
      course(course, outline, lessons) {
        const { id } = course;
        check(id, [course.title, course.subtitle], [catalog]);
        const open = [...common, json(pub + '/c/' + id + '.json')];
        const locked = json(own + '/courses/' + id + '.json');
        check(id, outline, open);
        // A direct lesson link cannot rely on a previously loaded lesson.
        for (const lesson of lessons) check(lesson.id, lesson, [...open, locked[lesson.id]]);
      },
    };
  });
  const labs = Object.values(TCF_LABS);
  assert.equal(labs.length, 50);
  const assigned = new Set();
  const audio = new Set();
  const totals = {};
  const kinds = {};
  for (const level of ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']) {
    const modules = canadaExamModules('tcf', level);
    const packed = paths['tcf:' + level];
    assert.deepEqual(packed.map(m => m.id), modules.map(m => m.id));
    assert.ok(canadaExamModules('tef', level).every(m => m.courses.every(c => c.category === 'tef-quebec')));
    totals[level] = 0;
    for (const [index, mod] of modules.entries()) {
      const { questionPool, stepCount } = packed[index];
      for (const locale of locales) locale.module(packed[index]);
      assert.equal(stepCount, mod.courses.length);
      assert.ok(stepCount >= 2 && stepCount <= 4, mod.id);
      assert.ok(new Set(questionPool.map(q => q.prompt.fr.trim().toLowerCase())).size >= 10, mod.id);
      for (const course of mod.courses.filter(c => c.id.startsWith('tcf-lab-'))) {
        const { id } = course;
        assert.ok(!assigned.has(id), id);
        assigned.add(id);
        totals[level]++;
        assert.deepEqual(course.levels, [level]);
        assert.equal(labs.find(c => c.meta.id === id).skill, mod.examSkill);
        for (const lang of ['en', 'fr']) {
          const path = coursePath(course, lang);
          assert.equal(COURSES.filter(c => coursePath(c, lang) === path).length, 1, path);
        }
        const hash = createHash('sha1');
        for (const suffix of ['', '-640']) hash.update(readFileSync('public/learn/img/' + course.image + suffix + '.webp'));
        assert.equal(hash.digest('hex').slice(0, 8), versions[course.image], id);
        const { lessons, tiers, audio: keys } = json('learn-private/courses/' + id + '.json');
        const outline = json('learn-private/public/courses/' + id + '.json');
        for (const locale of locales) locale.course(course, outline, lessons);
        assert.equal(lessons.length, course.lessonCount);
        assert.equal(lessons.reduce((n, l) => n + l.minutes, 0), course.minutes);
        for (const [i, lesson] of lessons.entries()) {
          const tier = index === 0 ? 'free' : 'premium';
          assert.equal(tiers[lesson.id], tier);
          assert.equal(outline.lessons[i].locked, tier);
          assert.ok(outline.lessons[i].steps.every(s => Object.keys(s).length === 1));
          for (const s of lesson.steps) {
            kinds[s.kind] = (kinds[s.kind] || 0) + 1;
            if (s.kind === 'mcq') {
              assert.equal(new Set(s.options).size, 4, id);
              const item = questionPool.find(q => q.prompt.fr === s.prompt);
              assert.ok(item, id + ' ' + s.prompt);
              assert.equal(item.options[item.answer], s.options[s.answer]);
              if (s.listen) assert.equal(item.audio.key, audioKey(s.audio, s.voice));
              if (s.doc) assert.equal(item.passage, s.doc.text);
            }
            if (s.kind === 'fill') {
              assert.equal(s.text.split('___').length, 2);
              assert.ok(s.choices[0].includes(s.answers[0][0]));
            }
            if (s.kind === 'write') {
              const words = s.model.split(/\s+/).filter(w => /[\p{L}\d]/u.test(w)).length;
              assert.ok(words >= s.min && words <= s.max, id + ' model length ' + words);
            }
            const phrase = s.kind === 'order' ? s.words.join(' ') : s.kind === 'speak' || s.kind === 'dictation' ? s.text : s.audio;
            if (phrase) {
              const key = audioKey(phrase, s.voice);
              assert.ok(keys[lesson.id].includes(key) && recordings.has(key), id + ' ' + key);
              assert.ok(readFileSync('public/learn/audio/' + key + '.mp3').length > 1000, key);
              audio.add(key);
            }
          }
        }
      }
    }
  }
  assert.equal(assigned.size, labs.length);
  assert.equal(audio.size, 100);
  assert.equal(kinds.categorize, 50);
  console.log({ totals, courses: assigned.size, recordings: audio.size, kinds, locales: LANGS });
} finally {
  await vite.close();
}
