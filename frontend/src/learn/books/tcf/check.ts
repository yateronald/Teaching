// « Read it over »: what a few simple rules can see in a text. It is not a
// marker, and the page says so: it asks questions, it never gives a mark.
import type { Theme } from './types';
import { wordsOf } from './views/look';

/** `good`: something that is there and that counts. */
export interface Remark { text: string; good?: true }
/** `title`: written apart, because its words are counted apart. */
export interface Paper { task: 1 | 2 | 3; part?: 1 | 2; title?: string; text: string; min: number; max: number; prompt: string; theme?: Theme }

const flat = (s: string) => s.toLowerCase().replace(/[’`´]/g, "'").replace(/[«»“”"()…]/g, ' ').replace(/\s+/g, ' ');
const has = (text: string, words: string) => new RegExp(`(?<![\\p{L}'-])(?:${words})(?![\\p{L}-])`, 'iu').exec(text)?.[0];

const LINKS = ["d'abord", 'tout d\'abord', 'ensuite', 'puis', 'enfin', 'finalement', 'de plus', 'en outre', 'par ailleurs', 'en effet', 'car', 'parce qu(?:e|\')', 'puisqu(?:e|\')', 'par exemple', 'ainsi', 'notamment', "à titre d'exemple", 'donc', "c'est pourquoi", 'par conséquent', 'si bien qu(?:e|\')', 'mais', 'cependant', 'pourtant', 'toutefois', 'néanmoins', 'en revanche', 'au contraire', "à l'inverse", 'tandis qu(?:e|\')', 'alors qu(?:e|\')', 'certes', 'même si', 'bien qu(?:e|\')', 'à condition (?:que|qu\'|de)', 'pourvu qu(?:e|\')', 'en définitive', 'en somme', 'pour conclure', "d'une part", "d'autre part", 'soudain', 'tout à coup', 'le lendemain', 'pendant que', 'grâce (?:à|au|aux)'];
/** In a story, the words of time carry the text as much as the others. */
const TIMES = ['il y a \\p{L}+ (?:jours?|semaines?|mois|ans?|heures?)', 'quand', 'lorsqu(?:e|\')', 'dès', 'alors', 'un (?:jour|matin|soir)', 'ce (?:jour|matin|soir)-là', '\\p{L}+ derni(?:er|ère)', 'le (?:soir|matin)', "l'après-midi", 'le premier jour', 'au (?:début|départ|bout)', 'à la fin', '(?:à|vers) (?:midi|minuit|\\d+ (?:h|heures))', 'à cette époque', 'à ce moment-là', 'heureusement', 'malheureusement', "aujourd'hui", 'depuis', 'pendant', 'après', 'avant'];
const SMS = 'slt|stp|svp|bcp|tjrs|tjs|pr|ds|qd|tt|ts|pk|pq|vs|cc|mdr|lol|jsp|jspr|chui|ouais|2m1|vi1';
const MISTAKES: [RegExp, string][] = [
  [/(?<!\p{L})s(?:i|') ?(?:j'|je |tu |il |elle |on |nous |vous |ils |elles )(\p{L}+(?:rais|rait|rions|riez|raient))(?!\p{L})/iu, 'After *si*, the verb is never in the conditional: *si j’avais*, not *si j’aurais*.'],
  [/faut que tu (?:viens|fais|vas|es|as|peux|prends)(?!\p{L})/iu, '*Il faut que* is followed by the subjunctive: *que tu viennes, que tu fasses*.'],
  [/(?<!\p{L})à le(?!\p{L})/iu, '*À le* becomes *au*.'],
  [/(?<!\p{L})(?<!en train )de le (?!\p{L}+(?:er|ir|re)(?!\p{L}))/iu, '*De le* becomes *du* before a noun.'],
  [/(?<!\p{L})beaucoup des(?!\p{L})/iu, '*Beaucoup de* + noun: *beaucoup de gens*.'],
  [/(?<!\p{L})les gens (?:est|a|va|fait)(?!\p{L})/iu, '*Les gens* is plural: *les gens sont, ont, vont, font*.'],
  [/(?<!\p{L})chaque \p{L}+ (?:ont|sont|font|vont)(?!\p{L})/iu, '*Chaque* is singular: *chaque personne a*.'],
  [/plus meilleur/iu, '*Meilleur* already means “better”: take *plus* away.'],
  [/malgré qu/iu, '*Malgré* + noun, or *bien que* + subjunctive. Never *malgré que*.'],
  [/rappell?\p{L}* d(?:e|u|es)(?!\p{L})/iu, '*Se rappeler quelque chose*, with no *de*. Or *se souvenir de*.'],
  [/appliqu\p{L}+ (?:pour|à) (?:ce|un|le|cet|votre)(?!\p{L})/iu, 'To apply for a job: *postuler à*.'],
  [/fai(?:t|re|sait) (?:du|de|pas de) sens/iu, 'To make sense: *avoir du sens*.'],
  [/(?:suis|étais|sommes) (?:très |si |trop )?excitée?s?(?!\p{L})/iu, 'To be excited about something: *avoir hâte de*.'],
  [/(?<!\p{L})c'est pas(?!\p{L})|(?<!\p{L})je sais pas(?!\p{L})/iu, 'In writing, the *ne* comes back: *ce n’est pas, je ne sais pas*.'],
  [/(?<!\p{L})(?:elle|elles) (?:est|sont) (?:parti|allé|arrivé|venu|sorti|resté|né|devenu|rentré|tombé)s?(?!\p{L})/iu, 'With *être*, the participle agrees: *elle est partie, elles sont venues*.'],
];

/** The longest run of words that also stands in another text. */
function copied(text: string, source: string, least: number) {
  const words = flat(text).replace(/[.,;:!?]/g, '').split(' ').filter(Boolean);
  const from = ` ${flat(source).replace(/[.,;:!?]/g, '').replace(/\s+/g, ' ')} `;
  for (let size = Math.min(16, words.length); size >= least; size--)
    for (let i = 0; i + size <= words.length; i++) { const run = words.slice(i, i + size).join(' '); if (from.includes(` ${run} `)) return run; }
  return '';
}

/** The words that count: the subject line of an e-mail does not. */
export const countOf = (text: string) => wordsOf(text.replace(/^\s*objet\s*:.*(\n|$)/i, '')).length;

export function readOver({ task, part, title, text, min, max, prompt, theme }: Paper): Remark[] {
  const out: Remark[] = [];
  const say = (t: string, good?: true) => out.push(good ? { text: t, good } : { text: t });
  const t = flat(text);
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
  const n = countOf(text);
  if (n < min) say(`${n} words: ${min - n} more to reach ${min}. Which point could take one more detail?`);
  else if (n > max) say(`${n} words: ${n - max} too many. Take out what does not answer the prompt.`);
  else say(`${n} words: inside the range.`, true);

  const sms = has(t, SMS);
  if (sms) say(`*${sms}*: write the word in full. Text-message style loses points.`);
  for (const [rule, why] of MISTAKES) { const found = rule.exec(t); if (found) say(`“${found[0].trim()}”. ${why}`); }
  const copy = copied(text, prompt, 7);
  if (copy) say(`“${copy}” comes straight from the prompt. Say it your own way.`);
  const long = text.split(/[.!?…\n]+/).map(s => wordsOf(s).length).sort((a, b) => b - a)[0] ?? 0;
  if (long > (task === 1 ? 26 : 36)) say(`One of your sentences has ${long} words. Could you cut it in two?`);

  if (task === 1) {
    if (lines.length && !/[,!]$/.test(lines[0].replace(/^objet.*/i, ',')) && wordsOf(lines[0]).length > 5) say('Does your message start with a greeting, on a line of its own? *Bonjour Madame Roy,*');
    if (lines.length > 1 && wordsOf(lines[lines.length - 1]).length > 5) say('The last line should be your signature, after a closing formula.');
    const tu = has(t, "tu|te|toi|ton|ta|tes|t'(?=\\p{L})"), vous = has(t, 'vous|votre|vos');
    if (tu && vous) say(`You use *${tu}* and *${vous}*. If you are writing to one person, choose one of them and keep it.`);
  }
  if (task === 2) {
    if (!title?.trim()) say('Your story still needs a title.');
    else if (wordsOf(title).length > 12) say('Your title is long. Three to eight words catch the eye better.');
    if (!/\p{L}+(?:ait|aient|ais|ions|iez)(?!\p{L})/u.test(t.replace(/(?<!\p{L})(?:mais|jamais|frais|français|anglais|fait|parfait|sait|plaît)(?!\p{L})/gu, ''))) say('I see no imparfait. What was the weather like, the place, your mood?');
    if (!has(t, "(?:ai|as|a|avons|avez|ont|suis|es|est|sommes|êtes|sont|j'ai|m'a|m'ont|l'ai|s'est) (?:\\p{L}+ )?\\p{L}+(?:é|ée|és|ées|i|ie|is|it|u|ue|us|ues|ert|ait)")) say('I see no passé composé. What happened?');
    if (!/ador|surpris|heureu|ravi|peur|bonheur|déçu|ému|émouvant|émerveill|fier|fière|inoubliable|merveilleu|stress|content|appris|appréci|aimé|préféré|joie|joyeu|plaisir|triste|magnifique|touché|marqué|désespér|soulag|impatien|confiance|aux anges|pleur/u.test(t)) say('Events, but no feelings yet. How was it for you?');
    if (!/(?<!\p{L})(?:vous|votre|vos)(?!\p{L})|\?|recommande|conseille/u.test(t + text)) say('Your readers are still waiting for a word: a question, or some advice.');
  }
  if (task === 3 && part === 1) {
    const me = has(t, "je|j'\\p{L}+|à mon avis|pour ma part|personnellement|selon moi|mon opinion");
    if (me) say(`*${me}*: Part 1 stays neutral. Keep your opinion for Part 2.`);
    if (theme) {
      const docs = theme.docs.map(d => d.text.map(s => s[0]).join(' ')).join(' ');
      const run = copied(text, docs, 6);
      if (run) say(`“${run}” is copied from a document. Change the words, then the sentence.`);
      const names = theme.docs.map(d => flat(d.who[0].split(',')[0]));
      const first = t.includes(names[0]) || /premier (?:document|auteur|texte)|première auteure|document 1/.test(t), second = t.includes(names[1]) || /(?:second|deuxième) (?:document|auteur|texte)|seconde auteure|document 2/.test(t);
      if (!first || !second) say(`I find only ${first || second ? 'one of the two authors' : 'neither of the two authors'}. Name both: ${theme.docs.map(d => d.who[0].split(',')[0]).join(' and ')}.`);
    }
    if (!has(t, "en revanche|au contraire|à l'inverse|à l'opposé|tandis que|alors que|tandis qu'|alors qu'|mais|cependant|pourtant|de son côté|quant à") && !/, (?:lui|elle),/.test(t)) say('Nothing opposes the two opinions yet. Try *en revanche* or *au contraire*.');
  }
  if (task === 3 && part === 2) {
    if (!has(t, "à mon avis|pour ma part|personnellement|selon moi|je pense|je suis|je crois|je rejoins|je ne partage|il me semble")) say('Where do you stand? Say it in the first sentence: *Pour ma part, …*');
    if (!has(t, "par exemple|ainsi|notamment|comme|à titre d'exemple")) say('No example yet. One precise example is worth two ideas.');
    if (!has(t, 'en définitive|en somme|pour conclure|en conclusion|tout bien considéré|pour finir|finalement|enfin|tout dépend')) say('Is there a conclusion? *En définitive, … · En somme, …*');
  }
  if (task !== 1) {
    const links = [...new Set((task === 2 ? [...LINKS, ...TIMES] : LINKS).map(l => has(t, l)).filter((x): x is string => !!x))];
    if (part === 1 && !links.length) return out;
    if (links.length >= (part === 1 ? 1 : task === 2 ? 4 : 5)) say(`${links.length === 1 ? 'A linking word' : `${links.length} different linking words`}: *${links.slice(0, 6).join(', ')}*.`, true);
    else say(`${links.length === 0 ? 'No linking word' : links.length === 1 ? 'Only one linking word' : `Only ${links.length} linking words`} so far. ${task === 3 ? 'Aim for six in the whole of Task 3.' : 'Your story needs a few more to hold together.'}`);
  }
  return out;
}
