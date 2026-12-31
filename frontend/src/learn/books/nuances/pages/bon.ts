// 1. Bon, bien: red.
import { chapter, duel, end, ex, game, l, pairs, pic, plate, pr, repaint, rp, s, said, scale, scene, sh, side, text, three, tip, w } from './make';

export default chapter('bon',
  plate('Chez Rosa, tout est bon. Mais encore ?', 'At Rosa’s, everything is good. Meaning what?'),
  scene('scene', {
    fr: 'Une sauce, un mot', en: 'Rosa has a restaurant beside the paint shop. Basile tastes.', art: 'comptoir-bon',
    lines: [
      l('rosa', 'Alors, Basile, ma sauce ?', 'So, Basile, my sauce?', 'smile'),
      l('basile', 'Elle est bonne.', 'It’s good.', 'smile'),
      l('rosa', 'Et ma tarte ?', 'And my tart?', 'talk'),
      l('basile', 'Bonne aussi.', 'Good too.', 'smile'),
      l('garance', 'Bon, bon… C’est gris, tout ça ! Bon comment ?', 'Good, good… All that is grey! Good in what way?', 'cross'),
      l('basile', 'Euh… très bon ?', 'Er… very good?', 'worry'),
    ],
  }),
  scale('table', { grey: 'C’est bon.', fr: 'À table', en: 'What you say of a dish, from polite to amazed.' }, [
    sh('mangeable', 'edible', 1, 'c', 'You can eat it, but you will not ask for more.', 'C’est **mangeable**, sans plus.', 'It’s edible, no more than that.', 'm2'),
    sh('pas mauvais', 'not bad', 2, 'c', 'It sounds cool, but it is real praise.', '**Pas mauvais** du tout, ton gratin !', 'Not bad at all, your gratin!', 'm'),
    sh('savoureux', 'full of flavour', 4, 'c', 'Rich in taste: a fruit, a cheese, a slow dish.', 'Ces tomates du jardin sont **savoureuses**.', 'These garden tomatoes are full of flavour.'),
    sh('délicieux', 'delicious', 5, 'c', 'Already strong: *vraiment délicieux*, never ~très délicieux~.', 'Merci, c’était **délicieux** !', 'Thank you, it was delicious!', 'f2'),
    sh('exquis', 'exquisite', 6, 's', 'Fine and rare: for a dessert, and also for good manners.', 'Votre dessert est **exquis**, madame.', 'Your dessert is exquisite, madam.', 'm2'),
    sh('à tomber', 'to die for', 7, 'f', 'So good that you could fall over. It never changes.', 'Sa mousse au chocolat est **à tomber** !', 'Her chocolate mousse is to die for!', 'f2'),
  ]),
  ex('table', {
    kind: 'pick', title: 'Quel mot pour ce plat ?', how: 'Read the situation, and choose the word that fits it.', cards: [
      { front: 'La soupe est froide et sans goût. Votre ami demande si on peut la manger. « Oui, c’est ___. »', hint: 'You can eat it, and that is all.', options: ['exquis', 'mangeable', 'délicieux'], ok: 1, why: '*Mangeable* is the palest shade: one can eat it, nothing more.' },
      { front: 'Un abricot bien mûr, plein de goût : il est ___.', hint: 'A ripe apricot.', options: ['savoureux', 'mangeable', 'pas mauvais du tout'], ok: 0, why: 'It is full of taste: that is exactly *savoureux*.' },
      { front: 'Inès écrit à une copine : « Goûte ce gâteau, il est ___ ! »', hint: 'To a friend, about the best cake of the year.', options: ['mangeable', 'exquis', 'à tomber'], ok: 2, why: 'To a friend, and very strong: *à tomber*. *Exquis* is as strong, but it is formal.' },
      { front: 'Un dîner élégant. Vous remerciez la maîtresse de maison : « Ce dessert est ___. »', hint: 'You thank your hostess at a formal dinner.', options: ['à tomber', 'exquis', 'mangeable'], ok: 1, why: '*Exquis* has the right strength and the right finish for a formal dinner.' },
      { front: 'Rachid goûte le gratin de son fils, et il est agréablement surpris : « Hé, ___ ! »', hint: 'He is pleased, and he plays it cool.', options: ['pas mauvais', 'mangeable', 'exquis'], ok: 0, why: '*Pas mauvais !* is a small compliment said coolly. *Mangeable* would hurt his son.' },
    ],
  }),
  duel('duel', {
    fr: 'C’est bon ou c’est bien ?', en: 'The same English word, *good*, and two French ones.',
    sides: [
      side('d-bon', 'c’est bon', 'it tastes, smells or feels good', 3, 'For the **senses**: what one eats, drinks, smells, or feels on the skin.', 'Hum, **c’est bon**, ce chocolat chaud !', 'Mmm, this hot chocolate is good!', 'f2'),
      side('d-bien', 'c’est bien', 'it’s good, it’s right', 6, 'For the **mind**: what one judges, a film, a book, an idea, what somebody does.', 'Tu aides ta voisine ? **C’est bien**.', 'You help your neighbour? That’s good.', 'm2'),
    ],
    note: 'In conversation, *c’est bon* also means “it’s all right, it’s settled”: *C’est bon, j’ai les billets.*',
  }),
  ex('duel', {
    kind: 'cross', title: 'Le goût ou le jugement ?', how: 'Cross out the wrong form.', items: [
      'Mmm, [c’est bon|c’est bien|One tastes a peach: *c’est bon*.], cette pêche !',
      'J’ai lu ce roman en deux jours : [c’est très bien|c’est très bon|One judges a book with the mind: *c’est très bien*.].',
      'Un bain chaud après le ski, que [c’est bon|c’est bien|One feels it on the skin: *que c’est bon !*] !',
      'Tu apprends le français tout seul ? [C’est bien|C’est bon|What somebody does is judged: *c’est bien*.], ça.',
      'Ça sent [bon|bien|A smell is for the senses. *Sentir bon* never changes: *ces fleurs sentent bon*.], ici : tu fais un gâteau ?',
    ],
  }),
  three('finis', {
    fr: 'Dire bravo, trois fois', en: 'The same compliment in three finishes. Same strength, but not the same listener.',
    rows: [
      { who: 'ines', tone: 'f', to: 'to a friend', ...s('Bravo, c’est génial, ton truc !', 'Well done, your thing is great!', 'f2') },
      { who: 'garance', tone: 'c', to: 'to a colleague', ...s('Félicitations, c’est un excellent travail.', 'Congratulations, that’s excellent work.', 'f') },
      { who: 'diallo', tone: 's', to: 'in a letter', ...s('Je tiens à vous féliciter pour ce travail remarquable.', 'I wish to congratulate you on this remarkable piece of work.', 'm2', w('féliciter', 'to congratulate', 4)) },
    ],
    note: 'The danger is not to be too weak: it is to use the wrong finish. *Génial* in a letter to a ministry makes people smile; *remarquable* between friends sounds like a joke.',
  }),
  scale('film', { grey: 'C’est un bon film.', fr: 'Au cinéma', en: 'A film, a book, an evening, a piece of work: what you say when it is over.' }, [
    sh('sympa', 'nice, pleasant', 2, 'f', 'Pleasant and light. It has no feminine form.', 'C’était un petit film **sympa**.', 'It was a nice little film.', 'f2'),
    sh('réussi', 'well done', 3, 'c', 'It does what it wanted to do: a party, a cake, a portrait.', 'La fin est vraiment **réussie**.', 'The ending really works.'),
    sh('excellent', 'excellent', 5, 'c', 'High marks. Already strong: no *très* before it.', 'Cette actrice est **excellente**.', 'This actress is excellent.', 'm2'),
    sh('remarquable', 'remarkable', 5, 's', 'Worth being noticed: the word of critics and of letters.', 'C’est une enquête **remarquable**.', 'It’s a remarkable investigation.', 'f2'),
    sh('génial', 'brilliant, great', 6, 'f', 'Between friends, for all one loves. Plural: *géniaux*.', 'On a passé une soirée **géniale** !', 'We had a great evening!', 'm'),
    sh('un chef-d’œuvre', 'a masterpiece', 7, 'c', 'The very best of an artist. The first *f* is silent.', 'Ce roman est un **chef-d’œuvre**.', 'This novel is a masterpiece.', 'm2'),
  ]),
  ex('film', {
    kind: 'choose', title: 'Après la séance', how: 'Choose the sentence that says exactly the same thing.', items: [
      { q: 'A pleasant film. In a week you will have forgotten it.', fr: true, options: [
        { text: 'C’est un chef-d’œuvre.', why: 'A masterpiece stays with you for years. That is far too strong.' },
        { text: 'C’était sympa.', why: '*Sympa* is light and pleasant, no more.', ok: true },
        { text: 'C’était remarquable.', why: '*Remarquable* is strong praise, and rather formal.' }] },
      { q: 'A letter, to thank the guide of a museum.', fr: true, options: [
        { text: 'Votre visite était remarquable.', why: 'Strong and formal: it fits a letter.', ok: true },
        { text: 'Votre visite était géniale.', why: 'The strength is right, but *génial* is for friends.' },
        { text: 'Votre visite était mangeable.', why: '*Mangeable* is said of food only.' }] },
      { q: 'You have baked your first cake, and it is just as it should be.', fr: true, options: [
        { text: 'Mon gâteau est compétent.', why: 'A person can be *compétent*, not a cake.' },
        { text: 'Mon gâteau est gentil.', why: '*Gentil* is said of somebody, not of a cake.' },
        { text: 'Mon gâteau est réussi.', why: '*Réussi*: it is as you wanted it to be.', ok: true }] },
      { q: 'Your friends gave you a surprise party. You loved it!', fr: true, options: [
        { text: 'C’était correct.', why: '*Correct* is pale: your friends would be sad.' },
        { text: 'C’était génial !', why: 'Strong, and right between friends.', ok: true },
        { text: 'C’était pas mauvais.', why: '*Pas mauvais* is a small, cool compliment: too pale for a party that you loved.' }] },
    ],
  }),
  ex('finis', {
    kind: 'sort', fr: true, en: true, title: 'À un ami, ou dans une lettre ?', how: 'Put each sentence where it belongs.', trays: ['To a friend', 'In a letter'], cards: [
      { front: 'Ton gâteau est à tomber !', back: 'À tomber : familier', tray: 0, why: '*À tomber* and *ton*: this is for a friend.' },
      { front: 'Votre exposé était remarquable.', back: 'Remarquable : soutenu', tray: 1, why: '*Remarquable* and *votre*: this is written, or said formally.' },
      { front: 'Franchement, c’était génial.', back: 'Génial : familier', tray: 0, why: '*Franchement* and *génial* belong to conversation.' },
      { front: 'Votre accueil fut exquis.', back: 'Exquis, fut : très soutenu', tray: 1, why: '*Fut* is a past tense of books and elegant letters.' },
      { front: 'Il est sympa, ton cousin.', back: 'Sympa : familier', tray: 0, why: '*Sympa* is the short, spoken form of *sympathique*.' },
      { front: 'Je vous remercie de vos précieux conseils.', back: 'Précieux : courant et soutenu', tray: 1, why: '*Je vous remercie de…* is how a letter says thank you.' },
    ],
  }),
  scale('gens', { grey: 'Il est bon.', fr: 'Quelqu’un de bien', en: 'A person can be good in six ways. These shades are equally strong: each has its own use.', even: true }, [
    sh('gentil', 'kind', 3, 'c', 'Nice to others. Feminine *gentille*, with the sound of *fille*.', 'Merci, vous êtes très **gentille**.', 'Thank you, you are very kind.', 'm2'),
    sh('généreux', 'generous', 3, 'c', 'Gives easily: money, time, or large slices of cake.', 'Rosa est **généreuse** : les parts sont énormes.', 'Rosa is generous: the portions are huge.'),
    sh('sage', 'good, well behaved', 3, 'c', 'Of a child who is quiet. Of an adult, it means *wise*.', 'Les enfants ont été **sages**.', 'The children were good.', 'f2'),
    sh('doué', 'gifted, good at', 4, 'c', 'It comes easily. *Doué pour* a thing, *bon en* a subject.', 'Tu es **doué** pour les langues !', 'You’re good at languages!'),
    sh('compétent', 'good at one’s job', 4, 'c', 'Knows the job. Not a word for a warm heart.', 'Notre plombière est très **compétente**.', 'Our plumber is very good at her job.', 'm'),
    sh('un brave homme', 'a good man', 4, 'c', 'Before the noun: good and simple. After it, *un homme brave* is a man with courage.', 'Le père Martin, c’est un **brave homme**.', 'Old Martin is a good man.', 'm2'),
  ]),
  ex('gens', {
    kind: 'match', wide: true, title: 'Qui est comment ?', how: 'Tie each person to the right word.', start: 'Touch a person on the left first.', pairs: [
      { left: 'Elle donne son dessert à son frère.', right: 'Elle est généreuse.', why: 'She gives easily: *généreuse*.' },
      { left: 'Il lit sans bruit pendant deux heures.', right: 'Il est sage.', why: 'A quiet child is *sage*.' },
      { left: 'Elle répare tout, vite et bien.', right: 'Elle est compétente.', why: 'She knows her job: *compétente*.' },
      { left: 'Il joue du piano depuis un mois, et on dirait dix ans.', right: 'Il est doué.', why: 'It comes easily to him: *doué*.' },
      { left: 'Il vous porte vos sacs en souriant.', right: 'Il est gentil.', why: 'He is nice to others: *gentil*.' },
    ],
  }),
  pairs('accords', 'Un bon conseil, et mieux', 'Each noun has its favourite word. With it, a grey phrase takes colour at once.', [
    pr('un bon conseil', 'un conseil **précieux**', 'a precious piece of advice', 'précieux', 'precious', 'f', 5),
    pr('une bonne idée', 'une idée **lumineuse**', 'a bright idea', 'lumineux', 'bright', 'm', 4),
    pr('un bon salaire', 'un salaire **confortable**', 'a comfortable salary', 'confortable', 'comfortable', 'f2', 3),
    pr('une bonne raison', 'une raison **valable**', 'a valid reason', 'valable', 'valid', 'm2', 2),
    pr('une bonne affaire', 'une affaire **en or**', 'a golden bargain', 'en or', 'golden', 'f', 6, 'f'),
    pr('une bonne élève', 'une élève **brillante**', 'a brilliant pupil', 'brillant', 'brilliant', 'm', 5),
  ], tip('These words like their own nouns: ~un salaire lumineux~ and ~un conseil confortable~ would make people smile.')),
  ex('accords', {
    kind: 'fill', title: 'La lettre de Tom', how: 'Put each word back beside the noun it likes.', items: [
      { text: ['Chère mamie,', 'Hier, j’ai eu une idée [lumineuse] : vendre mes vieux jouets. Papa m’a donné un conseil [précieux] : ne pas vendre mon vélo. J’ai vendu mon camion trois euros à Lou. Pour elle, c’est une affaire [en or] ! Je n’ai pas fini mes devoirs, mais j’ai une raison [valable] : je suis un homme d’affaires.'],
        en: ['A bright idea: *une idée lumineuse*.', 'Advice that is worth a lot: *un conseil précieux*.', 'A golden bargain: *une affaire en or*.', 'A reason that people accept: *une raison valable*.'], extra: ['savoureux'] },
    ],
  }),
  text('retenir', pic('b-assiettes'), { k: 'head', text: 'Trois choses à garder' }, { k: 'keep', items: [
    'No *très* before a strong word: *très bon*, but *vraiment délicieux*, *absolument génial*. The word already says it.',
    'Before you say *bon*, ask: good **how**? In the mouth, for the mind, at a job, with others? The exact word comes by itself.',
    'The French like pale words for big feelings: *pas mal*, *pas mauvais*. Listen to the voice, not only to the word.',
  ] }, said(
    s('C’est pas mal du tout, tu sais !', 'That’s really quite good, you know!', 'm2'),
    s('C’est absolument délicieux.', 'It’s absolutely delicious.', 'f'),
  )),
  scale('bien', { grey: 'Ça s’est bien passé.', fr: 'Et l’adverbe ?', en: '*Bien* goes with a verb: *tu chantes bien*. Here are its shades, for *How did it go?*' }, [
    sh('pas mal', 'not bad', 2, 'f', 'Better than it sounds: often close to “quite good”.', '**Pas mal**, merci, et toi ?', 'Not bad, thanks, and you?', 'm'),
    sh('correctement', 'properly', 3, 'c', 'As it should be, with no mistake and no sparkle.', 'La porte ferme **correctement** maintenant.', 'The door closes properly now.', 'm2'),
    sh('super bien', 'really well', 5, 'f', 'With friends. In writing, prefer *très bien*.', 'Tu chantes **super bien** !', 'You sing really well!', 'f2'),
    sh('parfaitement', 'perfectly', 6, 'c', 'Nothing to change. Alone, it means “Absolutely!”', 'Elle parle **parfaitement** le portugais.', 'She speaks perfect Portuguese.'),
    sh('à merveille', 'wonderfully', 7, 's', 'Elegant and warm: with *aller, tomber, s’entendre*.', 'Cette couleur vous va **à merveille**.', 'This colour suits you wonderfully.', 'f'),
  ], tip('*Bon* goes with a noun, *bien* with a verb: *une bonne chanteuse*, but *elle chante bien*.')),
  ex('bien', {
    kind: 'type', title: 'Bon ou bien, et l’accord', how: 'Write the right form of the word in brackets.', items: [
      { q: 'Merci pour cette soirée : c’était ___ !', verb: 'délicieux', answers: ['délicieux'], why: 'After *c’était*, the adjective stays in the masculine.' },
      { q: 'Ces poires sont ___.', verb: 'savoureux', answers: ['savoureuses'], why: '*Une poire*: feminine and plural, *savoureuses*.' },
      { q: 'Ma voisine est très ___.', verb: 'gentil', answers: ['gentille'], why: 'Two *l* in the feminine: *gentille*.' },
      { q: 'Tes copains sont ___ !', verb: 'génial', answers: ['géniaux'], why: '*-al* becomes *-aux* in the masculine plural: *géniaux*.' },
      { q: 'Il danse vraiment ___.', verb: 'bon ou bien', answers: ['bien'], why: 'With a verb, it is the adverb *bien*.' },
    ],
  }),
  game('machine', 'La machine à teinter', 'Six customers, six ways to say *good* about a meal. Choose how strong the word is, and its finish.', 6, {
    strengths: [['pale', 'pâle'], ['medium', 'moyen'], ['strong', 'fort'], ['intense', 'intense']],
    table: {
      '1f': { w: 'ça se mange', e: 'you can eat it' }, '1c': { w: 'correct', e: 'all right' }, '1s': { w: 'convenable', e: 'acceptable' },
      '2f': { w: 'pas mal', e: 'not bad' }, '2c': { w: 'bon', e: 'good' }, '2s': { w: 'plaisant', e: 'pleasing' },
      '3f': { w: 'super bon', e: 'really good' }, '3c': { w: 'délicieux', e: 'delicious' }, '3s': { w: 'succulent', e: 'succulent' },
      '4f': { w: 'à tomber', e: 'to die for' }, '4c': { w: 'extraordinaire', e: 'extraordinary' }, '4s': { w: 'exquis', e: 'exquisite' },
    },
    rounds: [
      { who: 'ines', ask: 'Inès tells her best friend about the best chocolate mousse of her life.', ok: '4f', ...s('Sa mousse au chocolat est **à tomber** !', 'Her chocolate mousse is to die for!', 'f2'), why: 'As strong as possible, and between friends.' },
      { who: 'diallo', ask: 'Monsieur Diallo is a guest at a very elegant dinner. The dessert is the finest he has ever had.', ok: '4s', ...s('Votre dessert est **exquis**, madame.', 'Your dessert is exquisite, madam.', 'm2'), why: 'As strong as *à tomber*, with the finish of a formal dinner.' },
      { who: 'rachid', ask: 'Rachid had lunch in a canteen. Nothing wrong, nothing special. He says so to a customer, simply.', ok: '1c', ...s('C’est **correct**, sans plus.', 'It’s all right, no more than that.', 'm2'), why: 'Pale, and right for anybody: *correct*.' },
      { who: 'awa', ask: 'Awa leaves the restaurant. She loved the meal, and thanks the waiter, whom she does not know.', ok: '3c', ...s('Merci, c’était **délicieux** !', 'Thank you, it was delicious!', 'f2'), why: 'Strong, and polite with everybody.' },
      { who: 'haddad', ask: 'Maître Haddad writes an official report about the meals of a school. They are acceptable, no more.', ok: '1s', ...s('Les repas sont **convenables**.', 'The meals are acceptable.', 'f2'), why: 'Pale, and written: *convenable*.' },
      { who: 'basile', ask: 'Basile eats a pizza with a friend. He loves it, though it is not the best of his life.', ok: '3f', ...s('Elle est **super bonne**, cette pizza !', 'This pizza is really good!', 'm'), why: 'Strong, but not the strongest, and between friends.' },
    ],
  }),
  repaint('avis', {
    fr: 'L’avis de Basile', en: 'Basile has written about Rosa’s restaurant. All of it is grey. Repaint it.', who: 'basile',
    text: [
      rp('On m’a servi une soupe [très bonne|savoureuse|: the taste is rich.] et un pain [bon|croustillant|means *crusty*: say in what way it is good.].', 'I was served a soup full of flavour and crusty bread.', 'm'),
      rp('Le dessert était [très bon|à tomber|is the strongest, and familiar: Basile writes for his friends.] !', 'The dessert was to die for!', 'm'),
      rp('La patronne est [bonne|généreuse|says how she is good. Of a woman, *elle est bonne* is best avoided: in slang, it is vulgar.], et tout s’est [bien|merveilleusement bien|: one more word, and *bien* takes colour.] passé.', 'The owner is generous, and everything went wonderfully well.', 'm'),
    ],
  }),
  end,
);
