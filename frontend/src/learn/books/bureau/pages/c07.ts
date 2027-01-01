// 7. La réunion: two greens, five opinions, and a sun that goes down.
import { chapter, end, ex, f, f2, fresque, game, l, lesson, m, m2, mute, p, paper, plate, said, scene, sp, strip, tableau, write } from './make';

export const C07 = chapter('reunion',
  plate('Septembre, 18 h 45. La réunion devait finir à 17 heures.', 'September, a quarter to seven. The meeting was supposed to end at five.'),

  scene('vert', {
    art: 'vert', fr: 'Point un : la couleur', en: 'Item one: the colour',
    story: [
      ['Il y a trois points à l’ordre du jour. On en est toujours au premier.', 'There are three items on the agenda. They are still on the first one.'],
    ],
    lines: [
      l('solene', 'Je rappelle la question : de quelle couleur, la nouvelle lampe ?', 'Let me repeat the question: what colour for the new lamp?', 'stern'),
      l('karim', 'Vert d’eau. Je l’ai dit à quinze heures.', 'Sea green. I said so at three o’clock.', 'smirk'),
      l('lin', 'Pas du tout d’accord. Vert sauge.', 'I don’t agree at all. Sage green.', 'talk'),
      l('bruno', 'Ce n’est pas le même ?', 'Isn’t it the same one?', 'oh'),
    ],
  }),

  lesson('avis', 'Donner son avis',
    strip('avis'),
    said(
      m('**À mon avis**, il faut choisir ce soir.', 'In my opinion, we have to choose tonight.', { d: 'The simplest. *D’après moi* says the same thing.' }),
      f('**Je trouve que** le vert sauge est plus doux.', 'I think sage green is softer.', { d: '*Je trouve que*: a personal taste. *Je pense que*: an opinion.' }),
      f2('**Il me semble que** nous avons déjà décidé.', 'It seems to me that we have already decided.', { d: 'Careful, and useful when one is sure.' }),
      m('**Je ne pense pas que** ce soit le bon moment.', 'I don’t think this is the right time.', { d: 'Yes: *ce **sera***. No: *ce **soit***. After *je ne pense pas que*, the subjunctive.' }),
      mute('**Pour ma part**, je m’abstiens.', 'As for me, I abstain.', { d: '*S’abstenir*: not to vote. Bruno does it often, and well.' }),
    ),
  ),

  ex('avis', {
    kind: 'type', title: 'Je pense que oui', how: 'With *je pense que*, the usual verb. With *je ne pense pas que*, the subjunctive.',
    items: [
      { q: 'Je pense que c’___ une bonne idée.', verb: 'être', answers: ['est', 'était'], why: 'One affirms, so the usual verb: *je pense que **c’est***.' },
      { q: 'Je ne pense pas que ce ___ une bonne idée.', verb: 'être', answers: ['soit'], why: 'One doubts: *ce soit*.' },
      { q: 'Je ne crois pas qu’on ___ le temps.', verb: 'avoir', answers: ['ait'], why: '*Qu’on ait*: the subjunctive of *avoir*, as short as a sigh.' },
      { q: 'Je trouve qu’elle ___ raison.', verb: 'avoir', answers: ['a', 'avait'], why: '*Trouver que*: no doubt at all, so *elle a*.' },
      { q: 'Je ne pense pas qu’il ___ venir.', verb: 'pouvoir', answers: ['puisse'], why: '*Pouvoir*: *qu’il puisse*.' },
    ],
  }),

  fresque('plan', 'plan', { fr: 'Vus du plafond', en: 'The table, as the lamp sees it. Everybody has a sentence that comes back at each meeting. Touch a light.' }, {
    hint: 'And on the side of the door',
    left: [
      sp(48, 118, f2('On commence ? Premier point.', 'Shall we start? Item one.', { d: '*Un point*: an item of *l’ordre du jour*, the agenda. *Un agenda*, in French, is a diary.' })),
      sp(150, 38, f2('Oui, mais avec quel budget ?', 'Yes, but with what budget?', { d: 'Every good idea has met this sentence.' })),
      sp(240, 38, m('Concrètement, ça veut dire quoi ?', 'In practice, what does that mean?', { d: '*Concrètement*: the hand that brings the clouds back to earth.' })),
      sp(130, 268, f('Si je comprends bien, on n’a rien décidé.', 'If I understand correctly, we haven’t decided anything.', { d: '*Si je comprends bien*: to say it again in one’s own words. Very useful in a foreign language!' })),
      sp(226, 268, m2('Je suis d’accord avec Lin. Et avec Bruno.', 'I agree with Lin. And with Bruno.', { d: 'He was asleep. *Être d’accord **avec** quelqu’un*.' })),
    ],
    right: [
      sp(72, 38, f('On pourrait voir les choses autrement.', 'We could look at things differently.', { d: 'The conditional: she proposes, she does not impose.' })),
      sp(168, 38, m('Comme je l’ai dit tout à l’heure…', 'As I said earlier…', { d: '*Tout à l’heure* looks back here; with a future, it looks ahead: *à tout à l’heure !*' })),
      sp(76, 268, f2('On avait déjà dit ça l’an dernier.', 'We’d already said that last year.', { d: 'The *plus-que-parfait*, and a perfect memory.' })),
      sp(176, 232, mute('Monsieur Vasseur est excusé.', 'Mr Vasseur sends his apologies.', { d: '*Être excusé*: one is not there, but one had warned. In the minutes: *Excusé : M. Vasseur*.' })),
    ],
  }),

  lesson('accord', 'D’accord, ou presque',
    strip('chaises'),
    p('Look at the chairs: from yes to no, three good metres.'),
    said(
      f('**Tout à fait.** Je n’aurais pas dit mieux.', 'Absolutely. I couldn’t have put it better.', { d: 'Yes, and with a smile. *Exactement* does the same.' }),
      m('Je suis d’accord **sur le fond**, mais pas sur la date.', 'I agree in principle, but not about the date.', { d: 'What matters comes after *mais*.' }),
      f2('Je ne suis **pas de cet avis**.', 'I’m not of that opinion.', { d: 'A clean no, and nobody is hurt. *Vous avez tort* hurts.' }),
      mute('**À condition de** livrer avant décembre.', 'As long as we deliver before December.', { d: '*À condition **de*** + infinitive: a yes with a string attached.' }),
    ),
  ),

  ex('accord', {
    kind: 'sort', title: 'La chaise avance ou recule ?', how: 'Does the speaker move closer, or further away?', trays: ['Closer: yes', 'Further: no'], fr: true,
    cards: [
      { front: 'Je vous rejoins là-dessus.', back: 'I’m with you on that.', tray: 0, why: '*Rejoindre quelqu’un*: to come to the place where the other is. So, yes.' },
      { front: 'J’ai quelques réserves.', back: 'I have a few reservations.', tray: 1, why: 'It is a no that is taking off its coat.' },
      { front: 'Pourquoi pas ?', back: 'Why not?', tray: 0, why: 'A small yes, but a yes.' },
      { front: 'Ça se discute.', back: 'That’s debatable.', tray: 1, why: 'And it will be discussed. For a long time.' },
      { front: 'Je n’y vois pas d’inconvénient.', back: 'I have no objection.', tray: 0, why: '*Un inconvénient*: a drawback. There is none: yes.' },
      { front: 'Je suis partagée.', back: 'I’m in two minds.', tray: 1, why: '*Être partagé*: half and half. The chair has already moved back a little.' },
    ],
  }),

  lesson('parole', 'Prendre la parole',
    strip('main'),
    said(
      f('**Je peux ajouter un mot ?**', 'May I add something?', { d: 'And one does not wait for the answer: one breathes, and speaks.' }),
      m('Excuse-moi de **te couper**, mais c’est important.', 'Sorry to interrupt you, but it’s important.', { d: '*Couper la parole à quelqu’un*: to interrupt.' }),
      f2('**Laissez-moi terminer**, s’il vous plaît.', 'Let me finish, please.', { d: 'Calmly, and without raising one’s voice. It works nine times out of ten.' }),
      mute('Pour **revenir à** ce que disait Lin…', 'To go back to what Lin was saying…', { d: 'Elegant: one speaks, and one gives somebody her idea back.' }),
      f2('**On s’éloigne du sujet.**', 'We’re getting off the subject.', { d: 'It was about time. Somebody was talking about the football.' }),
    ),
  ),

  ex('mot', {
    kind: 'order', title: 'Un mot, s’il vous plaît', how: 'There is a silence of one second. Have your sentence ready.',
    items: [
      { words: ['Si je peux', 'me permettre,', 'il est tard.'], en: 'If I may say so, it’s late.', why: '*Si je peux me permettre*: polite, and it announces something true.' },
      { words: ['Je voudrais', 'revenir', 'sur ce point.'], en: 'I’d like to go back to this point.', why: '*Revenir **sur*** un point: to discuss it again.' },
      { words: ['Est-ce que', 'quelqu’un', 'veut réagir ?'], en: 'Does anybody want to respond?', why: '*Réagir*: to say what one thinks of it.' },
      { words: ['Tu disais', 'quoi,', 'exactement ?'], en: 'What were you saying, exactly?', why: '*Tu disais quoi ?* is spoken French. In writing: *Que disais-tu ?*' },
    ],
  }),

  paper('minutes', {
    look: 'notes', head: 'Théo has written the minutes. Solène has read them, with a red pen.', hint: 'Touch a line: what had been said, and what will remain.',
    parts: [
      { h: 'Compte rendu, 14 septembre', items: [
        { fr: 'Présents : 8. Excusé : M. Vasseur', en: 'Present: 8. Apologies: Mr Vasseur.', means: '*Un compte rendu*: the minutes. One keeps what was decided, and not who shouted.' },
        { fr: '~Tout le monde s’est disputé~ Un échange a eu lieu', en: 'An exchange of views took place.', means: '*Se disputer*: to quarrel. *Avoir lieu*: to take place. Nobody shouts in minutes.' },
        { fr: '~Bruno n’a rien compris~ Une précision a été demandée', en: 'A clarification was requested.', means: 'The passive: *a été demandée*. One no longer knows by whom, and Bruno is grateful.' },
        { fr: '~Personne n’est d’accord~ Le point 1 est reporté', en: 'Item 1 has been postponed.', means: '*Reporter*: to put off until later. *Un report*, in French, is that, and not a report.' },
        { fr: '~On n’a pas eu le temps~ Les points 2 et 3 seront vus jeudi', en: 'Items 2 and 3 will be dealt with on Thursday.', means: 'A future passive, and a clean conscience.' },
        { fr: 'Fin de séance : ~enfin !~ 19 h 20', en: 'End of the meeting: 7.20 p.m.', means: '*Une séance*: a session. *Lever la séance*: to close the meeting.' },
      ] },
    ],
  }),

  ex('minutes', {
    kind: 'match', title: 'Dit, puis écrit', how: 'On the left, what was heard. On the right, what one reads in the minutes.', start: 'Begin on the left, with what was said.', wide: true,
    pairs: [
      { left: '« Non, non et non ! »', right: 'La proposition n’a pas été retenue.', why: '*Retenir une proposition*: to keep it. This one was not kept.' },
      { left: '« C’est qui qui s’en occupe ? »', right: 'Un responsable sera désigné.', why: '*Désigner quelqu’un*: to appoint somebody. Look at your shoes.' },
      { left: '« On verra ça jeudi. »', right: 'Le point est reporté.', why: '*Reporté*: put off, until Thursday.' },
      { left: '« C’est trop cher ! »', right: 'La question du budget a été soulevée.', why: '*Soulever une question*: to raise it. By Solène, of course.' },
      { left: '« Bon, on rentre ? »', right: 'La séance est levée.', why: 'And the room is empty in eleven seconds.' },
    ],
  }),

  lesson('decider', 'Et on décide quoi ?',
    strip('quiquoi'),
    p('A good meeting ends with three questions: *qui ? quoi ? pour quand ?*'),
    said(
      m('**Qui s’en charge ?**', 'Who’s taking care of it?', { d: '*Se charger de*: to take it on. *Je m’en charge*: I’ll do it.' }),
      f2('C’est noté. **Pour quand ?**', 'Noted. By when?', { d: 'A task without a date is a wish.' }),
      f('**On se revoit** jeudi à dix heures.', 'We’ll meet again on Thursday at ten.', { d: '*Se revoir*: to see each other again. Also: *On refait un point jeudi.*' }),
      mute('**On passe au vote ?**', 'Shall we vote?', { d: 'To be used after two hours, and not after ten minutes.' }),
    ),
  ),

  ex('decider', {
    kind: 'fill', title: 'Ce qui reste d’une réunion', how: 'Finish Théo’s notes before he falls asleep again.',
    items: [
      { text: ['Lin se [charge] des photos.', 'Karim refait un essai [d’ici] mardi.'], en: ['Lin is taking care of the photos.', 'Karim will do another test by Tuesday.'], extra: ['change'] },
      { text: ['Le point 2 est [reporté] à jeudi.', 'Une question a été [soulevée] par Solène.'], en: ['Item 2 has been put off until Thursday.', 'A question was raised by Solène.'], extra: ['rapporté'] },
      { text: ['Une réunion aura [lieu] le 23.', 'Le [compte] rendu sera envoyé à tous.'], en: ['A meeting will take place on the 23rd.', 'The minutes will be sent to everybody.'], extra: ['temps'] },
    ],
  }),

  scene('pareil', {
    art: 'pareil', fr: '19 h 10', en: 'Ten past seven',
    story: [
      ['Le soleil est passé derrière la colline. Karim éteint la lumière, et il allume les deux lampes.', 'The sun has gone behind the hill. Karim switches off the light, and he switches on the two lamps.'],
    ],
    lines: [
      l('karim', 'Regardez bien. Vert d’eau. Vert sauge.', 'Look carefully. Sea green. Sage green.', 'smirk'),
      l('lin', 'Mais… on ne voit aucune différence.', 'But… one can’t see any difference.', 'oh'),
      l('karim', 'Éteintes, si. Allumées, non.', 'Switched off, one can. Switched on, one can’t.', 'smile'),
      l('helene', 'Nous vendons des lampes éteintes, Karim ?', 'Do we sell lamps that are switched off, Karim?', 'stern'),
      l('bruno', 'Donc j’avais raison.', 'So I was right.', 'smile'),
    ],
  }),

  tableau('moutons', 'moutons', { fr: 'Au pied de la lettre', en: 'If one took them at their word, French meetings would look like this. Five expressions: touch the lights.' }, [
    sp(70, 100, m('Bon, revenons à nos moutons.', 'Right, let’s get back to the matter in hand.', { d: '“Let us go back to our sheep.” From a play of the fifteenth century, where a judge could no longer find the thread.' })),
    sp(37, 153, f('On coupe la poire en deux ?', 'Shall we meet halfway?', { d: '“To cut the pear in two”: each gives up a little.' })),
    sp(183, 116, f2('Arrêtez de noyer le poisson.', 'Stop dodging the question.', { d: '“To drown the fish”: to talk so much that one forgets the question.' })),
    sp(250, 146, m('J’ai mis les pieds dans le plat.', 'I put my foot in it.', { d: '“To put one’s feet in the dish”: to say aloud what everybody was avoiding.' })),
    sp(150, 222, m2('Vous tournez autour du pot !', 'You’re beating about the bush!', { d: '“To walk round the pot”: not to dare to say it.' })),
  ]),

  ex('expressions', {
    kind: 'choose', title: 'Sans mouton', how: 'What do they mean, in plain French?',
    items: [
      { q: '« Revenons à nos moutons. »', fr: true, options: [{ text: 'On rentre à la campagne.', why: 'It would be nice. But no.' }, { text: 'Reprenons notre sujet.', ok: true, why: 'Somebody was off the subject.' }, { text: 'Comptons les absents.', why: 'One counts sheep to fall asleep. It would be too easy in this meeting.' }] },
      { q: '« On coupe la poire en deux ? »', fr: true, options: [{ text: 'On fait un compromis ?', ok: true, why: 'Half for you, half for me.' }, { text: 'On fait une pause ?', why: 'With a pear? It is an idea.' }, { text: 'On se sépare ?', why: 'On the contrary: one is trying to stay together.' }] },
      { q: '« Il noie le poisson. »', fr: true, options: [{ text: 'Il a soif.', why: 'The fish, perhaps.' }, { text: 'Il est en colère.', why: 'He is very calm. It is the others who are angry.' }, { text: 'Il évite la question.', ok: true, why: 'He talks a great deal, and answers nothing.' }] },
      { q: '« Elle met les pieds dans le plat. »', fr: true, options: [{ text: 'Elle dit ce qu’il ne fallait pas dire.', ok: true, why: 'Out loud, and in front of everybody.' }, { text: 'Elle arrive en retard.', why: 'For that, one simply says *elle est en retard*.' }, { text: 'Elle a faim.', why: 'It is half past seven: everybody is hungry.' }] },
    ],
  }),

  write('ecrire', 'Votre compte rendu', 'Think of a meeting, of a lesson, or of a family lunch that went on too long. Write its minutes: four lines, and nobody shouts.', {
    key: 'reunion-compte-rendu',
    lines: [{ ask: 'Présents', ph: 'Présents : … Excusés : …' }, { ask: 'Échanges', ph: 'Un échange a eu lieu sur…' }, { ask: 'Décision', ph: 'Il a été décidé de…' }, { ask: 'La suite', ph: '… se charge de… d’ici…' }],
    model: [
      ['Présents : toute la famille. Excusé : le chien.', 'Present: the whole family. Apologies: the dog.'],
      ['Un échange a eu lieu sur les vacances d’été.', 'An exchange took place about the summer holidays.'],
      ['Il a été décidé d’aller à la mer, à condition de partir tôt.', 'It was decided to go to the sea, as long as we leave early.'],
      ['Tante Lucie se charge des réservations d’ici dimanche.', 'Aunt Lucie will take care of the bookings by Sunday.'],
    ],
    tip: 'Théo wrote this one, for practice. His aunt has framed it.',
  }),

  game('parole', 'Placer un mot', 'Everybody is talking. Find the sentence that lets you in: each time, your bubble grows, and theirs shrinks.', 6, {
    rounds: [
      { who: 'bruno', tag: 'Bruno has been speaking for nine minutes. About boxes.', ...mute('Bruno, je peux ajouter un mot ?', 'Bruno, may I add something?'), q: '', options: ['Tu as fini, oui ?', 'Bruno, je peux ajouter un mot ?', 'Chut !'], ok: 1, why: 'His first name, and a question: he stops, quite astonished.' },
      { who: 'lin', tag: 'You begin. Lin interrupts you.', ...mute('Laisse-moi juste finir ma phrase.', 'Just let me finish my sentence.'), q: '', options: ['Laisse-moi juste finir ma phrase.', 'Tais-toi.', 'D’accord, j’arrête.'], ok: 0, why: '*Juste* takes the edge off. And you keep the floor.' },
      { who: 'helene', tag: 'Hélène turns to you: « Et vous, Priya ? » You need a second.', ...mute('C’est une bonne question. Je dirais que…', 'That’s a good question. I’d say that…'), q: '', options: ['Je ne sais pas, moi.', 'Comme les autres.', 'C’est une bonne question. Je dirais que…'], ok: 2, why: 'Three seconds gained, and the conditional: *je dirais*.' },
      { who: 'karim', tag: 'Karim wants to launch the lamp in August. You do not.', ...mute('Je comprends l’idée, mais je vois les choses autrement.', 'I see the idea, but I see things differently.'), q: '', options: ['Je comprends l’idée, mais je vois les choses autrement.', 'N’importe quoi.', 'C’est faux.'], ok: 0, why: '*N’importe quoi !* is for the family. Here, one takes a step towards him, and then one step aside.' },
      { who: 'theo', tag: 'Théo is going through last night’s match, minute by minute.', ...mute('On en reparle à midi ? Revenons au point deux.', 'Shall we talk about it at lunch? Let’s go back to item two.'), q: '', options: ['Sors d’ici.', 'On en reparle à midi ? Revenons au point deux.', 'Et qui a gagné ?'], ok: 1, why: 'Nobody has said no to him. He will finish at lunch, alas.' },
      { who: 'solene', tag: 'It is twenty past seven. Nobody dares.', ...mute('Si tout le monde est d’accord, on s’arrête là ?', 'If everybody agrees, shall we stop there?'), q: '', options: ['J’en ai marre.', 'Bonne nuit.', 'Si tout le monde est d’accord, on s’arrête là ?'], ok: 2, why: '*On s’arrête là*: we stop there. Even Solène has closed her notebook.' },
    ],
  }),
  end,
);
