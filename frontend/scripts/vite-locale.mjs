// Vite plugin: makes the English site readable in Hindi and Punjabi.
//
// 1. The code keeps choosing between English and French as it always did
//    (`fr ? 'Bonjour' : 'Hello'`, `TEXTS[lang]`); at build time the English side
//    is passed through src/locale/core.ts, which returns it unchanged on the
//    English and French site, and its translation when the visitor reads in Hindi
//    or Punjabi. New screens are covered without doing anything special.
// 2. The dictionaries (learn-private/public/i18n, written by scripts/learn-pack.mjs)
//    are published as static files under /i18n/.
import fs from 'node:fs';
import path from 'node:path';
import { applyEdits, scan } from './locale/scan.mjs';

/**
 * The public site: its pages, the learning space, the campaigns, and the exam pages a learner opens
 * inside the learning space (learn/exam/room). Not the portal, not the lessons (content goes through tx()).
 */
export const COVERED = /\/src\/(?:(?:learn|promo|components\/Landing)\/.+|components\/(?:Student\/(?:COQuizTaking|OutOfCreditsModal)|ExamSim\/CoAudioPlayer|Candidate\/(?:AttemptReview|candidateModel)))\.tsx?$/;
export const CONTENT = /\/src\/learn\/(?:content\/(?!registry)|practice\/(?:texts|ear\/courses|drills\/content|dialogues\/content|listening\/(?:catalog|c1|c2)|dictation\/data)|catalog\w*\.ts$|types\.ts$|(?:p|memberP)aths\.ts$|games\/(?:words|story|tower)\.ts$)/;

export default function locale() {
  let root = '';
  let outDir = '';
  let publish = false;
  const packs = () => path.join(root, 'learn-private', 'public', 'i18n');

  return {
    name: 'lfwn-locale',
    config(_, { command }) {
      let version = 'dev';
      if (command === 'build') {
        try { version = fs.readFileSync(path.resolve('learn-private/public/i18n-version.txt'), 'utf8').trim(); } catch { version = ''; }
      }
      return { define: { __LOCALE_PACKS__: JSON.stringify(version) } };
    },
    configResolved(config) {
      root = config.root.replace(/\\/g, '/');
      outDir = path.resolve(config.root, config.build.outDir);
      publish = config.command === 'build' && !config.build.ssr;
    },
    transform(code, id) {
      const [file, query] = id.replace(/\\/g, '/').split('?');
      if (query && !/^[vt]=/.test(query)) return null;
      if (!file.startsWith(root) || !COVERED.test(file) || CONTENT.test(file)) return null;
      if (!/\bfr\b|lang|\btr\(/.test(code)) return null;
      const { edits } = scan(this.parse(code), code);
      if (!edits.length) return null;
      // The import goes last: the line numbers of the module do not move.
      return { code: `${applyEdits(code, edits)}\nimport { l as __lx_l, t as __lx_t, p as __lx_p, h as __lx_h } from '/src/locale/core.ts';\n`, map: null };
    },
    writeBundle() {
      if (publish && fs.existsSync(packs())) fs.cpSync(packs(), path.join(outDir, 'i18n'), { recursive: true });
    },
    configureServer(server) {
      server.middlewares.use('/i18n', (req, res) => {
        const name = decodeURIComponent(String(req.url).split('?')[0]);
        const file = path.join(packs(), name);
        const found = /^\/[a-z0-9/-]+\.json$/.test(name) && fs.existsSync(file);
        res.statusCode = found ? 200 : 404;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(found ? fs.readFileSync(file) : '{}');
      });
    },
  };
}
