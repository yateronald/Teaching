// Point 4. Y et en: two ways in the forest, a quarter to ten.
import { abreast, art, article, bis, brief, cafe, chapter, danger, ex, f, f2, fork, game, info, l, lane, lanes, m, m2, must, mute, p, park, plate, point, scene, signs } from './make';

export const C04 = chapter('y-en',
  plate('« On y va ? — J’en viens. »', 'A quarter to ten under the trees. The two shortest words of French stand at the fork. English does not translate them: it simply forgets them.'),
  brief({
    time: '9 h 45.', text: 'One letter, *y*; two letters, *en*. They pick up a whole piece of sentence and carry it in front of the verb, so that nobody has to say it twice. *Y* picks up what comes with **à**. *En* picks up what comes with **de**, and everything that can be counted.',
    skids: [
      { bad: 'Tu vas à Lyon ? Oui, je vais.', good: f('Oui, j’**y** vais.', 'Yes, I am going there.') },
      { bad: 'Des frères ? J’ai deux.', good: m('J’**en** ai deux.', 'I have two (of them).') },
      { bad: 'Ma grand-mère ? J’y pense.', good: f('Je pense **à elle**.', 'I am thinking of her.') },
      { bad: 'Va-y !', good: f2('Va**s**-y !', 'Go on!') },
    ],
    stops: [['4-1', '*J’y vais, j’en viens*', 'lieu'], ['4-2', '*J’y pense*', 'a-ca'], ['4-3', '*J’en parle*', 'de-ca'], ['4-4', '*J’en prends deux*', 'nombre'], ['4-5', '*Je pense à elle*', 'gens'], ['4-6', '*Vas-y, il y en a*', 'place'], ['4-7', '*Ça y est !*', 'tout-fait'], ['', 'Game: the tow truck', 'jeu-depanneuse']],
  }),
  article('lieu', '4-1', 'J’y vais, j’en viens',
    fork({ trunk: 'Which way are you going?', ways: [
      { to: 'Y', t: 'There. After *à, en, dans, chez, sur*: where one is, where one goes.', ex: [f('La mer ? On **y** va !', 'The sea? We are going there!'), mute('Paris ? J’y habite.', 'Paris? I live there.')] },
      { to: 'En', t: 'From there. After *de*: where one comes from.', ex: [m2('Le garage ? J’**en** viens.', 'The garage? I have just been there.'), mute('Il en sort.', 'He is coming out of it.')] },
    ] }),
    signs(
      danger('*Aller* never travels alone. ~Je vais~ is an unfinished sentence: where?', undefined, f2('J’**y** vais, à demain !', 'I am off, see you tomorrow!')),
      info('Only once: before *irai, iras, irons…*, *y* gives way. *Tu iras à Rome ? — Oui, j’irai.*'),
    )),
  ex('aller', {
    kind: 'cross', title: 'Aller ou retour ?', how: 'Going there, or coming back from there? Cross out the wrong word.',
    items: [
      'La boulangerie ? J’[en|y|*Venir **de***: *j’en viens*.] viens, il n’y a plus de pain.',
      'La forêt ? On [y|en|*Être **dans***: *on y est*.] est !',
      'Mon bureau ? Je n’[y|en|*Aller **au** bureau*: *y*.] vais pas le vendredi.',
      'Entre dans cette grotte, mais [sors-en|sors-y|*Sortir **de***: *en*.] avant la nuit !',
      'Le Sénégal ? Mes parents [y|en|*Vivre **au** Sénégal*: *y*.] vivent.',
      'Chez Farid ? On [y|en|*Manger **chez** Farid*: *y*.] mange très bien.',
      'La piscine ? Inès [en|y|*Revenir **de***: *en*.] revient, elle a les cheveux mouillés.',
    ],
  }),
  article('a-ca', '4-2', 'J’y pense',
    p('*Y* also picks up a thing, an idea, a whole sentence, when the verb brings **à**.'),
    lanes(
      lane('Je pense | **à** | nos vacances.', mute('', '*Penser à*: to have something in mind.')),
      lane('J’ | **y** | pense.', f('J’y pense.', 'I am thinking about it.')),
    ),
    park({ cols: 2, bays: [
      { head: 'à', items: [['penser à', 'to think about'], ['répondre à', 'to answer (a letter)'], ['jouer à', 'to play (a game)'], ['croire à', 'to believe in']] },
      { head: 's’… à', items: [['s’intéresser à', 'to be interested in'], ['s’habituer à', 'to get used to'], ['tenir à', 'to care about'], ['faire attention à', 'to mind']] },
    ] }),
    signs(
      danger('For things only. A letter: *j’**y** réponds*. A person: *je **lui** réponds*.', undefined, m('Les virages ? Je m’**y** habitue.', 'The bends? I am getting used to them.')),
    )),
  article('de-ca', '4-3', 'J’en parle',
    p('And *en* does the same for whatever comes with **de**.'),
    lanes(
      lane('J’ai besoin | **de** | la voiture.', mute('', '*Avoir besoin de*: to need.')),
      lane('J’ | **en** | ai besoin.', m('J’en ai besoin.', 'I need it.')),
    ),
    park({ cols: 2, bays: [
      { head: 'de', items: [['parler de', 'to talk about'], ['rêver de', 'to dream of'], ['s’occuper de', 'to take care of'], ['se souvenir de', 'to remember']] },
      { head: 'avoir, être… de', items: [['avoir envie de', 'to feel like'], ['avoir peur de', 'to be afraid of'], ['être sûr de', 'to be sure of'], ['être content de', 'to be pleased with']] },
    ] }),
    signs(
      must('*En* picks up a whole sentence too: *Tu as eu ton permis ! Tu dois **en** être fière.*', undefined, f2('Je m’**en** occupe.', 'I will see to it.')),
    )),
  ex('porte', {
    kind: 'sort', title: 'À ou de ?', how: 'Say the verb in full, and listen to what comes after it.', trays: ['y', 'en'], fr: true,
    cards: [
      { front: 'Son vélo ? Elle … tient beaucoup.', back: 'Son vélo ? Elle **y** tient beaucoup.', tray: 0, why: '*Tenir **à***: she is very fond of it.' },
      { front: 'Ce voyage ? J’… rêve.', back: 'Ce voyage ? J’**en** rêve.', tray: 1, why: '*Rêver **de***: *j’en rêve*.' },
      { front: 'Cette lettre ? Il faut … répondre.', back: 'Cette lettre ? Il faut **y** répondre.', tray: 0, why: '*Répondre **à** une lettre*: a thing, so *y*.' },
      { front: 'Les cartes ? On … joue le soir.', back: 'Les cartes ? On **y** joue le soir.', tray: 0, why: '*Jouer **à*** a game. *Jouer **de*** an instrument.' },
      { front: 'Les araignées ? Nils … a peur.', back: 'Les araignées ? Nils **en** a peur.', tray: 1, why: '*Avoir peur **de***: *il en a peur*.' },
      { front: 'Le piano ? Elle … joue bien.', back: 'Le piano ? Elle **en** joue bien.', tray: 1, why: '*Jouer **de*** an instrument. *Jouer **à*** a game.' },
      { front: 'Le froid ? On s’… habitue.', back: 'Le froid ? On s’**y** habitue.', tray: 0, why: '*S’habituer **à***: *on s’y habitue*.' },
      { front: 'Le dîner ? Je m’… occupe.', back: 'Le dîner ? Je m’**en** occupe.', tray: 1, why: '*S’occuper **de***: *je m’en occupe*.' },
    ],
  }),
  scene('cepes-scene', {
    art: 'cepes', fr: 'Il y en a partout !', en: 'Five minutes’ stop under the oaks. It lasts half an hour.',
    lines: [
      l('farid', 'Des cèpes ! Il y en a partout !', 'Ceps! They are everywhere!', 'proud'),
      l('ines', 'Vous êtes sûr qu’on peut en manger ?', 'Are you sure we can eat them?', 'worry'),
      l('farid', 'J’en mange depuis soixante ans.', 'I have been eating them for sixty years.', 'smile'),
      l('nils', 'J’en ai trouvé un rouge, avec des points blancs !', 'I have found a red one, with white dots!', 'smile'),
      l('farid', 'Celui-là, on n’y touche pas.', 'That one, nobody touches.', 'stern'),
      l('solange', 'Tout le monde est là ? Alors, on y va !', 'Is everybody here? Then off we go!'),
      l('ines', 'Il en manque un. Où est Nils ?', 'There is one missing. Where is Nils?', 'oh'),
    ],
  }),
  article('nombre', '4-4', 'J’en prends deux',
    p('A number, a quantity, or simply “some”: *en* picks up the noun, and the number stays behind the verb.'),
    art('paniers'),
    abreast(f('J’**en** ai un.', 'I have one.'), m2('J’**en** ai beaucoup !', 'I have a lot of them!'), m('Je n’**en** ai plus.', 'I have none left.')),
    signs(
      danger('English can say “I have two”. In French, *en* must be there: *j’**en** ai deux*.'),
      must('*Un, une* are numbers. *Tu as un stylo ? — Oui, j’**en** ai un.* But this one, the one I know: *oui, je **l’**ai*.'),
      must('People can be counted too.', undefined, f('Des cousins ? J’**en** ai quinze.', 'Cousins? I have fifteen.')),
    )),
  ex('combien', {
    kind: 'type', title: 'Oui, j’en ai deux', how: 'Answer in short. Write *en* and the verb. The first one: *en prends*.',
    items: [
      { q: 'Du sucre ? Oui, j’___ un peu.', verb: 'prendre', answers: ['en prends'], why: '*Un peu **de** sucre*: *j’en prends un peu*.' },
      { q: 'Des enfants ? Ils ___ trois.', verb: 'avoir', answers: ['en ont'], why: 'The number stays, *en* goes before the verb: *ils en ont trois*.' },
      { q: 'Du lait ? On n’___ plus.', verb: 'avoir', answers: ['en a'], why: '*Plus **de** lait*: *on n’en a plus*.' },
      { q: 'Des légumes ? Tu ___ assez ?', verb: 'manger', answers: ['en manges'], why: '*Assez **de** légumes*: *tu en manges assez ?*' },
      { q: 'Une voiture ? Nous ___ une.', verb: 'chercher', answers: ['en cherchons'], why: '*Une* is a number: *nous en cherchons une*.' },
      { q: 'Des champignons ? Vous ___ souvent ?', verb: 'trouver', answers: ['en trouvez'], why: '*Des champignons*: some of them, so *en*.' },
    ],
  }),
  article('gens', '4-5', 'Je pense à elle',
    p('Nobody likes to be called *y* or *en*. For a person, most of these verbs keep *à* or *de*, and a strong pronoun follows.'),
    lanes(
      lane('Je pense | **à** | **elle.**', f('Je pense à elle.', 'I am thinking of her.')),
      lane('On parle | **de** | **toi.**', f2('On parle de toi.', 'We are talking about you.')),
    ),
    signs(
      must('**Moi, toi, lui, elle, nous, vous, eux, elles** after *penser à, tenir à, faire attention à*, and after all the verbs with *de*.'),
      danger('But *je **lui** parle, je **leur** réponds*: these keep their small word in front. See **article 3-1**.'),
      info('*Eux*: men, or a mixed company. *Elles*: women only.', undefined, m2('Mes petits-fils ? Je pense souvent à **eux**.', 'My grandsons? I often think of them.')),
      bis('In speech, *en* does for people too: *Mon frère ? J’en parle jamais.*'),
    )),
  ex('qui-quoi', {
    kind: 'pick', title: 'Quelqu’un ou quelque chose ?', how: 'Careful French. Look at what is being talked about: a person, or a thing?',
    cards: [
      { front: 'Mon grand-père ? Je pense souvent ___.', options: ['à lui', 'y', 'le'], ok: 0, why: 'A person, after *penser à*: *à lui*.' },
      { front: 'Mon rendez-vous ? Zut, je n’___ pensais plus !', options: ['à lui', 'y', 'en'], ok: 1, why: 'A thing, after *penser à*: *y*.' },
      { front: 'Ses filles ? Il est très fier ___.', options: ['en', 'd’elles', 'd’eux'], ok: 1, why: 'Daughters: *fier **d’elles***.' },
      { front: 'Son bateau ? Il ___ est très fier.', options: ['en', 'y', 'de lui'], ok: 0, why: 'A thing, after *fier de*: *en*.' },
      { front: 'Mes voisins ? J’ai besoin ___ pour garder le chat.', options: ['d’elles', 'en', 'd’eux'], ok: 2, why: 'Neighbours, men or mixed: *besoin **d’eux***.' },
      { front: 'Le directeur ? Je ___ ai parlé hier.', options: ['lui', 'à lui', 'y'], ok: 0, why: '*Parler à* is one of those that take *lui* in front: *je lui ai parlé*.' },
    ],
  }),
  article('place', '4-6', 'Vas-y, il y en a !',
    p('*Y* and *en* sit where *le* and *lui* sit: before their verb. And always last in the queue.'),
    lanes(
      lane('Il n’ | **y** | **en** | a | plus.', m2('Il n’y en a plus.', 'There is none left.')),
      lane('Je vais | **vous** | **en** | parler.', f2('Je vais vous en parler.', 'I am going to tell you about it.')),
    ),
    signs(
      must('Orders: after the verb, with a hyphen. *Vas-**y**, pensez-**y**, prenez-**en**.*'),
      danger('An *s* comes back, only for the ear: *va*, but *va**s**-y*; *parle*, but *parle**s**-en*.', undefined, f('Il reste du gâteau : mange**s-en** !', 'There is some cake left: have some!')),
      must('*Moi* and *toi* get thin again: *donnez-**m’en**, va-**t’en***.', undefined, f2('Va-t’en !', 'Go away!')),
    )),
  ex('file', {
    kind: 'order', title: 'Chacun à sa place', how: 'Touch them in order, the capital first.',
    items: [
      { words: ['Il', 'y', 'en', 'a', 'encore.'], en: 'There is still some.', why: '*Y* before *en*: *il y en a*.' },
      { words: ['Je ne', 'peux', 'pas', 'y', 'croire !'], en: 'I cannot believe it!', why: 'Before the infinitive it belongs to: *y croire*.' },
      { words: ['Tu', 'nous', 'en', 'as', 'parlé ?'], en: 'Did you tell us about it?', why: 'The person first, *en* last, and all of it before *avoir*.' },
      { words: ['Donnez-', 'm’', 'en', 'trois !'], en: 'Give me three of them!', why: '*Moi* becomes *m’* before *en*: *donnez-m’en*.' },
    ],
  }),
  article('tout-fait', '4-7', 'Ça y est, j’en ai marre',
    p('In these, *y* and *en* no longer pick up anything. Take the whole sentence, as one takes a hitch-hiker: with the rucksack.'),
    park({ cols: 2, bays: [
      { head: 'y', items: [['Ça y est !', 'That’s it, done!'], ['On y va !', 'Let’s go!'], ['Je n’y peux rien.', 'I can’t help it.'], ['Elle s’y connaît.', 'She knows all about it.']] },
      { head: 'en', items: [['J’en ai marre !', 'I am fed up!'], ['Je m’en vais.', 'I am leaving.'], ['Je vous en prie.', 'You are welcome.'], ['Tu m’en veux ?', 'Are you cross with me?']] },
    ] }),
    abreast(f('Ça y est, on est arrivés !', 'That’s it, we have arrived!'), m('J’en ai marre des virages !', 'I am fed up with bends!')),
    signs(
      danger('*Je m’en vais* (I am leaving) has nothing to do with *j’en viens* (I come from there).'),
      bis('*Où en es-tu ?* asks how far you have got: with a book, a job, a love story.', undefined, m2('Alors, où en êtes-vous ?', 'So, how far have you got?')),
    )),
  ex('sens', {
    kind: 'match', title: 'Avec le sac à dos', how: 'What does it mean? Touch one on the left, then one on the right.', start: 'Begin with the one you have already heard.', en: true, wide: true,
    pairs: [
      { left: 'Ça y est !', right: 'It is done.', why: '*Ça y est*: something has just been finished, or has just happened.' },
      { left: 'Je n’y peux rien.', right: 'It is not my fault.', why: '*Je n’y peux rien*: I can do nothing about it.' },
      { left: 'Il m’en veut.', right: 'He is cross with me.', why: '*En vouloir à quelqu’un*: to hold something against somebody.' },
      { left: 'Je m’en vais.', right: 'I am leaving.', why: '*S’en aller*: to go away.' },
      { left: 'Je vous en prie.', right: 'You are welcome.', why: 'The polite answer to *merci*, or “after you”.' },
      { left: 'Elle s’y connaît.', right: 'She is an expert.', why: '*S’y connaître en* cars, cheese, engines…' },
    ],
  }),
  cafe({
    en: 'Lunch is far away, but the omelette is here. Farid has brought the mushrooms himself.',
    rows: [
      { say: m('Y en a pas.', 'There isn’t any.'), full: 'Il n’y en a pas.', reg: 'careful, written', d: 'In one breath: “yanapa”. *Il* and *ne* have both stayed at home.' },
      { say: f('J’en peux plus.', 'I’m worn out.'), full: 'Je n’en peux plus.', reg: 'careful, written' },
      { say: f('Vas-y, laisse tomber.', 'Oh, forget it.'), full: 'Ce n’est pas la peine.', reg: 'careful', d: '*Vas-y* means “go on”. Among teenagers, with a sigh, it means exactly the opposite.' },
      { say: m2('Je m’en fiche.', 'I don’t care.'), full: 'Cela m’est égal.', reg: 'careful', d: 'Familiar, not rude. With *fous* in place of *fiche*, it becomes rude.' },
    ],
    note: 'The verb brings **à**: *y*. The verb brings **de**: *en*. There is a number: *en*. There is a face: *à lui, d’elle*.',
  }),
  ex('omelette', {
    kind: 'fill', title: 'L’omelette de Farid', how: 'The recipe has lost its two small words. Choose a gap, then put one back.',
    items: [{
      text: ['Des cèpes ? Il [en] faut cinq ou six. Quand la poêle est chaude, on [y] met du beurre. N’ayez pas peur du beurre : mettez-[en] beaucoup !', 'L’omelette aime l’ail, mais n’[en] abusez pas. Et le feu ? Faites-[y] attention : il doit être doux.', 'Cette recette vient de ma mère. Elle [en] était très fière.'],
      en: ['A number, *cinq ou six*: “You need five or six of them”.', '***Dans** la poêle*: “When the pan is hot, one puts butter in it”.', '*Beaucoup **de** beurre*: “Put in a lot of it!”', '*Abuser **de***: “but do not overdo it”.', '*Faire attention **à***: “Mind it: it must be low”.', '*Fière **de***: “She was very proud of it”.'],
      extra: ['lui'],
    }],
  }),
  game('depanneuse', 'La dépanneuse', 'A word is missing in the answer. Load it on the truck, then set it down in the right place.', 10, {
    words: ['y', 'en'],
    rounds: [
      { q: 'Tu penses aux vacances ?', row: ['Je', 'pense', 'souvent.'], ok: ['y', 's1'], ...f('J’y pense souvent.', 'I often think about them.'), why: '*Penser **à***: *y*, before the verb.' },
      { q: 'Tu veux du café ?', row: ['Je', 'ne', 'veux', 'pas.'], ok: ['en', 's2'], ...m('Je n’en veux pas.', 'I don’t want any.'), why: '*Pas **de** café*: *en*, after *ne* and before the verb.' },
      { q: 'Il y a encore du pain ?', row: ['Il', 'y', 'a', 'beaucoup.'], ok: ['en', 's2'], ...m2('Il y en a beaucoup.', 'There is a lot of it.'), why: 'A quantity: *en*, just after *y*.' },
      { q: 'Tu vas au marché ?', row: ['Je', 'vais', 'tout de suite.'], ok: ['y', 's1'], ...f2('J’y vais tout de suite.', 'I am going there right away.'), why: '*Aller **au** marché*: *y*.' },
      { q: 'Vous avez parlé de ce problème ?', row: ['Nous', 'avons', 'parlé', 'hier.'], ok: ['en', 's1'], ...m2('Nous en avons parlé hier.', 'We talked about it yesterday.'), why: '*Parler **de***: *en*, before *avoir*.' },
      { q: 'Tu veux aller à la plage ?', row: ['Je', 'veux', 'aller', 'demain.'], ok: ['y', 's2'], ...f('Je veux y aller demain.', 'I want to go there tomorrow.'), why: 'It belongs to *aller*: just before it.' },
      { q: 'Je peux prendre des pommes ?', row: ['Prends', 'deux !'], ok: ['en', 's1'], ...f2('Prends-en deux !', 'Take two of them!'), why: 'A number: *en*. An order: after the verb.' },
      { q: 'Tu crois à cette histoire ?', row: ['Je', 'ne', 'crois', 'pas.'], ok: ['y', 's2'], ...m('Je n’y crois pas.', 'I don’t believe in it.'), why: '*Croire **à***: *y*.' },
      { q: 'Tu as besoin de la voiture ?', row: ['Je', 'vais', 'avoir', 'besoin', 'ce soir.'], ok: ['en', 's2'], ...f('Je vais en avoir besoin ce soir.', 'I am going to need it tonight.'), why: '*Besoin **de***: *en*, before *avoir*.' },
      { q: 'On part ?', row: ['Allez,', 'on', 'va !'], ok: ['y', 's2'], ...f2('Allez, on y va !', 'Come on, let’s go!'), why: '*Aller* never goes alone: *on y va*.' },
    ],
  }),
  point,
);
