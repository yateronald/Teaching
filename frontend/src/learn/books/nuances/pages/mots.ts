// 12. Très, aussi, mais, parce que, donc, d'abord: pearl grey.
import { chapter, duel, end, ex, game, l, pairs, pic, plate, pr, repaint, rp, s, scale, scene, sh, side, tip } from './make';

export default chapter('mots',
  plate('Les petits mots sont gris, eux aussi. Mais ce sont eux qui tiennent le toit.', 'The little words are grey as well. But they are what holds up the roof.'),
  scene('scene', {
    fr: 'Et, et, et…', en: 'On the roofs, in the rain. Basile reads what he has written to Madame Garance.', art: 'toits',
    lines: [
      l('basile', 'Il pleut et je suis content et je n’ai pas de parapluie.', 'It’s raining and I’m happy and I haven’t got an umbrella.', 'smile'),
      l('garance', 'Et, et, et ! Tes phrases ne tiennent pas debout.', 'And, and, and! Your sentences don’t stand up.', 'cross'),
      l('basile', 'Il pleut, mais je suis content ?', 'It’s raining, but I’m happy?', 'think'),
      l('garance', 'Voilà ! Le mot « mais » est une planche entre deux toits.', 'There you are! The word “mais” is a plank between two roofs.', 'smile'),
      l('basile', 'Et pour le parapluie ?', 'And what about the umbrella?', 'worry'),
      l('garance', '« Malheureusement », Basile.', '“Unfortunately”, Basile.', 'love'),
    ],
  }),
  scale('tres', { grey: 'C’est très…', fr: 'Six façons de dire « très »', en: 'From a shrug to an exclamation mark.' }, [
    sh('assez', 'fairly', 1, 'c', 'Enough, and no more.', 'C’est **assez** facile.', 'It’s fairly easy.', 'f'),
    sh('plutôt', 'rather', 2, 'c', 'One expected less, or something else.', 'Il est **plutôt** gentil, en fait.', 'He’s rather nice, actually.', 'f2'),
    sh('vraiment', 'really', 4, 'c', 'One swears that it is true.', 'C’est **vraiment** beau, ici.', 'It’s really beautiful here.', 'm2'),
    sh('drôlement', 'awfully', 5, 'f', 'Nothing funny in it, in spite of *drôle*.', 'Il fait **drôlement** froid !', 'It’s awfully cold!', 'f'),
    sh('extrêmement', 'extremely', 6, 'c', 'The far end of the scale, even in a report.', 'C’est **extrêmement** rare.', 'It’s extremely rare.', 'm2'),
    sh('hyper', 'super, mega', 7, 'f', 'Before an adjective, and never in a letter.', 'C’était **hyper** drôle !', 'It was super funny!', 'm'),
  ]),
  ex('tres', {
    kind: 'pick', title: 'Un peu, beaucoup, énormément', how: 'Which small word fits the person who speaks?', cards: [
      { front: 'Dans un rapport : « Cette maladie est ___ rare. »', hint: 'In a report.', options: ['hyper', 'extrêmement', 'drôlement'], ok: 1, why: 'The two others are matt words: they are for friends.' },
      { front: 'Un ado : « Trop bien ! C’était ___ drôle ! »', hint: 'A teenager.', options: ['hyper', 'assez', 'plutôt'], ok: 0, why: 'With so much joy, one goes to the end of the scale: *hyper*.' },
      { front: 'Je pensais qu’il était froid. En fait, il est ___ gentil.', hint: 'I expected something else.', options: ['extrêmement', 'hyper', 'plutôt'], ok: 2, why: 'One expected something else: *plutôt*.' },
      { front: 'Je te le jure : c’est ___ arrivé !', hint: 'I swear!', options: ['assez', 'vraiment', 'hyper'], ok: 1, why: 'One swears that it is true: *vraiment*.' },
      { front: 'Ce n’est pas parfait, mais c’est ___ bon.', hint: 'Enough, and no more.', options: ['assez', 'extrêmement', 'drôlement'], ok: 0, why: 'Enough, and no more: *assez*.' },
    ],
  }),
  duel('duel', {
    fr: 'Grâce à ou à cause de ?', en: 'Both give the reason. One says thank you, the other complains.',
    sides: [
      side('d-grace', 'grâce à', 'thanks to', 3, 'The result is **good**.', 'J’ai compris **grâce à** toi.', 'I understood thanks to you.', 'f2'),
      side('d-cause', 'à cause de', 'because of', 6, 'The result is **bad**.', 'J’ai raté le train **à cause de** toi !', 'I missed the train because of you!', 'm'),
    ],
    note: 'Both stand before a **noun**, or before *toi, lui, elle…* Before a sentence, use *parce que*.',
  }),
  ex('duel', {
    kind: 'cross', title: 'Merci ou zut ?', how: 'Is the result good or bad? Cross out the wrong words.', items: [
      '[Grâce au|À cause du|The result is good: *grâce à*.] soleil, les tomates sont rouges.',
      '[À cause du|Grâce au|Nobody has slept, so it is bad: *à cause de*.] bruit, personne n’a dormi.',
      'J’ai trouvé la rue [grâce à|à cause de|She helped: *grâce à*.] une vieille dame.',
      'Le match est annulé [à cause de|parce que|*La pluie* is a noun: *parce que* needs a sentence.] la pluie.',
      'Je reste [parce que|à cause de|*Je suis bien ici* is a sentence: *parce que*.] je suis bien ici.',
    ],
  }),
  pairs('et', 'Au lieu de « et… et… et… »', 'What comes first, what comes next, and what comes on top.', [
    pr('On écoute…', '**D’abord**, on écoute.', 'First, we listen.', 'd’abord', 'first', 'f', 2),
    pr('… et on répète…', '**Ensuite**, on répète.', 'Then, we repeat.', 'ensuite', 'then, next', 'f2', 3),
    pr('… et on parle !', '**Enfin**, on parle !', 'Finally, we speak!', 'enfin', 'finally, at last', 'm', 5),
    pr('Et c’est gratuit !', '**En plus**, c’est gratuit !', 'What’s more, it’s free!', 'en plus', 'what’s more', 'm2', 6),
    pr('Et je viens aussi.', 'Je viens **également**.', 'I’m coming too.', 'également', 'also, as well', 'f', 7, 's'),
  ]),
  ex('et', {
    kind: 'order', title: 'Un texte qui avance', how: 'Put the words back in order. The small word at the head is followed by a comma.', items: [
      { words: ['D’abord,', 'il faut', 'gratter', 'le vieux mur.'], en: 'First, you have to scrape the old wall.', why: '*D’abord* opens the list.' },
      { words: ['Ensuite,', 'on', 'laisse', 'sécher', 'deux heures.'], en: 'Then, you let it dry for two hours.', why: '*Ensuite*: what comes next.' },
      { words: ['En plus,', 'cette couleur', 'ne coûte', 'pas', 'cher.'], en: 'What’s more, this colour isn’t expensive.', why: '*En plus* adds one more reason.' },
    ],
  }),
  scale('raison', { grey: '… parce que…', fr: 'Donner la raison', en: 'The same reason, but not in the same place, nor for the same reader.', even: true }, [
    sh('comme', 'as, since', 2, 'c', 'At the head of the sentence: the reason comes first.', '**Comme** il pleut, on reste.', 'As it’s raining, we’re staying in.', 'f'),
    sh('puisque', 'since', 4, 'c', 'The other person knows the reason already.', '**Puisque** tu insistes, j’accepte.', 'Since you insist, I accept.', 'm2'),
    sh('car', 'for, because', 5, 's', 'In writing. The reason always comes second, after what it explains.', 'Le musée est fermé, **car** c’est lundi.', 'The museum is closed, for it is Monday.', 'f2'),
    sh('en raison de', 'owing to', 7, 's', 'Signs and announcements. A noun comes after it.', 'Fermé **en raison de** la neige.', 'Closed owing to snow.', 'f'),
  ], pic('b-raison')),
  ex('raison', {
    kind: 'choose', title: 'Une raison à sa place', how: 'Choose the sentence that is right, in the right place.', items: [
      { q: 'Sur la porte de l’école, un jour de tempête :', fr: true, options: [
        { text: 'Fermé grâce à la tempête.', why: '*Grâce à* says thank you. The children may think so, the school does not.' },
        { text: 'Fermé en raison de la tempête.', why: 'On a sign, before a noun: *en raison de*.', ok: true },
        { text: 'Fermé puisque la tempête.', why: '*Puisque* needs a whole sentence after it.' }] },
      { q: 'Votre ami vous propose un café pour la troisième fois.', fr: true, options: [
        { text: 'Bon, puisque tu insistes !', why: 'He knows the reason already: *puisque*.', ok: true },
        { text: 'Bon, car tu insistes !', why: '*Car* is for writing, and it explains something new.' },
        { text: 'Bon, à cause de tu insistes !', why: 'After *à cause de*, one needs a noun.' }] },
      { q: 'Vous voulez commencer par la raison.', fr: true, options: [
        { text: 'Car il était tard, nous sommes rentrés.', why: 'With *car*, the reason comes second: *Nous sommes rentrés, car il était tard*.' },
        { text: 'En raison de il était tard, nous sommes rentrés.', why: '*En raison de* goes before a noun.' },
        { text: 'Comme il était tard, nous sommes rentrés.', why: 'The reason first: *comme*.', ok: true }] },
    ],
  }),
  scale('mais', { grey: '…, mais…', fr: 'Dire « mais » avec précision', en: 'Surprise, comparison, or a shrug: each one has its job.', even: true }, [
    sh('quand même', 'all the same', 2, 'c', 'After the verb, and often with a smile.', 'Il pleut, on sort **quand même**.', 'It’s raining, we’re going out all the same.', 'm'),
    sh('malgré', 'in spite of', 3, 'c', 'Before a noun: *malgré la pluie, malgré lui*.', 'On sort **malgré** la pluie.', 'We’re going out in spite of the rain.', 'f2'),
    sh('pourtant', 'and yet', 5, 'c', 'Two facts that do not go together. One is surprised.', 'Il a froid. **Pourtant**, c’est l’été.', 'He’s cold. And yet it’s summer.', 'f'),
    sh('par contre', 'on the other hand', 6, 'c', 'Two things side by side: one is so, the other is not.', 'J’aime le thé. **Par contre**, je déteste le café.', 'I like tea. On the other hand, I hate coffee.', 'm2'),
    sh('en revanche', 'on the other hand', 7, 's', 'The twin of *par contre*, for letters and reports. Truly equal, but glossy.', 'Il parle peu. **En revanche**, il écrit bien.', 'He speaks little. On the other hand, he writes well.', 'f'),
  ], pic('b-mais')),
  ex('mais', {
    kind: 'fill', title: 'Le chat du sixième étage', how: 'Put the small words back in the text.', items: [
      { text: ['Le chat de Mei a une maison, un jardin et deux coussins. [Pourtant], il dort sur le toit. [Malgré] le froid et la pluie, il reste là-haut. Mei ferme la fenêtre ; il sort [quand même], par la cheminée. Il n’aime pas les souris. [Par contre], il adore les pigeons.'],
        en: ['Two facts that do not go together: *pourtant*.', 'Before a noun: *malgré*.', 'After the verb, with a shrug: *quand même*.', 'Two things side by side: *par contre*.'], extra: ['Grâce à'] },
    ],
  }),
  ex('ton', {
    kind: 'sort', fr: true, en: true, title: 'Pour un ami, ou pour une lettre ?', how: 'Look for the small word: it gives the tone.', trays: ['To a friend', 'In a letter'], cards: [
      { front: 'C’est hyper loin, chez toi !', back: 'Your place is super far!', tray: 0, why: '*Hyper* is a matt word.' },
      { front: 'Je serai également présent le trois mai.', back: 'I shall also be present on the third of May.', tray: 1, why: '*Également* is a glossy word: a friend would say *aussi*.' },
      { front: 'Votre dossier est complet. En revanche, la photo est trop petite.', back: 'Your file is complete. The photo, on the other hand, is too small.', tray: 1, why: '*En revanche*, and *votre*: a letter.' },
      { front: 'T’as vu ? Il est drôlement grand !', back: 'Have you seen? He’s awfully tall!', tray: 0, why: '*Drôlement*, and *t’as* for *tu as*.' },
      { front: 'Le concert est annulé en raison de la pluie.', back: 'The concert is cancelled owing to rain.', tray: 1, why: '*En raison de*: signs, letters and announcements.' },
      { front: 'Allez, viens quand même !', back: 'Come on, come all the same!', tray: 0, why: '*Quand même* goes everywhere, but *allez, viens !* is for friends.' },
    ],
  }),
  scale('donc', { grey: '… et donc…', fr: 'Arriver à la conclusion', en: 'From the café to the law court.' }, [
    sh('du coup', 'so', 1, 'f', 'Everywhere in conversation, and never in a letter.', 'J’ai raté le bus. **Du coup**, j’ai marché.', 'I missed the bus. So I walked.', 'm'),
    sh('alors', 'so, then', 3, 'c', 'In a story: one thing leads to another.', 'Il faisait nuit, **alors** on est rentrés.', 'It was dark, so we went home.', 'f2'),
    sh('donc', 'therefore, so', 4, 'c', 'Pure logic. The *c* is often heard.', 'Je pense, **donc** je suis.', 'I think, therefore I am.', 'm2'),
    sh('c’est pourquoi', 'that is why', 6, 's', 'At the head of a second sentence.', 'Il a neigé. **C’est pourquoi** tout est fermé.', 'It has snowed. That is why everything is closed.', 'f'),
    sh('par conséquent', 'consequently', 7, 's', 'Reports, contracts, judges. It leaves no way out.', 'Vous mentez. **Par conséquent**, sortez.', 'You’re lying. Consequently, leave.', 'f2'),
  ], tip('*Je pense, donc je suis*: Descartes wrote it in 1637, and it is still the best way to remember *donc*.'), pic('b-donc')),
  ex('donc', {
    kind: 'match', wide: true, title: 'La suite logique', how: 'Tie each beginning to its end. The small word helps you.', start: 'Touch a beginning on the left first.', pairs: [
      { left: 'Il a plu tout l’été.', right: 'C’est pourquoi l’herbe est si verte.', why: 'The result of the rain: *c’est pourquoi*.' },
      { left: 'Il mange comme quatre.', right: 'Pourtant, il reste très mince.', why: 'The two facts do not go together: *pourtant*.' },
      { left: 'Je n’ai plus de clés,', right: 'du coup, je dors chez toi !', why: 'Between friends, a result: *du coup*.' },
      { left: 'Le contrat est terminé.', right: 'Par conséquent, vous êtes libre.', why: 'A judge or a lawyer speaks: *par conséquent*.' },
    ],
  }),
  game('planches', 'Les planches', 'Between two roofs, Basile needs a plank that holds. Choose the small word that ties the two sentences.', 6, {
    rounds: [
      { a: 'J’ai raté le bus.', b: 'j’ai marché.', options: [['Du coup,', 'so'], ['Puisque', 'since'], ['Malgré', 'in spite of']], ...s('J’ai raté le bus. **Du coup**, j’ai marché.', 'I missed the bus. So I walked.', 'm'), why: 'The second is the result of the first.' },
      { a: 'Il a froid.', b: 'c’est l’été.', options: [['Pourtant,', 'and yet'], ['Donc', 'therefore'], ['Grâce à', 'thanks to']], ...s('Il a froid. **Pourtant**, c’est l’été.', 'He’s cold. And yet it’s summer.', 'f'), why: 'The two facts do not go together: one is surprised.' },
      { a: 'Il parle peu.', b: 'il écrit bien.', options: [['En revanche,', 'on the other hand'], ['D’abord,', 'first'], ['En raison de', 'owing to']], ...s('Il parle peu. **En revanche**, il écrit bien.', 'He speaks little. On the other hand, he writes well.', 'f'), why: 'Two things side by side: one is so, the other is not.' },
      { a: 'J’ai compris', b: 'toi.', options: [['grâce à', 'thanks to'], ['à cause de', 'because of'], ['parce que', 'because']], ...s('J’ai compris **grâce à** toi.', 'I understood thanks to you.', 'f2'), why: 'The result is good, and *toi* is not a sentence.' },
      { a: 'Le musée est fermé,', b: 'c’est lundi.', options: [['car', 'for'], ['du coup', 'so'], ['à cause de', 'because of']], ...s('Le musée est fermé, **car** c’est lundi.', 'The museum is closed, for it is Monday.', 'f2'), why: 'Monday is the reason, and a whole sentence comes after it.' },
      { a: 'Il faisait nuit,', b: 'on est rentrés.', options: [['alors', 'so'], ['car', 'for'], ['malgré', 'in spite of']], ...s('Il faisait nuit, **alors** on est rentrés.', 'It was dark, so we went home.', 'f2'), why: 'In a story, one thing leads to another.' },
    ],
  }),
  repaint('texte', {
    fr: 'Le texte de Basile', en: 'Too many *et*, and no roof stands. Give him real small words.', who: 'basile',
    text: [
      rp('Il pleut. [Et|Pourtant|: two facts that do not go together.], je suis content, [et|car|: in writing, before the reason.] le toit est fini.', 'It’s raining. And yet I’m happy, for the roof is finished.', 'm'),
      rp('[Et|D’abord|: what comes first.], on a chanté. [Et|Ensuite|: what comes next.], on a dansé avec le chat.', 'First, we sang. Then, we danced with the cat.', 'm'),
      rp('Je n’avais pas de parapluie. [Et|Du coup|: in conversation, one thing leads to another.], je suis [très|drôlement|: Basile is among friends.] mouillé !', 'I had no umbrella. So I’m awfully wet!', 'm'),
    ],
  }),
  end,
);
