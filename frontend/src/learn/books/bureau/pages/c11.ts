// 11. L'entretien annuel: tell your year, ask for something, and stay seated.
import { chapter, end, ex, f, f2, fresque, game, l, lesson, m, m2, mute, p, paper, plate, said, scene, sp, strip, tableau, write } from './make';

export const C11 = chapter('bilan',
  plate('Janvier, 17 heures. Il neige. « Asseyez-vous, Priya. »', 'January, 5 p.m. It is snowing. “Have a seat, Priya.”'),

  scene('lille2', {
    art: 'lille2', fr: 'Racontez-moi Lille', en: 'Tell me about Lille',
    story: [
      ['Priya a préparé des chiffres, trois pages, un graphique. Hélène sert le thé.', 'Priya has prepared figures, three pages, a chart. Hélène pours the tea.'],
    ],
    lines: [
      l('helene', 'Rangez vos feuilles. Racontez-moi Lille.', 'Put your papers away. Tell me about Lille.', 'calm'),
      l('priya', 'J’ai eu peur. Et puis j’ai compté les lampes.', 'I was afraid. And then I counted the lamps.', 'worry'),
      l('helene', 'Lesquelles ?', 'Which ones?', 'talk'),
      l('priya', 'Celles qu’on avait déjà.', 'The ones we already had.', 'calm'),
      l('helene', 'Voilà. C’est ce que je voulais entendre.', 'There. That’s what I wanted to hear.', 'smile'),
    ],
  }),

  lesson('annee', 'Raconter son année',
    strip('annee'),
    said(
      f('**Cette année, j’ai suivi** trente clients.', 'This year, I looked after thirty customers.', { d: 'A verb, a figure. *Je*, and not *on*: today, one speaks of oneself.' }),
      f('**Je suis fière de** la réunion de septembre.', 'I’m proud of the September meeting.', { d: '*Fier, fière **de***. One may. One must.' }),
      m('**Ce qui a bien marché**, c’est l’accueil.', 'What went well was the welcome.', { d: 'Then: *ce qui a moins bien marché…* Say it before the other does.' }),
      mute('**J’ai progressé** à l’oral.', 'My spoken French has improved.', { d: '*Progresser, faire des progrès*. Not *améliorer* alone: one improves something.' }),
      m2('**Il me manque** du temps pour les devis.', 'I don’t have enough time for the quotes.', { d: '*Il me manque*: a need, and not a complaint.' }),
    ),
  ),

  ex('annee', {
    kind: 'type', title: 'Trois saisons plus tôt', how: 'An interview looks back, and then forward. Choose the tense.',
    items: [
      { q: 'En mai, j’___ mon premier devis.', verb: 'envoyer', answers: ['ai envoyé'], why: 'In May, it is done: passé composé. *J’**ai envoyé***.' },
      { q: 'Au début, je ne ___ personne.', verb: 'connaître', answers: ['connaissais'], why: 'A state, in the past, that lasted: imparfait.' },
      { q: 'L’an prochain, je ___ plus de devis.', verb: 'faire', answers: ['ferai', 'vais faire'], why: 'The future: *je ferai*, or *je vais faire*.' },
      { q: 'Depuis avril, je ___ les hôtels.', verb: 'suivre', answers: ['suis'], why: '*Depuis* + the present: she still does it. *Je suis*, from *suivre*, looks like *être*.' },
      { q: 'D’ici juin, j’___ tout le monde.', verb: 'former', answers: ['aurai formé'], why: '*D’ici juin*: it will be done by then. *J’**aurai formé***, the futur antérieur.' },
    ],
  }),

  fresque('neige', 'neige', { fr: 'Ce qu’ils veulent', en: 'Tomorrow, it is their turn. Behind each window, somebody is rehearsing their sentence. Touch a light.' }, {
    hint: 'And on the other side of the lamp post',
    left: [
      sp(48, 74, f('J’aimerais travailler à quatre-vingts pour cent.', 'I’d like to work four days a week.', { d: '*Travailler à 80 %*, or *à temps partiel*. She says it to the mirror, for the ninth time.' })),
      sp(222, 78, m('Un chariot neuf, ça me changerait la vie.', 'A new trolley would change my life.', { d: 'A small thing, a precise one, and good reasons: his back.' })),
      sp(60, 170, m2('Vous me gardez, après mon alternance ?', 'Will you keep me on after my work-study contract?', { d: '*Garder*: to keep. It is the first time that Théo says *vous*. He is practising on the plant.' })),
      sp(204, 172, f2('Je souhaite passer en CDI.', 'I’d like to move to a permanent contract.', { read: 'Je souhaite passer en cé-dé-i.', d: '*Je souhaite* is better than *je veux*, and firmer than *j’aimerais*.' })),
      sp(176, 226, mute('Tu restes à Lyon, finalement ?', 'So you’re staying in Lyon after all?', { d: 'He had only come for a week, in February. Of last year.' })),
    ],
    right: [
      sp(60, 74, m('Je voudrais former un apprenti.', 'I’d like to train an apprentice.', { d: '*Un apprenti* learns a craft in a firm and at school. Karim talks about it to his lamp.' })),
      sp(224, 86, f2('Je demande une assistante. J’ai fait le bon.', 'I’m asking for an assistant. I’ve filled in the form.', { d: 'In three copies, one of them pink.' })),
      sp(56, 170, mute('Je voudrais partir à 16 h le mercredi.', 'I’d like to leave at 4 p.m. on Wednesdays.', { d: 'On Wednesdays, many French schools close at noon. His daughter plays the drums.' })),
      sp(222, 178, f2('Moi ? Je ne demande rien. J’attends juin.', 'Me? I’m not asking for anything. I’m waiting for June.', { d: 'And she smiles. Why June?' })),
    ],
  }),

  lesson('objectifs', 'Des objectifs qu’on peut toucher',
    strip('drapeaux'),
    p('An objective is a flag in the snow: one sees it, and there is a date on it.'),
    said(
      f2('**D’ici mars**, vous formez deux collègues.', 'By March, you’ll train two colleagues.', { d: '***D’ici** mars*: at the latest. *En mars*: during that month.' }),
      f('**Je m’engage à** répondre en un jour.', 'I commit to answering within a day.', { d: '*S’engager **à*** + infinitive: a promise with a tie on.' }),
      mute('**Pour y arriver**, il me faut un logiciel.', 'To get there, I need software.', { d: '*Y arriver*: to manage it. An objective without means is a wish.' }),
      f2('**On fait le point** en juin.', 'We’ll take stock in June.', { d: '*Faire le point*: sailors did it first, to know where they were.' }),
    ),
  ),

  ex('objectifs', {
    kind: 'order', title: 'Trois drapeaux', how: 'A verb, a figure, a date.',
    items: [
      { words: ['D’ici juin,', 'je traite', 'dix devis.'], en: 'By June, I will deal with ten quotes.', why: '*Traiter un devis, un dossier*: to deal with it.' },
      { words: ['Je m’engage', 'à relancer', 'chaque client.'], en: 'I commit to chasing every customer.', why: '*S’engager **à** relancer*.' },
      { words: ['Pour cela,', 'il me faudrait', 'une formation.'], en: 'For that, I would need some training.', why: '*Il me faudrait*: I need, said gently.' },
      { words: ['On en reparle', 'dans', 'trois mois ?'], en: 'Shall we talk about it again in three months?', why: '*Dans trois mois*: three months from now.' },
    ],
  }),

  paper('paie', {
    look: 'paie', head: 'Priya’s pay slip, in January. The figures are invented, the headings are real ones.', hint: 'Touch a line. Nobody has ever understood it all at once.',
    parts: [
      { cls: 'top', h: 'Bulletin de paie', items: [{ fr: 'Lampes Verrier · Priya Nair, assistante commerciale' }] },
      { items: [
        { fr: 'Salaire brut : 2 283,00 €', en: 'Gross salary.', means: '*Brut*: before anything is taken off. It is the figure of contracts and adverts.' },
        { fr: 'Cotisations salariales : − 503,00 €', en: 'Employee contributions.', means: 'The pension above all, and *la CSG*, mostly for health. *Cotiser*: to pay one’s share. The firm pays its own, on top.' },
        { fr: 'Titres-restaurant : − 72,00 €', en: 'Meal vouchers.', means: 'Her share: the firm pays the rest. Not every firm gives them.' },
        { fr: 'Transport, remboursé : + 35,00 €', en: 'Travel, refunded.', means: 'As a rule, the employer refunds at least half of the pass.' },
      ] },
      { items: [
        { fr: 'Net avant impôt : 1 743,00 €', en: 'Net, before income tax.', means: '*Net*: what is left. When somebody says « je gagne tant », it is often this figure.' },
        { fr: 'Impôt à la source : − 41,00 €', en: 'Income tax, taken at source.', means: 'Since 2019, the tax goes before one has seen the money.' },
      ] },
      { cls: 'total', items: [{ fr: 'Net payé : 1 702,00 €', en: 'Net pay.', means: 'It arrives on the 28th. One keeps this sheet all one’s life: it proves the pension.' }] },
      { items: [{ fr: 'Congés : 2,5 jours par mois travaillé', en: 'Leave: 2.5 days for each month worked.', means: 'That is five weeks a year, by law. *Les RTT*, when there are any, come on top.' }] },
    ],
  }),

  ex('paie', {
    kind: 'match', title: 'Ligne par ligne', how: 'Six months later, she explains it to Théo. Join each word to its sense.', start: 'Begin on the left, with a word of the pay slip.', wide: true,
    pairs: [
      { left: 'le brut', right: 'avant les cotisations', why: 'The big figure, the one in the advert.' },
      { left: 'le net', right: 'ce qui arrive à la banque', why: 'Or nearly: *net payé*, after the tax.' },
      { left: 'une cotisation', right: 'ma part pour la santé et la retraite', why: '*La retraite*: the pension, and the years that go with it.' },
      { left: 'une prime', right: 'une somme en plus', why: '*Une prime de fin d’année*. *Le treizième mois* is a sort of *prime*.' },
      { left: 'les congés payés', right: 'cinq semaines, en France', why: 'Since 1936 there have been *congés payés*: two weeks, then. In 1982, five.' },
    ],
  }),

  lesson('demander', 'Demander une augmentation',
    strip('balance'),
    said(
      f('**J’aimerais parler de** ma rémunération.', 'I’d like to talk about my pay.', { d: '*La rémunération*: the salary, and all that goes with it. A big word that helps one keep calm.' }),
      f('**Compte tenu de** ces résultats, je vise 2 450 euros brut.', 'In view of these results, I’m aiming for 2,450 euros gross.', { read: 'Compte tenu de ces résultats, je vise deux mille quatre cent cinquante euros brut.', d: 'A figure, then a full stop. The hardest thing is the silence after it.' }),
      f2('**Je ne peux pas vous le promettre.**', 'I can’t promise you that.', { d: 'It is not a no. Ask: *qu’est-ce qui serait possible ?*' }),
      mute('**À défaut**, je souhaiterais une formation.', 'Failing that, I would like some training.', { d: '*À défaut*: if it cannot be done. Always have a second wish in your pocket.' }),
      m('**Quand est-ce qu’on en reparle ?**', 'When can we talk about it again?', { d: 'And one takes out one’s diary, there and then.' }),
    ),
  ),

  ex('demander', {
    kind: 'choose', title: 'Le silence', how: 'You are facing Hélène. What helps you?',
    items: [
      { q: 'To begin.', options: [{ text: 'Je voudrais être payée comme Karim.', why: 'One never compares oneself. Besides, how do you know?' }, { text: 'J’aimerais faire le point sur mon salaire.', ok: true, why: 'Calm, clear, and it is what the meeting is for.' }, { text: 'Désolée, c’est pour l’argent…', why: 'One does not apologise for working.' }] },
      { q: 'To give a reason.', options: [{ text: 'Mon loyer a augmenté.', why: 'True, and sad. But it is not the work.' }, { text: 'Tout le monde le demande.', why: 'Then the answer will be the same for all.' }, { text: 'J’ai ouvert dix comptes cette année.', ok: true, why: 'A fact, and it has a price.' }] },
      { q: 'She says nothing.', options: [{ text: 'Vous attendez, vous aussi.', ok: true, why: 'Seven seconds. Look at the snow.' }, { text: 'Ou un peu moins, si vous voulez…', why: 'You have just bargained against yourself.' }, { text: 'Bon, laissez tomber.', why: 'After three weeks in front of the mirror?' }] },
      { q: 'She says: « Pas cette année. »', options: [{ text: 'D’accord. À quelle condition, en juin ?', ok: true, why: 'A no with a date becomes an objective.' }, { text: 'Alors, je démissionne.', why: 'Only if there is a letter in your bag. And even then, tomorrow.' }, { text: 'C’est injuste !', why: 'One may think so, down on the pavement, with Karim.' }] },
    ],
  }),

  tableau('marches', 'marches', { fr: 'Les marches', en: 'To learn, in France, there are many doors, and many initials. Six steps, and six people who climb. Touch a light.' }, [
    sp(28, 273, mute('Théo est suivi par un tuteur.', 'Théo has a mentor to guide him.', { d: '*Un tuteur* watches over a trainee. It is also the stick that holds up a young tree.' })),
    sp(76, 246, f2('J’ai demandé une formation d’une semaine.', 'I’ve asked for a week’s training.', { d: '***Une** formation*: a course. One *follows* it: *suivre une formation*.' })),
    sp(124, 214, f('J’ai de l’argent sur mon CPF.', 'I have money in my training account.', { read: 'J’ai de l’argent sur mon cé-pé-effe.', d: '*Compte personnel de formation*: each person who works has one, and chooses.' })),
    sp(171, 184, m('Je fais un bilan de compétences.', 'I’m doing a skills assessment.', { d: 'Some hours with an adviser, to know what one can do, and what one would like to do.' })),
    sp(218, 152, m('J’ai eu mon diplôme grâce à la VAE.', 'I got my diploma through my experience.', { read: 'J’ai eu mon diplôme grâce à la vé-a-eu.', d: '*Validation des acquis de l’expérience*: the years of work become a diploma. Karim is very proud of his.' })),
    sp(266, 122, mute('Vue d’en haut, la neige est belle.', 'Seen from above, the snow is beautiful.', { d: '*Une promotion*: in French too, one goes up. *Monter en grade*. In a shop, *une promotion* is a reduced price.' })),
  ]),

  ex('former', {
    kind: 'fill', title: 'Apprendre encore', how: 'Awa has written to Hélène. Give her the words that are missing.',
    items: [
      { text: ['Je voudrais [suivre] une formation.', 'Elle [dure] cinq jours.'], en: ['I would like to take a training course.', 'It lasts for five days.'], extra: ['passer'] },
      { text: ['Elle a [lieu] à Lyon, en mars.', 'Elle me serait très [utile].'], en: ['It takes place in Lyon, in March.', 'It would be very useful to me.'], extra: ['place'] },
      { text: ['Je pourrais [ensuite] former les autres.', 'Le [coût] est pris en charge.'], en: ['I could then train the others.', 'The cost is covered.'], extra: ['goût'] },
    ],
  }),

  lesson('retour', 'Une boule de neige ou un thé chaud',
    strip('boule'),
    p('*Un retour*, or *un feedback*: one says the same thing, and it is not received in the same way.'),
    said(
      f2('**J’ai apprécié** votre calme, en décembre.', 'I appreciated your calmness in December.', { d: 'A real thing, with its date. *C’est bien* is worth nothing.' }),
      m('Tes messages sont clairs. **Un peu longs**, peut-être.', 'Your messages are clear. A little long, perhaps.', { d: 'About the messages, and not about you.' }),
      mute('**Tu gagnerais à** poser plus de questions.', 'You’d benefit from asking more questions.', { d: '*Gagner **à*** + infinitive: advice that does not sting.' }),
      f('**Je l’entends.** Tu as un exemple ?', 'I hear you. Do you have an example?', { d: 'To receive it: one breathes, one asks, one does not plead.' }),
    ),
  ),

  ex('retour', {
    kind: 'sort', title: 'Sur le travail ou sur la personne ?', how: 'One helps, the other hurts. Sort them.', trays: ['About the work', 'About the person'], fr: true,
    cards: [
      { front: 'Il manque une date dans ton devis.', back: 'There’s a date missing in your quote.', tray: 0, why: 'One sees it, and one can put it right.' },
      { front: 'Tu n’es pas sérieux.', back: 'You’re not reliable.', tray: 1, why: '*Tu es…*: the whole person has been judged, in four words.' },
      { front: 'Trois appels sont restés sans réponse.', back: 'Three calls were left unanswered.', tray: 0, why: 'Counted, and there is no *tu*.' },
      { front: 'Tu es toujours dans la lune.', back: 'You always have your head in the clouds.', tray: 1, why: '*Toujours* and *jamais* are snowballs.' },
      { front: 'Ta présentation gagnerait à être plus courte.', back: 'Your presentation would be better if it were shorter.', tray: 0, why: 'It says what to do.' },
      { front: 'Avec toi, c’est compliqué.', back: 'With you, everything is complicated.', tray: 1, why: 'What is one supposed to do with that?' },
    ],
  }),

  scene('idee', {
    art: 'idee', fr: 'Louer la lumière', en: 'Renting light',
    story: [
      ['La nuit est tombée. Priya se lève et prend un feutre.', 'Night has fallen. Priya gets up and takes a marker.'],
    ],
    lines: [
      l('priya', 'En décembre, on a prêté nos lampes. Si on les louait ?', 'In December, we lent our lamps. What if we rented them out?', 'talk'),
      l('helene', 'À qui ?', 'To whom?', 'calm'),
      l('priya', 'Aux fêtes, aux théâtres, aux mariages.', 'To festivals, theatres, weddings.', 'smile'),
      l('helene', 'Écrivez-moi une page. Une seule.', 'Write me a page. Just one.', 'smirk'),
      l('helene', 'Et pour le salaire, c’est oui.', 'And as for your pay, it’s a yes.', 'smile'),
    ],
  }),

  write('ecrire', 'Votre année en quatre phrases', 'Before your next interview, or for yourself alone: what have you done, what did you learn, what do you want?', {
    key: 'bilan-annee',
    lines: [{ ask: 'Ce que j’ai fait', ph: 'Cette année, j’ai…' }, { ask: 'Ma fierté', ph: 'Je suis fier, fière de…' }, { ask: 'À améliorer', ph: 'Je gagnerais à…' }, { ask: 'Ma demande', ph: 'J’aimerais…' }],
    model: [
      ['Cette année, j’ai ouvert dix nouveaux comptes.', 'This year, I opened ten new accounts.'],
      ['Je suis fière de la soirée du 8 décembre.', 'I am proud of the evening of the 8th of December.'],
      ['Je gagnerais à demander de l’aide plus tôt.', 'I would benefit from asking for help sooner.'],
      ['J’aimerais suivre une formation, et créer un service de location.', 'I would like to take a course, and to create a rental service.'],
    ],
    tip: 'Keep this page. In a year, you will not believe how small the letters were.',
  }),

  game('balance', 'La balance', 'On your side, your arguments. On the other, the money of the firm. Choose what weighs.', 6, {
    rounds: [
      { ...mute('J’ai apporté dix nouveaux clients.', 'I brought in ten new customers.'), q: 'Vous commencez.', qen: 'You begin.', options: ['Je suis très gentille.', 'J’ai apporté dix nouveaux clients.', 'J’habite loin.'], ok: 1, why: 'A figure weighs more than an adjective.' },
      { ...mute('J’ai repris les hôtels en plus de mon poste.', 'I took on the hotels on top of my job.'), q: 'Et votre travail a changé ?', qen: 'And has your work changed?', options: ['Oui, je suis fatiguée.', 'Un peu.', 'J’ai repris les hôtels en plus de mon poste.'], ok: 2, why: '*En plus de*: on top of. More work, more weight.' },
      { ...mute('Je vise 2 450 euros brut.', 'I’m aiming for 2,450 euros gross.'), q: 'Vous pensiez à combien ?', qen: 'How much did you have in mind?', options: ['Je vise 2 450 euros brut.', 'Comme vous voulez.', 'Le plus possible.'], ok: 0, why: '*Je vise*: I aim. One figure, and a full stop.' },
      { ...mute('Je comprends. Et la moitié tout de suite ?', 'I understand. What about half of it straight away?'), q: 'C’est beaucoup, cette année.', qen: 'It’s a lot, this year.', options: ['Tant pis.', 'Je comprends. Et la moitié tout de suite ?', 'Vous avez une belle voiture, pourtant.'], ok: 1, why: 'One moves forward by one step, and one does not sit down.' },
      { ...mute('Une formation me ferait gagner du temps.', 'Training would save me time.'), q: 'Et à part l’argent ?', qen: 'And apart from money?', options: ['Rien.', 'Une nouvelle chaise pour Théo.', 'Une formation me ferait gagner du temps.'], ok: 2, why: '*À part*: apart from. The second wish was in the pocket.' },
      { ...mute('Merci. Je vous l’envoie par écrit ce soir.', 'Thank you. I’ll send it to you in writing tonight.'), q: 'Entendu. On fait comme ça.', qen: 'Agreed. Let’s do that.', options: ['Merci. Je vous l’envoie par écrit ce soir.', 'C’est tout ?', 'Super, bisous !'], ok: 0, why: 'A yes that is not written melts like snow.' },
    ],
  }),
  end,
);
