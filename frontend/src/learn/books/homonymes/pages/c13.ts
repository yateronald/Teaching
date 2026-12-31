// 13. Le jeu complet: the whole pack by letter and by sound, the tests on one page, a dictation, and
// the last game against Odette.
import type { BookPages } from '../../inside/types';
import type { FamilyData, Tone } from '../types';
import { chapter, ex, game, l, plate, s, scene, text, view } from './make';

type Chapter = BookPages['chapters'][number];
/** The page of each family, in the chapters before this one. */
const pages = (list: Chapter[]) => Object.fromEntries(list.flatMap(c => c.sheets.flatMap(x => x.blocks.flatMap(b => {
  if (b.k !== 'view') return [];
  const d = b.data as (Partial<FamilyData> & { list?: FamilyData[] }) | undefined;
  return (d?.members ? [d as FamilyData] : (d?.list ?? []).filter(f => f.members)).map(f => [f.id, x.id]);
}))));
const c = (art: string, w: string, pic: string, ipa: string, tone: Tone) => ({ art, w, pic, ipa, tone });
export const complet = (before: Chapter[]) => chapter('complet', 'f', [
  { spot: 'a', fr: 'le **cerf** qui **sert**', en: 'the stag who is serving', v: 'm' },
  { spot: 'b', fr: '**le maire**', en: 'the mayor', v: 'f' },
  { spot: 'c', fr: 'un **comte** qui **compte**', en: 'a count who is counting', v: 'm2' },
  { spot: 'd', fr: 'le **cou** de la girafe', en: 'the giraffe’s neck', v: 'f2' },
  { spot: 'e', fr: 'un **cygne** qui fait **signe**', en: 'a swan that is waving', v: 'f' },
  { spot: 'f', fr: 'la **poêle** et son œuf', en: 'the pan and its egg', v: 'f2' },
],
  plate('Un ver dans un verre, et le jeu est complet !', 'A worm in a glass, and the pack is complete! All your old friends have come to the party.'),
  scene('carte', { fr: 'La carte qui manque', en: 'Last Sunday of the winter. The cards are counted, and one is missing.', art: 'complet', lines: [
    l('nadia', 'Il manque une carte. Où est passé le **ver** ?', 'There’s a card missing. Where has the worm gone?'),
    l('odette', 'Un **verre** ? Volontiers, merci !', 'A glass? With pleasure, thank you!'),
    l('sami', 'Mamie… Il est sous ton **coussin** !', 'Granny… It’s under your cushion!'),
    l('bruno', 'Avec le **cerf**, le **comte** et deux **as** !', 'With the stag, the count and two aces!'),
    l('odette', 'Je les gardais au chaud, **c’est** tout.', 'I was keeping them warm, that’s all.'),
    l('nadia', 'Bon. On range, ou on refait une partie ?', 'Right. Shall we put it away, or play again?'),
  ], end: 'It is still raining on Port-Avel. Nobody puts anything away.' }),
  view('album', 'album', { by: 'letter', at: pages(before) }),
  view('sons', 'album', { by: 'sound', at: pages(before) }),
  text('tests',
    { k: 'head', kicker: 'All the tests on one page', text: 'Le pense-bête' },
    { k: 'grid', cols: ['Between…', 'try…', 'It fits? Write…'], widths: '1.15fr 1fr 1fr', rows: [
      ['*a, à*', '*avait*', '*a*'],
      ['*et, est*', '*était*', '*est*'],
      ['*on, ont*', '*avaient*', '*ont*'],
      ['*son, sont*', '*étaient*', '*sont*'],
      ['*ce, se*', '*me*, with *je*', '*se*'],
      ['*c’est, s’est*', '*cela est*', '*c’est*'],
      ['*ces, ses*', '*mes*', '*ses*'],
      ['*ou, où*', '*ou bien*', '*ou*'],
      ['*la, l’a*', '*l’avait*', '*l’a*'],
      ['*peu, peut*', '*pouvait*', '*peut*'],
      ['*leur, leurs*', '*lui*', '*leur*, no *s*'],
      ['*sans, s’en*', '*avec*', '*sans*'],
      ['*quel, qu’elle*', '*qu’il*', '*qu’elle*'],
      ['*-é, -\u2060er*', '*vendre*', '*-\u2060er*'],
    ] }),
  text('reflexes',
    { k: 'head', kicker: 'For all the others', text: 'Cinq réflexes' },
    { k: 'keep', items: [
      '**Ask the cousins.** A silent letter often speaks in a word of the same family: *dent, dentiste*; *sang, sanguin*; *grand, grande*; *galop, galoper*.',
      '**Look under the apostrophe.** It always hides a word: *l’a* is *la* or *le*, and *a*.',
      '**Listen to the article.** *Le tour, la tour; un moule, une moule*: nothing else tells them apart.',
      '**Remove the hat.** A circumflex often stands for a lost *s* that English has kept: *hôpital, forêt, île*.',
      '**Read the whole sentence.** Alone, [vɛʁ] means nothing. In front of *de vin*, there is no doubt left.',
    ] },
    { k: 'note', text: 'And if you are still in doubt? Change the word. *Vers la mer* or *au bord de l’eau*: French has always got another card to play.' }),
  ex('dimanche', { kind: 'fill', title: 'Un dernier dimanche', how: 'Put the nine words back. Read to the end of the sentence before you choose.', items: [
    { text: ['Il pleut sur le [port]. Odette [sert] le [thé] avec des crêpes.', 'Bruno [compte] les cartes : il en manque [vingt] ! Sami cherche [sous] la table.', '« Elles [sont] toutes dans le [pot] de fleurs ! » dit Nadia. « [Quelle] surprise ! » répond Odette.'], en: ['It’s raining on the harbour.', 'Odette is serving…', '…the tea with pancakes.', 'Bruno is counting the cards.', 'Twenty of them are missing!', 'Sami is looking under the table.', '“They’re all…', '…in the flowerpot!” says Nadia.', '“What a surprise!” says Odette.'] },
  ] }),
  ex('lettre', { kind: 'spot', title: 'La lettre d’Odette', how: 'Odette writes to Monsieur Ver, without her glasses. Find the seven mistakes.', mistakes: 7, miss: 'This word is right. Even Odette knows that one.', text: [
    'Cher Monsieur [Vert=>Ver|He is green, but his name is the worm’s.],',
    'Merci pour ce beau jeu. J’ai beaucoup [jouer=>joué|*J’ai vendu*: so *joué*, with *-é*.] avec ma famille.',
    'Mon (fils|Right: and one hears the *s*.), le [mère=>maire|*Le*, and he wears a sash.], croit que je triche. Moi !',
    'Je n’ai [prix=>pris|*Prendre*: *j’ai pris*. *Le prix* is the price.] que trois cartes, et je ne sais plus [ou=>où|*Ou bien* does not fit: a place.] elles (sont|Right: *étaient*.).',
    'Regardez donc [sou=>sous|*Un sou* is a coin.] le coussin.',
    'J’ai un peu [mâle=>mal|*Le mâle* is a male. This one hurts.] au dos. À dimanche !',
  ] }),
  ex('difficile', { kind: 'choose', title: 'Les cinq plus difficiles', how: 'Even the French hesitate over these. Use your tests.', items: [
    { q: 'Elle ___ lavé les mains.', fr: true, options: [{ text: 's’est', ok: true, why: '*Je me suis lavé les mains*: *me*, so *s’*.' }, { text: 'c’est', why: '*Cela est lavé les mains*? No.' }, { text: 'ses', why: 'In front of a verb? No: *ses mains*.' }] },
    { q: 'Nos voisins ont vendu ___ maison.', fr: true, options: [{ text: 'leurs', why: 'They had several houses? Then *leurs maisons*.' }, { text: 'l’heure', why: 'One cannot sell the time.' }, { text: 'leur', ok: true, why: 'Several owners, one house.' }] },
    { q: 'Il faut que j’___ du courage.', fr: true, options: [{ text: 'ai', why: '*Que nous ayons*: it is the subjunctive.' }, { text: 'aie', ok: true, why: '*Il faut que nous ayons*: the subjunctive, *que j’aie*.' }, { text: 'est', why: '*J’est* does not exist.' }] },
    { q: '___ à moi, je reste ici.', fr: true, options: [{ text: 'Quant', ok: true, why: '*Quant à* always has a *t*: as for me.' }, { text: 'Quand', why: '*Lorsque à moi*? No.' }, { text: 'Qu’en', why: 'It hides *que* and *en*: *qu’en dis-tu ?*' }] },
    { q: 'Vous pouvez ___ la fenêtre ?', fr: true, options: [{ text: 'fermé', why: '*Pouvez vendu*? No.' }, { text: 'fermez', why: 'Two verbs in *-ez* side by side? The second one stays whole.' }, { text: 'fermer', ok: true, why: '*Vous pouvez vendre*: so *-\u2060er*.' }] },
  ] }),
  ex('couper', { kind: 'match', title: 'Coupez où vous voulez', how: 'The same sounds, cut in another place. Read them aloud, and tie each pair.', start: 'Begin on the left: touch a word, then the one that sounds the same.', pairs: [
    { left: 'l’avis', right: 'la vie', why: '[lavi]: the opinion, and life.' },
    { left: 'l’attente', right: 'la tente', why: '[latɑ̃t]: the wait, and the tent.' },
    { left: 'l’alarme', right: 'la larme', why: '[lalaʁm]: the alarm, and the tear.' },
    { left: 'l’affiche', right: 'la fiche', why: '[lafiʃ]: the poster, and the index card.' },
    { left: 'l’amie', right: 'la mie', why: '[lami]: the friend, and the soft part of the bread.' },
    { left: 'trop heureux', right: 'trop peureux', why: '[tʁopøʁø], with the liaison: too happy, and too fearful.' },
  ] }),
  ex('double', { kind: 'type', title: 'Un son, deux mots', how: 'The first word is there. Write the other one, which sounds exactly the same.', items: [
    { q: 'Le ver boit un ___ d’eau.', verb: 'glass', answers: ['verre'], why: '*Un verre*, two *r* and an *e*.' },
    { q: 'La mère du maire aime la ___.', verb: 'sea', answers: ['mer'], why: 'Three letters are enough for the sea.' },
    { q: 'Le comte lit un ___.', verb: 'tale', answers: ['conte'], why: 'With an *n*, like *raconter*.' },
    { q: 'Ma tante dort sous la ___.', verb: 'tent', answers: ['tente'], why: 'With an *e*, as in English.' },
    { q: 'Elle coud, elle a mal au ___.', verb: 'neck', answers: ['cou'], why: 'The neck has no silent letter at the end.' },
    { q: 'Il a faim jusqu’à la ___.', verb: 'end', answers: ['fin'], why: '*La fin*, like *finir*.' },
  ] }),
  ex('derniere', { kind: 'cross', title: 'Dernière donne', how: 'Touch the word that is wrong.', items: [
    '[Sans|S’en|*Avec ses lunettes* works too: *sans*.] ses lunettes, il ne voit rien.',
    'On se retrouve [près|prêt|*Loin du phare* works too: *près*.] du phare.',
    'Passe-moi [la|le|For eggs, *la poêle*. *Le poêle* heats the room.] poêle, je fais des œufs.',
    'Tu n’en veux [plus|plu|*Il a plu* is rain, *il m’a plu* is pleasure. Here, it is *plus*.] ?',
    'Le chien a [mangé|manger|*Le chien a vendu*: so *mangé*.] mon gâteau.',
    'Vous avez [gagné|gagnez|*Vous avez vendu*: so *gagné*. Well done!] !',
  ] }),
  ex('titre', { kind: 'order', title: 'Trois phrases pour finir', how: 'Put them in order, and read them to somebody. They will ask you to say them again.', items: [
    { words: ['Le ver vert', 'va', 'vers', 'le verre vert.'], en: 'The green worm goes to the green glass.', why: 'Five words of the first family, one sound.' },
    { words: ['La mère', 'du maire', 'est', 'à la mer.'], en: 'The mayor’s mother is at the seaside.', why: 'And the mayor is looking for his cards.' },
    { words: ['Cent comtes', 'content', 'cent', 'contes.'], en: 'A hundred counts tell a hundred tales.', why: '[sɑ̃kɔ̃t kɔ̃t sɑ̃kɔ̃t]: say it, and look at their faces.' },
  ] }),
  game('dictee', 'dictee', 'La dictée de Monsieur Ver', 'Listen, read the English, and write the sentence in French.', 6, { rounds: [
    { say: s('Le maire et sa mère sont à la mer.', 'The mayor and his mother are at the seaside.', 'f'), ipa: 'lə mɛʁ e sa mɛʁ sɔ̃t‿a la mɛʁ', why: 'Three times the same sound; *étaient*, so *sont*; and *à*, for *avait* does not fit.' },
    { say: s('Il a perdu ses clés, mais c’est sans importance.', 'He has lost his keys, but it doesn’t matter.', 'm'), ipa: 'il a pɛʁdy se kle mɛ sɛ sɑ̃z‿ɛ̃pɔʁtɑ̃s', why: '*His* keys: *ses*. *Cela est*: *c’est*. The opposite of *avec*: *sans*.' },
    { say: s('Où sont vos verres ? Vers la fenêtre.', 'Where are your glasses? Towards the window.', 'f2'), ipa: 'u sɔ̃ vo vɛʁ | vɛʁ la fənɛtʁ', why: '*Où* asks for a place. Glasses, and then a direction: *vers* has its *s* for good.' },
    { say: s('On a compté cent moutons sans dormir.', 'We counted a hundred sheep without sleeping.', 'm2'), ipa: 'ɔ̃n‿a kɔ̃te sɑ̃ mutɔ̃ sɑ̃ dɔʁmiʁ', why: '*Il a vendu*: *on a compté*. Then a hundred, *cent*, and without, *sans*.' },
    { say: s('Quand il pleut, leurs enfants peuvent jouer ici.', 'When it rains, their children can play here.', 'f'), ipa: 'kɑ̃t‿il plø lœʁz‿ɑ̃fɑ̃ pœv ʒwe isi', why: '*Lorsque*: *quand*. Several children: *leurs*. And *peuvent vendre*: *jouer*.' },
    { say: s('Ce soir, j’ai mis du sel dans mon thé.', 'This evening, I put salt in my tea.', 'm2'), ipa: 'sə swaʁ ʒe mi dy sɛl dɑ̃ mɔ̃ te', why: '*Ce* in front of a noun, *sel* from the table, *thé* with its *h*. Poor Bruno!' },
  ] }),
  game('bataille', 'bataille', 'La revanche d’Odette', 'Two cards are turned over. Do they sound the same? Right at once, they are yours. If not, Odette takes them.', 12, { pick: ['Même son !', 'Pas pareil !'], rounds: [
    { cards: [c('la', 'mère', 'mother', 'mɛʁ', 'r'), c('le', 'maire', 'mayor', 'mɛʁ', 'b')], ok: 0, why: 'You met them at the seaside, in chapter 6.' },
    { cards: [c('le', 'dessert', 'dessert', 'desɛʁ', 'y'), c('le', 'désert', 'desert', 'dezɛʁ', 'y')], ok: 1, why: 'Two *s* say [s], one *s* says [z].' },
    { cards: [c('l’', 'encre', 'ink', 'ɑ̃kʁ', 'b'), c('l’', 'ancre', 'anchor', 'ɑ̃kʁ', 'k')], ok: 0, why: '*En* and *an* are one sound.' },
    { cards: [c('les', 'cheveux', 'longhair', 'ʃəvø', 'r'), c('les', 'chevaux', 'horses', 'ʃəvo', 'k')], ok: 1, why: '*Eu* is not *au*.' },
    { cards: [c('le', 'cerf', 'stag', 'sɛʁ', 'g'), c('la', 'serre', 'greenhouse', 'sɛʁ', 'g')], ok: 0, why: 'One does not hear the *f* of *cerf*.' },
    { cards: [c('les', 'os', 'bones', 'o', 'k'), c('l’', 'eau', 'water', 'o', 'b')], ok: 0, why: '*Un os* [ɔs], but *des os* [o]: a trap of Odette’s!' },
    { cards: [c('le', 'pull', 'jumper', 'pyl', 'r'), c('la', 'poule', 'hen', 'pul', 'y')], ok: 1, why: '*U* is not *ou*.' },
    { cards: [c('le', 'vin', 'wine', 'vɛ̃', 'r'), c('', 'vingt', 'twenty', 'vɛ̃', 'v')], ok: 0, why: 'Alone, *vingt* loses its *g* and its *t*.' },
    { cards: [c('la', 'tante', 'aunt', 'tɑ̃t', 'v'), c('la', 'tente', 'tent', 'tɑ̃t', 'g')], ok: 0, why: 'She is still sleeping under it.' },
    { cards: [c('le', 'bain', 'bath', 'bɛ̃', 'b'), c('le', 'banc', 'bench', 'bɑ̃', 'g')], ok: 1, why: 'Smile for *bain*, open your mouth for *banc*.' },
    { cards: [c('le', 'seau', 'bucket', 'so', 'r'), c('le', 'saut', 'jump', 'so', 'b')], ok: 0, why: 'And *le sceau*, and *le sot*: four words, one [so].' },
    { cards: [c('le', 'ver', 'worm', 'vɛʁ', 'g'), c('le', 'verre', 'glass', 'vɛʁ', 'b')], ok: 0, why: 'You would not have missed that one!' },
  ] }),
  view('familles', 'decks', {}));
