// The recordings of the exam series: voices line by line (speech.mjs keeps them), then one file for
// each recording of the paper, as in the exam: the question number, the document with its voices and
// its sound (telephone, station, radio), the question, and the choices when they are only heard.
//   node scripts/exams/audio.mjs [id …]            records what is missing
//   node scripts/exams/audio.mjs [id …] --list     what would be recorded, nothing is asked for
//   node scripts/exams/audio.mjs [id …] --again    assembles every file again (voices from the cache)
//   node scripts/exams/audio.mjs [id …] --check    writes down what is heard in each file and compares it with the paper
//   node scripts/exams/audio.mjs <id …> --retake <x-key …>   finds the badly said lines of these recordings and says them again
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { ROOT, SOURCES, dictationGroups, paperOf, readSource, soundFile } from './lib.mjs';
import { ai, ask, RATE, say, spent, wav } from './speech.mjs';

/** Dollars for a million units of sound: Google doubles it on 1 January 2027. */
const VOICE_PRICE = new Date().getFullYear() >= 2027 ? 18 : 9;

const args = process.argv.slice(2);
const list = args.includes('--list'), again = args.includes('--again'), check = args.includes('--check'), retake = args.includes('--retake');
const ids = args.filter(a => !a.startsWith('--') && !a.startsWith('x-')), keys = args.filter(a => a.startsWith('x-'));
const all = fs.readdirSync(SOURCES).filter(f => f.endsWith('.json')).map(f => f.slice(0, -5));
const series = (ids.length ? ids : all).map(id => readSource(id)).filter(s => s.skill === 'listening' || s.skill === 'dictation');

// Chosen by ear test (voices-test.mjs, 2026-12-25): native accent for all, ages and tones apart.
const VOICE = {
  f1: 'Sulafat', f2: 'Achernar', f3: 'Vindemiatrix', f4: 'Aoede', m1: 'Charon', m2: 'Sadaltager', m3: 'Schedar', m4: 'Iapetus',
  examiner: 'Callirrhoe',
};
const READER = { A1: 'Sulafat', A2: 'Sulafat', B1: 'Schedar', B2: 'Schedar', C1: 'Sulafat', C2: 'Schedar' };
/** People speak slower to beginners: the pace of the exam at each level. */
const PACE = { A1: 0.86, A2: 0.88, B1: 0.94, B2: 0.98, C1: 1, C2: 1 };

/** Enough for voices, and light to download. */
const KBPS = 40;
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'exam-audio-'));
const run = (...a) => { const r = spawnSync('ffmpeg', ['-hide_banner', '-y', ...a], { encoding: 'utf8', maxBuffer: 1 << 26 }); if (r.status !== 0) throw new Error(`ffmpeg: ${r.stderr.slice(-300)}`); return r.stderr; };
let n = 0;
function filter(samples, af) {
  const a = path.join(TMP, `${++n}.wav`), b = path.join(TMP, `${n}.pcm`);
  fs.writeFileSync(a, wav(samples));
  run('-loglevel', 'error', '-i', a, '-af', af, '-ar', String(RATE), '-ac', '1', '-f', 's16le', b);
  const buf = fs.readFileSync(b);
  fs.rmSync(a); fs.rmSync(b);
  return new Int16Array(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length - (buf.length % 2)));
}
/** The gain that brings the voice to the same strength as the others: measured where it speaks. */
function gain(s) {
  const W = RATE / 50, e = [];
  for (let i = 0; i + W <= s.length; i += W) { let x = 0; for (let k = i; k < i + W; k++) x += (s[k] / 32768) ** 2; e.push(x / W); }
  const top = Math.max(...e), on = e.filter(x => x > top / 1000);
  return -21 - 10 * Math.log10(on.reduce((a, b) => a + b, 0) / on.length + 1e-12);
}
/** The lines of the recording being made again (retakes only). */
let spoken = null;
async function line(text, voice, pace) {
  spoken?.push({ text, voice });
  const { samples, noise, file } = await say(text, voice);
  const words = text.split(/\s+/).length, secs = samples.length / RATE;
  // Far too short or too long for its words: something was left out, or added.
  if (secs < words * 0.13 || secs > words * 0.75 + 1.6) console.log(`  ? ${secs.toFixed(1)} s for ${words} words: « ${text.slice(0, 60)} » ${path.basename(file)}`);
  if (noise) console.log(`  ? end noise cut: « ${text.slice(0, 60)} »`);
  return filter(samples, `volume=${gain(samples).toFixed(2)}dB${pace !== 1 ? `,atempo=${pace}` : ''}`);
}
const silence = s => new Int16Array(Math.round(s * RATE));
function join(list) {
  const out = new Int16Array(list.reduce((a, s) => a + s.length, 0));
  let at = 0;
  for (const s of list) { out.set(s, at); at += s.length; }
  return out;
}
/** Three soft notes, as before an announcement. */
function chime() {
  const out = new Float64Array(Math.round(2.1 * RATE));
  [[659.25, 0], [523.25, 0.42], [783.99, 0.84]].forEach(([f, t0]) => {
    for (let i = Math.round(t0 * RATE); i < out.length; i++) { const t = i / RATE - t0; out[i] += Math.min(1, t / 0.008) * Math.exp(-t * 3.4) * (Math.sin(2 * Math.PI * f * t) + 0.28 * Math.sin(4 * Math.PI * f * t)); }
  });
  return Int16Array.from(out, x => Math.round(x * 4200));
}
const EFFECT = {
  phone: 'highpass=f=320,highpass=f=300,lowpass=f=3300,lowpass=f=3400,acompressor=threshold=-24dB:ratio=3:makeup=3dB',
  radio: 'highpass=f=110,lowpass=f=8500,acompressor=threshold=-22dB:ratio=3.2:attack=6:release=90:makeup=3dB',
  station: 'highpass=f=260,lowpass=f=5200,aecho=0.85:0.65:70|145|230:0.26|0.17|0.09',
};
/** The pause between two people: never quite the same (`wait`: a pause asked for by the paper). */
const pause = (text, i) => 0.24 + (parseInt(createHash('sha256').update(`${text}${i}`).digest('hex').slice(0, 4), 16) / 65535) * 0.3;

async function talk(doc, level) {
  const out = [];
  for (const [i, l] of doc.lines.entries()) {
    if (i) out.push(silence(doc.lines[i - 1].wait ?? pause(l.t, i)));
    out.push(await line(l.t, l.v === 'ex' ? VOICE.examiner : VOICE[l.v], PACE[level]));
  }
  let s = join(out);
  if (doc.effect === 'station') s = join([chime(), silence(0.2), s, silence(0.5)]);
  return EFFECT[doc.effect] ? filter(s, EFFECT[doc.effect]) : s;
}

/** Writes the file: same loudness everywhere (−17 LUFS), small mono mp3, scrambled (src/learn/sealedAudio.ts). */
const MASK = Buffer.from('lfwn-lecture-2026', 'utf8');
function publish(key, samples) {
  const a = path.join(TMP, `${key}.wav`), b = path.join(TMP, `${key}.mp3`);
  fs.writeFileSync(a, wav(join([silence(0.12), samples, silence(0.25)])));
  const heard = run('-i', a, '-af', 'ebur128', '-f', 'null', '-');
  const loud = Number(/I:\s+(-?[\d.]+) LUFS(?![\s\S]*I:\s)/.exec(heard)?.[1]);
  run('-loglevel', 'error', '-i', a, '-af', `volume=${(-17 - loud).toFixed(2)}dB,alimiter=limit=0.84:level=false`, '-ar', '24000', '-ac', '1', '-b:a', `${KBPS}k`, b);
  const buf = fs.readFileSync(b);
  for (let i = 0; i < buf.length; i++) buf[i] ^= MASK[i % MASK.length] ^ (i & 0xff);
  const file = soundFile(key);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, buf);
  fs.rmSync(a); fs.rmSync(b);
}

/** The words of a text, written the same way whoever wrote them down. */
const UNITS = 'zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize'.split(' ');
const TENS = ['', 'dix', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante', 'soixante', 'quatre vingt', 'quatre vingt'];
/** 27 → « vingt sept », 1936 → « mille neuf cent trente six »: as it is said. */
function inLetters(n) {
  if (n < 17) return UNITS[n];
  if (n < 100) {
    const ten = Math.floor(n / 10), rest = [7, 9].includes(ten) ? n % 10 + 10 : n % 10;
    if (!rest) return TENS[ten];
    return `${TENS[ten]}${[1, 11].includes(rest) && ten < 8 ? ' et' : ''} ${rest < 17 ? UNITS[rest] : `dix ${UNITS[rest - 10]}`}`;
  }
  if (n < 1000) return [n < 200 ? 'cent' : `${UNITS[Math.floor(n / 100)]} cent`, n % 100 ? inLetters(n % 100) : ''].join(' ').trim();
  if (n < 1e6) return [n < 2000 ? 'mille' : `${inLetters(Math.floor(n / 1000))} mille`, n % 1000 ? inLetters(n % 1000) : ''].join(' ').trim();
  return String(n);
}
const plain = t => t.toLowerCase().replace(/œ/g, 'oe').replace(/(\d)[\s\u00a0\u202f](?=\d{3}\b)/g, '$1').replace(/(\d)\s?h(?![a-zà-ÿ])/g, '$1 heures ').replace(/€/g, ' euros ').replace(/%/g, ' pour cent ').replace(/(\d),(\d)/g, '$1 virgule $2')
  .replace(/\bmme\b/g, 'madame').replace(/\bm\.(?=\s)/g, 'monsieur').replace(/\b1(er|re)\b/g, 'premier').replace(/\d+/g, n => ` ${inLetters(Number(n))} `).split(/[^\p{L}0-9]+/u).filter(Boolean);
/** What the ear can tell of a word: « cherchait » and « cherchaient », « trempé » and « trempés » are the same. */
const heardAs = w => w.replace(/(aient|aits?|ais|ai|ées?|és?|er|ez)$/, 'E').replace(/(ent|es|e)$/, '').replace(/([^E])[stxdp]+$/, '$1').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ph/g, 'f').replace(/([^cs])h|^h/g, '$1').replace(/y/g, 'i').replace(/([a-z])\1/g, '$1');
/** The words of one side that the other does not have, in their order. */
function apart(a, b) {
  const A = a.map(heardAs), B = b.map(heardAs);
  const L = Array.from({ length: a.length + 1 }, () => new Uint16Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i--) for (let k = b.length - 1; k >= 0; k--) L[i][k] = A[i] === B[k] ? L[i + 1][k + 1] + 1 : Math.max(L[i + 1][k], L[i][k + 1]);
  const out = [];
  let i = 0, k = 0, cut = true;
  while (i < a.length || k < b.length) {
    if (i < a.length && k < b.length && A[i] === B[k]) { i++; k++; cut = true; continue; }
    if (cut) { out.push({ at: i, paper: [], heard: [] }); cut = false; }
    if (k >= b.length || (i < a.length && L[i + 1][k] >= L[i][k + 1])) out[out.length - 1].paper.push(a[i++]); else out[out.length - 1].heard.push(b[k++]);
  }
  return out;
}
/** What is asked of the second ear, which has the text. */
const AGAIN = (texts, doubts) => `This French recording should say exactly this, one line for each speaker's turn:

${texts.join('\n')}

A first listener, who did not have the text, doubted these places (text / what was heard):
${doubts.map(d => `- ${d}`).join('\n')}

Listen again to the whole recording, very attentively, and judge the SOUND, not the text. For each doubt: does the voice really say the word of the text, whole and correctly pronounced, as a French native would (a liaison, a dropped « ne », « e » or « l » of ordinary speech is fine; a proper name may be said in any usual way)? Is a word missing, added, cut or replaced anywhere? Is there a click, a burst of noise, a foreign accent? A telephone, radio or loudspeaker sound is wanted. The names of the punctuation are said aloud in a dictation.
Answer « FINE » if nothing is wrong. Otherwise one line for each real fault: « FAULT: <word of the text> → <what is really heard>, <why> ».`;
const HEARD = path.join(ROOT, '.cache', 'exams-heard');
/** The mp3 of a recording, no longer scrambled. */
const opened = key => { const buf = fs.readFileSync(soundFile(key)); for (let i = 0; i < buf.length; i++) buf[i] ^= MASK[i % MASK.length] ^ (i & 0xff); return buf; };
/** The names of the punctuation, written by the ear where nobody said them. */
const unspoken = (own, said) => said.replace(/(points? d[’' ](interrogation|exclamation)|deux points|(ouvrez|fermez) les guillemets|points? de suspension|point|virgule)/gi, m => (own.includes(plain(m).join(' ')) ? m : ' '));
/** What the paper has and the ear has not, and the other way round. */
const doubtsOf = (paper, said) => apart(paper, plain(unspoken(paper.join(' '), said))).filter(d => heardAs(d.paper.join('')) !== heardAs(d.heard.join('')));
async function listenAgain() {
  fs.mkdirSync(HEARD, { recursive: true });
  const files = jobs.filter(j => fs.existsSync(soundFile(j.key)));
  let next = 0, differ = 0;
  const PROMPT = 'Write down, word for word, everything that is said in this French recording, numbers in letters, one line for each speaker\'s turn. In a dictation, the punctuation is said aloud: write it as words too (« virgule », « point », « deux points », « ouvrez les guillemets »). Then a last line beginning with NOTE: say « NOTE: fine », or, in ten words, a real fault of the recording that a listener would notice (a word cut, a click, a burst of noise, a foreign accent, two voices of a dialogue that cannot be told apart). A telephone, radio or loudspeaker sound is wanted: it is not a fault.';
  // What was heard is kept: comparing again costs nothing.
  const kept = async (buf, suffix, prompt, thinkingBudget) => {
    const file = path.join(HEARD, `${createHash('sha1').update(buf).digest('hex')}${suffix}.txt`);
    if (!fs.existsSync(file)) {
      const r = await ask(() => ai.models.generateContent({ model: 'gemini-3.8-flash', contents: [{ role: 'user', parts: [{ inlineData: { mimeType: 'audio/mp3', data: buf.toString('base64') } }, { text: prompt }] }], config: { temperature: 0, thinkingConfig: { thinkingBudget } } }));
      if (!r.text) throw new Error('no answer');
      fs.writeFileSync(file, r.text);
    }
    return fs.readFileSync(file, 'utf8');
  };
  await Promise.all([0, 1, 2].map(async () => {
    while (next < files.length) {
      const j = files[next++];
      const buf = opened(j.key);
      try {
        const [said, noted = ''] = (await kept(buf, '', PROMPT, 0)).split(/NOTE\s*:/);
        const diff = doubtsOf(plain(j.texts.join(' ')), said);
        const fault = noted.replace(/[«»*.]/g, '').trim();
        const doubts = [...diff.map(d => `« ${d.paper.join(' ')} » / « ${d.heard.join(' ')} »`), ...(/^fine/i.test(fault) ? [] : [fault])];
        if (!doubts.length) continue;
        // Names and words that sound alike deceive an ear without the text: a second one has the text, and says what is really wrong.
        const second = (await kept(buf, `-${createHash('sha1').update(doubts.join()).digest('hex').slice(0, 6)}`, AGAIN(j.texts, doubts), 1024)).trim();
        if (/^\W*fine/i.test(second)) continue;
        differ++;
        console.log(`${j.id} ${j.no ?? ''} ${j.key}: ${second.replace(/\s+/g, ' ').slice(0, 260)}`);
      } catch (e) { console.log(`  ✗ ${j.key}: ${String(e.message).slice(0, 120)}`); }
    }
  }));
  console.log(`${files.length} files listened to, ${differ} to look at`);
}

// ── The list of files, each with the way to make it ──
const jobs = [];
const EXAMINER = VOICE.examiner;
for (const s of series) {
  const paper = paperOf(s);
  if (s.skill === 'dictation') {
    const reader = READER[s.level ?? 'B1'];
    const text = paper.text.replace(/\u00a0/g, ' ');
    jobs.push({ id: s.id, key: paper.sound.full, texts: [text], make: () => line(text, reader, 0.88) });
    dictationGroups(s.text).forEach((g, i) => jobs.push({ id: s.id, key: paper.sound.groups[i], texts: [g.said], make: () => line(g.said, reader, 0.84) }));
    continue;
  }
  for (const part of paper.parts) {
    jobs.push({ id: s.id, key: part.sound, texts: [part.say], make: () => line(part.say, EXAMINER, 0.96) });
    for (const item of part.items) {
      const { doc, qs, heard, level } = item;
      const single = s.exam.startsWith('delf') || s.exam.startsWith('dalf') ? null : qs[0];
      const texts = [...(single ? [`Question ${single.no}.`] : []), ...doc.lines.map(l => l.t), ...(single && qs.length === 1 && doc.lines.length ? [single.q] : []), ...(heard ? qs[0].options.map((o, i) => `${'ABCD'[i]}. ${o}`) : [])];
      jobs.push({
        id: s.id, no: `Q${qs[0].no}`, key: item.sound, texts,
        make: async () => {
          const pace = Math.min(PACE[level] + 0.04, 0.96);
          const out = [];
          if (single) out.push(await line(`Question ${single.no}.`, EXAMINER, 0.95), silence(doc.lines.length ? 0.9 : 1.2));
          if (doc.lines.length) out.push(await talk(doc, level));
          if (single && qs.length === 1 && doc.lines.length) out.push(silence(1.1), await line(single.q, EXAMINER, pace));
          // The letter has its own recording: said with the answer, a short one (« C. Merci ! ») swallows it.
          if (heard) for (const [i, o] of qs[0].options.entries()) out.push(silence(i ? 0.95 : 1), await line(`${'ABCD'[i]}.`, EXAMINER, 0.96), silence(0.32), await line(o, EXAMINER, pace));
          return join(out);
        },
      });
    }
  }
}
/** New takes of the lines that are not said as written. Two ears for each take, one without the text and one with it: the best take is kept. */
async function takeAgain() {
  const ear = async (samples, prompt, temperature, thinkingBudget) => (await ask(() => ai.models.generateContent({ model: 'gemini-3.8-flash', contents: [{ role: 'user', parts: [{ inlineData: { mimeType: 'audio/wav', data: wav(samples).toString('base64') } }, { text: prompt }] }], config: { temperature, thinkingConfig: { thinkingBudget } } }))).text?.replace(/\s+/g, ' ').trim() ?? '';
  /** How far a take is from its text: 0 is perfect. */
  const score = async (text, samples) => {
    const paper = plain(text);
    const said = await ear(samples, 'Écris exactement, mot pour mot, ce qui est dit dans cet enregistrement en français (parfois quelques mots seulement, pris au milieu d’une phrase ; parfois une lettre, puis une phrase). Les nombres en lettres. Écris aussi les hésitations (« euh ») et les petits mots ajoutés. Écris en toutes lettres les signes de ponctuation dits à voix haute, et eux seuls. Rien d’autre.', 0.2, 0);
    const diff = doubtsOf(paper, said.replace(/[.,;:!?]/g, ' '));
    const words = diff.map(d => `« ${d.paper.join(' ')} » / « ${d.heard.join(' ')} »`);
    const judged = await ear(samples, AGAIN([text], words.length ? words : ['every word']), 0.2, 1024);
    const wrong = judged && !/^\W*fine|\bfine\W*$/i.test(judged);
    return { points: diff.reduce((a, d) => a + Math.max(d.paper.length, d.heard.length), 0) + (wrong ? 5 : 0), said: [words.join(', '), wrong ? judged.slice(0, 150) : ''].filter(Boolean).join(' · ') };
  };
  const wanted = jobs.filter(x => keys.includes(x.key));
  let next = 0;
  // `spoken` belongs to one recording at a time: the lines are read before anything is asked for.
  const plans = [];
  for (const j of wanted) {
    spoken = [];
    await j.make();
    const lines = spoken.filter((l, i, a) => a.findIndex(x => x.text === l.text && x.voice === l.voice) === i);
    spoken = null;
    // Only the lines where the first ear doubted; all of them when it did not say where.
    const heard = path.join(HEARD, `${createHash('sha1').update(opened(j.key)).digest('hex')}.txt`);
    const at = fs.existsSync(heard) ? doubtsOf(plain(j.texts.join(' ')), fs.readFileSync(heard, 'utf8').split(/NOTE\s*:/)[0]).flatMap(d => [d.at, d.at + Math.max(0, d.paper.length - 1), ...(d.paper.length ? [] : [d.at - 1])]) : [];
    let from = 0;
    const touched = new Set(j.texts.filter(text => { const to = from + plain(text).length, hit = at.some(x => x >= from && x < to); from = to; return hit; }));
    plans.push({ j, lines: touched.size ? lines.filter(l => touched.has(l.text)) : lines });
  }
  console.log(`${plans.length} recordings, ${plans.reduce((a, p) => a + p.lines.length, 0)} lines to hear again`);
  await Promise.all([0, 1].map(async () => {
    while (next < plans.length) {
      const { j, lines } = plans[next++];
      const told = [];
      for (const { text, voice } of lines) {
        try {
          const first = await say(text, voice);
          let best = await score(text, first.samples), kept = fs.readFileSync(first.file), was = best.points;
          for (let take = 1; take <= 4 && best.points; take++) {
            const { samples, file } = await say(text, voice, { fresh: true });
            const now = await score(text, samples);
            if (now.points < best.points) { best = now; kept = fs.readFileSync(file); }
          }
          fs.writeFileSync(first.file, kept);
          if (was) told.push(`   ${was} → ${best.points} « ${text.slice(0, 90)} »${best.points ? ` STILL ${best.said}` : ''}`);
        } catch (e) { told.push(`   ✗ « ${text.slice(0, 60)} »: ${String(e.message).slice(0, 100)}`); }
      }
      publish(j.key, await j.make());
      console.log([`${j.id} ${j.no ?? ''} ${j.key}`, ...(told.length ? told : ['   nothing wrong in its lines'])].join('\n'));
    }
  }));
  console.log(`asked Google for ${spent.calls} new takes, ${(spent.seconds / 60).toFixed(1)} min of voice, about $${(spent.input / 1e6 + spent.output * VOICE_PRICE / 1e6).toFixed(2)}`);
}
const todo = jobs.filter(j => again || !fs.existsSync(soundFile(j.key)));
const words = todo.flatMap(j => j.texts).join(' ').split(/\s+/).length;
console.log(`${jobs.length} recordings, ${todo.length} to make: ${todo.reduce((a, j) => a + j.texts.length, 0)} lines, ${words} words, about ${Math.round(words / 175)} minutes of voice`);
if (check) await listenAgain();
else if (retake) await takeAgain();
else if (!list) {
  let next = 0, done = 0, failed = 0;
  // Two at a time, never more: see speech.mjs.
  await Promise.all([0, 1].map(async () => {
    while (next < todo.length) {
      const j = todo[next++];
      try { publish(j.key, await j.make()); done++; } catch (e) { failed++; console.log(`  ✗ ${j.id} ${j.key}: ${String(e.message).slice(0, 160)}`); }
      if (done % 20 === 0) console.log(`  … ${done}/${todo.length}`);
    }
  }));
  // Text in at $1 the million, sound out at VOICE_PRICE (gemini-3.8-flash-tts).
  console.log(`✓ ${done} made, ${failed} failed · asked Google ${spent.calls} times, ${(spent.seconds / 60).toFixed(1)} min of voice, about $${(spent.input / 1e6 + spent.output * VOICE_PRICE / 1e6).toFixed(2)}`);
}
fs.rmSync(TMP, { recursive: true, force: true });

// How long the listening papers really last.
for (const s of series.filter(x => x.skill === 'listening')) {
  const paper = paperOf(s);
  const secs = key => { const f = soundFile(key); return fs.existsSync(f) ? fs.statSync(f).size * 8 / (KBPS * 1000) : 0; };
  const total = paper.parts.reduce((a, p) => a + secs(p.sound) + 1 + p.items.reduce((b, i) => b + i.before + i.plays * secs(i.sound) + (i.plays - 1) * (i.gap ?? (i.qs.length > 2 ? 30 : 10)) + i.after, 0), 0);
  if (total) console.log(`${s.id}: ${(total / 60).toFixed(1)} min in the exam (announced ${s.seconds / 60})`);
}
