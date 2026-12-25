import type { CourseAbout } from '../../types';
import { b, card, dlg, doc, gap, hear, lesson, mc, ord, P, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'This course is for people who work, or want to work, with a non-governmental organisation in French: programme staff, logisticians, health or education teams. You speak with a community leader in Cameroon, take part in a coordination meeting in Haiti, write a situation report, and defend a project for two schools in Lebanon in front of a donor in Geneva. You learn precise and respectful French, where people are partners, not victims. All the organisations, figures and projects are invented for practice.',
    'Ce cours s’adresse à celles et ceux qui travaillent, ou veulent travailler, en français dans une organisation non gouvernementale : équipes de programme, de logistique, de santé ou d’éducation. Vous parlez avec une responsable de comité au Cameroun, vous participez à une réunion de coordination en Haïti, vous rédigez un rapport de situation et vous défendez, à Genève, un projet pour deux écoles du Liban. Vous apprenez un français précis et respectueux, où les gens sont des partenaires, pas des victimes. Les organisations, les chiffres et les projets sont inventés pour l’exercice.',
  ),
  outcomes: [
    b('Interview a community leader with open questions', 'Interroger une responsable locale avec des questions ouvertes'),
    b('Take the floor and make a commitment in a coordination meeting', 'Prendre la parole et s’engager dans une réunion de coordination'),
    b('Separate confirmed facts, estimates and unconfirmed information in a report', 'Distinguer dans un rapport les faits confirmés, les estimations et les informations non vérifiées'),
    b('Write and defend a short funding request', 'Rédiger et défendre une courte demande de financement'),
  ],
};

const C = 'ngo-french';
export default [
  lesson(C, 1, ['french-for-a-field-mission', 'le-francais-d-une-mission-de-terrain'],
    b('In the field: meet, listen, note', 'Sur le terrain : rencontrer, écouter, noter'),
    b('Understand a security briefing, then interview a community leader without steering the answers.', 'Comprendre les consignes de sécurité avant le départ, puis interroger une responsable locale sans orienter ses réponses.'),
    [b('Choose words that respect people', 'Choisir des mots qui respectent les gens'), b('Ask open questions', 'Poser des questions ouvertes'), b('Commit without promising too much', 'S’engager sans trop promettre')],
    13,
    [
      card(b('Words that put people first', 'Des mots qui placent les gens au centre'), b('The way you write about people shapes the decisions taken about them. Prefer facts and actions to pity.', 'La façon dont on parle des gens influence les décisions que l’on prend pour eux. Préférez les faits et les actions à la pitié.'), {
        table: {
          head: [b('Avoid', 'À éviter'), b('Prefer', 'À préférer')],
          rows: [
            ['les pauvres victimes', 'les personnes touchées, les familles concernées'],
            ['nous allons les sauver', 'nous travaillons avec le comité du quartier'],
            ['ils n’ont rien', 'il leur manque des pièces détachées'],
            ['ils ne savent pas', 'ils demandent une formation à l’entretien'],
          ],
        },
      }),
      hear('Nous partons à six heures, avant la chaleur. Comptez deux heures de piste jusqu’au premier village. Gardez votre badge visible et votre téléphone chargé, mais ne filmez jamais aux points de contrôle. Si la rivière a débordé, nous ferons demi-tour sans discuter : la visite peut attendre, pas votre sécurité.', b('What will happen if the river has flooded?', 'Que se passera-t-il si la rivière a débordé ?'), [
        b('The team will turn back', 'L’équipe rebroussera chemin'),
        b('The team will wait for the water to go down', 'L’équipe attendra la baisse des eaux'),
        b('The team will take a longer track', 'L’équipe prendra une piste plus longue'),
        b('The team will vote on what to do', 'L’équipe votera sur la suite'),
      ], { voice: 'm2', explain: b('« Faire demi-tour » = rebrousser chemin. « Sans discuter » : there will be no vote.', '« Faire demi-tour » = rebrousser chemin. « Sans discuter » : il n’y aura pas de vote.') }),
      dlg(b('First meeting with the water committee', 'Première rencontre avec le comité de l’eau'), b('A village in the Far North of Cameroon. Madame Oumarou chairs the committee.', 'Un village de l’Extrême-Nord du Cameroun. Madame Oumarou préside le comité.'), [['Vous', 'm'], ['Madame Oumarou', 'f']], [
        [0, 'Bonjour, madame la présidente. Merci de nous recevoir malgré votre emploi du temps chargé.', 'Hello, Madam Chair. Thank you for seeing us in spite of your busy schedule.'],
        [1, 'Soyez les bienvenus. Mais je préfère être franche : plusieurs équipes sont passées, et nous n’avons jamais eu de nouvelles.', 'Welcome. But I prefer to be frank: several teams have come, and we have never heard back.'],
        [0, { options: ['Je comprends votre réserve. Qu’attendez-vous d’une équipe comme la nôtre ?', 'Rassurez-vous : avec nous, tout sera réglé avant la fin du mois.', 'C’étaient d’autres organisations. Pouvons-nous passer aux questions ?'], explain: b('Acknowledge what was said, promise nothing, give her the floor.', 'Reconnaissez ce qui est dit, ne promettez rien, rendez-lui la parole.') }],
        [1, 'Que vous reveniez avec une réponse, même si elle est négative.', 'That you come back with an answer, even if it is negative.'],
        [0, { options: ['Je m’y engage : je vous appellerai avant le quinze, quelle que soit la décision.', 'La réponse sera positive, j’en suis certain. Vous pouvez en parler au village.', 'Cela dépend de mes responsables. Je ne peux pas m’engager à vous rappeler.'], explain: b('Commit to what depends on you: a call and a date.', 'Engagez-vous sur ce qui dépend de vous : un appel et une date.') }],
        [1, 'Alors parlons. Le forage fonctionne, mais une seule personne sait le réparer.', 'Then let’s talk. The borehole works, but only one person knows how to repair it.'],
        [0, { options: ['Si je vous suis bien, vous avez surtout besoin d’une formation ?', 'Donc, vous avez surtout besoin d’un deuxième forage ?', 'Très bien. Et combien d’habitants compte le village ?'], explain: b('Reword her idea and let her correct you.', 'Reformulez son idée et laissez-la vous corriger.') }],
        [1, 'Exactement. Et il faut que des femmes soient formées, puisque ce sont elles qui gèrent la caisse.', 'Exactly. And women must be trained, since they are the ones who manage the fund.'],
      ]),
      trap(b('« Ne vous inquiétez pas »', '« Ne vous inquiétez pas »'), b('This kind sentence can sound like a promise. When nothing has been decided, say **what you know, what you do not know, and when you will come back** with an answer: « La décision n’est pas prise. Je vous appellerai vendredi, dans tous les cas. »', 'Cette phrase gentille peut être entendue comme une promesse. Quand rien n’est décidé, dites **ce que vous savez, ce que vous ignorez et quand vous reviendrez** avec une réponse : « La décision n’est pas prise. Je vous appellerai vendredi, dans tous les cas. »')),
      sort(b('Open, closed or leading question?', 'Question ouverte, fermée ou orientée ?'), [b('open', 'ouverte'), b('closed (yes or no)', 'fermée (oui ou non)'), b('leading (it suggests the answer)', 'orientée (elle suggère la réponse)')], [
        ['Comment organisez-vous la distribution de l’eau ?', 0],
        ['Qu’est-ce qui a changé depuis l’an dernier ?', 0],
        ['Le forage fonctionne-t-il ce matin ?', 1],
        ['Le comité a-t-il une caisse commune ?', 1],
        ['Vous manquez surtout d’eau, n’est-ce pas ?', 2],
        ['Ne pensez-vous pas qu’un nouveau forage serait mieux ?', 2],
      ]),
      card(b('Four ways to go further', 'Quatre façons d’aller plus loin'), b('A good interview is made of follow-up questions. The last one often brings the best answer.', 'Un bon entretien se construit avec des relances. La dernière apporte souvent la meilleure réponse.'), {
        ex: [
          ['Si je vous suis bien, la priorité, c’est la route.', 'If I follow you, the priority is the road.'],
          ['Pourriez-vous m’en dire un peu plus sur la caisse commune ?', 'Could you tell me a little more about the common fund?'],
          ['Concrètement, comment cela se passe-t-il ?', 'In practice, how does it work?'],
          ['Qu’est-ce que j’aurais dû vous demander ?', 'What should I have asked you?'],
        ],
      }),
      hear('On nous demande toujours ce qui manque, rarement ce que nous faisons déjà. Après la tempête, notre association de marchandes a rouvert le marché avec ses propres cotisations. Aujourd’hui, nous ne demandons pas de nourriture. Ce qu’il nous faut, c’est une route praticable, car nos légumes s’abîment avant d’arriver en ville.', b('In Haiti, the head of a market traders’ association is speaking. What is her priority?', 'En Haïti, la responsable d’une association de marchandes parle. Quelle est sa priorité ?'), [
        b('A road that can be used', 'Une route où l’on peut circuler'),
        b('Food for the families', 'De la nourriture pour les familles'),
        b('Money to reopen the market', 'De l’argent pour rouvrir le marché'),
        b('A place to store vegetables', 'Un local pour garder les légumes'),
      ], { voice: 'f2', explain: b('« Ce qu’il nous faut, c’est… » announces the priority. The market has already reopened.', '« Ce qu’il nous faut, c’est… » annonce la priorité. Le marché a déjà rouvert.') }),
      gap(b('Complete the words said before an interview.', 'Complétez ce que l’on dit avant un entretien.'), 'Avant de commencer, je tiens à préciser que vous êtes libre de ne pas ___. Vos propos resteront ___. Je ne peux rien vous ___, mais vous ___ informée du résultat.', ['répondre', 'anonymes', 'promettre', 'serez'], {
        choices: [['répondre', 'réponse', 'répondu'], ['anonymes', 'anonyme', 'anonymement'], ['promettre', 'promesse', 'promis'], ['serez', 'seriez', 'étiez']],
        tr: 'Before we start, I would like to make it clear that you are free not to answer. What you say will remain anonymous. I cannot promise you anything, but you will be informed of the result.',
      }),
      mc(b('Which sentence belongs in your field notes?', 'Quelle phrase a sa place dans vos notes de terrain ?'), [
        'Les habitantes signalent que la pompe s’arrête presque chaque après-midi.',
        'Les pauvres femmes du village souffrent chaque jour à cause de la pompe.',
        'Les gens du village ne savent pas se servir correctement de leur pompe.',
        'La pompe doit être cassée depuis longtemps, à ce que j’ai cru comprendre.',
      ], { explain: b('Who says it, what happens, how often. The others pity, judge or guess.', 'Qui le dit, ce qui se passe, à quelle fréquence. Les autres phrases plaignent, jugent ou devinent.') }),
      ord(P.order, 'Je vous appellerai avant la fin du mois, quelle que soit la décision.', { tr: 'I will call you before the end of the month, whatever the decision may be.', explain: b('quel que soit agrees with the noun: quelle que soit la décision, quels que soient les résultats.', 'quel que soit s’accorde avec le nom : quelle que soit la décision, quels que soient les résultats.') }),
      say('Je ne peux rien vous promettre aujourd’hui, mais je reviendrai vers vous avec une réponse.', 'I cannot promise you anything today, but I will come back to you with an answer.'),
    ],
    [
      b('Facts and actions rather than pity.', 'Des faits et des actions plutôt que la pitié.'),
      b('Open questions first: comment, qu’est-ce qui, concrètement.', 'D’abord des questions ouvertes : comment, qu’est-ce qui, concrètement.'),
      b('Promise only what depends on you: an answer and a date.', 'Ne promettez que ce qui dépend de vous : une réponse et une date.'),
    ],
    [['un forage', b('a borehole', 'puits profond et étroit')], ['une cotisation', b('a contribution, a membership fee', 'argent versé par chaque membre')], ['praticable', b('usable, passable (road)', 'où l’on peut circuler')], ['une relance', b('a follow-up question', 'question pour en savoir plus')], ['s’engager à', b('to commit to', 'promettre de faire')]],
  ),

  lesson(C, 2, ['coordination-meeting-and-situation-report', 'reunion-de-coordination-et-rapport-de-situation'],
    b('Coordinate and report', 'Coordonner et rendre compte'),
    b('Speak up in a coordination meeting in Haiti, then write a report that separates facts from rumours.', 'Prendre la parole en réunion de coordination en Haïti, puis écrire un rapport qui sépare les faits des rumeurs.'),
    [b('Avoid gaps and overlaps', 'Éviter les lacunes et les doublons'), b('Use the conditionnel for unconfirmed news', 'Utiliser le conditionnel pour l’information non vérifiée'), b('Write a clear situation report', 'Rédiger un rapport de situation clair')],
    13,
    [
      card(b('Who does what, where, until when', 'Qui fait quoi, où, jusqu’à quand'), b('In coordination, a short exact sentence is worth more than a long presentation of your organisation.', 'En coordination, une phrase courte et exacte vaut mieux qu’une longue présentation de votre organisation.'), {
        ex: [
          ['Nous couvrons trois quartiers, jusqu’à la fin mars.', 'We are covering three neighbourhoods, until the end of March.'],
          ['Il y a un doublon dans le centre-ville.', 'There is an overlap in the town centre.'],
          ['Qui pourrait prendre le relais à partir d’avril ?', 'Who could take over from April?'],
          ['Je me permets de revenir sur le point précédent.', 'Allow me to go back to the previous point.'],
          ['Pouvons-nous acter cette décision ?', 'Can we record this decision?'],
        ],
      }),
      pairs(P.match, [
        ['un doublon', b('two teams doing the same work', 'deux équipes pour le même travail')],
        ['une lacune', b('a need that nobody covers', 'un besoin que personne ne couvre')],
        ['prendre le relais', b('to continue someone’s work', 'continuer le travail d’un autre')],
        ['acter une décision', b('to record it officially', 'l’enregistrer officiellement')],
      ]),
      hear('Bonjour à tous. Deux points avant le tour de table. Premièrement, trois organisations distribuent des filtres à eau dans le centre-ville, et aucune dans les villages de la côte : corrigeons cela aujourd’hui. Deuxièmement, la piste de l’aérodrome reste fermée aux gros appareils. Pour le matériel lourd, privilégiez donc le bateau.', b('What must be corrected today?', 'Que faut-il corriger aujourd’hui ?'), [
        b('The coastal villages are not getting any filters', 'Les villages de la côte ne reçoivent pas de filtres'),
        b('The filters in the town centre do not work', 'Les filtres du centre-ville ne marchent pas'),
        b('Heavy equipment is not arriving by boat', 'Le matériel lourd n’arrive pas par bateau'),
        b('Too few organisations are in the town centre', 'Trop peu d’organisations sont dans le centre'),
      ], { voice: 'm', explain: b('Three in the centre, none in the coastal villages: a « doublon » on one side, a « lacune » on the other.', 'Trois dans le centre, aucune dans les villages de la côte : un doublon d’un côté, une lacune de l’autre.') }),
      dlg(b('A round of updates in Les Cayes', 'Tour de table aux Cayes'), b('In the south of Haiti. The coordinator works for the town hall.', 'Dans le sud d’Haïti. Le coordinateur travaille pour la mairie.'), [['Vous', 'f'], ['Le coordinateur', 'm']], [
        [1, 'Passons aux villages de la côte. Qui pourrait s’y rendre cette semaine ?', 'Let’s move on to the villages on the coast. Who could go there this week?'],
        [0, { options: ['Nous pouvons envoyer une équipe jeudi, à condition de partager un bateau.', 'Il faudrait que quelqu’un y aille rapidement, car la situation est urgente.', 'Notre organisation existe depuis vingt ans et connaît bien la région.'], explain: b('An offer, a date, a condition.', 'Une offre, une date, une condition.') }],
        [1, 'Un bateau est disponible. Combien de foyers pourriez-vous couvrir ?', 'A boat is available. How many households could you cover?'],
        [0, { options: ['Environ quatre cents, sous réserve de notre évaluation de vendredi.', 'Tous les foyers de ces villages, sans aucun problème, dès cette semaine.', 'Beaucoup, mais je n’ai pas les chiffres avec moi, malheureusement.'], explain: b('You give a figure, and « sous réserve de » says honestly what it depends on.', 'Vous donnez un chiffre, et « sous réserve de » dit honnêtement de quoi il dépend.') }],
        [1, 'Les comités de quartier proposent de dresser eux-mêmes les listes. Des objections ?', 'The neighbourhood committees offer to draw up the lists themselves. Any objections?'],
        [0, { options: ['Aucune, au contraire. Convenons ensemble des critères dès demain matin.', 'Oui, je préfère que nos équipes refassent toutes les listes elles-mêmes.', 'Aucune. Qu’ils fassent comme ils veulent, nous verrons bien ensuite.'], explain: b('Trust the committees and agree on shared criteria.', 'Faites confiance aux comités et fixez des critères communs.') }],
        [1, 'Très bien. Je note : listes mercredi soir, départ jeudi, point de situation lundi.', 'Very good. I am noting: lists on Wednesday evening, departure on Thursday, update on Monday.'],
        [0, 'C’est bien cela. Vous recevrez notre rapport dimanche soir.', 'That is right. You will receive our report on Sunday evening.'],
      ]),
      card(b('The skeleton of a situation report', 'Le squelette d’un rapport de situation'), b('The headings change from one organisation to another, but readers look for the same things, in this order. Two pages at most, one idea per sentence.', 'Les titres varient d’une organisation à l’autre, mais les lecteurs cherchent la même chose, dans cet ordre. Deux pages au maximum, une idée par phrase.'), {
        table: {
          head: [b('Heading', 'Titre'), b('What you write', 'Ce que l’on écrit')],
          rows: [
            ['Faits saillants', b('what has changed since the last report', 'ce qui a changé depuis le dernier rapport')],
            ['Besoins', b('who lacks what, and where', 'qui manque de quoi, et où')],
            ['Réponse', b('what was done, with whom', 'ce qui a été fait, et avec qui')],
            ['Contraintes', b('what slows the work down', 'ce qui ralentit le travail')],
            ['Prochaines étapes', b('who does what, by when', 'qui fait quoi, et pour quand')],
          ],
        },
      }),
      sort(b('Confirmed, estimated or unconfirmed?', 'Confirmé, estimé ou non vérifié ?'), [b('confirmed', 'confirmé'), b('estimated', 'estimé'), b('unconfirmed', 'non vérifié')], [
        ['La mairie a annoncé par écrit la fermeture du pont.', 0],
        ['Notre équipe a compté deux cent dix foyers.', 0],
        ['D’après nos calculs, les stocks dureront une dizaine de jours.', 1],
        ['On évalue à un millier le nombre de personnes concernées.', 1],
        ['Un deuxième pont se serait effondré.', 2],
        ['Selon une rumeur, la route serait coupée.', 2],
      ]),
      gap(b('Complete: conditionnel for unconfirmed news, present for a fact.', 'Complétez : conditionnel pour une information non confirmée, présent pour un fait.'), 'Selon des témoins, deux ponts ___ (être) coupés et une centaine de familles ___ (avoir) quitté la vallée. La mairie, elle, ne ___ (confirmer) pas ces informations pour l’instant.', ['seraient', ['auraient', 'aurait'], 'confirme'], { tr: 'According to witnesses, two bridges are reportedly impassable and about a hundred families have reportedly left the valley. The town hall is not confirming this news for the moment.', explain: b('The conditionnel says « we have heard this, but we have not checked it ».', 'Le conditionnel dit : « nous l’avons entendu, mais pas vérifié ».') }),
      doc({ look: 'page', title: b('Situation report no. 4', 'Rapport de situation numéro 4'), text: 'Période : du 12 au 18 octobre\n\nFaits saillants\nLa route côtière a rouvert mardi. Le prix du riz a baissé, mais il reste supérieur à celui de septembre.\n\nRéponse\n410 foyers ont reçu un filtre à eau. Les démonstrations ont été animées par les comités de quartier.\n\nContraintes\nLe stock de filtres sera épuisé vers le 25 octobre. La prochaine livraison est annoncée pour le 3 novembre.' },
        b('What problem should the reader expect?', 'À quel problème le lecteur doit-il s’attendre ?'), [
          b('No filters for about ten days', 'Aucun filtre pendant une dizaine de jours'),
          b('The coast road closed again', 'La route côtière de nouveau fermée'),
          b('Rice at a higher price than last week', 'Du riz plus cher que la semaine passée'),
          b('Fewer demonstrations by the committees', 'Moins de démonstrations par les comités'),
        ], { explain: b('Stock until 25 October, delivery on 3 November: the report does not say « gap », you have to deduce it.', 'Stock jusqu’au 25 octobre, livraison le 3 novembre : le rapport ne dit pas « rupture », il faut la déduire.') }),
      tip(b('Think of the reader who was not there', 'Pensez à la personne qui n’était pas là'), b('Write each acronym in full the first time. Give a **source** for each figure. Replace « la situation est catastrophique » with what a person could count or see. And name the partners who did the work.', 'Écrivez chaque sigle en toutes lettres la première fois. Donnez une **source** pour chaque chiffre. Remplacez « la situation est catastrophique » par ce que l’on peut compter ou voir. Et nommez les partenaires qui ont fait le travail.')),
      write(b('Your report (100 to 160 words)', 'Votre rapport (100 à 160 mots)'), b('Write report no. 5 (19 to 25 October) under the five headings: faits saillants, besoins, réponse, contraintes, prochaines étapes. Your notes: boat trip along the coast on 22 October; four villages visited, three with a protected spring; in the fourth, muddy water, about 90 households according to the committee; 90 filters given; no stock left, next delivery on 3 November; a path in the east may be cut off, not checked.', 'Rédigez le rapport numéro 5 (du 19 au 25 octobre) avec les cinq titres : faits saillants, besoins, réponse, contraintes, prochaines étapes. Vos notes : trajet en bateau le long de la côte le 22 octobre ; quatre villages visités, trois avec une source protégée ; dans le quatrième, eau boueuse, environ 90 foyers selon le comité ; 90 filtres remis ; stock épuisé, prochaine livraison le 3 novembre ; un chemin peut-être coupé à l’est, non vérifié.'), 100, 160, [
        b('The five headings', 'Les cinq titres'),
        b('A source for the figures', 'Une source pour les chiffres'),
        b('The conditionnel for the path', 'Le conditionnel pour le chemin'),
        b('A request to the partners', 'Une demande aux partenaires'),
      ], 'Faits saillants\nL’équipe s’est rendue en bateau dans quatre villages de la côte le 22 octobre. Trois d’entre eux disposent d’une source protégée.\n\nBesoins\nDans le quatrième village, l’eau est boueuse depuis les pluies. Environ 90 foyers sont concernés, selon le comité local.\n\nRéponse\nNous avons remis 90 filtres, d’après une liste établie par le comité. Deux habitantes ont animé les démonstrations en créole.\n\nContraintes\nNotre stock est épuisé. Par ailleurs, un chemin serait coupé à l’est ; cette information reste à vérifier.\n\nProchaines étapes\nLa livraison est attendue le 3 novembre. D’ici là, nous demandons aux partenaires de nous prêter 50 filtres. Une visite de contrôle est prévue le 5 novembre avec le comité.', { phrases: ['L’équipe s’est rendue…', 'Selon le comité local,…', '… ; cette information reste à vérifier.', 'D’ici là, nous demandons…'] }),
    ],
    [
      b('In a meeting: an offer, a date, a condition.', 'En réunion : une offre, une date, une condition.'),
      b('Unconfirmed news = conditionnel: deux ponts seraient coupés.', 'Information non vérifiée = conditionnel : deux ponts seraient coupés.'),
      b('Report: highlights, needs, response, constraints, next steps.', 'Rapport : faits saillants, besoins, réponse, contraintes, prochaines étapes.'),
    ],
    [['sous réserve de', b('subject to', 'si cette condition est remplie')], ['un foyer', b('a household', 'les personnes qui vivent ensemble')], ['un fait saillant', b('a highlight, a key fact', 'fait important à retenir')], ['épuisé', b('used up, out of stock', 'dont il ne reste plus rien')], ['un tour de table', b('a round of contributions', 'moment où chacun parle à son tour')]],
  ),

  lesson(C, 3, ['funding-request-and-donor-meeting', 'demande-de-financement-et-reunion-avec-un-bailleur'],
    b('Convince a donor', 'Convaincre un bailleur de fonds'),
    b('Build a short funding request for two schools in Lebanon, then defend it in Geneva.', 'Construire une courte demande de financement pour deux écoles du Liban, puis la défendre à Genève.'),
    [b('Write an objective that can be measured', 'Écrire un objectif mesurable'), b('Answer a criticism calmly', 'Répondre calmement à une critique'), b('Explain what remains after the project', 'Expliquer ce qui reste après le projet')],
    13,
    [
      card(b('The logic of a funding request', 'La logique d’une demande de financement'), b('Each line must answer the line above. If an activity answers no problem, take it out.', 'Chaque ligne doit répondre à la ligne du dessus. Si une activité ne répond à aucun problème, supprimez-la.'), {
        table: {
          head: [b('Part', 'Partie'), b('Example: two schools in Tripoli', 'Exemple : deux écoles de Tripoli')],
          rows: [
            [b('Problem', 'Problème'), 'L’hiver dernier, les écoles ont fermé onze jours, faute de chauffage.'],
            [b('Objective', 'Objectif'), 'Garantir des cours réguliers : deux jours de fermeture au maximum d’ici à la fin mars.'],
            [b('Activities', 'Activités'), 'Isoler et équiper seize salles, former deux techniciens.'],
            [b('Indicator', 'Indicateur'), 'Nombre de jours de fermeture, relevé chaque mois.'],
            [b('After the project', 'Après le projet'), 'Une caisse gérée par les parents et les enseignants.'],
          ],
        },
      }),
      pairs(P.match, [
        ['un bailleur de fonds', b('a body that finances projects', 'organisme qui finance des projets')],
        ['un indicateur', b('a sign used to measure progress', 'donnée qui mesure un progrès')],
        ['la pérennité', b('what lasts after the project', 'ce qui dure après le projet')],
        ['un état des besoins', b('a survey of what is needed', 'étude de ce qui manque')],
      ]),
      doc({ look: 'notice', title: b('Call for projects', 'Appel à projets'), text: 'Des écoles accueillantes\n\nMontant : de 40 000 à 80 000 francs suisses\nDurée : douze mois au maximum\n\nLes projets sont conçus avec les équipes des écoles et les parents. Les frais de personnel ne dépassent pas 30 % du budget.\n\nÀ cette étape, une note de deux pages suffit. Les organisations retenues seront ensuite invitées à déposer un dossier complet.', source: b('Document written for this course', 'Document écrit pour ce cours') },
        b('What should you send now?', 'Que faut-il envoyer maintenant ?'), [
          b('A two-page note', 'Une note de deux pages'),
          b('A complete application file', 'Un dossier complet'),
          b('A list of the staff costs', 'La liste des frais de personnel'),
          b('A letter signed by the parents', 'Une lettre signée par les parents'),
        ], { explain: b('« À cette étape… suffit. » The complete file comes later, only for the organisations that are chosen.', '« À cette étape… suffit. » Le dossier complet vient plus tard, seulement pour les organisations retenues.') }),
      mc(b('Which objective can be checked at the end?', 'Quel objectif pourra-t-on vérifier à la fin ?'), [
        'D’ici à la fin mars, les écoles fermeront deux jours au maximum.',
        'Le projet améliorera fortement la vie quotidienne de tous les élèves.',
        'Les élèves retrouveront enfin le sourire grâce à nos donateurs.',
        'De nombreuses activités seront réalisées dans plusieurs écoles.',
      ], { explain: b('A date, a number, a visible result. « Fortement », « enfin » and « nombreuses » cannot be measured.', 'Une date, un nombre, un résultat visible. « Fortement », « enfin » et « nombreuses » ne se mesurent pas.') }),
      gap(P.completeText, 'Les parents ont participé à l’étude, afin que le projet ___ à leurs priorités. Une fois les travaux ___, l’école prendra le relais. Le budget ___ à 61 000 francs suisses, ___ environ 95 francs par élève.', ['réponde', 'terminés', 's’élève', 'soit'], {
        choices: [['réponde', 'répond', 'répondra'], ['terminés', 'terminer', 'terminant'], ['s’élève', 'compte', 'coûte'], ['soit', 'est', 'dont']],
        tr: 'The parents took part in the survey, so that the project meets their priorities. Once the work is finished, the school will take over. The budget amounts to 61,000 Swiss francs, that is, about 95 francs per student.',
        explain: b('afin que + subjunctive; s’élever à + amount; soit = that is to say.', 'afin que + subjonctif ; s’élever à + montant ; soit = c’est-à-dire.'),
      }),
      hear('Votre étude est solide et la place donnée aux parents nous a convaincus. Deux points nous font hésiter. D’abord, qui entretiendra le chauffage quand votre équipe sera partie ? Ensuite, le budget prévoit un véhicule neuf, alors que les deux écoles se trouvent dans la même rue. Pourriez-vous justifier cette dépense, ou la retirer ?', b('Which cost must be justified or removed?', 'Quelle dépense faut-il justifier ou retirer ?'), [
        b('The purchase of a vehicle', 'L’achat d’un véhicule'),
        b('The upkeep of the heating', 'L’entretien du chauffage'),
        b('The survey with the parents', 'L’étude avec les parents'),
        b('The rent of the two schools', 'Le loyer des deux écoles'),
      ], { voice: 'f', explain: b('« alors que » opposes two facts: a new vehicle, and two schools in the same street.', '« alors que » oppose deux faits : un véhicule neuf, et deux écoles dans la même rue.') }),
      card(b('Answering a criticism', 'Répondre à une critique'), b('Say what is right in the remark, add one fact, then propose. Never defend a cost that you cannot explain.', 'Dites ce qui est juste dans la remarque, ajoutez un fait, puis proposez. Ne défendez jamais une dépense que vous ne pouvez pas expliquer.'), {
        ex: [
          ['Votre remarque est fondée : nous retirons le véhicule.', 'Your remark is justified: we are taking out the vehicle.'],
          ['Permettez-moi d’apporter une précision sur l’entretien.', 'Allow me to clarify one point about maintenance.'],
          ['Chaque école a déjà désigné un responsable technique.', 'Each school has already appointed a technical manager.'],
          ['Nous préférons équiper moins de salles, mais bien les équiper.', 'We prefer to equip fewer rooms, but to equip them well.'],
        ],
      }),
      dlg(b('A meeting in Geneva', 'Un rendez-vous à Genève'), b('The head of the fund has read your note.', 'La responsable du fonds a lu votre note.'), [['Vous', 'm2'], ['La responsable', 'f2']], [
        [1, 'Nous avons lu votre note avec intérêt. Une question demeure : pourquoi ces deux écoles ?', 'We read your note with interest. One question remains: why these two schools?'],
        [0, { options: ['Leurs registres montrent onze jours de fermeture l’hiver dernier, faute de chauffage.', 'Ce sont les plus pauvres de la ville, et ces enfants nous font beaucoup de peine.', 'Nous connaissons bien les deux directrices, qui sont des femmes formidables.'], explain: b('A choice is justified by a verifiable fact, not by emotion or friendship.', 'Un choix se justifie par un fait vérifiable, pas par l’émotion ni par l’amitié.') }],
        [1, 'Et une fois le projet terminé, qui paiera les réparations ?', 'And once the project is over, who will pay for repairs?'],
        [0, { options: ['Une caisse commune. Les parents et les enseignants en ont fixé les règles.', 'Un autre bailleur, que nous trouverons certainement le moment venu.', 'Personne : le matériel est neuf et il ne devrait pas tomber en panne.'], explain: b('Show who will be responsible, and that they took part in the decision.', 'Montrez qui sera responsable, et que ces personnes ont participé à la décision.') }],
        [1, 'Si nous ne financions que la moitié, que feriez-vous ?', 'If we financed only half, what would you do?'],
        [0, { options: ['Nous commencerions par une seule école, sans réduire la formation.', 'Nous ferions le même projet, dans les mêmes délais et avec les mêmes écoles.', 'Ce serait vraiment dommage, car notre projet est excellent.'], explain: b('A realistic plan B in the conditionnel: what you reduce and what you protect.', 'Un plan B réaliste au conditionnel : ce que vous réduisez et ce que vous protégez.') }],
        [1, 'C’est clair. Vous aurez notre réponse le mois prochain.', 'That is clear. You will have our answer next month.'],
        [0, 'Je vous remercie. Je reste à votre disposition pour tout complément d’information.', 'Thank you. I remain at your disposal for any further information.'],
      ]),
      trap(b('Pity does not convince', 'La pitié ne convainc pas'), b('« Aidez ces enfants qui n’ont rien » says nothing about your project, and the people concerned may read it one day. Ask yourself: **would I show this page to the parents’ committee?** If not, rewrite it. Say what the schools already do, what is missing and what each partner brings.', '« Aidez ces enfants qui n’ont rien » ne dit rien de votre projet, et les personnes concernées le liront peut-être un jour. Demandez-vous : **est-ce que je montrerais cette page au comité de parents ?** Sinon, réécrivez-la. Dites ce que les écoles font déjà, ce qui manque et ce que chaque partenaire apporte.')),
      write(b('Your note (130 to 190 words)', 'Votre note (130 à 190 mots)'), b('Write the summary of the project for the two schools in Tripoli, or of a project that you know. Your notes: 640 students; eleven days of closure last winter, for lack of heating; two days at most this winter, until the end of March; sixteen rooms to insulate and equip before December; two technicians to train; a common fund managed by the parents and the teachers; budget of 61,000 Swiss francs. Follow this order: problem, objective, activities, indicator, budget, what will remain afterwards.', 'Rédigez le résumé du projet pour les deux écoles de Tripoli, ou celui d’un projet que vous connaissez. Vos notes : 640 élèves ; onze jours de fermeture l’hiver dernier, faute de chauffage ; deux jours au maximum cet hiver, jusqu’à la fin mars ; seize salles à isoler et à équiper avant décembre ; deux techniciens à former ; une caisse commune gérée par les parents et les enseignants ; budget de 61 000 francs suisses. Suivez cet ordre : problème, objectif, activités, indicateur, budget, ce qui restera ensuite.'), 130, 190, [
        b('A problem shown by a fact', 'Un problème montré par un fait'),
        b('An objective with a date and a number', 'Un objectif avec une date et un nombre'),
        b('The role of the school and the parents', 'Le rôle de l’école et des parents'),
        b('A budget explained in one sentence', 'Un budget expliqué en une phrase'),
      ], 'Deux écoles publiques de Tripoli, au Liban, accueillent 640 élèves. L’hiver dernier, elles ont fermé onze jours, faute de chauffage. Consultés en septembre, les enseignants et les parents ont fait de ce problème leur première priorité.\n\nNotre projet vise à garantir des cours réguliers, avec deux jours de fermeture au maximum d’ici à la fin mars. Avant décembre, seize salles de classe seront isolées et équipées. Deux techniciens désignés par les écoles seront formés à l’entretien. Une caisse commune, gérée par les parents et les enseignants, financera ensuite les réparations.\n\nPour mesurer les résultats, nous suivrons un indicateur simple : le nombre de jours de fermeture, relevé chaque mois par les directions.\n\nLe budget s’élève à 61 000 francs suisses, soit environ 95 francs par élève. Les deux tiers sont consacrés aux travaux, confiés à une entreprise de la ville.\n\nSi le financement obtenu est partiel, nous commencerons par une seule école, afin de préserver la qualité des travaux et la formation.', {
        phrases: ['Notre projet vise à…', 'Avant décembre,…', 'Le budget s’élève à…, soit…', 'Si le financement obtenu est partiel,…'],
        modelNote: b('Look at who acts: the teachers and the parents set the priority, the schools appoint the technicians, and the common fund will pay for repairs.', 'Regardez qui agit : les enseignants et les parents fixent la priorité, les écoles désignent les techniciens, et la caisse commune financera les réparations.'),
      }),
      say('Votre remarque est fondée. Permettez-moi d’apporter une précision.', 'Your remark is justified. Allow me to clarify one point.'),
    ],
    [
      b('Problem, objective, activities, indicator, after the project.', 'Problème, objectif, activités, indicateur, après le projet.'),
      b('A measurable objective has a date, a number and a visible result.', 'Un objectif mesurable a une date, un nombre et un résultat visible.'),
      b('Criticism: recognise, clarify, propose.', 'Critique : reconnaître, préciser, proposer.'),
    ],
    [['faute de', b('for lack of', 'parce qu’il n’y a pas de')], ['la pérennité', b('sustainability, lasting effect', 'ce qui dure après le projet')], ['s’élever à', b('to amount to', 'avoir pour total')], ['désigner', b('to appoint', 'choisir pour une fonction')], ['une dépense', b('an expense', 'argent que l’on utilise')]],
  ),
];
