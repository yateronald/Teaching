// The exam series, during `node scripts/learn-pack.mjs`: each paper of the list goes to
// learn-private/exams/<id>.json, for the server only (backend/services/examPapers.js).
import fs from 'node:fs';
import path from 'node:path';
import { CATALOG, catalogLine, paperOf, readSource, translated } from './lib.mjs';

/** What a paper says that is not a secret: its headings and its instructions. */
const HEADINGS = new Set(['id', 'skill', 'exam', 'theme', 'cover', 'say', 'scene', 'picture', 'topic', 'title', 'given', 'sound', 'level', 'look', 'effect']);
const secrets = x => (Array.isArray(x) ? x.map(secrets) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).filter(([k]) => !HEADINGS.has(k)).map(([k, v]) => [k, secrets(v)])) : x);

export function packSeries(out, addSamples) {
  const list = fs.existsSync(CATALOG) ? JSON.parse(fs.readFileSync(CATALOG, 'utf8')) : [];
  fs.mkdirSync(path.join(out, 'exams'), { recursive: true });
  for (const line of list) {
    const source = readSource(line.id);
    if (JSON.stringify(catalogLine(source)) !== JSON.stringify(line)) throw new Error(`The list of exam series is not up to date (${line.id}): run node scripts/exams/build.mjs`);
    const paper = translated(paperOf(source));
    fs.writeFileSync(path.join(out, 'exams', `${line.id}.json`), JSON.stringify({ ...paper, tier: line.tier }));
    // Looked for in the public files: the paper as the server sends it, and as it is written in frontend/exams.
    addSamples('practice/exams', line.id, secrets(paper), null, 14);
    addSamples('practice/exams source', line.id, secrets(source), null, 6);
  }
  return list.length;
}
