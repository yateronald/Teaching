// Vite plugin: `virtual:learn-counts`, the figures of the catalogue (how many
// courses, lessons, films, dictations) for the pages that only show these numbers. The home
// page would otherwise download the whole catalogue to count it.
//
// They are counted when the site is built, in the real catalogue, so they follow
// every course added. src/learn/content/registry.ts is replaced meanwhile: it
// opens the course files, and here only their names matter.
import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';

const ID = 'virtual:learn-counts';

export async function countCatalog(root) {
  const learn = path.join(root, 'src', 'learn');
  const courses = fs.readdirSync(path.join(learn, 'content', 'courses')).filter(f => f.endsWith('.ts')).map(f => f.slice(0, -3));
  const out = await build({
    stdin: {
      contents: `export { COURSES } from './catalog'; export { COURSE_VIDEOS_DATA } from './video/courseVideosData'; export { DICTATIONS } from './practice/dictation/catalog';`,
      resolveDir: learn, loader: 'ts',
    },
    bundle: true, write: false, metafile: true, format: 'esm', platform: 'node', logLevel: 'silent', absWorkingDir: root,
    define: { 'import.meta.env': '{}' },
    plugins: [{
      name: 'registry-names-only',
      setup(b) {
        b.onLoad({ filter: /[\\/]content[\\/]registry\.ts$/ }, () => ({
          contents: `const ids = new Set(${JSON.stringify(courses)}); export const hasCourseContent = id => ids.has(id); export const getAbout = () => undefined;`,
        }));
      },
    }],
  });
  const { COURSES, COURSE_VIDEOS_DATA, DICTATIONS } = await import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].contents).toString('base64')}`);
  const byCategory = {};
  for (const c of COURSES) byCategory[c.category] = (byCategory[c.category] ?? 0) + 1;
  return {
    files: Object.keys(out.metafile.inputs).filter(f => !f.startsWith('<')).map(f => path.resolve(root, f)),
    counts: {
      COURSE_COUNT: COURSES.length,
      LESSON_COUNT: COURSES.reduce((n, c) => n + c.lessonCount, 0),
      VIDEO_COUNT: Object.keys(COURSE_VIDEOS_DATA).length,
      DICTATION_COUNT: DICTATIONS.length,
      COURSES_BY_CATEGORY: byCategory,
    },
  };
}

export default function learnCounts() {
  let root = process.cwd();
  return {
    name: 'lfwn-learn-counts',
    configResolved(config) { root = config.root; },
    resolveId: id => (id === ID ? `\0${ID}` : null),
    async load(id) {
      if (id !== `\0${ID}`) return null;
      const { counts, files } = await countCatalog(root);
      for (const f of files) this.addWatchFile(f);
      return Object.entries(counts).map(([name, value]) => `export const ${name} = ${JSON.stringify(value)};`).join('\n');
    },
  };
}
