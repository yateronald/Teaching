import type { CourseAbout } from '../../types';
import { b, card, culture, dict, dlg, doc, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'For people who work, or want to work, with older people, in a kitchen or in a cleaning team in Québec. You practise the spoken French of the job: explain gently what you are going to do, pass on what you saw, follow a chef who talks fast, report a leak, answer a last-minute call. The target is level 4 oral on the Québec scale. This is language training, not care training: at work, follow the instructions of your team. The levels were checked on quebec.ca in December 2026. Check them again before any application.',
    'Pour les personnes qui travaillent ou veulent travailler auprès des aînés, dans une cuisine ou dans une équipe d’entretien ménager au Québec. Vous pratiquez le français parlé du métier : expliquer doucement ce que l’on va faire, transmettre ce que l’on a vu, suivre une cheffe qui parle vite, signaler une fuite, répondre à un appel de dernière minute. L’objectif est le niveau 4 de l’Échelle québécoise à l’oral. C’est une formation en langue, pas en soins : au travail, suivez les consignes de votre équipe. Les niveaux ont été vérifiés sur quebec.ca en décembre 2026. Vérifiez-les de nouveau avant toute demande.',
  ),
  outcomes: [
    b('Speak to a resident with respect and calm', 'Parler à un résident avec respect et calme'),
    b('Pass on information to a nurse or a chef', 'Transmettre une information à une infirmière ou à un chef'),
    b('Follow quick instructions in a kitchen', 'Suivre des consignes rapides en cuisine'),
    b('Report a problem in a room and answer a call about covering a shift', 'Signaler un problème dans une chambre et répondre à un appel pour un remplacement'),
  ],
};

const C = 'qc-work-care-kitchen';
export default [
  lesson(C, 1, ['helping-a-resident', 'aider-un-resident'],
    b('With a resident', 'Auprès d’un résident'),
    b('Announce what you do, offer a choice, and tell the nurse what you have seen.', 'Annoncer ce que l’on fait, proposer un choix et dire à l’infirmière ce que l’on a vu.'),
    [b('Use a respectful tone', 'Adopter un ton respectueux'), b('Understand what a resident wants', 'Comprendre ce que veut un résident'), b('Pass on clear information', 'Transmettre une information claire')],
    13,
    [
      exam(b('Level 4 oral in these jobs', 'Le niveau 4 à l’oral dans ces métiers'), b('For many jobs, Québec publishes, for information, the minimum level of French that the work needs. For home support workers, kitchen helpers and light-duty cleaners, it is **level 4** for understanding and speaking: short conversations, common words, concrete information. An employer can ask for a different level: check before you apply, above all for a job as a care attendant (« préposé aux bénéficiaires »).', 'Pour de nombreux métiers, le Québec publie, à titre informatif, le niveau minimal de français nécessaire au travail. Pour les aides à domicile, les aides de cuisine et les préposés à l’entretien ménager, c’est le **niveau 4** pour comprendre et pour parler : des conversations courtes, des mots courants, des informations concrètes. Un employeur peut demander un autre niveau : renseignez-vous avant de postuler, surtout pour un poste de préposé aux bénéficiaires.')),
      card(b('Say it before you do it', 'Dites-le avant de le faire'), b('Say who you are, then what you are **going to** do. Use **vous** and « monsieur » or « madame » with the family name.', 'Dites qui vous êtes, puis ce que vous **allez** faire. Utilisez **vous** et « monsieur » ou « madame » avec le nom de famille.'), {
        ex: [
          ['Bonjour, monsieur Gagnon. C’est Grace.', 'Hello, Mr Gagnon. It’s Grace.'],
          ['Je vais ouvrir les rideaux, d’accord ?', 'I’m going to open the curtains, all right?'],
          ['Voulez-vous le chandail bleu ou le gris ?', 'Would you like the blue sweater or the grey one?'],
          ['Prenez votre temps, je suis là.', 'Take your time, I’m here.'],
        ],
      }),
      sort(b('Respectful or too harsh?', 'Respectueux ou trop brusque ?'), [b('respectful', 'respectueux'), b('too harsh', 'trop brusque')], [
        ['Est-ce que je peux entrer ?', 0],
        ['Allez, on se lève, vite !', 1],
        ['Vous m’avez déjà demandé ça !', 1],
        ['On y va doucement.', 0],
        ['Voulez-vous vous asseoir un peu ?', 0],
        ['Arrêtez de vous plaindre.', 1],
      ]),
      pairs(b('Match each word with its meaning.', 'Associez chaque mot à son sens.'), [
        ['la marchette', b('the walker', 'l’appareil qui aide à marcher')],
        ['la débarbouillette', b('the washcloth', 'la petite serviette pour se laver le visage')],
        ['la barre d’appui', b('the grab bar', 'la barre sur le mur, pour se tenir')],
        ['la cloche d’appel', b('the call bell', 'le bouton pour demander de l’aide')],
        ['la robe de chambre', b('the bathrobe', 'le vêtement que l’on met sur le pyjama')],
      ]),
      hear('Ah, bonjour ! J’ai mal dormi cette nuit. Il faisait trop chaud et ma voisine écoutait la télévision. Je ne veux pas déjeuner tout de suite. Est-ce que vous pouvez ouvrir la fenêtre et m’apporter un grand verre d’eau ?', b('What does she want now?', 'Que veut-elle maintenant ?'), [
        b('Fresh air and some water', 'De l’air frais et de l’eau'),
        b('Her breakfast in bed', 'Son déjeuner au lit'),
        b('A different, quieter room', 'Une autre chambre, plus calme'),
        b('To watch television', 'Regarder la télévision'),
      ], { voice: 'f2', explain: b('She talks about her night first. The request comes at the end: « Est-ce que vous pouvez… ? »', 'Elle parle d’abord de sa nuit. La demande arrive à la fin : « Est-ce que vous pouvez… ? »') }),
      gap(P.completeText, 'Je ___ vous aider à vous lever. Tenez la ___ avec la main droite. ___-vous prêt ? On y va doucement.', ['vais', 'barre', 'Êtes'], {
        choices: [['vais', 'va', 'allez'], ['barre', 'fenêtre', 'douche'], ['Êtes', 'Avez', 'Allez']],
        tr: 'I’m going to help you get up. Hold the bar with your right hand. Are you ready? Let’s go slowly.',
        explain: b('« Je vais » + infinitive announces the next action.', '« Je vais » + infinitif annonce l’action qui suit.'),
      }),
      dlg(b('« Pas de douche aujourd’hui »', '« Pas de douche aujourd’hui »'), b('Monsieur Gagnon is tired and does not want to wash now.', 'Monsieur Gagnon est fatigué et ne veut pas se laver maintenant.'), [['Grace', 'f'], ['Monsieur Gagnon', 'm2']], [
        [0, 'Bonjour, monsieur Gagnon. C’est Grace. C’est l’heure de la douche.', 'Hello, Mr Gagnon. It’s Grace. It’s time for your shower.'],
        [1, 'Non, pas de douche aujourd’hui. Je suis fatigué.', 'No, no shower today. I’m tired.'],
        [0, { options: ['Je comprends. Voulez-vous la prendre plus tard, après le dîner ?', 'Il faut vous laver, monsieur. Tout le monde prend sa douche le matin.', 'Moi aussi, je suis fatiguée. Dormez bien, bonne nuit !'], explain: b('Accept the feeling, then offer another time.', 'Acceptez ce qu’il ressent, puis proposez un autre moment.') }],
        [1, 'Après le dîner, oui. Mais j’ai toujours froid quand je sors de la douche.', 'After lunch, yes. But I’m always cold when I get out of the shower.'],
        [0, { options: ['Je vais préparer une grande serviette et votre robe de chambre.', 'Je vais mettre de l’eau froide dans une grande bouteille.', 'Je vais vous attendre dehors, devant la porte d’entrée.'] }],
        [1, 'Merci. Et mes lunettes ? Je ne les trouve plus.', 'Thank you. And my glasses? I can’t find them.'],
        [0, { options: ['Elles sont sur la table, à côté de vous. Je vous les donne ?', 'Vous les avez encore perdues ? C’est la troisième fois cette semaine !', 'Moi, je n’ai pas de lunettes. Je vois très bien.'], explain: b('Answer the need. No reproach.', 'Répondez au besoin, sans reproche.') }],
        [1, 'Vous êtes bien gentille.', 'You are very kind.'],
        [0, 'Je reviens à treize heures. Reposez-vous, monsieur Gagnon.', 'I’ll be back at one o’clock. Have a rest, Mr Gagnon.'],
      ]),
      card(b('Tell the nurse: seen, when, done', 'Dire à l’infirmière : vu, quand, fait'), b('You describe, the nurse decides. Give facts, not your opinion about the illness.', 'Vous décrivez, l’infirmière décide. Donnez des faits, pas votre avis sur la maladie.'), {
        table: {
          head: [b('Step', 'Étape'), b('Example', 'Exemple')],
          rows: [
            [b('What I saw or heard', 'Ce que j’ai vu ou entendu'), 'Madame Pelletier n’a presque rien mangé.'],
            [b('When', 'Quand'), 'C’était ce midi, au dîner.'],
            [b('What I did', 'Ce que j’ai fait'), 'J’ai laissé le plateau dans sa chambre.'],
          ],
        },
      }),
      hear('Rafael, écoute bien. Madame Pelletier est tombée hier soir. Elle n’a rien de cassé, mais aujourd’hui, elle ne doit pas se lever seule. Passe la voir toutes les heures. Si elle a mal à la tête, appelle-moi tout de suite. Et note tout dans le cahier.', b('When must Rafael call the nurse at once?', 'Quand Rafael doit-il appeler l’infirmière tout de suite ?'), [
        b('If she has a headache', 'Si elle a mal à la tête'),
        b('Every hour of the day', 'À chaque heure du jour'),
        b('If she wants to sleep', 'Si elle veut dormir'),
        b('After writing in the notebook', 'Après avoir écrit dans le cahier'),
      ], { voice: 'f', explain: b('« Toutes les heures » is for the visits. « Si…, appelle-moi » is for the emergency.', '« Toutes les heures », c’est pour les visites. « Si…, appelle-moi », c’est pour l’urgence.') }),
      ord(P.order, 'Elle dit qu’elle a mal au bras droit depuis ce matin.', { tr: 'She says her right arm has been hurting since this morning.' }),
      say('Madame Pelletier n’a presque rien mangé ce midi. Elle dit qu’elle a mal au ventre.', 'Mrs Pelletier ate almost nothing at lunch. She says her stomach hurts.'),
    ],
    [
      b('Announce each action: « Je vais… »', 'Annoncez chaque action : « Je vais… »'),
      b('When the answer is no, offer another time or a choice.', 'Quand la réponse est non, proposez un autre moment ou un choix.'),
      b('To the nurse: what you saw, when, what you did.', 'À l’infirmière : ce que vous avez vu, quand, ce que vous avez fait.'),
    ],
    [['un chandail', b('a sweater (Québec)', 'un vêtement chaud pour le haut du corps')], ['se plaindre', b('to complain', 'dire que l’on n’est pas content')], ['doucement', b('gently, slowly', 'avec délicatesse, sans se presser')], ['un plateau', b('a tray', 'on y pose le repas pour le transporter')]],
  ),

  lesson(C, 2, ['french-in-the-kitchen-at-work', 'le-francais-en-cuisine-au-travail'],
    b('In the kitchen', 'En cuisine'),
    b('Quick orders, an allergy, a missing ingredient: understand the first time and answer in one sentence.', 'Des ordres rapides, une allergie, un ingrédient qui manque : comprendre du premier coup et répondre en une phrase.'),
    [b('Know the verbs of preparation', 'Connaître les verbes de préparation'), b('Catch an allergy or a change', 'Saisir une allergie ou un changement'), b('Report a shortage and offer a solution', 'Signaler un manque et proposer une solution')],
    13,
    [
      card(b('Short, loud, but polite', 'Court, fort, mais poli'), b('During the rush, nobody makes long sentences. This is not anger: it is speed. Always answer, so that the others know you have heard.', 'Pendant le coup de feu, personne ne fait de longues phrases. Ce n’est pas de la colère, c’est de la vitesse. Répondez toujours, pour que les autres sachent que vous avez entendu.'), {
        ex: [
          ['Attention, je passe derrière toi !', 'Careful, I’m passing behind you!'],
          ['La plaque est brûlante, ne touche pas.', 'The hot plate is burning hot, don’t touch.'],
          ['Il me faut deux soupes pour la table six.', 'I need two soups for table six.'],
          ['Encore combien de temps pour le poulet ?', 'How much longer for the chicken?'],
          ['Oui, cheffe, tout de suite !', 'Yes, chef, right away!'],
        ],
      }),
      pairs(b('Match each verb with the action.', 'Associez chaque verbe à l’action.'), [
        ['éplucher', b('to take the skin off', 'enlever la peau')],
        ['égoutter', b('to remove the water', 'enlever l’eau')],
        ['remuer', b('to stir with a spoon', 'tourner avec une cuillère')],
        ['réchauffer', b('to make hot again', 'rendre chaud de nouveau')],
        ['couper en dés', b('to cut into small cubes', 'faire de petits cubes')],
      ]),
      hear('Bon, écoutez-moi, tout le monde. On attend un groupe de trente personnes à midi et demi. Malik, tu épluches les carottes et tu les coupes en dés. Sofia, tu laves la salade. Et quelqu’un regarde dans le réfrigérateur, parce que je pense qu’il manque de la crème.', b('What is Malik’s job?', 'Quel est le travail de Malik ?'), [
        b('Preparing the carrots', 'Préparer les carottes'),
        b('Washing the salad', 'Laver la salade'),
        b('Looking for the cream', 'Chercher la crème'),
        b('Welcoming the group', 'Accueillir le groupe'),
      ], { voice: 'm', explain: b('Each name announces a new task: « Malik, tu… », « Sofia, tu… », « quelqu’un… ».', 'Chaque nom annonce une nouvelle tâche : « Malik, tu… », « Sofia, tu… », « quelqu’un… ».') }),
      gap(b('Complete what the chef says to Malik.', 'Complétez ce que la cheffe dit à Malik.'), 'D’abord, ___ les pommes de terre. Ensuite, ___-les dans l’eau froide. Et il ne faut pas ___ d’huile dans l’évier !', ['épluche', 'mets', 'jeter'], {
        choices: [['épluche', 'épluches', 'épluché'], ['mets', 'met', 'mettre'], ['jeter', 'jette', 'jetez']],
        tr: 'First, peel the potatoes. Then put them in cold water. And you must not pour oil down the sink!',
        explain: b('With « tu », verbs in -er lose the final s in the imperative: tu épluches, épluche !', 'Avec « tu », les verbes en -er perdent le s à l’impératif : tu épluches, épluche !'),
      }),
      hear('Attention, table neuf ! La dame au chandail vert est allergique aux arachides. Elle prend le poulet, mais sans la sauce. Utilise une planche propre et un couteau propre, s’il te plaît. Pour le dessert, n’envoie rien : je vais d’abord parler avec la cheffe.', b('What will the lady eat first?', 'Que va d’abord manger la dame ?'), [
        b('The chicken, with no sauce', 'Le poulet, sans la sauce'),
        b('The chicken, with another sauce', 'Le poulet, avec une autre sauce'),
        b('A vegetable dish, with no meat', 'Un plat de légumes, sans viande'),
        b('The dessert, with no peanuts', 'Le dessert, sans arachides'),
      ], { voice: 'f2', explain: b('« Sans la sauce » = no sauce at all. « Arachides » (peanuts) is the everyday word in Québec; in France, people usually say « cacahuètes », but food labels use « arachides ».', '« Sans la sauce » = pas de sauce du tout. « Arachides » est le mot courant au Québec ; en France, on dit plutôt « cacahuètes » dans la vie de tous les jours, mais « arachides » sur les étiquettes.') }),
      culture(b('Meals and food in Québec', 'Les repas et les aliments au Québec'), b('The same word can mean another meal in France. At work, check the time: « après le dîner » means the afternoon in Québec, but the evening in France.', 'Le même mot peut désigner un autre repas en France. Au travail, vérifiez l’heure : « après le dîner » veut dire l’après-midi au Québec, mais le soir en France.'), {
        table: {
          head: ['Québec', 'France'],
          rows: [
            ['le déjeuner', 'le petit-déjeuner'],
            ['le dîner', 'le déjeuner'],
            ['le souper', 'le dîner'],
            ['les arachides', 'les cacahuètes'],
            ['les bleuets', 'les myrtilles'],
          ],
        },
      }),
      dlg(b('No more rice', 'Il n’y a plus de riz'), b('It is 11.30 a.m. You have to tell the chef.', 'Il est 11 h 30. Vous devez prévenir la cheffe.'), [['Malik', 'm2'], ['Geneviève, la cheffe', 'f']], [
        [0, 'Geneviève, on a un problème. Il n’y a plus de riz.', 'Geneviève, we have a problem. There is no more rice.'],
        [1, 'Il n’y en a plus ? As-tu regardé dans la réserve ?', 'None left? Did you look in the storeroom?'],
        [0, { options: ['Oui, partout. Il reste seulement des pommes de terre.', 'Oui, la réserve est au sous-sol, à côté du grand escalier.', 'Oui, c’est très bon, le riz, avec du poisson.'], explain: b('Say what you checked, then what is left.', 'Dites ce que vous avez vérifié, puis ce qui reste.') }],
        [1, 'Bon, on va les faire au four. Il te faut combien de temps pour les laver ?', 'Right, we’ll do them in the oven. How long do you need to wash them?'],
        [0, { options: ['Dix minutes, si quelqu’un m’aide.', 'Dix kilos, si je compte bien.', 'À dix heures, demain matin.'] }],
        [1, 'Prends Sofia avec toi. Et préviens les serveurs, s’il te plaît.', 'Take Sofia with you. And let the servers know, please.'],
        [0, { options: ['D’accord. Je leur dis qu’il n’y a pas de riz ce midi.', 'D’accord. Je leur dis que le riz est presque prêt.', 'D’accord. Je leur dis de laver la vaisselle après le service.'], explain: b('Repeat the exact information that you will pass on.', 'Répétez l’information exacte que vous allez transmettre.') }],
        [1, 'Merci. La prochaine fois, dis-le-moi la veille.', 'Thanks. Next time, tell me the day before.'],
        [0, 'Compris. Je l’écris sur la liste.', 'Understood. I’ll write it on the list.'],
      ]),
      dict('Lave-toi les mains avant de préparer la salade.', { voice: 'f' }),
      mc(P.best, [
        'Pardon, cheffe. Je la réchauffe tout de suite.',
        'Pardon, cheffe. Le client mange trop lentement.',
        'Pardon, cheffe. Je vais mettre mon manteau.',
        'Pardon, cheffe. L’assiette est pourtant blanche.',
      ], { fr: 'La cheffe vous dit : « Cette soupe est froide ! »', explain: b('A short apology, then the action. No excuse, no long explanation during the rush.', 'Une excuse courte, puis l’action. Pas de longue explication pendant le coup de feu.') }),
      say('Attention, c’est chaud ! Je passe derrière toi.', 'Careful, it’s hot! I’m passing behind you.'),
    ],
    [
      b('Always answer: « Oui, cheffe ! », « Compris ! »', 'Répondez toujours : « Oui, cheffe ! », « Compris ! »'),
      b('For an allergy, repeat the food and the table out loud.', 'Pour une allergie, répétez l’aliment et la table à voix haute.'),
      b('When something runs out, also say what is left: a solution comes faster.', 'Quand un produit manque, dites aussi ce qui reste : on trouve plus vite une solution.'),
    ],
    [['le coup de feu', b('the rush (in a kitchen)', 'le moment où il y a le plus de clients')], ['la plaque', b('the hot plate', 'la surface chaude pour cuire')], ['une planche', b('a cutting board', 'on coupe les aliments dessus')], ['la réserve', b('the storeroom', 'la pièce où l’on garde les produits')], ['la veille', b('the day before', 'le jour d’avant')]],
  ),

  lesson(C, 3, ['cleaning-shifts-and-colleagues', 'entretien-menager-horaires-et-collegues'],
    b('Cleaning, shifts and colleagues', 'Entretien ménager, horaires et collègues'),
    b('Report what is broken or missing, speak to a guest, accept or refuse a shift.', 'Signaler ce qui est brisé ou ce qui manque, parler à un client, accepter ou refuser un quart.'),
    [b('Describe a problem in a room', 'Décrire un problème dans une chambre'), b('Read a warning on a product', 'Lire un avertissement sur un produit'), b('Refuse a shift politely', 'Refuser un quart avec politesse')],
    13,
    [
      card(b('Four sentences for almost every problem', 'Quatre phrases pour presque tous les problèmes'), b('Change the object and the place, keep the sentence.', 'Changez l’objet et l’endroit, gardez la phrase.'), {
        ex: [
          ['Il y a une fuite d’eau sous le lavabo.', 'There is a leak under the bathroom sink.'],
          ['Il manque deux serviettes dans la chambre huit.', 'Two towels are missing in room eight.'],
          ['Le séchoir à cheveux est brisé.', 'The hair dryer is broken.'],
          ['La chambre n’est pas encore prête.', 'The room is not ready yet.'],
        ],
      }),
      hear('Bonjour, l’équipe ! Ce matin, commencez par le deuxième étage. Les chambres deux cent quatre et deux cent dix sont libres. Dans la deux cent sept, les clients dorment encore : ne frappez pas avant onze heures. Et aujourd’hui, on change tous les draps, même pour ceux qui restent.', b('Which room has to wait?', 'Quelle chambre doit attendre ?'), [
        b('Room 207', 'La chambre 207'),
        b('Room 204', 'La chambre 204'),
        b('Room 210', 'La chambre 210'),
        b('Room 211', 'La chambre 211'),
      ], { voice: 'f', explain: b('Write room numbers down as you hear them, then the instruction next to each one.', 'Notez les numéros en les entendant, puis la consigne à côté de chacun.') }),
      doc({ look: 'label', title: b('Label on a bathroom cleaner', 'Étiquette d’un nettoyant pour salle de bain'), text: 'NETTOYANT POUR SALLE DE BAIN\n\nPorter des gants.\nOuvrir la fenêtre pendant l’utilisation.\nLaisser agir cinq minutes, puis rincer.\n\nATTENTION : ne jamais mélanger avec de l’eau de Javel.\n\nEn cas de contact avec les yeux, rincer longtemps à l’eau et appeler le Centre antipoison.' },
        b('What is dangerous with this product?', 'Qu’est-ce qui est dangereux avec ce produit ?'), [
          b('Using it together with bleach', 'L’utiliser avec de l’eau de Javel'),
          b('Leaving it for five minutes', 'Le laisser agir cinq minutes'),
          b('Opening the window during use', 'Ouvrir la fenêtre pendant l’utilisation'),
          b('Rinsing the bath with water', 'Rincer la baignoire à l’eau'),
        ], { explain: b('On a label, the infinitive gives the instruction, and « ne jamais » announces the danger.', 'Sur une étiquette, l’infinitif donne la consigne et « ne jamais » annonce le danger.') }),
      dlg(b('A guest opens the door', 'Un client ouvre la porte'), b('You knock at room 212 with your trolley.', 'Vous frappez à la chambre 212 avec votre chariot.'), [['Vous', 'f2'], ['Le client', 'm']], [
        [0, 'Bonjour ! Entretien ménager. Est-ce que je peux entrer ?', 'Hello! Housekeeping. May I come in?'],
        [1, 'Pas tout de suite, je suis au téléphone.', 'Not right now, I’m on the phone.'],
        [0, { options: ['Pas de problème. Est-ce que je peux revenir dans une heure ?', 'Pas de problème. Est-ce que je peux écouter avec vous ?', 'Pas de problème. J’entre et je commence par le lit.'], explain: b('Suggest another time, with a question.', 'Proposez un autre moment, avec une question.') }],
        [1, 'Dans une heure, c’est parfait. Ah, et la douche coule sans arrêt.', 'In an hour is perfect. Oh, and the shower won’t stop dripping.'],
        [0, { options: ['Merci de me le dire. Je vais prévenir le technicien.', 'Merci de me le dire. Vous pouvez prendre un bain.', 'Merci de me le dire. L’eau est très bonne ici, vous savez.'] }],
        [1, 'Est-ce que je peux aussi avoir une couverture de plus ?', 'Could I also have an extra blanket?'],
        [0, { options: ['Bien sûr, je vous l’apporte avec les serviettes.', 'Bien sûr, je vous l’enlève tout de suite.', 'Bien sûr, il fait vraiment très beau dehors aujourd’hui.'] }],
        [1, 'Merci beaucoup, madame.', 'Thank you very much.'],
        [0, 'Avec plaisir. À tout à l’heure !', 'You’re welcome. See you later!'],
      ]),
      gap(P.completeText, 'Il ___ deux serviettes dans la chambre huit. La lampe ne ___ pas. J’ai ___ un message pour le technicien.', ['manque', 'fonctionne', 'laissé'], {
        choices: [['manque', 'manquent', 'manquer'], ['fonctionne', 'fonctionnent', 'fonctionner'], ['laissé', 'laisser', 'laisse']],
        tr: 'Two towels are missing in room eight. The lamp doesn’t work. I left a message for the technician.',
        explain: b('« Il manque » stays singular, even with « deux serviettes »: « il » is impersonal.', '« Il manque » reste au singulier, même avec « deux serviettes » : « il » est impersonnel.'),
      }),
      hear('Bonjour, Grace, c’est Patrick, de la résidence. Josée est malade et je cherche quelqu’un pour ce soir, de seize heures à minuit. Je sais que c’est ta journée de congé. Si tu acceptes, tu peux prendre ton lundi. Rappelle-moi avant quatorze heures, s’il te plaît.', b('What does Patrick offer in exchange?', 'Que propose Patrick en échange ?'), [
        b('Another day off', 'Un autre jour de congé'),
        b('A higher salary', 'Un meilleur salaire'),
        b('A shorter shift tonight', 'Un quart plus court ce soir'),
        b('A place on the day team', 'Une place dans l’équipe de jour'),
      ], { voice: 'm', explain: b('« Prendre ton lundi » = not work on Monday.', '« Prendre ton lundi » = ne pas travailler lundi.') }),
      mc(b('Grace can’t come tonight. Which answer is polite and clear?', 'Grace ne peut pas venir ce soir. Quelle réponse est polie et claire ?'), [
        'Je suis désolée, je garde mes enfants ce soir. Je peux travailler demain, par contre.',
        'Je suis désolée, je suis libre ce soir. Je peux travailler demain, moi aussi.',
        'Ce soir, non. Demande donc à quelqu’un d’autre, je suis en congé aujourd’hui.',
        'Je suis désolée pour Josée. Elle est souvent malade pendant l’hiver, je pense.',
      ], { explain: b('An apology, a short reason, another offer. You don’t have to tell your whole life story.', 'Une excuse, une raison courte, une autre proposition. Vous n’avez pas à raconter toute votre vie.') }),
      hear('Avant, je faisais le ménage dans des bureaux la nuit, tout seul, avec ma musique. Maintenant, je travaille dans un hôpital, de jour. C’est plus fatigant, mais je parle avec les patients et ils m’appellent par mon nom. Une dame m’apprend même des expressions de sa région. Je ne veux plus travailler de nuit.', b('Why does he prefer his new job?', 'Pourquoi préfère-t-il son nouveau travail ?'), [
        b('He has contact with people', 'Il a des contacts avec les gens'),
        b('He is less tired', 'Il est moins fatigué'),
        b('He can listen to music', 'Il peut écouter de la musique'),
        b('He earns more money', 'Il gagne plus d’argent'),
      ], { voice: 'm2', explain: b('« C’est plus fatigant, mais… »: the reason comes after « mais ».', '« C’est plus fatigant, mais… » : la raison arrive après « mais ».') }),
      write(b('A message to the evening team (30 to 55 words)', 'Un message à l’équipe du soir (30 à 55 mots)'), b('You finish at 3 p.m. Write to your colleague: one room is not finished, something is broken, and something is missing. Say what you have already done.', 'Vous finissez à 15 h. Écrivez à votre collègue : une chambre n’est pas finie, quelque chose est brisé et quelque chose manque. Dites ce que vous avez déjà fait.'), 30, 55, [
        b('The room number', 'Le numéro de la chambre'),
        b('« Il manque… » and « … est brisé »', '« Il manque… » et « … est brisé »'),
        b('What is done, what is still to do', 'Ce qui est fait, ce qui reste à faire'),
      ], 'Bonsoir Kenji, la chambre douze n’est pas finie : il faut encore laver le plancher. Dans la chambre quinze, le miroir est brisé, alors j’ai appelé le technicien. Il manque aussi trois draps dans l’armoire. Peux-tu en demander à la buanderie ? Merci et bon quart ! Aïcha', { phrases: ['Il faut encore…', 'Il manque…', 'Peux-tu… ?'] }),
      say('Je suis désolée, je ne peux pas ce soir. Par contre, je suis libre demain.', 'I’m sorry, I can’t tonight. I’m free tomorrow, though.', { tip: b('A man writes « désolé »: the pronunciation is the same.', 'Un homme écrit « désolé » : la prononciation est la même.') }),
    ],
    [
      b('« Il y a… », « il manque… », « … est brisé », « … ne fonctionne pas ».', '« Il y a… », « il manque… », « … est brisé », « … ne fonctionne pas ».'),
      b('Suggest another time instead of a simple no.', 'Proposez un autre moment au lieu d’un simple non.'),
      b('« Ne jamais » on a label: read it twice.', '« Ne jamais » sur une étiquette : lisez deux fois.'),
    ],
    [['une fuite', b('a leak', 'de l’eau qui sort où il ne faut pas')], ['brisé', b('broken (Québec)', 'cassé, qui ne marche plus')], ['un drap', b('a sheet', 'le tissu que l’on met sur le lit')], ['la buanderie', b('the laundry room', 'la pièce où on lave le linge')], ['par contre', b('on the other hand, though', 'mais')]],
  ),
];
