import type { CourseAbout, McqStep } from '../../types';
import { b, card, culture, exam, gap, lesson, mc, P, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Who votes, who makes the laws, who runs the schools and what does Europe do? The theme « Système institutionnel et politique » gives 6 questions out of 40 in the French civic exam. This course explains French institutions with short tables and exam-style questions in French. No political debate, no names of today’s leaders: only what lasts and what the exam asks. Facts checked against the Interior Ministry’s revision sheets in December 2026; check the official website again before you register.',
    'Qui vote, qui fait les lois, qui gère les écoles et que fait l’Europe ? Le thème « Système institutionnel et politique » compte 6 questions sur 40 à l’examen civique. Ce cours explique les institutions avec des tableaux courts et des questions en français, comme à l’examen. Pas de débat politique ni de noms de dirigeants actuels : seulement ce qui dure et ce qui est demandé à l’examen. Informations vérifiées en décembre 2026 à partir des fiches de révision du ministère de l’Intérieur ; consultez de nouveau le site officiel avant de vous inscrire.',
  ),
  outcomes: [
    b('Say who can vote and who is elected', 'Dire qui peut voter et qui est élu'),
    b('Tell the three powers apart', 'Distinguer les trois pouvoirs'),
    b('Know whether to contact the town hall, the département, the region or the prefecture', 'Savoir s’il faut s’adresser à la mairie, au département, à la région ou à la préfecture'),
    b('Answer the usual questions on the European Union', 'Répondre aux questions habituelles sur l’Union européenne'),
  ],
};

/** An exam question: asked and answered in French, explained in the learner's language. */
const q = (fr: string, options: string[], en: string, exp: string): McqStep => mc(P.choose, options, { fr, explain: b(en, exp) });

const C = 'civic-institutions';
export default [
  lesson(C, 1, ['voting-and-the-three-powers', 'le-vote-et-les-trois-pouvoirs'],
    b('Voting and the three powers', 'Le vote et les trois pouvoirs'),
    b('Democracy in practice: who votes, for whom, and why powers are separate.', 'La démocratie en pratique : qui vote, pour qui, et pourquoi les pouvoirs sont séparés.'),
    [b('Know the conditions to vote', 'Connaître les conditions pour voter'), b('Know the main elections', 'Connaître les principales élections'), b('Explain the separation of powers', 'Expliquer la séparation des pouvoirs')],
    13,
    [
      exam(b('6 questions out of 40', '6 questions sur 40'), b('**3** on democracy and voting, **2** on the organisation of the Republic, **1** on Europe. Only knowledge questions: with regular revision, you can win most of these points.', '**3** sur la démocratie et le vote, **2** sur l’organisation de la République, **1** sur l’Europe. Seulement des questions de connaissance : en révisant régulièrement, on peut gagner la plupart de ces points.')),
      card(b('Who can vote?', 'Qui peut voter ?'), b('For the presidential election, you must be **French**, be at least **18**, and be **registered** on the electoral roll. Registration is done at the town hall or online. Voting is a right: nobody is forced to vote.', 'Pour l’élection présidentielle, il faut être **français**, avoir au moins **18 ans** et être **inscrit** sur les listes électorales. On s’inscrit à la mairie ou en ligne. Voter est un droit : personne n’est obligé de voter.')),
      q('Quelle condition est nécessaire pour voter à l’élection présidentielle ?', ['Avoir la nationalité française', 'Avoir un emploi', 'Être marié', 'Être propriétaire de son logement'], 'Nationality, age 18 and registration. Money and family don’t count.', 'La nationalité, 18 ans et l’inscription. L’argent et la famille ne comptent pas.'),
      culture(b('European citizens', 'Les citoyens européens'), b('A Spanish or Polish person who lives in France can vote in **municipal** and **European** elections, but not for the President or the deputies.', 'Une personne espagnole ou polonaise qui vit en France peut voter aux élections **municipales** et **européennes**, mais pas pour le président ni pour les députés.')),
      card(b('The main elections', 'Les principales élections'), b('Two numbers are enough: **5** and **6** years.', 'Deux nombres suffisent : **5** et **6** ans.'), {
        table: {
          head: [b('Election', 'Élection'), b('Who is elected?', 'Qui est élu ?'), b('For', 'Durée')],
          rows: [
            ['présidentielle', 'le président de la République', '5 ans'],
            ['législatives', 'les députés', '5 ans'],
            ['européennes', 'les députés européens', '5 ans'],
            ['municipales', 'les conseillers municipaux', '6 ans'],
            ['départementales', 'les conseillers départementaux', '6 ans'],
            ['régionales', 'les conseillers régionaux', '6 ans'],
            ['sénatoriales', 'les sénateurs', '6 ans'],
          ],
        },
      }),
      sort(b('5 years or 6 years?', '5 ans ou 6 ans ?'), ['5 ans', '6 ans'], [
        ['le président de la République', 0], ['un député', 0], ['un sénateur', 1], ['un conseiller municipal', 1], ['un député européen', 0], ['un conseiller régional', 1],
      ], { explain: b('Senators are not elected directly by the citizens: local councillors and other elected representatives choose them.', 'Les sénateurs ne sont pas élus directement par les citoyens : ce sont surtout des élus locaux qui les choisissent.') }),
      trap(b('The mayor is not elected directly', 'Le maire n’est pas élu directement'), b('You vote for the **municipal councillors**. Then the councillors choose the **mayor**. In the same way, the **Prime Minister** is not elected: the President appoints him or her.', 'Vous votez pour les **conseillers municipaux**. Ensuite, ce sont eux qui élisent le **maire**. De même, le **Premier ministre** n’est pas élu : le président de la République le nomme.')),
      card(b('Three separate powers', 'Trois pouvoirs séparés'), b('Nobody holds all the power: that is the **separation of powers**, a protection for citizens.', 'Personne n’a tous les pouvoirs : c’est la **séparation des pouvoirs**, une protection pour les citoyens.'), {
        table: {
          head: [b('Power', 'Pouvoir'), b('Role', 'Rôle'), b('Who?', 'Qui ?')],
          rows: [
            ['législatif', b('passes the laws', 'vote les lois'), 'le Parlement'],
            ['exécutif', b('applies the laws', 'fait appliquer les lois'), 'le président et le Gouvernement'],
            ['judiciaire', b('judges', 'juge'), 'les juges, les tribunaux'],
          ],
        },
      }),
      q('Qui sanctionne l’auteur d’un vol ?', ['Un juge', 'Le maire', 'Un député', 'Le président de la République'], 'Judging belongs to the courts, never to a mayor or a deputy.', 'Juger est le rôle des tribunaux, jamais d’un maire ni d’un député.'),
      gap(P.completeText, 'En France, le peuple choisit ses représentants : il ___. Le Parlement vote les ___. Les tribunaux ___ les personnes qui ne respectent pas la loi.', ['vote', 'lois', 'jugent'], { tr: 'In France, the people choose their representatives: they vote. Parliament passes the laws. The courts judge people who do not respect the law.', choices: [['vote', 'signe', 'gagne'], ['lois', 'juges', 'maires'], ['jugent', 'élisent', 'nomment']] }),
    ],
    [
      b('To vote for the President: French, 18, registered.', 'Pour élire le président : être français, avoir 18 ans, être inscrit.'),
      b('5 years: President, deputies, MEPs. 6 years: councillors and senators.', '5 ans : président, députés, députés européens. 6 ans : conseillers et sénateurs.'),
      b('Parliament passes the laws, the Government applies them, judges judge.', 'Le Parlement vote, le Gouvernement applique, les juges jugent.'),
    ],
    [['élire', b('to elect', 'choisir en votant')], ['un mandat', b('a term of office', 'période pendant laquelle une personne élue exerce sa fonction')], ['les listes électorales', b('the electoral roll', 'liste des personnes qui peuvent voter')], ['nommer', b('to appoint', 'choisir pour une fonction')]],
  ),

  lesson(C, 2, ['who-does-what', 'qui-fait-quoi'],
    b('Who does what?', 'Qui fait quoi ?'),
    b('President, Prime Minister, Parliament, prefect and mayor: find the right door.', 'Président, Premier ministre, Parlement, préfet, maire : trouver la bonne porte.'),
    [b('Know the main roles', 'Connaître les principaux rôles'), b('Know what the communes, départements and regions do', 'Savoir ce que font les communes, les départements et les régions'), b('Contact the right office', 'S’adresser au bon service')],
    13,
    [
      card(b('At the top of the State', 'Au sommet de l’État'), b('Learn each person with a **place**: it is easier to remember.', 'Retenez chaque fonction avec un **lieu** : c’est plus facile.'), {
        table: {
          head: [b('Who', 'Qui'), b('Role', 'Rôle'), b('Place', 'Lieu')],
          rows: [
            ['le président de la République', b('head of State and of the armies', 'chef de l’État et des armées'), 'l’Élysée'],
            ['le Premier ministre', b('leads the Government', 'dirige l’action du Gouvernement'), 'Matignon'],
            ['les 577 députés', b('debate and pass the laws', 'discutent et votent les lois'), 'l’Assemblée nationale'],
            ['les 348 sénateurs', b('debate and pass the laws', 'discutent et votent les lois'), 'le Sénat'],
          ],
        },
      }),
      q('Comment est désigné le Premier ministre ?', ['Il est nommé par le président de la République.', 'Il est élu directement par tous les citoyens.', 'Il est choisi par les juges du Conseil constitutionnel.', 'Il est tiré au sort parmi les députés.'], 'Appointed, not elected.', 'Il est nommé, pas élu.'),
      q('Le Parlement est composé de deux chambres. Lesquelles ?', ['L’Assemblée nationale et le Sénat', 'L’Élysée et Matignon', 'La mairie et la préfecture', 'La police et la gendarmerie'], 'Deputies sit in the Assemblée nationale, senators in the Sénat.', 'Les députés siègent à l’Assemblée nationale, les sénateurs au Sénat.'),
      card(b('Close to you', 'Près de chez vous'), b('France has about **35,000 communes**, **101 départements** and **18 regions**. Each level looks after different things.', 'La France compte environ **35 000 communes**, **101 départements** et **18 régions**. Chaque niveau s’occupe de sujets différents.'), {
        table: {
          head: [b('Level', 'Niveau'), b('Looks after…', 'S’occupe de…')],
          rows: [
            ['la commune (la mairie)', b('nursery and primary schools, births, weddings, building permits', 'écoles maternelles et élémentaires, naissances, mariages, permis de construire')],
            ['le département', b('collèges, social services and benefits', 'collèges, aide sociale')],
            ['la région', b('lycées, regional trains, economy', 'lycées, trains régionaux, économie')],
            ['la préfecture (l’État)', b('residence permits, security', 'titres de séjour, sécurité')],
          ],
        },
      }),
      sort(b('Which door do you knock on?', 'À quelle porte frapper ?'), ['la mairie', 'le département', 'la région', 'la préfecture'], [
        ['inscrire un enfant à l’école maternelle', 0],
        ['un problème avec les travaux du collège', 1],
        ['une question sur les trains régionaux', 2],
        ['renouveler un titre de séjour', 3],
        ['déclarer une naissance', 0],
        ['les travaux du lycée', 2],
      ]),
      q('Qui représente l’État dans le département ?', ['Le préfet', 'Le maire', 'Le sénateur', 'Le directeur d’école'], 'The prefect is appointed. The mayor is elected.', 'Le préfet est nommé. Le maire est élu.'),
      card(b('Two guardians of your rights', 'Deux gardiens de vos droits'), b('The **Conseil constitutionnel** checks that laws respect the Constitution. The **Défenseur des droits** helps people when a public service does not respect their rights, or in case of discrimination.', 'Le **Conseil constitutionnel** vérifie que les lois respectent la Constitution. Le **Défenseur des droits** aide les personnes quand un service public ne respecte pas leurs droits, ou en cas de discrimination.')),
      q('Quel est le rôle du Conseil constitutionnel ?', ['Vérifier que les lois respectent la Constitution', 'Écrire les programmes des écoles et des lycées', 'Diriger la police et la gendarmerie', 'Juger les conflits entre les voisins'], 'The Constitution is above all the other laws.', 'La Constitution est au-dessus de toutes les autres lois.'),
      gap(P.complete, 'Le président habite à l’___. Le Premier ministre travaille à ___.', ['Élysée', 'Matignon'], { choices: [['Élysée', 'Assemblée nationale', 'hôtel de ville'], ['Matignon', 'Bruxelles', 'Strasbourg']] }),
      say('Bonjour, je voudrais savoir quel service s’occupe des inscriptions à l’école.', 'Hello, I would like to know which office deals with school registration.'),
    ],
    [
      b('President: l’Élysée. Prime Minister: Matignon. 577 deputies and 348 senators.', 'Président : l’Élysée. Premier ministre : Matignon. 577 députés et 348 sénateurs.'),
      b('About 35,000 communes, 101 départements, 18 regions.', 'Environ 35 000 communes, 101 départements, 18 régions.'),
      b('Primary school: town hall. Collège: département. Lycée: region.', 'École : mairie. Collège : département. Lycée : région.'),
    ],
    [['siéger', b('to sit (in an assembly)', 'avoir sa place dans une assemblée')], ['le préfet', b('the prefect', 'représentant de l’État dans le département')], ['le conseil municipal', b('the town council', 'élus de la commune')], ['s’occuper de', b('to look after, deal with', 'être responsable de')]],
  ),

  lesson(C, 3, ['france-and-europe', 'la-france-et-l-europe'],
    b('France and Europe', 'La France et l’Europe'),
    b('Dates, places and symbols of the European Union: one question in every exam.', 'Dates, lieux et symboles de l’Union européenne : une question à chaque examen.'),
    [b('Learn four dates', 'Retenir quatre dates'), b('Know where three European institutions are based', 'Savoir où siègent trois institutions européennes'), b('Recognise the European symbols', 'Reconnaître les symboles européens')],
    13,
    [
      card(b('Four dates', 'Quatre dates'), b('After two world wars, six countries decided to work together to make war impossible.', 'Après deux guerres mondiales, six pays décident de travailler ensemble pour rendre la guerre impossible.'), {
        table: {
          head: [b('Date', 'Date'), b('What happened', 'Événement')],
          rows: [
            ['1951', b('the European Coal and Steel Community (CECA in French)', 'la Communauté européenne du charbon et de l’acier (CECA)')],
            ['1957', b('the Treaty of Rome: the common market (CEE in French, EEC in English)', 'le traité de Rome : le marché commun (CEE)')],
            ['1992', b('the Maastricht Treaty: the European Union and European citizenship', 'le traité de Maastricht : l’Union européenne et la citoyenneté européenne')],
            ['2020', b('the United Kingdom leaves the EU', 'le Royaume-Uni quitte l’UE')],
          ],
        },
      }),
      culture(b('The six founders', 'Les six fondateurs'), b('Germany, Belgium, France, Italy, Luxembourg and the Netherlands: **l’Allemagne, la Belgique, la France, l’Italie, le Luxembourg, les Pays-Bas**. Today the Union has **27 countries**.', '**L’Allemagne, la Belgique, la France, l’Italie, le Luxembourg et les Pays-Bas**. Aujourd’hui, l’Union compte **27 pays**.')),
      q('Lequel de ces pays est un pays fondateur de l’Union européenne ?', ['L’Italie', 'L’Espagne', 'La Pologne', 'La Grèce'], 'Greece joined in 1981, Spain in 1986, Poland in 2004.', 'La Grèce est entrée en 1981, l’Espagne en 1986, la Pologne en 2004.'),
      q('Combien de pays font partie de l’Union européenne ?', ['27', '12', '15', '50'], 'There were 28 until the United Kingdom left in 2020. Twelve is the number of stars.', 'Ils étaient 28 jusqu’au départ du Royaume-Uni en 2020. Douze est le nombre d’étoiles.'),
      trap(b('12 stars, 27 countries', '12 étoiles, 27 pays'), b('The number of stars does not change when a country joins. The circle of twelve stars stands for **unity and harmony**.', 'Le nombre d’étoiles ne change pas quand un pays entre dans l’Union. Le cercle de douze étoiles représente **l’unité et l’harmonie**.')),
      pairs(b('Match each institution with its city.', 'Associez chaque institution à sa ville.'), [
        ['le Parlement européen', 'Strasbourg'],
        ['la Commission européenne', 'Bruxelles'],
        ['la Banque centrale européenne', 'Francfort'],
      ], true),
      card(b('The symbols of Europe', 'Les symboles de l’Europe'), b('Four symbols, four possible questions.', 'Quatre symboles, quatre questions possibles.'), {
        points: [
          b('**The flag**: twelve gold stars on a blue background.', '**Le drapeau** : douze étoiles dorées sur un fond bleu.'),
          b('**The anthem**: « L’Ode à la joie », by Beethoven.', '**L’hymne** : « L’Ode à la joie », de Beethoven.'),
          b('**The motto**: « Unie dans la diversité ».', '**La devise** : « Unie dans la diversité ».'),
          b('**The day**: 9 May, in memory of Robert Schuman’s declaration in 1950.', '**La journée** : le 9 mai, en souvenir de la déclaration de Robert Schuman en 1950.'),
        ],
      }),
      q('Quel jour célèbre-t-on la journée de l’Europe ?', ['Le 9 mai', 'Le 8 mai', 'Le 14 juillet', 'Le 11 novembre'], '8 May marks the victory of 1945. 9 May is Europe Day.', 'Le 8 mai, on célèbre la victoire de 1945. Le 9 mai, c’est la journée de l’Europe.'),
      q('Qui élit les députés européens ?', ['Les citoyens de l’Union européenne', 'Les présidents des pays membres', 'Les maires des plus grandes villes', 'Les juges de la Cour européenne'], 'Every five years, in each country of the Union.', 'Tous les cinq ans, dans chaque pays de l’Union.'),
      gap(P.completeText, 'La France fait partie de l’Union ___. La monnaie de la France est l’___. Depuis le traité de ___, les citoyens des pays membres ont aussi la citoyenneté européenne.', ['européenne', 'euro', 'Maastricht'], { tr: 'France is part of the European Union. The currency of France is the euro. Since the Maastricht Treaty, citizens of the member countries also have European citizenship.' }),
      tip(b('The euro: two dates', 'L’euro : deux dates'), b('The euro became the official currency in **1999** (for banks), and coins and notes arrived in people’s pockets in **2002**. Read the question carefully.', 'L’euro est devenu la monnaie officielle en **1999** (pour les banques), et les pièces et billets sont arrivés dans les poches en **2002**. Lisez bien la question.')),
    ],
    [
      b('1951, 1957, 1992, 2020: the four European dates.', '1951, 1957, 1992, 2020 : les quatre dates européennes.'),
      b('Parliament: Strasbourg. Commission: Brussels. Central Bank: Frankfurt.', 'Parlement : Strasbourg. Commission : Bruxelles. Banque centrale : Francfort.'),
      b('27 countries, but always 12 stars.', '27 pays, mais toujours 12 étoiles.'),
    ],
    [['un traité', b('a treaty', 'accord écrit entre des pays')], ['un pays membre', b('a member country', 'pays qui fait partie de l’Union')], ['le siège', b('the headquarters', 'lieu principal d’une institution')], ['une étoile', b('a star', 'dessin à cinq branches, comme sur le drapeau européen')]],
  ),
];
