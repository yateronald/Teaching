import type { CourseAbout } from '../../types';
import { b, card, dict, dlg, doc, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'To become a Canadian citizen between 18 and 54, you must, among other conditions (permanent residence, time spent in Canada, taxes, oath), show that you speak and understand at level NCLC 4, in French or in English, and pass the citizenship test. This course prepares you to do both in French: simple answers about your life, the words of the official guide « Découvrir le Canada », and how to read a question. It does not replace the free guide. The rules were checked on the website of Immigration, Refugees and Citizenship Canada in December 2026. Check them again before you apply.',
    'Pour devenir citoyen canadien entre 18 et 54 ans, il faut, entre autres conditions (résidence permanente, temps passé au Canada, impôts, serment), montrer que l’on parle et comprend au niveau NCLC 4, en français ou en anglais, et réussir l’examen pour la citoyenneté. Ce cours vous prépare aux deux en français : des réponses simples sur votre vie, les mots du guide officiel « Découvrir le Canada » et la lecture des questions. Il ne remplace pas le guide gratuit. Les règles ont été vérifiées sur le site d’Immigration, Réfugiés et Citoyenneté Canada en décembre 2026. Vérifiez-les de nouveau avant votre demande.',
  ),
  outcomes: [
    b('Answer simple questions about your life in Canada', 'Répondre à des questions simples sur votre vie au Canada'),
    b('Say dates and durations without mistakes', 'Donner des dates et des durées sans erreur'),
    b('Understand the vocabulary of rights, responsibilities and government', 'Comprendre le vocabulaire des droits, des responsabilités et du gouvernement'),
    b('Read a test question carefully and rule out wrong answers', 'Bien lire une question d’examen et éliminer les mauvaises réponses'),
  ],
};

const C = 'canada-citizenship';
export default [
  lesson(C, 1, ['talk-about-your-life-in-canada', 'parler-de-sa-vie-au-canada'],
    b('Talk about your life in Canada', 'Parler de sa vie au Canada'),
    b('Understand what is asked, then answer simply: where, since when, why.', 'Comprendre ce qui est demandé, puis répondre simplement : où, depuis quand, pourquoi.'),
    [b('Tell the two requirements apart', 'Distinguer les deux exigences'), b('Use depuis, il y a and pendant', 'Utiliser depuis, il y a et pendant'), b('Add one detail to each answer', 'Ajouter un détail à chaque réponse')],
    13,
    [
      exam(b('Two different things', 'Deux choses différentes'), b('Between 18 and 54, you must send **proof of your language skills** and pass **the citizenship test**. Both can be in French. They are not the same step. For the French tests, the level asked for is B1. On the TCF Canada, 4 or 5 out of 20 in speaking is NCLC 4, but not yet B1: aim for at least 6.', 'Entre 18 et 54 ans, il faut envoyer **une preuve de compétences linguistiques** et réussir **l’examen pour la citoyenneté**. Les deux peuvent être en français. Ce n’est pas la même étape. Pour les tests de français, le niveau demandé est B1. Au TCF Canada, 4 ou 5 sur 20 à l’oral, c’est NCLC 4, mais pas encore B1 : visez au moins 6.'), {
        table: {
          head: ['', b('Language', 'La langue'), b('Knowledge', 'Les connaissances')],
          rows: [
            [b('What', 'Quoi'), b('Speaking and listening, **NCLC 4** or higher', 'Parler et comprendre, **NCLC 4** ou plus'), b('**20 questions** in 45 minutes', '**20 questions** en 45 minutes')],
            [b('How', 'Comment'), b('A document sent with your application. For example: TCF Canada, TEF Canada or DELF with **B1 or higher**, or secondary or post-secondary studies in French', 'Un document envoyé avec la demande. Par exemple : TCF Canada, TEF Canada ou DELF au **niveau B1 ou plus**, ou des études secondaires ou postsecondaires en français'), b('Multiple choice, or true or false. You need at least **15 right answers**, with up to 3 attempts', 'Choix multiples, ou vrai ou faux. Il faut au moins **15 bonnes réponses**, en trois tentatives au maximum')],
            [b('To prepare', 'Pour se préparer'), b('Listen and speak every day', 'Écouter et parler tous les jours'), b('The free guide **Découvrir le Canada** (a new guide is being prepared: check which one is in use)', 'Le guide gratuit **Découvrir le Canada** (un nouveau guide est en préparation : vérifiez lequel est en vigueur)')],
          ],
        },
      }),
      hear('Je suis arrivée à Winnipeg en mars, il y a quatre ans. Il faisait moins vingt et je n’avais pas de bottes ! Ma voisine m’a prêté les siennes le premier jour. Aujourd’hui, c’est ma meilleure amie, et nos enfants vont à la même école.', b('What did her neighbour do on the first day?', 'Qu’a fait sa voisine le premier jour ?'), [
        b('She lent her some boots', 'Elle lui a prêté des bottes'),
        b('She sold her some boots', 'Elle lui a vendu des bottes'),
        b('She took her to the school', 'Elle l’a conduite à l’école'),
        b('She found her a flat', 'Elle lui a trouvé un logement'),
      ], { voice: 'f', explain: b('Prêter = to give something that will be given back later. « Les siennes » = her own boots.', 'Prêter = donner une chose que l’on vous rendra plus tard. « Les siennes » = ses bottes à elle.') }),
      card(b('Depuis, il y a, pendant', 'Depuis, il y a, pendant'), b('Your dates must be clear. Ask yourself: is it **still true** today? If it is, use « depuis » and the present tense.', 'Vos dates doivent être claires. Demandez-vous : est-ce que c’est **encore vrai** aujourd’hui ? Si oui, utilisez « depuis » et le présent.'), {
        ex: [
          ['J’habite à Moncton depuis cinq ans.', b('I have lived in Moncton for five years. (still true)', 'c’est encore vrai')],
          ['Je suis arrivée il y a cinq ans.', b('I arrived five years ago. (a moment in the past)', 'un moment du passé')],
          ['J’ai travaillé à Calgary pendant deux ans.', b('I worked in Calgary for two years. (it is finished)', 'c’est terminé')],
        ],
      }),
      gap(P.completeText, 'J’habite au Canada ___ six ans. Je suis devenue résidente permanente ___ quatre ans. J’ai vécu à Halifax ___ un an, puis j’ai déménagé à Ottawa.', ['depuis', 'il y a', 'pendant'], {
        choices: [['depuis', 'il y a', 'dans'], ['il y a', 'pendant', 'dans'], ['pendant', 'depuis', 'dans']],
        tr: 'I have lived in Canada for six years. I became a permanent resident four years ago. I lived in Halifax for one year, then I moved to Ottawa.',
      }),
      card(b('One answer, one detail', 'Une réponse, un détail'), b('Short answers are fine at this level. Add **one** detail: a place, a date or a reason.', 'À ce niveau, les réponses courtes sont acceptées. Ajoutez **un** détail : un lieu, une date ou une raison.'), {
        table: {
          head: [b('Question', 'Question'), b('Very short', 'Très court'), b('With a detail', 'Avec un détail')],
          rows: [
            ['Où travaillez-vous ?', 'Dans une école.', 'Dans une école. Je suis à la cuisine depuis deux ans.'],
            ['Avez-vous voyagé cette année ?', 'Oui.', 'Oui, je suis allée au Mexique en février, pendant une semaine.'],
            ['Pourquoi Ottawa ?', 'Pour le travail.', 'Pour le travail, et parce que ma sœur habite ici.'],
          ],
        },
      }),
      dlg(b('A meeting with an officer', 'Une rencontre avec une agente'), b('Some applicants are invited to an interview. The officer checks their identity and their file, and notes how well they communicate.', 'Certaines personnes sont invitées à une entrevue. On vérifie leur identité et leur dossier, et on note aussi si elles communiquent bien.'), [['Vous', 'm'], ['L’agente', 'f']], [
        [1, 'Bonjour, monsieur. Avez-vous une pièce d’identité avec photo ?', 'Hello, sir. Do you have a photo identity document?'],
        [0, { options: ['Bonjour, madame. Oui, voici ma carte de résident permanent.', 'Bonjour, madame. Oui, j’ai pris beaucoup de photos au Canada.', 'Bonjour, madame. Oui, je suis arrivé au Canada il y a six ans.'] }],
        [1, 'Merci. Depuis quand habitez-vous à cette adresse ?', 'Thank you. How long have you lived at this address?'],
        [0, { options: ['Depuis le mois de mai. Avant, j’habitais à Regina.', 'Oui, j’habite bien à cette adresse, avec ma famille.', 'Pendant deux ans, avec ma femme et mes enfants.'], explain: b('The answer to « Depuis quand ? » begins with « depuis »: depuis le mois de mai, depuis deux ans. « Pendant deux ans » would mean that you no longer live there.', 'La réponse à « Depuis quand ? » commence par « depuis » : depuis le mois de mai, depuis deux ans. « Pendant deux ans » voudrait dire que vous n’y habitez plus.') }],
        [1, 'Avez-vous quitté le Canada cette année ?', 'Did you leave Canada this year?'],
        [0, { options: ['Oui, une fois. Je suis allé au Ghana pendant trois semaines pour voir ma mère.', 'Oui, je quitte mon travail à dix-sept heures et je rentre chez moi en autobus.', 'Non, jamais. Je suis allé au Ghana en juin et je suis rentré en juillet.'], explain: b('A clear yes or no, then the place, the duration and the reason.', 'Un oui ou un non clair, puis le lieu, la durée et la raison.') }],
        [1, 'Et que faites-vous dans la vie ?', 'And what do you do for a living?'],
        [0, 'Je suis mécanicien. Je répare les autobus de la ville.', 'I am a mechanic. I repair the city buses.'],
      ]),
      hear('Votre attention, s’il vous plaît. La bibliothèque ferme aujourd’hui à quinze heures, à cause de la neige. Vous pourrez venir chercher vos livres réservés demain matin, à partir de dix heures. Merci, et soyez prudents sur la route.', b('Why is the library closing early?', 'Pourquoi la bibliothèque ferme-t-elle plus tôt ?'), [
        b('Because of the weather', 'À cause de la météo'),
        b('Because of a holiday', 'À cause d’une fête'),
        b('Because of building work', 'À cause de travaux'),
        b('Because of an accident', 'À cause d’un accident'),
      ], { voice: 'm', explain: b('« À cause de la neige »: the reason comes just after « à cause de ».', '« À cause de la neige » : la raison vient juste après « à cause de ».') }),
      ord(P.order, 'Est-ce que vous pouvez répéter la question, s’il vous plaît ?', { tr: 'Can you repeat the question, please?' }),
      pairs(b('Match each French expression with its meaning.', 'Associez chaque expression à son sens.'), [
        ['la résidence permanente', b('permanent residence', 'le droit de s’installer au Canada sans être citoyen')],
        ['une demande de citoyenneté', b('a citizenship application', 'le dossier pour devenir citoyen')],
        ['une preuve', b('proof, evidence', 'un document qui montre que c’est vrai')],
        ['prêter serment', b('to take the oath', 'faire une promesse officielle')],
        ['une entrevue', b('an interview', 'une rencontre où l’on vous pose des questions')],
      ]),
      say('J’habite ici depuis cinq ans et je travaille dans une école du quartier.', 'I have lived here for five years and I work in a school in the neighbourhood.'),
    ],
    [
      b('Proof of language skills and the citizenship test: two steps.', 'Une preuve de compétences linguistiques et l’examen pour la citoyenneté : deux étapes.'),
      b('Depuis = still true. Il y a = a moment in the past. Pendant = a duration, from beginning to end.', 'Depuis = encore vrai. Il y a = un moment du passé. Pendant = une durée, du début à la fin.'),
      b('Answer, then add one detail.', 'Répondez, puis ajoutez un détail.'),
    ],
    [['le dossier', b('the file', 'l’ensemble des documents')], ['prêter', b('to lend', 'donner une chose que l’on vous rendra')], ['déménager', b('to move house', 'changer de logement')], ['prudent', b('careful', 'qui fait attention')]],
  ),

  lesson(C, 2, ['rights-and-government', 'les-droits-et-le-gouvernement'],
    b('The words of the guide: rights and government', 'Les mots du guide : droits et gouvernement'),
    b('Learn who does what in Canada, with short sentences in French.', 'Apprendre qui fait quoi au Canada, avec des phrases courtes en français.'),
    [b('Tell a right from a responsibility', 'Distinguer un droit et une responsabilité'), b('Know the three levels of government', 'Connaître les trois ordres de gouvernement'), b('Understand how members of Parliament are chosen', 'Comprendre comment on choisit les députés')],
    13,
    [
      card(b('A right, a responsibility', 'Un droit, une responsabilité'), b('These two words are in the full title of the guide. A **right** is what the law guarantees you. A **responsibility** is what you owe to the country and to others.', 'Ces deux mots sont dans le titre complet du guide. Un **droit**, c’est ce que la loi vous garantit. Une **responsabilité**, c’est ce que vous devez au pays et aux autres.'), {
        ex: [
          ['La Charte protège les droits et les libertés.', 'The Charter protects rights and freedoms.'],
          ['Chaque personne a le droit de dire ce qu’elle pense.', 'Every person has the right to say what they think.'],
          ['Les citoyens doivent respecter les lois.', 'Citizens must obey the laws.'],
          ['Si l’on vous appelle, la loi vous oblige à faire partie d’un jury.', 'If you are called, the law requires you to serve on a jury.'],
        ],
      }),
      sort(b('Right or responsibility?', 'Droit ou responsabilité ?'), [b('a right or a freedom', 'un droit ou une liberté'), b('a responsibility', 'une responsabilité')], [
        ['choisir sa religion', 0],
        ['respecter les lois', 1],
        ['exprimer son opinion', 0],
        ['faire partie d’un jury', 1],
        ['vivre dans la province de son choix', 0],
        ['protéger l’environnement', 1],
      ]),
      card(b('Three levels of government', 'Trois ordres de gouvernement'), b('You may be asked **who is responsible** for something. Think of your daily life.', 'On peut vous demander **qui est responsable** de quelque chose. Pensez à votre vie de tous les jours.'), {
        table: {
          head: [b('Government', 'Gouvernement'), b('It looks after…', 'Il s’occupe de…')],
          rows: [
            [b('Federal', 'Fédéral'), b('defence, money, citizenship, foreign policy', 'la défense, la monnaie, la citoyenneté, la politique étrangère')],
            [b('Provincial or territorial', 'Provincial ou territorial'), b('education, health care, highways', 'l’éducation, les soins de santé, les autoroutes')],
            [b('Municipal', 'Municipal'), b('snow removal, public transport, firefighting', 'le déneigement, le transport en commun, la lutte contre les incendies')],
          ],
        },
      }),
      sort(b('Who looks after it?', 'Qui s’en occupe ?'), [b('federal', 'le fédéral'), b('province or territory', 'la province ou le territoire'), b('city or town', 'la ville')], [
        ['Un soldat part en mission.', 0],
        ['On imprime un nouveau billet de vingt dollars.', 0],
        ['Une école reçoit un nouveau programme.', 1],
        ['L’hôpital cherche du personnel infirmier.', 1],
        ['La neige bloque votre rue.', 2],
        ['Votre autobus a changé d’horaire.', 2],
      ]),
      hear('Au Canada, les citoyens ne votent pas directement pour le premier ministre. Dans chaque circonscription, ils choisissent un député. Ensuite, le chef du parti qui a le plus de députés est invité à former le gouvernement, et il devient premier ministre.', b('In a federal election, who do citizens vote for?', 'Aux élections fédérales, pour qui les citoyens votent-ils ?'), [
        b('A member of Parliament', 'Un député'),
        b('The prime minister', 'Le premier ministre'),
        b('A senator', 'Un sénateur'),
        b('The governor general', 'Le gouverneur général'),
      ], { voice: 'f2', explain: b('« Ne… pas directement »: listen to the negative at the beginning. Une circonscription = the area that elects one member.', '« Ne… pas directement » : écoutez la négation au début. Une circonscription = la zone qui élit un député.') }),
      pairs(b('Match each person with their role.', 'Associez chaque personne à son rôle.'), [
        ['le souverain', b('the head of state', 'le chef de l’État')],
        ['le premier ministre', b('the head of the federal government', 'le chef du gouvernement fédéral')],
        ['le gouverneur général', b('represents the sovereign in Canada', 'représente le roi ou la reine au Canada')],
        ['un député', b('is elected to the House of Commons', 'est élu à la Chambre des communes')],
        ['un sénateur', b('examines bills without being elected', 'examine les projets de loi sans être élu')],
      ]),
      gap(P.completeText, 'Les députés ___ élus par les citoyens. Les sénateurs, eux, sont ___ par le gouverneur général, sur la recommandation du ___ ministre.', ['sont', 'nommés', 'premier'], {
        choices: [['sont', 'ont', 'font'], ['nommés', 'votés', 'choisissent'], ['premier', 'grand', 'bon']],
        tr: 'Members of Parliament are elected by the citizens. Senators are appointed by the governor general, on the recommendation of the prime minister.',
        explain: b('Here, être + participle is the passive: the subject does not do the action. Do not confuse it with the passé composé: « je suis arrivée ».', 'Ici, être + participe forme le passif : ce n’est pas le sujet qui fait l’action. Ne confondez pas avec le passé composé : « je suis arrivée ».'),
      }),
      doc({ look: 'notice', title: b('Information for voters (example)', 'Information pour les électeurs (exemple)'), text: 'ÉLECTION FÉDÉRALE\n\nVotre nom est sur la liste électorale.\n\nBureau de vote : école du Parc, gymnase\nJour de l’élection : lundi, jusqu’à 21 h 30\nVote par anticipation : du vendredi au lundi de la semaine précédente\n\nApportez une preuve de votre identité et de votre adresse.' },
        b('Rosa works all day and all evening on election day. What can she do?', 'Le jour de l’élection, Rosa travaille toute la journée et toute la soirée. Que peut-elle faire ?'), [
          b('Vote the week before', 'Voter la semaine d’avant'),
          b('Vote the week after', 'Voter la semaine suivante'),
          b('Vote after ten at night', 'Voter après 22 heures'),
          b('Send a friend to vote for her', 'Envoyer une amie voter pour elle'),
        ], { explain: b('« Vote par anticipation » = you vote before election day.', '« Vote par anticipation » = on vote avant le jour de l’élection.') }),
      mc(P.choose, [
        'Les citoyens canadiens de 18 ans et plus',
        'Les résidents permanents de 18 ans et plus',
        'Toutes les personnes qui paient des impôts',
        'Les citoyens canadiens de 21 ans et plus',
      ], { fr: 'Qui a le droit de voter aux élections fédérales ?', explain: b('Two conditions: to be a citizen, and to be at least 18. A permanent resident does not vote.', 'Deux conditions : être citoyen et avoir au moins 18 ans. Un résident permanent ne vote pas.') }),
      mc(P.choose, [
        'Du souverain, du Sénat et de la Chambre des communes',
        'Du premier ministre, des juges et des maires des villes',
        'Des provinces, des territoires et des municipalités',
        'Du Cabinet, des tribunaux et des services de police',
      ], { fr: 'De quelles parties le Parlement du Canada est-il composé ?', explain: b('« Être composé de » = to be made up of. The other answers mix up different powers.', '« Être composé de » = être formé de. Les autres réponses mélangent des pouvoirs différents.') }),
      say('Le Canada est une démocratie parlementaire : les citoyens élisent leurs députés.', 'Canada is a parliamentary democracy: citizens elect their members of Parliament.'),
    ],
    [
      b('A right is guaranteed to you; a responsibility is what you owe to the country and to others.', 'Un droit vous est garanti ; une responsabilité, c’est ce que vous devez au pays et aux autres.'),
      b('Federal, provincial or territorial, municipal: think of examples.', 'Fédéral, provincial ou territorial, municipal : pensez à des exemples.'),
      b('Members of Parliament are elected, senators are appointed.', 'Les députés sont élus, les sénateurs sont nommés.'),
    ],
    [['élire', b('to elect', 'choisir par un vote')], ['nommer', b('to appoint', 'choisir quelqu’un pour un poste')], ['une circonscription', b('an electoral district, a riding', 'la zone qui choisit un député')], ['le déneigement', b('snow removal', 'l’action d’enlever la neige')], ['une loi', b('a law', 'une règle officielle du pays')]],
  ),

  lesson(C, 3, ['history-symbols-and-test', 'histoire-symboles-et-examen'],
    b('History, symbols and the test', 'Histoire, symboles et examen'),
    b('Remember a few dates and symbols, then answer questions like those of the test.', 'Retenir quelques dates et symboles, puis répondre à des questions comme à l’examen.'),
    [b('Tell six dates in one sentence each', 'Dire six dates, une phrase pour chacune'), b('Read the question to the end', 'Lire la question jusqu’au bout'), b('Eliminate impossible answers', 'Éliminer les réponses impossibles')],
    13,
    [
      card(b('Six dates to remember', 'Six dates à retenir'), b('Do not learn a list. Learn **a date and a short sentence**.', 'N’apprenez pas une liste. Apprenez **une date et une phrase courte**.'), {
        table: {
          head: [b('Date', 'Date'), b('What happened', 'Ce qui s’est passé')],
          rows: [
            ['1867', b('Confederation: Canada is born, with four provinces.', 'La Confédération : le Canada naît, avec quatre provinces.')],
            ['1885', b('The railway links the East and the West.', 'Le chemin de fer relie l’Est et l’Ouest.')],
            ['1917', b('Canadian soldiers take Vimy Ridge, in France.', 'Des soldats canadiens prennent la crête de Vimy, en France.')],
            ['1918', b('Most women gain the right to vote in federal elections.', 'La plupart des femmes obtiennent le droit de vote aux élections fédérales.')],
            ['1965', b('The maple leaf flag is raised for the first time.', 'Le drapeau à la feuille d’érable est hissé pour la première fois.')],
            ['1982', b('The Charter of Rights and Freedoms joins the Constitution.', 'La Charte des droits et libertés entre dans la Constitution.')],
          ],
        },
      }),
      pairs(b('Match each French expression with its meaning.', 'Associez chaque expression à son sens.'), [
        ['le chemin de fer', b('the railway', 'la voie sur laquelle roulent les trains')],
        ['la feuille d’érable', b('the maple leaf', 'le dessin rouge du drapeau')],
        ['le castor', b('the beaver', 'un animal qui construit des barrages')],
        ['l’hymne national', b('the national anthem', 'la chanson officielle du pays')],
        ['le coquelicot', b('the poppy', 'une fleur rouge portée en novembre')],
        ['les peuples autochtones', b('the Indigenous peoples', 'les premiers habitants du territoire')],
      ]),
      hear('Le Canada compte dix provinces et trois territoires. Sa capitale, Ottawa, se trouve en Ontario. Le Nouveau-Brunswick est la seule province officiellement bilingue. Au nord, dans les territoires, les habitants sont peu nombreux, mais les distances sont immenses.', b('Which province is officially bilingual?', 'Quelle province est officiellement bilingue ?'), [
        b('New Brunswick', 'Le Nouveau-Brunswick'),
        b('Ontario', 'L’Ontario'),
        b('Québec', 'Le Québec'),
        b('Prince Edward Island', 'L’Île-du-Prince-Édouard'),
      ], { voice: 'm2', explain: b('« La seule » = there is only one. Ontario is mentioned for the capital.', '« La seule » = il n’y en a pas d’autre. L’Ontario est cité pour la capitale.') }),
      gap(b('Complete with the past participle.', 'Complétez avec le participe passé.'), 'Le drapeau actuel a été ___ (hisser) pour la première fois en 1965. La Charte a été ___ (ajouter) à la Constitution en 1982.', ['hissé', 'ajoutée'], {
        tr: 'The current flag was raised for the first time in 1965. The Charter was added to the Constitution in 1982.',
        explain: b('In the passive, the participle agrees with the subject: la Charte, ajout**ée**.', 'Au passif, le participe s’accorde avec le sujet : la Charte, ajout**ée**.'),
      }),
      card(b('How to read a question', 'Comment lire une question'), b('Many mistakes come from a **question read too quickly**, not from a lack of knowledge. Read it to the end before you look at the answers.', 'Beaucoup d’erreurs viennent d’une **question lue trop vite**, pas d’un manque de connaissances. Lisez-la jusqu’au bout avant de regarder les réponses.'), {
        table: {
          head: [b('You read', 'Vous lisez'), b('You look for', 'Vous cherchez')],
          rows: [
            ['Que signifie le mot… ?', b('a definition', 'une définition')],
            ['Qui était… ?', b('a person and what they did', 'une personne et ce qu’elle a fait')],
            ['Laquelle de ces phrases est vraie ?', b('one true sentence among four: test each one', 'une phrase vraie parmi quatre : vérifiez chacune')],
            ['Laquelle de ces réponses **n’est pas**… ?', b('the exception: three answers fit, one does not', 'l’exception : trois réponses conviennent, une seule ne convient pas')],
          ],
        },
      }),
      mc(P.choose, [
        'Le Canada compte trois territoires.',
        'Le Canada compte douze provinces.',
        'La capitale du Canada est Toronto.',
        'Le drapeau actuel date de 1867.',
      ], { fr: 'Laquelle de ces phrases est vraie ?', explain: b('Ten provinces, three territories, the capital is Ottawa, and the flag dates from 1965. Test each sentence, one by one.', 'Dix provinces, trois territoires, la capitale est Ottawa et le drapeau date de 1965. Vérifiez chaque phrase, une par une.') }),
      mc(P.choose, ['le déneigement', 'la défense', 'la monnaie', 'la citoyenneté'], {
        fr: 'Lequel de ces domaines n’est pas une responsabilité du gouvernement fédéral ?',
        explain: b('« N’est pas »: you look for the exception. Snow removal belongs to the municipality.', '« N’est pas » : vous cherchez l’exception. Le déneigement est l’affaire de la municipalité.'),
      }),
      mc(P.choose, [
        'Les Premières Nations, les Inuits et les Métis',
        'Les Français, les Britanniques et les Inuits',
        'Les Acadiens, les Métis et les Québécois',
        'Les Premières Nations, les Acadiens et les Métis',
      ], { fr: 'Quels sont les trois groupes de peuples autochtones ?', explain: b('The Acadians are the descendants of French settlers. They are not an Indigenous people.', 'Les Acadiens sont les descendants de colons français. Ce n’est pas un peuple autochtone.') }),
      mc(P.choose, [
        'En mémoire des soldats partis à la guerre',
        'En souvenir des premiers colons français',
        'En soutien aux agriculteurs du pays',
        'En signe de fête pour la première neige',
      ], { fr: 'Pourquoi porte-t-on un coquelicot en novembre ?', explain: b('November 11 is **le jour du Souvenir**: people honour those who served and those who died in wars. Le souvenir = what we keep in our memory.', 'Le 11 novembre est **le jour du Souvenir** : on honore les personnes qui ont servi et celles qui sont mortes à la guerre. Le souvenir = ce que l’on garde en mémoire.') }),
      dict('La feuille d’érable est un symbole du Canada.', { voice: 'f' }),
      dlg(b('The evening before the test', 'La veille de l’examen'), b('A friend helps you to revise.', 'Un ami vous aide à réviser.'), [['Vous', 'f2'], ['Daniel', 'm']], [
        [1, 'Une dernière question. Qui est le chef du gouvernement fédéral ?', 'One last question. Who is the head of the federal government?'],
        [0, { options: ['Le premier ministre. Le souverain, lui, est le chef de l’État.', 'Le gouverneur général. Il est élu par tous les citoyens du pays.', 'Le député de ma circonscription. Il représente le souverain.'] }],
        [1, 'Exact. Et si tu ne connais pas une réponse, qu’est-ce que tu fais ?', 'Right. And if you do not know an answer, what do you do?'],
        [0, { options: ['J’élimine les réponses impossibles, puis je choisis.', 'Je cherche vite la réponse sur mon téléphone.', 'Je reste sur cette question jusqu’à la fin de l’examen.'], explain: b('Two answers out of four are often easy to rule out. And you have about two minutes per question.', 'Deux réponses sur quatre sont souvent faciles à éliminer. Et vous avez environ deux minutes par question.') }],
        [1, 'Il te faut combien de bonnes réponses ?', 'How many right answers do you need?'],
        [0, { options: ['Au moins quinze sur vingt.', 'Au moins vingt sur quarante-cinq.', 'Au moins dix sur vingt.'] }],
        [1, 'Tu es prête. Tu es nerveuse ?', 'You are ready. Are you nervous?'],
        [0, 'Un peu, mais j’ai lu tout le guide. Merci de ton aide !', 'A little, but I have read the whole guide. Thank you for your help!'],
      ]),
    ],
    [
      b('One date, one short sentence.', 'Une date, une phrase courte.'),
      b('« N’est pas » in the question: look for the exception.', '« N’est pas » dans la question : cherchez l’exception.'),
      b('All the questions come from the free guide: read it, or listen to it.', 'Toutes les questions viennent du guide gratuit : lisez-le ou écoutez-le.'),
    ],
    [['relier', b('to link, to connect', 'établir un lien entre deux lieux')], ['hisser', b('to raise (a flag)', 'faire monter un drapeau')], ['le souvenir', b('remembrance, memory', 'ce que l’on garde en mémoire')], ['éliminer', b('to eliminate, to rule out', 'enlever ce qui est faux')], ['la veille', b('the day before', 'le jour d’avant')]],
  ),
];
