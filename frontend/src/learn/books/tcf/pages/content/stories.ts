// Task 2: ten stories. The French comes from the guide « TCF Canada, Expression écrite ».
import type { Story } from '../../types';

export const STORIES: Story[] = [
  {
    id: 't2-1', n: 1, title: ['Mon premier hiver au Canada', 'My first Canadian winter'], tag: ['Pour : les lecteurs de votre blog', 'For: the readers of your blog'],
    index: { support: ['Blog personnel', 'Personal blog'], tell: ['Une expérience d’installation', 'Settling in'] },
    prompt: [
      ['Vous avez passé votre premier hiver au Canada.', 'You have spent your first winter in Canada.'],
      ['Vous racontez cette expérience sur votre blog : comment vous vous êtes préparé(e), ce qui s’est passé et ce que vous en retenez.', 'You tell the story on your blog: how you got ready, what happened and what you remember from it.'],
      ['(120 mots minimum, 150 mots maximum)', '(120 words minimum, 150 words maximum)'],
    ],
    plan: [
      ['Titre et accroche.', 'Title and hook.'],
      ['Contexte : l’arrivée, les craintes.', 'Context: the arrival, the fears.'],
      ['Déroulement : la préparation, le premier grand froid, une activité.', 'What happened: getting ready, the first real cold, an activity.'],
      ['Bilan et conseil aux lecteurs.', 'What you learned and some advice for your readers.'],
    ],
    phrases: [
      ['Tout le monde m’avait prévenu(e) : …', 'Everyone had warned me: …'],
      ['Le premier matin, …', 'The first morning, …'],
      ['Je ne m’attendais pas à…', 'I was not expecting…'],
      ['Au début, j’avais peur de…', 'At first, I was afraid of…'],
      ['Finalement, …', 'In the end, …'],
      ['Mon conseil : …', 'My advice: …'],
    ],
    heading: ['Mon premier hiver canadien : même pas peur !', 'My first Canadian winter: not even scared!'],
    model: [
      [
        ['**Tout le monde m’avait prévenu** : l’hiver québécois est terrible.', 'Everyone had warned me: winter in Quebec is terrible.'],
        ['**Quand je suis arrivé** de Dakar en novembre, moi qui n’avais jamais vu la neige, **j’avais** donc très peur du froid.', 'When I arrived from Dakar in November, having never seen snow, I was therefore very afraid of the cold.'],
      ],
      [
        ['**D’abord**, j’ai suivi les conseils de mes voisins : j’ai acheté un long manteau, des bottes chaudes et des gants.', 'First, I followed my neighbours’ advice: I bought a long coat, warm boots and gloves.'],
        ['**Puis**, un matin de janvier, le thermomètre **indiquait** moins trente degrés.', 'Then, one morning in January, the thermometer said minus thirty degrees.'],
        ['**Je ne m’attendais pas à** ça : mes cils ont gelé en dix minutes !', 'I was not expecting that: my eyelashes froze in ten minutes!'],
        ['**Pourtant**, la ville **était** magnifique sous la neige.', 'And yet the city was beautiful under the snow.'],
        ['**Le week-end suivant**, des amis m’ont emmené faire du patin sur un lac gelé : **quel bonheur** !', 'The following weekend, some friends took me skating on a frozen lake: what a joy!'],
      ],
      [
        ['**Finalement, cet hiver m’a appris** qu’il n’y a pas de mauvais temps, seulement de mauvais vêtements.', 'In the end, this winter taught me that there is no bad weather, only bad clothes.'],
        ['**Mon conseil** : sortez, même quand il fait froid.', 'My advice: go out, even when it is cold.'],
        ['**Et vous, comment avez-vous vécu votre premier hiver ?**', 'And you, how did you find your first winter?'],
      ],
    ],
    words: 129, headingWords: 7,
    similar: [
      ['votre premier mois dans une nouvelle ville', 'your first month in a new city'],
      ['votre déménagement dans un autre pays', 'your move to another country'],
      ['votre première rentrée dans une école étrangère', 'your first day at school in a foreign country'],
    ],
  },
  {
    id: 't2-2', n: 2, title: ['Une fête traditionnelle', 'A traditional festival'], tag: ['Pour : les lecteurs de votre blog de voyage', 'For: the readers of your travel blog'],
    index: { support: ['Blog de voyage', 'Travel blog'], tell: ['Un événement culturel', 'A cultural event'] },
    prompt: [
      ['Vous avez participé à une fête traditionnelle dans un pays étranger.', 'You took part in a traditional festival in a foreign country.'],
      ['Vous racontez ce moment sur votre blog pour le partager avec vos lecteurs : ce qui s’est passé et pourquoi vous avez aimé ce moment.', 'You tell the story on your blog to share it with your readers: what happened and why you loved it.'],
      ['(120 mots minimum, 150 mots maximum)', '(120 words minimum, 150 words maximum)'],
    ],
    plan: [
      ['Titre et accroche.', 'Title and hook.'],
      ['Contexte : où, quand, avec qui.', 'Context: where, when, with whom.'],
      ['Déroulement : les étapes de la fête, les détails (couleurs, musique, plats).', 'What happened: the stages of the festival, the details (colours, music, dishes).'],
      ['Pourquoi vous avez aimé, et une invitation aux lecteurs.', 'Why you loved it, and an invitation to your readers.'],
    ],
    phrases: [
      ['L’été dernier, j’ai eu la chance de…', 'Last summer, I was lucky enough to…'],
      ['Dès le matin, …', 'From early morning, …'],
      ['L’ambiance était…', 'The atmosphere was…'],
      ['Ce qui m’a le plus touché(e), c’est…', 'What touched me most was…'],
      ['Je n’oublierai jamais…', 'I will never forget…'],
      ['Si vous passez par…, ne manquez pas…', 'If you are passing through…, do not miss…'],
    ],
    heading: ['La Saint-Jean-Baptiste, une fête inoubliable', 'La Saint-Jean-Baptiste, an unforgettable festival'],
    model: [
      [
        ['**L’été dernier, j’ai eu la chance de** fêter la Saint-Jean-Baptiste à Québec avec ma famille d’accueil.', 'Last summer, I was lucky enough to celebrate Saint-Jean-Baptiste in Quebec City with my host family.'],
        ['**C’est** la fête nationale du Québec, le 24 juin.', 'It is Quebec’s national holiday, on 24 June.'],
      ],
      [
        ['**Dès le matin**, les rues **étaient** décorées de drapeaux bleus et blancs.', 'From early morning, the streets were decorated with blue and white flags.'],
        ['Des enfants, le visage peint en bleu, **couraient** partout.', 'Children with their faces painted blue were running everywhere.'],
        ['**L’après-midi**, nous avons pique-niqué dans un grand parc, **pendant que** des groupes **jouaient** de la musique traditionnelle.', 'In the afternoon, we had a picnic in a big park, while bands were playing traditional music.'],
        ['**Le soir**, des milliers de personnes se sont réunies autour d’un immense feu de joie.', 'In the evening, thousands of people gathered around a huge bonfire.'],
        ['**À minuit**, tout le monde a chanté ensemble.', 'At midnight, everyone sang together.'],
      ],
      [
        ['**Ce qui m’a le plus touché, c’est** l’accueil des gens : des inconnus m’ont offert à manger et m’ont appris les paroles des chansons.', 'What touched me most was the way people welcomed me: strangers offered me food and taught me the words of the songs.'],
        ['**Je n’oublierai jamais** ce sentiment d’appartenir à une grande famille.', 'I will never forget that feeling of belonging to one big family.'],
      ],
      [
        ['**Si vous passez par le Québec en juin, ne manquez pas** cette fête !', 'If you are passing through Quebec in June, do not miss this festival!'],
      ],
    ],
    words: 132, headingWords: 5,
    similar: [
      ['un mariage traditionnel dans votre pays', 'a traditional wedding in your country'],
      ['le carnaval d’une grande ville', 'a big city’s carnival'],
      ['une fête de fin d’année vécue à l’étranger', 'an end-of-year celebration you spent abroad'],
    ],
  },
  {
    id: 't2-3', n: 3, title: ['Mon premier jour dans un nouvel emploi', 'My first day in a new job'], tag: ['Pour : vos collègues, lecteurs du journal interne', 'For: your colleagues, who read the company newsletter'],
    index: { support: ['Journal de l’entreprise', 'Company newsletter'], tell: ['Une expérience professionnelle', 'An experience at work'] },
    prompt: [
      ['Le journal de votre entreprise demande aux nouveaux employés de raconter leur première journée.', 'Your company newsletter asks new employees to tell the story of their first day.'],
      ['Vous écrivez un article : votre arrivée, les personnes rencontrées, vos premières tâches et vos impressions.', 'You write an article: your arrival, the people you met, your first tasks and your impressions.'],
      ['(120 mots minimum, 150 mots maximum)', '(120 words minimum, 150 words maximum)'],
    ],
    plan: [
      ['Titre et présentation rapide.', 'Title and a quick introduction.'],
      ['L’arrivée et l’accueil.', 'The arrival and the welcome.'],
      ['Les rencontres et les premières tâches.', 'The people you met and your first tasks.'],
      ['Impressions et remerciements.', 'Impressions and thanks.'],
    ],
    phrases: [
      ['Le lundi 4 mars, j’ai franchi pour la première fois…', 'On Monday 4 March, I walked for the first time through…'],
      ['J’étais à la fois… et…', 'I was both… and…'],
      ['On m’a présenté(e) à…', 'I was introduced to…'],
      ['L’après-midi, j’ai participé à…', 'In the afternoon, I took part in…'],
      ['J’ai tout de suite apprécié…', 'I liked… straight away'],
      ['Je tiens à remercier…', 'I would like to thank…'],
    ],
    heading: ['Mon premier jour parmi vous', 'My first day among you'],
    model: [
      [
        ['**Le lundi 4 mars, j’ai franchi pour la première fois** la porte de notre bureau de Laval, en tant que technicienne en informatique.', 'On Monday 4 March, I walked through the door of our Laval office for the first time, as an IT technician.'],
        ['**J’étais à la fois** impatiente **et** un peu stressée.', 'I was both impatient and a little stressed.'],
      ],
      [
        ['**Dès mon arrivée**, Martine, de l’accueil, m’a offert un café et m’a fait visiter les locaux.', 'As soon as I arrived, Martine, from reception, offered me a coffee and showed me around the premises.'],
        ['**Ensuite, on m’a présentée à** toute l’équipe du soutien technique.', 'Then I was introduced to the whole technical support team.'],
        ['Mon chef, Paul, m’a expliqué mes missions pour les trois premiers mois.', 'My manager, Paul, explained my duties for the first three months.'],
        ['**L’après-midi, j’ai participé à** ma première réunion : je ne comprenais pas encore tous les sigles, **mais** chacun a pris le temps de m’expliquer.', 'In the afternoon, I took part in my first meeting: I did not understand all the acronyms yet, but everyone took the time to explain them to me.'],
        ['**À 17 heures**, j’avais déjà réparé trois ordinateurs !', 'By 5 p.m., I had already repaired three computers!'],
      ],
      [
        ['**J’ai tout de suite apprécié** l’ambiance détendue et l’entraide entre collègues.', 'I liked the relaxed atmosphere and the way colleagues help one another straight away.'],
        ['**Je tiens à remercier** toutes les personnes qui ont rendu cette première journée si agréable.', 'I would like to thank everyone who made this first day so pleasant.'],
        ['**J’ai hâte de** travailler avec vous !', 'I can’t wait to work with you!'],
      ],
    ],
    words: 133, headingWords: 5,
    similar: [
      ['votre premier jour à l’université', 'your first day at university'],
      ['votre première semaine de stage', 'your first week as a trainee'],
      ['votre premier jour comme bénévole dans un hôpital', 'your first day as a volunteer in a hospital'],
    ],
  },
  {
    id: 't2-4', n: 4, title: ['Une journée de bénévolat', 'A day of volunteering'], tag: ['Pour : les visiteurs du site de l’association', 'For: the visitors of the association’s website'],
    index: { support: ['Site d’une association', 'Website of a charity'], tell: ['Un engagement', 'A commitment'] },
    prompt: [
      ['Vous avez participé à une journée de bénévolat.', 'You took part in a day of volunteering.'],
      ['L’association vous demande de raconter cette expérience sur son site Internet pour donner envie à d’autres personnes de s’engager.', 'The association asks you to tell the story of this experience on its website, to encourage other people to get involved.'],
      ['(120 mots minimum, 150 mots maximum)', '(120 words minimum, 150 words maximum)'],
    ],
    plan: [
      ['Titre et contexte : quelle association, pourquoi.', 'Title and context: which association, why.'],
      ['Déroulement de la journée.', 'How the day went.'],
      ['Une rencontre ou un moment marquant.', 'A meeting or a moment you remember.'],
      ['Bilan et appel aux lecteurs.', 'What you learned and an appeal to readers.'],
    ],
    phrases: [
      ['Je cherchais depuis longtemps un moyen de…', 'I had been looking for a way to… for a long time'],
      ['Nous avons commencé par…', 'We began by…'],
      ['Le moment le plus émouvant a été…', 'The most moving moment was…'],
      ['J’ai été surpris(e) de…', 'I was surprised by…'],
      ['Cette journée m’a appris que…', 'This day taught me that…'],
      ['Rejoignez-nous : …', 'Join us: …'],
    ],
    heading: ['Bénévole d’un jour, heureux pour toujours', 'Volunteer for a day, happy for ever'],
    model: [
      [
        ['**Je cherchais depuis longtemps un moyen de** me rendre utile dans mon quartier.', 'I had been looking for a way to be useful in my neighbourhood for a long time.'],
        ['**Samedi dernier**, j’ai donc rejoint, avec une amie, la banque alimentaire de Rosemont.', 'So last Saturday, with a friend, I joined the Rosemont food bank.'],
      ],
      [
        ['**Nous avons commencé par** trier les dons : des pâtes, des conserves, des fruits frais.', 'We began by sorting the donations: pasta, tins, fresh fruit.'],
        ['**Ensuite**, nous avons préparé une centaine de paniers pour les familles.', 'Then we prepared about a hundred baskets for families.'],
        ['**Vers midi**, les premières personnes sont arrivées.', 'Around midday, the first people arrived.'],
        ['**Le moment le plus émouvant a été** la visite d’une maman avec ses trois enfants : elle nous a remerciés les larmes aux yeux.', 'The most moving moment was the visit of a mother with her three children: she thanked us with tears in her eyes.'],
        ['Ses enfants ont choisi eux-mêmes des pommes et des biscuits.', 'Her children chose apples and biscuits themselves.'],
      ],
      [
        ['**J’ai été surpris de** l’énergie des autres bénévoles, qui **venaient** de tous les horizons : étudiants, retraités, nouveaux arrivants.', 'I was surprised by the energy of the other volunteers, who came from all walks of life: students, retired people, newcomers.'],
        ['**Cette journée m’a appris que** quelques heures suffisent pour changer le quotidien de quelqu’un.', 'This day taught me that a few hours are enough to change someone’s everyday life.'],
      ],
      [
        ['**Vous avez un samedi de libre ?**', 'Do you have a free Saturday?'],
        ['**Rejoignez-nous !**', 'Join us!'],
      ],
    ],
    words: 130, headingWords: 6,
    similar: [
      ['une journée de nettoyage d’un parc', 'a day spent cleaning up a park'],
      ['votre aide dans un refuge pour animaux', 'helping in an animal shelter'],
      ['votre participation à une collecte de sang', 'taking part in a blood drive'],
    ],
  },
  {
    id: 't2-5', n: 5, title: ['Un voyage inoubliable', 'An unforgettable trip'], tag: ['Pour : les lecteurs de votre blog de voyage', 'For: the readers of your travel blog'],
    index: { support: ['Blog de voyage', 'Travel blog'], tell: ['Un voyage', 'A trip'] },
    prompt: [
      ['Vous racontez sur votre blog un voyage qui vous a marqué(e) : où vous êtes allé(e), ce que vous avez fait et pourquoi ce voyage a été si important pour vous.', 'You tell the story, on your blog, of a trip that left its mark on you: where you went, what you did and why this trip was so important to you.'],
      ['(120 mots minimum, 150 mots maximum)', '(120 words minimum, 150 words maximum)'],
    ],
    plan: [
      ['Titre et accroche.', 'Title and hook.'],
      ['Contexte : destination, durée, compagnons.', 'Context: destination, length, companions.'],
      ['Deux moments forts, avec des détails.', 'Two highlights, with details.'],
      ['Pourquoi ce voyage compte, et un conseil.', 'Why this trip matters, and a piece of advice.'],
    ],
    phrases: [
      ['Il y a deux ans, j’ai réalisé un rêve : …', 'Two years ago, I made a dream come true: …'],
      ['Le premier jour, …', 'On the first day, …'],
      ['Le lendemain, …', 'The next day, …'],
      ['Je n’avais jamais vu…', 'I had never seen…'],
      ['Ce voyage m’a changé(e) : …', 'This trip changed me: …'],
      ['Si vous en avez l’occasion, …', 'If you have the chance, …'],
    ],
    heading: ['Trois jours en Gaspésie : ce que je retiens', 'Three days in Gaspésie: what I remember'],
    model: [
      [
        ['**Il y a deux ans, j’ai réalisé un rêve** : faire le tour de la Gaspésie en voiture avec ma meilleure amie.', 'Two years ago, I made a dream come true: touring Gaspésie by car with my best friend.'],
      ],
      [
        ['**Le premier jour**, nous avons roulé le long du fleuve.', 'On the first day, we drove along the river.'],
        ['Le paysage **était** splendide : des falaises, des phares, de petits villages colorés.', 'The scenery was splendid: cliffs, lighthouses, colourful little villages.'],
        ['**Le lendemain**, nous sommes allées au rocher Percé, un rocher géant au milieu de la mer.', 'The next day, we went to Percé Rock, a giant rock in the middle of the sea.'],
        ['**Ensuite**, nous avons pris un bateau pour l’île Bonaventure, où vivent des milliers d’oiseaux.', 'Then we took a boat to Bonaventure Island, where thousands of birds live.'],
        ['**Je n’avais jamais vu** autant de fous de Bassan !', 'I had never seen so many northern gannets!'],
      ],
      [
        ['**Ce voyage m’a changée** : j’ai compris qu’il n’est pas nécessaire d’aller au bout du monde pour être émerveillée.', 'This trip changed me: I understood that there is no need to go to the ends of the earth to be filled with wonder.'],
        ['**De plus**, il a rendu notre amitié encore plus forte.', 'What is more, it made our friendship even stronger.'],
      ],
      [
        ['**Si vous en avez l’occasion**, partez en Gaspésie en septembre : il y a moins de touristes et les couleurs sont magnifiques !', 'If you have the chance, go to Gaspésie in September: there are fewer tourists and the colours are magnificent!'],
      ],
    ],
    words: 131, headingWords: 8,
    similar: [
      ['votre premier voyage seul(e)', 'your first trip on your own'],
      ['un week-end à la montagne', 'a weekend in the mountains'],
      ['la visite d’une ville historique', 'visiting a historic town'],
    ],
  },
  {
    id: 't2-6', n: 6, title: ['Un festival de musique', 'A music festival'], tag: ['Pour : les habitants du quartier', 'For: the people of the neighbourhood'],
    index: { support: ['Journal du quartier', 'Neighbourhood newspaper'], tell: ['Un spectacle', 'A show'] },
    prompt: [
      ['Vous avez assisté à un festival de musique dans votre ville.', 'You went to a music festival in your city.'],
      ['Vous écrivez un article pour le journal de votre quartier : vous racontez la soirée et vous donnez votre avis sur l’événement.', 'You write an article for your neighbourhood newspaper: you describe the evening and you give your opinion on the event.'],
      ['(120 mots minimum, 150 mots maximum)', '(120 words minimum, 150 words maximum)'],
    ],
    plan: [
      ['Titre et présentation de l’événement.', 'Title and presentation of the event.'],
      ['L’arrivée et l’ambiance.', 'The arrival and the atmosphere.'],
      ['Le concert : les moments forts.', 'The concert: the highlights.'],
      ['Avis : points positifs, un point négatif, recommandation.', 'Your opinion: good points, one weak point, a recommendation.'],
    ],
    phrases: [
      ['Vendredi dernier s’est tenu…', 'Last Friday … was held'],
      ['Dès notre arrivée, …', 'As soon as we arrived, …'],
      ['Le public était…', 'The audience was…'],
      ['Le moment fort de la soirée a été…', 'The highlight of the evening was…'],
      ['Seul petit bémol : …', 'One small complaint: …'],
      ['Je recommande vivement…', 'I warmly recommend…'],
    ],
    heading: ['Le Festival des voisins, un succès !', 'The Neighbours’ Festival, a success!'],
    model: [
      [
        ['**Vendredi dernier s’est tenu** le premier Festival des voisins, au parc Lafontaine.', 'Last Friday the first Neighbours’ Festival was held at Parc Lafontaine.'],
        ['Je m’y suis rendu avec mes enfants, curieux de découvrir cette nouveauté.', 'I went with my children, curious to discover something new.'],
      ],
      [
        ['**Dès notre arrivée**, l’ambiance **était** joyeuse : des familles **pique-niquaient** sur l’herbe et des musiciens **jouaient** entre les arbres.', 'As soon as we arrived, the atmosphere was joyful: families were picnicking on the grass and musicians were playing among the trees.'],
        ['Des bénévoles distribuaient de la limonade fraîche.', 'Volunteers were handing out cool lemonade.'],
        ['**Vers 20 heures**, un groupe de jazz local est monté sur scène.', 'Around 8 p.m., a local jazz band came on stage.'],
        ['**Le moment fort de la soirée a été** la dernière chanson, quand le chanteur a invité les enfants à danser avec lui.', 'The highlight of the evening was the last song, when the singer invited the children to dance with him.'],
        ['Mes deux filles **étaient** aux anges !', 'My two daughters were over the moon!'],
      ],
      [
        ['**J’ai particulièrement apprécié** la gratuité du festival et la présence de stands de cuisine du monde.', 'I particularly liked the fact that the festival was free, and the stalls with food from around the world.'],
        ['**Seul petit bémol** : il n’y avait pas assez de toilettes pour tout le monde.', 'One small complaint: there were not enough toilets for everyone.'],
      ],
      [
        ['**Je recommande vivement** cet événement, qui rapproche vraiment les habitants.', 'I warmly recommend this event, which really brings local people together.'],
        ['Vivement l’année prochaine !', 'I can’t wait for next year!'],
      ],
    ],
    words: 132, headingWords: 6,
    similar: [
      ['une pièce de théâtre que vous avez vue', 'a play you have seen'],
      ['une exposition dans un musée', 'an exhibition in a museum'],
      ['un match sportif important', 'an important sports match'],
    ],
  },
  {
    id: 't2-7', n: 7, title: ['Une personne qui m’a aidé(e)', 'Someone who helped me'], tag: ['Pour : les visiteurs du site de témoignages', 'For: the visitors of the website'],
    index: { support: ['Site de témoignages', 'Website of personal stories'], tell: ['Une rencontre', 'Meeting someone'] },
    prompt: [
      ['Un site de témoignages demande à ses lecteurs de raconter une rencontre qui a changé leur vie.', 'A website for personal stories asks its readers to write about a meeting that changed their life.'],
      ['Vous racontez comment une personne vous a aidé(e) dans un moment difficile.', 'You tell how someone helped you at a difficult moment.'],
      ['(120 mots minimum, 150 mots maximum)', '(120 words minimum, 150 words maximum)'],
    ],
    plan: [
      ['Titre et situation difficile.', 'Title and difficult situation.'],
      ['La rencontre.', 'The meeting.'],
      ['Ce que la personne a fait pour vous.', 'What the person did for you.'],
      ['Ce que cette rencontre a changé, et un message.', 'What this meeting changed, and a message.'],
    ],
    phrases: [
      ['À cette époque, je traversais…', 'At that time, I was going through…'],
      ['C’est alors que j’ai rencontré…', 'That’s when I met…'],
      ['Elle m’a appris à…', 'She taught me to…'],
      ['Sans elle, je n’aurais jamais…', 'Without her, I would never have…'],
      ['Aujourd’hui, …', 'Today, …'],
      ['À mon tour, j’essaie de…', 'In my turn, I try to…'],
    ],
    heading: ['Madame Nguyen, ma bonne étoile', 'Madame Nguyen, my lucky star'],
    model: [
      [
        ['**À cette époque, je traversais** une période difficile : je venais d’arriver au Canada, je ne connaissais personne et je ne trouvais pas de travail.', 'At that time, I was going through a difficult period: I had just arrived in Canada, I did not know anyone and I could not find work.'],
      ],
      [
        ['**C’est alors que j’ai rencontré** Madame Nguyen, une retraitée qui **donnait** des cours de français gratuits à la bibliothèque.', 'That’s when I met Madame Nguyen, a retired woman who gave free French lessons at the library.'],
        ['**Chaque mardi**, elle m’aidait à préparer mon CV et mes entretiens.', 'Every Tuesday, she helped me prepare my CV and my interviews.'],
        ['Elle corrigeait mes fautes avec patience et me faisait lire le journal à voix haute.', 'She corrected my mistakes patiently and had me read the newspaper aloud.'],
        ['**Un jour**, elle m’a même présenté à un ancien collègue qui cherchait un comptable.', 'One day, she even introduced me to a former colleague who was looking for an accountant.'],
      ],
      [
        ['**Sans elle, je n’aurais jamais** obtenu ce premier emploi.', 'Without her, I would never have got that first job.'],
        ['**Mais surtout**, elle m’a redonné confiance en moi.', 'But above all, she gave me back my self-confidence.'],
        ['**Aujourd’hui**, je parle français couramment et je travaille dans un grand cabinet.', 'Today, I speak French fluently and I work in a large firm.'],
      ],
      [
        ['**À mon tour, j’essaie d’**aider les nouveaux arrivants de mon quartier.', 'Now it is my turn: I try to help the newcomers in my neighbourhood.'],
        ['**Et vous, avez-vous rencontré une personne qui a changé votre vie ?**', 'And you, have you met someone who changed your life?'],
      ],
    ],
    words: 134, headingWords: 5,
    similar: [
      ['un professeur qui vous a marqué(e)', 'a teacher who left a mark on you'],
      ['un voisin devenu un ami', 'a neighbour who became a friend'],
      ['un inconnu qui vous a aidé(e) en voyage', 'a stranger who helped you on a trip'],
    ],
  },
  {
    id: 't2-8', n: 8, title: ['Un voyage qui a mal commencé', 'A trip that started badly'], tag: ['Pour : les membres d’un forum de voyageurs', 'For: the members of a travellers’ forum'],
    index: { support: ['Forum de voyageurs', 'Travellers’ forum'], tell: ['Un problème et sa solution', 'A problem and its solution'] },
    prompt: [
      ['Vous avez vécu un problème pendant un voyage (vol annulé, bagage perdu…).', 'You had a problem during a trip (cancelled flight, lost luggage…).'],
      ['Vous racontez sur un forum de voyageurs ce qui s’est passé, comment vous avez réglé le problème et ce que vous conseillez aux autres voyageurs.', 'You write on a travellers’ forum what happened, how you solved the problem and what advice you have for other travellers.'],
      ['(120 mots minimum, 150 mots maximum)', '(120 words minimum, 150 words maximum)'],
    ],
    plan: [
      ['Titre et contexte du voyage.', 'Title and context of the trip.'],
      ['Le problème.', 'The problem.'],
      ['La solution.', 'The solution.'],
      ['Les leçons et les conseils.', 'The lessons and the advice.'],
    ],
    phrases: [
      ['Tout avait bien commencé : …', 'Everything had started well: …'],
      ['Quand je suis arrivé(e) à…, j’ai découvert que…', 'When I got to…, I discovered that…'],
      ['J’étais furieux(se) / désespéré(e).', 'I was furious / in despair.'],
      ['Heureusement, …', 'Luckily, …'],
      ['Au bout du compte, …', 'In the end, …'],
      ['Mes conseils : …', 'My advice: …'],
    ],
    heading: ['Valise perdue, vacances sauvées !', 'Suitcase lost, holiday saved!'],
    model: [
      [
        ['**Tout avait bien commencé** : j’étais en route pour Vancouver, où je **devais** assister au mariage de ma sœur.', 'Everything had started well: I was on my way to Vancouver, where I was due to attend my sister’s wedding.'],
      ],
      [
        ['**Quand je suis arrivée** à l’aéroport, **j’ai découvert que** ma valise était restée à Toronto.', 'When I got to the airport, I discovered that my suitcase had stayed in Toronto.'],
        ['J’ai attendu une heure devant le tapis roulant, en vain.', 'I waited for an hour in front of the baggage carousel, in vain.'],
        ['**J’étais désespérée** : ma robe pour la cérémonie **était** dedans !', 'I was in despair: my dress for the ceremony was inside!'],
        ['**Heureusement**, l’employée du comptoir des bagages a été très efficace.', 'Luckily, the woman at the baggage desk was very efficient.'],
        ['Elle a enregistré ma réclamation et m’a donné un bon de cent dollars pour acheter l’essentiel.', 'She recorded my claim and gave me a hundred-dollar voucher to buy the essentials.'],
        ['**Le lendemain matin**, ma valise est arrivée à l’hôtel, juste à temps pour le mariage.', 'The next morning, my suitcase arrived at the hotel, just in time for the wedding.'],
      ],
      [
        ['**Au bout du compte**, je garde un bon souvenir de ce voyage.', 'In the end, I have fond memories of this trip.'],
        ['**Mes conseils** : mettez toujours une tenue de rechange dans votre bagage à main, et photographiez votre valise avant le départ.', 'My advice: always put a change of clothes in your hand luggage, and take a photo of your suitcase before you leave.'],
        ['**Ça peut vous sauver la mise !**', 'It can save the day!'],
      ],
    ],
    words: 131, headingWords: 4,
    similar: [
      ['une panne de voiture sur la route des vacances', 'a car breakdown on the way to your holidays'],
      ['un hôtel qui ne correspondait pas à la réservation', 'a hotel that did not match the booking'],
      ['un passeport oublié le jour du départ', 'a passport forgotten on the day you leave'],
    ],
  },
  {
    id: 't2-9', n: 9, title: ['Ma première course de 10 km', 'My first 10 km race'], tag: ['Pour : les lecteurs d’un blog sportif', 'For: the readers of a sports blog'],
    index: { support: ['Blog sportif', 'Sports blog'], tell: ['Un défi personnel', 'A personal challenge'] },
    prompt: [
      ['Vous avez relevé un défi sportif.', 'You took up a sports challenge.'],
      ['Vous racontez sur un blog sportif votre préparation, le jour de l’épreuve et ce que ce défi vous a apporté.', 'You write on a sports blog about your training, the day of the event and what this challenge brought you.'],
      ['(120 mots minimum, 150 mots maximum)', '(120 words minimum, 150 words maximum)'],
    ],
    plan: [
      ['Titre et point de départ : pourquoi ce défi.', 'Title and starting point: why this challenge.'],
      ['La préparation.', 'The training.'],
      ['Le jour J : départ, difficulté, arrivée.', 'The big day: start, difficulty, finish.'],
      ['Ce que le défi vous a apporté, et un encouragement.', 'What the challenge brought you, and a word of encouragement.'],
    ],
    phrases: [
      ['Il y a six mois, je ne pouvais pas…', 'Six months ago, I could not…'],
      ['Je me suis entraîné(e)…', 'I trained…'],
      ['Le jour de la course, …', 'On the day of the race, …'],
      ['Au huitième kilomètre, …', 'At the eighth kilometre, …'],
      ['Quand j’ai franchi la ligne d’arrivée, …', 'When I crossed the finish line, …'],
      ['Si j’ai réussi, vous pouvez le faire aussi !', 'If I managed it, you can do it too!'],
    ],
    heading: ['De mon canapé à la ligne d’arrivée', 'From my sofa to the finish line'],
    model: [
      [
        ['**Il y a six mois, je ne pouvais pas** courir plus de cinq minutes.', 'Six months ago, I could not run for more than five minutes.'],
        ['**Un jour**, un collègue m’a proposé de participer avec lui à la course de 10 km de notre ville.', 'One day, a colleague suggested that I take part with him in our city’s 10 km race.'],
      ],
      [
        ['**Je me suis entraîné** trois fois par semaine, en augmentant la distance petit à petit.', 'I trained three times a week, increasing the distance little by little.'],
        ['**Le jour de la course**, il **faisait** froid et **j’avais** les jambes qui **tremblaient**.', 'On the day of the race, it was cold and my legs were shaking.'],
        ['**Au départ**, j’ai couru trop vite.', 'At the start, I ran too fast.'],
        ['**Au huitième kilomètre**, j’ai cru que j’allais abandonner, **mais** les encouragements du public m’ont donné des ailes.', 'At the eighth kilometre, I thought I was going to give up, but the cheers of the crowd gave me wings.'],
      ],
      [
        ['**Quand j’ai franchi la ligne d’arrivée**, en 58 minutes, j’ai pleuré de joie.', 'When I crossed the finish line, in 58 minutes, I cried with joy.'],
        ['**Ce défi m’a appris** qu’avec de la régularité, on peut dépasser ses limites.', 'This challenge taught me that with regular practice, you can go beyond your limits.'],
        ['**De plus**, je dors mieux et je suis moins stressé.', 'What is more, I sleep better and I am less stressed.'],
      ],
      [
        ['**Si j’ai réussi, vous pouvez le faire aussi !**', 'If I managed it, you can do it too!'],
      ],
    ],
    words: 129, headingWords: 7,
    similar: [
      ['votre première randonnée en montagne', 'your first mountain hike'],
      ['votre premier cours de natation à l’âge adulte', 'your first swimming lesson as an adult'],
      ['un tournoi sportif avec des collègues', 'a sports tournament with colleagues'],
    ],
  },
  {
    id: 't2-10', n: 10, title: ['Apprendre à cuisiner', 'Learning to cook'], tag: ['Pour : les visiteurs du site du centre communautaire', 'For: the visitors of the community centre’s website'],
    index: { support: ['Site d’un centre communautaire', 'Website of a community centre'], tell: ['Une formation', 'A course'] },
    prompt: [
      ['Vous avez suivi un atelier dans un centre communautaire.', 'You took part in a workshop at a community centre.'],
      ['Le centre vous demande de raconter votre expérience sur son site : le déroulement de l’atelier, ce que vous avez appris et votre avis.', 'The centre asks you to write about your experience on its website: how the workshop went, what you learned and your opinion.'],
      ['(120 mots minimum, 150 mots maximum)', '(120 words minimum, 150 words maximum)'],
    ],
    plan: [
      ['Titre et raison de l’inscription.', 'Title and reason for signing up.'],
      ['Déroulement de l’atelier.', 'How the workshop went.'],
      ['Ce que vous avez appris.', 'What you learned.'],
      ['Avis et recommandation.', 'Your opinion and recommendation.'],
    ],
    phrases: [
      ['Je me suis inscrit(e) parce que…', 'I signed up because…'],
      ['Nous étions… participants.', 'There were… of us.'],
      ['Le chef nous a d’abord montré…', 'The chef first showed us…'],
      ['J’ai appris à…', 'I learned to…'],
      ['Ce que j’ai préféré, c’est…', 'What I liked best was…'],
      ['Je recommande cet atelier à tous ceux qui…', 'I recommend this workshop to anyone who…'],
    ],
    heading: ['Des pâtes fraîches et de nouveaux amis', 'Fresh pasta and new friends'],
    model: [
      [
        ['**Je me suis inscrite** à l’atelier de cuisine italienne **parce que** je mangeais trop souvent des plats tout prêts.', 'I signed up for the Italian cooking workshop because I was eating ready meals too often.'],
        ['**Samedi dernier**, **nous étions** huit participants autour d’une grande table.', 'Last Saturday, there were eight of us around a big table.'],
      ],
      [
        ['**Le chef nous a d’abord montré** comment préparer une pâte avec seulement de la farine et des œufs.', 'The chef first showed us how to make pasta dough with only flour and eggs.'],
        ['**Ensuite**, chacun a préparé ses propres tagliatelles **pendant que** la sauce tomate **cuisait** doucement.', 'Then everyone made their own tagliatelle while the tomato sauce was cooking gently.'],
        ['Le chef passait entre les tables pour corriger nos gestes.', 'The chef went from table to table to correct what we were doing.'],
        ['**À la fin**, nous avons mangé tous ensemble en parlant de nos pays d’origine.', 'At the end, we all ate together, talking about the countries we come from.'],
      ],
      [
        ['**J’ai appris à** cuisiner des plats simples, sains et économiques.', 'I learned to cook simple, healthy and inexpensive dishes.'],
        ['**Ce que j’ai préféré, c’est** l’ambiance : je suis repartie avec deux nouvelles amies et plein de recettes !', 'What I liked best was the atmosphere: I went home with two new friends and plenty of recipes!'],
      ],
      [
        ['**Je recommande cet atelier à tous ceux qui** veulent mieux manger ou rencontrer des gens.', 'I recommend this workshop to anyone who wants to eat better or meet people.'],
        ['**Le prochain a lieu le 15 : inscrivez-vous !**', 'The next one is on the 15th: sign up!'],
      ],
    ],
    words: 134, headingWords: 7,
    similar: [
      ['un cours de français au centre communautaire', 'a French class at the community centre'],
      ['un atelier de réparation de vélos', 'a bicycle repair workshop'],
      ['une formation aux premiers secours', 'a first-aid course'],
    ],
  },
];
