// Turns the rendered posters into the two sizes the course pages use.
//   node export.mjs <folder with p-<id>.png> <destination> <path to backend/package.json>
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const [src, dest, pkg] = process.argv.slice(2); const sharp = createRequire(pkg)('sharp');
const list = fs.readFileSync(new URL('./list.txt', import.meta.url), 'utf8').trim().split(/\r?\n/).map(l => l.split('|'));
let n = 0;
for (const [, id] of list) {
  const f = path.join(src, `p-${id}.png`);
  await sharp(f).webp({ quality: 88 }).toFile(path.join(dest, `course-${id}.webp`));
  await sharp(f).resize(640, 360).webp({ quality: 86 }).toFile(path.join(dest, `course-${id}-640.webp`)); n++;
}
console.log(n, 'posters exported');
