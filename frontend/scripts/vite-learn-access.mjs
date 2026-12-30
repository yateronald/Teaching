// Vite plugin: the public website receives ONLY outlines/metadata for locked
// lessons and practice items — never the locked exercises, full texts,
// dialogues, ear labs, missions, listening transcripts, or dictations.
// An outline has what a page may say before the exercise is open: the summary and
// the words of a lesson, a short introduction of a practice item. What goes in it is
// decided in scripts/learn-pack.mjs alone, which also checks it field by field.
//
// Reads learn-private/public/, written by scripts/learn-pack.mjs.
import fs from 'node:fs';
import path from 'node:path';

export default function learnAccess() {
  let dir = '';
  let enabled = false;
  let onServer = false;
  const read = (rel) => fs.readFileSync(path.join(dir, rel), 'utf8');
  /**
   * The content of a file, as an expression. Written as code, the thousand of courses took more
   * than 1 GB of memory to bundle (every word becomes an object of the bundler) and stopped the
   * build on the server. As a text it costs nothing, and the browser reads it faster. The build
   * of the pages (prerender.mjs) reads the file itself: it is not even in the bundle.
   */
  const data = (file) => (onServer
    ? { before: `import { readFileSync } from 'node:fs';\n`, value: `JSON.parse(readFileSync(${JSON.stringify(file)}, 'utf8'))` }
    : { before: '', value: `JSON.parse(${JSON.stringify(JSON.stringify(JSON.parse(fs.readFileSync(file, 'utf8'))))})` });
  const asDefault = (file) => { const { before, value } = data(file); return `${before}export default ${value};\n`; };

  return {
    name: 'lfwn-learn-access',
    enforce: 'pre',
    configResolved(config) {
      dir = path.join(config.root, 'learn-private', 'public');
      enabled = fs.existsSync(path.join(dir, 'access.json'));
      onServer = config.command === 'build' && Boolean(config.build.ssr);
      if (!enabled && config.command === 'build') {
        throw new Error('learn-private/ is missing: run `node scripts/learn-pack.mjs` before `vite build` (npm run build does it). Building without it would publish every locked lesson.');
      }
      if (!enabled) config.logger.warn('[learn-access] learn-private/ not found: every lesson is open in this dev server. Run `node scripts/learn-pack.mjs` to see the locks.');
    },
    load(id) {
      const file = id.split('?')[0].replace(/\\/g, '/');
      // The chapters of the books come from the server only (scripts/books/pack.mjs).
      if (/\/src\/learn\/books\/[^/]+\/pages\//.test(file)) {
        throw new Error(`${file} is a chapter of a book: the website must not import it, or everyone could download it.`);
      }
      if (!enabled) return null;

      const course = /\/src\/learn\/content\/courses\/([a-z0-9-]+)\.ts$/.exec(file);
      if (course) {
        const outline = path.join(dir, 'courses', `${course[1]}.json`);
        if (!fs.existsSync(outline)) return null;
        const { before, value } = data(outline);
        return `${before}const d = ${value};\nexport const about = d.about ?? undefined;\nexport default d.lessons;\n`;
      }

      const textMod = /\/src\/learn\/practice\/texts\/([a-z0-9-]+)\.ts$/.exec(file);
      if (textMod) {
        const stub = path.join(dir, 'practice', 'texts', `${textMod[1]}.json`);
        if (fs.existsSync(stub)) return asDefault(stub);
      }

      const earMod = /\/src\/learn\/practice\/ear\/courses\/([a-z0-9-]+)\.ts$/.exec(file);
      if (earMod) {
        const stub = path.join(dir, 'practice', 'ear', `${earMod[1]}.json`);
        if (fs.existsSync(stub)) return asDefault(stub);
      }

      const drillMod = /\/src\/learn\/practice\/drills\/content\/([a-z0-9-]+)\.ts$/.exec(file);
      if (drillMod) {
        const stub = path.join(dir, 'practice', 'drills', `${drillMod[1]}.json`);
        if (fs.existsSync(stub)) return asDefault(stub);
      }

      const dlgMod = /\/src\/learn\/practice\/dialogues\/content\/([a-z0-9-]+)\.ts$/.exec(file);
      if (dlgMod) {
        const stub = path.join(dir, 'practice', 'dialogues', `${dlgMod[1]}.json`);
        if (fs.existsSync(stub)) return asDefault(stub);
      }

      const intros = /\/src\/learn\/practice\/intros\/(dictation|listening)\.json$/.exec(file);
      if (intros) return read(`practice/intros/${intros[1]}.json`);

      if (file.endsWith('/src/learn/practice/text-audio.json')) {
        return read('practice/text-audio.json');
      }

      if (file.endsWith('/src/learn/practice/missions.ts')) {
        return `import { readingPath } from './meta';
export const MISSIONS = ${read('practice/missions.json')};
export const missionPath = (mission, lang) => \`\${readingPath(lang)}mission/\${mission.id}/\`;
export const missionCoverKey = (mission) => \`mission-\${mission.id}\`;
export const missionAudio = (document) => document.lines.join(' ');
export const missionVoice = (document) => document.voice ?? 'f';
`;
      }

      if (file.endsWith('/src/learn/practice/dictation/catalog.ts')) {
        return `import { skillById, skillPath } from '../meta';
export const DICTATIONS = ${read('practice/dictations.json')};
export const dictationById = (id) => DICTATIONS.find(d => d.id === id);
export const dictationPath = (lang) => skillPath(skillById('dictation'), lang);
export const dictationCoursePath = (d, lang) => \`\${dictationPath(lang)}\${d.slug}/\`;
`;
      }

      if (file.endsWith('/src/learn/practice/listening/catalog.ts')) {
        return `import { skillPath, skillById } from '../meta';
export const LISTENING = ${read('practice/listening-catalog.json')};
export const listeningCoverKey = (exercise) => \`listen-\${exercise.id}\`;
export const listeningPath = (lang) => skillPath(skillById('listening'), lang);
export const exercisePath = (exercise, lang) => \`\${listeningPath(lang)}\${exercise.id}/\`;
`;
      }

      if (file.endsWith('/src/learn/practice/listening/c1.ts')) {
        return `export const c1Listening = ${read('practice/listening-c1.json')};\n`;
      }

      if (file.endsWith('/src/learn/practice/listening/c2.ts')) {
        return `export const c2Listening = ${read('practice/listening-c2.json')};\n`;
      }

      if (file.endsWith('/src/learn/access/access-map.json')) return read('access.json');
      if (file.endsWith('/src/learn/audio-manifest.json')) return read('audio-manifest.json');
      if (file.endsWith('/src/learn/content/example-translations.json')) return read('example-translations.json');
      return null;
    },
  };
}
