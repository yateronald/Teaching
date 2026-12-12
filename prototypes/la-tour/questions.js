/* La Tour (sample): the questions.
   Six floors. Each floor: 5 challenges (listening, reading, grammar, vocabulary, twist),
   a gate, and a second-chance gate. The right answer is always the first option here;
   the game shuffles them. Sample only: not the site's code. */
(function () {
  const b = (en, fr) => ({ en, fr });

  const LISTEN = b('Listen, then answer.', 'Écoutez, puis répondez.');
  const CHOOSE = b('Choose the right word.', 'Choisissez le bon mot.');

  window.LT_FLOORS = [
    /* ───────── Rez-de-chaussée · A1 ───────── */
    {
      level: 'A1',
      name: b('Ground floor', 'Rez-de-chaussée'),
      room: b('Reception', 'L’accueil'),
      time: 30,
      rate: 0.82,
      challenges: [
        {
          kind: 'mcq', skill: 'listening', prompt: b('Listen. How old is Thomas?', 'Écoutez. Quel âge a Thomas ?'),
          audio: 'Bonjour, je m’appelle Thomas. J’ai vingt-cinq ans et je suis canadien.',
          options: [b('25 years old', '25 ans'), b('20 years old', '20 ans'), b('35 years old', '35 ans'), b('22 years old', '22 ans')],
          explain: b('« vingt-cinq » = 25. In French you give your age with avoir: j’ai 25 ans.', '« vingt-cinq » = 25. En français, on donne son âge avec avoir : j’ai 25 ans.'),
        },
        {
          kind: 'mcq', skill: 'reading', prompt: b('Read the sign. When is the bakery closed?', 'Lisez le panneau. Quand la boulangerie est-elle fermée ?'),
          doc: { title: b('Sign', 'Panneau'), text: 'BOULANGERIE MARTIN\nOuvert du mardi au dimanche, de 7 h à 19 h.\nFermé le lundi.' },
          options: [b('On Monday', 'Le lundi'), b('On Sunday', 'Le dimanche'), b('On Tuesday', 'Le mardi'), b('Every evening after 5 p.m.', 'Tous les soirs après 17 h')],
          explain: b('« Fermé le lundi » = closed on Mondays.', '« Fermé le lundi » : la boulangerie ne travaille pas le lundi.'),
        },
        {
          kind: 'mcq', skill: 'grammar', prompt: CHOOSE, fr: 'Nous ___ deux enfants.',
          options: ['avons', 'sommes', 'avez', 'ont'],
          explain: b('avoir with nous: nous avons.', 'avoir avec nous : nous avons.'),
        },
        {
          kind: 'mcq', skill: 'vocabulary', prompt: b('What is this?', 'Qu’est-ce que c’est ?'), picture: '🍎',
          options: ['une pomme', 'une poire', 'une fraise', 'une orange'],
          explain: b('une pomme = an apple.', 'une pomme : le fruit rouge ou vert de l’image.'),
        },
        {
          kind: 'order', skill: 'grammar', twist: 'order', prompt: b('Put the words in order.', 'Remettez les mots dans l’ordre.'),
          words: ['Je', 'ne', 'parle', 'pas', 'anglais.'],
          tr: b('I don’t speak English.', 'Je ne parle pas anglais.'),
          explain: b('ne … pas goes around the verb: je ne parle pas.', 'ne … pas entoure le verbe : je ne parle pas.'),
        },
      ],
      gate: {
        kind: 'mcq', skill: 'listening', prompt: b('Listen. Where is the French class?', 'Écoutez. Où est le cours de français ?'),
        audio: 'Bonjour ! Le cours de français commence à dix heures, salle douze, au deuxième étage.',
        options: [b('Room 12, 2nd floor', 'Salle 12, au 2e étage'), b('Room 10, 2nd floor', 'Salle 10, au 2e étage'), b('Room 2, 12th floor', 'Salle 2, au 12e étage'), b('Room 12, ground floor', 'Salle 12, au rez-de-chaussée')],
        explain: b('« dix heures » is the time (10 o’clock); « salle douze » is the room.', '« dix heures », c’est l’heure ; « salle douze », c’est la salle.'),
      },
      backup: {
        kind: 'mcq', skill: 'reading', prompt: b('Read the message. What must Paul bring?', 'Lisez le message. Qu’est-ce que Paul doit apporter ?'),
        doc: { title: b('Message', 'Message'), text: 'Salut Paul !\nRendez-vous ce soir à 20 h devant le cinéma. Apporte les billets !\nMarie' },
        options: [b('The tickets', 'Les billets'), b('Some money', 'De l’argent'), b('Popcorn', 'Du pop-corn'), b('His friends', 'Ses amis')],
        explain: b('« Apporte les billets ! » = bring the tickets.', '« Apporte les billets ! » : c’est une demande de Marie.'),
      },
    },

    /* ───────── 1er étage · A2 ───────── */
    {
      level: 'A2',
      name: b('1st floor', '1er étage'),
      room: b('The neighbourhood', 'Le quartier'),
      time: 30,
      rate: 0.9,
      challenges: [
        {
          kind: 'mcq', skill: 'listening', prompt: b('Listen to the announcement. What should customers do?', 'Écoutez l’annonce. Que doivent faire les clients ?'),
          audio: 'Mesdames et messieurs, le magasin fermera dans quinze minutes. Merci de vous diriger vers les caisses.',
          options: [b('Go to the checkouts: the store closes in 15 minutes.', 'Aller aux caisses : le magasin ferme dans quinze minutes.'), b('Leave the store right now.', 'Quitter le magasin tout de suite.'), b('Come back in fifty minutes.', 'Revenir dans cinquante minutes.'), b('Wait for a 15% discount.', 'Attendre une réduction de 15 %.')],
          explain: b('« fermera dans quinze minutes » = will close in 15 minutes; « se diriger vers les caisses » = go to the checkouts.', '« fermera dans quinze minutes » ; « se diriger vers les caisses » = aller aux caisses.'),
        },
        {
          kind: 'mcq', skill: 'reading', prompt: b('You need medicine on a Sunday. What can you do?', 'Vous avez besoin d’un médicament un dimanche. Que pouvez-vous faire ?'),
          doc: { title: b('Notice', 'Affiche'), text: 'PHARMACIE DU CENTRE\nCet été, la pharmacie sera ouverte du lundi au samedi, de 9 h à 18 h.\nLe dimanche, en cas d’urgence, allez à la pharmacie de garde, place de la Mairie.' },
          options: [b('Go to the on-duty pharmacy on the town hall square.', 'Aller à la pharmacie de garde, place de la Mairie.'), b('Go to the Pharmacie du Centre at 9 a.m.', 'Aller à la Pharmacie du Centre à 9 h.'), b('Nothing: everything is closed until Monday.', 'Rien : tout est fermé jusqu’à lundi.'), b('Call the Pharmacie du Centre.', 'Appeler la Pharmacie du Centre.')],
          explain: b('« la pharmacie de garde » = the pharmacy that stays open for emergencies.', '« la pharmacie de garde » reste ouverte pour les urgences.'),
        },
        {
          kind: 'mcq', skill: 'grammar', prompt: CHOOSE, fr: 'Hier soir, elles ___ rentrées très tard.',
          options: ['sont', 'ont', 'est', 'avons'],
          explain: b('rentrer takes être in the passé composé: elles sont rentrées.', 'rentrer se conjugue avec être au passé composé : elles sont rentrées.'),
        },
        {
          kind: 'mcq', skill: 'vocabulary', prompt: CHOOSE, fr: 'Il fait très froid : n’oublie pas ton ___ !',
          options: ['manteau', 'maillot de bain', 'parapluie', 'lunettes de soleil'],
          explain: b('un manteau = a (winter) coat. A parapluie is for the rain.', 'un manteau protège du froid ; un parapluie protège de la pluie.'),
        },
        {
          kind: 'order', skill: 'grammar', twist: 'order', prompt: b('Put the words in order. One word is not needed.', 'Remettez les mots dans l’ordre. Un mot ne sert pas.'),
          words: ['Nous', 'allons', 'visiter', 'le', 'musée', 'demain.'], extra: ['avons'],
          tr: b('We are going to visit the museum tomorrow.', 'Nous allons visiter le musée demain.'),
          explain: b('The near future is aller + infinitive: nous allons visiter.', 'Le futur proche, c’est aller + infinitif : nous allons visiter.'),
        },
      ],
      gate: {
        kind: 'mcq', skill: 'reading', prompt: b('Read Léa’s message. What should her friends do?', 'Lisez le message de Léa. Que doivent faire ses amis ?'),
        doc: { title: b('Text message', 'SMS'), text: 'Salut ! Désolée, mon bus est en panne. J’arriverai au restaurant avec une demi-heure de retard. Commandez sans moi, je prendrai juste un dessert. Bises, Léa' },
        options: [b('Order without her.', 'Commander sans elle.'), b('Wait for her before ordering.', 'L’attendre avant de commander.'), b('Go to another restaurant.', 'Aller dans un autre restaurant.'), b('Pick her up at the bus stop.', 'Venir la chercher à l’arrêt de bus.')],
        explain: b('« Commandez sans moi » is an instruction: order without me.', '« Commandez sans moi » : Léa demande à ses amis de commander sans l’attendre.'),
      },
      backup: {
        kind: 'mcq', skill: 'listening', prompt: b('Listen to the voicemail. Why is the doctor’s office calling?', 'Écoutez le message. Pourquoi le cabinet médical appelle-t-il ?'),
        audio: 'Bonjour madame Dupuis, c’est le cabinet du docteur Morel. Votre rendez-vous de mercredi est annulé. Pouvez-vous nous rappeler pour choisir une autre date ? Merci.',
        options: [b('Her Wednesday appointment is cancelled; she must call back.', 'Son rendez-vous de mercredi est annulé ; elle doit rappeler.'), b('Her appointment is moved to Wednesday.', 'Son rendez-vous est déplacé à mercredi.'), b('The doctor is waiting for her now.', 'Le docteur l’attend maintenant.'), b('Her test results are ready.', 'Ses résultats d’analyse sont prêts.')],
        explain: b('« annulé » = cancelled; « rappeler » = to call back.', '« annulé » : le rendez-vous n’aura pas lieu ; « rappeler » : téléphoner à nouveau.'),
      },
    },

    /* ───────── 2e étage · B1 ───────── */
    {
      level: 'B1',
      name: b('2nd floor', '2e étage'),
      room: b('The office', 'Le bureau'),
      time: 40,
      rate: 1,
      challenges: [
        {
          kind: 'mcq', skill: 'listening', prompt: b('Listen. What does the speaker want?', 'Écoutez. Que veut la personne ?'),
          audio: 'Désolée, je ne pourrai pas venir à la réunion de jeudi. Est-ce qu’on pourrait la déplacer à vendredi matin ? Sinon, envoyez-moi le compte rendu, s’il vous plaît.',
          options: [b('Move the meeting to Friday morning, or receive the minutes.', 'Déplacer la réunion à vendredi matin, ou recevoir le compte rendu.'), b('Cancel Thursday’s meeting for everyone.', 'Annuler la réunion de jeudi pour tout le monde.'), b('Lead the meeting on Friday.', 'Animer la réunion vendredi.'), b('Arrive late on Thursday.', 'Arriver en retard jeudi.')],
          explain: b('« Est-ce qu’on pourrait la déplacer » = could we move it; « sinon » = otherwise.', '« Est-ce qu’on pourrait la déplacer » : une demande polie ; « sinon » introduit l’autre solution.'),
        },
        {
          kind: 'mcq', skill: 'reading', prompt: b('What will happen to employees who come by car?', 'Que se passera-t-il pour les employés qui viennent en voiture ?'),
          doc: { title: b('Email', 'Courriel'), text: 'Objet : Travaux dans le parking\n\nBonjour à tous,\nDu 3 au 14 mars, le parking souterrain sera fermé pour travaux. Les employés qui viennent en voiture pourront se garer au parking de la gare, à cinq minutes à pied. Les frais seront remboursés sur présentation du ticket.\n\nLe service des ressources humaines' },
          options: [b('They will park at the station and get the cost back.', 'Ils se gareront à la gare et seront remboursés.'), b('They will work from home for two weeks.', 'Ils télétravailleront pendant deux semaines.'), b('They will pay for parking themselves.', 'Ils paieront le parking eux-mêmes.'), b('They can still use the underground car park.', 'Ils pourront encore utiliser le parking souterrain.')],
          explain: b('« Les frais seront remboursés sur présentation du ticket » = the cost is paid back if you show the ticket.', '« Les frais seront remboursés sur présentation du ticket » : il suffit de montrer le ticket.'),
        },
        {
          kind: 'mcq', skill: 'grammar', prompt: CHOOSE, fr: 'Quand je suis arrivé au bureau, mon collègue ___ déjà au téléphone.',
          options: ['était', 'a été', 'est', 'sera'],
          explain: b('An action already in progress in the past (the background) takes the imparfait.', 'Une action déjà en cours dans le passé (le décor) se met à l’imparfait.'),
        },
        {
          kind: 'mcq', skill: 'vocabulary', prompt: b('Which verb means “to leave your job by your own choice”?', 'Quel verbe signifie « quitter son emploi de sa propre initiative » ?'),
          options: ['démissionner', 'licencier', 'embaucher', 'postuler'],
          explain: b('licencier = to dismiss (the employer decides), embaucher = to hire, postuler = to apply.', 'licencier : c’est l’employeur qui décide ; embaucher : engager ; postuler : poser sa candidature.'),
        },
        {
          kind: 'mistake', skill: 'grammar', twist: 'mistake', prompt: b('Tap the wrong word.', 'Touchez le mot incorrect.'),
          words: ['Si', 'j’aurais', 'su,', 'je', 'serais', 'venu', 'plus', 'tôt.'], wrong: 1,
          fix: 'Si j’avais su, je serais venu plus tôt.',
          explain: b('After « si », never use the conditional: si + imparfait or plus-que-parfait.', 'Après « si », jamais de conditionnel : si + imparfait ou plus-que-parfait.'),
        },
      ],
      gate: {
        kind: 'mcq', skill: 'listening', prompt: b('Listen to the voicemail. Why is Karim calling?', 'Écoutez le message. Pourquoi Karim appelle-t-il ?'),
        audio: 'Bonjour, ici Karim Benali, de l’agence Habitat Plus. Je vous appelle au sujet de l’appartement de la rue Saint-Denis. Le propriétaire a accepté votre dossier, mais il demande un deuxième garant. Pourriez-vous me rappeler avant vendredi pour qu’on en parle ?',
        options: [b('The landlord wants one more guarantor.', 'Le propriétaire demande un garant supplémentaire.'), b('The apartment is no longer available.', 'L’appartement n’est plus disponible.'), b('The application was refused.', 'Le dossier a été refusé.'), b('The visit is moved to Friday.', 'La visite est déplacée à vendredi.')],
        explain: b('« Le propriétaire a accepté votre dossier, mais il demande un deuxième garant. » Friday is only the deadline to call back.', '« … mais il demande un deuxième garant. » Vendredi, c’est seulement la date limite pour rappeler.'),
      },
      backup: {
        kind: 'mcq', skill: 'reading', prompt: b('Who could answer Sophie’s ad?', 'Qui pourrait répondre à l’annonce de Sophie ?'),
        doc: { title: b('Classified ad', 'Petite annonce'), text: 'COVOITURAGE\nJe cherche des personnes pour partager les trajets entre Laval et le centre-ville, du lundi au vendredi. Départ à 7 h 30, retour vers 17 h. Les frais d’essence seront partagés. Non-fumeurs uniquement. Écrivez-moi !\nSophie' },
        options: [b('A non-smoker who lives in Laval and works downtown from 8 a.m. to 5 p.m.', 'Une personne non-fumeuse qui habite à Laval et travaille au centre-ville de 8 h à 17 h.'), b('Someone who needs a ride on weekends.', 'Une personne qui a besoin d’un trajet le week-end.'), b('Someone who wants to travel for free.', 'Une personne qui veut voyager gratuitement.'), b('A smoker who starts work at 10 a.m.', 'Une personne qui fume et commence à 10 h.')],
        explain: b('Weekdays only, fuel costs shared, non-smokers only.', 'En semaine seulement, frais d’essence partagés, non-fumeurs uniquement.'),
      },
    },

    /* ───────── 3e étage · B2 ───────── */
    {
      level: 'B2',
      name: b('3rd floor', '3e étage'),
      room: b('The debate', 'Le débat'),
      time: 45,
      rate: 1,
      challenges: [
        {
          kind: 'mcq', skill: 'listening', prompt: b('Listen to the radio news. What mainly makes employees want to leave?', 'Écoutez la radio. Qu’est-ce qui pousse surtout les salariés à partir ?'),
          audio: 'Selon une étude publiée ce matin, près d’un salarié sur trois envisage de changer de métier dans les deux ans. Ce n’est pas tant le salaire qui les pousse à partir que le manque de reconnaissance.',
          options: [b('A lack of recognition, more than salary.', 'Le manque de reconnaissance, plus que le salaire.'), b('Low salaries above all.', 'Surtout les bas salaires.'), b('Long commutes.', 'Les longs trajets.'), b('The fear of losing their job.', 'La peur de perdre leur emploi.')],
          explain: b('« Ce n’est pas tant… que… » = it is not so much… as…', '« Ce n’est pas tant le salaire… que le manque de reconnaissance » : la vraie raison vient après « que ».'),
        },
        {
          kind: 'mcq', skill: 'reading', prompt: b('What does the reader think?', 'Qu’en pense le lecteur ?'),
          doc: { title: b('Letter to the editor', 'Courrier des lecteurs'), text: 'Je lis partout que la voiture électrique va sauver la planète. J’aimerais en être convaincu. Encore faudrait-il que l’électricité soit produite proprement et que les batteries soient recyclées, ce qui est loin d’être le cas aujourd’hui.' },
          options: [b('He has doubts: it depends on clean electricity and recycled batteries.', 'Il doute : cela dépend d’une électricité propre et du recyclage des batteries.'), b('He is sure electric cars will save the planet.', 'Il est sûr que la voiture électrique sauvera la planète.'), b('He thinks batteries are already well recycled.', 'Il pense que les batteries sont déjà bien recyclées.'), b('He wants electric cars to be banned.', 'Il veut interdire la voiture électrique.')],
          explain: b('« J’aimerais en être convaincu » and « encore faudrait-il que » express doubt and conditions.', '« J’aimerais en être convaincu » et « encore faudrait-il que » expriment le doute et des conditions.'),
        },
        {
          kind: 'mcq', skill: 'grammar', prompt: CHOOSE, fr: 'Je vous envoie le dossier pour que vous ___ le lire avant la réunion.',
          options: ['puissiez', 'pouvez', 'pourrez', 'pourriez'],
          explain: b('pour que is always followed by the subjunctive: que vous puissiez.', 'pour que est toujours suivi du subjonctif : que vous puissiez.'),
        },
        {
          kind: 'mcq', skill: 'vocabulary', prompt: CHOOSE, fr: 'Faute de budget, la mairie a dû ___ les travaux à l’année prochaine.',
          options: ['reporter', 'accélérer', 'achever', 'avancer'],
          explain: b('reporter (à) = to postpone (to); faute de = for lack of.', 'reporter à : remettre à plus tard ; faute de : par manque de.'),
        },
        {
          kind: 'mistake', skill: 'grammar', twist: 'mistake', prompt: b('Tap the wrong word.', 'Touchez le mot incorrect.'),
          words: ['Il', 'faut', 'que', 'tu', 'viens', 'avec', 'nous', 'samedi.'], wrong: 4,
          fix: 'Il faut que tu viennes avec nous samedi.',
          explain: b('il faut que + subjunctive: que tu viennes.', 'il faut que + subjonctif : que tu viennes.'),
        },
      ],
      gate: {
        kind: 'mcq', skill: 'reading', prompt: b('What does the author propose?', 'Que propose l’auteur ?'),
        doc: { title: b('Opinion piece', 'Tribune'), text: 'Interdire les téléphones portables à l’école ? L’idée séduit, et on comprend pourquoi. Mais confisquer l’objet ne règle rien si l’on n’apprend pas aux élèves à s’en servir. Plutôt qu’une interdiction totale, mieux vaudrait des règles claires et une véritable éducation au numérique.' },
        options: [b('Clear rules and teaching students to use phones well, instead of a total ban.', 'Des règles claires et une éducation au numérique plutôt qu’une interdiction totale.'), b('A total ban on phones at school.', 'Une interdiction totale des téléphones à l’école.'), b('Letting students use their phones freely.', 'Laisser les élèves utiliser librement leur téléphone.'), b('Taking phones away only during exams.', 'Confisquer les téléphones seulement pendant les examens.')],
        explain: b('« Plutôt qu’une interdiction totale, mieux vaudrait… » = rather than a ban, it would be better to have…', '« Plutôt qu’une interdiction totale, mieux vaudrait… » : l’auteur propose une autre solution.'),
      },
      backup: {
        kind: 'mcq', skill: 'listening', prompt: b('Listen. What exactly do the residents object to?', 'Écoutez. À quoi les habitants s’opposent-ils exactement ?'),
        audio: 'Les habitants du quartier ne s’opposent pas au projet de piste cyclable en soi. Ce qu’ils contestent, c’est la suppression de cent places de stationnement sans aucune solution de remplacement.',
        options: [b('Losing 100 parking spaces with no alternative.', 'La suppression de cent places de stationnement sans solution de remplacement.'), b('The bike lane project itself.', 'Le projet de piste cyclable lui-même.'), b('The cost of the bike lane.', 'Le coût de la piste cyclable.'), b('Building a new car park.', 'La construction d’un nouveau parking.')],
        explain: b('« ne s’opposent pas… en soi. Ce qu’ils contestent, c’est… » separates what they accept from what they reject.', '« ne s’opposent pas… en soi. Ce qu’ils contestent, c’est… » : on distingue ce qu’ils acceptent de ce qu’ils refusent.'),
      },
    },

    /* ───────── 4e étage · C1 ───────── */
    {
      level: 'C1',
      name: b('4th floor', '4e étage'),
      room: b('Ideas', 'Les idées'),
      time: 50,
      rate: 1.08,
      challenges: [
        {
          kind: 'mcq', skill: 'listening', prompt: b('Listen. What is the speaker’s point?', 'Écoutez. Quel est le propos de la personne ?'),
          audio: 'On aurait tort de croire que le télétravail a réglé la question de l’équilibre entre vie pro et vie perso. Pour beaucoup, il a surtout brouillé la frontière : on répond à ses mails à vingt-deux heures depuis son canapé.',
          options: [b('Remote work has blurred the line between work and private life.', 'Le télétravail a brouillé la frontière entre travail et vie privée.'), b('Remote work has solved the work-life balance problem.', 'Le télétravail a réglé la question de l’équilibre.'), b('People should stop answering emails at the office.', 'Il faut arrêter de répondre aux mails au bureau.'), b('Most people now work fewer hours.', 'La plupart des gens travaillent moins.')],
          explain: b('« On aurait tort de croire que… » rejects the idea; « brouiller la frontière » = to blur the line.', '« On aurait tort de croire que… » rejette l’idée ; « brouiller la frontière » : rendre la limite floue.'),
        },
        {
          kind: 'mcq', skill: 'reading', prompt: b('What is the author’s view?', 'Quel est le point de vue de l’auteur ?'),
          doc: { title: b('Editorial', 'Éditorial'), text: 'Que la mairie inaugure en grande pompe une « rue verte » de deux cents mètres, soit. On attend désormais qu’elle s’attaque au reste de la ville, où l’on cherche encore les arbres promis lors de la dernière campagne.' },
          options: [b('The project is small compared with promises still not kept.', 'Le projet est modeste au regard des promesses encore non tenues.'), b('The green street is an excellent model, and enough for now.', 'La rue verte est un excellent modèle, cela suffit pour l’instant.'), b('The city has planted all the promised trees.', 'La ville a planté tous les arbres promis.'), b('The author is against planting trees.', 'L’auteur est contre la plantation d’arbres.')],
          explain: b('« soit » = fine (a reluctant concession); « en grande pompe » = with great ceremony; « on cherche encore les arbres promis » = the promise was not kept.', '« soit » : concession réticente ; « en grande pompe » : avec beaucoup de cérémonie ; « on cherche encore les arbres promis » : la promesse n’est pas tenue.'),
        },
        {
          kind: 'mcq', skill: 'grammar', prompt: CHOOSE, fr: 'Quoi que vous ___, ne signez rien sans avoir lu le contrat.',
          options: ['fassiez', 'faites', 'ferez', 'feriez'],
          explain: b('quoi que (= whatever) is followed by the subjunctive: quoi que vous fassiez.', 'quoi que (= quelle que soit la chose que) est suivi du subjonctif : quoi que vous fassiez.'),
        },
        {
          kind: 'mcq', skill: 'vocabulary', prompt: CHOOSE, fr: 'Les résultats sont encourageants ; ___, il serait prématuré de crier victoire.',
          options: ['néanmoins', 'par conséquent', 'd’ailleurs', 'autrement dit'],
          explain: b('néanmoins = nevertheless (contrast). par conséquent = therefore, d’ailleurs = besides, autrement dit = in other words.', 'néanmoins marque l’opposition. par conséquent : la conséquence ; d’ailleurs : un ajout ; autrement dit : une reformulation.'),
        },
        {
          kind: 'mcq', skill: 'vocabulary', twist: 'register', prompt: b('Which sentence fits a formal email to a director?', 'Quelle phrase convient à un courriel formel adressé à une directrice ?'),
          options: ['Je vous saurais gré de bien vouloir me communiquer votre décision.', 'Tu peux me dire ce que t’as décidé ?', 'Dites-moi vite ce que vous avez décidé, merci.', 'Faites-moi signe pour la décision, OK ?'],
          explain: b('« Je vous saurais gré de… » is a formal, polite formula. The others are familiar or too direct.', '« Je vous saurais gré de… » est une formule soutenue et polie. Les autres sont familières ou trop directes.'),
        },
      ],
      gate: {
        kind: 'mcq', skill: 'listening', prompt: b('Listen. What is the speaker’s attitude?', 'Écoutez. Quelle est l’attitude de la personne ?'),
        audio: 'Évidemment, réunir toute l’équipe un vendredi à dix-huit heures pour annoncer une bonne nouvelle, c’était l’idée du siècle. La moitié des gens étaient déjà partis, et les autres n’arrêtaient pas de regarder leur montre.',
        options: [b('Ironic: the time chosen for the meeting was a bad idea.', 'Ironique : l’horaire de la réunion était une mauvaise idée.'), b('Enthusiastic about the good news.', 'Enthousiaste à propos de la bonne nouvelle.'), b('Neutral: just describing the meeting.', 'Neutre : elle décrit simplement la réunion.'), b('Angry with the colleagues who left early.', 'En colère contre les collègues partis tôt.')],
        explain: b('« l’idée du siècle », after « évidemment », means the opposite; the details (half the team gone) prove it.', '« l’idée du siècle », après « évidemment », veut dire le contraire ; les détails le prouvent.'),
      },
      backup: {
        kind: 'mcq', skill: 'reading', prompt: b('What does the author suggest?', 'Que suggère l’auteur ?'),
        doc: { title: b('Column', 'Chronique'), text: 'Le nouveau règlement, nous assure-t-on, simplifiera la vie des usagers. Il compte quarante-deux pages.' },
        options: [b('That the “simplification” is doubtful, given how long the rules are.', 'Que la simplification est douteuse, vu la longueur du règlement.'), b('That the rules are short and clear.', 'Que le règlement est court et clair.'), b('That users asked for more rules.', 'Que les usagers voulaient plus de règles.'), b('That the rules will be translated.', 'Que le règlement sera traduit.')],
        explain: b('« nous assure-t-on » keeps a distance; the bare fact « quarante-deux pages » contradicts « simplifiera ».', '« nous assure-t-on » marque la distance ; le simple fait « quarante-deux pages » contredit « simplifiera ».'),
      },
    },

    /* ───────── 5e étage · C2 ───────── */
    {
      level: 'C2',
      name: b('5th floor', '5e étage'),
      room: b('The top', 'Le sommet'),
      time: 60,
      rate: 1.12,
      challenges: [
        {
          kind: 'mcq', skill: 'listening', prompt: b('Listen. What happened to the speaker?', 'Écoutez. Que s’est-il passé ?'),
          audio: 'Bon, ben, j’te dis pas la galère : le train était blindé, j’ai dû rester debout tout le trajet, et en plus y avait pas de clim.',
          options: [b('The train was packed and hot; they stood the whole way.', 'Le train était bondé, sans climatisation ; la personne a voyagé debout.'), b('The train was cancelled.', 'Le train a été annulé.'), b('They missed the train.', 'La personne a raté son train.'), b('The trip was quick and comfortable.', 'Le trajet était rapide et confortable.')],
          explain: b('Familiar speech: « la galère » = an ordeal; « blindé » = packed; « y avait pas de clim » = il n’y avait pas de climatisation.', 'Registre familier : « la galère » = une épreuve ; « blindé » = bondé ; « y avait pas de clim » = il n’y avait pas de climatisation.'),
        },
        {
          kind: 'mcq', skill: 'reading', prompt: b('What does she understand?', 'Que comprend-elle ?'),
          doc: { title: b('Novel (extract)', 'Roman (extrait)'), text: 'Il pleuvait sur la ville depuis trois jours. Elle ouvrit la fenêtre, respira l’odeur des pavés mouillés et sut, sans qu’on eût besoin de le lui dire, qu’il ne reviendrait pas.' },
          options: [b('That he will not come back.', 'Qu’il ne reviendra pas.'), b('That the rain will stop.', 'Que la pluie va s’arrêter.'), b('That someone told her he was coming back.', 'Qu’on lui a annoncé son retour.'), b('That she must leave the city.', 'Qu’elle doit quitter la ville.')],
          explain: b('Literary tenses: ouvrit, respira, sut (passé simple) and eût (subjonctif imparfait). « sans qu’on eût besoin de le lui dire » = without anyone needing to tell her.', 'Temps littéraires : ouvrit, respira, sut (passé simple) et eût (subjonctif imparfait). « sans qu’on eût besoin de le lui dire » : personne ne le lui a dit.'),
        },
        {
          kind: 'mcq', skill: 'grammar', prompt: CHOOSE, fr: '___-il été prévenu à temps, il ne serait point venu.',
          options: ['Eût', 'Fût', 'Était', 'Avait'],
          explain: b('Literary style: « Eût-il été prévenu » = « S’il avait été prévenu » (subjonctif plus-que-parfait with inversion).', 'Style littéraire : « Eût-il été prévenu » = « S’il avait été prévenu » (subjonctif plus-que-parfait avec inversion).'),
        },
        {
          kind: 'mcq', skill: 'vocabulary', prompt: b('« C’est l’hôpital qui se moque de la charité. » What does it mean?', '« C’est l’hôpital qui se moque de la charité. » Que signifie cette expression ?'),
          options: [b('Criticising someone for a fault you have yourself.', 'Reprocher à quelqu’un un défaut qu’on a soi-même.'), b('Helping people who do not need it.', 'Aider des gens qui n’en ont pas besoin.'), b('Being ungrateful to someone who helped you.', 'Être ingrat envers quelqu’un qui vous a aidé.'), b('Making fun of sick people.', 'Se moquer des malades.')],
          explain: b('It is the French “pot calling the kettle black”.', 'On l’emploie quand quelqu’un critique chez les autres un défaut qu’il a lui-même.'),
        },
        {
          kind: 'mcq', skill: 'reading', twist: 'register', prompt: b('« Va, je ne te hais point. » (Corneille, Le Cid) What does Chimène really mean?', '« Va, je ne te hais point. » (Corneille, Le Cid) Que veut vraiment dire Chimène ?'),
          options: [b('I love you.', 'Je t’aime.'), b('I hate you.', 'Je te hais.'), b('I do not care about you.', 'Tu m’es indifférent.'), b('Go away forever.', 'Pars pour toujours.')],
          explain: b('A litote says less to mean more: « je ne te hais point » means « je t’aime ».', 'Une litote dit moins pour faire entendre plus : « je ne te hais point » signifie « je t’aime ».'),
        },
      ],
      gate: {
        kind: 'mcq', skill: 'reading', prompt: b('What does the second sentence suggest?', 'Que suggère la seconde phrase ?'),
        doc: { title: b('Report', 'Compte rendu'), text: 'À l’entendre, le projet était bouclé depuis des mois. Il n’en restait pas moins que personne, au conseil, n’avait vu l’ombre d’un budget.' },
        options: [b('Whatever he says, the project is far from ready: there is no budget.', 'Malgré ce qu’il affirme, le projet est loin d’être prêt : il n’y a aucun budget.'), b('The project has been finished for months, as he says.', 'Le projet est terminé depuis des mois, comme il le dit.'), b('The board has a budget but has not shown it.', 'Le conseil a un budget mais ne l’a pas montré.'), b('Nobody on the board supports the project.', 'Personne au conseil ne soutient le projet.')],
        explain: b('« À l’entendre » = if you believe him (with doubt); « il n’en restait pas moins que » = nevertheless; « pas vu l’ombre d’un budget » = not the slightest budget.', '« À l’entendre » : selon lui (avec doute) ; « il n’en restait pas moins que » : pourtant ; « pas vu l’ombre d’un budget » : aucun budget.'),
      },
      backup: {
        kind: 'mcq', skill: 'listening', prompt: b('Listen. What is the speaker implying?', 'Écoutez. Que sous-entend la personne ?'),
        audio: 'Loin de moi l’idée de minimiser la crise ; je constate simplement que ceux qui la dénoncent le plus bruyamment sont souvent ceux qui en ont tiré profit.',
        options: [b('Some of the loudest critics are hypocrites who profited from the crisis.', 'Certains de ceux qui dénoncent la crise sont hypocrites : ils en ont profité.'), b('The crisis is not serious.', 'La crise n’est pas grave.'), b('Everyone suffered equally from the crisis.', 'Tout le monde a souffert de la crise.'), b('The critics should speak louder.', 'Les critiques devraient parler plus fort.')],
        explain: b('« Loin de moi l’idée de… » = I don’t mean to…; the real point comes after: those who complain loudest profited.', '« Loin de moi l’idée de… » écarte une interprétation ; le vrai message vient ensuite.'),
      },
    },
  ];
})();
