// 8. La cour, le cours, le court: cour/cours/court/courre, compte/conte/comte, encre/ancre, faim/fin, chant/champ, balade/ballade, tante/tente, roue/roux, mètre/maître/mettre, point/poing, sou/sous.
import { chapter, done, duo, ex, fam, game, l, m, plate, rows, s, scene, test } from './make';

export const COUR = chapter('cour', 'm2', [
  { spot: 'a', fr: 'un **comte** qui **compte**', en: 'a count who is counting' },
  { spot: 'b', fr: 'la **cour** de l’école', en: 'the school yard' },
  { spot: 'c', fr: 'une **tante** dans sa **tente**', en: 'an aunt in her tent' },
  { spot: 'd', fr: 'un petit **roux**', en: 'a little redhead' },
  { spot: 'e', fr: 'sa **roue**', en: 'his wheel' },
  { spot: 'f', fr: 'un **mètre** en bois', en: 'a wooden metre rule' },
],
  plate('Dans la cour, le comte compte jusqu’à cent.', 'In the school yard, the count counts to a hundred. Everybody hides.'),
  fam({ id: 'cour', name: 'Cour', ipa: 'kuʁ', sign: 'racket', tone: 'r', look: 'felt', members: [
    m('cour', 'la', 'yard', 'feminine', 'yard; royal court', s('Les enfants jouent dans la **cour**.', 'The children are playing in the yard.', 'f')),
    m('cours', 'le', 'lesson', 'masculine', 'lesson, class', s('J’ai **cours** à neuf heures.', 'I have a class at nine.', 'm')),
    m('court', '', 'short', 'adjective', 'short', s('Ce film est trop **court**.', 'This film is too short.', 'f2')),
    m('court', 'le', 'tennis', 'masculine', 'tennis court', s('Le **court** de tennis est libre.', 'The tennis court is free.', 'm2')),
    m('court', 'elle', 'runs', 'verb *courir*', 'she runs', s('Elle **court** tous les matins.', 'She runs every morning.', 'f')),
  ], trick: 'A lesson always has an *s*, even alone: *un cours*. The yard is feminine and goes without: *la cour*. The *t* of *court* wakes up in *courte*. Everything about tennis comes from English, with its *t*.', note: '*Courre*, an old form of *courir*, is only alive in *la chasse à courre*, hunting with hounds.' }),
  fam({ id: 'compte', name: 'Compte', ipa: 'kɔ̃t', sign: 'book', tone: 'v', look: 'rows', members: [
    m('compte', 'le', 'account', 'noun; verb *compter*', 'count, account', s('un **compte** en banque', 'a bank account', 'm')),
    m('conte', 'le', 'tale', 'masculine', 'tale', s('un **conte** de fées', 'a fairy tale', 'f2')),
    m('comte', 'le', 'count', 'masculine', 'count (a nobleman)', s('Le **comte** a perdu son château.', 'The count has lost his castle.', 'm2')),
  ], trick: 'The *p* belongs to numbers: *compter, un comptable* (an accountant). The tale has the *n* of *raconter*. The nobleman has neither, and no castle.' }),
  duo({ id: 'encre', name: 'Encre', ipa: 'ɑ̃kʁ', sign: 'anchor', tone: 'b', members: [
    m('encre', 'l’', 'ink', 'feminine', 'ink', s('une tache d’**encre**', 'an ink stain', 'f')),
    m('ancre', 'l’', 'anchor', 'feminine', 'anchor', s('Le bateau a jeté l’**ancre**.', 'The boat has dropped anchor.', 'm')),
  ], trick: 'With *encre*, one writes, and *écrire* begins with *e*. The *a* of *ancre* looks like a hook.' },
  { id: 'faim', name: 'Faim', ipa: 'fɛ̃', sign: 'plate', tone: 'r', members: [
    m('faim', 'la', 'hunger', 'feminine', 'hunger', s('J’ai une **faim** de loup.', 'I’m starving.', 'f2')),
    m('fin', 'la', 'end', 'feminine', 'end', s('Ne raconte pas la **fin** !', 'Don’t give the ending away!', 'm2')),
  ], trick: '*Faim* gives *famine*, with its *a* and its *m*. *Fin* gives *finir*.' }),
  duo({ id: 'chant', name: 'Chant', ipa: 'ʃɑ̃', sign: 'wheat', tone: 'g', members: [
    m('chant', 'le', 'song', 'masculine', 'singing, song', s('le **chant** des oiseaux', 'birdsong', 'f')),
    m('champ', 'le', 'field', 'masculine', 'field', s('un **champ** de blé', 'a wheat field', 'm')),
  ], trick: 'The *t* sings in *chanter*, the *p* grows in *champêtre* (of the fields).' },
  { id: 'balade', name: 'Balade', ipa: 'balad', sign: 'path', tone: 'y', members: [
    m('balade', 'la', 'walk', 'feminine', 'walk, ride', s('une **balade** à vélo', 'a bike ride', 'f2')),
    m('ballade', 'la', 'ballad', 'feminine', 'ballad', s('une **ballade** à la guitare', 'a ballad on the guitar', 'm2')),
  ], trick: 'For a walk, travel light: one *l* is enough. The ballad has two, one for each verse.' }),
  duo({ id: 'tante', name: 'Tante', ipa: 'tɑ̃t', sign: 'tent', tone: 't', members: [
    m('tante', 'la', 'aunt', 'feminine', 'aunt', s('ma **tante** Yvette', 'my aunt Yvette', 'm')),
    m('tente', 'la', 'tent', 'feminine', 'tent', s('On monte la **tente** ?', 'Shall we put up the tent?', 'f')),
  ], trick: 'The aunt belongs to the *famille*, with an *a*. Under the tent, *tendre* (to stretch) lends its *e*.' },
  { id: 'roue', name: 'Roue', ipa: 'ʁu', sign: 'wheel', tone: 'r', members: [
    m('roue', 'la', 'wheel', 'feminine', 'wheel', s('la grande **roue**', 'the big wheel', 'm2')),
    m('roux', '', 'redhead', 'adjective', 'red-haired', s('Elle a un chat **roux**.', 'She has a ginger cat.', 'f2')),
  ], trick: 'A redhead has an *x*, even alone; a woman is *rousse*. The wheel rolls on its *e*.' }),
  fam({ id: 'metre', name: 'Mètre', ipa: 'mɛtʁ', sign: 'ruler', tone: 'b', look: 'rows', members: [
    m('mètre', 'le', 'metre', 'masculine', 'metre; tape measure', s('à cent **mètres** d’ici', 'a hundred metres from here', 'f')),
    m('maître', 'le', 'master', 'masculine', 'teacher; master', s('Le chien attend son **maître**.', 'The dog is waiting for its master.', 'm')),
    m('mettre', '', '', 'verb', 'to put', s('Où je peux **mettre** ça ?', 'Where can I put this?', 'f2')),
  ], trick: 'The verb has two *t*, one for each hand. *Maître* has the *ai* of *maîtresse*, and *mètre* the accent of *kilomètre*.' }),
  duo({ id: 'point', name: 'Point', ipa: 'pwɛ̃', sign: 'fist', tone: 'k', members: [
    m('point', 'le', 'dot', 'masculine', 'point, dot, full stop', s('un **point** sur le i', 'a dot on the i', 'm2')),
    m('poing', 'le', 'fist', 'masculine', 'fist', s('Il tape du **poing** sur la table.', 'He bangs his fist on the table.', 'f')),
  ], trick: 'The *g* of *poing* is a closed hand: *une poignée*. The *t* of *point* points: *pointer*.' },
  { id: 'sou', name: 'Sou', ipa: 'su', sign: 'coin', tone: 'y', members: [
    m('sou', 'le', 'coin', 'masculine', 'penny', s('Je n’ai plus un **sou**.', 'I’m broke.', 'm')),
    m('sous', '', 'under', 'preposition', 'under', s('Il est **sous** la table.', 'It’s under the table.', 'f2')),
  ], trick: 'Say *sur*: *il est sur la table* stands, so *sous*, with its *s*, always.' }),
  test('t-cour', { fr: 'Un cousin pour chacun', en: 'Two spellings, and the word that can take their place. Does it still make sense?', tone: 'r', word: 'With verbs, change the tense. With nouns, change the thing. With little words, find the opposite.', rows: [
    ...rows(['court', 'cour'], 'courait', 0, ['Elle ', 0, ' très vite.', 'She runs very fast.', 'The verb, in the past: *courait*.']),
    ...rows(['court', 'cours'], 'long', 0, ['Le chemin est ', 0, '.', 'The way is short.', 'The opposite fits: an adjective.']),
    ...rows(['cours', 'cour'], 'examen', 0, ['Mon ', 0, ' est annulé.', 'My class is cancelled.', 'Another thing one has at school.']),
    ...rows(['sous', 'sou'], 'sur', 0, ['Le chat est ', 0, ' le lit.', 'The cat is under the bed.', '*Sur* and *sous*: opposites, both with an *s*.']),
    ...rows(['mettre', 'maître'], 'poser', 0, ['Tu peux le ', 0, ' là.', 'You can put it there.', 'Another verb fits: *mettre*.']),
  ] }),
  scene('conte', { fr: 'Le comte et ses comptes', en: 'Odette tells a tale. Bruno is doing the accounts of the town hall.', art: 'cour', lines: [
    l('odette', 'C’est un **conte**, avec un vieux **comte**…', 'It’s a tale, with an old count…'),
    l('bruno', 'Moi, j’ai mes **comptes** à finir.', 'I’ve got my accounts to finish.'),
    l('odette', '… qui n’avait plus un **sou**.', '… who hadn’t a penny left.'),
    l('sami', 'Alors, il **comptait** quoi ?', 'So what did he count?'),
    l('odette', 'Les **mètres** entre son lit et la cuisine.', 'The metres between his bed and the kitchen.'),
    l('nadia', 'Il avait **faim**, le pauvre. **Fin** !', 'He was hungry, poor man. The end!'),
  ], end: 'Nadia’s last sentence says [fɛ̃] twice: once for the stomach, once for the story.' }),
  ex('choisir', { kind: 'choose', title: 'Interrogation surprise', how: 'A surprise test. Fortunately, you know all the families.', items: [
    { q: 'Je suis en retard à mon ___ de piano.', fr: true, options: [{ text: 'cour', why: 'Nobody plays the piano in the yard.' }, { text: 'cours', ok: true, why: 'A lesson: always with an *s*.' }, { text: 'court', why: 'Short, or for tennis.' }] },
    { q: 'La reine et toute sa ___.', fr: true, options: [{ text: 'cour', ok: true, why: 'The royal court: the same word as the yard, *la cour*.' }, { text: 'cours', why: '*Le cours* is masculine.' }, { text: 'courre', why: 'Only in *la chasse à courre*.' }] },
    { q: 'Il a dessiné un cœur à l’___.', fr: true, options: [{ text: 'ancre', why: 'It would be heavy to hold.' }, { text: 'encre', ok: true, why: 'With ink: the *e* of *écrire*.' }, { text: 'entre', why: 'It means between.' }] },
    { q: 'Il faut ___ un manteau.', fr: true, options: [{ text: 'mettre', ok: true, why: 'After *il faut*, a verb.' }, { text: 'mètre', why: 'A hundred centimetres.' }, { text: 'maître', why: 'A noun: the teacher.' }] },
    { q: 'Les vaches sont dans le ___.', fr: true, options: [{ text: 'chant', why: 'The cows are not in the choir.' }, { text: 'champs', why: '*Le* wants a singular.' }, { text: 'champ', ok: true, why: 'The field, with the *p* of *champêtre*.' }] },
  ] }),
  ex('barrer', { kind: 'cross', title: 'Copie à corriger', how: 'Take the red pen: touch the wrong spelling.', items: [
    'Ils ont levé l’[ancre|encre|The anchor of a boat.] à midi.',
    'Il était une fois un [comte|compte|The nobleman: an *m*, and no *p*.]… non, un roi.',
    'Ma [tante|tente|The aunt, as in *famille*.] habite à Lyon.',
    'On part en [balade|ballade|A walk travels light: one *l*.] dimanche.',
    'J’ai mal au [poing|point|The fist: the *g* of *poignée*.].',
    'Le film est nul, surtout la [fin|faim|The end: *finir*.].',
    'Il a changé une [roue|roux|The wheel: feminine, with an *e*.].',
  ] }),
  ex('expressions', { kind: 'match', title: 'Au bout de la phrase', how: 'Tie each beginning to its end.', start: 'Begin on the left: touch a beginning, then its end.', pairs: [
    { left: 'dormir à', right: 'poings fermés', why: 'To sleep like a log: with closed fists, like a baby.' },
    { left: 'à tout bout de', right: 'champ', why: 'All the time, at every turn.' },
    { left: 'rester', right: 'sans le sou', why: 'To be left without a penny.' },
    { left: 'en fin de', right: 'compte', why: 'In the end, when everything has been counted.' },
    { left: 'arriver à', right: 'point', why: 'To come at the right moment.' },
    { left: 'être au', right: 'courant', why: 'To know about it. *Courant* runs, like *courir*.' },
  ] }, ['fist', 'field', 'coin', 'dot'], 'k'),
  ex('ecrire', { kind: 'type', title: 'Dictée minute', how: 'Write the word that is missing. The English helps.', items: [
    { q: 'La ___ est fermée le dimanche.', verb: 'yard', answers: ['cour'], why: 'Feminine, and nothing after the *r*.' },
    { q: 'Tu as ___ ?', verb: 'hunger', answers: ['faim'], why: 'The *a* and the *m* of *famine*.' },
    { q: 'Le train est à cent ___.', verb: 'metres', answers: ['mètres'], why: 'As in *kilomètre*, and several of them.' },
    { q: 'Range tes chaussures ___ le lit.', verb: 'under', answers: ['sous'], why: 'The opposite of *sur*.' },
    { q: 'Ouvrez un ___ en ligne.', verb: 'account', answers: ['compte'], why: 'Numbers: with a *p*.' },
    { q: 'Ses cheveux sont ___.', verb: 'red', answers: ['roux'], why: 'One says *roux*, not *rouge*, for hair. The *x* is there in the singular too.' },
  ] }),
  ex('ordre', { kind: 'order', title: 'Le maître a parlé', how: 'Put the words in order. Then say the sentence quickly.', items: [
    { words: ['Ma tante', 'monte', 'sa tente', 'dans un champ.'], en: 'My aunt puts up her tent in a field.', why: 'A noun in front of the verb, another one behind.' },
    { words: ['Le comte', 'raconte', 'un conte', 'court.'], en: 'The count tells a short tale.', why: 'Three times [kɔ̃t], and only one *m*.' },
    { words: ['Son cours', 'de tennis', 'est trop', 'court.'], en: 'His tennis lesson is too short.', why: '*Un cours de tennis* is a lesson, *un court de tennis* is a place.' },
  ] }),
  ex('trous', { kind: 'fill', title: 'Le conte du comte', how: 'Eight words have slipped out of the tale. Put them back.', items: [
    { text: ['Il était une fois un [comte] sans un [sou]. Un matin, il a planté une [tente] au milieu d’un [champ].', 'Un oiseau lui a appris le [chant]. Il est parti en [balade], de village en village, une guitare [sous] le bras.', 'À la [fin], il était riche : il avait mille histoires.'], en: ['Once upon a time there was a count', 'without a penny.', 'One morning, he pitched a tent', 'in the middle of a field.', 'A bird taught him to sing.', 'He set off walking, from village to village,', 'a guitar under his arm.', 'In the end he was rich: he had a thousand stories.'] },
  ] }),
  game('oie', 'oie', 'Le jeu du ver', 'Take Monsieur Ver to his glass. A right answer throws the die.', 8, { rounds: [
    { q: 'La ___ est vide : c’est dimanche.', en: 'The yard is empty: it’s Sunday.', pick: ['cour', 'cours', 'court'], ok: 0, why: '*La*: only the yard is feminine.', go: 3, pic: 'yard' },
    { q: 'Le ver a ___, il voit une pomme.', en: 'The worm is hungry, he sees an apple.', pick: ['fin', 'faim'], ok: 1, why: '*Avoir faim*, like *famine*.', go: 4, pic: 'hunger' },
    { q: 'Il lève l’___ et prend la mer.', en: 'He weighs anchor and puts to sea.', pick: ['encre', 'ancre'], ok: 1, why: 'The *a* is a hook.', go: 2, pic: 'anchor' },
    { q: 'Il traverse un ___ de blé.', en: 'He crosses a wheat field.', pick: ['champ', 'chant'], ok: 0, why: 'Wheat grows there: *p*.', go: 5, pic: 'field' },
    { q: 'Encore cent ___ !', en: 'A hundred metres to go!', pick: ['maîtres', 'mettre', 'mètres'], ok: 2, why: 'As in *kilomètre*.', go: 3, pic: 'metre' },
    { q: 'Il dort ___ un pont.', en: 'He sleeps under a bridge.', pick: ['sous', 'sou'], ok: 0, why: 'The opposite of *sur*: with an *s*.', go: 2, pic: 'under' },
    { q: 'Un ___ de fées lui donne du courage.', en: 'A fairy tale gives him courage.', pick: ['comte', 'compte', 'conte'], ok: 2, why: 'Somebody has to *raconter* it.', go: 4, pic: 'tale' },
    { q: 'Une ___ passe : il monte dessus.', en: 'A wheel goes by: he climbs onto it.', pick: ['roux', 'roue'], ok: 1, why: '*Une*: feminine, with an *e*.', go: 2, pic: 'wheel' },
  ] }),
  done);
