// 2. Mauvais, mal, nul: green.
import { chapter, duel, end, ex, game, l, pairs, pic, plate, pr, repaint, rp, s, said, scale, scene, sh, side, text, tip, w } from './make';

export default chapter('mauvais',
  plate('Trois jours de pluie. Et Basile dit : « C’est mal. »', 'Three days of rain. And Basile says: “It’s bad.” With the wrong word.'),
  scene('scene', {
    fr: 'Retour de vacances', en: 'Basile is back from a campsite. Inès wants to know everything.', art: 'camping',
    lines: [
      l('ines', 'Alors, ce camping ?', 'So, this campsite?', 'smile'),
      l('basile', 'Mauvais. La douche, mauvaise. Le café, mauvais.', 'Bad. The shower, bad. The coffee, bad.', 'tired'),
      l('ines', 'Mauvais comment ? Minable ? Infect ?', 'Bad in what way? Pathetic? Disgusting?', 'think'),
      l('basile', 'La douche, minable. Et le café, infect !', 'The shower, pathetic. And the coffee, disgusting!', 'cross'),
      l('garance', 'Ah ! Maintenant, je vois la tente.', 'Ah! Now I can picture the tent.', 'joy'),
    ],
  }),
  scale('film', { grey: 'C’était mauvais.', fr: 'Une soirée ratée', en: 'A film, a match, a hotel: from a shrug to a disaster.' }, [
    sh('moyen', 'so-so', 2, 'c', 'In a school report it is average. In a review, it is bad.', 'Le film était **moyen**.', 'The film was so-so.', 'm'),
    sh('décevant', 'disappointing', 3, 'c', 'You had hoped for more. The verb is *décevoir*.', 'La fin est **décevante**.', 'The ending is disappointing.', 'f'),
    sh('médiocre', 'poor, second-rate', 4, 'c', 'Poor quality. Colder and harder than *moyen*.', 'L’accueil était **médiocre**.', 'The welcome was poor.', 'm2'),
    sh('nul', 'rubbish', 5, 'f', 'The great word of teenagers. *Nul en maths*: hopeless at maths.', 'C’était **nul**, on est partis avant la fin.', 'It was rubbish, we left before the end.', 'f2'),
    sh('minable', 'pathetic', 6, 'f', 'So poor that you almost feel sorry for it.', 'On a dormi dans un hôtel **minable**.', 'We slept in a pathetic hotel.', 'm2'),
    sh('catastrophique', 'disastrous', 7, 'c', 'Everything went wrong. Familiar short form: *la cata*.', 'L’organisation était **catastrophique**.', 'The organisation was disastrous.', 'f'),
  ]),
  ex('film', {
    kind: 'pick', title: 'Notez la soirée', how: 'What happened that evening? Choose the word.', cards: [
      { front: 'On attendait beaucoup de ce concert. Il était correct, mais un peu ___.', hint: 'You had hoped for more.', options: ['décevant', 'catastrophique', 'minable'], ok: 0, why: 'You expected a lot, and you got less: *décevant*. The two others are far too strong.' },
      { front: 'Pas de lumière, pas de son, et le chanteur est tombé de la scène : une soirée ___.', hint: 'No light, no sound, and the singer fell.', options: ['moyenne', 'catastrophique', 'décevante'], ok: 1, why: 'Everything went wrong: only the deepest shade will do.' },
      { front: 'Inès sort du cinéma avec ses copains : « C’était ___, ce film ! »', hint: 'With friends, quite strong.', options: ['médiocre', 'nul', 'moyen'], ok: 1, why: 'Between friends, and strong: *nul*. *Médiocre* belongs to critics.' },
      { front: 'Une critique, dans un journal sérieux : « Un scénario ___, sans aucune surprise. »', hint: 'In a serious newspaper.', options: ['nul', 'dégueu', 'médiocre'], ok: 2, why: '*Médiocre* is the hard, cold word of written criticism.' },
      { front: '— C’était bien, ce restaurant ? — Bof… ___.', hint: 'You shrug.', options: ['moyen', 'catastrophique', 'minable'], ok: 0, why: '*Bof* is a shrug, and *moyen* goes with it.' },
    ],
  }),
  duel('duel', {
    fr: 'Mauvais ou mal ?', en: 'The same pair as *bon* and *bien*: the senses, and the judgement.',
    sides: [
      side('d-mauvais', 'c’est mauvais', 'it tastes bad, it’s bad for you', 2, 'For the **senses**, and for the **health**: *mauvais pour les dents*.', 'Un café froid, **c’est mauvais**.', 'Cold coffee is horrible.', 'm'),
      side('d-mal', 'c’est mal', 'it’s wrong', 6, 'For the **conscience**: one should not do it.', 'Mentir à un ami, **c’est mal**.', 'Lying to a friend is wrong.', 'f'),
    ],
    note: 'With a verb, it is *mal*: *je dors mal, il écrit mal*. But one says *ça sent mauvais* and *il fait mauvais*. At school, it is *mauvais*: *je suis mauvais en maths*.',
  }),
  ex('duel', {
    kind: 'spot', mistakes: 5, title: 'La carte postale de Basile', how: 'Five times, Basile has taken one word for the other. Touch the mistakes.', miss: 'This word is right. Look at the words *mal* and *mauvais*.', text: [
      'Salut Inès !',
      'Je dors [mauvais=>mal|With a verb, *dormir*, it is *mal*.], car le lit est dur. Le café est [mal=>mauvais|Taste is for the senses: *mauvais*.].',
      'Ici, il fait (mauvais|*Il fait mauvais* is right: it is said of the weather.) depuis lundi. Mon voisin chante [mauvais=>mal|How does he sing? With a verb: *mal*.], toute la nuit.',
      'Hier, j’ai pris sa guitare et je l’ai cachée. C’est [mauvais=>mal|To hide a guitar is wrong: a matter for the conscience.], je sais.',
      'En sport, je suis toujours aussi [mal=>mauvais|*Je suis mauvais en sport*: an adjective, after *être*.] !',
    ],
  }),
  text('terrible', pic('b-terrible'), { k: 'head', text: 'Le piège de *terrible*' },
    { k: 'p', text: 'In conversation, *terrible* has two faces. Said with shining eyes, it means “fantastic”. And with *pas* in front of it, everybody agrees: *pas terrible* means “not great”.' }, said(
      s('Il est terrible, ton chapeau !', 'Your hat is fantastic!', 'f2', w('terrible !', 'fantastic!', 6, 'f')),
      s('Le mien n’est pas terrible.', 'Mine isn’t great.', 'm'),
    ), { k: 'p', text: 'In a newspaper, *un accident terrible* keeps its first meaning: “dreadful”. The voice, and the noun, tell you which one it is.' }),
  scale('table', { grey: 'Ce n’est pas bon.', fr: 'Dans l’assiette', en: 'What you say of food, of a drink, of a smell.' }, [
    sh('fade', 'bland', 2, 'c', 'No salt, no taste. Also of a colour, or of a style.', 'La soupe est un peu **fade**.', 'The soup is a bit bland.', 'f'),
    sh('pas terrible', 'not great', 3, 'f', 'The polite shrug of every day.', 'Le dessert n’est **pas terrible**.', 'The dessert isn’t great.', 'm2'),
    sh('immangeable', 'inedible', 5, 'c', 'Too salty, too burnt, too hard. The opposite of *mangeable*.', 'Trop de sel : c’est **immangeable** !', 'Too much salt: it’s inedible!', 'f2'),
    sh('dégueu', 'gross', 6, 'f', 'Short for *dégueulasse*, which many people find vulgar.', 'Beurk, c’est **dégueu** !', 'Yuck, that’s gross!', 'm'),
    sh('infect', 'foul, revolting', 7, 'c', 'It turns your stomach: a taste, a smell, a place.', 'Ce café est **infect**.', 'This coffee is foul.', 'm2'),
  ], pic('b-brule')),
  ex('table', {
    kind: 'match', wide: true, title: 'Que s’est-il passé en cuisine ?', how: 'Tie each accident to what one says of it.', start: 'Touch an accident on the left first.', pairs: [
      { left: 'Rosa a oublié le sel.', right: 'C’est un peu fade.', why: 'Without salt, a dish has no taste: *fade*.' },
      { left: 'Il y a une semelle dans l’assiette, pas un steak.', right: 'C’est immangeable.', why: 'It is as hard as the sole of a shoe: one cannot eat it.' },
      { left: 'Le lait a passé trois jours au soleil.', right: 'Quelle odeur infecte !', why: 'It smells so bad that it turns your stomach: *infect*.' },
      { left: 'Le gâteau est correct, sans plus.', right: 'Ce n’est pas terrible.', why: 'Not bad, not great: *pas terrible*.' },
    ],
  }),
  ex('tri', {
    kind: 'sort', fr: true, en: true, title: 'Compliment ou critique ?', how: 'The French like to say things backwards. What do they mean?', trays: ['It’s praise', 'It’s criticism'], cards: [
      { front: 'Pas mal du tout, ton dessin !', back: 'Pas mal du tout = bien', tray: 0, why: '*Pas mal du tout* means “really good”.' },
      { front: 'Ce n’est pas terrible, comme idée.', back: 'Pas terrible = pas très bon', tray: 1, why: '*Pas terrible*: “not great”.' },
      { front: 'Elle est terrible, ta moto !', back: 'Terrible ! = formidable', tray: 0, why: 'With an exclamation mark and shining eyes, *terrible* is praise.' },
      { front: 'C’est spécial…', back: 'Spécial = bizarre', tray: 1, why: 'Of a dish or a coat, *c’est spécial* means “I don’t like it, but I am polite”.' },
      { front: 'Pas mauvais, ce fromage !', back: 'Pas mauvais = bon', tray: 0, why: '*Pas mauvais* is a small, sincere compliment.' },
      { front: 'Bof, c’est moyen.', back: 'Moyen = plutôt mauvais', tray: 1, why: '*Bof* is a shrug. In a review, *moyen* is rather bad.' },
    ],
  }),
  scale('gens', { grey: 'Il n’est pas gentil.', fr: 'Quelqu’un de pénible', en: 'How to complain about somebody, without mixing everything up.' }, [
    sh('désagréable', 'unpleasant', 2, 'c', 'It is no fun to be with this person, today or always.', 'Le vendeur a été **désagréable**.', 'The shop assistant was unpleasant.', 'f'),
    sh('égoïste', 'selfish', 3, 'c', 'Thinks of nobody else. The same for a man and a woman.', 'Il a fini le gâteau, cet **égoïste** !', 'He finished the cake, the selfish thing!', 'f2'),
    sh('méchant', 'nasty', 4, 'c', 'Wants to hurt. A child’s word too, for a wolf or a dog.', 'Il n’est pas **méchant**, il est timide.', 'He isn’t nasty, he’s shy.', 'f'),
    sh('vache', 'mean', 5, 'f', 'Unfair or hard, for once. The same word for him and for her.', 'Tu es **vache** avec ta sœur !', 'You’re mean to your sister!', 'm2', { read: 'Tu es vache, avec ta sœur !' }),
    sh('cruel', 'cruel', 7, 'c', 'Takes no notice of pain, or enjoys it. A word to keep for serious things.', 'C’est **cruel** de rire de lui.', 'It’s cruel to laugh at him.', 'm'),
  ], pic('b-part')),
  ex('gens', {
    kind: 'choose', title: 'Quel défaut, exactement ?', how: 'Read what they do, and choose the word.', items: [
      { q: 'Il ne prête rien et il garde la meilleure part.', fr: true, options: [
        { text: 'Il est cruel.', why: 'He does not enjoy other people’s pain. He just thinks of himself.' },
        { text: 'Il est égoïste.', why: 'He thinks only of himself.', ok: true },
        { text: 'Il est nul.', why: '*Nul* says that he is bad at something, not that he keeps everything.' }] },
      { q: 'La serveuse ne sourit pas et soupire quand on l’appelle.', fr: true, options: [
        { text: 'Elle est désagréable.', why: 'It is not pleasant, but nobody is hurt.', ok: true },
        { text: 'Elle est cruelle.', why: 'Far too strong for a sigh.' },
        { text: 'Elle est méchante.', why: 'She does not want to hurt anybody: she is tired, or bored.' }] },
      { q: 'Le prof a mis zéro pour une virgule. Les élèves disent :', fr: true, options: [
        { text: 'Il est médiocre.', why: '*Médiocre* speaks of quality, not of hardness.' },
        { text: 'Il est fade.', why: '*Fade* is for a soup.' },
        { text: 'Il est vache.', why: 'Hard and a little unfair, in the words of pupils.', ok: true }] },
    ],
  }),
  scale('mal', { grey: 'C’est mal fait.', fr: 'Mal, oui, mais comment ?', en: 'How did they do it? Four shades of *mal*, for a verb.' }, [
    sh('tant bien que mal', 'just about, somehow', 2, 'c', 'With difficulty, but it is done in the end.', 'On a monté la tente **tant bien que mal**.', 'We put the tent up somehow.', 'm'),
    sh('de travers', 'crooked, the wrong way', 3, 'c', 'A picture on the wall, or what one has understood.', 'J’ai tout compris **de travers**.', 'I got it all wrong.', 'f2'),
    sh('n’importe comment', 'any old how', 5, 'f', 'Without care and without method.', 'Il range **n’importe comment**.', 'He tidies up any old how.', 'f'),
    sh('comme une casserole', 'terribly (of singing)', 6, 'f', 'Like a saucepan! Only with the verb *chanter*.', 'Je chante **comme une casserole**.', 'I can’t sing to save my life.', 'm2'),
  ]),
  pairs('tact', 'Critiquer sans blesser', 'The grey sentence hurts. The other says the same thing, and leaves the door open.', [
    pr('C’est trop salé.', 'C’est **un peu** trop salé pour moi.', 'It’s a bit too salty for me.', 'un peu… pour moi', 'a bit… for me', 'm', 2),
    pr('C’est moche.', 'Ce n’est **pas mon style**.', 'It’s not my style.', 'pas mon style', 'not my style', 'f2', 3),
    pr('C’est nul.', 'Ça ne m’a **pas convaincu**.', 'I wasn’t convinced.', 'pas convaincu', 'not convinced', 'm2', 3),
    pr('C’est faux.', 'Ce n’est **pas tout à fait** exact.', 'That’s not quite accurate.', 'pas tout à fait', 'not quite', 'f2', 4, 's'),
    pr('Ton idée est bête.', 'On pourrait **peut-être** faire autrement.', 'Perhaps we could do it another way.', 'peut-être', 'perhaps', 'f2', 5),
  ], tip('Three tools: make it smaller (*un peu*), speak for yourself (*pour moi*), and use the conditional (*on pourrait*).')),
  ex('tact', {
    kind: 'order', title: 'Avec des gants', how: 'Put the words back in order, to say it kindly.', items: [
      { words: ['Ce', 'n’est', 'pas', 'tout à fait', 'mon style.'], en: 'It’s not quite my style.', why: '*Pas tout à fait* stands before what it makes softer.' },
      { words: ['On', 'pourrait', 'peut-être', 'attendre', 'demain.'], en: 'Perhaps we could wait until tomorrow.', why: '*Peut-être* comes just after the verb *pourrait*.' },
      { words: ['La soupe', 'est', 'un peu', 'trop', 'épicée.'], en: 'The soup is a bit too spicy.', why: '*Un peu* comes before *trop*.' },
    ],
  }),
  pairs('accords', 'Mauvais, mais encore ?', 'The noun chooses its word. These pairs are fixed: learn them together.', [
    pr('un mauvais choix', 'un choix **regrettable**', 'an unfortunate choice', 'regrettable', 'unfortunate', 'm2', 3, 's'),
    pr('une mauvaise excuse', 'une excuse **bidon**', 'a lame excuse', 'bidon', 'lame, fake', 'f2', 4, 'f'),
    pr('un mauvais salaire', 'un salaire **de misère**', 'starvation wages', 'de misère', 'miserable', 'm', 5),
    pr('un mauvais temps', 'un temps **de chien**', 'filthy weather', 'de chien', 'filthy (of weather)', 'f', 6, 'f'),
    pr('la mauvaise humeur', 'une humeur **massacrante**', 'a foul temper', 'massacrant', 'foul (of a temper)', 'm2', 7),
  ]),
  ex('accords', {
    kind: 'fill', title: 'Le journal de Rachid', how: 'Put each word back beside its noun.', items: [
      { text: ['Lundi. Un temps [de chien] : pluie et vent. Mon client était d’une humeur [massacrante] : il n’a pas dit bonjour. Paul est arrivé à midi avec une excuse [bidon] : son réveil avait peur de l’orage ! Et tout ça pour un salaire [de misère].'],
        en: ['Filthy weather: *un temps de chien*.', 'A foul temper: *une humeur massacrante*.', 'A lame excuse: *une excuse bidon*.', 'Miserable wages: *un salaire de misère*.'], extra: ['comme une casserole'] },
    ],
  }),
  game('verre', 'Un peu d’eau dans la peinture', 'Too strong, the criticism hurts. Too pale, nobody hears it. Add water or colour until it is right for this person.', 5, {
    rounds: [
      { who: 'lou', ask: 'Lou is six. She has made her first soup. There is far too much salt in it, and she wants to make it again.', ok: 2, ...s('C’est **un peu** trop salé pour moi.', 'It’s a bit too salty for me.', 'm'), why: 'She hears what is wrong, and she will cook again.',
        steps: [['C’est infect.', 'It’s foul.'], ['C’est immangeable.', 'It’s inedible.'], ['C’est un peu trop salé pour moi.', 'It’s a bit too salty for me.'], ['C’est parfait !', 'It’s perfect!']] },
      { who: 'ines', ask: 'Inès tells her best friend about a dreadful film. No need to be careful here.', ok: 0, ...s('C’était **nul**, on est partis avant la fin.', 'It was rubbish, we left before the end.', 'f2'), why: 'Between friends, about a film, pure colour hurts nobody.',
        steps: [['C’était nul, on est partis avant la fin.', 'It was rubbish, we left before the end.'], ['Le film était moyen.', 'The film was so-so.'], ['Ça ne m’a pas tout à fait convaincue.', 'I was not quite convinced.'], ['C’était pas mal du tout.', 'It was really quite good.']] },
      { who: 'haddad', ask: 'In a meeting, a colleague gives a wrong figure in front of everybody.', ok: 2, ...s('Ce n’est **pas tout à fait** exact.', 'That’s not quite accurate.', 'f2'), why: 'The mistake is put right, and nobody loses face.',
        steps: [['C’est n’importe quoi.', 'That’s nonsense.'], ['C’est faux.', 'That’s wrong.'], ['Ce n’est pas tout à fait exact.', 'That’s not quite accurate.'], ['C’est très intéressant.', 'That’s very interesting.']] },
      { who: 'diallo', ask: 'A friend has written a novel, and asks for a true opinion. Monsieur Diallo did not like it.', ok: 1, ...s('Ça ne m’a **pas convaincu**.', 'I wasn’t convinced.', 'm2'), why: 'Honest, but he speaks for himself only.',
        steps: [['C’est un roman minable.', 'It’s a pathetic novel.'], ['Ça ne m’a pas convaincu.', 'I wasn’t convinced.'], ['C’est spécial…', 'It’s… unusual.'], ['La couverture est jolie.', 'The cover is pretty.']] },
      { who: 'jeanne', ask: 'Your aunt has knitted you an orange and brown pullover. She asks if you want another one.', ok: 2, ...s('Ce n’est **pas mon style**.', 'It’s not my style.', 'f2'), why: 'She will not knit a second one, and she is not hurt.',
        steps: [['Il est affreux.', 'It’s hideous.'], ['Il est moche.', 'It’s ugly.'], ['Ce n’est pas mon style.', 'It’s not my style.'], ['Je l’adore !', 'I love it!']] },
    ],
  }),
  repaint('avis', {
    fr: 'L’avis de Basile sur le camping', en: 'He has given two stars, and used one word. Repaint his review.', who: 'basile',
    text: [
      rp('Le premier jour, on a eu un temps [très mauvais|de chien|is said of the weather only.].', 'On the first day, we had filthy weather.', 'm'),
      rp('Le café était [mauvais|infect|is stronger, and it is for what one tastes or smells.] et la douche, [mauvaise|minable|: so poor that one feels sorry for it.].', 'The coffee was foul, and the shower pathetic.', 'm'),
      rp('Le patron était [pas gentil|d’une humeur massacrante|: a foul temper. *Il n’était pas gentil* is a child’s sentence.] !', 'The owner was in a foul temper!', 'm'),
    ],
  }),
  end,
);
