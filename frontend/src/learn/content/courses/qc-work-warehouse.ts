import type { CourseAbout } from '../../types';
import { b, card, culture, dict, dlg, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'For people who work, or want to work, in a shop, a factory or a warehouse in Québec. You practise the spoken French of the job: follow an instruction, ask for a detail, report a damaged box or an injury, help a customer, swap a shift. The target is level 4 oral on the Québec scale, the minimum that Québec gives, for information, for cashiers and warehouse handlers. The levels and the rule for temporary foreign workers were checked on quebec.ca in December 2026. Check them again before any application.',
    'Pour les personnes qui travaillent ou veulent travailler dans un magasin, une usine ou un entrepôt au Québec. Vous pratiquez le français parlé du métier : suivre une consigne, demander une précision, signaler une boîte abîmée ou une blessure, aider un client, échanger un quart de travail. L’objectif est le niveau 4 de l’Échelle québécoise à l’oral, le minimum que le Québec indique, à titre informatif, pour les caissiers et les manutentionnaires. Les niveaux et la règle pour les travailleurs étrangers temporaires ont été vérifiés sur quebec.ca en décembre 2026. Vérifiez-les de nouveau avant toute demande.',
  ),
  outcomes: [
    b('Follow work and safety instructions given aloud', 'Suivre des consignes de travail et de sécurité données à l’oral'),
    b('Ask someone to repeat or to give a detail', 'Demander de répéter ou de préciser'),
    b('Report a missing item, a breakdown or an injury', 'Signaler un article manquant, une panne ou une blessure'),
    b('Help a customer and arrange a shift change', 'Aider un client et organiser un changement de quart'),
  ],
};

const C = 'qc-work-warehouse';
export default [
  lesson(C, 1, ['work-instructions-and-safety', 'consignes-de-travail-et-securite'],
    b('Instructions and safety', 'Les consignes et la sécurité'),
    b('Understand what the supervisor asks at the start of the shift, and check that you have understood.', 'Comprendre ce que le superviseur demande au début du quart et vérifier que l’on a bien compris.'),
    [b('Know the words of the workplace', 'Connaître les mots du lieu de travail'), b('Follow an instruction given quickly', 'Suivre une consigne donnée rapidement'), b('Ask for a detail without stress', 'Demander une précision sans stress')],
    13,
    [
      exam(b('Level 4 oral, in real life', 'Le niveau 4 à l’oral, dans la vraie vie'), b('At level 4, you take part in **short conversations** about everyday situations, with simple sentences. Under the Temporary Foreign Worker Program, a person who has already worked in Québec for three years will need this level to get a new CAQ (Québec Acceptance Certificate). French will be checked for applications sent from **17 December 2028**. Farm workers are exempt.', 'Au niveau 4, vous participez à de **courtes conversations** sur des situations courantes, avec des phrases simples. Dans le Programme des travailleurs étrangers temporaires, une personne qui a déjà travaillé trois ans au Québec devra avoir ce niveau pour obtenir un nouveau CAQ (certificat d’acceptation du Québec). Le français sera vérifié pour les demandes envoyées à partir du **17 décembre 2028**. Les travailleurs agricoles sont exemptés.'), {
        points: [
          b('**Understand** an instruction', '**Comprendre** une consigne'),
          b('**Ask** for a detail', '**Demander** une précision'),
          b('**Report** a problem', '**Signaler** un problème'),
          b('**Organise** the work with a colleague', '**S’organiser** avec un collègue'),
        ],
      }),
      pairs(b('Match each word with its meaning.', 'Associez chaque mot à son sens.'), [
        ['le quai de chargement', b('the place where trucks are loaded', 'l’endroit où l’on charge les camions')],
        ['le chariot élévateur', b('the forklift', 'la machine qui lève les palettes')],
        ['le quart de travail', b('the shift', 'les heures de travail d’une équipe')],
        ['l’allée', b('the aisle', 'le passage entre deux étagères')],
        ['l’étiquette', b('the label', 'le petit papier collé sur la boîte')],
      ]),
      hear('Bonjour tout le monde ! Ce matin, on reçoit deux camions. Karim et Rosa, vous déchargez le premier au quai numéro trois. Les autres, vous préparez les commandes dans l’allée sept. Attention, le plancher est mouillé près de la porte.', b('What do Karim and Rosa have to do?', 'Que doivent faire Karim et Rosa ?'), [
        b('Unload a truck', 'Décharger un camion'),
        b('Prepare the orders', 'Préparer les commandes'),
        b('Wash the floor', 'Laver le plancher'),
        b('Close the door', 'Fermer la porte'),
      ], { voice: 'f2', explain: b('She says their names first: « Karim et Rosa, vous déchargez… ». Your name is the signal to listen.', 'Elle dit d’abord leurs noms : « Karim et Rosa, vous déchargez… ». Votre nom est le signal pour bien écouter.') }),
      card(b('How an instruction sounds', 'À quoi ressemble une consigne'), b('An instruction does not always sound like an order. People use the imperative, « il faut » or a simple question. In every case, it means: **do it**.', 'Une consigne ne ressemble pas toujours à un ordre. On vous parle parfois à l’impératif, parfois avec « il faut », parfois avec une simple question. Dans tous les cas, cela veut dire : **faites-le**.'), {
        ex: [
          ['Mettez vos lunettes de sécurité.', 'Put on your safety glasses.'],
          ['N’oubliez pas vos gants.', 'Don’t forget your gloves.'],
          ['Il faut dégager cette allée avant midi.', 'This aisle must be cleared before noon.'],
          ['Peux-tu m’aider à déplacer la palette ?', 'Can you help me move the pallet?'],
        ],
      }),
      gap(b('Complete the safety rules.', 'Complétez les règles de sécurité.'), '___ vos bottes de sécurité avant d’entrer. Ne ___ jamais sous une charge. Il faut ___ les boîtes lourdes en bas.', ['Mettez', 'passez', 'placer'], {
        choices: [['Mettez', 'Mets', 'Mis'], ['passez', 'passer', 'passé'], ['placer', 'placez', 'placé']],
        tr: 'Put on your safety boots before you go in. Never walk under a load. The heavy boxes must be placed at the bottom.',
        explain: b('To give a rule to everybody: the imperative with « vous ». After « il faut »: the infinitive.', 'Pour donner une règle à tout le monde : l’impératif avec « vous ». Après « il faut » : l’infinitif.'),
      }),
      hear('Avant de démarrer le chariot élévateur, vérifiez les freins et attachez votre ceinture. Klaxonnez au bout de chaque allée. Personne ne marche derrière un chariot qui recule. Et si vous voyez de l’huile par terre, arrêtez tout et appelez-moi.', b('What must they do if there is oil on the floor?', 'Que doivent-ils faire s’il y a de l’huile par terre ?'), [
        b('Stop and call him', 'S’arrêter et l’appeler'),
        b('Clean it and go on', 'Nettoyer et continuer'),
        b('Sound the horn twice', 'Klaxonner deux fois'),
        b('Check the brakes', 'Vérifier les freins'),
      ], { voice: 'm', explain: b('« Si vous voyez…, arrêtez tout »: after « si », listen for what you must do.', '« Si vous voyez…, arrêtez tout » : après « si », écoutez ce qu’il faut faire.') }),
      card(b('Three ways to be sure', 'Trois façons d’être sûr'), b('Saying « oui, oui » when you have not understood is dangerous. **Repeat the instruction** or **offer a choice**: people answer at once.', 'Dire « oui, oui » quand on n’a pas compris, c’est dangereux. **Répétez la consigne** ou **proposez un choix** : on vous répond tout de suite.'), {
        ex: [
          ['Excusez-moi, je n’ai pas bien compris.', 'Excuse me, I didn’t quite understand.'],
          ['L’allée sept ou l’allée dix-sept ?', 'Aisle seven or aisle seventeen?'],
          ['Donc, je commence par le camion, c’est bien ça ?', 'So I start with the truck, is that right?'],
        ],
      }),
      dlg(b('At the start of the shift', 'Au début du quart'), b('Sylvain, the supervisor, tells you what to do.', 'Sylvain, le superviseur, vous explique votre travail.'), [['Amina', 'f'], ['Sylvain', 'm']], [
        [1, 'Salut, Amina. Aujourd’hui, tu travailles à l’expédition avec Bruno.', 'Hi, Amina. Today you are working in shipping with Bruno.'],
        [0, { options: ['Salut, Sylvain. D’accord. Je commence par quoi ?', 'Salut, Sylvain. Oui, Bruno va très bien, et toute sa famille aussi.', 'Salut, Sylvain. L’expédition est arrivée hier.'], explain: b('Say « d’accord », then ask for the first task.', 'Dites « d’accord », puis demandez la première tâche.') }],
        [1, 'Par les petites boîtes. Tu colles une étiquette sur chaque boîte, puis tu les mets sur la palette.', 'With the small boxes. You stick a label on each box, then you put them on the pallet.'],
        [0, { options: ['L’étiquette, je la colle sur le dessus ou sur le côté ?', 'L’étiquette, elle est petite et blanche, non ?', 'L’étiquette, je la mets dans ma poche ?'], explain: b('Offer a choice: « sur le dessus ou sur le côté ? »', 'Proposez un choix : « sur le dessus ou sur le côté ? »') }],
        [1, 'Sur le côté. Comme ça, on peut la lire quand les boîtes sont empilées.', 'On the side. That way, we can read it when the boxes are stacked.'],
        [0, { options: ['D’accord. Et quand la palette est pleine, je fais quoi ?', 'D’accord. Et la palette, elle coûte combien ?', 'D’accord. Et les boîtes vides, tu les as achetées dans quel magasin ?'] }],
        [1, 'Tu m’appelles. Ne la déplace pas toute seule, elle est trop lourde.', 'You call me. Don’t move it on your own, it is too heavy.'],
        [0, 'Compris. Je t’appelle quand elle est pleine.', 'Understood. I’ll call you when it is full.'],
      ]),
      ord(P.order, 'Donc, je range les boîtes lourdes en bas, c’est bien ça ?', { tr: 'So I put the heavy boxes at the bottom, is that right?' }),
      dict('N’oubliez pas vos gants et vos lunettes de sécurité.', { voice: 'm2' }),
      say('Excusez-moi, je n’ai pas compris le numéro de l’allée. Pouvez-vous répéter, s’il vous plaît ?', 'Excuse me, I didn’t catch the aisle number. Could you repeat it, please?'),
    ],
    [
      b('« Mettez », « il faut », « peux-tu »: three forms, one instruction.', '« Mettez », « il faut », « peux-tu » : trois formes, une même consigne.'),
      b('Repeat the instruction: « Donc, je…, c’est bien ça ? »', 'Répétez la consigne : « Donc, je…, c’est bien ça ? »'),
      b('Offer a choice when a number or a place is not clear.', 'Proposez un choix quand un numéro ou un endroit n’est pas clair.'),
    ],
    [['décharger', b('to unload', 'sortir la marchandise du camion')], ['une commande', b('an order (from a customer)', 'ce que le client a demandé')], ['reculer', b('to reverse, to move back', 'aller en arrière')], ['empiler', b('to stack', 'mettre les uns sur les autres')], ['l’expédition', b('shipping', 'le service qui envoie les colis')]],
  ),

  lesson(C, 2, ['report-a-problem-at-work', 'signaler-un-probleme-au-travail'],
    b('Report a problem', 'Signaler un problème'),
    b('Say what is wrong, where it is and what you need, in person or by phone.', 'Dire ce qui ne va pas, où c’est et ce qu’il vous faut, en personne ou au téléphone.'),
    [b('Describe a missing or damaged item', 'Décrire un article manquant ou abîmé'), b('React fast to a danger', 'Réagir vite devant un danger'), b('Leave a short, clear message', 'Laisser un message court et clair')],
    13,
    [
      card(b('What, where, what now?', 'Quoi, où, et maintenant ?'), b('Three short sentences are enough. Start with the problem, not with a long story.', 'Trois phrases courtes suffisent. Commencez par le problème, pas par une longue histoire.'), {
        table: {
          head: [b('Step', 'Étape'), b('Examples', 'Exemples')],
          rows: [
            [b('The problem', 'Le problème'), 'Il manque deux boîtes. La machine ne démarre plus.'],
            [b('The place', 'L’endroit'), 'C’est au quai trois. C’est dans l’allée douze.'],
            [b('The request', 'La demande'), 'Qu’est-ce que je fais ? Pouvez-vous venir ?'],
          ],
        },
      }),
      pairs(b('Match each sentence with the problem.', 'Associez chaque phrase au problème.'), [
        ['Il manque trois boîtes.', b('The delivery is not complete.', 'La livraison n’est pas complète.')],
        ['La marchandise est abîmée.', b('The goods are damaged.', 'Les produits sont en mauvais état.')],
        ['La machine ne démarre plus.', b('It is a breakdown.', 'C’est une panne.')],
        ['Il n’y a plus de ruban adhésif.', b('We need to order some more tape.', 'Il faut commander d’autres rouleaux.')],
        ['Ça sent le gaz.', b('It is dangerous: everybody out.', 'C’est dangereux : tout le monde sort.')],
      ]),
      hear('Salut, c’est Mamadou, à la réception. Le camion de Sherbrooke est arrivé, mais il y a un problème. Sur le bon de livraison, c’est écrit vingt boîtes, et moi, j’en compte seulement dix-sept. Est-ce que je signe ou est-ce que j’attends ?', b('What is the problem?', 'Quel est le problème ?'), [
        b('Some boxes are missing', 'Il manque des boîtes'),
        b('The truck is late', 'Le camion est en retard'),
        b('The boxes are damaged', 'Les boîtes sont abîmées'),
        b('The address is wrong', 'L’adresse n’est pas la bonne'),
      ], { voice: 'm2', explain: b('Twenty on paper, seventeen in the truck: three are missing.', 'Vingt sur le papier, dix-sept dans le camion : il en manque trois.') }),
      gap(b('Tell what happened. Put the verbs in the passé composé.', 'Racontez ce qui s’est passé. Mettez les verbes au passé composé.'), 'Ce matin, une palette ___ (tomber) dans l’allée sept. J’___ (fermer) l’allée et j’___ (appeler) la superviseuse.', ['est tombée', 'ai fermé', 'ai appelé'], {
        tr: 'This morning, a pallet fell in aisle seven. I closed the aisle and called the supervisor.',
        hint: b('« Tomber » goes with être: watch the ending after « une palette ».', '« Tomber » se conjugue avec être : attention à la fin du mot après « une palette ».'),
        explain: b('« Une palette est tombée »: with être, the ending agrees. « J’ai fermé, j’ai appelé »: with avoir, no agreement here.', '« Une palette est tombée » : avec être, on accorde. « J’ai fermé, j’ai appelé » : avec avoir, pas d’accord ici.'),
      }),
      card(b('Danger: short words, loud voice', 'Danger : des mots courts, une voix forte'), b('In an emergency, nobody expects perfect grammar. Say first what people must do. In Québec, the emergency number is **911**. After an accident at work, **tell your employer quickly**, even for a small injury.', 'Dans une urgence, personne n’attend une grammaire parfaite. Dites d’abord ce qu’il faut faire. Au Québec, le numéro d’urgence est le **911**. Après un accident du travail, **prévenez vite votre employeur**, même pour une petite blessure.'), {
        ex: [
          ['Arrêtez la machine !', 'Stop the machine!'],
          ['Il y a un blessé au quai trois.', 'Someone is injured at dock three.'],
          ['Je me suis coupé la main.', 'I have cut my hand.'],
          ['J’ai mal au dos depuis ce matin.', 'My back has been hurting since this morning.'],
        ],
      }),
      hear('Arrêtez la machine tout de suite ! Daniel s’est coincé la main. Il nous parle, mais il saigne beaucoup. Fatima, appelle le neuf un un. Moi, je reste avec lui. Les autres, reculez et laissez de la place, s’il vous plaît.', b('What does Fatima have to do?', 'Que doit faire Fatima ?'), [
        b('Phone the emergency services', 'Téléphoner aux secours'),
        b('Stay with Daniel', 'Rester avec Daniel'),
        b('Stop the machine', 'Arrêter la machine'),
        b('Move back with the others', 'Reculer avec les autres'),
      ], { voice: 'f', explain: b('« Appelle le neuf un un »: 911 is said digit by digit.', '« Appelle le neuf un un » : on dit le 911 chiffre par chiffre.') }),
      sort(b('Danger, or a problem that can wait a few minutes?', 'Un danger, ou un problème qui peut attendre quelques minutes ?'), [b('danger: I shout or call', 'danger : je crie ou j’appelle'), b('problem: I tell my supervisor', 'problème : je préviens mon superviseur')], [
        ['Quelqu’un est tombé de l’échelle.', 0],
        ['Il y a de la fumée près de la machine.', 0],
        ['Il manque une étiquette sur une boîte.', 1],
        ['Il ne reste presque plus de boîtes vides.', 1],
        ['Une étagère va tomber !', 0],
        ['Le client a reçu la mauvaise couleur.', 1],
      ]),
      dlg(b('A call to the maintenance team', 'Un appel à l’équipe d’entretien'), b('You phone Julie because a forklift has broken down.', 'Vous téléphonez à Julie parce qu’un chariot élévateur est en panne.'), [['Omar', 'm'], ['Julie', 'f2']], [
        [1, 'Service d’entretien, bonjour. Julie à l’appareil.', 'Maintenance, hello. Julie speaking.'],
        [0, { options: ['Bonjour, c’est Omar, de l’entrepôt. Le chariot numéro quatre ne démarre plus.', 'Bonjour, c’est Omar. Je voudrais acheter un chariot, s’il vous plaît.', 'Bonjour, c’est Omar. Est-ce que vous avez bien dîné ce midi ?'], explain: b('Your name, your department and the problem, right from the start.', 'Votre nom, votre service et le problème, dès le début.') }],
        [1, 'D’accord. Depuis quand ?', 'OK. Since when?'],
        [0, { options: ['Depuis ce matin. Hier, il fonctionnait bien.', 'Pendant deux heures, demain après-midi, avec toute l’équipe.', 'À côté du quai, devant la porte.'], explain: b('« Depuis quand ? » asks when the problem started.', '« Depuis quand ? » demande quand le problème a commencé.') }],
        [1, 'Est-ce qu’il y a une lumière rouge allumée ?', 'Is there a red light on?'],
        [0, 'Oui, à côté du volant.', 'Yes, next to the steering wheel.'],
        [1, 'Alors, ne l’utilisez pas. Où est-il en ce moment ?', 'Then don’t use it. Where is it right now?'],
        [0, { options: ['Il est dans l’allée neuf, devant les étagères.', 'Il est neuf heures et quart, je pense.', 'Il est jaune, avec un siège noir et une grosse lumière rouge.'] }],
        [1, 'Parfait. Mettez un cône devant, j’arrive dans dix minutes.', 'Perfect. Put a cone in front of it, I’ll be there in ten minutes.'],
      ], true),
      write(b('A message for the next shift (30 to 50 words)', 'Un message pour l’équipe suivante (30 à 50 mots)'), b('At the end of your shift, leave a message for a colleague. A pallet fell this afternoon. Say where, what is damaged, what you did, and what your colleague must do.', 'À la fin de votre quart, laissez un message à une collègue. Une palette est tombée cet après-midi. Dites où, ce qui est abîmé, ce que vous avez fait et ce que votre collègue doit faire.'), 30, 50, [
        b('The problem and the place', 'Le problème et l’endroit'),
        b('What you did, in the passé composé', 'Ce que vous avez fait, au passé composé'),
        b('A clear request', 'Une demande claire'),
      ], 'Bonjour Rosa, cet après-midi, une palette est tombée dans l’allée sept. Personne n’est blessé, mais trois boîtes sont abîmées. J’ai nettoyé le plancher et j’ai mis les boîtes près du bureau. Peux-tu laisser un message au fournisseur ce soir ? Merci ! Mei', { phrases: ['Cet après-midi,…', 'J’ai mis…', 'Peux-tu… ?'] }),
      say('Il manque trois boîtes. Est-ce que je signe ou est-ce que j’attends ?', 'Three boxes are missing. Do I sign or do I wait?'),
    ],
    [
      b('Say the problem, the place, then your question.', 'Dites le problème, l’endroit, puis votre question.'),
      b('In danger, say first what people must do: « Arrêtez ! », « Reculez ! »', 'En cas de danger, dites d’abord ce qu’il faut faire : « Arrêtez ! », « Reculez ! »'),
      b('Tell your employer quickly about any injury.', 'Prévenez vite votre employeur de toute blessure.'),
    ],
    [['le bon de livraison', b('the delivery slip', 'le papier avec la liste des produits livrés')], ['abîmé', b('damaged', 'en mauvais état')], ['en panne', b('out of order', 'qui ne fonctionne plus')], ['se coincer la main', b('to get one’s hand caught', 'avoir la main prise dans une machine')], ['le fournisseur', b('the supplier', 'l’entreprise qui vend la marchandise')]],
  ),

  lesson(C, 3, ['customers-colleagues-and-shifts', 'clients-collegues-et-horaires'],
    b('Customers, colleagues and shifts', 'Clients, collègues et horaires'),
    b('Help a customer, chat at break time and arrange a change in the schedule.', 'Aider un client, bavarder à la pause et organiser un changement d’horaire.'),
    [b('Guide a customer in the shop', 'Guider un client dans le magasin'), b('Understand a schedule change', 'Comprendre un changement d’horaire'), b('Swap a shift politely', 'Échanger un quart avec politesse')],
    13,
    [
      card(b('With a customer', 'Avec un client'), b('Greet, answer, act. If you don’t know, never stop at « je ne sais pas »: say what you are **going to do**.', 'Saluez, répondez, agissez. Si vous ne savez pas, ne vous arrêtez pas à « je ne sais pas » : dites ce que vous **allez faire**.'), {
        ex: [
          ['Bonjour, est-ce que je peux vous aider ?', 'Hello, can I help you?'],
          ['C’est dans l’allée cinq, à gauche.', 'It’s in aisle five, on the left.'],
          ['Un instant, je vais vérifier.', 'One moment, I’ll check.'],
          ['Il n’y en a plus, mais on en reçoit jeudi.', 'There are none left, but we are getting some on Thursday.'],
        ],
      }),
      dlg(b('In the shop', 'Au magasin'), b('A customer can’t find what he needs.', 'Un client ne trouve pas ce qu’il cherche.'), [['La commis', 'f2'], ['Le client', 'm']], [
        [1, 'Bonjour, je cherche des piles pour une lampe de poche.', 'Hello, I’m looking for batteries for a flashlight.'],
        [0, { options: ['Bonjour ! Elles sont dans l’allée quatre, près des ampoules.', 'Bonjour ! Oui, j’ai une lampe de poche chez moi.', 'Bonjour ! Les lampes sont pratiques en hiver, vous savez.'], explain: b('A place and a landmark: the aisle, then « près de… ».', 'Un endroit et un repère : l’allée, puis « près de… ».') }],
        [1, 'Je suis allé voir, mais il n’y en a plus.', 'I went to look, but there are none left.'],
        [0, { options: ['Un instant, je vais vérifier dans l’entrepôt.', 'Alors, il faut acheter une autre lampe.', 'Ce n’est pas mon allée, monsieur. Demandez à quelqu’un d’autre.'], explain: b('Say what you are going to do.', 'Dites ce que vous allez faire.') }],
        [1, 'Merci, c’est gentil.', 'Thank you, that’s kind.'],
        [0, 'Voilà, il restait deux paquets. Est-ce que c’est le bon format ?', 'Here you are, there were two packs left. Is it the right size?'],
        [1, 'Oui, exactement. Merci beaucoup !', 'Yes, exactly. Thank you very much!'],
        [0, { options: ['Avec plaisir. Bonne journée, monsieur !', 'Avec plaisir. Bonne nuit, monsieur !', 'Avec plaisir. Bon appétit, monsieur !'] }],
      ]),
      hear('Bonjour, excusez-moi. Hier, j’ai acheté cette bouilloire en rabais, mais elle ne chauffe pas. J’ai mon reçu ici. Je ne veux pas de remboursement, je veux juste la même, mais qui fonctionne. C’est un cadeau, et la fête est ce soir.', b('What does the customer want?', 'Que veut le client ?'), [
        b('To exchange the kettle', 'Échanger la bouilloire'),
        b('To get his money back', 'Récupérer son argent'),
        b('To buy a cheaper gift', 'Acheter un cadeau moins cher'),
        b('To have it repaired', 'Faire réparer l’appareil'),
      ], { voice: 'm2', explain: b('« Je ne veux pas…, je veux juste… »: the real request comes second.', '« Je ne veux pas…, je veux juste… » : la vraie demande arrive en deuxième.') }),
      culture(b('« Tu » or « vous » at work?', '« Tu » ou « vous » au travail ?'), b('In many Québec teams, people say **tu** very quickly, even to the boss. With a customer or an older person you don’t know, start with **vous**. Also remember: in Québec, **dîner** is at noon, **souper** is in the evening, and Saturday and Sunday are **la fin de semaine**.', 'Dans beaucoup d’équipes au Québec, on se dit **tu** très vite, même avec le patron. Avec un client ou une personne âgée que vous ne connaissez pas, commencez par **vous**. À retenir aussi : au Québec, on **dîne** à midi, on **soupe** le soir, et le samedi et le dimanche sont **la fin de semaine**.')),
      hear('Bonjour, c’est Nathalie, des ressources humaines. Il y a un changement dans votre horaire. Jeudi, vous ne travaillez pas le soir. Vous travaillez de jour, de sept heures à quinze heures. Vendredi, rien ne change. Pouvez-vous me rappeler avant demain midi pour confirmer ?', b('What changes?', 'Qu’est-ce qui change ?'), [
        b('On Thursday, you work in the daytime', 'Jeudi, vous travaillez de jour'),
        b('On Thursday, you have the day off', 'Jeudi, vous êtes en congé'),
        b('On Friday, you start earlier', 'Vendredi, vous commencez plus tôt'),
        b('On Friday, you work in the evening', 'Vendredi, vous travaillez le soir'),
      ], { voice: 'f', explain: b('She says what is no longer true (« pas le soir »), then the new information.', 'Elle dit ce qui n’est plus vrai (« pas le soir »), puis la nouvelle information.') }),
      gap(P.completeText, 'Cette semaine, je travaille de ___, de vingt-trois heures à sept heures. Mercredi, j’ai un rendez-vous, alors je voudrais ___ mon quart avec toi. Je peux faire des ___ supplémentaires samedi.', ['nuit', 'échanger', 'heures'], {
        choices: [['nuit', 'jour', 'matin'], ['échanger', 'arriver', 'remplacer'], ['heures', 'horaires', 'salaires']],
        tr: 'This week, I’m working nights, from eleven p.m. to seven a.m. On Wednesday I have an appointment, so I would like to swap my shift with you. I can work overtime on Saturday.',
        explain: b('« Échanger son quart avec quelqu’un »: each person takes the other’s shift.', '« Échanger son quart avec quelqu’un » : chacun prend le quart de l’autre.'),
      }),
      dlg(b('Swapping a shift', 'Échanger un quart'), b('You ask Chantal, a colleague, for a favour.', 'Vous demandez un service à Chantal, une collègue.'), [['Omar', 'm'], ['Chantal', 'f']], [
        [0, 'Salut, Chantal. As-tu une minute ?', 'Hi, Chantal. Do you have a minute?'],
        [1, 'Oui, bien sûr. Qu’est-ce qu’il y a ?', 'Yes, of course. What is it?'],
        [0, { options: ['Samedi, ma sœur se marie. Est-ce que tu peux prendre mon quart ?', 'Samedi, c’est la fin de semaine. Est-ce que tu aimes le samedi ?', 'Samedi, je travaille. Est-ce que tu as vu mes gants ?'], explain: b('A short reason, then a clear request.', 'Une raison courte, puis une demande claire.') }],
        [1, 'Peut-être. C’est de quelle heure à quelle heure ?', 'Maybe. What are the hours?'],
        [0, { options: ['De six heures à quatorze heures.', 'Depuis six ans, et j’aime toujours mon travail.', 'Au quai numéro quatorze.'] }],
        [1, 'D’accord, mais je veux ma soirée de vendredi. On échange ?', 'OK, but I want Friday evening off. Shall we swap?'],
        [0, { options: ['Parfait ! Moi, vendredi soir, et toi, samedi matin.', 'Parfait ! Toi, vendredi soir et samedi matin.', 'Parfait ! Vendredi et samedi, on est en congé.'], explain: b('Repeat the agreement, to avoid a mistake.', 'Répétez l’accord, pour éviter une erreur.') }],
        [1, 'C’est bon. N’oublie pas de le dire à Nathalie.', 'That’s fine. Don’t forget to tell Nathalie.'],
        [0, 'Je lui écris tout de suite. Merci, Chantal !', 'I’ll write to her right away. Thanks, Chantal!'],
      ]),
      hear('Moi, je viens des Philippines. Quand je suis arrivée à Drummondville, je travaillais de nuit et je ne parlais à personne. Maintenant, je suis à l’emballage, de jour. On dîne tous ensemble à midi, alors je pratique mon français. L’hiver, par contre, je trouve ça long !', b('Why does she speak more French now?', 'Pourquoi parle-t-elle plus français maintenant ?'), [
        b('She eats with her colleagues', 'Elle mange avec ses collègues'),
        b('She takes an evening course', 'Elle suit un cours le soir'),
        b('She works with customers', 'Elle travaille avec les clients'),
        b('She has moved to another town', 'Elle a déménagé dans une autre ville'),
      ], { voice: 'f2', explain: b('« Alors » gives the result: they have lunch together, so she speaks.', '« Alors » donne le résultat : ils dînent ensemble, donc elle parle.') }),
      mc(P.best, [
        'Oui, merci ! Je suis allé patiner avec mes enfants. Et toi ?',
        'Oui, merci ! La semaine finit toujours le vendredi soir, tu sais.',
        'Oui, merci ! Samedi prochain, je vais aller au marché.',
        'Oui, merci ! Je travaille ici depuis trois semaines.',
      ], { fr: 'Un collègue vous demande : « As-tu passé une belle fin de semaine ? »', explain: b('One detail in the past, then « Et toi ? »: the conversation goes on.', 'Un détail au passé, puis « Et toi ? » : la conversation continue.') }),
      write(b('A message to your supervisor (30 to 55 words)', 'Un message à votre superviseuse (30 à 55 mots)'), b('You have agreed a swap with a colleague. Write to your supervisor: the reason, who takes which shift, and a question to get her agreement.', 'Vous avez organisé un échange avec une collègue. Écrivez à votre superviseuse : la raison, qui prend quel quart, et une question pour avoir son accord.'), 30, 55, [
        b('A greeting and a short reason', 'Une salutation et une raison courte'),
        b('The days and the hours', 'Les jours et les heures'),
        b('A question at the end', 'Une question à la fin'),
      ], 'Bonjour Nathalie, samedi, je vais au mariage de ma sœur. Chantal est d’accord pour prendre mon quart, de six heures à quatorze heures. Moi, je vais travailler à sa place vendredi soir. Est-ce que cela vous convient ? Merci et bonne journée ! Omar', { phrases: ['… est d’accord pour…', 'Je vais travailler à sa place…', 'Est-ce que cela vous convient ?'] }),
    ],
    [
      b('Never stop at « je ne sais pas »: say « je vais vérifier ».', 'Ne vous arrêtez pas à « je ne sais pas » : dites « je vais vérifier ».'),
      b('To swap a shift: a reason, a request, the hours, then repeat.', 'Pour échanger un quart : une raison, une demande, les heures, puis on répète.'),
      b('To keep the conversation going, end your answer with « Et toi ? » or « Et vous ? ».', 'Pour continuer la conversation, terminez votre réponse par « Et toi ? » ou « Et vous ? ».'),
    ],
    [['un rabais', b('a discount', 'un prix plus bas')], ['un reçu', b('a receipt', 'le papier qui prouve l’achat')], ['un congé', b('a day off', 'un jour sans travail')], ['les heures supplémentaires', b('overtime', 'les heures en plus de l’horaire normal')], ['la fin de semaine', b('the weekend', 'le samedi et le dimanche')]],
  ),
];
