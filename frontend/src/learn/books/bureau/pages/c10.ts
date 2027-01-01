// 10. Quand ça va mal: a mistake, whose fault it is, and what one does with it.
import { between, chapter, end, ex, f, f2, fresque, game, l, lesson, m, m2, mute, p, paper, plate, said, scene, sp, strip, tableau, write } from './make';

export const C10 = chapter('tempete',
  plate('Le 8 décembre, 17 h 40. Quarante lampes sont arrivées. À Lille.', 'The 8th of December, twenty to six. Forty lamps have arrived. In Lille.'),

  scene('lille', {
    art: 'lille', fr: 'Sept cents kilomètres', en: 'Four hundred and thirty miles',
    story: [
      ['Le téléphone sonne. Priya écoute, et devient toute blanche.', 'The telephone rings. Priya listens, and turns pale.'],
    ],
    lines: [
      l('priya', 'Les lampes sont livrées. À Lille.', 'The lamps have been delivered. In Lille.', 'oh'),
      l('karim', 'À Lille ? Mais la fête, c’est à Lyon !', 'In Lille? But the party is in Lyon!', 'stern'),
      l('priya', 'Dans deux heures et vingt minutes.', 'In two hours and twenty minutes.', 'worry'),
      l('theo', 'Et en train ?', 'And by train?', 'worry'),
      l('karim', 'Avec quarante lampes sur les genoux ?', 'With forty lamps on your knees?', 'stern'),
    ],
  }),

  scene('faute', {
    art: 'faute', half: 0, fr: 'À qui la faute ?', en: 'Whose fault is it?',
    story: [
      ['Il pleut. Personne ne parle. Puis tout le monde parle en même temps.', 'It is raining. Nobody speaks. Then everybody speaks at once.'],
    ],
    lines: [
      l('theo', 'C’est moi qui ai collé les étiquettes.', 'I’m the one who stuck the labels on.', 'worry'),
      l('karim', 'Et moi, j’aurais dû les relire.', 'And I should have checked them.', 'calm'),
      l('priya', 'Non. L’adresse du dossier, c’était à moi de la changer.', 'No. It was up to me to change the address in the file.', 'worry'),
      l('theo', 'Alors, c’est la faute de qui ?', 'So whose fault is it?', 'oh'),
      l('solene', 'Du bon de commande. Il n’y en avait pas.', 'The purchase order’s. There wasn’t one.', 'stern'),
    ],
  }),
  scene('faute-2', {
    art: 'faute', half: 1, fr: '', en: 'The door opens, and the rain comes in with Hélène', story: [],
    lines: [
      l('helene', 'Où sont les lampes ?', 'Where are the lamps?', 'stern'),
      l('priya', 'À Lille, madame. À cause de moi.', 'In Lille, madame. Because of me.', 'worry'),
      l('helene', 'On cherchera le coupable demain.', 'We’ll look for the culprit tomorrow.', 'calm'),
      l('helene', 'Ce soir, on cherche quarante lampes.', 'Tonight, we’re looking for forty lamps.', 'talk'),
      l('priya', 'Et si on prêtait les nôtres ?', 'What if we lent them ours?', 'oh'),
      l('karim', 'Celles des bureaux ? Toutes ?', 'The ones from the offices? All of them?', 'oh'),
      l('helene', 'Éteignez tout. On y va à pied.', 'Switch everything off. We’re walking there.', 'smirk'),
    ],
  }),

  lesson('annoncer', 'Annoncer une mauvaise nouvelle',
    strip('annoncer'),
    said(
      m2('**Il y a un souci** avec la commande.', 'There’s a problem with the order.', { d: '*Un souci* is smaller than *un problème*. It takes two seconds to say, and it must be said early.' }),
      f('**J’ai fait une erreur**, et je m’en occupe.', 'I made a mistake, and I’m dealing with it.', { d: 'The best sentence of this chapter: both halves are needed.' }),
      m('Voilà **ce qui s’est passé**.', 'Here is what happened.', { d: 'The facts, in order. Not the weather, nor the others.' }),
      mute('**Je vous propose** deux solutions.', 'I can offer you two solutions.', { d: 'Two, so that the other one may choose, and breathe.' }),
      f2('**On en est où**, exactement ?', 'Where do we stand, exactly?', { d: 'What your boss will ask. Have the answer ready.' }),
    ),
  ),

  ex('annoncer', {
    kind: 'order', title: 'Vite, et dans l’ordre', how: 'Bad news keeps badly. Put each sentence together.',
    items: [
      { words: ['Je t’appelle', 'parce qu’on a', 'un souci.'], en: 'I’m calling you because we have a problem.', why: 'By telephone, and not by email at seven in the evening.' },
      { words: ['C’est moi', 'qui ai oublié', 'de vérifier.'], en: 'I’m the one who forgot to check.', why: '*C’est moi qui **ai***: the verb agrees with *moi*. Not *a*.' },
      { words: ['La livraison', 'aura deux jours', 'de retard.'], en: 'The delivery will be two days late.', why: '*Avoir **du** retard*. With a length: *avoir deux jours **de** retard*.' },
      { words: ['Je reviens', 'vers toi', 'avant midi.'], en: 'I’ll get back to you before noon.', why: 'A time, always. And one keeps it.' },
    ],
  }),

  paper('excuses', {
    look: 'mail', head: 'Priya writes it standing up, at 17.58, with one shoe on.', hint: 'Touch a line. This email has everything a good apology needs.',
    parts: [
      { cls: 'bar', items: [{ fr: 'Message envoyé, 17 h 58' }] },
      { cls: 'heads', items: [{ fr: 'À : Marc Vasseur' }, { fr: 'Objet : Vos quarante lampes' }] },
      { cls: 'text', items: [
        { fr: 'Monsieur, vos lampes ont été livrées à Lille, par notre faute.', en: 'Dear Mr Vasseur, your lamps have been delivered to Lille, through our fault.', means: 'What, and who, from the first line. *Par notre faute*: no hiding place.' },
        { fr: 'Je vous présente toutes nos excuses.', en: 'I offer you all our apologies.', means: 'One presents apologies. *Je m’excuse* is said, but it is a little as if one forgave oneself.' },
        { fr: 'Quarante lampes de nos bureaux seront chez vous à 19 h 45.', en: 'Forty lamps from our offices will be with you at 7.45 p.m.', means: 'The solution, with a time. It matters more than the apology.' },
        { fr: 'Les vôtres reviendront vendredi, à nos frais.', en: 'Yours will come back on Friday, at our expense.', means: '*À nos frais*: we pay.' },
        { fr: 'Je serai là en personne, avec un parapluie.', en: 'I will be there in person, with an umbrella.', means: 'Nobody had asked for it. That is why one remembers it.' },
      ] },
    ],
  }),

  ex('excuses', {
    kind: 'cross', title: 'Désolé, mais comment ?', how: 'An apology is a matter of small words. Choose the right one.',
    items: [
      'Je suis désolée [du|le|Désolé **de** quelque chose: *du retard*.] retard.',
      'Excusez-moi [de|à|*S’excuser **de*** + infinitive.] vous déranger.',
      'Je vous présente toutes mes [excuses|fautes|One presents *ses excuses*, in the plural. The faults have been seen already.].',
      'C’est [ma|mon|*Une faute*: feminine.] faute.',
      'Ce n’est pas [grave|triste|What one answers. Also: *il n’y a pas de mal*.].',
      'Ça ne se reproduira [plus|encore|*Ne… plus*: not any more. One says it once, and one makes sure of it.].',
    ],
  }),

  lesson('non', 'Dire non sans claquer la porte',
    strip('non'),
    said(
      f('Là, **je ne peux pas**. Demain matin, oui.', 'I can’t right now. Tomorrow morning, yes.', { d: 'A no with a door in it. *Là*, here, means now.' }),
      m('**Ce n’est pas possible** avant mardi.', 'It’s not possible before Tuesday.', { d: 'The fact, and no excuse. One explains once, not three times.' }),
      f2('Je préfère **vous dire non** aujourd’hui.', 'I’d rather say no to you today.', { d: 'Better a no today than a *peut-être* for three weeks.' }),
      f('**Qu’est-ce que je laisse de côté ?**', 'What should I put to one side?', { d: 'To your boss, when an eleventh emergency arrives. It works wonders.' }),
      mute('**Ça ne va pas être possible.**', 'That’s not going to be possible.', { d: 'The French no in full dress. There is no appeal.' }),
    ),
  ),

  ex('non', {
    kind: 'choose', title: 'Un non qui se tient', how: 'Neither a door that slams, nor a yes that one regrets.',
    items: [
      { q: 'Tu peux finir ça ce soir ? (Il est 18 h.)', fr: true, options: [{ text: 'Ce soir, non. Demain à 10 h ?', ok: true, why: 'A no, and at once another offer.' }, { text: 'Euh… oui…', why: 'And at midnight, you hate the whole world.' }, { text: 'Tu plaisantes ?', why: 'It is what one thinks. One does not say it.' }] },
      { q: 'Vous me faites une remise de 50 % ?', fr: true, options: [{ text: 'Et puis quoi encore ?', why: '“And what else?” A perfect sentence, for a comedy.' }, { text: 'D’accord, d’accord.', why: 'Solène has just fainted.' }, { text: 'Non. Mais j’offre la livraison.', ok: true, why: '*Une remise*: a discount. No to that, yes to something else.' }] },
      { q: 'Tu travailles samedi, n’est-ce pas ?', fr: true, options: [{ text: 'Jamais de la vie !', why: 'A little loud.' }, { text: 'Ma tante est malade.', why: 'She was already ill in October.' }, { text: 'Samedi, je ne suis pas disponible.', ok: true, why: 'Short, and you owe no reason.' }] },
      { q: 'On peut décaler tes congés ?', fr: true, options: [{ text: 'J’ai mes billets. On s’organise ?', ok: true, why: 'The reason is solid, and *on* puts you on the same side.' }, { text: 'C’est toujours moi !', why: 'Perhaps. But it closes the talk.' }, { text: 'Bon, si tu veux…', why: 'With that sigh, he will hear about it until spring.' }] },
    ],
  }),

  lesson('aide', 'Demander de l’aide',
    strip('aide'),
    said(
      f('**Je suis débordée**, tu peux m’aider ?', 'I’m overwhelmed, can you help me?', { d: '*Déborder*: to overflow. A river does it, and so does a Monday.' }),
      m2('**Je suis bloqué**, je ne comprends pas ce message.', 'I’m stuck, I don’t understand this message.', { d: 'Say what blocks you: one helps faster.' }),
      f('Tu aurais **cinq minutes** ?', 'Would you have five minutes?', { d: 'It will be twenty. Everybody knows it, and says yes.' }),
      m('**Laisse, je m’en occupe.**', 'Leave it, I’ll deal with it.', { d: 'The nicest words of the French language, after *le café est prêt*.' }),
      mute('**Je te revaudrai ça !**', 'I owe you one!', { d: 'From *revaloir*, a verb that lives only in this sentence.' }),
    ),
  ),

  ex('aide', {
    kind: 'match', title: 'À l’aide !', how: 'For each trouble, a hand.', start: 'Begin on the left, with the trouble.', wide: true,
    pairs: [
      { left: 'Je suis débordé.', right: 'Donne-moi la moitié.', why: 'She has not said *courage !*: she has taken a box.' },
      { left: 'J’ai perdu le fichier.', right: 'Il est dans la corbeille.', why: '*La corbeille*: the bin of the computer. It has a good heart.' },
      { left: 'Il m’a crié dessus.', right: 'Ça, ce n’est pas acceptable.', why: '*Crier **sur** quelqu’un*, *crier **dessus***: to shout at somebody. No, it is not.' },
      { left: 'Je n’ai pas le temps !', right: 'Qu’est-ce qui peut attendre ?', why: 'The question that saves Mondays.' },
      { left: 'Je n’ose pas demander.', right: 'Viens, on y va ensemble.', why: '*Oser*: to dare. Two people are braver.' },
    ],
  }),

  tableau('parapluies', 'parapluies', { fr: 'À l’abri', en: 'Some storms last too long, or hurt. In France, there are people for that, and it is free. Touch an umbrella.' }, [
    sp(52, 94, mute('J’en parle d’abord à ma cheffe.', 'I talk to my boss about it first.', { d: 'Often enough. If she is the storm, go on to the next umbrella.' })),
    sp(150, 94, mute('Je prends rendez-vous avec les RH.', 'I make an appointment with HR.', { d: '*Les ressources humaines*. One keeps the emails, and one writes down the dates.' })),
    sp(248, 94, f('Le CSE, ce sont nos élus.', 'The CSE is made up of the people we elected.', { read: 'Le cé-esse-eu, ce sont nos élus.', d: '*Comité social et économique*: elected by the staff, from eleven employees on, as a rule.' })),
    sp(52, 238, f2('Je peux voir le médecin du travail.', 'I can see the occupational doctor.', { d: 'At any time, on one’s own request. What one says stays with the doctor.' })),
    sp(150, 238, mute('L’inspection du travail renseigne tout le monde.', 'The labour inspectorate gives information to everybody.', { d: 'Working hours, pay, contract, safety. In Québec, it is the *CNESST*.' })),
    sp(248, 238, f('On n’a pas à subir ça.', 'Nobody has to put up with that.', { d: 'Insults, harassment, discrimination: the law forbids them. *Le Défenseur des droits* answers free of charge, and *un syndicat*, a union, too.' })),
  ]),

  ex('droits', {
    kind: 'fill', title: 'Des mots pour se défendre', how: 'Three small situations. Give each sentence its word.',
    items: [
      { text: ['Je voudrais un [rendez-vous] avec les RH.', 'Je garde une [trace] écrite de tout.'], en: ['I would like an appointment with HR.', 'I keep a written record of everything.'], extra: ['ordre'] },
      { text: ['Je me sens mal à l’[aise] avec ces blagues.', 'Je te demande d’[arrêter].'], en: ['These jokes make me uncomfortable.', 'I am asking you to stop.'], extra: ['abri'] },
      { text: ['Mon arrêt de travail [dure] cinq jours.', 'Je l’envoie sous quarante-huit [heures].'], en: ['My sick leave lasts for five days.', 'I send it within forty-eight hours.'], extra: ['jours'] },
    ],
  }),

  fresque('cortege', 'cortege', { fr: 'Le cortège', en: 'The 8th of December, the festival of lights. In Lyon, people put candles on their windowsills. That evening, they also saw this. Touch a light.' }, {
    hint: 'And at the end of the street',
    left: [
      sp(48, 184, m('Elle est lourde, ta lampe ?', 'Is your lamp heavy?', { d: '***Elle** est lourde, **ta lampe***: one says it twice, and it is spoken French.' })),
      sp(114, 184, f('Moins que mes regrets !', 'Not as heavy as my regrets!', { d: 'It was Lin who had chosen the labels. Nobody knew.' })),
      sp(181, 184, f2('Celle-ci, je la prête. Contre un reçu.', 'This one, I’m lending. Against a receipt.', { d: '*Prêter*: to lend. *Emprunter*: to borrow. *Rendre*: to give back.' })),
      sp(208, 164, mute('On partage le parapluie ?', 'Shall we share the umbrella?', { d: 'The two of them again. The umbrella is green.' })),
      sp(262, 210, f2('Pas une goutte sur l’abat-jour !', 'Not one drop on the shade!', { d: '*Une goutte*: a drop. Odette walks backwards, which is not a hindrance.' })),
    ],
    right: [
      sp(52, 184, m('On n’a jamais été aussi bien éclairés.', 'We’ve never been so well lit.', { d: '*Éclairé*: lit. Also: somebody who knows a great deal.' })),
      sp(120, 184, f('Il est 19 h 38. On y est presque !', 'It’s 7.38 p.m. We’re nearly there!', { read: 'Il est dix-neuf heures trente-huit. On y est presque !', d: '*On y est*: we are there. *Presque*: with two minutes in hand.' })),
      sp(186, 184, mute('Les gens applaudissent ! Ils croient que c’est la fête !', 'People are clapping! They think it’s part of the festival!', { d: 'And they are right.' })),
      sp(256, 190, mute('Ils viennent… à pied ?', 'Are they coming… on foot?', { d: 'M. Vasseur has never seen a delivery that sings.' })),
    ],
  }),

  scene('correctes', {
    art: 'correctes', fr: '19 h 43', en: 'Seven forty-three',
    story: [
      ['M. Vasseur fait le tour des quarante lampes. Lentement. Une par une.', 'Mr Vasseur walks round the forty lamps. Slowly. One by one.'],
    ],
    lines: [
      l('vasseur', 'Celle-ci a une rayure.', 'This one has a scratch.', 'stern'),
      l('priya', 'Oui. C’est celle de mon bureau.', 'Yes. It’s the one from my desk.', 'smile'),
      l('vasseur', 'Et vous êtes venus sous cet orage ?', 'And you came through this storm?', 'oh'),
      l('helene', 'Vous attendiez quarante lampes.', 'You were expecting forty lamps.', 'calm'),
      l('vasseur', 'Elles sont… correctes.', 'They are… adequate.', 'calm'),
    ],
  }),

  lesson('regrets', 'J’aurais dû',
    strip('routes'),
    p('French has a tense for the wrong road.'),
    between(
      [f('**J’aurais dû** vérifier l’adresse.', 'I should have checked the address.'), '*Devoir* in the conditional past: a regret about oneself.'],
      [m('**Il aurait fallu** m’appeler.', 'Somebody should have called me.'), 'The same regret, but nobody is named. Practical.'],
      [mute('**On aurait pu** demander.', 'We could have asked.'), '*Pouvoir*: it was possible, and we did not.'],
      [mute('**Si j’avais su**, je serais venu.', 'If I had known, I would have come.'), '*Si* + plus-que-parfait, then the conditional past.'],
    ),
  ),

  ex('regrets', {
    kind: 'type', title: 'Avec des si', how: 'The storm is over. Put in the missing word of each regret.',
    items: [
      { q: 'J’aurais ___ relire l’étiquette.', verb: 'devoir', answers: ['dû'], why: '*Dû*, with its small hat, only in the masculine singular.' },
      { q: 'On aurait ___ prendre le train.', verb: 'pouvoir', answers: ['pu'], why: '*Pouvoir*: *pu*.' },
      { q: 'Avec un bon de commande, on ___ vu l’erreur.', verb: 'avoir', answers: ['aurait'], why: '*On aurait vu*: *avec un bon* hides a *si*. Guess who says it.' },
      { q: 'Si j’___ su, j’aurais pris des bottes.', verb: 'avoir', answers: ['avais'], why: 'After *si*, never the conditional: *si j’**avais** su*.' },
      { q: 'Sans vous, je ne ___ pas arrivée.', verb: 'être', answers: ['serais'], why: '*Arriver* goes with *être*: *je serais arrivée*.' },
    ],
  }),

  write('ecrire', 'Vos excuses', 'You have sent the wrong file to a customer, or forgotten a friend’s birthday. Write four sentences: the facts, the apology, the solution, the promise.', {
    key: 'tempete-excuses',
    lines: [{ ask: 'Les faits', ph: 'Je vous ai envoyé…' }, { ask: 'Les excuses', ph: 'Je vous présente…' }, { ask: 'La solution', ph: 'Voici…' }, { ask: 'Et après', ph: 'La prochaine fois,…' }],
    model: [
      ['Je vous ai envoyé le devis d’un autre client, par erreur.', 'I sent you another customer’s quote, by mistake.'],
      ['Je vous présente toutes mes excuses.', 'Please accept all my apologies.'],
      ['Voici le vôtre ; merci de supprimer le premier.', 'Here is yours; please delete the first one.'],
      ['J’ai vérifié deux fois. Ma collègue aussi.', 'I have checked twice. So has my colleague.'],
    ],
    tip: 'Count the *mais* in your text. If there is one after *désolé*, take it out.',
  }),

  game('barometre', 'Le baromètre de M. Vasseur', 'He is on the telephone, and he is furious. Six sentences, and the weather may change.', 6, {
    rounds: [
      { ask: m2('Vous vous moquez de moi ?', 'Are you making fun of me?'), ...mute('Je comprends que vous soyez en colère.', 'I understand that you’re angry.'), q: '', options: ['Calmez-vous, monsieur.', 'Je comprends que vous soyez en colère.', 'Ce n’est pas moi, c’est le livreur.'], ok: 1, why: '*Calmez-vous* has never calmed anybody. *Comprendre que* + subjunctive: *vous soyez*.' },
      { ask: m2('Quarante lampes ! À Lille !', 'Forty lamps! In Lille!'), ...mute('Vous avez raison, c’est notre erreur.', 'You’re right, it’s our mistake.'), q: '', options: ['Vous avez raison, c’est notre erreur.', 'Lille est une très belle ville.', 'Vous êtes sûr ?'], ok: 0, why: 'Two words, *vous avez raison*, and the wind drops.' },
      { ask: m2('Et mes invités, je leur dis quoi ?', 'And what do I tell my guests?'), ...mute('Que la lumière arrive à 19 h 45.', 'That the light is coming at 7.45 p.m.'), q: '', options: ['Je ne sais pas.', 'Que c’est la vie.', 'Que la lumière arrive à 19 h 45.'], ok: 2, why: 'A fact, a time. He has something to say to his guests.' },
      { ask: m2('Vous me le promettez ?', 'Do you promise me?'), ...mute('Oui. Je m’en occupe personnellement.', 'Yes. I’m seeing to it personally.'), q: '', options: ['Oui. Je m’en occupe personnellement.', 'Normalement, oui.', 'On verra bien.'], ok: 0, why: '*Normalement*, in French, often means: no.' },
      { ask: m2('Et si ça arrive encore ?', 'And if it happens again?'), ...mute('Désormais, je vous rappelle la veille.', 'From now on, I’ll call you the day before.'), q: '', options: ['Ça n’arrive jamais.', 'Désormais, je vous rappelle la veille.', 'Il faudra écrire à la direction.'], ok: 1, why: '*Désormais*: from now on. *La veille*: the day before.' },
      { ask: m2('Bon. À tout à l’heure, alors.', 'Right. See you later, then.'), ...mute('Merci de votre patience, à tout à l’heure.', 'Thank you for your patience, see you later.'), q: '', options: ['Ouf !', 'Vous voyez, ce n’était pas grave !', 'Merci de votre patience, à tout à l’heure.'], ok: 2, why: 'He had none. That is exactly why one thanks him for it.' },
    ],
  }),
  end,
);
