// De A à Z: all the pairs of the book and two hundred more, in alphabetical order.
import type { BookPages } from '../../inside/types';
import type { IndexPair, WordsData } from '../types';
import { chapter, ex, fin, open, own } from './make';
import { MORE } from './pairs';

const ROWS = 22;
/** What a pair is filed under: without its article, its *se* and its accents. */
const plain = (t: string) => t.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/’/g, '\'');
const filed = (t: string) => plain(t).replace(/^(les? |la |l'|un |une |se |s'|ne\u2026 )/, '').replace(/[^a-z ]/g, '');

export function repertoire(before: BookPages['chapters']) {
  // The words of the chapters keep their voices: these are the same recordings.
  const taught = before.flatMap((c, i) => c.sheets.flatMap(s => s.blocks).flatMap(b => (b.k === 'view' && b.id === 'words' && (b.data as WordsData).side === 0 ? (b.data as WordsData).list : []).map((t): IndexPair => ({ a: t.a, b: t.b, c: i + 1 }))));
  const more = MORE.map(([a, b, x, y]): IndexPair => ({ a: { fr: a, en: x }, b: { fr: b, en: y }, mute: true }));
  const all = [...taught, ...more].sort((p, q) => (filed(p.a.fr) < filed(q.a.fr) ? -1 : 1));
  const parts = Array.from({ length: Math.ceil(all.length / ROWS) }, (_, i) => all.slice(i * ROWS, (i + 1) * ROWS));
  const letter = (p: IndexPair) => filed(p.a.fr)[0].toUpperCase();
  const sheets = parts.flatMap((list, i) => {
    const from = letter(list[0]), to = letter(list[list.length - 1]);
    return ([0, 1] as const).map(side => own(`${i + 1}${side ? 'b' : ''}`, 'index', { head: `Words from ${from} to ${to}, and their opposites.`, of: i + 1, letters: [from, to], side, list }));
  });
  const letters: Record<string, string> = {};
  parts.forEach((list, i) => list.forEach(p => { letters[letter(p)] ??= `repertoire-${i + 1}`; }));
  const half = parts.length;

  return chapter('repertoire',
    open('Du premier mot au dernier, de A comme absent à Z comme zéro.', 'From the first word to the last, from A for absent to Z for zero.', [
      `${all.length} pairs, in alphabetical order`,
      'Look for a word, in French or in English',
      'Hide one side, and find it again',
    ]),
    own('chercher', 'find', { head: 'A page to look for a word and its opposite.', fr: 'Chercher', en: 'A word, in French or in English: its opposite comes with it.', letters, list: all.map(p => [p.a.fr, p.b.fr, p.a.en, p.b.en, p.c ?? 0]) }),
    own('hasard', 'draw', { head: 'A word at random: do you know its opposite?', fr: 'Au hasard', en: 'One word out of the index. Say its opposite, then turn over the night.', list: all.map(p => [p.a.fr, p.b.fr, p.a.en, p.b.en, p.c ?? 0]) }),
    ...sheets.slice(0, half),
    ex('verbes', { kind: 'type', title: 'Turn the verb round', how: 'Write the contrary, in the same tense.', items: [
      { q: 'L’avion ne décolle pas, il ___.', verb: 'décoller', answers: ['atterrit'], why: '*Décoller, atterrir*: from the ground, to the ground. It goes like *finir*.' },
      { q: 'La voiture ne ralentit pas, elle ___ !', verb: 'ralentir', answers: ['accélère'], why: '*Accélérer*: *elle accélère*, with **è** before a silent *e*.' },
      { q: 'Il ne rit pas, il ___.', verb: 'rire', answers: ['pleure'], why: '*Rire, pleurer*.' },
      { q: 'Les prix ne baissent pas, ils ___.', verb: 'baisser', answers: ['augmentent', 'montent'], why: '*Augmenter* and *diminuer*; prices also go up and down: *monter, baisser*.' },
      { q: 'On ne construit pas la maison, on la ___.', verb: 'construire', answers: ['détruit', 'démolit'], why: '*Construire, détruire*: they go the same way.' },
      { q: 'Je ne dépense pas, j’___.', verb: 'dépenser', answers: ['économise', 'épargne'], why: '*Économiser*, to save money. *J’économise*.' },
    ] }),
    ex('choix', { kind: 'choose', title: 'It depends on the thing', how: 'Look at the noun, then choose the contrary.', items: [
      { q: 'Ce pain n’est pas frais, il est ___.', fr: true, options: [{ text: 'chaud', why: 'Bread that is still warm is very fresh.' }, { text: 'rassis', ok: true, why: 'For bread: *frais* and *rassis*.' }, { text: 'pourri', why: 'That is for fruit.' }] },
      { q: 'Cette viande n’est pas grasse, elle est ___.', fr: true, options: [{ text: 'maigre', ok: true, why: 'For meat: *gras* and *maigre*.' }, { text: 'mince', why: 'That is for a person, or a slice.' }, { text: 'légère', why: 'That is for a weight, or a meal.' }] },
      { q: 'La photo n’est pas nette, elle est ___.', fr: true, options: [{ text: 'sale', why: 'It is not dirty: one cannot see the edges.' }, { text: 'sombre', why: 'That is a picture without light.' }, { text: 'floue', ok: true, why: 'For a picture: *net* and *flou*. Feminine: *nette, floue*.' }] },
      { q: 'Ce tissu n’est pas uni, il est ___.', fr: true, options: [{ text: 'divisé', why: 'That is the contrary of *uni* for a country.' }, { text: 'à motifs', ok: true, why: 'For a fabric, *uni* is plain: one colour.' }, { text: 'seul', why: 'A fabric is never lonely.' }] },
    ] }),
    ...sheets.slice(half),
    ex('tri', { kind: 'sort', title: 'A pair, or not a pair?', how: 'Some of these words look like opposites, and are not. Put each card on its side.', trays: ['Opposites', 'Not opposites'], cards: [
      { front: 'l’expéditeur / le destinataire', back: 'the sender / the addressee', tray: 0, why: 'One sends the letter, the other receives it. Aurore knows them both.' },
      { front: 'sensible / raisonnable', back: 'sensitive / reasonable', tray: 1, why: '*Sensible* is sensitive. Its contrary is *insensible*.' },
      { front: 'l’aîné / le cadet', back: 'the elder / the younger', tray: 0, why: 'The elder, the younger.' },
      { front: 'chercher / rechercher', back: 'to look for / to search', tray: 1, why: '*Rechercher* is to look for something with great care.' },
      { front: 'grave / aigu', back: 'low / high-pitched', tray: 0, why: 'For a sound: low, high.' },
      { front: 'savoir / ignorer', back: 'to know / not to know', tray: 0, why: '*Ignorer* is not to know.' },
      { front: 'passer / dépasser', back: 'to pass / to overtake', tray: 1, why: '*Dépasser* is to overtake: here *dé-* undoes nothing.' },
      { front: 'inspirer / expirer', back: 'to breathe in / to breathe out', tray: 0, why: 'The air comes in, the air goes out.' },
    ], fr: true }),
    fin,
  );
}
