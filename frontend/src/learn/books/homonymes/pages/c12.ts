// 12. Poisson ou poison ? Words that are nearly alike, sentences that say two things, and the rebus.
import type { Said } from '../types';
import { chapter, done, ex, game, l, m, near, plate, s, scene, text } from './make';

const v = (ipa: string, w: string, art: string, pic: string, en: string, say: Said) => ({ ...m(w, art, pic, '', en, say), ipa });
const c = (pic: string, w: string, ipa: string, tone: string) => ({ pic, w, ipa, tone });
export const PRESQUE = chapter('presque', 'f2', [
  { spot: 'a', fr: 'le **désert**', en: 'the desert' },
  { spot: 'b', fr: 'un beau **dessert**', en: 'a fine dessert' },
  { spot: 'c', fr: 'mon **cousin**', en: 'my cousin' },
  { spot: 'd', fr: 'un **coussin** à pois', en: 'a spotted cushion' },
  { spot: 'e', fr: 'un petit **poisson**', en: 'a little fish' },
  { spot: 'f', fr: 'du **poison**', en: 'some poison' },
],
  plate('Mon cousin mange son dessert dans le désert.', 'My cousin is eating his dessert in the desert. One s too few, and lunch is full of sand.'),
  near({ id: 'poisson', name: 'Poisson, poison', sign: 'cross', tone: 'b', members: [
    v('pwasɔ̃', 'poisson', 'le', 'fishdish', 'the fish', s('Ce **poisson** est très frais.', 'This fish is very fresh.', 'f2')),
    v('pwazɔ̃', 'poison', 'le', 'poison', 'the poison', s('Attention, c’est du **poison** !', 'Careful, it’s poison!', 'm')),
  ], trick: 'Between two vowels, *ss* is the [s] of *six*, and a single *s* is the [z] of *zoo*.' },
  { id: 'dessert', name: 'Dessert, désert', sign: 'plate', tone: 'y', members: [
    v('desɛʁ', 'dessert', 'le', 'dessert', 'the dessert', s('Tu as encore faim pour le **dessert** ?', 'Do you still have room for dessert?', 'f')),
    v('dezɛʁ', 'désert', 'le', 'desert', 'the desert', s('La nuit, il fait froid dans le **désert**.', 'At night, it’s cold in the desert.', 'm2')),
  ], trick: 'As in English: the one that you want twice has two *s*. The desert has an accent as well.' }),
  near({ id: 'coussin', name: 'Coussin, cousin', sign: 'pair', tone: 'r', members: [
    v('kusɛ̃', 'coussin', 'le', 'cushion', 'the cushion', s('un **coussin** en plumes', 'a feather cushion', 'f2')),
    v('kuzɛ̃', 'cousin', 'le', 'cousin', 'the cousin', s('Mon **cousin** habite à Brest.', 'My cousin lives in Brest.', 'm')),
  ], trick: 'The cushion is stuffed with *s*. For the cousin, one is enough: [z], as in English.' },
  { id: 'cheveux', name: 'Cheveux, chevaux', sign: 'wave', tone: 'k', members: [
    v('ʃəvø', 'cheveux', 'les', 'longhair', 'the hair', s('Elle a les **cheveux** roux.', 'She has red hair.', 'f')),
    v('ʃəvo', 'chevaux', 'les', 'horses', 'the horses', s('Les **chevaux** peuvent dormir debout.', 'Horses can sleep standing up.', 'm2')),
  ], trick: '*Eu* as in *deux*, *au* as in *eau*. *Un cheval, des chevaux*, like *un journal, des journaux*.' }),
  near({ id: 'heures', name: 'Deux heures, douze heures', sign: 'clock', tone: 'g', members: [
    v('døzœʁ', 'deux heures', '', 'twooclock', 'two o’clock', s('Le train part à **deux heures**.', 'The train leaves at two.', 'm')),
    v('duzœʁ', 'douze heures', '', 'noon', 'twelve o’clock', s('Le musée ferme à **douze heures**.', 'The museum closes at twelve.', 'm2')),
  ], trick: 'So many trains missed for one vowel! To be safe, say *midi* and *quatorze heures*.' },
  { id: 'dessus', name: 'Au-dessus, au-dessous', sign: 'plus', tone: 'v', members: [
    v('odəsy', 'au-dessus', '', 'ontop', 'above', s('Le chat dort **au-dessus**.', 'The cat is sleeping above.', 'f2')),
    v('odəsu', 'au-dessous', '', 'below', 'below', s('Et la souris vit **au-dessous**.', 'And the mouse lives below.', 'f')),
  ], trick: '*Ou* goes down, like *sous*. *U* stays up, like *sur*: say *i*, and round your lips.' }),
  near({ id: 'pull', name: 'Pull, poule', sign: 'group', tone: 'r', members: [
    v('pyl', 'pull', 'le', 'jumper', 'the jumper', s('Mets un **pull**, il fait frais.', 'Put on a jumper, it’s chilly.', 'f2')),
    v('pul', 'poule', 'la', 'hen', 'the hen', s('La **poule** a pondu un œuf.', 'The hen has laid an egg.', 'm')),
  ], trick: '*Pull* comes from the English *pullover*, but it has taken the French *u*. It never sounds as in “to pull”!' },
  { id: 'bain', name: 'Bain, banc', sign: 'drop', tone: 'b', members: [
    v('bɛ̃', 'bain', 'le', 'bath', 'the bath', s('Je prends un **bain** chaud.', 'I’m having a hot bath.', 'f')),
    v('bɑ̃', 'banc', 'le', 'bench', 'the bench', s('On s’assoit sur ce **banc** ?', 'Shall we sit on this bench?', 'm2')),
  ], trick: 'For *bain*, smile. For *banc*, open your mouth. For *bon* [bɔ̃], round your lips. *Un bon bain sur un banc*!' }),
  near({ id: 'patte', name: 'Patte, pâte', sign: 'dot', tone: 'y', members: [
    v('pat', 'patte', 'la', 'paw', 'the paw', s('Le chien donne la **patte**.', 'The dog is giving its paw.', 'm')),
    v('pɑt', 'pâte', 'la', 'dough', 'the dough', s('Il faut laisser reposer la **pâte**.', 'You have to let the dough rest.', 'f2')),
  ], trick: 'With its hat, the *â* was once long and deep. In Québec, in Belgium, in Switzerland, it still is.' },
  { id: 'tache', name: 'Tache, tâche', sign: 'tilt', tone: 'k', members: [
    v('taʃ', 'tache', 'la', 'stain', 'the stain', s('Tu as une **tache** sur ta chemise.', 'You’ve got a stain on your shirt.', 'f')),
    v('tɑʃ', 'tâche', 'la', 'task', 'the task', s('C’est une **tâche** difficile.', 'It’s a difficult task.', 'm2')),
  ], trick: 'In France, most people now say [pat] and [taʃ] for all four: there, they have become true homonyms.' }),
  text('calembour',
    { k: 'head', kicker: 'Why the French laugh', text: 'Le calembour' },
    { k: 'p', text: 'A *calembour* is a pun: two words, one sound. Children adore them, adults sigh, and laugh all the same.' },
    { k: 'keep', items: [
      '**Quel fruit les poissons n’aiment-ils pas ?** *La pêche !* It is the peach, and it is fishing.',
      '**Quelle lettre peut-on boire ?** *Le T !* It sounds like *le thé*.',
      '**Pourquoi le ver est-il poète ?** *Il fait des vers !* You have known that family since the first chapter.',
    ] },
    { k: 'sub', text: 'Monsieur et Madame…' },
    { k: 'p', text: 'A classic of the school yard. One is given a surname, and has to find the first name: *Monsieur et Madame Térieur ont deux fils.* The answer? *Alain et Alex!* Say it quickly: *à l’intérieur, à l’extérieur*.' },
    { k: 'note', text: 'Did you have to read it twice? So does everybody. It is your turn, on the next pages.' }),
  scene('coussin', { fr: 'Un coussin de Brest', en: 'Odette’s back hurts, and Sami is wearing his headphones.', art: 'presque', lines: [
    l('odette', 'Sami, tu m’apportes un **coussin** ?', 'Sami, will you bring me a cushion?'),
    l('sami', 'Un **cousin** ? Mais ils sont tous à Brest !', 'A cousin? But they’re all in Brest!'),
    l('bruno', 'Pour son dos, Sami. Avec deux S !', 'For her back, Sami. With two s’s!'),
    l('sami', 'Ah, d’accord ! Et le **désert**, c’est bientôt ?', 'Oh, right! And is the desert coming soon?'),
    l('nadia', 'Avec un seul S, tu auras du sable, mon grand.', 'With a single s, you’ll get sand, my dear.'),
    l('odette', 'Et moi, je mangerai ton **dessert** !', 'And I shall eat your dessert!'),
  ], end: 'Between two vowels, one *s* says [z], two *s* say [s]. That is the whole difference between a cake and a lot of sand.' }),
  ex('serpent', { kind: 'sort', title: 'Le serpent ou l’abeille ?', how: 'Read aloud. Does the *s* in bold hiss like a snake, or buzz like a bee?', en: true, trays: ['[s], it hisses', '[z], it buzzes'], cards: [
    { front: 'un poi**ss**on rouge', back: 'un poi**ss**on rouge [s]', tray: 0, why: 'Two *s* between two vowels.' },
    { front: 'une ro**s**e', back: 'une ro**s**e [z]', tray: 1, why: 'One *s* between two vowels.' },
    { front: 'il**s** ont faim', back: 'il**s** ont faim [z]', tray: 1, why: 'A liaison: *they are hungry*.' },
    { front: 'ils **s**ont là', back: 'ils **s**ont là [s]', tray: 0, why: '*They are here*. *Ils sont, ils ont*: only the *s* tells them apart!' },
    { front: 'ma cou**s**ine', back: 'ma cou**s**ine [z]', tray: 1, why: 'One *s* between two vowels.' },
    { front: 'un oi**s**eau', back: 'un oi**s**eau [z]', tray: 1, why: 'One *s* between two vowels.' },
    { front: 'une ta**ss**e de thé', back: 'une ta**ss**e de thé [s]', tray: 0, why: 'Two *s* between two vowels.' },
  ] }),
  ex('message', { kind: 'spot', title: 'Le message dicté', how: 'Sami dictated this message, and his telephone misheard him. Repair the seven words.', mistakes: 7, miss: 'This one was heard correctly.', text: [
    'Salut Léa ! Samedi, on fait griller du [poison=>poisson|Otherwise, the evening will be short.] au jardin.',
    'Comme [désert=>dessert|Two *s*, or bring a camel.], il y a une tarte aux prunes.',
    'Viens à midi, donc à [deux=>douze|Midday is twelve o’clock, not two.] heures (précises|Right: it means *sharp*.).',
    'Prends un gros [poule=>pull|A hen is warm, but it does not like sleeves.], il fait frais.',
    'Prends un [cousin=>coussin|To sit on: two *s*.] aussi : les (bancs|Right: the benches.) sont durs !',
    'Mon [coussin=>cousin|This one is a person: one *s*.] de Brest sera là, avec ses deux [cheveux=>chevaux|With only two hairs, he would be nearly bald.].',
  ] }),
  ex('juste', { kind: 'choose', title: 'À une lettre près', how: 'One letter changes everything. Choose the right word.', items: [
    { q: 'J’étale la ___ avec un rouleau.', fr: true, options: [{ text: 'patte', why: 'Poor dog! *La patte* is its paw.' }, { text: 'pâte', ok: true, why: 'The dough, with a hat, like *le gâteau*.' }] },
    { q: 'Ranger ce garage, quelle ___ !', fr: true, options: [{ text: 'tâche', ok: true, why: 'A task.' }, { text: 'tache', why: 'It is a stain: *une tache de café*.' }] },
    { q: 'Mes voisins du ___ marchent sur ma tête.', fr: true, options: [{ text: 'dessous', why: 'They live below: they would hear you.' }, { text: 'dessus', ok: true, why: 'With *u*, like *sur*.' }] },
    { q: 'Au parc, un monsieur lit sur un ___.', fr: true, options: [{ text: 'banc', ok: true, why: '[bɑ̃]: open your mouth.' }, { text: 'bain', why: '[bɛ̃]: the book would get wet.' }, { text: 'bon', why: '*Bon* means good.' }] },
    { q: 'Elle se lave les ___ tous les deux jours.', fr: true, options: [{ text: 'chevaux', why: '[ʃəvo]: it would take her all day.' }, { text: 'cheveux', ok: true, why: '[ʃəvø]: the hair.' }] },
  ] }),
  ex('madame', { kind: 'pick', title: 'Monsieur et Madame…', how: 'Which first name makes a word? Say it aloud, in front of the surname.', cards: [
    { front: 'Monsieur et Madame **Bon** ont un fils.', hint: 'One often finds it in a sandwich.', options: ['Jean', 'Paul'], ok: 0, why: '*Jean Bon*: *jambon*, ham.' },
    { front: 'Monsieur et Madame **Versaire** ont une fille.', hint: 'There is a cake, and there are candles.', options: ['Lucie', 'Annie'], ok: 1, why: '*Annie Versaire*: *anniversaire*, birthday.' },
    { front: 'Monsieur et Madame **Tare** ont un fils.', hint: 'It has six strings.', options: ['Guy', 'Léo'], ok: 0, why: '*Guy Tare*: *guitare*.' },
    { front: 'Monsieur et Madame **Stiqué** ont une fille.', hint: 'Not simple at all.', options: ['Julie', 'Sophie'], ok: 1, why: '*Sophie Stiqué*: *sophistiqué*.' },
    { front: 'Monsieur et Madame **Croche** ont une fille.', hint: 'Someone puts the telephone down.', options: ['Sarah', 'Emma'], ok: 0, why: '*Sarah Croche*: *ça raccroche*, they are hanging up.' },
    { front: 'Monsieur et Madame **Golade** ont un fils.', hint: 'Everybody is laughing.', options: ['Tom', 'Larry'], ok: 1, why: '*Larry Golade*: *la rigolade*, a good laugh.' },
  ] }),
  ex('comble', { kind: 'match', title: 'Quel est le comble ?', wide: true, how: 'What is the silliest thing that can happen to each of them?', start: 'Begin on the left: touch a person, then the end of the joke.', pairs: [
    { left: 'un jardinier', right: 'raconter des salades', why: 'A gardener grows lettuces; but *raconter des salades* is to tell lies.' },
    { left: 'un électricien', right: 'ne pas être au courant', why: '*Le courant* is the current; *être au courant* is to know about it.' },
    { left: 'un boulanger', right: 'être dans le pétrin', why: '*Le pétrin* is the baker’s trough for the dough, and a fine mess.' },
    { left: 'une couturière', right: 'perdre le fil', why: 'To lose her thread, and to lose the thread of what she was saying.' },
    { left: 'un plombier', right: 'prendre la fuite', why: '*La fuite* is the leak; *prendre la fuite* is to run away.' },
    { left: 'un marin', right: 'avoir du vague à l’âme', why: '*La vague* is the wave; *avoir du vague à l’âme* is to feel blue.' },
  ] }),
  ex('enseignes', { kind: 'cross', title: 'Les enseignes', how: 'The French love a pun over a shop door. Cross out the shop that is impossible.', items: [
    '« Faim de siècle » : [restaurant|garage|*La fin de siècle*, the turn of the century, with an empty stomach.]',
    '« Au bon thon » : [poissonnier|tailleur|*Le bon ton* is good form. *Le thon* is tuna.]',
    '« Jeter l’encre » : [papeterie|boulangerie|*Jeter l’ancre* is to drop anchor; *l’encre* is ink.]',
    '« À fleur de pot » : [fleuriste|dentiste|With *peau*: *avoir les nerfs à fleur de peau*, to be on edge.]',
    '« Sel que j’aime » : [épicerie|librairie|*Celle que j’aime*, the one I love, and a pinch of salt.]',
    '« Diminu’tif » : [coiffeur|boucher|*Un tif* is slang for a hair. No hairdresser can resist.]',
  ] }),
  ex('jumeau', { kind: 'type', title: 'Pas lui, l’autre !', how: 'Write the word that the sentence needs: the near twin of the one in brackets.', items: [
    { q: 'Le chat dort sur un ___ en velours.', verb: 'cousin', answers: ['coussin'], why: 'Two *s*: [s].' },
    { q: 'Les ___ galopent sur la plage.', verb: 'cheveux', answers: ['chevaux'], why: '*Un cheval, des chevaux*.' },
    { q: 'Il neige : mets ton gros ___ !', verb: 'poule', answers: ['pull'], why: 'It is written as in English, and said with a French *u*.' },
    { q: 'Ne bois pas ça, c’est du ___ !', verb: 'poisson', answers: ['poison'], why: 'One *s*: [z].' },
    { q: 'L’avion vole ___ des nuages.', verb: 'au-dessous', answers: ['au-dessus', 'au dessus'], why: 'With *u*, like *sur*, and a hyphen.' },
    { q: 'Zut, une ___ de café sur mon livre !', verb: 'tâche', answers: ['tache'], why: 'No hat: a stain.' },
  ] }),
  ex('vite', { kind: 'order', title: 'À dire très vite', how: 'Three famous tongue twisters. Put them in order, then say each one three times.', items: [
    { words: ['Un chasseur', 'sachant chasser', 'sait chasser', 'sans son chien.'], en: 'A skilled hunter can hunt without his dog.', why: '[ʃ] and [s], again and again. And *sans son*, without a mistake!' },
    { words: ['Si six scies', 'scient', 'six', 'cyprès…'], en: 'If six saws saw six cypresses…', why: '*Si, six, scie*: one sound, for *six* says [si] before a consonant. It goes on: *…six cents scies scient six cents cyprès*.' },
    { words: ['Ton thé', 't’a-t-il', 'ôté', 'ta toux ?'], en: 'Has your tea taken away your cough?', why: 'Say it quickly: it sounds like a little drum.' },
  ] }),
  game('rebus', 'rebus', 'Le rébus', 'Cards from the whole book, side by side. Together, their sounds make another word.', 8, { rounds: [
    { cards: [c('sea', 'mer', 'mɛʁ', 'b'), c('saw', 'scie', 'si', 'k')], pick: ['mercredi', 'merci', 'maire'], ok: 1, ipa: 'mɛʁsi', en: 'thank you', why: 'The sea and a saw: *merci* !' },
    { cards: [c('pine', 'pin', 'pɛ̃', 'g'), c('bucket', 'seau', 'so', 'b')], pick: ['pinceau', 'poussin', 'pincer'], ok: 0, ipa: 'pɛ̃so', en: 'paintbrush', why: '*Le pin* could have been *le pain*: one hears no difference.' },
    { cards: [c('wall', 'mur', 'myʁ', 'r'), c('wall', 'mur', 'myʁ', 'r')], pick: ['armure', 'mûre', 'murmure'], ok: 2, ipa: 'myʁmyʁ', en: 'whisper', why: 'They say that walls have ears. This is what they do with them.' },
    { cards: [c('neck', 'cou', 'ku', 'r'), c('paint', 'vert', 'vɛʁ', 'g')], pick: ['ouvert', 'couvert', 'concert'], ok: 1, ipa: 'kuvɛʁ', en: 'covered, or a place at the table', why: 'The *vert* of the first chapter is still there.' },
    { cards: [c('field', 'champ', 'ʃɑ̃', 'y'), c('tea', 'thé', 'te', 'g')], pick: ['chanter', 'planter', 'enchanté'], ok: 0, ipa: 'ʃɑ̃te', en: 'to sing', why: 'A field of tea makes you sing.' },
    { cards: [c('tower', 'tour', 'tuʁ', 'k'), c('nose', 'nez', 'ne', 'r')], pick: ['détour', 'tonnerre', 'tourner'], ok: 2, ipa: 'tuʁne', en: 'to turn', why: 'And *le tour* is a turn, *la tour* a tower.' },
    { cards: [c('die', 'dé', 'de', 'r'), c('saw', 'scie', 'si', 'k'), c('die', 'dé', 'de', 'r')], pick: ['décidé', 'des idées', 'deux idées'], ok: 0, ipa: 'deside', en: 'decided', why: 'With a [z], it would be *des idées*: the snake and the bee, again.' },
    { cards: [c('wine', 'vin', 'vɛ̃', 'r'), c('heart', 'cœur', 'kœʁ', 'r')], pick: ['vingt heures', 'voyageur', 'vainqueur'], ok: 2, ipa: 'vɛ̃kœʁ', en: 'winner', why: 'That is you.' },
  ] }),
  done);
