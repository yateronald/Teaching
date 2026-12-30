// Task 1: twelve messages. The French comes from the guide « TCF Canada, Expression écrite ».
import type { Message } from '../../types';

export const MESSAGES: Message[] = [
  {
    id: 't1-1', n: 1, title: ['Pendaison de crémaillère', 'A housewarming invitation'], tag: ['Vous pluriel, amical', 'Vous (plural), friendly'],
    index: { title: ['Pendaison de crémaillère', 'Housewarming'], kind: ['Inviter', 'Inviting'], to: ['Des amis', 'Friends'], register: ['Vous (pluriel)', 'Vous (plural)'] },
    prompt: [
      ['Vous venez d’emménager dans un nouvel appartement.', 'You have just moved into a new flat.'],
      ['Vous écrivez un message à vos amis pour les inviter à fêter votre installation.', 'You write a message to your friends to invite them to celebrate your new home.'],
      ['Vous précisez la date, le lieu, le programme et ce qu’ils peuvent apporter.', 'You give the date, the place, the programme and what they can bring.'],
      ['(60 mots minimum, 120 mots maximum)', '(60 words minimum, 120 words maximum)'],
    ],
    plan: [
      ['Saluer et annoncer la nouvelle.', 'Greet them and announce the news.'],
      ['Inviter : date, heure, adresse.', 'Invite: date, time, address.'],
      ['Présenter le programme de la soirée.', 'Give the programme of the evening.'],
      ['Dire quoi apporter et demander une réponse.', 'Say what to bring and ask for an answer.'],
      ['Formule finale et signature.', 'Closing formula and signature.'],
    ],
    phrases: [
      ['J’ai enfin trouvé un appartement !', 'I have finally found a flat!'],
      ['Pour fêter ça, je vous invite à ma pendaison de crémaillère.', 'To celebrate, I am inviting you to my housewarming.'],
      ['Rendez-vous samedi à partir de 19 h.', 'See you on Saturday from 7 p.m.'],
      ['Au programme : …', 'On the programme: …'],
      ['Si vous voulez, apportez…', 'If you like, bring…'],
      ['Dites-moi avant jeudi si vous pouvez venir.', 'Let me know before Thursday if you can come.'],
    ],
    model: [
      [
        ['Salut tout le monde !', 'Hi everyone!'],
      ],
      [
        ['**J’ai une grande nouvelle** : j’ai enfin trouvé un appartement à Montréal !', 'I have big news: I have finally found a flat in Montreal!'],
        ['**Pour fêter ça**, je vous invite à ma pendaison de crémaillère le samedi 12 octobre, **à partir de** 19 heures.', 'To celebrate, I am inviting you to my housewarming on Saturday 12 October, from 7 p.m.'],
        ['L’adresse : 45, rue Principale, 3e étage.', 'The address: 45 rue Principale, 3rd floor.'],
      ],
      [
        ['**Au programme** : visite de l’appartement, grand buffet et musique jusqu’à minuit.', 'On the programme: a tour of the flat, a big buffet and music until midnight.'],
        ['Je prépare des lasagnes et un gâteau au chocolat.', 'I am making lasagne and a chocolate cake.'],
        ['**Si vous voulez**, apportez une boisson ou un petit dessert, mais surtout votre bonne humeur !', 'If you like, bring a drink or a small dessert, but above all your good mood!'],
      ],
      [
        ['**Dites-moi avant jeudi** si vous pouvez venir, pour que je prévoie assez de chaises.', 'Let me know before Thursday if you can come, so that I can get enough chairs ready.'],
      ],
      [
        ['**À très vite !**', 'See you very soon!'],
      ],
      [
        ['Awa', 'Awa'],
      ],
    ],
    words: 94,
    similar: [
      ['inviter vos collègues à un repas pour votre anniversaire', 'inviting your colleagues to a meal for your birthday'],
      ['inviter votre voisin à une fête de quartier', 'inviting your neighbour to a street party'],
      ['inviter un ami à passer le week-end chez vous', 'inviting a friend to spend the weekend at your place'],
    ],
  },
  {
    id: 't1-2', n: 2, title: ['Refuser une invitation', 'Declining an invitation'], tag: ['Tu, informel', 'Tu, informal'],
    index: { title: ['Invitation à un mariage', 'Wedding invitation'], kind: ['Refuser poliment', 'Declining politely'], to: ['Une amie', 'A friend'], register: ['Tu', 'Tu'] },
    prompt: [
      ['Votre amie Camille vous invite à son mariage le 20 juin.', 'Your friend Camille invites you to her wedding on 20 June.'],
      ['Vous ne pouvez pas y aller.', 'You cannot go.'],
      ['Vous lui répondez : vous la remerciez, vous expliquez pourquoi vous ne pouvez pas venir et vous proposez de la voir à un autre moment.', 'You answer her: you thank her, you explain why you cannot come and you suggest seeing her at another time.'],
      ['(60 mots minimum, 120 mots maximum)', '(60 words minimum, 120 words maximum)'],
    ],
    plan: [
      ['Remercier et féliciter.', 'Thank her and congratulate her.'],
      ['Refuser avec une raison précise.', 'Decline, with a precise reason.'],
      ['Exprimer ses regrets.', 'Say you are sorry.'],
      ['Proposer une autre rencontre.', 'Suggest meeting another time.'],
      ['Formule finale et signature.', 'Closing formula and signature.'],
    ],
    phrases: [
      ['Merci beaucoup pour ton invitation.', 'Thank you very much for your invitation.'],
      ['Malheureusement, je ne pourrai pas venir.', 'Unfortunately, I will not be able to come.'],
      ['Ce jour-là, je…', 'That day, I…'],
      ['Je le regrette énormément.', 'I regret it enormously.'],
      ['Et si on se voyait… ?', 'What if we saw each other…?'],
      ['Je penserai très fort à vous.', 'I will be thinking of you both.'],
    ],
    model: [
      [
        ['Chère Camille,', 'Dear Camille,'],
      ],
      [
        ['**Merci beaucoup pour ton invitation**, elle m’a vraiment touchée.', 'Thank you very much for your invitation, it really touched me.'],
        ['Toutes mes félicitations à Julien et à toi !', 'Many congratulations to Julien and to you!'],
      ],
      [
        ['**Malheureusement**, je ne pourrai pas venir le 20 juin.', 'Unfortunately, I will not be able to come on 20 June.'],
        ['**Ce jour-là**, je passe mon examen de français à Ottawa et il m’est impossible de changer la date.', 'That day, I am taking my French exam in Ottawa and I cannot possibly change the date.'],
        ['**Je le regrette énormément**, car j’aurais adoré partager ce moment avec vous.', 'I regret it enormously, because I would have loved to share that moment with you.'],
      ],
      [
        ['**Et si on se voyait** après votre voyage de noces ?', 'What if we saw each other after your honeymoon?'],
        ['Je vous invite tous les deux au restaurant début juillet.', 'I am inviting you both to a restaurant at the beginning of July.'],
        ['Dis-moi quelle date vous convient.', 'Tell me which date suits you.'],
      ],
      [
        ['**Je penserai très fort à vous** le 20 juin !', 'I will be thinking of you both on 20 June!'],
      ],
      [
        ['**Je t’embrasse,**', 'With love,'],
      ],
      [
        ['Sophie', 'Sophie'],
      ],
    ],
    words: 95,
    similar: [
      ['refuser une sortie au cinéma et proposer un autre film', 'turning down a trip to the cinema and suggesting another film'],
      ['décliner une invitation à dîner chez des collègues', 'declining a dinner invitation from colleagues'],
      ['refuser l’aide d’un ami pour un déménagement', 'turning down a friend’s help with a move'],
    ],
  },
  {
    id: 't1-3', n: 3, title: ['Remercier un voisin', 'Thanking a neighbour'], tag: ['Vous, poli', 'Vous, polite'],
    index: { title: ['Le voisin qui a gardé votre chat', 'The neighbour who looked after your cat'], kind: ['Remercier', 'Thanking'], to: ['Un voisin', 'A neighbour'], register: ['Vous', 'Vous'] },
    prompt: [
      ['Pendant vos vacances, votre voisin, M. Leblanc, a gardé votre chat et arrosé vos plantes.', 'During your holidays, your neighbour, Mr Leblanc, looked after your cat and watered your plants.'],
      ['Vous lui laissez un message pour le remercier, lui raconter brièvement vos vacances et lui proposer quelque chose pour le remercier.', 'You leave him a message to thank him, tell him briefly about your holidays and offer something in return.'],
      ['(60 mots minimum, 120 mots maximum)', '(60 words minimum, 120 words maximum)'],
    ],
    plan: [
      ['Saluer poliment.', 'Greet him politely.'],
      ['Remercier pour les services précis.', 'Thank him for the precise things he did.'],
      ['Donner une nouvelle des vacances.', 'Give a piece of news about the holidays.'],
      ['Proposer un geste en retour.', 'Offer something in return.'],
      ['Formule finale et signature.', 'Closing formula and signature.'],
    ],
    phrases: [
      ['Je tenais à vous remercier chaleureusement pour…', 'I wanted to thank you warmly for…'],
      ['Grâce à vous, …', 'Thanks to you, …'],
      ['Vous m’avez rendu un grand service.', 'You did me a great favour.'],
      ['Pour vous remercier, j’aimerais…', 'To thank you, I would like to…'],
      ['Seriez-vous libre… ?', 'Would you be free…?'],
      ['N’hésitez pas à me demander si vous avez besoin de moi.', 'Do not hesitate to ask me if you need me.'],
    ],
    model: [
      [
        ['Bonjour Monsieur Leblanc,', 'Hello Mr Leblanc,'],
      ],
      [
        ['**Je tenais à vous remercier** chaleureusement d’avoir gardé Minou et arrosé mes plantes pendant mon absence.', 'I wanted to thank you warmly for looking after Minou and watering my plants while I was away.'],
        ['**Grâce à vous**, je suis partie l’esprit tranquille, et tout était parfait à mon retour.', 'Thanks to you, I left with an easy mind, and everything was perfect when I got back.'],
      ],
      [
        ['Mes vacances en Gaspésie ont été magnifiques : j’ai fait de belles randonnées et j’ai même vu des baleines !', 'My holidays in Gaspésie were wonderful: I went on some beautiful hikes and I even saw whales!'],
      ],
      [
        ['**Pour vous remercier**, j’aimerais vous inviter à prendre le café chez moi, avec une spécialité que j’ai rapportée de là-bas.', 'To thank you, I would like to invite you for coffee at my place, with a speciality I brought back from there.'],
        ['**Seriez-vous libre** samedi après-midi ?', 'Would you be free on Saturday afternoon?'],
      ],
      [
        ['**N’hésitez pas** à me demander si vous avez besoin de moi pendant vos prochaines vacances.', 'Do not hesitate to ask me if you need me during your next holidays.'],
      ],
      [
        ['**Bien cordialement,**', 'Kind regards,'],
      ],
      [
        ['Nadia, appartement 4B', 'Nadia, flat 4B'],
      ],
    ],
    words: 96,
    similar: [
      ['remercier un collègue qui vous a aidé(e) pour un dossier', 'thanking a colleague who helped you with a file'],
      ['remercier des amis pour une fête d’anniversaire', 'thanking friends for a birthday party'],
      ['remercier une famille qui vous a accueilli(e)', 'thanking a family who hosted you'],
    ],
  },
  {
    id: 't1-4', n: 4, title: ['S’excuser auprès d’une collègue', 'Apologising to a colleague'], tag: ['Vous, poli', 'Vous, polite'],
    index: { title: ['Absence à une réunion', 'Missing a meeting'], kind: ['S’excuser', 'Apologising'], to: ['Une collègue', 'A colleague'], register: ['Vous', 'Vous'] },
    prompt: [
      ['Hier, vous n’avez pas pu assister à une réunion importante avec votre collègue, Mme Côté.', 'Yesterday, you were not able to attend an important meeting with your colleague, Ms Côté.'],
      ['Vous lui écrivez un courriel pour vous excuser, expliquer ce qui s’est passé et proposer une solution.', 'You write her an email to apologise, explain what happened and suggest a solution.'],
      ['(60 mots minimum, 120 mots maximum)', '(60 words minimum, 120 words maximum)'],
    ],
    plan: [
      ['S’excuser dès la première phrase.', 'Apologise in the very first sentence.'],
      ['Expliquer la raison.', 'Explain the reason.'],
      ['Proposer une solution concrète.', 'Suggest a concrete solution.'],
      ['Remercier de sa compréhension.', 'Thank her for her understanding.'],
      ['Formule finale et signature.', 'Closing formula and signature.'],
    ],
    phrases: [
      ['Je vous prie de m’excuser pour…', 'Please accept my apologies for…'],
      ['En effet, …', 'Indeed, … (this explains why)'],
      ['Je n’ai pas pu vous prévenir à temps.', 'I was not able to let you know in time.'],
      ['Afin de rattraper ce retard, je vous propose de…', 'To make up for this delay, I suggest…'],
      ['Pourriez-vous me transmettre… ?', 'Could you send me…?'],
      ['Merci de votre compréhension.', 'Thank you for your understanding.'],
    ],
    object: ['Objet : Réunion d’hier', 'Subject: Yesterday’s meeting'],
    model: [
      [
        ['Bonjour Madame Côté,', 'Hello Ms Côté,'],
      ],
      [
        ['**Je vous prie de m’excuser** pour mon absence à la réunion d’hier matin.', 'Please accept my apologies for missing yesterday morning’s meeting.'],
        ['**En effet**, mon fils est tombé malade pendant la nuit et j’ai dû l’emmener chez le médecin très tôt.', 'My son fell ill during the night and I had to take him to the doctor very early.'],
        ['**Je n’ai malheureusement pas pu vous prévenir à temps.**', 'Unfortunately, I was not able to let you know in time.'],
      ],
      [
        ['**Afin de rattraper ce retard**, je vous propose de faire le point ensemble demain à 10 heures, dans votre bureau ou par téléphone.', 'To make up for this delay, I suggest that we go over things together tomorrow at 10 o’clock, in your office or by phone.'],
        ['**Pourriez-vous** aussi **me transmettre** le compte rendu de la réunion ?', 'Could you also send me the minutes of the meeting?'],
        ['Je le lirai avant notre rendez-vous.', 'I will read them before we meet.'],
      ],
      [
        ['**Merci de votre compréhension.**', 'Thank you for your understanding.'],
      ],
      [
        ['**Cordialement,**', 'Kind regards,'],
      ],
      [
        ['Marc Dubois', 'Marc Dubois'],
      ],
    ],
    words: 90,
    similar: [
      ['s’excuser auprès d’un ami d’avoir oublié son anniversaire', 'apologising to a friend for forgetting their birthday'],
      ['s’excuser auprès d’un professeur pour un devoir rendu en retard', 'apologising to a teacher for handing in work late'],
      ['s’excuser auprès d’un voisin pour le bruit d’une fête', 'apologising to a neighbour for the noise of a party'],
    ],
  },
  {
    id: 't1-5', n: 5, title: ['Demander des informations', 'Asking for information'], tag: ['Vous, formel', 'Vous, formal'],
    index: { title: ['Cours du soir', 'Evening classes'], kind: ['Demander une information', 'Asking for information'], to: ['Une école', 'A school'], register: ['Vous (formel)', 'Vous (formal)'] },
    prompt: [
      ['Vous souhaitez suivre des cours d’anglais le soir.', 'You would like to take English classes in the evening.'],
      ['Vous écrivez à une école de langues pour demander des informations (niveaux, horaires, prix, inscription).', 'You write to a language school to ask for information (levels, timetable, price, registration).'],
      ['(60 mots minimum, 120 mots maximum)', '(60 words minimum, 120 words maximum)'],
    ],
    plan: [
      ['Formule d’appel formelle.', 'Formal greeting.'],
      ['Se présenter et dire pourquoi on écrit.', 'Introduce yourself and say why you are writing.'],
      ['Poser les questions, une par point de la consigne.', 'Ask your questions, one for each point of the prompt.'],
      ['Remercier par avance.', 'Say thank you in advance.'],
      ['Formule de politesse et signature.', 'Polite closing formula and signature.'],
    ],
    phrases: [
      ['Je me permets de vous écrire afin d’obtenir des renseignements sur…', 'I am writing to you to obtain some information about…'],
      ['Je souhaiterais savoir si…', 'I would like to know whether…'],
      ['Pourriez-vous m’indiquer… ?', 'Could you tell me…?'],
      ['Par ailleurs, …', 'In addition, …'],
      ['Je vous remercie par avance de votre réponse.', 'Thank you in advance for your reply.'],
      ['Veuillez agréer, Madame, Monsieur, mes salutations distinguées.', 'Yours faithfully,'],
    ],
    object: ['Objet : Cours d’anglais du soir', 'Subject: Evening English classes'],
    model: [
      [
        ['Madame, Monsieur,', 'Dear Sir or Madam,'],
      ],
      [
        ['**Je me permets de vous écrire afin d’obtenir des renseignements** sur vos cours d’anglais du soir.', 'I am writing to you to obtain some information about your evening English classes.'],
        ['Je travaille à temps plein et je dois améliorer mon anglais pour mon poste.', 'I work full time and I need to improve my English for my job.'],
      ],
      [
        ['**Je souhaiterais savoir** si vous proposez des cours de niveau intermédiaire, et quels jours ils ont lieu.', 'I would like to know whether you offer classes at intermediate level, and on which days they take place.'],
        ['**Pourriez-vous** également **m’indiquer** le prix d’une session et le nombre d’élèves par groupe ?', 'Could you also tell me the price of a session and the number of students per group?'],
        ['**Par ailleurs**, faut-il passer un test de niveau avant l’inscription ?', 'In addition, is it necessary to take a placement test before registering?'],
      ],
      [
        ['**Je vous remercie par avance de votre réponse.**', 'Thank you in advance for your reply.'],
      ],
      [
        ['**Veuillez agréer, Madame, Monsieur, mes salutations distinguées.**', 'Yours faithfully,'],
      ],
      [
        ['Karim Benali', 'Karim Benali'],
      ],
    ],
    words: 89,
    similar: [
      ['demander des informations à une salle de sport', 'asking a gym for information'],
      ['se renseigner auprès d’un office du tourisme', 'asking a tourist office for information'],
      ['demander à une garderie s’il reste des places', 'asking a day nursery whether there are any places left'],
    ],
  },
  {
    id: 't1-6', n: 6, title: ['Répondre à une petite annonce', 'Replying to an advertisement'], tag: ['Vous, poli', 'Vous, polite'],
    index: { title: ['Studio à louer', 'Studio flat to rent'], kind: ['Répondre à une annonce', 'Replying to an advert'], to: ['Un propriétaire', 'A landlord'], register: ['Vous', 'Vous'] },
    prompt: [
      ['Vous avez lu cette annonce : « Studio meublé à louer, centre-ville, 900 $ par mois. »', 'You have read this advertisement: “Furnished studio to let, city centre, $900 per month.”'],
      ['Vous écrivez au propriétaire pour vous présenter, poser des questions sur le logement et demander une visite.', 'You write to the owner to introduce yourself, ask questions about the studio and ask to visit it.'],
      ['(60 mots minimum, 120 mots maximum)', '(60 words minimum, 120 words maximum)'],
    ],
    plan: [
      ['Mentionner l’annonce.', 'Mention the advertisement.'],
      ['Se présenter en deux phrases.', 'Introduce yourself in two sentences.'],
      ['Poser deux ou trois questions.', 'Ask two or three questions.'],
      ['Demander une visite et donner ses disponibilités.', 'Ask for a visit and say when you are free.'],
      ['Formule finale et coordonnées.', 'Closing formula and contact details.'],
    ],
    phrases: [
      ['Je vous écris suite à votre annonce pour…', 'I am writing in reply to your advertisement for…'],
      ['Je m’appelle… et je cherche…', 'My name is… and I am looking for…'],
      ['J’aimerais savoir si le loyer comprend…', 'I would like to know whether the rent includes…'],
      ['Serait-il possible de visiter… ?', 'Would it be possible to visit…?'],
      ['Je suis disponible…', 'I am available…'],
      ['Dans l’attente de votre réponse, …', 'I look forward to your reply, …'],
    ],
    model: [
      [
        ['Bonjour Monsieur,', 'Hello,'],
      ],
      [
        ['**Je vous écris suite à votre annonce** pour le studio meublé du centre-ville, qui m’intéresse beaucoup.', 'I am writing in reply to your advertisement for the furnished studio in the city centre, which interests me very much.'],
        ['Je m’appelle Lina, j’ai 27 ans et je viens de commencer un emploi d’infirmière à l’hôpital voisin.', 'My name is Lina, I am 27 and I have just started a job as a nurse at the hospital nearby.'],
        ['Je suis calme, non-fumeuse et je n’ai pas d’animal.', 'I am quiet, I do not smoke and I have no pets.'],
      ],
      [
        ['**J’aimerais savoir si** le loyer comprend le chauffage et Internet.', 'I would like to know whether the rent includes heating and Internet.'],
        ['Le studio est-il disponible dès le 1er novembre ?', 'Is the studio available from 1 November?'],
      ],
      [
        ['**Serait-il possible de le visiter** cette semaine ?', 'Would it be possible to visit it this week?'],
        ['**Je suis disponible** tous les soirs après 18 heures et samedi toute la journée.', 'I am available every evening after 6 p.m. and all day on Saturday.'],
      ],
      [
        ['**Dans l’attente de votre réponse**, je vous remercie.', 'I look forward to your reply. Thank you.'],
      ],
      [
        ['**Cordialement,**', 'Kind regards,'],
      ],
      [
        ['Lina Haddad', 'Lina Haddad'],
      ],
    ],
    words: 94,
    similar: [
      ['répondre à une offre d’emploi d’été', 'replying to an advertisement for a summer job'],
      ['répondre à une annonce de vente de vélo', 'replying to an advertisement for a bicycle for sale'],
      ['répondre à une annonce de colocation', 'replying to an advertisement for a flat share'],
    ],
  },
  {
    id: 't1-7', n: 7, title: ['Donner des nouvelles', 'Sending news to a friend'], tag: ['Tu, informel', 'Tu, informal'],
    index: { title: ['Un mois au Canada', 'A month in Canada'], kind: ['Donner des nouvelles', 'Sending news'], to: ['Un ami', 'A friend'], register: ['Tu', 'Tu'] },
    prompt: [
      ['Vous êtes arrivé(e) au Canada il y a un mois.', 'You arrived in Canada a month ago.'],
      ['Vous écrivez à un(e) ami(e) resté(e) dans votre pays pour lui raconter votre installation (logement, travail ou études, premières impressions).', 'You write to a friend who stayed in your country to tell them how you are settling in (housing, work or studies, first impressions).'],
      ['(60 mots minimum, 120 mots maximum)', '(60 words minimum, 120 words maximum)'],
    ],
    plan: [
      ['Saluer et s’excuser du silence.', 'Greet your friend and apologise for the silence.'],
      ['Parler du logement.', 'Talk about your housing.'],
      ['Parler du travail ou des études.', 'Talk about work or studies.'],
      ['Donner ses premières impressions : un point positif, une difficulté.', 'Give your first impressions: one good point, one difficulty.'],
      ['Poser une question à l’ami et prendre congé.', 'Ask your friend a question and say goodbye.'],
    ],
    phrases: [
      ['Désolé(e) de ne pas t’avoir écrit plus tôt !', 'Sorry for not writing to you sooner!'],
      ['Ça fait déjà un mois que…', 'It has already been a month since…'],
      ['J’habite dans…', 'I live in…'],
      ['Ce qui me plaît le plus, c’est…', 'What I like most is…'],
      ['Le plus difficile, c’est…', 'The hardest part is…'],
      ['Et toi, quoi de neuf ?', 'And you, what’s new?'],
    ],
    model: [
      [
        ['Salut Yao !', 'Hi Yao!'],
      ],
      [
        ['**Désolé de ne pas t’avoir écrit plus tôt** : **ça fait déjà un mois que** je suis à Québec et je n’ai pas vu le temps passer !', 'Sorry for not writing to you sooner: I have already been in Quebec City for a month and I have not seen the time go by!'],
      ],
      [
        ['**J’habite** dans un petit appartement près de l’université, avec deux colocataires très sympathiques.', 'I live in a small flat near the university, with two very nice flatmates.'],
        ['**Côté travail**, j’ai trouvé un emploi à temps partiel dans une librairie, le week-end.', 'As for work, I have found a part-time job in a bookshop, at weekends.'],
      ],
      [
        ['**Ce qui me plaît le plus, c’est** la gentillesse des gens : tout le monde m’aide.', 'What I like most is how kind people are: everyone helps me.'],
        ['**Le plus difficile, c’est** l’accent québécois !', 'The hardest part is the Quebec accent!'],
        ['Je ne comprends pas encore tout, mais je progresse chaque jour.', 'I do not understand everything yet, but I am getting better every day.'],
      ],
      [
        ['**Et toi, quoi de neuf ?**', 'And you, what’s new?'],
        ['Écris-moi vite et embrasse ta famille pour moi.', 'Write to me soon and give your family a kiss from me.'],
      ],
      [
        ['**À bientôt,**', 'See you soon,'],
      ],
      [
        ['Kevin', 'Kevin'],
      ],
    ],
    words: 103,
    similar: [
      ['donner des nouvelles après votre premier mois dans un nouvel emploi', 'giving news after your first month in a new job'],
      ['raconter à votre famille votre première semaine à l’université', 'telling your family about your first week at university'],
      ['écrire à un ancien collègue après votre déménagement', 'writing to a former colleague after your move'],
    ],
  },
  {
    id: 't1-8', n: 8, title: ['Conseiller un ami', 'Giving a friend advice'], tag: ['Tu, informel', 'Tu, informal'],
    index: { title: ['Week-end dans votre ville', 'A weekend in your city'], kind: ['Conseiller', 'Giving advice'], to: ['Un ami', 'A friend'], register: ['Tu', 'Tu'] },
    prompt: [
      ['Un ami va passer un week-end dans votre ville et vous demande des conseils.', 'A friend is going to spend a weekend in your city and asks you for advice.'],
      ['Vous lui répondez : où loger, quoi visiter, où manger et comment se déplacer.', 'You answer: where to stay, what to visit, where to eat and how to get around.'],
      ['(60 mots minimum, 120 mots maximum)', '(60 words minimum, 120 words maximum)'],
    ],
    plan: [
      ['Se réjouir de sa visite.', 'Say you are happy about the visit.'],
      ['Conseiller un hébergement.', 'Recommend a place to stay.'],
      ['Proposer deux visites incontournables.', 'Suggest two places that must be seen.'],
      ['Recommander un endroit pour manger.', 'Recommend a place to eat.'],
      ['Parler des transports et proposer de se voir.', 'Talk about transport and suggest meeting.'],
    ],
    phrases: [
      ['Quelle bonne nouvelle !', 'What good news!'],
      ['Je te conseille de…', 'I advise you to…'],
      ['Ne manque surtout pas…', 'Whatever you do, do not miss…'],
      ['Tu devrais goûter…', 'You should try… (food)'],
      ['Le plus pratique, c’est…', 'The most practical way is…'],
      ['Si tu veux, on peut…', 'If you like, we can…'],
    ],
    model: [
      [
        ['Salut Hugo,', 'Hi Hugo,'],
      ],
      [
        ['**Quelle bonne nouvelle** que tu viennes à Montréal !', 'What good news that you are coming to Montreal!'],
        ['**Pour dormir, je te conseille** une auberge de jeunesse sur le Plateau : ce n’est pas cher et le quartier est très animé.', 'For somewhere to sleep, I recommend a youth hostel on the Plateau: it is not expensive and the area is very lively.'],
      ],
      [
        ['**Ne manque surtout pas** le Vieux-Montréal, avec ses petites rues pavées, et le mont Royal : la vue sur la ville est superbe au coucher du soleil.', 'Whatever you do, do not miss Old Montreal, with its little cobbled streets, and Mount Royal: the view over the city is superb at sunset.'],
        ['**Côté cuisine, tu devrais goûter** la poutine dans un petit restaurant du quartier.', 'As for food, you should try poutine in a small local restaurant.'],
      ],
      [
        ['**Le plus pratique, c’est** le métro : achète une carte pour le week-end.', 'The most practical way is the metro: buy a weekend pass.'],
      ],
      [
        ['**Si tu veux**, on peut se retrouver samedi soir pour dîner ensemble.', 'If you like, we can meet on Saturday evening and have dinner together.'],
        ['Dis-moi !', 'Tell me!'],
      ],
      [
        ['**À très bientôt,**', 'See you very soon,'],
      ],
      [
        ['Inès', 'Inès'],
      ],
    ],
    words: 100,
    similar: [
      ['conseiller un collègue qui cherche un appartement', 'advising a colleague who is looking for a flat'],
      ['recommander un bon médecin à une nouvelle voisine', 'recommending a good doctor to a new neighbour'],
      ['conseiller une amie qui veut apprendre le français', 'advising a friend who wants to learn French'],
    ],
  },
  {
    id: 't1-9', n: 9, title: ['Proposer une sortie à des collègues', 'Suggesting an outing to colleagues'], tag: ['Vous pluriel, entre collègues', 'Vous (plural), between colleagues'],
    index: { title: ['Sortie d’équipe', 'Team outing'], kind: ['Proposer', 'Suggesting'], to: ['Des collègues', 'Colleagues'], register: ['Vous (pluriel)', 'Vous (plural)'] },
    prompt: [
      ['Vous proposez à vos collègues une sortie après le travail pour mieux vous connaître.', 'You suggest an outing after work to your colleagues, to get to know one another better.'],
      ['Vous leur écrivez un courriel : activité, date, lieu, prix.', 'You write them an email: activity, date, place, price.'],
      ['Vous leur demandez de répondre.', 'You ask them to reply.'],
      ['(60 mots minimum, 120 mots maximum)', '(60 words minimum, 120 words maximum)'],
    ],
    plan: [
      ['Saluer le groupe.', 'Greet the group.'],
      ['Présenter l’idée et son objectif.', 'Present the idea and its purpose.'],
      ['Donner les détails : activité, date, lieu, prix.', 'Give the details: activity, date, place, price.'],
      ['Demander une réponse avant une date précise.', 'Ask for an answer before a precise date.'],
      ['Formule finale et signature.', 'Closing formula and signature.'],
    ],
    phrases: [
      ['J’ai une petite proposition à vous faire.', 'I have a little suggestion for you.'],
      ['Que diriez-vous de… ?', 'What would you say to…?'],
      ['Ce serait l’occasion de…', 'It would be a chance to…'],
      ['Le rendez-vous est fixé à…', 'We are meeting at…'],
      ['Merci de me répondre avant…', 'Please reply before…'],
      ['Au plaisir de…', 'Looking forward to…'],
    ],
    object: ['Objet : Sortie d’équipe vendredi prochain', 'Subject: Team outing next Friday'],
    model: [
      [
        ['Bonjour à tous,', 'Hello everyone,'],
      ],
      [
        ['**J’ai une petite proposition à vous faire** : **que diriez-vous d’**une soirée au bowling vendredi prochain, après le travail ?', 'I have a little suggestion for you: what would you say to an evening of bowling next Friday, after work?'],
        ['**Ce serait l’occasion de** mieux nous connaître en dehors du bureau, surtout avec nos trois nouveaux collègues.', 'It would be a chance to get to know one another better outside the office, especially with our three new colleagues.'],
      ],
      [
        ['**Le rendez-vous est fixé** à 18 heures au bowling de la rue Sainte-Catherine, à dix minutes à pied.', 'We are meeting at 6 p.m. at the bowling alley in rue Sainte-Catherine, a ten-minute walk away.'],
        ['Le prix est de 20 dollars par personne, avec deux parties et une pizza.', 'It costs 20 dollars per person, with two games and a pizza.'],
      ],
      [
        ['**Merci de me répondre avant mercredi** pour que je puisse réserver les pistes.', 'Please reply before Wednesday so that I can book the lanes.'],
      ],
      [
        ['**Au plaisir de partager ce moment avec vous !**', 'I look forward to sharing this moment with you!'],
      ],
      [
        ['Julie', 'Julie'],
      ],
    ],
    words: 92,
    similar: [
      ['proposer un pique-nique aux parents de l’école', 'suggesting a picnic to the parents at the school'],
      ['organiser un covoiturage avec des collègues', 'organising a car share with colleagues'],
      ['proposer un club de lecture à vos voisins', 'suggesting a book club to your neighbours'],
    ],
  },
  {
    id: 't1-10', n: 10, title: ['Signaler un problème', 'Reporting a problem'], tag: ['Vous, poli', 'Vous, polite'],
    index: { title: ['Panne de chauffage', 'Heating failure'], kind: ['Signaler un problème', 'Reporting a problem'], to: ['Un propriétaire', 'A landlord'], register: ['Vous', 'Vous'] },
    prompt: [
      ['Le chauffage de votre appartement ne fonctionne plus depuis trois jours.', 'The heating in your flat has not been working for three days.'],
      ['Vous écrivez à votre propriétaire pour décrire le problème, expliquer les conséquences et demander une intervention rapide.', 'You write to your landlord to describe the problem, explain the consequences and ask for a quick repair.'],
      ['(60 mots minimum, 120 mots maximum)', '(60 words minimum, 120 words maximum)'],
    ],
    plan: [
      ['Écrire un objet clair.', 'Write a clear subject line.'],
      ['Décrire le problème : quoi, depuis quand.', 'Describe the problem: what, since when.'],
      ['Expliquer les conséquences.', 'Explain the consequences.'],
      ['Faire une demande précise et donner ses disponibilités.', 'Make a precise request and say when you are free.'],
      ['Formule finale et signature.', 'Closing formula and signature.'],
    ],
    phrases: [
      ['Je me permets de vous contacter au sujet de…', 'I am contacting you about…'],
      ['Depuis lundi, … ne fonctionne plus.', 'Since Monday, … has not been working.'],
      ['Malgré mes efforts, …', 'In spite of my efforts, …'],
      ['Cette situation devient difficile, car…', 'The situation is becoming difficult, because…'],
      ['Je vous serais reconnaissant(e) de…', 'I would be grateful if you could…'],
      ['Je reste disponible…', 'I remain available…'],
    ],
    object: ['Objet : Panne de chauffage, appartement 12', 'Subject: Heating breakdown, flat 12'],
    model: [
      [
        ['Bonjour Monsieur Gagnon,', 'Hello Mr Gagnon,'],
      ],
      [
        ['**Je me permets de vous contacter au sujet d’**un problème urgent.', 'I am contacting you about an urgent problem.'],
        ['**Depuis lundi**, le chauffage de mon appartement **ne fonctionne plus**.', 'Since Monday, the heating in my flat has not been working.'],
        ['**Malgré mes efforts** pour le rallumer, rien n’a changé.', 'In spite of my efforts to turn it back on, nothing has changed.'],
      ],
      [
        ['**Cette situation devient difficile, car** il fait moins de 15 degrés dans le salon et ma fille de trois ans commence à tousser.', 'The situation is becoming difficult, because it is less than 15 degrees in the living room and my three-year-old daughter is starting to cough.'],
      ],
      [
        ['**Je vous serais reconnaissante d’**envoyer un technicien le plus rapidement possible.', 'I would be grateful if you could send a technician as quickly as possible.'],
        ['**Je reste disponible** tous les jours après 16 heures.', 'I am available every day after 4 p.m.'],
      ],
      [
        ['**Je vous remercie de votre compréhension.**', 'Thank you for your understanding.'],
      ],
      [
        ['**Cordialement,**', 'Kind regards,'],
      ],
      [
        ['Fatou Diop', 'Fatou Diop'],
      ],
    ],
    words: 85,
    similar: [
      ['signaler un colis endommagé à un site de vente en ligne', 'reporting a damaged parcel to an online shop'],
      ['se plaindre du bruit auprès du syndic de l’immeuble', 'complaining about noise to the building’s manager'],
      ['signaler une erreur sur une facture', 'reporting a mistake on a bill'],
    ],
  },
  {
    id: 't1-11', n: 11, title: ['Annoncer une bonne nouvelle', 'Sharing good news'], tag: ['Tu, informel', 'Tu, informal'],
    index: { title: ['Nouvel emploi', 'New job'], kind: ['Annoncer une nouvelle', 'Sharing news'], to: ['Une cousine', 'A cousin'], register: ['Tu', 'Tu'] },
    prompt: [
      ['Vous venez d’obtenir le poste que vous vouliez.', 'You have just got the job you wanted.'],
      ['Vous écrivez à votre cousine pour lui annoncer la nouvelle : le poste, ce qui va changer pour vous, et vous lui proposez de fêter ça.', 'You write to your cousin to tell her the news: the job, what is going to change for you, and you suggest celebrating.'],
      ['(60 mots minimum, 120 mots maximum)', '(60 words minimum, 120 words maximum)'],
    ],
    plan: [
      ['Annoncer la nouvelle avec enthousiasme.', 'Announce the news with enthusiasm.'],
      ['Décrire le poste.', 'Describe the job.'],
      ['Dire ce qui va changer.', 'Say what is going to change.'],
      ['Proposer de fêter ça.', 'Suggest celebrating.'],
      ['Formule finale et signature.', 'Closing formula and signature.'],
    ],
    phrases: [
      ['J’ai une super nouvelle à t’annoncer : …', 'I have some great news for you: …'],
      ['Je suis tellement content(e) !', 'I am so happy!'],
      ['Il s’agit d’un poste de…', 'It is a job as…'],
      ['Ça va changer beaucoup de choses : …', 'It is going to change a lot of things: …'],
      ['En revanche, …', 'On the other hand, …'],
      ['Il faut fêter ça !', 'We have to celebrate!'],
    ],
    model: [
      [
        ['Coucou Aminata !', 'Hey Aminata!'],
      ],
      [
        ['**J’ai une super nouvelle à t’annoncer** : j’ai obtenu le poste que je voulais !', 'I have some great news for you: I got the job I wanted!'],
        ['**Je suis tellement content** : après quatre entretiens, je n’y croyais plus.', 'I am so happy: after four interviews, I had stopped believing in it.'],
      ],
      [
        ['**Il s’agit d’un poste d’**ingénieur en génie civil, dans une équipe qui construit des ponts.', 'It is a job as a civil engineer, in a team that builds bridges.'],
        ['Je commence le 3 mars.', 'I start on 3 March.'],
      ],
      [
        ['**Ça va changer beaucoup de choses** : je vais enfin travailler dans mon domaine et je pourrai louer un appartement plus grand.', 'It is going to change a lot of things: I will finally work in my field and I will be able to rent a bigger flat.'],
        ['**En revanche**, je devrai me lever plus tôt, car les bureaux sont loin !', 'On the other hand, I will have to get up earlier, because the offices are far away!'],
      ],
      [
        ['**Il faut fêter ça !**', 'We have to celebrate!'],
        ['Tu es libre samedi soir ?', 'Are you free on Saturday evening?'],
        ['Je t’invite au restaurant.', 'I am taking you to a restaurant.'],
      ],
      [
        ['**Grosses bises,**', 'Lots of love,'],
      ],
      [
        ['Moussa', 'Moussa'],
      ],
    ],
    words: 96,
    similar: [
      ['annoncer la naissance d’un bébé à des amis', 'announcing the birth of a baby to friends'],
      ['annoncer votre réussite à un examen à votre professeur', 'telling your teacher you have passed an exam'],
      ['annoncer vos fiançailles à votre famille', 'announcing your engagement to your family'],
    ],
  },
  {
    id: 't1-12', n: 12, title: ['Organiser une fête de départ', 'Organising a leaving party'], tag: ['Vous pluriel, entre collègues', 'Vous (plural), between colleagues'],
    index: { title: ['Départ à la retraite', 'Retirement'], kind: ['Organiser', 'Organising'], to: ['Des collègues', 'Colleagues'], register: ['Vous (pluriel)', 'Vous (plural)'] },
    prompt: [
      ['Votre collègue Pierre part à la retraite.', 'Your colleague Pierre is retiring.'],
      ['Vous écrivez aux autres collègues, sans que Pierre le sache, pour organiser une fête surprise (date, lieu, cadeau, participation).', 'You write to the other colleagues, without Pierre knowing, to organise a surprise party (date, place, present, contribution).'],
      ['(60 mots minimum, 120 mots maximum)', '(60 words minimum, 120 words maximum)'],
    ],
    plan: [
      ['Annoncer l’objet du message et le secret.', 'Say what the message is about, and that it is a secret.'],
      ['Donner la date et le lieu.', 'Give the date and the place.'],
      ['Proposer un cadeau et une participation.', 'Suggest a present and a contribution.'],
      ['Répartir les tâches.', 'Share out the tasks.'],
      ['Demander une réponse.', 'Ask for an answer.'],
    ],
    phrases: [
      ['Comme vous le savez, …', 'As you know, …'],
      ['Je vous propose d’organiser…', 'I suggest that we organise…'],
      ['Pour le cadeau, j’ai pensé à…', 'For the present, I thought of…'],
      ['Chacun pourrait participer à hauteur de…', 'Everyone could contribute… (an amount)'],
      ['Qui peut s’occuper de… ?', 'Who can take care of…?'],
      ['Chut, c’est une surprise !', 'Shh, it is a surprise!'],
    ],
    object: ['Objet : Surprise pour Pierre, à ne pas transférer !', 'Subject: Surprise for Pierre, do not forward!'],
    model: [
      [
        ['Bonjour à tous,', 'Hello everyone,'],
      ],
      [
        ['**Comme vous le savez**, Pierre part à la retraite à la fin du mois.', 'As you know, Pierre is retiring at the end of the month.'],
        ['**Je vous propose d’organiser** une petite fête surprise le vendredi 28, à 16 heures, dans la salle de réunion du 2e étage.', 'I suggest that we organise a little surprise party on Friday 28, at 4 p.m., in the meeting room on the 2nd floor.'],
      ],
      [
        ['**Pour le cadeau, j’ai pensé à** un vélo électrique, puisqu’il adore les balades.', 'For the present, I thought of an electric bike, since he loves going for rides.'],
        ['**Chacun pourrait participer à hauteur de** 20 dollars : j’ai déposé une enveloppe dans mon bureau.', 'Everyone could put in 20 dollars: I have left an envelope in my office.'],
      ],
      [
        ['**Qui peut s’occuper** du gâteau et des boissons ?', 'Who can take care of the cake and the drinks?'],
        ['Merci de me répondre avant mardi.', 'Please reply before Tuesday.'],
      ],
      [
        ['**Et surtout, chut : c’est une surprise !**', 'And above all, shh: it is a surprise!'],
      ],
      [
        ['Claire', 'Claire'],
      ],
    ],
    words: 88,
    similar: [
      ['organiser un cadeau collectif pour la naissance du bébé d’une collègue', 'organising a group present for the birth of a colleague’s baby'],
      ['préparer l’anniversaire surprise d’un ami', 'preparing a friend’s surprise birthday'],
      ['organiser une fête de fin d’année avec des voisins', 'organising an end-of-year party with neighbours'],
    ],
  },
];
