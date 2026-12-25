import type { CourseAbout } from '../../types';
import { b, card, dlg, doc, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'The Diplôme de français professionnel Relations internationales tests the French that you need in an international organisation: preparing a meeting in one page, reporting a speech accurately, writing an official statement, obtaining support over the phone. This course trains the main tasks of levels B2 and C1 with recorded speeches, short files and negotiations. It is for civil servants, diplomats, journalists and students. Format checked in December 2026 on the website of Le français des affaires (CCI Paris Île-de-France); check it again before you register.',
    'Le Diplôme de français professionnel Relations internationales évalue le français dont on a besoin dans une organisation internationale : préparer une réunion en une page, rendre compte d’un discours sans le trahir, rédiger une déclaration officielle, obtenir un appui au téléphone. Ce cours vous entraîne aux principales tâches des niveaux B2 et C1 avec des discours enregistrés, de courts dossiers et des négociations. Il s’adresse aux fonctionnaires, diplomates, journalistes et étudiants. Format vérifié en décembre 2026 sur le site du Français des affaires (CCI Paris Île-de-France) ; vérifiez-le de nouveau avant de vous inscrire.',
  ),
  outcomes: [
    b('Bring several documents together in one briefing note', 'Réunir plusieurs documents dans une seule note de synthèse'),
    b('Report a speech with exact reporting verbs', 'Rendre compte d’un discours avec des verbes précis'),
    b('Write in the name of an institution', 'Écrire au nom d’une institution'),
    b('Negotiate a compromise and answer without preparation', 'Négocier un compromis et répondre sans préparation'),
  ],
};

const C = 'dfp-international';
export default [
  lesson(C, 1, ['briefing-note-and-report', 'note-de-synthese-et-compte-rendu'],
    b('The briefing note and the report', 'La note de synthèse et le compte rendu'),
    b('Combine several sources, then report a speech without changing how firmly the speaker is committed.', 'Croiser plusieurs sources, puis rendre compte d’un discours en respectant le degré d’engagement de l’orateur.'),
    [b('Know the B2 and C1 tasks', 'Connaître les tâches B2 et C1'), b('Organise by ideas, not by documents', 'Organiser par idées, pas par documents'), b('Choose the right reporting verb', 'Choisir le bon verbe introducteur')],
    13,
    [
      exam(b('The diploma at B2 and C1', 'Le diplôme aux niveaux B2 et C1'), b('There is one exam for each level. At B2 and at C1 it lasts **2 h 30**, and you need at least **50%** in each of the two series and **60%** on average. The word counts are a guide, not a strict limit.', 'Il y a un examen par niveau. Au niveau B2 comme au niveau C1, il dure **2 h 30** et il faut au moins **50 %** dans chacune des deux séries et **60 %** de moyenne. Le nombre de mots est donné à titre indicatif.'), {
        table: {
          head: ['', 'B2', 'C1'],
          rows: [
            [b('From a file', 'À partir d’un dossier'), b('briefing note, 125 to 175 words', 'note de synthèse, 125 à 175 mots'), b('official statement, 120 to 150 words', 'déclaration officielle, 120 à 150 mots')],
            [b('From a speech', 'À partir d’un discours'), b('report, 125 to 175 words', 'compte rendu, 125 à 175 mots'), b('report, 180 to 220 words', 'compte rendu, 180 à 220 mots')],
            [b('Third text', 'Troisième texte'), b('formal email, 125 to 175 words', 'courriel formel, 125 à 175 mots'), b('opening address, 300 to 350 words', 'discours d’ouverture, 300 à 350 mots')],
            [b('Speaking', 'À l’oral'), b('multilateral negotiation, presentation', 'négociation multilatérale, présentation'), b('phone negotiation, answer without preparation', 'négociation au téléphone, réponse sans préparation')],
          ],
        },
      }),
      card(b('One idea, several sources', 'Une idée, plusieurs sources'), b('A briefing note is not a list of summaries. Your reader has a meeting in ten minutes and wants to know **where we stand, what is at stake, and what must be decided**.', 'Une note de synthèse n’est pas une suite de résumés. Votre lectrice a une réunion dans dix minutes et veut savoir **où l’on en est, ce qui est en jeu, ce qu’il faut trancher**.'), {
        ex: [
          ['Les deux documents s’accordent sur l’urgence de la situation.', 'Both documents agree on the urgency of the situation.'],
          ['En revanche, ils divergent sur le calendrier.', 'They differ, however, on the timetable.'],
          ['Reste à déterminer qui financera l’entretien des installations.', 'It remains to be decided who will pay for the upkeep of the facilities.'],
        ],
      }),
      doc({ look: 'article', title: b('Extracts from a file', 'Extraits d’un dossier'), text: 'Document 1. Rapport de l’équipe technique\nLe programme « De l’eau à l’école » a équipé 140 écoles sur les 200 prévues. L’absentéisme a reculé dans les écoles équipées. Toutefois, une pompe sur cinq est déjà en panne, faute de pièces de rechange.\n\nDocument 2. Lettre du ministère partenaire\nNous souhaitons que les 60 écoles restantes soient équipées avant la rentrée. Les communes, qui devront entretenir les pompes, nous font savoir qu’elles ne disposent pas du budget nécessaire.' },
        b('What do the two documents have in common?', 'Quel est le point commun des deux documents ?'), [
          b('The upkeep of the pumps is not guaranteed', 'L’entretien des pompes n’est pas assuré'),
          b('The programme has not improved attendance', 'Le programme n’a pas amélioré l’assiduité'),
          b('The timetable is thought to be too tight', 'Le calendrier est jugé trop serré'),
          b('The towns refuse to receive the equipment', 'Les communes refusent les équipements'),
        ], { explain: b('One speaks of missing parts, the other of a missing budget: two sides of the same issue. This is the idea around which the note will be built.', 'L’un parle de pièces manquantes, l’autre d’un budget manquant : deux faces du même problème. C’est l’idée autour de laquelle la note va se construire.') }),
      sort(b('Situation, issue or point to decide?', 'Situation, enjeu ou point à trancher ?'), [b('situation', 'situation'), b('issue at stake', 'enjeu'), b('to be decided', 'à trancher')], [
        ['À ce jour, 140 écoles sur 200 sont équipées.', 0],
        ['Faut-il terminer les travaux ou réparer d’abord ?', 2],
        ['Sans entretien, les progrès réalisés risquent d’être perdus.', 1],
        ['Le ministère a confirmé son soutien par écrit.', 0],
        ['Quelle part du budget réserver aux pièces de rechange ?', 2],
        ['La crédibilité du programme auprès des familles dépend du bon état des pompes.', 1],
      ]),
      write(b('B2: a briefing note (125 to 175 words)', 'B2 : une note de synthèse (125 à 175 mots)'), b('Your head of unit is meeting the partners of the programme « De l’eau à l’école ». Use the file: 140 schools equipped out of 200; absenteeism down; one pump in five out of order for lack of parts; the ministry wants the last 60 schools equipped before the start of the school year; the towns have no budget for upkeep. Do not give your own opinion.', 'Votre cheffe d’unité rencontre les partenaires du programme « De l’eau à l’école ». Utilisez le dossier : 140 écoles équipées sur 200 ; absentéisme en baisse ; une pompe sur cinq en panne, faute de pièces ; le ministère veut équiper les 60 dernières écoles avant la rentrée ; les communes n’ont pas de budget d’entretien. Ne donnez pas votre avis personnel.'), 125, 175, [
        b('A subject line and the purpose of the meeting', 'Un objet et le but de la réunion'),
        b('The situation with the useful figures', 'La situation avec les chiffres utiles'),
        b('The issue that links the documents', 'L’enjeu qui relie les documents'),
        b('The points to be decided, as questions or noun phrases', 'Les points à trancher, sous forme de questions ou de groupes nominaux'),
      ], 'Objet : réunion avec les partenaires du programme « De l’eau à l’école »\n\nLe programme se trouve à un moment décisif : il s’agit de concilier l’achèvement des travaux et l’entretien des équipements existants.\n\nÀ ce jour, 140 écoles sur 200 ont été équipées, et l’absentéisme a reculé dans ces établissements. Le ministère partenaire souhaite que les 60 écoles restantes le soient avant la rentrée.\n\nCes résultats demeurent toutefois fragiles. Une pompe sur cinq est en panne, faute de pièces de rechange. Or l’entretien incombe aux communes, qui déclarent ne pas disposer du budget nécessaire. Tant que cette question n’est pas réglée, les progrès réalisés risquent d’être perdus.\n\nTrois points devront donc être tranchés pendant la réunion :\n1. l’ordre des priorités entre réparations et nouveaux travaux ;\n2. la part du budget à réserver aux pièces de rechange ;\n3. le partage des frais d’entretien entre le ministère et les communes.', {
        phrases: ['Il s’agit de concilier…', 'Ces résultats demeurent toutefois fragiles.', 'Trois points devront être tranchés : …'],
        modelNote: b('The documents are never described one after the other: the note combines the two.', 'Les documents ne sont jamais présentés l’un après l’autre : la note croise les deux.'),
      }),
      card(b('Reporting verbs do not all have the same strength', 'Les verbes introducteurs n’ont pas tous la même force'), b('« Il a dit que » says nothing about the strength of the commitment. Choose the verb that the speaker would accept.', '« Il a dit que » n’indique pas la force de l’engagement. Choisissez le verbe que l’orateur accepterait.'), {
        table: {
          head: [b('The speaker…', 'L’orateur…'), b('You write', 'Vous écrivez')],
          rows: [
            [b('repeats something known', 'répète une chose connue'), 'a rappelé que'],
            [b('insists', 'insiste'), 'a souligné que'],
            [b('defends an idea', 'défend une idée'), 'a plaidé pour'],
            [b('warns', 'avertit'), 'a mis en garde contre'],
            [b('gives a firm promise', 'promet fermement'), 's’est engagé à'],
            [b('leaves the door open', 'laisse la porte ouverte'), 's’est dit prêt à'],
          ],
        },
      }),
      hear('Je le répète, nous ne laisserons pas les communes seules. Dès le mois de mars, mon gouvernement versera les fonds promis. Quant à une contribution supplémentaire, c’est une question que nous sommes disposés à examiner, le moment venu, avec l’ensemble des partenaires.', b('What has the minister committed to?', 'À quoi la ministre s’est-elle engagée ?'), [
        b('Paying the promised funds from March', 'À verser dès mars les fonds déjà promis'),
        b('Adding a new contribution in March', 'À ajouter en mars une contribution nouvelle'),
        b('Refusing any additional contribution', 'À refuser toute contribution supplémentaire'),
        b('Asking the towns to pay their share', 'À faire payer leur part aux communes'),
      ], { voice: 'f', explain: b('« Versera » is a commitment. « Nous sommes disposés à examiner, le moment venu » is not a yes: it is an open door without a date.', '« Versera » est un engagement. « Nous sommes disposés à examiner, le moment venu » n’est pas un oui : c’est une porte ouverte, sans date.') }),
      mc(b('Which sentence of the report is faithful to the minister?', 'Quelle phrase du compte rendu est fidèle aux propos de la ministre ?'), [
        'La ministre s’est dite prête à examiner une contribution supplémentaire avec les partenaires.',
        'La ministre s’est engagée à verser une contribution supplémentaire avec les partenaires.',
        'La ministre a exclu de verser une contribution supplémentaire avec les autres partenaires.',
        'La ministre a déploré l’absence de contribution supplémentaire de la part des partenaires.',
      ], { explain: b('« Disposée à examiner » = « prête à examiner ». To write « s’est engagée à » would create a promise that she did not make.', '« Disposée à examiner » = « prête à examiner ». Écrire « s’est engagée à » créerait une promesse qu’elle n’a pas faite.') }),
      gap(b('Report the speech in the past.', 'Rapportez le discours au passé.'), 'L’ambassadeur a ___ que l’accord datait de dix ans. Il a ___ contre toute décision précipitée et il a ajouté que son pays ___ sa position avant la fin du mois.', ['rappelé', 'mis en garde', 'préciserait'], {
        choices: [['rappelé', 'plaidé', 'promis'], ['mis en garde', 'souligné', 'insisté'], ['préciserait', 'préciserai', 'préciserais']],
        tr: 'The ambassador recalled that the agreement was ten years old. He warned against any hasty decision and added that his country would clarify its position before the end of the month.',
        explain: b('After a verb in the past, the future becomes a conditional: « précisera » turns into « préciserait ».', 'Après un verbe au passé, le futur devient un conditionnel : « précisera » devient « préciserait ».'),
      }),
    ],
    [
      b('A briefing note: situation, stakes, points to decide.', 'Une note de synthèse : situation, enjeux, points à trancher.'),
      b('Build paragraphs around ideas, never around documents.', 'Construisez les paragraphes autour des idées, jamais autour des documents.'),
      b('The reporting verb must keep the exact degree of commitment.', 'Le verbe introducteur doit garder le degré exact d’engagement.'),
    ],
    [['trancher', b('to decide, to settle', 'prendre une décision définitive')], ['faute de', b('for lack of', 'à cause du manque de')], ['incomber à', b('to be the responsibility of', 'être à la charge de')], ['le moment venu', b('in due course', 'quand ce sera le bon moment')], ['concilier', b('to reconcile', 'rendre deux choses compatibles')]],
  ),

  lesson(C, 2, ['writing-for-an-institution', 'ecrire-au-nom-d-une-institution'],
    b('Writing for an institution', 'Écrire au nom d’une institution'),
    b('Complete a formal email, write an official statement, then write the beginning of an opening address.', 'Compléter un courriel formel, rédiger une déclaration officielle, puis écrire le début d’un discours d’ouverture.'),
    [b('Use the set phrases of official correspondence', 'Employer les formules de la correspondance officielle'), b('Grade the strength of a position', 'Doser la force d’une position'), b('Open an event with a warm, well-organised address', 'Ouvrir un événement par un discours chaleureux et bien construit')],
    13,
    [
      card(b('The email that commits an institution', 'Le courriel qui engage une institution'), b('You do not write « je veux » but « nous vous saurions gré ». The request stays clear; the tone leaves room for the other person.', 'On n’écrit pas « je veux », mais « nous vous saurions gré ». La demande reste claire ; le ton laisse une place à l’autre.'), {
        ex: [
          ['J’ai l’honneur d’accuser réception de votre courrier du trois mars.', 'I have the honour to acknowledge receipt of your letter of 3 March.'],
          ['Nous vous saurions gré de bien vouloir nous communiquer la liste des participants.', 'We would be grateful if you would send us the list of participants.'],
          ['Nous regrettons de ne pouvoir donner une suite favorable à votre demande.', 'We regret that we are unable to agree to your request.'],
          ['Nous restons à votre entière disposition pour toute précision.', 'We remain entirely at your disposal for any further information.'],
        ],
      }),
      gap(b('Complete the formal email.', 'Complétez le courriel formel.'), 'Monsieur le Directeur, nous avons l’honneur d’accuser ___ de votre invitation au colloque de juin. Notre déléguée générale y participera avec plaisir. Nous vous ___ gré de bien vouloir nous faire ___ le programme. Nous vous prions d’___, Monsieur le Directeur, l’expression de notre haute considération.', ['réception', 'saurions', 'parvenir', 'agréer'], {
        choices: [['réception', 'accueil', 'arrivée'], ['saurions', 'serions', 'aurions'], ['parvenir', 'venir', 'arriver'], ['agréer', 'accorder', 'adresser']],
        tr: 'Dear Sir, We have the honour to acknowledge receipt of your invitation to the June conference. Our general delegate will be pleased to attend. We would be grateful if you would send us the programme. Yours faithfully.',
        explain: b('« Savoir gré », not « être gré »: nous vous saurions gré. This mistake is common even among native speakers.', '« Savoir gré », et non « être gré » : nous vous saurions gré. L’erreur est fréquente, même chez les francophones.'),
      }),
      sort(b('What does the institution express?', 'Qu’exprime l’institution ?'), [b('approval', 'approbation'), b('concern', 'inquiétude'), b('call to act', 'appel à agir')], [
        ['L’Organisation se félicite de la reprise du dialogue.', 0],
        ['Elle suit avec une vive préoccupation la situation humanitaire.', 1],
        ['Elle exhorte les parties à respecter leurs engagements.', 2],
        ['Elle salue le courage des secouristes.', 0],
        ['Elle s’alarme de la dégradation des conditions de vie.', 1],
        ['Elle invite les États membres à apporter leur concours.', 2],
      ], { explain: b('From the softest to the strongest: inviter à, appeler à, exhorter à. The choice is political, not just stylistic.', 'Du plus doux au plus fort : inviter à, appeler à, exhorter à. Le choix est politique, pas seulement stylistique.') }),
      mc(b('Floods have hit a member country. Which sentence belongs in an official statement?', 'Des inondations ont frappé un pays membre. Quelle phrase a sa place dans une déclaration officielle ?'), [
        'L’Organisation exprime sa solidarité aux populations touchées et se tient prête à apporter son concours.',
        'L’Organisation trouve vraiment terrible ce qui est arrivé et pense très fort à tous ces pauvres gens.',
        'L’Organisation regrette que les autorités n’aient rien prévu, alors que le danger était bien connu.',
        'L’Organisation versera tout l’argent nécessaire et reconstruira les écoles avant la fin de l’année.',
      ], { explain: b('Solidarity first, then the offer of help. No casual tone, no blame during an emergency, no promise that you are not sure to keep.', 'La solidarité d’abord, puis l’offre d’aide. Pas de ton familier, pas d’accusation pendant l’urgence, pas de promesse que l’on n’est pas sûr de tenir.') }),
      ord(P.order, 'L’Organisation se tient prête à apporter son concours aux autorités locales.', { tr: 'The Organisation stands ready to assist the local authorities.' }),
      write(b('C1: an official statement (120 to 150 words)', 'C1 : une déclaration officielle (120 à 150 mots)'), b('You write for the secretariat of a regional organisation (invented situation). The file says: floods in the Kesta valley since Sunday; 12,000 people have left their homes; the authorities have opened 30 shelters; two countries have sent rescue teams; the organisation has an emergency fund; a meeting of ministers is set for Thursday.', 'Vous écrivez pour le secrétariat d’une organisation régionale (situation inventée). Le dossier indique : inondations dans la vallée de la Kesta depuis dimanche ; 12 000 personnes ont quitté leur domicile ; les autorités ont ouvert 30 centres d’accueil ; deux pays ont envoyé des secouristes ; l’organisation dispose d’un fonds d’urgence ; une réunion des ministres est prévue jeudi.'), 120, 150, [
        b('The event and solidarity in the first paragraph', 'L’événement et la solidarité dès le premier paragraphe'),
        b('A tribute to what is already being done', 'Un hommage à ce qui est déjà fait'),
        b('One commitment, one call', 'Un engagement, un appel'),
        b('The third person or « nous », never « je »', 'La troisième personne ou « nous », jamais « je »'),
      ], 'Déclaration du secrétariat sur les inondations dans la vallée de la Kesta\n\nL’Organisation exprime sa profonde solidarité aux populations de la vallée de la Kesta, frappées depuis dimanche par de graves inondations qui ont contraint 12 000 personnes à quitter leur domicile.\n\nElle rend hommage aux secouristes et salue la réaction rapide des autorités, qui ont ouvert trente centres d’accueil. Elle remercie également les deux États qui ont déjà dépêché des équipes sur place.\n\nL’Organisation mobilise son fonds d’urgence afin de répondre aux besoins les plus pressants : l’eau potable, les soins et l’hébergement. Elle appelle l’ensemble des États membres à apporter leur concours, dans la mesure de leurs moyens.\n\nLes ministres se réuniront jeudi pour faire le point sur la situation. Dans cette épreuve, la vallée de la Kesta n’est pas seule.', {
        phrases: ['L’Organisation exprime sa profonde solidarité à…', 'Elle rend hommage à…', 'Elle appelle l’ensemble des États membres à…'],
        modelNote: b('« Mobilise son fonds » is possible because the fund is in the file. No amount is given, so none is invented.', '« Mobilise son fonds » est possible, car le fonds figure dans le dossier. Aucun montant n’est donné : aucun n’est inventé.'),
      }),
      card(b('Opening an event', 'Ouvrir un événement'), b('An opening address almost always follows the same order. What is yours is the image or the story that you place at the heart of it.', 'Un discours d’ouverture suit presque toujours le même ordre. Ce qui vous appartient, c’est l’image ou le récit que vous placez au centre.'), {
        points: [
          b('**The greetings**, from the highest-ranking guest to the audience.', '**Les salutations**, de la fonction la plus élevée jusqu’au public.'),
          b('**The thanks**: the hosts, then the organisers.', '**Les remerciements** : les hôtes, puis les organisateurs.'),
          b('**The meaning**: why here, why now, one human example.', '**Le sens** : pourquoi ici, pourquoi maintenant, un exemple humain.'),
          b('**The programme** and the guests, with a word on each.', '**Le programme** et les invités, avec un mot sur chacun.'),
          b('**The opening words**: « Je déclare ouverte… »', '**La formule d’ouverture** : « Je déclare ouverte… »'),
        ],
      }),
      hear('Madame la Ministre, Excellences, Mesdames et Messieurs. Il y a vingt ans, dans cette même salle, une institutrice nous a demandé une chose toute simple : des livres dans la langue de ses élèves. Je crois que nous lui devons encore une réponse. C’est tout le sens de ces trois journées.', b('Why does the speaker mention the teacher?', 'Pourquoi l’oratrice évoque-t-elle l’institutrice ?'), [
        b('To show that a request is still unanswered', 'Pour montrer qu’une demande reste sans réponse'),
        b('To introduce the next guest speaker', 'Pour présenter la prochaine intervenante'),
        b('To thank her for lending the room', 'Pour la remercier d’avoir prêté la salle'),
        b('To recall her own career in teaching', 'Pour rappeler sa propre carrière d’enseignante'),
      ], { voice: 'f2', explain: b('« Nous lui devons encore une réponse »: the story becomes the reason for the conference. The idea is implicit, as often at C1.', '« Nous lui devons encore une réponse » : le récit devient la raison de la conférence. L’idée est implicite, comme souvent au niveau C1.') }),
      write(b('C1: the first minute of an address (90 to 130 words)', 'C1 : la première minute d’un discours (90 à 130 mots)'), b('In the exam, the whole address has 300 to 350 words. Here, write only the opening. You are opening a conference on school in remote areas. Present: the minister of education, two ambassadors, the mayor of the host town, teachers.', 'À l’examen, le discours entier compte 300 à 350 mots. Ici, écrivez seulement l’ouverture. Vous ouvrez une conférence sur l’école dans les régions isolées. Sont présents : la ministre de l’Éducation, deux ambassadeurs, la maire de la ville qui vous accueille, des enseignants.'), 90, 130, [
        b('Greetings in the right order', 'Des salutations dans le bon ordre'),
        b('A thank-you with a precise reason', 'Un remerciement avec une raison précise'),
        b('An image or a short story', 'Une image ou un court récit'),
        b('The question that the event will answer', 'La question à laquelle l’événement répondra'),
      ], 'Madame la Ministre,\nMessieurs les Ambassadeurs,\nMadame la Maire,\nChères enseignantes, chers enseignants,\nMesdames et Messieurs,\n\nC’est un honneur de vous accueillir ce matin. Je remercie la ville, qui nous prête son théâtre, et ses habitants, qui hébergent plus de cent participants.\n\nPermettez-moi de commencer par une image : un enfant qui marche une heure, avant le lever du jour, pour s’asseoir sur un banc d’école. Cet enfant ne nous demande pas un discours. Il nous demande un chemin plus court.\n\nComment faire pour que la distance cesse de décider de l’avenir d’un élève ? Voilà la question qui nous réunit pendant deux jours.', { phrases: ['C’est un honneur de…', 'Permettez-moi de commencer par…', 'Voilà la question qui nous réunit.'] }),
    ],
    [
      b('Formal email: acknowledgement of receipt, position, request, closing formula.', 'Courriel formel : accusé de réception, position, demande, formule de politesse.'),
      b('Official statement: solidarity or position, tribute, commitment, call.', 'Déclaration officielle : solidarité ou position, hommage, engagement, appel.'),
      b('Opening address: greetings, thanks, meaning, programme, opening words.', 'Discours d’ouverture : salutations, remerciements, sens, programme, formule d’ouverture.'),
    ],
    [['savoir gré à quelqu’un de', b('to be grateful to someone for', 'être reconnaissant de')], ['exhorter à', b('to urge to', 'demander avec force de')], ['apporter son concours', b('to lend one’s assistance', 'aider officiellement')], ['dépêcher une équipe', b('to dispatch a team', 'envoyer rapidement une équipe')], ['se féliciter de', b('to welcome (a piece of news)', 'exprimer sa satisfaction')]],
  ),

  lesson(C, 3, ['negotiate-and-answer', 'negocier-et-repondre'],
    b('Negotiate and answer', 'Négocier et répondre'),
    b('Negotiate with several parties, win over a colleague in the field by phone, and answer a question that you have not prepared for.', 'Négocier à plusieurs, convaincre au téléphone une collègue qui est sur le terrain, répondre à une question que vous n’avez pas préparée.'),
    [b('Hear a refusal behind a polite sentence', 'Entendre un refus derrière une phrase polie'), b('Build a compromise', 'Construire un compromis'), b('Give a developed answer at once', 'Donner une réponse développée sur-le-champ')],
    13,
    [
      card(b('Speak for a delegation', 'Parler au nom d’une délégation'), b('When several parties are negotiating, you do not only answer the last speaker. You **take up** an idea, you **link** two positions, you **propose** a wording.', 'Quand on négocie à plusieurs, on ne répond pas seulement au dernier orateur. On **reprend** une idée, on **relie** deux positions, on **propose** une formulation.'), {
        ex: [
          ['Ma délégation partage la préoccupation exprimée par le Sénégal.', 'My delegation shares the concern expressed by Senegal.'],
          ['Il me semble que nos positions sont moins éloignées qu’il n’y paraît.', 'It seems to me that our positions are less far apart than they appear.'],
          ['Nous pourrions nous rallier à ce texte, sous réserve d’un ajout.', 'We could support this text, subject to one addition.'],
          ['Je suggère la formulation suivante.', 'I suggest the following wording.'],
        ],
      }),
      hear('Nous ne sommes pas opposés au principe d’un contrôle commun, bien au contraire. Il nous paraît cependant prématuré d’en fixer le calendrier aujourd’hui. Nous préférerions que les experts se réunissent d’abord, sans que cela préjuge de la décision finale.', b('What does this delegate want?', 'Que souhaite ce délégué ?'), [
        b('To delay the decision without refusing it', 'Retarder la décision sans la refuser'),
        b('To begin the joint checks very soon', 'Commencer très vite le contrôle commun'),
        b('To let the experts decide on their own', 'Laisser les experts décider seuls'),
        b('To reject the very principle of checks', 'Rejeter le principe même du contrôle'),
      ], { voice: 'm2', explain: b('The « yes » is about the principle, the « no » about the date. « Prématuré » is the diplomatic word for « not now ».', 'Le « oui » porte sur le principe, le « non » sur la date. « Prématuré » est le mot diplomatique pour « pas maintenant ».') }),
      pairs(b('What does the sentence really mean? Match.', 'Que veut vraiment dire la phrase ? Associez.'), [
        ['Nous prenons note de votre proposition.', 'Nous vous avons entendus, rien de plus.'],
        ['Ce point mérite une réflexion approfondie.', 'Il nous faut encore du temps.'],
        ['Ce texte constitue une bonne base de travail.', 'Il faut encore le modifier.'],
        ['Nous ne ferons pas obstacle au consensus.', 'Nous acceptons sans enthousiasme.'],
        ['C’est pour nous une ligne rouge.', 'Nous ne céderons pas sur ce point.'],
      ], true),
      gap(b('Subjunctive or infinitive: put a condition on your agreement.', 'Subjonctif ou infinitif : posez une condition à votre accord.'), 'Nous soutiendrons ce texte à condition que le calendrier ___ réaliste. Nous pourrions verser notre part dès janvier, pourvu que chaque État en ___ autant. À défaut, il faudrait revoir le budget avant de ___.', ['soit', 'fasse', 'signer'], {
        choices: [['soit', 'est', 'sera'], ['fasse', 'fait', 'fera'], ['signer', 'signions', 'signé']],
        tr: 'We will support this text provided that the timetable is realistic. We could pay our share from January, as long as each State does the same. Failing that, the budget would have to be revised before signing.',
        explain: b('« À condition que » and « pourvu que » are followed by the subjunctive; « avant de » by the infinitive.', '« À condition que » et « pourvu que » sont suivis du subjonctif ; « avant de », de l’infinitif.'),
      }),
      dlg(b('B2: a multilateral negotiation', 'B2 : une négociation multilatérale'), b('Three countries share a river. You represent the country in the middle. The question: who pays for the water monitoring stations?', 'Trois pays partagent un fleuve. Vous représentez le pays du milieu. La question : qui paie les stations de surveillance de l’eau ?'), [['Vous', 'f'], ['Sorel, pays d’amont', 'm'], ['Diaby, pays d’aval', 'f2']], [
        [1, 'Rien ne prouve que la pollution vienne de chez nous. Et ces stations serviront surtout aux pays situés en aval. À eux de les financer.', 'There is no proof that the pollution comes from us. And these stations will mainly serve the countries downstream. It is for them to fund them.'],
        [2, 'Des mesures fiables montreront que la pollution vient bien de l’amont. Nous ne paierons pas pour les usines des autres.', 'Reliable measurements will show that the pollution does come from upstream. We will not pay for other countries’ factories.'],
        [0, { options: ['Je retiens un point commun : il vous faut à tous deux des données fiables. Partons de là.', 'Vous avez tort tous les deux, et mon pays n’a pas à payer pour vos querelles de voisinage.', 'Puisque personne n’est d’accord, je propose de clore cette séance et de rentrer chez nous.'], explain: b('You name what the two positions share. The tension drops, and you take on the role of mediator.', 'Vous nommez ce que les deux positions partagent. Le ton redescend, et vous prenez le rôle de médiatrice.') }],
        [1, 'Des données fiables, oui. Mais à quel prix pour nous ?', 'Reliable data, yes. But at what price for us?'],
        [0, { options: ['Nous pourrions partager les frais selon l’usage de l’eau, avec un plafond pour chaque pays.', 'Le prix ne compte pas, monsieur, quand on parle de la santé de millions de personnes.', 'Vous paierez la moitié, puisque la pollution vient de chez vous, tout le monde le sait.'] }],
        [2, 'Un plafond, pourquoi pas. Encore faut-il que les données soient publiques.', 'A ceiling, why not. But the data must be public.'],
        [0, { options: ['Je vous rejoins. Écrivons : « Les données sont publiées chaque mois, après validation commune. »', 'Publiques, c’est impossible, vous le savez bien, madame, inutile d’insister sur ce point aujourd’hui.', 'Très bien, très bien, nous verrons cela plus tard, avançons, il est déjà presque midi.'], explain: b('A precise wording moves a negotiation forward. « Après validation commune » also protects the country upstream.', 'Une formulation précise fait avancer la négociation. « Après validation commune » protège aussi le pays d’amont.') }],
        [1, 'Sous cette forme, je peux soumettre le texte à ma capitale.', 'In this form, I can submit the text to my capital.'],
      ]),
      card(b('C1: obtain support over the phone', 'C1 : obtenir un appui au téléphone'), b('The other person is on the ground, in a hurry, with few resources. Be brief and offer something in return.', 'La personne est sur le terrain, pressée, avec peu de moyens. Soyez bref et proposez quelque chose en échange.'), {
        points: [
          b('**Who you are and how long you need**: « Je vous dérange deux minutes. »', '**Qui vous êtes et combien de temps il vous faut** : « Je vous dérange deux minutes. »'),
          b('**The precise need**: how many vehicles, which day, for what.', '**Le besoin précis** : combien de véhicules, quel jour, pour quoi faire.'),
          b('**What you bring**: fuel, information, staff.', '**Ce que vous apportez** : du carburant, des informations, du personnel.'),
          b('**The fallback**: if you do not get everything, what can you settle for?', '**La solution de repli** : si vous n’obtenez pas tout, de quoi pouvez-vous vous contenter ?'),
          b('**The confirmation**: repeat what has been agreed.', '**La confirmation** : répétez ce qui a été convenu.'),
        ],
      }),
      dlg(b('C1: a call to the logistics base', 'C1 : un appel à la base logistique'), b('You are organising a health team’s field mission. You need vehicles on Tuesday. You call the logistics base.', 'Vous organisez la mission d’une équipe de santé. Il vous faut des véhicules mardi. Vous appelez la base logistique.'), [['Vous', 'm'], ['La responsable de la base', 'f']], [
        [1, 'Base logistique, bonjour. Je vous préviens, nous sommes débordés.', 'Logistics base, hello. I warn you, we are overwhelmed.'],
        [0, { options: ['Ici la mission santé. Je serai bref : il nous faudrait deux véhicules mardi, pour conduire six soignants à Tamba.', 'Je comprends, tout le monde est débordé en ce moment, chez nous aussi, vous savez, c’est la saison qui veut ça.', 'Vous êtes là pour nous aider, me semble-t-il, alors trouvez-moi deux véhicules pour mardi matin, sans discuter.'], explain: b('Her problem is time. Your answer respects it: who you are, what you need, with figures.', 'Son problème, c’est le temps. Votre réponse le respecte : qui vous êtes, ce qu’il vous faut, avec des chiffres.') }],
        [1, 'Deux, c’est exclu. J’en ai trois, et ils sont réservés aux livraisons d’eau.', 'Two is out of the question. I have three, and they are reserved for water deliveries.'],
        [0, { options: ['Je comprends que l’eau soit prioritaire. Un de ces trajets passe-t-il près de Tamba ?', 'L’eau peut bien attendre une matinée, la santé me paraît quand même plus urgente.', 'Dans ce cas, je vais appeler votre directeur, il trouvera sûrement une solution.'], explain: b('You accept her constraint and look for an overlap. A threat would end the call, and the cooperation.', 'Vous acceptez sa contrainte et cherchez un point de rencontre. Une menace mettrait fin à l’appel, et à la coopération.') }],
        [1, 'Oui, celui de six heures. Mais il ne reste que quatre places.', 'Yes, the six o’clock one. But there are only four seats left.'],
        [0, { options: ['Quatre partiraient donc mardi, les deux autres jeudi. En échange, nous fournirions le carburant.', 'Quatre places pour six personnes, vous voyez bien que cela ne marche pas du tout, c’est absurde, madame.', 'Alors mettez six personnes dans le véhicule, elles se serreront un peu pendant le trajet.'] }],
        [1, 'Cela me convient. Confirmez-moi les noms par écrit avant ce soir.', 'That suits me. Confirm the names to me in writing before this evening.'],
      ]),
      mc(b('In a job interview, without preparation: « La diplomatie est-elle encore utile à l’heure des réseaux sociaux ? » Which start is the best?', 'En entretien d’embauche, sans préparation : « La diplomatie est-elle encore utile à l’heure des réseaux sociaux ? » Quel début est le meilleur ?'), [
        'Plus que jamais, à mon sens, pour deux raisons : elle prend son temps et elle sait rester discrète.',
        'C’est une excellente question, très actuelle, et je vous remercie vraiment de me l’avoir posée ce matin.',
        'La diplomatie est l’art de conduire les relations entre les États, et elle existe depuis l’Antiquité.',
        'Oui et non, cela dépend des pays, des périodes, des personnes, c’est vraiment difficile à dire.',
      ], { explain: b('A position, then a plan in one sentence: your two arguments are already announced. A definition or a compliment only gains three seconds.', 'Une position, puis un plan en une phrase : vos deux arguments sont déjà annoncés. Une définition ou un compliment ne fait gagner que trois secondes.') }),
      say('Il me semble que nos positions sont moins éloignées qu’il n’y paraît.', 'It seems to me that our positions are less far apart than they appear.'),
      trap(b('The perfect speech that answers another question', 'Le beau discours qui répond à une autre question'), b('Prepared paragraphs are quickly recognised, and the rules of the diploma forbid texts learned by heart. Train a reflex instead: **position, two reasons, one example, one nuance**. Take a subject from the news each day and speak for two minutes, without notes.', 'Les paragraphes préparés se reconnaissent vite, et le règlement du diplôme interdit les textes appris par cœur. Entraînez plutôt un réflexe : **une position, deux raisons, un exemple, une nuance**. Chaque jour, prenez un sujet d’actualité et parlez deux minutes, sans notes.')),
    ],
    [
      b('« Prématuré », « sous réserve de », « prendre note »: hear the degree of agreement.', '« Prématuré », « sous réserve de », « prendre note » : entendez le degré d’accord.'),
      b('To move forward: a common point, a condition, a precise wording.', 'Pour avancer : un point commun, une condition, une formulation précise.'),
      b('Without preparation: position, two reasons, example, nuance.', 'Sans préparation : position, deux raisons, exemple, nuance.'),
    ],
    [['sous réserve de', b('subject to', 'à condition de')], ['se rallier à', b('to come round to, to support', 'accepter la position des autres')], ['préjuger de', b('to prejudge', 'se prononcer trop tôt sur')], ['en amont', b('upstream', 'plus près de la source')], ['une solution de repli', b('a fallback', 'autre solution si la première échoue')]],
  ),
];
