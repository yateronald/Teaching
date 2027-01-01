// 4. Le premier jour: a badge that is wrong, a desk without a chair, and the smallest question of the language: tu or vous?
import { chapter, end, ex, f, f2, fresque, game, l, lesson, m, m2, mute, p, paper, plate, said, scene, sp, strip, tableau } from './make';

export const C04 = chapter('arrivee',
  plate('Un lundi d’avril, 8 h 55. Les cerisiers de la cour sont en fleur, et Priya a cinq minutes d’avance.', 'A Monday in April, five to nine. The cherry trees of the yard are in blossom, and Priya is five minutes early.'),

  scene('badge', {
    art: 'badge', fr: 'Visiteur', en: 'Visitor',
    story: [
      ['À l’accueil, l’imprimante fume un peu.', 'At reception, the printer is smoking a little.'],
      ['Madame Mbarga ne la regarde même plus.', 'Ms Mbarga does not even look at it any more.'],
    ],
    lines: [
      l('odette', 'Bienvenue ! Voici votre badge.', 'Welcome! Here’s your badge.', 'smile'),
      l('priya', 'Merci. Il y a écrit « Visiteur ».', 'Thank you. It says “Visitor”.', 'worry'),
      l('odette', 'L’imprimante est en panne. C’est provisoire.', 'The printer has broken down. It’s temporary.', 'calm'),
      l('theo', 'Moi, le provisoire a duré six mois.', 'For me, temporary lasted six months.', 'smirk'),
      l('theo', 'Théo, l’alternant. On se tutoie ?', 'I’m Théo, on the work-study contract. Shall we say “tu”?', 'smile'),
      l('priya', 'Volontiers. Moi, c’est Priya.', 'Gladly. I’m Priya.', 'smile'),
    ],
  }),

  lesson('presenter', 'Dire qui l’on est',
    strip('tour4'),
    p('Twelve hands to shake before ten o’clock. One sentence is enough each time.'),
    said(
      f('Je suis la **nouvelle** assistante commerciale.', 'I’m the new sales assistant.', { d: 'Everybody will ask. Say your job, not your diploma.' }),
      f('Je **remplace** qui ? Personne, c’est une création de poste.', 'Who am I replacing? Nobody, it’s a new position.', { d: '*Une création de poste*: the job did not exist before you.' }),
      m('Enchanté. Moi, c’est Karim, de l’atelier.', 'Nice to meet you. I’m Karim, from the workshop.', { d: '*Moi, c’est…* is friendlier than *Je m’appelle…*' }),
      mute('Pardon, je n’ai pas bien **retenu** votre prénom.', 'Sorry, I didn’t quite catch your first name.', { d: 'You are allowed to say it, on the first day. On the fortieth, it is harder.' }),
    ),
  ),

  ex('presenter', {
    kind: 'choose', title: 'Douze mains à serrer', how: 'They come towards you one after the other. What do you answer?',
    items: [
      { q: '« Bonjour, Bruno. Je m’occupe du stock. »', fr: true, options: [{ text: 'Enchantée. Moi, c’est Priya.', ok: true, why: 'He gives his first name; so do you. A man writes *enchanté*, a woman *enchantée*: they sound the same.' }, { text: 'Et alors ?', why: '“So what?” It is a little early for enemies.' }, { text: 'Moi aussi.', why: 'You are not in charge of the stock, and you are not called Bruno.' }] },
      { q: '« Tu remplaces quelqu’un ? »', fr: true, options: [{ text: 'Oui, je suis en vacances.', why: 'If only! *Remplacer*: to take somebody’s place.' }, { text: 'Non, le poste est nouveau.', ok: true, why: 'Like you! One also says: *C’est une création de poste.*' }, { text: 'Non, je suis en retard.', why: 'You were five minutes early.' }] },
      { q: '« On se tutoie ? »', fr: true, options: [{ text: 'Volontiers !', ok: true, why: '*Se tutoyer*: to say *tu* to each other. Between colleagues, one nearly always says yes.' }, { text: 'Non merci.', why: 'It would be colder than the month of March.' }, { text: 'On se connaît ?', why: 'It sounds like a reproach.' }] },
      { q: 'You have forgotten a name.', fr: true, options: [{ text: 'Ton prénom, déjà ?', ok: true, why: '*Déjà*, at the end: you knew it a minute ago. With *vous*: *Votre prénom, déjà ?*' }, { text: 'C’est quoi, ton nom ?', why: 'It sounds like a policeman, and not a nice one.' }, { text: 'Hé, vous !', why: 'No.' }] },
    ],
  }),

  fresque('maison', 'maison', { fr: 'Qui fait quoi ?', en: 'The firm, cut open like a cake. Touch a light: they tell you what they do all day.' }, {
    hint: 'And on the other side of the stairs',
    left: [
      sp(104, 52, f2('Je suis à la compta. C’est moi qui paie tout le monde.', 'I’m in accounts. I’m the one who pays everybody.', { d: '*La compta*: *la comptabilité*. *C’est moi qui paie*: the verb follows *moi*, so *je*.' })),
      sp(226, 52, f2('Je dirige la maison depuis quinze ans.', 'I’ve been running the firm for fifteen years.', { d: '*La maison*: many family firms say it. *Diriger*: to run.' })),
      sp(74, 182, m('Je suis responsable de l’atelier.', 'I’m in charge of the workshop.', { d: '*Responsable **de*** + a place, a team, a budget.' })),
      sp(226, 182, m('Je gère le stock. Rien ne sort sans moi.', 'I manage the stock. Nothing leaves without me.', { d: '*Gérer* takes no preposition: *gérer le stock*.' })),
    ],
    right: [
      sp(86, 50, f('Je suis chargée des clients étrangers.', 'I’m responsible for the foreign customers.', { d: '*Être chargé **de***: somebody has given you this to do.' })),
      sp(208, 50, f('Je m’occupe du site et des photos.', 'I look after the website and the photos.', { d: '*S’occuper **de***: the most useful of all, for a job, a child or a plant.' })),
      sp(40, 182, f2('Je suis à l’accueil. Je sais tout.', 'I’m at reception. I know everything.', { d: '*Être à l’accueil, à l’atelier, à la compta*: one says where, and everybody knows what.' })),
      sp(226, 182, m2('Je fais un peu de tout. Surtout les cartons.', 'I do a bit of everything. Mostly the boxes.', { d: '*Un peu de tout*: a bit of everything.' })),
    ],
  }),

  lesson('charge', 'De, avec, pour',
    strip('charge'),
    p('Behind the verb of a job, there is nearly always a small word. It does not translate: it is learnt with the verb.'),
    said(
      f('Je m’occupe **des** commandes, et **du** courrier.', 'I deal with the orders, and with the mail.', { d: '*De + les = des*, *de + le = du*. It is where everybody stumbles.' }),
      mute('Elle est chargée **de** répondre aux clients.', 'Her job is to answer the customers.', { d: '*Chargée de* + a noun, or an infinitive.' }),
      mute('Je travaille **avec** Solène, mais je dépends **de** madame Verrier.', 'I work with Solène, but I report to Ms Verrier.', { d: '*Dépendre de quelqu’un*: she is your boss.' }),
      mute('Il travaille **chez** Verrier, **dans** l’industrie du verre.', 'He works at Verrier, in the glass industry.', { d: '*Chez* + the name of a firm; *dans* + a sector.' }),
    ),
  ),

  ex('charge', {
    kind: 'fill', title: 'Le petit mot derrière', how: 'Théo has carried the small words in his boxes, and dropped them. Put them back.',
    items: [
      { text: ['Solène s’occupe [des] factures.', 'Karim est responsable [de] l’atelier depuis vingt ans.', 'Lin est chargée [du] site internet.'], en: ['Solène deals with the invoices.', 'Karim has been in charge of the workshop for twenty years.', 'Lin is responsible for the website.'], extra: ['au'] },
      { text: ['Bruno travaille [chez] Verrier, [dans] le bâtiment du fond.', 'Priya dépend [de] madame Verrier et travaille [avec] tout le monde.'], en: ['Bruno works at Verrier, in the building at the back.', 'Priya reports to Ms Verrier and works with everybody.'], extra: ['sur'] },
    ],
  }),

  lesson('distance', 'Tu ou vous ?',
    strip('distance'),
    p('In doubt, *vous*, and wait to be asked. In Québec, *tu* comes much sooner.'),
    said(
      m2('**On peut se tutoyer**, si tu veux.', 'We can say “tu”, if you like.', { d: 'The one who has been there longer usually offers it.' }),
      m('Ici, **tout le monde se tutoie**.', 'Here, everybody says “tu”.', { d: 'A sentence to listen for on the first morning.' }),
      f('Je préfère qu’on **se vouvoie**.', 'I’d rather we said “vous”.', { d: 'It is a right, and not an insult.' }),
      f2('Hélène, **vous** auriez un moment ?', 'Hélène, do you have a moment?', { d: 'First name and *vous*: half way, and very common.' }),
    ),
  ),

  ex('registre', {
    kind: 'cross', title: 'La bonne distance', how: 'Who is speaking to whom? Cross out what does not fit.',
    items: [
      'À Théo : [Tu viens|Vous venez|He said *On se tutoie ?* this morning. Going back to *vous* would hurt him.] déjeuner ?',
      'À Hélène : [Vous avez|Tu as|She has not offered *tu*. One waits.] cinq minutes ?',
      'À Karim et Bruno : [Vous descendez|Tu descends|They are two: *vous*, even with one’s best friends.] à l’atelier ?',
      'À un client : Je [vous rappelle|te rappelle|With a customer, *vous*, whatever his age and yours.] demain.',
      'À Odette : [Entrez, je vous en prie|Entre, je t’en prie|Everybody says *vous* to Odette, even Hélène.] !',
      'À Lin, qui te tutoie : [Assieds-toi|Asseyez-vous|If she says *tu* to you, it is your turn to do the same.] là.',
    ],
  }),

  scene('place', {
    art: 'place', fr: 'Le bon de commande', en: 'The purchase order',
    story: [
      ['Au premier étage, le bureau de Priya est prêt : un écran, une lampe, une plante.', 'On the first floor, Priya’s desk is ready: a screen, a lamp, a plant.'],
      ['Il manque une chose.', 'One thing is missing.'],
    ],
    lines: [
      l('priya', 'Excusez-moi, je n’ai pas de chaise.', 'Excuse me, I haven’t got a chair.', 'worry'),
      l('solene', 'Pour une chaise, il faut un bon de commande.', 'For a chair, you need a purchase order.', 'stern'),
      l('priya', 'D’accord. Et je m’assieds où, pour le remplir ?', 'All right. And where do I sit to fill it in?', 'calm'),
      l('solene', 'Prenez la mienne. Cinq minutes.', 'Take mine. Five minutes.', 'smirk'),
    ],
  }),

  ex('questions', {
    kind: 'order', title: 'Les questions du premier jour', how: 'Put them in order, before somebody goes to lunch.',
    items: [
      { words: ['Où', 'se trouve', 'la salle de pause ?'], en: 'Where is the break room?', why: '*Se trouver*: to be somewhere. More careful than *C’est où ?*' },
      { words: ['À qui', 'dois-je m’adresser', 'pour le badge ?'], en: 'Who should I ask about the badge?', why: '*S’adresser **à*** quelqu’un: the *à* goes first.' },
      { words: ['Vous pourriez', 'me montrer', 'comment on fait ?'], en: 'Could you show me how to do it?', why: '*Vous pourriez*, the conditional: the most useful politeness of the first week.' },
      { words: ['À quelle heure', 'est-ce que', 'vous déjeunez ?'], en: 'What time do you have lunch?', why: 'And with a little luck, the answer is: *Viens avec nous !*' },
    ],
  }),

  tableau('dessus', 'dessus', { fr: 'Votre bureau, vu du plafond', en: 'Everything on it has a name. Touch the lights before Théo borrows the things.' }, [
    sp(66, 82, mute('une agrafeuse', 'a stapler', { d: '*On agrafe deux feuilles.* And one always looks for *les agrafes*.' })),
    sp(258, 62, mute('une multiprise', 'a power strip', { d: '*Une prise*: a socket. Nobody ever has enough of them.' })),
    sp(258, 194, mute('un chargeur', 'a charger', { d: '*Tu aurais un chargeur ?*: the most frequent sentence in any office.' })),
    sp(56, 176, mute('un classeur', 'a binder', { d: 'From *classer*, to file. It is also the name of the last chapter of this book.' })),
    sp(130, 196, mute('un bloc-notes', 'a notepad', { d: 'In meetings, it looks serious even when one is drawing.' })),
    sp(206, 178, mute('un pense-bête', 'a reminder note', { d: 'From *penser* and *bête*: the note that remembers for you.' })),
    sp(154, 48, mute('un écran', 'a screen', { d: 'And under it, *le clavier*, the keyboard, and *la souris*, the mouse.' })),
  ]),

  ex('objets', {
    kind: 'match', title: 'Qui sert à quoi ?', how: 'Tie each thing to the sentence that calls for it.', start: 'Begin on the left, with the thing.', wide: true,
    pairs: [
      { left: 'l’agrafeuse', right: 'Trois feuilles, et elles s’envolent.', why: '*Agrafer*: to staple.' },
      { left: 'le chargeur', right: 'Je n’ai plus que deux pour cent.', why: 'Two per cent of battery: *la batterie*.' },
      { left: 'le classeur', right: 'On garde les factures dix ans.', why: 'Ten years is indeed the rule for the books of a firm.' },
      { left: 'le pense-bête', right: 'Rappeler Solène !!', why: 'Two words, two exclamation marks, and it stays on the screen until June.' },
      { left: 'la multiprise', right: 'Une prise, et on est quatre.', why: '*Une prise*: a socket.' },
    ],
  }),

  paper('livret', {
    look: 'fiche', head: 'What one is given on the first day', hint: 'Touch a line. What it says, and what one asks nobody.',
    parts: [
      { cls: 'top', items: [{ fr: 'Livret d’accueil' }, { fr: 'Lampes Verrier' }] },
      { h: 'Les horaires', items: [
        { fr: '9 h – 17 h, une heure de pause le midi', en: '9 to 5, with an hour for lunch.', means: 'Thirty-five hours a week. People arrive between ten to and five past, and say hello to everyone.' },
      ] },
      { h: 'Les papiers', items: [
        { fr: 'RIB et carte Vitale à remettre à la comptabilité', en: 'Bank details and health card to be given to accounts.', means: '*Remettre*: to hand over. *La carte Vitale*: the green card of the French health system.' },
        { fr: 'Mutuelle : dossier à rendre avant le 15', en: 'Extra health cover: file due by the 15th.', means: 'The firm pays half of it, at least. If you already have cover through your partner, ask: one can sometimes say no.' },
      ] },
      { h: 'Les absences', items: [
        { fr: 'Maladie : prévenir le matin même, arrêt sous 48 heures', en: 'Illness: warn us the same morning, sick note within 48 hours.', means: '*Un arrêt de travail* is signed by the doctor. *Être en arrêt*: to be off sick.' },
        { fr: 'Congés : à poser un mois à l’avance', en: 'Holidays: ask one month ahead.', means: '*Poser des congés*: to put your days down on the calendar. The notice changes from one firm to another.' },
      ] },
      { h: 'Votre référente', items: [
        { fr: 'Solène Le Goff, poste 12', en: 'Solène Le Goff, extension 12.', means: '*Un poste* is a job, but also the number of a telephone inside the firm. *La référente*: the one you may ask everything.' },
      ] },
    ],
  }),

  ex('livret', {
    kind: 'spot', title: 'Vrai ou presque', how: 'Théo tells Priya how the house works. Four of his words are wrong: he has not read the booklet.',
    text: [
      'On travaille [trente-neuf=>trente-cinq|Nine to five, less an hour: thirty-five hours a week.] heures par semaine.',
      'Le midi, on a une (heure|The booklet says so: *une heure de pause*.) de pause.',
      'Pour la mutuelle, tu rends ton (dossier|Yes: before the 15th.) avant le [30=>15|*Avant le 15*. After that, it is Solène who comes to find you.].',
      'Si tu es malade, tu préviens [le lendemain=>le matin même|*Le matin même*: the same morning.], et tu envoies ton (arrêt|*Un arrêt de travail*, signed by the doctor.) sous 48 heures.',
      'Les congés, ça se pose un mois [après=>à l’avance|After would be a surprise for everybody.].',
    ],
    mistakes: 4, miss: 'No, that one is right: it is written in the booklet.',
  }),

  scene('midi', {
    art: 'midi', fr: 'Sous le cerisier', en: 'Under the cherry tree',
    story: [
      ['À midi, on déjeune dehors.', 'At noon, everybody has lunch outside.'],
      ['Priya cherche ses mots, surtout les petits.', 'Priya is looking for her words, above all for the small ones.'],
    ],
    lines: [
      l('priya', 'Et vous… tu… pardon. Tu es là depuis longtemps ?', 'And have you… sorry. Have you been here long?', 'worry'),
      l('karim', 'Vingt ans. Et ici, on se dit « tu ». Sauf à Odette et à Hélène.', 'Twenty years. And here, we say “tu”. Except to Odette and Hélène.', 'smile'),
      l('theo', 'Moi, Hélène, je l’ai tutoyée le premier jour.', 'I said “tu” to Hélène on my first day.', 'smirk'),
      l('priya', 'Et alors ?', 'And?', 'oh'),
      l('theo', 'Elle m’a répondu « vous ». J’ai eu froid jusqu’au soir.', 'She answered with “vous”. I was cold until the evening.', 'oh'),
    ],
  }),

  ex('vous', {
    kind: 'type', title: 'Dites-le à Hélène', how: 'Between brackets, what you say to Théo. Say it to Hélène, with *vous*.',
    items: [
      { q: 'Vous ___ cinq minutes ?', verb: 'tu as', answers: ['avez', 'auriez'], why: '*Vous avez*. Even better: *Vous auriez…?*' },
      { q: 'Vous ___ une pause ?', verb: 'tu fais', answers: ['faites'], why: 'One of the three that do not end in *-ez*: *vous faites, vous dites, vous êtes*.' },
      { q: 'Vous ___ signer là ?', verb: 'tu peux', answers: ['pouvez', 'pourriez'], why: '*Vous pouvez*, or *vous pourriez*, which is softer still.' },
      { q: '___-moi si ça vous va.', verb: 'dis-moi', answers: ['Dites', 'dites'], why: '*Dites-moi*: not *disez*, which does not exist.' },
      { q: '___-vous, je vous en prie.', verb: 'assieds-toi', answers: ['Asseyez', 'asseyez', 'Assoyez', 'assoyez'], why: '*Asseyez-vous*. *Assoyez-vous* is also heard, above all in Québec.' },
      { q: 'Ne vous ___ pas.', verb: 'ne t’inquiète pas', answers: ['inquiétez'], why: 'The accent turns round: *inquiète*, but *inquiétez*.' },
    ],
  }),

  game('portes', 'Six portes', 'Behind each door, somebody. *Tu* or *vous*? Touch the right sentence, and the light over the door comes on.', 6, {
    rounds: [
      { who: 'theo', tag: 'Théo. This morning, he offered you *tu*.', ...mute('Tu déjeunes où, aujourd’hui ?', 'Where are you having lunch today?'), q: '', options: ['Tu déjeunes où, aujourd’hui ?', 'Où déjeunez-vous, monsieur ?', 'Vous déjeunez où, Théo ?'], ok: 0, why: 'He offered, you accepted: one does not go back.' },
      { who: 'helene', tag: 'Hélène Verrier, who runs the firm.', ...mute('Bonjour, vous auriez un moment ?', 'Good morning, would you have a moment?'), q: '', options: ['Salut, t’as une minute ?', 'Hélène, tu as un moment ?', 'Bonjour, vous auriez un moment ?'], ok: 2, why: 'She has offered nothing yet: *vous*, and a conditional on top.' },
      { who: 'karim', two: 'bruno', tag: 'Karim and Bruno, who both say *tu* to you.', ...mute('Vous prenez un café ?', 'Will you have a coffee?'), q: '', options: ['Tu prends un café ?', 'Vous prenez un café ?', 'Tu prenez un café ?'], ok: 1, why: 'Friends, yes, but two of them: *vous*.' },
      { who: 'vasseur', tag: 'A customer. He is not smiling.', ...mute('Je vous en prie, installez-vous.', 'Please, take a seat.'), q: '', options: ['Je vous en prie, installez-vous.', 'Installe-toi, je t’en prie.', 'Assieds-vous.'], ok: 0, why: 'With a customer, *vous*, from the first word to the last invoice.' },
      { who: 'odette', tag: 'Odette, who says *vous* to the whole world.', ...mute('Vous avez passé un bon week-end, Odette ?', 'Did you have a good weekend, Odette?'), q: '', options: ['T’as passé un bon week-end ?', 'Vous avez passé un bon week-end, Odette ?', 'Vous as passé un bon week-end ?'], ok: 1, why: 'First name and *vous*: warm, and one step away.' },
      { who: 'meera', tag: 'A screen: your cousin, in Montréal.', ...mute('Tu ne devineras jamais ce qu’il y a sur mon badge.', 'You’ll never guess what it says on my badge.'), q: '', options: ['Vous ne devinerez jamais, chère cousine.', 'Devinez ce qu’il y a sur mon badge.', 'Tu ne devineras jamais ce qu’il y a sur mon badge.'], ok: 2, why: 'Family is *tu*. Visitor!' },
    ],
  }),
  end,
);
