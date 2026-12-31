// 7. Le cou, le coup, le coût: cou/coup/coût/coud, foi/foie/fois, cœur/chœur, corps/cor, nez/né, pouce/pousse, main/maint, doigt/doit, peau/pot, dent/dans/d’en, sain/saint/sein, mal/mâle/malle.
import { chapter, done, duo, ex, fam, game, l, m, plate, s, scene } from './make';

export const CORPS = chapter('corps', 'f2', [
  { spot: 'a', fr: 'le **cou** de la girafe', en: 'the giraffe’s neck' },
  { spot: 'b', fr: 'le **coût** de la visite', en: 'the cost of the visit' },
  { spot: 'c', fr: 'le **cœur**', en: 'the heart' },
  { spot: 'd', fr: 'le **foie**', en: 'the liver' },
  { spot: 'e', fr: 'une **pousse** dans un **pot**', en: 'a shoot in a pot' },
  { spot: 'f', fr: 'la **malle** du docteur', en: 'the doctor’s trunk' },
],
  plate('Un coup de froid sur un si long cou !', 'A chill on such a long neck! Dr Nadia Vernet treats everybody.'),
  fam({ id: 'cou', name: 'Cou', ipa: 'ku', sign: 'scarf', tone: 'y', look: 'rows', members: [
    m('cou', 'le', 'neck', 'masculine', 'neck', s('une écharpe autour du **cou**', 'a scarf round the neck', 'f')),
    m('coup', 'le', 'blow', 'masculine', 'blow, knock', s('Tu me donnes un **coup** de main ?', 'Can you give me a hand?', 'm')),
    m('coût', 'le', 'price', 'masculine', 'cost', s('le **coût** de la vie', 'the cost of living', 'f2')),
    m('coud', 'elle', 'sews', 'verb *coudre*', 'she sews', s('Elle **coud** un bouton.', 'She’s sewing on a button.', 'm2')),
  ], trick: 'A blow hits something: the *p* wakes up in *couper*. The cost has the *t* of *coûter*, and its hat. The neck has nothing round it: three letters.', note: 'French has hundreds of *coups*: *un coup de fil* (a phone call), *un coup d’œil* (a glance), *tout à coup* (suddenly).' }),
  fam({ id: 'foi', name: 'Foi', ipa: 'fwa', sign: 'liver', tone: 'r', look: 'rows', members: [
    m('foi', 'la', 'faith', 'feminine', 'faith', s('Il est de bonne **foi**.', 'He’s sincere.', 'm')),
    m('foie', 'le', 'liver', 'masculine', 'liver', s('du **foie** de veau', 'calf’s liver', 'f')),
    m('fois', 'la', 'times', 'feminine', 'time, times', s('Il était une **fois**…', 'Once upon a time…', 'f2')),
  ], trick: 'Can you count it? *Une fois, deux fois, cent fois*: there is always an *s*. *Le foie* is masculine in spite of its *e*, and *la foi* is feminine without one. They do nothing like the others.' }),
  duo({ id: 'coeur', name: 'Cœur', ipa: 'kœʁ', sign: 'heart', tone: 'r', members: [
    m('cœur', 'le', 'heart', 'masculine', 'heart', s('Je le sais par **cœur**.', 'I know it by heart.', 'm2')),
    m('chœur', 'le', 'choir', 'masculine', 'choir', s('Ils chantent en **chœur**.', 'They’re singing in chorus.', 'f')),
  ], trick: 'The choir has one more letter, because it has more people. *Choral* and *chorale* have the same *ch* [k].' },
  { id: 'corps', name: 'Corps', ipa: 'kɔʁ', sign: 'bone', tone: 'k', members: [
    m('corps', 'le', 'body', 'masculine', 'body', s('J’ai mal dans tout le **corps**.', 'My whole body aches.', 'm')),
    m('cor', 'le', 'horn', 'masculine', 'horn; corn on a toe', s('un **cor** de chasse', 'a hunting horn', 'f2')),
  ], trick: 'The *p* and the *s* come from Latin *corpus*. Both are silent, even when there is only one body.' }),
  duo({ id: 'nez', name: 'Nez', ipa: 'ne', sign: 'nose', tone: 'b', members: [
    m('nez', 'le', 'nose', 'masculine', 'nose', s('J’ai le **nez** bouché.', 'My nose is blocked.', 'f')),
    m('né', '', 'born', 'past of *naître*', 'born', s('Il est **né** en mai.', 'He was born in May.', 'm2')),
  ], trick: 'The *z* at the end of *nez* is a sneeze. A girl is *née*, and it still sounds the same.' },
  { id: 'pouce', name: 'Pouce', ipa: 'pus', sign: 'sprout', tone: 'g', members: [
    m('pouce', 'le', 'thumb', 'masculine', 'thumb', s('Il suce son **pouce**.', 'He sucks his thumb.', 'f2')),
    m('pousse', 'la', 'sprout', 'feminine', 'shoot, sprout', s('des **pousses** de bambou', 'bamboo shoots', 'm')),
  ], trick: 'What grows doubles its *s*: *la pousse*, *pousser*. *Pousse-toi !* (move over!) sounds the same.' }),
  duo({ id: 'main', name: 'Main', ipa: 'mɛ̃', sign: 'hand', tone: 'v', members: [
    m('main', 'la', 'hand', 'feminine', 'hand', s('Donne-moi la **main**.', 'Give me your hand.', 'm2')),
    m('maint', '', '', 'in books', 'many a', s('**Maint** marin s’y est perdu.', 'Many a sailor has been lost there.', 'f')),
  ], trick: '*Manuel* (by hand) keeps the *a* of *main*. *Maint* lives in novels, and in *à maintes reprises* (many times), where the *t* is heard.' },
  { id: 'doigt', name: 'Doigt', ipa: 'dwa', sign: 'point', tone: 't', members: [
    m('doigt', 'le', 'finger', 'masculine', 'finger', s('Lève le **doigt** !', 'Put your hand up!', 'f2')),
    m('doit', 'elle', '', 'verb *devoir*', 'she must', s('Elle **doit** se reposer.', 'She must rest.', 'm')),
  ], trick: 'The finger hides a *g*, as in *digital* (by finger: *une empreinte digitale* is a fingerprint).' }),
  duo({ id: 'peau', name: 'Peau', ipa: 'po', sign: 'pot', tone: 'y', members: [
    m('peau', 'la', 'skin', 'feminine', 'skin', s('J’ai la **peau** sèche.', 'I have dry skin.', 'f')),
    m('pot', 'le', 'pot', 'masculine', 'pot, jar; a drink', s('un **pot** de miel', 'a pot of honey', 'm2')),
  ], trick: 'What is *beau* on the outside: *peau*. The *t* of *pot* is heard in *poterie*.' },
  { id: 'dent', name: 'Dent', ipa: 'dɑ̃', sign: 'tooth', tone: 'b', members: [
    m('dent', 'la', 'tooth', 'feminine', 'tooth', s('une brosse à **dents**', 'a toothbrush', 'm')),
    m('dans', '', 'inside', 'preposition', 'in', s('Il est **dans** la salle d’attente.', 'He’s in the waiting room.', 'f2')),
    m('d’en', '', '', '*de* + *en*', 'of it, some', s('J’ai envie **d’en** manger.', 'I feel like eating some.', 'f')),
  ], trick: '*Dentiste* has an *e* and a *t*. For *d’en*, say it in full: *envie de manger du chocolat*.' }),
  fam({ id: 'sain', name: 'Sain', ipa: 'sɛ̃', sign: 'halo', tone: 'g', look: 'rows', members: [
    m('sain', '', 'healthy', 'adjective', 'healthy', s('Il est arrivé **sain** et sauf.', 'He arrived safe and sound.', 'm')),
    m('saint', 'le', 'saint', 'noun; adjective', 'saint; holy', s('Ce n’est pas un **saint** !', 'He’s no saint!', 'f2')),
    m('sein', 'le', '', 'masculine', 'breast; heart of a group', s('au **sein** de l’équipe', 'within the team', 'f')),
  ], trick: '*Santé* gives its *a* to *sain*. *Sainte* wakes up the *t* of *saint*. *Sein* has the *ei* of *plein*.', note: '*Cinq* joins them before a consonant, for many people: *cinq minutes* [sɛ̃minyt].' }),
  fam({ id: 'mal', name: 'Mal', ipa: 'mal', sign: 'trunk', tone: 'v', look: 'rows', members: [
    m('mal', 'le', 'ache', 'noun; adverb', 'pain, harm; badly', s('Où avez-vous **mal** ?', 'Where does it hurt?', 'f2')),
    m('mâle', 'le', 'male', 'masculine', 'male', s('C’est un **mâle** ou une femelle ?', 'Is it male or female?', 'm2')),
    m('malle', 'la', 'trunk', 'feminine', 'trunk', s('une **malle** dans le grenier', 'a trunk in the attic', 'm')),
  ], trick: 'The trunk is heavy: two *l* to carry it. The male wears a hat. The pain hurts too much to write more than three letters.', note: 'Many people still make *mâle* longer and darker: [mɑːl]. For them, it is no homonym.' }),
  scene('gorge', { fr: 'Un si long cou', en: 'Sami has a sore throat. His mother is a doctor, but it is Sunday.', art: 'corps', lines: [
    l('sami', 'Maman, j’ai **mal** au **cou**.', 'Mum, my neck hurts.'),
    l('nadia', 'C’est un **coup** de froid. Montre-moi ta gorge.', 'You’ve caught a chill. Show me your throat.'),
    l('odette', 'Et le **coût** de la visite ?', 'And the cost of the visit?'),
    l('nadia', 'Gratuit, pour cette **fois**.', 'Free, this time.'),
    l('sami', 'Je suis **sain** ?', 'Am I healthy?'),
    l('odette', '**Sain**, oui. **Saint**, non.', 'Healthy, yes. A saint, no.'),
  ], end: 'Aloud, Odette said *oui* and *non* to the same sound. **Homonyms are made for grandmothers.**' }),
  ex('choisir', { kind: 'choose', title: 'Salle d’attente', how: 'Everybody is ill, and every word has a twin.', items: [
    { q: 'J’ai attrapé un ___ de soleil.', fr: true, options: [{ text: 'cou', why: 'The neck may be red, but the expression is another one.' }, { text: 'coup', ok: true, why: '*Un coup de soleil*: sunburn. The sun has hit you.' }, { text: 'coût', why: 'The sun is free.' }] },
    { q: 'Ouvrez la bouche. Quelle ___ vous fait mal ?', fr: true, options: [{ text: 'dent', ok: true, why: 'As in *dentiste*.' }, { text: 'dans', why: 'After *quelle*, a noun.' }, { text: 'd’en', why: 'After *quelle*, a noun.' }] },
    { q: 'Prenez ce sirop trois ___ par jour.', fr: true, options: [{ text: 'foi', why: 'It cannot be counted.' }, { text: 'foies', why: 'You have only one.' }, { text: 'fois', ok: true, why: 'It can be counted: *une fois, trois fois*.' }] },
    { q: 'Le bébé est ___ cette nuit.', fr: true, options: [{ text: 'nez', why: 'The baby is not a nose, although…' }, { text: 'né', ok: true, why: 'The past of *naître*.' }, { text: 'née', why: '*Le bébé* is masculine, even for a girl.' }] },
    { q: 'Tu as la ___ douce.', fr: true, options: [{ text: 'peau', ok: true, why: 'The skin: *la peau*.' }, { text: 'pot', why: '*Le pot*: masculine.' }, { text: 'peaux', why: '*La* wants a singular.' }] },
  ] }),
  ex('ordonnance', { kind: 'spot', title: 'Le mot du remplaçant', how: 'Nadia is on holiday, and her replacement writes by ear. Find the six mistakes.', mistakes: 6, miss: 'This word is right. Look at the words of the body, and at their twins.', text: [
    'Chère Nadia,',
    'Monsieur Le Goff a toujours mal au [foi=>foie|The liver: *le foie*, masculine, with an *e*.]. Il mange trop de (far|The Breton cake, three letters: well written.).',
    'La petite Zoé a perdu une [dans=>dent|A tooth, as in *dentiste*.]. Son petit frère est [nez=>né|The past of *naître*.] mardi : trois kilos !',
    'Madame Riou s’est coupé le [pousse=>pouce|The thumb. *La pousse* is a young plant.] en cuisine. J’ai fait deux points.',
    'Le facteur a encore (mal|Well written: three letters, and it hurts.) au dos. Je l’ai vu trois [foi=>fois|It can be counted: an *s*.] cette semaine.',
    'Tout le monde t’embrasse de bon [chœur=>cœur|*De bon cœur*: with all one’s heart. The choir did not come.] !',
  ] }),
  ex('fois', { kind: 'pick', title: 'Foi, foie, fois', how: 'Faith, liver, or something you can count?', same: true, cards: [
    { front: 'Une ___ n’est pas coutume.', hint: 'Just this once.', options: ['foi', 'foie', 'fois'], ok: 2, why: '*Once is not a habit*: one can count.' },
    { front: 'Ma ___, pourquoi pas ?', hint: 'Well, why not?', options: ['foi', 'foie', 'fois'], ok: 0, why: '*Ma foi*: “by my faith”, a little old, very useful.' },
    { front: 'un pâté de ___', hint: 'a liver pâté', options: ['foi', 'foie', 'fois'], ok: 1, why: 'The liver: with an *e*.' },
    { front: 'Deux ___ trois font six.', hint: 'Two times three is six.', options: ['foi', 'foie', 'fois'], ok: 2, why: 'You are counting: *fois*.' },
    { front: 'Il est de mauvaise ___.', hint: 'He won’t admit he’s wrong.', options: ['foi', 'foie', 'fois'], ok: 0, why: '*Mauvaise foi*: bad faith. Odette knows all about it.' },
    { front: 'À chaque ___, elle triche.', hint: 'She cheats every time.', options: ['foi', 'foie', 'fois'], ok: 2, why: '*Chaque fois*: the *s* stays, even in the singular.' },
  ] }),
  ex('expressions', { kind: 'match', title: 'Le corps parle', how: 'Tie each expression to its meaning.', start: 'Begin on the left: touch an expression, then its meaning.', en: true, wide: true, pairs: [
    { left: 'manger sur le pouce', right: 'to have a quick bite', why: 'Standing up, *on the thumb*.' },
    { left: 'avoir mal au cœur', right: 'to feel sick', why: 'Careful: it is the stomach, not the heart.' },
    { left: 'un coup de pouce', right: 'a little help', why: 'A push of the thumb.' },
    { left: 'les doigts dans le nez', right: 'very easily', why: 'So easy that one’s fingers are free for something else. Familiar.' },
    { left: 'de main en main', right: 'from hand to hand', why: 'Word for word, for once.' },
    { left: 'être bien dans sa peau', right: 'to feel good about oneself', why: '*To be well in one’s skin*.' },
  ] }),
  ex('trier', { kind: 'sort', title: 'Cou ou coup ?', how: 'A part of the body, or something that hits, falls or happens?', fr: true, trays: ['cou', 'coup'], cards: [
    { front: 'un ___ de téléphone', back: 'un **coup** de téléphone', tray: 1, why: 'A phone call.' },
    { front: 'un long ___', back: 'un long **cou**', tray: 0, why: 'Like the swan and the giraffe.' },
    { front: 'le ___ de foudre', back: 'le **coup** de foudre', tray: 1, why: 'A bolt of lightning, and love at first sight.' },
    { front: 'une chaîne autour du ___', back: 'une chaîne autour du **cou**', tray: 0, why: 'Round the neck.' },
    { front: 'boire un ___', back: 'boire un **coup**', tray: 1, why: 'To have a drink. Familiar.' },
    { front: 'Elle lui saute au ___.', back: 'Elle lui saute au **cou**.', tray: 0, why: 'She throws her arms round his neck.' },
    { front: 'tout à ___', back: 'tout à **coup**', tray: 1, why: 'Suddenly.' },
  ] }),
  ex('trous', { kind: 'fill', title: 'La girafe chez le docteur', how: 'Put the eight words back into the story.', items: [
    { text: ['Il était une [fois] une girafe qui avait mal au [cou]. Elle tenait sa tête [dans] une [main] : elle était trop lourde.', 'Le docteur l’a mise au lit. « Un [coup] de froid », a-t-il dit. « Ouvrez la bouche. Quelle belle [dent] ! »', 'Six mètres d’écharpe plus tard, la girafe était [saine] et sauve. Elle a payé avec un [pot] de miel.'], en: ['Once upon a time', 'there was a giraffe with a sore neck.', 'She held her head in', 'one hand: it was too heavy.', '“A chill,” he said.', '“Open your mouth. What a beautiful tooth!”', 'the giraffe was safe and sound.', 'She paid with a pot of honey.'] },
  ] }),
  game('corps', 'corps', 'Où avez-vous mal ?', 'A red point lights up on the patient. Find its name: half of these words are not in the body.', 8, { pick: ['né', 'cou', 'foi', 'peau', 'dans', 'chœur', 'doigt', 'pousse', 'coup', 'nez', 'pouce', 'pot', 'foie', 'dent', 'cœur', 'doit'], not: { né: 'born', foi: 'faith', dans: 'in', chœur: 'a choir', pousse: 'a young plant', coup: 'a blow', pot: 'a jar', doit: 'must' }, rounds: [
    { at: 'nose', ok: 9, say: s('Il a le **nez** rouge.', 'His nose is red.', 'f'), why: 'The *z* sneezes, and nobody hears it.' },
    { at: 'neck', ok: 1, say: s('Il s’est tordu le **cou**.', 'He has twisted his neck.', 'm'), why: 'Three letters, and nothing round it.' },
    { at: 'heart', ok: 14, say: s('Son **cœur** bat vite.', 'His heart is beating fast.', 'f2'), why: 'Without the *h* of the choir.' },
    { at: 'liver', ok: 12, say: s('Le **foie** est à droite.', 'The liver is on the right.', 'f'), why: 'On his right, so on your left. Masculine, with an *e*.' },
    { at: 'thumb', ok: 10, say: s('Il lève le **pouce**.', 'He’s giving a thumbs-up.', 'm2'), why: 'With a *c*. What grows has two *s*.' },
    { at: 'tooth', ok: 13, say: s('Cette **dent** est neuve.', 'This tooth is new.', 'f2'), why: 'With the *t* of *dentiste*.' },
    { at: 'finger', ok: 6, say: s('Comptez sur vos **doigts**.', 'Count on your fingers.', 'm'), why: 'The *g* is well hidden.' },
    { at: 'skin', ok: 3, say: s('Il a la **peau** claire.', 'He has fair skin.', 'f'), why: 'As *beau* as *eau*, with a *p*.' },
  ] }),
  done);
