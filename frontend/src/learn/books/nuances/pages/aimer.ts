// 10. Aimer, vouloir, demander, aider: lilac.
import { chapter, duel, end, ex, game, l, pairs, pic, plate, pr, repaint, rp, s, scale, scene, sh, side, three, tip, w } from './make';

export default chapter('aimer',
  plate('À la fête des voisins, on s’adore, et on se dispute le gâteau.', 'At the neighbours’ party, people adore each other, and fight over the cake.'),
  scene('scene', {
    fr: 'Un petit mot de trop', en: 'Rosa has baked all day. Basile takes a second slice.', art: 'glycine',
    lines: [
      l('rosa', 'Alors, Basile, tu aimes mon gâteau ?', 'So, Basile, do you like my cake?', 'smile'),
      l('basile', 'Oui, je l’aime bien.', 'Yes, I quite like it.', 'calm'),
      l('rosa', '« Bien » ? Seulement « bien » ?', '“Quite”? Only “quite”?', 'cross'),
      l('garance', 'Avec « bien », on aime moins, Basile.', 'With “bien”, you like it less, Basile.', 'hush', { read: 'Avec "bien", on aime moins, Basile.' }),
      l('basile', 'Ah ! Alors je l’adore. J’en raffole !', 'Oh! Then I love it. I’m mad about it!', 'oh'),
      l('rosa', 'Voilà. Je t’en coupe une autre part ?', 'That’s better. Shall I cut you another slice?', 'joy'),
    ],
  }),
  scale('aimer', { grey: 'J’aime ça.', fr: 'Du penchant à la passion', en: 'From a nod of the head to a heart on fire.' }, [
    sh('apprécier', 'to appreciate', 2, 'c', 'With the head: a gesture, a colleague, some help.', 'J’**apprécie** beaucoup votre aide.', 'I really appreciate your help.', 'm'),
    sh('avoir un faible pour', 'to have a soft spot for', 3, 'c', 'A small weakness, and one smiles as one admits it.', 'J’**ai un faible pour** le chocolat noir.', 'I have a soft spot for dark chocolate.', 'f2'),
    sh('tenir à', 'to care about', 4, 'c', 'One would not want to lose it: a friend, an old watch.', 'Elle **tient à** cette vieille montre.', 'She’s attached to that old watch.', 'f'),
    sh('adorer', 'to love', 5, 'c', 'Very common: a song, a dish, a friend, a holiday.', 'J’**adore** ton rire !', 'I love your laugh!', 'm2'),
    sh('raffoler de', 'to be mad about', 6, 'c', 'Most of all for what one eats, or what is in fashion.', 'Les enfants **raffolent de** ses crêpes.', 'The children are mad about her pancakes.', 'f'),
    sh('être fou de', 'to be crazy about', 7, 'c', 'With *folle* for a woman: *elle est folle de lui*.', 'Il **est fou d’**elle depuis dix ans.', 'He’s been crazy about her for ten years.', 'f2'),
  ]),
  ex('aimer', {
    kind: 'pick', title: 'Le verbe du cœur', how: 'How strong is it, and what comes after it? Choose.', cards: [
      { front: 'Cette bague était à ma grand-mère. J’___ beaucoup.', hint: 'I would not want to lose it.', options: ['en raffole', 'y tiens', 'en suis fou'], ok: 1, why: 'One would not want to lose it: *tenir à*, so *j’y tiens*.' },
      { front: 'Mes nièces ___ de ces bonbons : la boîte est déjà vide.', hint: 'The box is empty already.', options: ['raffolent', 'apprécient', 'adorent'], ok: 0, why: 'Only *raffoler* takes *de*: *raffoler de quelque chose*.' },
      { front: 'Nous avons ___ votre patience, madame.', hint: 'In a letter to a client.', options: ['raffolé', 'tenu', 'apprécié'], ok: 2, why: 'With the head, and politely: *apprécier*.' },
      { front: 'Je sais, c’est mauvais pour moi, mais j’ai un ___ pour les frites.', hint: 'A small weakness.', options: ['faible', 'fou', 'cœur'], ok: 0, why: '*Avoir un faible pour*: a weakness that makes one smile.' },
      { front: 'Elle est ___ de lui : elle apprend le finnois !', hint: 'She is learning Finnish for him!', options: ['faible', 'folle', 'chère'], ok: 1, why: '*Être fou de*, and *folle* for a woman.' },
    ],
  }),
  duel('duel', {
    fr: 'Aimer ou aimer bien ?', en: '*Bien* means “well”. After *aimer*, it cools everything down.',
    sides: [
      side('d-aimer-bien', 'aimer bien', 'to like', 2, 'A person: **friendship**, no more. A thing: rather, quite.', 'Je t’**aime bien**, tu sais.', 'I like you, you know.', 'f'),
      side('d-aimer', 'aimer', 'to love', 6, 'A person, and nothing after the verb: **love**.', 'Je t’**aime**.', 'I love you.', 'm'),
    ],
    note: '*Je t’aime beaucoup* is for a friend too. In French, love needs no adverb.',
  }),
  ex('duel', {
    kind: 'choose', title: 'Amour ou amitié ?', how: 'What does the other person understand?', items: [
      { q: '« Je t’aime bien, Léo. »', fr: true, options: [
        { text: '“She loves me!”', why: 'She would have said it without *bien*.' },
        { text: '“I’m a good friend, no more.”', why: '*Aimer bien* a person: friendship.', ok: true },
        { text: '“She can’t stand me.”', why: 'It is kind, all the same.' }] },
      { q: '« J’aime bien ton manteau. »', fr: true, options: [
        { text: '“It’s a compliment, but a calm one.”', why: 'For a thing: quite, rather.', ok: true },
        { text: '“It’s love at first sight.”', why: 'It would be: *J’adore ton manteau !*' },
        { text: '“My coat is ugly.”', why: 'There is nothing bad in it.' }] },
      { q: '« Je t’aime. »', fr: true, options: [
        { text: '“I’m a good friend.”', why: 'To a friend: *je t’aime bien*, or *je t’aime beaucoup*.' },
        { text: '“I’m a nice colleague.”', why: 'At the office, one says *j’apprécie*.' },
        { text: '“This is a declaration.”', why: 'Nothing after the verb: it is love.', ok: true }] },
    ],
  }),
  three('service', {
    fr: 'Demander de l’aide', en: 'The same sofa, the same stairs, and three helpers.',
    rows: [
      { who: 'leo', tone: 'f', to: 'to a friend', ...s('Tu me files un coup de main ?', 'Can you give me a hand?', 'm') },
      { who: 'awa', tone: 'c', to: 'to a neighbour', ...s('Vous pouvez m’aider, s’il vous plaît ?', 'Can you help me, please?', 'f2', w('aider', 'to help', 3)) },
      { who: 'diallo', tone: 's', to: 'to a stranger', ...s('Auriez-vous l’obligeance de m’aider ?', 'Would you be so kind as to help me?', 'm2') },
    ],
    note: 'The more conditional there is in the verb, the glossier it is: *pouvez-vous*, *pourriez-vous*, *auriez-vous*…',
  }),
  ex('service', {
    kind: 'order', title: 'Au bas de l’escalier', how: 'Put the words back in order.', items: [
      { words: ['Tu', 'peux', 'me', 'donner', 'un coup de main ?'], en: 'Can you give me a hand?', why: '*Me* stands before the verb that it goes with: *me donner*.' },
      { words: ['Pourriez-vous', 'm’aider', 'à porter', 'ce canapé ?'], en: 'Could you help me carry this sofa?', why: '*Aider quelqu’un **à** faire quelque chose*.' },
      { words: ['Je', 'vous', 'remercie', 'de', 'votre aide.'], en: 'Thank you for your help.', why: '*Remercier quelqu’un **de** quelque chose*.' },
    ],
  }),
  scale('aider', { grey: 'Il m’a aidé.', fr: 'Aider, du canapé à la tempête', en: 'From two minutes to a whole life.' }, [
    sh('donner un coup de main', 'to give a hand', 2, 'c', 'For a small job. With *filer*, it is for friends.', 'Tu me **donnes un coup de main** ?', 'Will you give me a hand?', 'f'),
    sh('soutenir', 'to support', 4, 'c', 'To stand beside somebody when things are hard.', 'Mes amis m’ont **soutenue**.', 'My friends supported me.', 'f2'),
    sh('secourir', 'to rescue', 6, 's', 'Somebody in danger. The people who do it are *les secours*.', 'On a **secouru** trois alpinistes.', 'Three climbers were rescued.', 'm2'),
    sh('sauver', 'to save', 7, 'c', 'From death, or from a very bad moment.', 'Tu me **sauves** la vie !', 'You’re saving my life!', 'm'),
  ], pic('b-aider')),
  pairs('voisins', 'Ce qui se passe entre les gens', 'Behind a long grey phrase, there is often one good verb.', [
    pr('Elle m’a dit de venir.', 'Elle m’a **invité** à sa fête.', 'She invited me to her party.', 'inviter', 'to invite', 'm', 2),
    pr('Il m’a donné son vélo pour un jour.', 'Il m’a **prêté** son vélo.', 'He lent me his bike.', 'prêter', 'to lend', 'f', 3),
    pr('Ils s’aiment bien.', 'Ils **s’entendent** très bien.', 'They get on very well.', 's’entendre', 'to get on', 'm2', 4),
    pr('Ils sont de nouveau amis.', 'Ils se sont **réconciliés**.', 'They’ve made up.', 'se réconcilier', 'to make up', 'f2', 5),
    pr('Je n’aime pas du tout attendre.', 'Je **déteste** attendre.', 'I hate waiting.', 'détester', 'to hate', 'f', 7),
  ]),
  scale('vouloir', { grey: 'Je veux…', fr: 'De l’envie à l’ordre', en: 'The same wish, with a louder and louder voice.' }, [
    sh('avoir envie de', 'to feel like', 2, 'c', 'Now, just like that: a coffee, a nap, a walk.', 'J’**ai envie d’**une glace.', 'I feel like an ice cream.', 'f2'),
    sh('souhaiter', 'to wish', 3, 's', 'Politely, in shops and letters; and for other people: *je te souhaite…*', 'Je **souhaite** parler au directeur.', 'I would like to speak to the manager.', 'f'),
    sh('désirer', 'to desire', 5, 's', 'Deeply, and for a long time. In a shop: *Vous désirez ?*', 'Ils **désirent** un enfant depuis longtemps.', 'They have wanted a child for a long time.', 'm2'),
    sh('réclamer', 'to demand, to call for', 6, 'c', 'Again and again, because one thinks it is one’s due.', 'Le public **réclame** une autre chanson !', 'The audience is calling for another song!', 'm'),
    sh('exiger', 'to insist on', 7, 'c', 'One will not take no for an answer.', 'J’**exige** des excuses !', 'I demand an apology!', 'f2'),
  ], pic('b-vouloir')),
  ex('vouloir', {
    kind: 'fill', title: 'Au restaurant de l’hôtel', how: 'Put the verbs back in the scene.', items: [
      { text: ['Mme Haddad ferme le menu : « Je n’ai pas faim, j’[ai envie] d’une petite salade. » À côté, un monsieur très poli [souhaite] changer de table. Deux enfants tapent sur la table et [réclament] des frites. Au fond, un client rouge de colère [exige] de voir le chef, tout de suite.'],
        en: ['Now, just like that: *avoir envie de*.', 'Politely: *souhaiter*.', 'Loudly, again and again: *réclamer*.', 'He will not take no for an answer: *exiger*.'], extra: ['raffole'] },
    ],
  }),
  ex('aider', {
    kind: 'match', wide: true, title: 'Qui a fait quoi ?', how: 'Tie each story to its verb.', start: 'Touch a story on the left first.', pairs: [
      { left: 'Il a porté deux cartons, puis il est parti.', right: 'Il a donné un coup de main.', why: 'A small job, two minutes.' },
      { left: 'Elle a appelé tous les soirs, pendant des mois.', right: 'Elle m’a soutenu.', why: 'She stood beside me when things were hard.' },
      { left: 'Il a sorti un enfant de l’eau.', right: 'Il l’a sauvé.', why: 'From death itself: *sauver*.' },
      { left: 'On se parle de nouveau, après dix ans.', right: 'On s’est réconciliés.', why: 'Friends once more: *se réconcilier*.' },
    ],
  }),
  scale('demander', { grey: 'Je demande…', fr: 'Demander, de plus en plus fort', en: 'From a question at a window to both knees on the floor.' }, [
    sh('se renseigner', 'to enquire', 2, 'c', 'One wants to know: a time, a price, a way.', '**Renseigne-toi** avant de partir.', 'Find out before you leave.', 'm2'),
    sh('interroger', 'to question', 3, 'c', 'A teacher, a policeman, a journalist: one question after another.', 'La police **interroge** les voisins.', 'The police are questioning the neighbours.', 'f'),
    sh('solliciter', 'to request', 4, 's', 'Letters and offices: a meeting, some help, a job.', 'Je **sollicite** un entretien.', 'I would like to request an interview.', 'm'),
    sh('insister', 'to insist', 5, 'c', 'Again, when the other person has already said no.', 'N’**insistez** pas, c’est non.', 'Don’t insist, the answer’s no.', 'f2'),
    sh('supplier', 'to beg', 7, 'c', 'On one’s knees, or nearly: *je t’en supplie !*', 'Il la **supplie** de rester.', 'He’s begging her to stay.', 'f'),
  ], tip('To ask a question is *poser une question*. *Demander une question* does not exist.', 'x'), pic('b-supplier')),
  ex('demander', {
    kind: 'cross', title: 'À ou de ?', how: 'Cross out what is wrong.', items: [
      'Demande [à ta sœur|ta sœur|*Demander quelque chose **à** quelqu’un*.] si elle vient ce soir.',
      'Je te supplie [de|à|*Supplier quelqu’un **de** faire quelque chose*.] m’écouter !',
      'Il m’a aidée [à|de|*Aider quelqu’un **à** faire quelque chose*.] monter la table.',
      'Je peux vous [poser|demander|One *poses* a question: *poser une question*.] une question ?',
      'Elle nous a invités [à|de|*Inviter quelqu’un **à** faire quelque chose*.] danser.',
    ],
  }),
  game('registre', 'Habiller la phrase', 'Basile never knows how to dress, nor how to speak. Choose the sentence that suits the person in front of him.', 6, {
    rounds: [
      { who: 'leo', ask: 'His best friend, and a very heavy sofa.', options: [['Tu me files un coup de main ?', 'Can you give me a hand?', 'f'], ['Vous pouvez m’aider, s’il vous plaît ?', 'Can you help me, please?', 'c'], ['Auriez-vous l’obligeance de m’aider ?', 'Would you be so kind as to help me?', 's']], ...s('Tu me files un coup de main ?', 'Can you give me a hand?', 'm'), why: 'To a best friend, politeness would be a joke.' },
      { who: 'rachid', ask: 'A neighbour whom he hardly knows, on the stairs.', options: [['Vous pouvez m’aider, s’il vous plaît ?', 'Can you help me, please?', 'c'], ['Tu me files un coup de main ?', 'Can you give me a hand?', 'f'], ['Auriez-vous l’obligeance de m’aider ?', 'Would you be so kind as to help me?', 's']], ...s('Vous pouvez m’aider, s’il vous plaît ?', 'Can you help me, please?', 'f2'), why: 'Every day, with everybody: satin.' },
      { who: 'haddad', ask: 'Maître Haddad, a lawyer. He writes to her for the first time.', options: [['Maître, je souhaite vous rencontrer.', 'I would like to meet you.', 's'], ['Madame, j’ai envie de vous voir.', 'Madam, I feel like seeing you.', 'c'], ['Salut ! On se voit quand ?', 'Hi! When shall we meet?', 'f']], ...s('Maître, je souhaite vous rencontrer.', 'I would like to meet you.', 'm'), why: 'A meeting is not a craving, like an ice cream: one *wishes* it. And a lawyer, man or woman, is called *maître*.' },
      { who: 'awa', ask: 'A friend from school. It is raining, and he is bored.', options: [['Ça te dit, un ciné ?', 'Fancy a film?', 'f'], ['Voulez-vous aller au cinéma avec moi ?', 'Do you want to go to the cinema with me?', 'c'], ['Me feriez-vous l’honneur de m’accompagner au cinéma ?', 'Would you do me the honour of accompanying me to the cinema?', 's']], ...s('Ça te dit, un ciné ?', 'Fancy a film?', 'm'), why: '*Ça te dit ?* is how friends make a plan.' },
      { who: 'diallo', ask: 'A letter to Monsieur Diallo, president of the theatre. Basile would like a job.', options: [['Je me permets de solliciter un entretien.', 'I am taking the liberty of requesting an interview.', 's'], ['Je veux un entretien.', 'I want an interview.', 'c'], ['On se voit pour le boulot ?', 'Shall we meet about the job?', 'f']], ...s('Je me permets de solliciter un entretien.', 'I am taking the liberty of requesting an interview.', 'm'), why: 'A letter for a job: gloss, from the first word to the last.' },
      { who: 'mei', ask: 'The seller at the market. He needs the price of the cherries.', options: [['Je voudrais savoir combien coûtent les cerises.', 'I’d like to know how much the cherries cost.', 'c'], ['Auriez-vous l’amabilité de m’indiquer le prix des cerises ?', 'Would you be so kind as to tell me the price of the cherries?', 's'], ['T’en veux combien, de tes cerises ?', 'What d’you want for your cherries?', 'f']], ...s('Je voudrais savoir combien coûtent les cerises.', 'I’d like to know how much the cherries cost.', 'm'), why: '*Je voudrais* is the everyday key of every shop.' },
    ],
  }),
  repaint('carte', {
    fr: 'La carte de Basile', en: 'He thanks Rosa for the party. Give his heart its colours back.', who: 'basile',
    text: [
      rp('Chère Rosa, j’ai [bien aimé|adoré|: with *bien*, one likes it less.] votre fête, et je [veux|souhaite|: in a card, one is polite.] vous inviter à la boutique.', 'Dear Rosa, I loved your party, and I would like to invite you to the shop.', 'm'),
      rp('Paul m’a [donné|prêté|: he will want it back.] un parapluie, et j’ai [aidé un peu|donné un coup de main|: for a small job.] pour la vaisselle.', 'Paul lent me an umbrella, and I gave a hand with the washing-up.', 'm'),
      rp('Et votre gâteau ? J’en [veux|réclame|: again and again, and loudly.] encore !', 'And your cake? I’m asking for more!', 'm'),
    ],
  }),
  end,
);
