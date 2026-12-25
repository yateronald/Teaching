// Turns locales/<hi|pa>/ into what the website downloads, with the same wall as
// the lessons themselves: what a visitor may read is public, the rest only comes
// from the API once the account may open it (backend/routes/learnContent.js).
// Called by scripts/learn-pack.mjs, which knows which lesson is open to whom.
//
//   public/i18n/<lang>/interface.json     the words of the screens
//   public/i18n/<lang>/catalog.json       what lists show
//   public/i18n/<lang>/c/<course>.json    the public part of a course (outline, open lessons)
//   public/i18n/<lang>/practice.json      the open practice items
//   public/i18n/<lang>/c/practice/<kind>/<id>.json   the introduction of a locked practice item
//   i18n/<lang>/courses/<course>.json     { lessonId: { key: text } }
//   i18n/<lang>/practice/<kind>/<id>.json { key: text }
//   i18n/<lang>/words.json                meanings of the words of every lesson (word reviews)
//   i18n/<lang>/quiz.json                 questions of the module quizzes and final exams
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { keyOf, unitKey } from './keys.mjs';
import { LANGS, readGroup, readStore } from './load.mjs';
import { walk } from './walk.mjs';

const keysOf = (value) => {
  const keys = new Set();
  // A short text is found by its pair, or by its English alone.
  walk(value, (en, fr) => { keys.add(unitKey(en, fr)); keys.add(keyOf(en)); }, { same: true });
  return keys;
};

export function createLocalePacks() {
  const publicCourses = new Map();   // course → keys
  const lockedLessons = new Map();   // course → Map(lesson → keys)
  const openPractice = [];
  const lockedPractice = [];         // { kind, id, value }
  const openIntros = [];             // { kind, id, value }: what the page of a locked item says about it
  const wordLists = [];

  return {
    course(id, { outline, about, lessons, tiers, examples = {} }) {
      publicCourses.set(id, keysOf([about, outline ?? lessons]));
      const sentences = Object.entries(examples).map(([fr, en]) => [JSON.stringify(fr).slice(1, -1), unitKey(en, fr), keyOf(en)]);
      for (const l of lessons) {
        wordLists.push({ vocab: l.notes?.vocab, cards: (l.steps ?? []).filter(s => s.kind === 'flashcards').map(s => s.cards) });
        if (tiers[l.id] === 'visitor' || !outline) continue;
        if (!lockedLessons.has(id)) lockedLessons.set(id, new Map());
        // Its texts, and the meaning of the example sentences it shows.
        const keys = keysOf(l);
        const json = sentences.length ? JSON.stringify(l) : '';
        for (const [fr, pair, plain] of sentences) if (json.includes(fr)) { keys.add(pair); keys.add(plain); }
        lockedLessons.get(id).set(l.id, keys);
      }
    },
    practice(kind, id, value, tier) {
      if (tier === 'visitor') openPractice.push(value);
      else lockedPractice.push({ kind, id, value });
    },
    /** `cut`: the texts of this introduction shown without all their paragraphs ({ whole, shown, kept, count }). */
    intro(kind, id, value, cut = []) { openIntros.push({ kind, id, value, cut }); },

    write(out, { quiz, examples, publicExamples }) {
      const hash = crypto.createHash('sha1');
      const report = [];
      for (const lang of LANGS) {
        const store = readStore(lang);
        if (!store.size) continue;
        const pub = path.join(out, 'public', 'i18n', lang);
        const own = path.join(out, 'i18n', lang);
        const put = (file, entries) => {
          if (!Object.keys(entries).length) return false;
          fs.mkdirSync(path.dirname(file), { recursive: true });
          const json = JSON.stringify(entries);
          fs.writeFileSync(file, json);
          if (file.startsWith(pub)) hash.update(json);
          return true;
        };
        const take = (keys, except) => {
          const found = {};
          for (const k of keys) { const t = store.get(k); if (t !== undefined && !except?.has(k)) found[k] = t; }
          return found;
        };
        const set = (o) => new Set(Object.keys(o));

        const words = readGroup(lang, 'interface');
        put(path.join(pub, 'interface.json'), { ...words, ...readGroup(lang, 'codes') });
        // Translations of example sentences follow their lesson: only the public ones go with the lists.
        const exampleKeys = new Set(Object.entries(examples).flatMap(([fr, en]) => [unitKey(en, fr), keyOf(en)]));
        const openExamples = new Set(Object.entries(publicExamples).flatMap(([fr, en]) => [unitKey(en, fr), keyOf(en)]));
        const catalog = Object.fromEntries(Object.entries(readGroup(lang, 'catalog')).filter(([k]) => !exampleKeys.has(k) || openExamples.has(k)));
        put(path.join(pub, 'catalog.json'), catalog);
        const listed = set(catalog);
        let files = 2;

        for (const [id, keys] of publicCourses) {
          const open = take(keys, listed);
          if (put(path.join(pub, 'c', `${id}.json`), open)) files++;
          const locked = lockedLessons.get(id);
          if (!locked) continue;
          const known = new Set([...listed, ...Object.keys(open)]);
          const byLesson = {};
          for (const [lessonId, keys] of locked) {
            const mine = take(keys, known);
            if (Object.keys(mine).length) byLesson[lessonId] = mine;
          }
          put(path.join(own, 'courses', `${id}.json`), byLesson);
        }

        put(path.join(pub, 'practice.json'), take(keysOf(openPractice), listed));
        // A text shown without all its paragraphs: the same paragraphs of its translation, and only when it has as many.
        const shortened = ({ whole, shown, kept, count }) => {
          const paras = (store.get(unitKey(whole.en, whole.fr)) ?? store.get(keyOf(whole.en.trim())))?.split('\n\n');
          return paras?.length === count ? { [unitKey(shown.en, shown.fr)]: kept.map(i => paras[i]).join('\n\n') } : {};
        };
        for (const { kind, id, value, cut } of openIntros) {
          if (put(path.join(pub, 'c', 'practice', kind, `${id}.json`), Object.assign(take(keysOf(value), listed), ...cut.map(shortened)))) files++;
        }
        for (const { kind, id, value } of lockedPractice) put(path.join(own, 'practice', kind, `${id}.json`), take(keysOf(value), listed));
        put(path.join(own, 'words.json'), take(keysOf(wordLists)));
        put(path.join(own, 'quiz.json'), take(quizKeys(quiz)));
        report.push(`${lang} ${store.size.toLocaleString('en')} texts, ${files} public files`);
      }
      const version = hash.digest('hex').slice(0, 10);
      fs.mkdirSync(path.join(out, 'public'), { recursive: true });
      fs.writeFileSync(path.join(out, 'public', 'i18n-version.txt'), report.length ? version : '');
      return report.length ? `Languages: ${report.join('; ')}` : 'Languages: no translation yet (locales/)';
    },
  };
}

/** A question of a quiz is an instruction, then the sentence it is about: « … ». */
function quizKeys(quiz) {
  const keys = new Set();
  const add = (en, fr) => {
    for (const [e, f] of [[en, fr], [en.split('\n« ')[0], fr?.split('\n« ')[0]]]) { keys.add(unitKey(e, f)); keys.add(keyOf(e.trim())); }
  };
  walk(quiz, add, { same: true });
  return keys;
}
