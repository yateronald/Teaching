// 11. Deux voix pour un mot: the same letters, and two sounds. The last letters speak, or keep quiet.
import type { Said } from '../types';
import { chapter, done, ex, game, l, m, plate, s, scene, text, voices } from './make';

const v = (ipa: string, w: string, art: string, pic: string, en: string, say: Said) => ({ ...m(w, art, pic, '', en, say), ipa });
export const VOIX = chapter('voix', 'm', [
  { spot: 'a', fr: 'le vieux **couvent**', en: 'the old convent' },
  { spot: 'b', fr: 'Elles **couvent**.', en: 'they are sitting on their eggs' },
  { spot: 'c', fr: 'le **fils** de la fermière', en: 'the farmer’s son' },
  { spot: 'd', fr: 'les **fils** électriques', en: 'the electric wires' },
  { spot: 'e', fr: 'Le coq montre l’**est**.', en: 'the cock is pointing east' },
  { spot: 'f', fr: 'un **os** pour le chien', en: 'a bone for the dog' },
],
  plate('Les poules du couvent couvent.', 'The hens of the convent are sitting on their eggs. The last two words are written alike, and do not sound alike.'),
  voices({ id: 'as', name: 'As', sign: 'heart', tone: 'r', members: [
    v('as', 'as', 'l’', 'ace', 'the ace', s('J’ai l’**as** de cœur !', 'I’ve got the ace of hearts!', 'f2')),
    v('a', 'as', 'tu', '', 'you have', s('Tu **as** de la chance.', 'You’re lucky.', 'm')),
  ], trick: 'The noun says its *s*. The verb keeps quiet.' },
  { id: 'est', name: 'Est', sign: 'star', tone: 'b', members: [
    v('ɛst', 'est', 'l’', 'east', 'the east', s('Le soleil se lève à l’**est**.', 'The sun rises in the east.', 'm2')),
    v('ɛ', 'est', 'elle', '', 'she is', s('Elle **est** en retard.', 'She’s late.', 'f')),
  ], trick: '*L’est, l’ouest, le sud* say their last letters. The verb has three letters for a single sound.' }),
  voices({ id: 'tous', name: 'Tous', sign: 'group', tone: 'g', members: [
    v('tus', 'tous', '', 'everybody', 'all of them', s('Ils sont **tous** là.', 'They’re all here.', 'f')),
    v('tu', 'tous', '', 'calendar', 'every', s('Il pleut **tous** les jours.', 'It rains every day.', 'm2')),
  ], trick: 'On its own, *tous* says its *s*. In front of its noun, it keeps quiet: *tous les jours, tous mes amis*.' },
  { id: 'plus', name: 'Plus', sign: 'plus', tone: 'v', members: [
    v('plys', 'plus', '', 'more', 'more', s('Tu en veux un peu **plus** ?', 'Would you like a little more?', 'f2')),
    v('ply', 'plus', '', 'nomore', 'no more', s('Il n’y en a **plus**.', 'There’s none left.', 'm')),
  ], trick: 'At the end of a sentence, the *s* that one hears adds something. On paper, *j’en veux plus* means both!' }),
  voices({ id: 'fils', name: 'Fils', sign: 'pair', tone: 'b', members: [
    v('fis', 'fils', 'le', 'son', 'the son', s('C’est mon **fils**.', 'This is my son.', 'm2')),
    v('fil', 'fils', 'les', 'threads', 'the threads, the wires', s('des **fils** de toutes les couleurs', 'threads of all colours', 'f')),
  ], trick: 'The son says his *s* and hides his *l*. The threads do just the opposite.' },
  { id: 'os', name: 'Os', sign: 'bone', tone: 'k', members: [
    v('ɔs', 'os', 'un', 'onebone', 'a bone', s('Le chien cache son **os**.', 'The dog is hiding its bone.', 'm')),
    v('o', 'os', 'des', 'bones', 'bones', s('Il ne reste que les **os**.', 'Only the bones are left.', 'f2')),
  ], trick: 'Several make less noise than one. Eggs too: *un œuf* [œf], *des œufs* [ø].' }),
  voices({ id: 'vis', name: 'Vis', sign: 'dot', tone: 't', members: [
    v('vis', 'vis', 'la', 'screw', 'the screw', s('Il manque une **vis**.', 'There’s a screw missing.', 'm')),
    v('vi', 'vis', 'je', 'livesin', 'I live', s('Je **vis** au bord de la mer.', 'I live by the sea.', 'f')),
  ], trick: 'As with *as*: the noun says its *s*, the verb does not. *Une vis* is feminine.' },
  { id: 'fier', name: 'Fier', sign: 'halo', tone: 'y', members: [
    v('fjɛʁ', 'fier', '', 'proud', 'proud', s('Je suis **fier** de toi.', 'I’m proud of you.', 'm2')),
    v('fje', 'fier', 'se', 'trusts', 'to trust', s('On peut se **fier** à elle.', 'You can trust her.', 'f2')),
  ], trick: 'The adjective rhymes with *hier*. The verb is a verb in -\u2060*er*, like *crier*: one never hears the *r*.' }),
  voices({ id: 'couvent', name: 'Couvent', sign: 'house', tone: 'r', members: [
    v('kuvɑ̃', 'couvent', 'le', 'convent', 'the convent', s('un vieux **couvent** breton', 'an old Breton convent', 'f')),
    v('kuv', 'couvent', 'elles', 'broods', 'they sit on their eggs', s('Les poules **couvent** leurs œufs.', 'The hens are sitting on their eggs.', 'm')),
  ], trick: 'Are they doing something? With *ils* and *elles*, -\u2060*ent* is silent, always.' },
  { id: 'content', name: 'Content', sign: 'lips', tone: 'g', members: [
    v('kɔ̃tɑ̃', 'content', '', 'happy', 'happy', s('Il a l’air **content**.', 'He looks happy.', 'f2')),
    v('kɔ̃t', 'content', 'ils', 'tellers', 'they tell', s('Ils **content** des histoires.', 'They’re telling stories.', 'm2')),
  ], trick: '*Conter* is a verb from books: every day, one says *raconter*. *Ils racontent*: silent as well.' }),
  voices({ id: 'portions', name: 'Portions', sign: 'plate', tone: 'v', members: [
    v('pɔʁsjɔ̃', 'portions', 'les', 'shares', 'the portions', s('On fait huit **portions**.', 'We’ll make eight portions.', 'm2')),
    v('pɔʁtjɔ̃', 'portions', 'nous', 'carried', 'we were carrying', s('Nous **portions** la malle.', 'We were carrying the trunk.', 'f')),
  ], trick: 'In a noun, -\u2060*tions* has the sound of *nation*, except after an *s*: *questions*. After *nous*, keep the [t] of the verb: *porter*.' },
  { id: 'reporter', name: 'Reporter', sign: 'clock', tone: 'b', members: [
    v('ʁəpɔʁtɛʁ', 'reporter', 'un', 'journalist', 'a reporter', s('Elle est grand **reporter**.', 'She’s a special correspondent.', 'm')),
    v('ʁəpɔʁte', 'reporter', '', 'postpone', 'to postpone', s('Il faut **reporter** la fête.', 'We’ll have to postpone the party.', 'f2')),
  ], trick: 'The journalist came from England with an *r* that one hears. The French verb in -\u2060*er* has lost it.' }),
  text('silence',
    { k: 'head', kicker: 'What the last letters say', text: 'Parler ou se taire' },
    { k: 'keep', items: [
      '**The verbs are discreet.** *Tu as, il est, je vis, elles couvent, ils content*: in all of them, the end is silent.',
      '**The nouns are proud.** *Un as, l’est, une vis, un fils, un os*: here, the *s* or the *t* wants to be heard. But most nouns stay silent: *un pas, un lit*.',
      '**When you doubt, look for the subject.** Someone is doing something? Then it is the verb.',
    ] },
    { k: 'sub', text: 'Six and ten have three sounds' },
    { k: 'p', text: 'On its own, *six* is [sis]: *j’en ai six*. Before a consonant, [si]: *six cartes*. Before a vowel, [siz]: *six amis*. *Dix* does exactly the same.' },
    { k: 'note', text: 'Even a capital can change the sound: *Jean* [ʒɑ̃] is a man, *un jean* [dʒin] is what he wears.' }),
  scene('plus', { fr: 'Plus ou plus ?', en: 'Four people, and a plate of pancakes. There were ten of them.', art: 'voix', lines: [
    l('nadia', 'Sami, encore une crêpe ?', 'Sami, another pancake?'),
    l('sami', 'Non merci, je n’en veux **plus**.', 'No thanks, I don’t want any more.'),
    l('odette', 'Moi, j’en veux un peu **plus** !', 'I’d like a little more!'),
    l('bruno', 'Alors, plus de crêpes, ou **plus** de crêpes ?', 'So, more pancakes, or no more pancakes?'),
    l('odette', 'Écoute bien la fin, mon **fils** !', 'Listen carefully to the end, my son!'),
    l('nadia', 'Il n’y en a **plus** : Sami les a finies.', 'There are none left: Sami has finished them.'),
  ], end: 'Sami says [ply], Odette says [plys]. Bruno says both, one after the other: on paper, nobody could tell them apart.' }),
  ex('trier', { kind: 'sort', title: 'Bavard ou discret ?', how: 'Read the sentence aloud. Does the word in bold say its last letter?', en: true, trays: ['One hears it', 'It is silent'], cards: [
    { front: 'l’**as** de pique', back: 'l’**as** [as]', tray: 0, why: 'A noun: the ace.' },
    { front: 'Tu **as** faim ?', back: 'tu **as** [a]', tray: 1, why: 'A verb: *avoir*.' },
    { front: '**tous** les soirs', back: '**tous** les soirs [tu]', tray: 1, why: 'In front of its noun, it keeps quiet.' },
    { front: 'Ils sont **tous** partis.', back: '**tous** [tus]', tray: 0, why: 'On its own: all of them.' },
    { front: 'des **os** de poulet', back: 'des **os** [o]', tray: 1, why: 'Several bones: [o], like *eau*.' },
    { front: 'une **vis** rouillée', back: 'une **vis** [vis]', tray: 0, why: 'A noun: the screw.' },
    { front: 'Je n’en peux **plus**.', back: '**plus** [ply]', tray: 1, why: '*I can’t take any more*: with *ne*, it is silent.' },
  ] }),
  ex('sons', { kind: 'choose', title: 'Comment ça se dit ?', how: 'Choose the sound of the word in bold.', items: [
    { q: 'Elles **couvent** jour et nuit.', fr: true, options: [{ text: '[kuvɑ̃]', why: 'It is the building: *le couvent*.' }, { text: '[kuv]', ok: true, why: 'After *elles*, -\u2060*ent* is silent.' }] },
    { q: 'Le vent vient de l’**est**.', fr: true, options: [{ text: '[ɛst]', ok: true, why: 'The east says everything.' }, { text: '[ɛ]', why: 'It is the verb: *il est*.' }] },
    { q: 'Mon **fils** a six ans.', fr: true, options: [{ text: '[fil]', why: 'Those are threads.' }, { text: '[fis]', ok: true, why: 'The son says his *s*.' }] },
    { q: 'Avant, nous **portions** des chapeaux.', fr: true, options: [{ text: '[pɔʁsjɔ̃]', why: 'Those are pieces of cake.' }, { text: '[pɔʁtjɔ̃]', ok: true, why: 'After *nous*, the [t] of *porter* stays.' }] },
    { q: 'Il est trop **fier** pour demander de l’aide.', fr: true, options: [{ text: '[fjɛʁ]', ok: true, why: 'He is proud: like *hier*. The verb is *se fier* [fje].' }, { text: '[fje]', why: 'It is the verb: *se fier à quelqu’un*.' }] },
  ] }),
  ex('rimes', { kind: 'pick', title: 'Ça rime avec…', how: 'Which word rhymes with the word in bold?', cards: [
    { front: 'Je te présente mon **fils**.', hint: 'Let me introduce my son.', options: ['dix', 'mille'], ok: 0, why: '[fis], like *dix* [dis].' },
    { front: 'Elle coud avec des **fils** rouges.', hint: 'She sews with red threads.', options: ['dix', 'mille'], ok: 1, why: '[fil], like *mille* [mil].' },
    { front: 'Il est **fier** de son vélo neuf.', hint: 'He’s proud of his new bike.', options: ['crier', 'hier'], ok: 1, why: '[fjɛʁ], like *hier* [jɛʁ].' },
    { front: 'À qui se **fier** ?', hint: 'Who can one trust?', options: ['crier', 'hier'], ok: 0, why: '[fje], like *crier* [kʁije].' },
    { front: 'La cloche du **couvent** sonne.', hint: 'The convent bell is ringing.', options: ['souvent', 'louve'], ok: 0, why: '[kuvɑ̃], like *souvent* [suvɑ̃].' },
    { front: 'Les cygnes **couvent** aussi.', hint: 'Swans sit on their eggs too.', options: ['souvent', 'louve'], ok: 1, why: '[kuv], like *louve* [luv], the she-wolf.' },
  ] }),
  ex('moities', { kind: 'match', title: 'La bonne moitié', how: 'Tie each beginning to its end.', start: 'Begin on the left: touch a beginning, then its end.', pairs: [
    { left: 'Nous portions', right: 'nos valises.', why: 'The verb *porter*: [pɔʁtjɔ̃].' },
    { left: 'Deux portions', right: 'de frites !', why: 'The noun: [pɔʁsjɔ̃].' },
    { left: 'Ils content', right: 'une légende.', why: 'The verb *conter*: [kɔ̃t].' },
    { left: 'Il est content', right: 'de te voir.', why: 'The adjective: [kɔ̃tɑ̃].' },
    { left: 'Un reporter', right: 'filme la mer.', why: 'The journalist: [ʁəpɔʁtɛʁ].' },
    { left: 'Reporter', right: 'à demain ?', why: 'The verb: [ʁəpɔʁte]. *Reporter à demain*: to put off until tomorrow.' },
  ] }, ['carried', 'shares', 'tellers', 'happy'], 'g'),
  ex('double', { kind: 'choose', title: 'Un mot, deux trous', how: 'The same word fills both gaps. Then read the sentence aloud.', items: [
    { q: 'Mon ___ joue avec des ___ de laine.', fr: true, options: [{ text: 'fil', why: 'After *des*, one more letter. And a thread does not play.' }, { text: 'fils', ok: true, why: 'First [fis], then [fil].' }, { text: 'chat', why: '*Des chat*? It would need an *s*.' }] },
    { q: 'La lune ___ à l’___.', fr: true, options: [{ text: 'est', ok: true, why: 'First [ɛ], then [ɛst].' }, { text: 'et', why: 'The moon needs a verb.' }, { text: 'ouest', why: 'Only the second gap would be happy.' }] },
    { q: 'Tu ___ encore un ___ dans la main !', fr: true, options: [{ text: 'a', why: 'After *tu*, an *s*.' }, { text: 'as', ok: true, why: 'First [a], then [as].' }, { text: 'os', why: '*Tu os*? A verb is missing.' }] },
    { q: 'Je ___ dans une maison sans une seule ___.', fr: true, options: [{ text: 'vit', why: 'After *je*, an *s*.' }, { text: 'suis', why: 'Only the first gap would be happy.' }, { text: 'vis', ok: true, why: 'First [vi], then [vis].' }] },
    { q: 'Les poules du ___ ___ en silence.', fr: true, options: [{ text: 'couvent', ok: true, why: 'First [kuvɑ̃], then [kuv].' }, { text: 'convent', why: 'It is the English spelling.' }, { text: 'couvert', why: 'It means covered, or a place at the table.' }] },
  ] }),
  ex('ordre', { kind: 'order', title: 'À voix haute', how: 'Put the words in order, then read the sentence aloud. That is the hard part.', items: [
    { words: ['Mon fils', 'a perdu', 'tous', 'ses fils.'], en: 'My son has lost all his threads.', why: '[fis], then [fil]; and *tous*, in front of its noun, is [tu].' },
    { words: ['Tous', 'les jours,', 'ils mangent', 'tous ici.'], en: 'Every day, they all eat here.', why: '[tu] in front of its noun, then [tus] on its own.' },
    { words: ['Nous portions', 'nos portions', 'de tarte.'], en: 'We were carrying our portions of tart.', why: '[pɔʁtjɔ̃], then [pɔʁsjɔ̃].' },
  ] }),
  ex('trous', { kind: 'fill', title: 'Le chien du couvent', how: 'Put the eight words back. Some of them will surprise your ear.', items: [
    { text: ['Dans la cour du [couvent], trois poules [couvent] leurs œufs. Le chien cherche son [os].', '« Tu [as] tout mangé hier », lui dit le [fils] du boulanger. « Il n’y en a [plus]. »', 'Le chien n’est pas [content]. Il va [tous] les soirs devant la boulangerie.'], en: ['In the yard of the convent,', 'three hens are sitting on their eggs.', 'The dog is looking for its bone.', '“You ate everything yesterday,”', 'the baker’s son tells it.', '“There’s none left.”', 'The dog is not happy.', 'It goes to the bakery every evening.'] },
  ] }),
  game('dire', 'dire', 'Les deux gramophones', 'Two machines, two sounds. Which one reads the word in bold as it is said here?', 8, { rounds: [
    { say: s('Il n’y en a **plus**.', 'There’s none left.', 'm'), pick: [{ ipa: 'plys', like: 'bus' }, { ipa: 'ply', like: 'vu' }], ok: 1, why: 'With *ne*, there is nothing left, not even the *s*.' },
    { say: s('Il pleut **tous** les jours.', 'It rains every day.', 'm2'), pick: [{ ipa: 'tu', like: 'fou' }, { ipa: 'tus', like: 'pousse' }], ok: 0, why: 'In front of its noun, *tous* keeps quiet.' },
    { say: s('C’est mon **fils**.', 'This is my son.', 'm2'), pick: [{ ipa: 'fis', like: 'dix' }, { ipa: 'fil', like: 'mille' }], ok: 0, why: 'The son says his *s*.' },
    { say: s('Les poules **couvent** leurs œufs.', 'The hens are sitting on their eggs.', 'm'), pick: [{ ipa: 'kuvɑ̃', like: 'souvent' }, { ipa: 'kuv', like: 'louve' }], ok: 1, why: 'The hens are doing something: -\u2060*ent* is silent.' },
    { say: s('Je suis **fier** de toi.', 'I’m proud of you.', 'm2'), pick: [{ ipa: 'fjɛʁ', like: 'hier' }, { ipa: 'fje', like: 'crier' }], ok: 0, why: 'The adjective says its *r*.' },
    { say: s('Il ne reste que les **os**.', 'Only the bones are left.', 'f2'), pick: [{ ipa: 'ɔs', like: 'bosse' }, { ipa: 'o', like: 'eau' }], ok: 1, why: 'Several bones make less noise than one.' },
    { say: s('Nous **portions** la malle.', 'We were carrying the trunk.', 'f'), pick: [{ ipa: 'pɔʁsjɔ̃', like: 'pension' }, { ipa: 'pɔʁtjɔ̃', like: 'question' }], ok: 1, why: 'After *nous*, the verb keeps its [t].' },
    { say: s('Il a l’air **content**.', 'He looks happy.', 'f2'), pick: [{ ipa: 'kɔ̃tɑ̃', like: 'longtemps' }, { ipa: 'kɔ̃t', like: 'honte' }], ok: 0, why: 'An adjective: the end is said, through the nose.' },
  ] }),
  done);
