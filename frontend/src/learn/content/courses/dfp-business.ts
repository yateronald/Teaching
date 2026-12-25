import type { CourseAbout } from '../../types';
import { b, card, dlg, doc, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'The Diplôme de français professionnel Affaires does not ask you to recite business vocabulary. It gives you a role, a document and a job to do: pass on a message, answer a customer, recommend a candidate, defend a price. This course trains those tasks at B1 and B2, with recorded messages, emails to write and conversations to lead. It suits students and employees. Format checked in December 2026 on the website of Le français des affaires (CCI Paris Île-de-France); check it again before you register.',
    'Le Diplôme de français professionnel Affaires ne vous demande pas de réciter du vocabulaire. Il vous donne un rôle, un document et un travail à faire : transmettre un message, répondre à un client, recommander un candidat, défendre un prix. Ce cours vous entraîne à ces tâches aux niveaux B1 et B2, avec des messages enregistrés, des courriels à rédiger et des conversations à mener. Il convient aux étudiants et aux salariés. Format vérifié en décembre 2026 sur le site du Français des affaires (CCI Paris Île-de-France) ; vérifiez-le de nouveau avant de vous inscrire.',
  ),
  outcomes: [
    b('Turn a document or a voice message into clear actions', 'Transformer un document ou un message vocal en actions claires'),
    b('Answer a request and a complaint within the limits set by your manager', 'Répondre à une demande et à une réclamation en respectant les consignes de votre responsable'),
    b('Recommend a candidate and answer an objection', 'Recommander un candidat et répondre à une objection'),
    b('Make a concession and get something in return in a negotiation', 'Faire une concession et obtenir une contrepartie dans une négociation'),
  ],
};

const C = 'dfp-business';
export default [
  lesson(C, 1, ['from-the-document-to-the-action', 'du-document-a-l-action'],
    b('From the document to the action', 'Du document à l’action'),
    b('Read minutes, reviews and figures, listen to a message, and keep only what is useful for the job.', 'Lire un compte rendu, des avis et des chiffres, écouter un message, et ne garder que ce qui sert au travail demandé.'),
    [b('Know the shape of the diploma', 'Connaître la forme du diplôme'), b('Find who does what, and when', 'Trouver qui fait quoi, et quand'), b('Pass on a message in your own words', 'Transmettre un message avec ses mots')],
    13,
    [
      exam(b('The diploma in short', 'Le diplôme en bref'), b('There is one exam for each level, from A1 to C1. It has two series, each marked out of 100. To pass, you need at least **50%** in each series and **60%** on average. The diploma is valid for life. Two written tasks are not practised in this course: the application email at B1 and the note based on a file at B2.', 'Il y a un examen par niveau, de A1 à C1. Il comprend deux séries d’activités, chacune notée sur 100. Pour réussir, il faut au moins **50 %** dans chaque série et **60 %** de moyenne. Le diplôme est valable à vie. Deux tâches écrites ne sont pas travaillées dans ce cours : le courriel de motivation au niveau B1 et la note rédigée à partir d’un dossier au niveau B2.'), {
        table: {
          head: ['', 'B1', 'B2'],
          rows: [
            [b('On the computer', 'Sur ordinateur'), b('7 tasks, 1 h 20', '7 tâches, 1 h 20'), b('3 texts to write, 2 h', '3 textes à rédiger, 2 h')],
            [b('Speaking', 'À l’oral'), b('2 tasks of 5 minutes', '2 tâches de 5 minutes'), b('2 tasks, 10 and 5 minutes', '2 tâches, 10 et 5 minutes')],
            [b('Preparation', 'Préparation'), '20 minutes', '15 minutes'],
          ],
        },
      }),
      card(b('Read your role before the document', 'Lisez votre rôle avant le document'), b('Each task begins with a situation. Before you read or listen, answer three questions. They tell you what to look for, and what to leave out.', 'Chaque tâche commence par une situation. Avant de lire ou d’écouter, répondez à trois questions. Elles vous disent quoi chercher, et quoi laisser de côté.'), {
        points: [
          b('**Who am I?** Assistant, sales adviser, project manager…', '**Qui suis-je ?** Assistant, commerciale, chef de projet…'),
          b('**Who will use my answer?** My manager, a colleague, a customer…', '**Qui va utiliser ma réponse ?** Mon responsable, une collègue, un client…'),
          b('**What will this person do next?** Decide, call back, pay, deliver…', '**Que fera cette personne ensuite ?** Décider, rappeler, payer, livrer…'),
        ],
      }),
      doc({ look: 'email', title: b('Minutes of the meeting of 12 May', 'Compte rendu de la réunion du 12 mai'), text: 'Présents : Inès Kaddour (marketing), Paul Nguyen (logistique), Clara Weiss (direction)\n\nLe lancement de la nouvelle lampe de bureau est maintenu au 15 septembre. Les photos du catalogue ne sont pas prêtes : Inès relance le photographe avant vendredi.\n\nPaul a obtenu deux devis pour le transport. Il en demandera un troisième, car les deux premiers dépassent le budget.\n\nClara validera le texte du catalogue dès réception des photos.' },
        b('You fill in the project sheet. What is the next action for logistics?', 'Vous complétez la fiche de projet. Quelle est la prochaine action de la logistique ?'), [
          b('Ask for a third quote', 'Demander un troisième devis'),
          b('Approve the two quotes received', 'Valider les deux devis reçus'),
          b('Chase up the photographer', 'Relancer le photographe'),
          b('Raise the transport budget', 'Augmenter le budget transport'),
        ], { explain: b('« Il en demandera un troisième »: the future tense shows what remains to be done. The first two quotes are already there.', '« Il en demandera un troisième » : le futur montre ce qui reste à faire. Les deux premiers devis sont déjà arrivés.') }),
      doc({ look: 'notice', title: b('Customer reviews, May', 'Avis des clients, mai'), text: '« Superbe lampe, montage facile. »\n\n« Très belle, mais livrée avec dix jours de retard. »\n\n« Lumière parfaite pour lire. Dommage d’avoir attendu trois semaines. »\n\n« Commande passée le 2, toujours rien le 20. »' },
        b('Which sentence sums up these reviews for your manager?', 'Quelle phrase résume ces avis pour votre responsable ?'), [
          'Le produit plaît, mais les délais de livraison sont un point faible.',
          'Les clients sont satisfaits du produit comme de la livraison.',
          'Le produit déçoit, bien que la livraison soit plutôt rapide.',
          'La plupart des clients demandent le remboursement de la lampe.',
        ], { explain: b('A good summary groups the remarks: what comes back several times, for and against. It does not copy one review.', 'Un bon résumé regroupe les remarques : ce qui revient plusieurs fois, en bien et en mal. Il ne recopie pas un seul avis.') }),
      sort(b('Which department needs to read each comment?', 'À quel service transmettre chaque commentaire ?'), [b('quality', 'qualité'), b('delivery', 'livraison'), b('customer service', 'service client')], [
        ['Le pied de la lampe s’est fendu au bout d’une semaine.', 0],
        ['On a laissé mon colis chez un voisin sans me prévenir.', 1],
        ['J’ai attendu quarante minutes avant d’avoir un conseiller au téléphone.', 2],
        ['L’interrupteur ne répond pas toujours.', 0],
        ['Le livreur est passé un jour plus tôt que prévu.', 1],
        ['On a répondu à mon courriel en deux heures, bravo.', 2],
      ]),
      gap(b('Index of online sales: January 100, March 108, June 108, August 90, September 108. Complete the comment.', 'Indice des ventes en ligne : janvier 100, mars 108, juin 108, août 90, septembre 108. Complétez le commentaire.'), 'De janvier à mars, les ventes ont ___ de 8 %. Elles sont ___ stables jusqu’en juin, puis elles ont nettement ___ pendant l’été. En septembre, elles ont ___ leur niveau du printemps.', ['progressé', 'restées', 'baissé', 'retrouvé'], {
        choices: [['progressé', 'reculé', 'doublé'], ['restées', 'tombées', 'montées'], ['baissé', 'augmenté', 'stagné'], ['retrouvé', 'perdu', 'dépassé']],
        tr: 'From January to March, sales rose by 8%. They remained stable until June, then fell sharply over the summer. In September, they returned to their spring level.',
        explain: b('To comment on a chart, describe the movement: a rise, a plateau, a fall, a return. Do not read every number aloud.', 'Commenter un graphique, c’est raconter un mouvement : une hausse, un palier, une baisse, un retour. On ne lit pas tous les chiffres.'),
      }),
      hear('Bonjour, ici Hélène, de l’imprimerie. Votre collègue Karim attend les épreuves du catalogue pour mercredi. Malheureusement, une machine est en panne : je ne pourrai les lui envoyer que jeudi en fin de matinée. Si cela lui pose un problème, qu’il me rappelle avant demain midi. Merci !', b('What do you write to Karim?', 'Qu’écrivez-vous à Karim ?'), [
        b('Proofs on Thursday. If that is a problem, call Hélène before noon tomorrow.', 'Épreuves jeudi. En cas de problème, appelle Hélène avant demain midi.'),
        b('Proofs on Wednesday. If that is a problem, call Hélène on Thursday morning.', 'Épreuves mercredi. En cas de problème, appelle Hélène jeudi matin.'),
        b('Proofs cancelled. The machine is broken, so look for another printer.', 'Épreuves annulées. La machine est en panne, cherche un autre imprimeur.'),
        b('Proofs ready. Go and collect them from the printer before noon tomorrow.', 'Épreuves prêtes. Va les chercher à l’imprimerie avant demain midi.'),
      ], { voice: 'f', explain: b('« Je ne pourrai les lui envoyer que jeudi » means: not before Thursday. A useful message gives the fact, the deadline and what to do.', '« Je ne pourrai les lui envoyer que jeudi » signifie : pas avant jeudi. Un message utile donne le fait, le délai et ce qu’il faut faire.') }),
      card(b('Passing on a message', 'Transmettre un message'), b('The voice says **je** and **vous**. You report: the pronouns change, and the question loses its question mark.', 'La voix dit **je** et **vous**. Vous rapportez : les pronoms changent, et la question perd son point d’interrogation.'), {
        table: {
          head: [b('What you hear', 'Ce que vous entendez'), b('What you write', 'Ce que vous écrivez')],
          rows: [
            ['« Je serai en retard. »', 'Elle prévient qu’elle sera en retard.'],
            ['« Pouvez-vous me rappeler ? »', 'Elle demande si vous pouvez la rappeler.'],
            ['« Envoyez-moi le devis. »', 'Elle vous demande de lui envoyer le devis.'],
            ['« Qu’est-ce que vous proposez ? »', 'Elle voudrait savoir ce que vous proposez.'],
          ],
        },
      }),
      gap(P.complete, 'Monsieur Diallo demande ___ la salle est libre jeudi. Il vous prie aussi ___ lui envoyer le plan d’accès et il voudrait savoir ___ dure la réunion.', ['si', 'de', ['combien de temps']], {
        choices: [['si', 'que', 'est-ce que'], ['de', 'à', 'que'], ['combien de temps', 'si combien', 'qu’est-ce que']],
        tr: 'Mr Diallo asks whether the room is free on Thursday. He also asks you to send him directions and would like to know how long the meeting lasts.',
        explain: b('A yes or no question becomes « demander si ». A request becomes « prier de » or « demander de » + infinitive.', 'Une question fermée devient « demander si ». Une demande devient « prier de » ou « demander de » + infinitif.'),
      }),
      hear('Pour réduire nos déchets, nous agirons sur trois points. D’abord, les emballages : ils seront en carton dès janvier. Ensuite, le papier : les factures partiront par courriel. Enfin, la cantine : chacun apportera sa tasse. Un premier bilan sera fait au printemps.', b('In your notes, what do you write under point 2?', 'Dans vos notes, qu’écrivez-vous au point 2 ?'), [
        b('Send invoices by email', 'Envoyer les factures par courriel'),
        b('Use cardboard packaging', 'Utiliser des emballages en carton'),
        b('Ask everyone to bring a cup', 'Demander à chacun d’apporter sa tasse'),
        b('Do a first review in spring', 'Faire un premier bilan au printemps'),
      ], { voice: 'm', explain: b('« D’abord, ensuite, enfin » give you the plan of your notes. Write the three numbers on your sheet before you listen.', '« D’abord, ensuite, enfin » vous donnent le plan de vos notes. Écrivez les trois numéros sur votre feuille avant d’écouter.') }),
    ],
    [
      b('Your role and your reader decide what you keep.', 'Votre rôle et votre lecteur décident de ce que vous gardez.'),
      b('A summary groups ideas. It does not copy sentences.', 'Un résumé regroupe des idées. Il ne recopie pas des phrases.'),
      b('To pass on a message: demander si, demander de, prévenir que.', 'Pour transmettre un message : demander si, demander de, prévenir que.'),
    ],
    [['un devis', b('a quote, an estimate', 'document qui annonce un prix avant la commande')], ['relancer quelqu’un', b('to chase someone up', 'contacter de nouveau pour obtenir une réponse')], ['les délais de livraison', b('delivery times', 'temps entre la commande et l’arrivée')], ['une épreuve', b('a printer’s proof', 'page d’essai avant l’impression')], ['valider', b('to approve', 'donner son accord officiel')]],
  ),

  lesson(C, 2, ['emails-that-do-the-job', 'des-courriels-efficaces'],
    b('Emails that do the job', 'Des courriels efficaces'),
    b('Answer a request at B1, then a complaint at B2, while following your manager’s instructions.', 'Répondre à une demande au niveau B1, puis à une réclamation au niveau B2, en suivant les consignes de votre responsable.'),
    [b('Use every useful piece of information', 'Utiliser toutes les informations utiles'), b('Say no and offer something else', 'Dire non et proposer autre chose'), b('Report on a talk in a neutral tone', 'Rendre compte d’un exposé sur un ton neutre')],
    13,
    [
      card(b('What is assessed in your text', 'Ce que l’on évalue dans votre texte'), b('The candidate guide gives four criteria with the **same weight**: the format, the information (relevant and complete), the sentences, the vocabulary. A text with no mistakes that forgets one of the questions loses points. The number of words is only a guide.', 'Le guide des candidats donne quatre critères de **même poids** : le format, les informations (pertinentes et complètes), les phrases, le vocabulaire. Un texte sans faute qui oublie une des questions perd des points. Le nombre de mots est indicatif.'), {
        points: [
          b('Before you write, **number** the questions in the message.', 'Avant d’écrire, **numérotez** les questions du message.'),
          b('Beside each number, note the answer in **one word**.', 'À côté de chaque numéro, notez la réponse en **un mot**.'),
          b('At the end, check that every number has its sentence.', 'À la fin, vérifiez que chaque numéro a sa phrase.'),
        ],
      }),
      doc({ look: 'email', title: b('A request and a note from your manager', 'Une demande et la note de votre responsable'), text: 'De : Sofia Lindqvist\nObjet : Visite de votre atelier\n\nBonjour,\n\nNotre équipe (douze personnes) souhaite visiter votre atelier le jeudi 4 juin au matin. Est-ce possible ? Peut-on déjeuner sur place ? Faut-il un équipement particulier ?\n\nCordialement,\nSofia Lindqvist\n\nNote de Clara : d’accord pour le 4, mais l’après-midi. Groupes de dix maximum, donc deux groupes. Pas de cantine. Chaussures fermées obligatoires.' },
        b('Which point of her request do you have to change?', 'Quel point de sa demande devez-vous modifier ?'), [
          b('The time of the visit', 'L’horaire de la visite'),
          b('The date of the visit', 'La date de la visite'),
          b('The place of the visit', 'Le lieu de la visite'),
          b('The total number of visitors', 'Le nombre total de visiteurs'),
        ], { explain: b('The day is accepted, the morning is not. The twelve visitors all come, but in two groups.', 'Le jour est accepté, pas le matin. Les douze visiteurs viennent tous, mais en deux groupes.') }),
      gap(b('Say no politely, then offer something else.', 'Dites non poliment, puis proposez autre chose.'), 'Nous serions ___ de vous accueillir le 4 juin. ___, les visites n’ont lieu que l’après-midi. ___ donc de venir à quatorze heures.', ['ravis', 'Toutefois', 'Nous vous proposons'], {
        choices: [['ravis', 'ravi', 'ravissants'], ['Toutefois', 'Ainsi', 'En effet'], ['Nous vous proposons', 'Nous vous invitons', 'Vous nous proposez']],
        tr: 'We would be delighted to welcome you on 4 June. However, visits only take place in the afternoon. We therefore suggest that you come at two o’clock.',
        explain: b('Welcome, obstacle, solution: the reader understands the « no » without feeling rejected. Note the prepositions: « proposer de venir », but « inviter à venir ».', 'Accueil, obstacle, solution : le lecteur comprend le « non » sans se sentir rejeté. Attention à la préposition : « proposer de venir », mais « inviter à venir ».'),
      }),
      write(b('B1: answer the request (75 to 100 words)', 'B1 : répondre à la demande (75 à 100 mots)'), b('Answer Sofia Lindqvist. Use all the information in Clara’s note: afternoon only, groups of ten at most, no canteen, closed shoes.', 'Répondez à Sofia Lindqvist. Utilisez toutes les informations de la note de Clara : l’après-midi seulement, dix personnes maximum par groupe, pas de cantine, chaussures fermées.'), 75, 100, [
        b('A clear subject line and a greeting', 'Un objet clair et une formule d’appel'),
        b('Her three questions have an answer', 'Ses trois questions ont une réponse'),
        b('Each « no » comes with a solution', 'Chaque « non » est suivi d’une solution'),
        b('The next step is clear', 'La suite est claire'),
      ], 'Objet : Visite de notre atelier le 4 juin\n\nBonjour Madame Lindqvist,\n\nMerci de votre message. Nous serons heureux d’accueillir votre équipe le jeudi 4 juin, mais les visites n’ont lieu que l’après-midi. Je vous propose donc quatorze heures.\n\nComme nos groupes sont limités à dix personnes, nous formerons deux groupes de six. Nous n’avons pas de cantine : je vous conseille de déjeuner avant la visite. Enfin, des chaussures fermées sont obligatoires dans l’atelier.\n\nPourriez-vous me confirmer cet horaire avant la fin de la semaine ?\n\nCordialement,\nNadia Benali', { phrases: ['Nous serons heureux de…', 'Je vous propose donc…', 'Pourriez-vous me confirmer… ?'] }),
      doc({ look: 'email', title: b('A complaint and your manager’s instructions', 'Une réclamation et les consignes de votre responsable'), text: 'Objet : Commande 4518, encore incomplète\n\nMadame, Monsieur,\n\nNous avions commandé quarante lampes pour l’ouverture de nos bureaux. Vingt-cinq sont arrivées, sans aucune explication. C’est la troisième fois cette année. Sans réponse rapide, nous changerons de fournisseur.\n\nMarc Oyono\n\nNote de votre responsable : les quinze lampes partent demain en express, à nos frais. Erreur de préparation chez nous. Propose dix pour cent sur cette commande, pas plus. Rassure-le : chaque colis sera contrôlé avant le départ.' },
        b('According to the note, where does the problem come from?', 'D’après la note, d’où vient le problème ?'), [
          b('A mistake in your own warehouse', 'D’une erreur dans votre propre entrepôt'),
          b('A shortage at the manufacturer’s', 'D’une rupture de stock chez le fabricant'),
          b('A delay by the transport company', 'D’un retard de la société de transport'),
          b('A mistake in the customer’s order', 'D’une erreur dans la commande du client'),
        ], { explain: b('« La préparation » is the moment when the items are put in the box. « Chez nous » = your company is responsible.', '« La préparation », c’est le moment où l’on met les articles dans le colis. « Chez nous » = votre entreprise est responsable.') }),
      sort(b('For the customer, or for internal use only?', 'Pour le client, ou à garder en interne ?'), [b('can go to the customer', 'à écrire au client'), b('keep it internal', 'à garder en interne')], [
        ['Nous vous présentons nos excuses pour cette erreur.', 0],
        ['Ne lui accorde surtout pas plus de dix pour cent.', 1],
        ['Les articles manquants partiront demain, à nos frais.', 0],
        ['L’équipe de nuit a encore mal préparé les colis.', 1],
        ['Chaque envoi sera désormais contrôlé avant son départ.', 0],
        ['Il menace toujours de partir, mais il reste.', 1],
      ], { explain: b('Your manager’s note is written for you. Take the facts from it, never the tone.', 'La note de votre responsable est écrite pour vous. Prenez-y les faits, jamais le ton.') }),
      ord(P.order, 'Nous vous accordons une remise de dix pour cent sur cette commande.', { tr: 'We are giving you a ten per cent discount on this order.' }),
      write(b('B2: answer the complaint (110 to 150 words)', 'B2 : répondre à la réclamation (110 à 150 mots)'), b('Answer Marc Oyono. Follow your manager’s instructions exactly: express delivery tomorrow at your cost, ten per cent off this order, checks from now on.', 'Répondez à Marc Oyono. Respectez exactement les consignes de votre responsable : envoi express demain à vos frais, dix pour cent de remise sur cette commande, contrôle des colis désormais.'), 110, 150, [
        b('The problem is restated with precise facts', 'Le problème est rappelé avec des faits précis'),
        b('Your company takes responsibility', 'Votre entreprise assume sa responsabilité'),
        b('The solution has a date', 'La solution a une date'),
        b('No promise beyond the instructions', 'Aucune promesse au-delà des consignes'),
      ], 'Objet : Votre commande 4518\n\nMonsieur Oyono,\n\nVous avez reçu vingt-cinq lampes au lieu de quarante, et ce n’est malheureusement pas la première fois. Je comprends votre mécontentement, d’autant plus que ces lampes étaient destinées à l’ouverture de vos bureaux. Au nom de toute l’équipe, je vous présente nos excuses.\n\nL’erreur s’est produite dans notre entrepôt, au moment de la préparation de la commande. Les quinze lampes manquantes partiront demain en livraison express, à nos frais. Par ailleurs, nous vous accordons une remise de dix pour cent sur l’ensemble de cette commande.\n\nPour éviter que cette situation se reproduise, chaque colis sera désormais contrôlé avant son départ.\n\nJe reste à votre disposition pour toute question et j’espère que vous nous garderez votre confiance.\n\nCordialement,\nNadia Benali\nService clients', {
        phrases: ['Je comprends votre mécontentement, d’autant plus que…', 'L’erreur s’est produite…', 'Pour éviter que cette situation se reproduise,…'],
        modelNote: b('Notice « d’autant plus que »: it shows that you have read the letter carefully.', 'Remarquez « d’autant plus que » : on voit que la lettre a été lue avec attention.'),
      }),
      hear('En un an, nous avons accueilli quatorze apprentis. Onze ont obtenu leur diplôme et six travaillent aujourd’hui chez nous. Le point faible, c’est l’accompagnement : certains tuteurs n’avaient pas assez de temps. Je propose donc qu’un tuteur ne suive jamais plus de deux apprentis.', b('What does the speaker propose?', 'Que propose l’intervenante ?'), [
        b('Limit the number of apprentices per tutor', 'Limiter le nombre d’apprentis par tuteur'),
        b('Take on more apprentices every year', 'Accueillir plus d’apprentis chaque année'),
        b('Hire all the apprentices who qualify', 'Embaucher tous les apprentis diplômés'),
        b('Make the apprenticeships last longer', 'Allonger la durée des apprentissages'),
      ], { voice: 'f2', explain: b('« Je propose que » is followed by the subjunctive: « qu’un tuteur ne suive jamais plus de deux apprentis ».', '« Je propose que » est suivi du subjonctif : « qu’un tuteur ne suive jamais plus de deux apprentis ».') }),
      mc(b('Which sentence belongs in the minutes of this talk?', 'Quelle phrase a sa place dans le compte rendu de cet exposé ?'), [
        'Selon l’intervenante, le manque de temps des tuteurs est la principale faiblesse du dispositif.',
        'Franchement, les tuteurs sont débordés et ce n’est pas normal, on en parle depuis longtemps.',
        'L’intervenante était très intéressante et tout le monde a beaucoup apprécié son exposé.',
        'Le point faible, c’est l’accompagnement, je propose donc deux apprentis par tuteur.',
      ], { explain: b('Minutes name the source (« selon l’intervenante »), rephrase, and keep your opinion out. « Je » would be you, not the speaker.', 'Un compte rendu nomme la source (« selon l’intervenante »), reformule et laisse votre avis de côté. « Je », ce serait vous, pas l’intervenante.') }),
    ],
    [
      b('Number the questions, then check that each has its answer.', 'Numérotez les questions, puis vérifiez que chacune a sa réponse.'),
      b('A complaint: facts, responsibility, dated solution, prevention.', 'Une réclamation : les faits, la responsabilité, une solution datée, la prévention.'),
      b('Minutes: name the source, rephrase, stay neutral.', 'Un compte rendu : nommer la source, reformuler, rester neutre.'),
    ],
    [['à nos frais', b('at our expense', 'c’est nous qui payons')], ['une remise', b('a discount', 'réduction du prix')], ['un fournisseur', b('a supplier', 'entreprise qui vend les produits')], ['se reproduire', b('to happen again', 'arriver une nouvelle fois')], ['désormais', b('from now on', 'à partir de maintenant')]],
  ),

  lesson(C, 3, ['recommend-persuade-negotiate', 'recommander-convaincre-negocier'],
    b('Recommend, persuade, negotiate', 'Recommander, convaincre, négocier'),
    b('The oral tasks: present a candidate, turn features into benefits, and get something in return instead of giving in.', 'Les tâches de l’oral : présenter un candidat, transformer des caractéristiques en avantages, et obtenir une contrepartie au lieu de céder.'),
    [b('Compare two people fairly', 'Comparer deux personnes de façon équitable'), b('Link a product to a need', 'Relier un produit à un besoin'), b('Tie a concession to a condition', 'Lier une concession à une condition')],
    13,
    [
      card(b('A conversation, not a speech', 'Une conversation, pas un discours'), b('The examiner plays a manager or a client. Five criteria have the same weight: your **professional attitude**, the **order** of your ideas, the **information**, your **language**, and your **delivery**. Use the preparation time to write key words, never full sentences.', 'L’examinateur joue une directrice ou un client. Cinq critères ont le même poids : votre **attitude professionnelle**, l’**ordre** de vos idées, les **informations**, votre **langue** et votre **élocution**. Pendant la préparation, notez des mots-clés, jamais des phrases entières.'), {
        points: [
          b('**The goal**: at the end, what must this person decide?', '**Le but** : à la fin, que doit décider cette personne ?'),
          b('**Two arguments**, each with a fact from the document.', '**Deux arguments**, chacun avec un fait tiré du document.'),
          b('**One objection** you expect, and your answer.', '**Une objection** prévisible, et votre réponse.'),
        ],
      }),
      card(b('Compare without hurting anyone', 'Comparer sans blesser personne'), b('Speak about the job and the skills, not about the person.', 'Parlez du poste et des compétences, pas de la personne.'), {
        ex: [
          ['Les deux candidats ont le diplôme demandé.', 'Both candidates have the required qualification.'],
          ['Elle a plus d’expérience, tandis que lui connaît déjà ce marché.', 'She has more experience, whereas he already knows this market.'],
          ['Ce qui fait la différence, c’est la maîtrise de l’espagnol.', 'What makes the difference is a good command of Spanish.'],
          ['Son profil correspond mieux aux besoins du service.', 'This profile is a better match for the needs of the department.'],
        ],
      }),
      gap(P.completeText, 'Madame Rossi a huit ans d’expérience, ___ monsieur Traoré débute dans le métier. ___, il parle trois langues et il a vécu deux ans en Espagne, ___ est essentiel pour ce poste.', ['tandis que', 'En revanche', 'ce qui'], {
        choices: [['tandis que', 'parce que', 'afin que'], ['En revanche', 'C’est pourquoi', 'Par exemple'], ['ce qui', 'ce que', 'ce dont']],
        tr: 'Ms Rossi has eight years of experience, whereas Mr Traoré is new to the profession. On the other hand, he speaks three languages and has lived in Spain for two years, which is essential for this job.',
        explain: b('« Ce qui » is the subject of « est ». It stands for the whole idea before it.', '« Ce qui » est le sujet de « est ». Il reprend toute l’idée qui précède.'),
      }),
      dlg(b('B1: defend your choice', 'B1 : défendre son choix'), b('You present two candidates to the director. The job: export assistant, Spanish market.', 'Vous présentez deux candidats au directeur. Le poste : assistant export, marché espagnol.'), [['Vous', 'f'], ['Le directeur', 'm']], [
        [1, 'J’ai dix minutes. Qui proposez-vous, et pourquoi ?', 'I have ten minutes. Who do you suggest, and why?'],
        [0, { options: ['Je vous propose de retenir Amadou Traoré, pour deux raisons : les langues et sa connaissance de l’Espagne.', 'Les deux candidats sont très bien, chacun à sa façon. C’est vraiment à vous de décider, je crois.', 'Alors, Amadou Traoré est né à Lille, il a deux frères, il a étudié à Lyon et il aime beaucoup voyager.'], explain: b('The choice first, then the plan in one sentence. A busy person knows at once where you are going.', 'Le choix d’abord, puis le plan en une phrase. Une personne pressée sait tout de suite où vous allez.') }],
        [1, 'Il débute, quand même. Madame Rossi a huit ans de métier.', 'He is a beginner, though. Ms Rossi has been in the job for eight years.'],
        [0, { options: ['C’est vrai, son parcours est solide. Mais nos clients sont espagnols, et elle ne parle pas leur langue.', 'Vous dites cela parce que vous ne l’avez pas encore rencontré, monsieur. Attendez donc de le voir.', 'Oui, vous avez raison, huit ans de métier, c’est beaucoup. Dans ce cas, prenons plutôt madame Rossi.'], explain: b('Accept the point, then come back to what the job needs.', 'Acceptez l’argument, puis revenez à ce que le poste demande.') }],
        [1, 'Et le risque, à votre avis ?', 'And what is the risk, in your opinion?'],
        [0, { options: ['Il aura besoin d’aide au début. Je peux l’accompagner pendant ses trois premiers mois.', 'Il n’y a absolument aucun risque avec ce candidat, je vous le garantis personnellement.', 'Je ne sais pas trop, monsieur. Nous verrons bien quand il aura commencé à travailler.'] }],
        [1, 'Très bien. Préparez la proposition, je la signerai ce soir.', 'Very good. Prepare the offer, I will sign it this evening.'],
      ]),
      say('Ce qui fait la différence, c’est qu’il connaît déjà ce marché.', 'What makes the difference is that he already knows this market.'),
      pairs(b('A client buys a benefit, not a feature. Match each feature with its benefit.', 'Un client achète un avantage, pas une caractéristique. Associez chaque caractéristique à son avantage.'), [
        ['La batterie dure deux jours.', 'Vous n’emportez plus de chargeur.'],
        ['L’appareil pèse moins d’un kilo.', 'Vous le portez sans vous fatiguer.'],
        ['L’appareil est garanti cinq ans.', 'Vous ne payez aucune réparation imprévue.'],
        ['Le mode d’emploi est en images.', 'Vos équipes savent utiliser l’appareil dès le premier jour.'],
      ], true),
      card(b('B2: give and take', 'B2 : donnant, donnant'), b('In a negotiation, a gift invites another request. Tie each concession to a condition. **Si** + présent + futur is firm; **si** + imparfait + conditionnel explores an idea.', 'Dans une négociation, un cadeau appelle une autre demande. Liez chaque concession à une condition. **Si** + présent + futur est ferme ; **si** + imparfait + conditionnel explore une idée.'), {
        ex: [
          ['Si vous signez cette semaine, nous vous livrerons gratuitement.', 'If you sign this week, we will deliver free of charge.'],
          ['Si vous commandiez davantage, nous pourrions revoir le prix.', 'If you ordered more, we could look at the price again.'],
          ['Je peux faire un geste, à condition que vous payiez à la commande.', 'I can make a goodwill gesture, provided that you pay when you order.'],
        ],
      }),
      dlg(b('B2: hold your price', 'B2 : tenir son prix'), b('You sell coffee machines and their maintenance. A client wants a lower price.', 'Vous vendez des machines à café et leur entretien. Une cliente veut un prix plus bas.'), [['Vous', 'm2'], ['La cliente', 'f2']], [
        [1, 'Votre prix est trop élevé. Un concurrent me propose dix pour cent de moins.', 'Your price is too high. A competitor is offering me ten per cent less.'],
        [0, { options: ['Je comprends. Avant de parler du prix, puis-je savoir si son offre comprend l’entretien ?', 'D’accord, je ne veux pas vous perdre. Je vous accorde dix pour cent de remise, tout de suite.', 'Dans ce cas, madame, le plus simple est d’acheter vos machines chez ce concurrent.'], explain: b('Ask before you answer: two prices can only be compared if they cover the same thing.', 'Posez une question avant de répondre : deux prix ne se comparent que s’ils couvrent la même chose.') }],
        [1, 'Non, l’entretien est en supplément. Mais cela reste cher pour nous.', 'No, maintenance is extra. But it is still expensive for us.'],
        [0, { options: ['Si vous vous engagiez sur deux ans, nous pourrions baisser le prix de cinq pour cent.', 'Si vous vous engageriez sur deux ans, nous pouvions baisser le prix de cinq pour cent.', 'Nous baissons le prix de cinq pour cent, et vous vous engagerez si vous voulez.'], explain: b('Never the conditional just after « si ». And no discount without something in return.', 'Jamais de conditionnel juste après « si ». Et pas de remise sans contrepartie.') }],
        [1, 'Deux ans, c’est long. Un an me conviendrait mieux.', 'Two years is a long time. One year would suit me better.'],
        [0, { options: ['Pour un an, je peux aller jusqu’à trois pour cent, avec la première visite d’entretien offerte.', 'Pour un an, c’est impossible, madame. Ce sera deux ans, ou alors rien du tout, je regrette.', 'Pour un an, je vous laisse quand même les cinq pour cent, et la première visite aussi, si vous voulez.'], explain: b('She gives less, so you give less, but the door stays open.', 'Elle donne moins, donc vous donnez moins, mais la porte reste ouverte.') }],
        [1, 'Cela me paraît raisonnable. Envoyez-moi cette proposition par écrit.', 'That seems reasonable to me. Send me this proposal in writing.'],
      ]),
      mc(b('You present the results of a season to your team. Which opening is the best?', 'Vous présentez le bilan d’une saison à votre équipe. Quelle introduction est la meilleure ?'), [
        'Voici le bilan du printemps en trois points : les résultats, les difficultés, la suite.',
        'Alors, le printemps, il s’est passé beaucoup de choses, je ne sais pas par où commencer.',
        'Tous les chiffres du printemps sont dans le tableau, vous pourrez le lire chez vous.',
        'Le 3 avril au matin, nous avons reçu l’appel d’un client qui cherchait une salle.',
      ], { explain: b('In five minutes, the listeners need the plan at once. The story of one day can come later, as an example.', 'En cinq minutes, le public a besoin du plan tout de suite. Le récit d’une journée peut venir ensuite, comme exemple.') }),
      ord(P.order, 'Si vous commandiez davantage, nous pourrions revoir le prix.', { tr: 'If you ordered more, we could look at the price again.' }),
      trap(b('The text learned by heart', 'Le texte appris par cœur'), b('The rules of the diploma forbid it, in writing and in speaking: your answer must be your own. Learn openings (« Je vous propose de retenir… », « Si vous vous engagiez sur… ») and practise them with new situations: another product, another candidate, another client.', 'Le règlement du diplôme l’interdit, à l’écrit comme à l’oral : votre réponse doit être personnelle. Apprenez des débuts de phrase (« Je vous propose de retenir… », « Si vous vous engagiez sur… ») et entraînez-vous avec de nouvelles situations : un autre produit, un autre candidat, un autre client.')),
    ],
    [
      b('State your choice first, then give two reasons with facts.', 'Annoncez d’abord votre choix, puis donnez deux raisons avec des faits.'),
      b('Turn each feature into a benefit for this client.', 'Transformez chaque caractéristique en avantage pour ce client.'),
      b('A concession always has a condition.', 'Une concession a toujours une condition.'),
    ],
    [['retenir un candidat', b('to select a candidate', 'choisir une personne pour un poste')], ['s’engager sur deux ans', b('to commit for two years', 'promettre de rester client deux ans')], ['une contrepartie', b('something in return', 'ce que l’on reçoit en échange')], ['faire un geste', b('to make a goodwill gesture', 'accorder un petit avantage')], ['un bilan', b('a review of results', 'résumé des résultats d’une période')]],
  ),
];
