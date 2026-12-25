import type { CourseAbout, McqStep } from '../../types';
import { b, card, culture, doc, exam, gap, lesson, mc, P, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Dates, maps, monuments and great names: « Histoire, géographie et culture » gives 8 questions out of 40 in the French civic exam, and it is the theme with the most names and dates. This course keeps the essentials of the official list and links the facts together so that they are easier to remember. Three lessons: twelve key dates, the map of France with its overseas territories, and the artists, monuments and holidays everybody knows. Facts checked against the Interior Ministry’s revision sheets in December 2026; check the official website again before you register.',
    'Dates, cartes, monuments et grands noms : « Histoire, géographie et culture » compte 8 questions sur 40 à l’examen civique, et c’est le thème qui contient le plus de noms et de dates. Ce cours garde l’essentiel de la liste officielle et relie les faits entre eux pour mieux les retenir. Trois leçons : douze dates clés, la carte de France avec ses territoires d’outre-mer, puis les artistes, les monuments et les fêtes que tout le monde connaît. Informations vérifiées en décembre 2026 à partir des fiches de révision du ministère de l’Intérieur ; consultez de nouveau le site officiel avant de vous inscrire.',
  ),
  outcomes: [
    b('Put twelve key dates in order', 'Placer douze dates clés dans l’ordre'),
    b('Locate rivers, mountains, seas and overseas departments', 'Situer les fleuves, les montagnes, les mers et l’outre-mer'),
    b('Say who Molière, Marie Curie or Victor Schœlcher were', 'Dire qui étaient Molière, Marie Curie ou Victor Schœlcher'),
    b('Explain the main public holidays', 'Expliquer les principaux jours fériés'),
  ],
};

/** An exam question: asked and answered in French, explained in the learner's language. */
const q = (fr: string, options: string[], en: string, exp: string): McqStep => mc(P.choose, options, { fr, explain: b(en, exp) });

const C = 'civic-history';
export default [
  lesson(C, 1, ['twelve-key-dates', 'douze-dates-cles'],
    b('Twelve key dates', 'Douze dates clés'),
    b('From the Revolution to the Fifth Republic, a story in three parts.', 'De la Révolution à la Ve République, une histoire en trois parties.'),
    [b('Remember dates through a story', 'Retenir des dates grâce à un récit'), b('Link a name to an event', 'Relier un nom à un événement'), b('Avoid confusing the two world wars', 'Ne pas confondre les deux guerres mondiales')],
    13,
    [
      exam(b('8 questions out of 40', '8 questions sur 40'), b('**3** on history, **3** on geography, **2** on culture. The official list asks about **the same facts** again and again: learn few dates, but learn them well.', '**3** en histoire, **3** en géographie, **2** en culture. La liste officielle revient souvent sur **les mêmes faits** : apprenez peu de dates, mais apprenez-les bien.')),
      card(b('Part 1: the people take power', '1re partie : le peuple prend le pouvoir'), b('Before 1789, a king holds all the power. Louis XIV had greatly enlarged Versailles. Then everything changes.', 'Avant 1789, un roi a tous les pouvoirs. Louis XIV avait fait agrandir Versailles. Puis tout change.'), {
        table: {
          head: [b('Date', 'Date'), b('Event', 'Événement')],
          rows: [
            ['1789', b('the Revolution: the Bastille is taken, the Declaration of rights is written', 'la Révolution : prise de la Bastille, Déclaration des droits de l’homme')],
            ['1792', b('the First Republic. King Louis XVI is guillotined in 1793', 'la Ire République. Le roi Louis XVI est guillotiné en 1793')],
            ['1804', b('Napoléon becomes emperor. The Code civil is published', 'Napoléon devient empereur. Le Code civil est publié')],
            ['1848', b('slavery is abolished for good, thanks to Victor Schœlcher', 'l’esclavage est définitivement aboli, grâce à Victor Schœlcher')],
          ],
        },
      }),
      q('Quel roi de France a été guillotiné pendant la Révolution ?', ['Louis XVI', 'Louis XIV', 'François Ier', 'Napoléon Ier'], 'Louis XIV is the king of Versailles. Napoléon was an emperor, not a king.', 'Louis XIV est le roi de Versailles. Napoléon était empereur, pas roi.'),
      card(b('Part 2: the Republic takes root', '2e partie : la République s’installe'), b('Schools, laïcité, then two world wars.', 'L’école, la laïcité, puis deux guerres mondiales.'), {
        table: {
          head: [b('Date', 'Date'), b('Event', 'Événement')],
          rows: [
            ['1881-1882', b('Jules Ferry: state primary school is free, secular and compulsory', 'Jules Ferry : l’école publique devient gratuite, laïque et obligatoire')],
            ['1905', b('the State and the Churches are separated', 'séparation des Églises et de l’État')],
            ['1914-1918', b('First World War. Armistice on 11 November 1918', 'Première Guerre mondiale. Armistice le 11 novembre 1918')],
            ['1939-1945', b('Second World War. Victory on 8 May 1945', 'Seconde Guerre mondiale. Victoire le 8 mai 1945')],
          ],
        },
      }),
      culture(b('France between 1940 and 1945', 'La France de 1940 à 1945'), b('In June 1940, France is defeated and partly occupied. From London, on **18 June 1940**, General **de Gaulle** calls on the French to continue the fight. The Vichy regime collaborates with Nazi Germany. In 1943, **Jean Moulin** unites the Resistance. The **Shoah** is the murder of about six million Jews by the Nazis and their accomplices. On **6 June 1944**, the Allies land in **Normandy**.', 'En juin 1940, la France est vaincue et en partie occupée. Depuis Londres, le **18 juin 1940**, le général **de Gaulle** appelle les Français à continuer le combat. Le régime de Vichy collabore avec l’Allemagne nazie. En 1943, **Jean Moulin** unifie la Résistance. La **Shoah** est l’assassinat d’environ six millions de Juifs par les nazis et leurs complices. Le **6 juin 1944**, les Alliés débarquent en **Normandie**.')),
      sort(b('First or Second World War?', 'Première ou Seconde Guerre mondiale ?'), ['1914-1918', '1939-1945'], [
        ['l’armistice du 11 novembre', 0], ['l’appel du 18 juin', 1], ['le débarquement en Normandie', 1], ['la bataille de Verdun', 0], ['la Shoah', 1], ['la Résistance et Jean Moulin', 1],
      ], { explain: b('The battle of Verdun lasted from February to December 1916, during the First World War.', 'La bataille de Verdun a duré de février à décembre 1916, pendant la Première Guerre mondiale.') }),
      card(b('Part 3: modern France', '3e partie : la France moderne'), b('Four dates that still shape daily life.', 'Quatre dates qui marquent encore la vie quotidienne.'), {
        table: {
          head: [b('Date', 'Date'), b('Event', 'Événement')],
          rows: [
            ['1944', b('women obtain the right to vote', 'les femmes obtiennent le droit de vote')],
            ['1945', b('social security is created', 'création de la Sécurité sociale')],
            ['1958', b('the Fifth Republic, still today’s. Since 1962, the President has been elected directly by the people', 'la Ve République, toujours en place. Depuis 1962, le président est élu directement par le peuple')],
            ['1981', b('the death penalty is abolished, under President François Mitterrand', 'abolition de la peine de mort, sous la présidence de François Mitterrand')],
          ],
        },
      }),
      q('En 1944, qu’est-ce qui a changé pour les femmes ?', ['Elles ont obtenu le droit de vote.', 'Elles ont pu aller à l’école.', 'Elles ont obtenu le droit au divorce.', 'Elles ont pu travailler à l’usine.'], 'They voted for the first time in 1945.', 'Elles ont voté pour la première fois en 1945.'),
      culture(b('Colonies and independence', 'Colonies et indépendances'), b('France had colonies in Africa, Asia, the Americas and Oceania. Most became independent after 1945: Morocco and Tunisia in 1956, many countries of West and Central Africa in 1960, Algeria in 1962 after a war.', 'La France a eu des colonies en Afrique, en Asie, en Amérique et en Océanie. La plupart sont devenues indépendantes après 1945 : le Maroc et la Tunisie en 1956, de nombreux pays d’Afrique de l’Ouest et d’Afrique centrale en 1960, l’Algérie en 1962 après une guerre.')),
      gap(b('Complete with the right year.', 'Complétez avec la bonne année.'), 'La Révolution commence en ___. L’esclavage est aboli en ___. La Ve République commence en ___.', ['1789', '1848', '1958'], { choices: [['1789', '1804', '1914'], ['1848', '1905', '1944'], ['1958', '1981', '1945']] }),
    ],
    [
      b('1789 Revolution, 1848 end of slavery, 1905 laïcité.', '1789 Révolution, 1848 fin de l’esclavage, 1905 laïcité.'),
      b('11 November = 1918. 8 May = 1945.', '11 novembre = 1918. 8 mai = 1945.'),
      b('1944 women’s vote, 1958 Fifth Republic, 1981 end of the death penalty.', '1944 vote des femmes, 1958 Ve République, 1981 fin de la peine de mort.'),
    ],
    [['abolir', b('to abolish', 'supprimer par une loi')], ['l’esclavage', b('slavery', 'fait de traiter une personne comme un objet que l’on possède')], ['débarquer', b('to land (troops)', 'arriver par la mer')], ['un armistice', b('an armistice', 'accord pour arrêter les combats')]],
  ),

  lesson(C, 2, ['the-map-of-france', 'la-carte-de-france'],
    b('The map of France', 'La carte de France'),
    b('Rivers, mountains, seas, neighbours and overseas departments.', 'Fleuves, montagnes, mers, pays voisins et départements d’outre-mer.'),
    [b('Know four figures', 'Connaître quatre chiffres'), b('Place rivers and mountains', 'Placer les fleuves et les montagnes'), b('Know the five overseas departments', 'Connaître les cinq départements d’outre-mer')],
    13,
    [
      card(b('Four figures', 'Quatre chiffres'), b('France is often called **l’Hexagone**, because its shape has six sides.', 'On appelle souvent la France **l’Hexagone**, parce que sa forme a six côtés.'), {
        points: [
          b('About **69 million** people (69.1 million on 1 January 2026; the ministry’s sheet gives 68.6 million for 2025).', 'Environ **69 millions** d’habitants (69,1 millions au 1er janvier 2026 ; la fiche du ministère indique 68,6 millions pour 2025).'),
          b('**18** regions: 13 in mainland France and 5 overseas.', '**18** régions : 13 en France métropolitaine et 5 en outre-mer.'),
          b('**101** départements: 96 in mainland France and 5 overseas.', '**101** départements : 96 en France métropolitaine et 5 en outre-mer.'),
          b('About **35,000** communes.', 'Environ **35 000** communes.'),
        ],
      }),
      q('Combien y a-t-il de régions en France métropolitaine ?', ['13', '18', '101', '27'], '18 is the total with the overseas regions. Read the word « métropolitaine ».', '18 est le total avec l’outre-mer. Lisez bien le mot « métropolitaine ».'),
      card(b('Five rivers', 'Cinq fleuves'), b('Link each river to a city.', 'Reliez chaque fleuve à une ville.'), {
        table: {
          head: [b('River', 'Fleuve'), b('City', 'Ville'), b('To remember', 'À retenir')],
          rows: [
            ['la Seine', 'Paris, Rouen', b('flows into the Channel', 'se jette dans la Manche')],
            ['la Loire', 'Orléans, Nantes', b('the longest', 'le plus long')],
            ['le Rhône', 'Lyon', b('flows into the Mediterranean', 'se jette dans la Méditerranée')],
            ['la Garonne', 'Toulouse, Bordeaux', b('comes from the Pyrenees', 'vient des Pyrénées')],
            ['le Rhin', 'Strasbourg', b('border with Germany', 'frontière avec l’Allemagne')],
          ],
        },
      }),
      pairs(b('Match each city with its river.', 'Associez chaque ville à son fleuve.'), [['Paris', 'la Seine'], ['Lyon', 'le Rhône'], ['Bordeaux', 'la Garonne'], ['Nantes', 'la Loire'], ['Strasbourg', 'le Rhin']], true),
      card(b('Mountains and seas', 'Montagnes et mers'), b('The **Alps** stand between France and Italy: **mont Blanc** is the highest mountain in France, about 4,800 metres. The **Pyrenees** stand between France and Spain. Mainland France is bordered by three seas and an ocean: **la mer du Nord, la Manche, la mer Méditerranée** and **l’océan Atlantique**.', 'Les **Alpes** se trouvent entre la France et l’Italie : le **mont Blanc** est la plus haute montagne de France, environ 4 800 mètres. Les **Pyrénées** se trouvent entre la France et l’Espagne. La France métropolitaine est bordée par trois mers et un océan : **la mer du Nord, la Manche, la mer Méditerranée** et **l’océan Atlantique**.')),
      q('Quelle chaîne de montagnes se trouve entre la France et l’Espagne ?', ['Les Pyrénées', 'Les Alpes', 'Le Jura', 'Les Vosges'], 'Alps: Italy. Pyrenees: Spain. Jura: Switzerland.', 'Alpes : Italie. Pyrénées : Espagne. Jura : Suisse.'),
      card(b('France is not only in Europe', 'La France n’est pas seulement en Europe'), b('Five overseas departments: three in the Americas, two in the Indian Ocean.', 'Cinq départements d’outre-mer : trois en Amérique, deux dans l’océan Indien.'), {
        table: {
          head: [b('Department', 'Département'), b('Where?', 'Où ?')],
          rows: [
            ['la Guadeloupe, la Martinique', b('Caribbean islands (les Antilles)', 'îles des Antilles')],
            ['la Guyane', b('South America, next to Brazil. The Ariane rocket leaves from Kourou', 'Amérique du Sud, à côté du Brésil. La fusée Ariane décolle de Kourou')],
            ['La Réunion', b('island in the Indian Ocean', 'île de l’océan Indien')],
            ['Mayotte', b('island near Africa, the 101st département since 2011', 'île proche de l’Afrique, 101e département depuis 2011')],
          ],
        },
      }),
      sort(b('Where is it?', 'Où est-ce ?'), [b('Caribbean', 'Antilles'), b('South America', 'Amérique du Sud'), b('Indian Ocean', 'océan Indien')], [
        ['la Martinique', 0], ['la Guyane', 1], ['La Réunion', 2], ['Mayotte', 2], ['la Guadeloupe', 0],
      ]),
      q('Quel département français a une frontière avec le Brésil ?', ['La Guyane', 'La Martinique', 'La Réunion', 'Les Alpes-Maritimes'], 'It is France’s longest land border.', 'C’est la plus longue frontière terrestre de la France.'),
      tip(b('Regions and their capitals', 'Les régions et leur chef-lieu'), b('Three that come up often: **Bretagne**, Rennes; **Auvergne-Rhône-Alpes**, Lyon; **Provence-Alpes-Côte d’Azur**, Marseille. Then add **your own region**: you may be asked about it at the naturalisation interview too.', 'Trois exemples fréquents : **Bretagne**, Rennes ; **Auvergne-Rhône-Alpes**, Lyon ; **Provence-Alpes-Côte d’Azur**, Marseille. Ajoutez **votre propre région** : on peut aussi vous en parler à l’entretien de naturalisation.')),
      gap(P.completeText, 'La Seine traverse ___. Le mont Blanc est dans les ___. La Réunion est une île de l’océan ___.', ['Paris', 'Alpes', 'Indien'], { tr: 'The Seine flows through Paris. Mont Blanc is in the Alps. La Réunion is an island in the Indian Ocean.', choices: [['Paris', 'Lyon', 'Bordeaux'], ['Alpes', 'Pyrénées', 'Vosges'], ['Indien', 'Atlantique', 'Pacifique']] }),
    ],
    [
      b('18 regions, 101 départements, about 69 million people.', '18 régions, 101 départements, environ 69 millions d’habitants.'),
      b('Alps: Italy. Pyrenees: Spain.', 'Alpes : Italie. Pyrénées : Espagne.'),
      b('Guadeloupe, Martinique, Guyane, La Réunion, Mayotte.', 'Guadeloupe, Martinique, Guyane, La Réunion, Mayotte.'),
    ],
    [['un fleuve', b('a river that reaches the sea', 'cours d’eau qui va jusqu’à la mer')], ['le chef-lieu', b('the administrative capital', 'ville principale d’une région ou d’un département')], ['la métropole', b('mainland France', 'la partie européenne de la France')], ['une frontière', b('a border', 'ligne entre deux pays')]],
  ),

  lesson(C, 3, ['culture-monuments-holidays', 'culture-monuments-fetes'],
    b('Culture, monuments and holidays', 'Culture, monuments et fêtes'),
    b('The names, places and days that everybody in France knows.', 'Les noms, les lieux et les jours que tout le monde connaît en France.'),
    [b('Link an artist to a work', 'Relier un artiste à une œuvre'), b('Recognise seven famous places', 'Reconnaître sept lieux célèbres'), b('Explain the public holidays', 'Expliquer les jours fériés')],
    13,
    [
      card(b('Writers and thinkers', 'Écrivains et penseurs'), b('The question is nearly always the same: « Qui était… ? » One job and one work are enough.', 'La question est presque toujours la même : « Qui était… ? » Un métier et une œuvre suffisent.'), {
        table: {
          head: [b('Name', 'Nom'), b('Who?', 'Qui ?')],
          rows: [
            ['Molière', b('playwright and actor, 17th century: « L’Avare »', 'auteur de théâtre et comédien, XVIIe siècle : « L’Avare »')],
            ['Jean de La Fontaine', b('poet, author of the « Fables »', 'poète, auteur des « Fables »')],
            ['Victor Hugo', b('writer: « Les Misérables »', 'écrivain : « Les Misérables »')],
            ['George Sand', b('a woman novelist, 19th century', 'romancière, XIXe siècle')],
            ['Simone de Beauvoir', b('philosopher, defended women’s rights', 'philosophe, a défendu les droits des femmes')],
            ['Albert Camus', b('writer, Nobel Prize: « L’Étranger »', 'écrivain, prix Nobel : « L’Étranger »')],
          ],
        },
      }),
      trap(b('George Sand was a woman', 'George Sand était une femme'), b('Her real name was Aurore Dupin. She chose a man’s first name to publish more freely. It is a classic exam question.', 'Elle s’appelait Aurore Dupin. Elle a choisi un prénom d’homme pour publier plus librement. C’est une question classique.')),
      card(b('Artists and scientists', 'Artistes et scientifiques'), b('Again, one job and one work.', 'Là encore, un métier et une œuvre.'), {
        table: {
          head: [b('Name', 'Nom'), b('Who?', 'Qui ?')],
          rows: [
            ['Claude Monet', b('painter: « Les Nymphéas »', 'peintre : « Les Nymphéas »')],
            ['Eugène Delacroix', b('painter: « La Liberté guidant le peuple »', 'peintre : « La Liberté guidant le peuple »')],
            ['Auguste Rodin', b('sculptor: « Le Penseur »', 'sculpteur : « Le Penseur »')],
            ['Marie Curie', b('scientist born in Poland, two Nobel Prizes', 'scientifique née en Pologne, deux prix Nobel')],
            ['Édith Piaf', b('singer: « La Vie en rose »', 'chanteuse : « La Vie en rose »')],
            ['Joséphine Baker', b('artist born in the United States, member of the Resistance', 'artiste née aux États-Unis, résistante')],
          ],
        },
      }),
      pairs(b('Match each person with their job.', 'Associez chaque personne à son métier.'), [['Molière', 'auteur de théâtre'], ['Claude Monet', 'peintre'], ['Auguste Rodin', 'sculpteur'], ['Marie Curie', 'scientifique'], ['Édith Piaf', 'chanteuse']], true),
      card(b('Places everybody knows', 'Des lieux que tout le monde connaît'), b('They are all part of the country’s heritage: **le patrimoine**.', 'Tous ces lieux font partie du **patrimoine** du pays.'), {
        points: [
          b('**The Eiffel Tower**, built for the Exposition universelle of 1889.', '**La tour Eiffel**, construite pour l’Exposition universelle de 1889.'),
          b('**The Louvre**, a museum in Paris, home of the Mona Lisa (la Joconde).', '**Le Louvre**, musée de Paris où se trouve la Joconde.'),
          b('**Notre-Dame de Paris**, a cathedral damaged by fire in 2019 and reopened in 2024.', '**Notre-Dame de Paris**, cathédrale abîmée par un incendie en 2019 et rouverte en 2024.'),
          b('**Versailles**, the palace of Louis XIV.', '**Versailles**, le château de Louis XIV.'),
          b('**Mont-Saint-Michel**, an abbey on an island in Normandy.', '**Le Mont-Saint-Michel**, une abbaye sur une île en Normandie.'),
          b('**Lascaux**, a cave with prehistoric paintings.', '**Lascaux**, une grotte avec des peintures préhistoriques.'),
          b('**Reims**, the cathedral where kings were crowned.', '**Reims**, la cathédrale où les rois étaient couronnés.'),
        ],
      }),
      q('Dans quel musée se trouve la Joconde ?', ['Le musée du Louvre', 'Le musée d’Orsay', 'Le château de Versailles', 'Le musée Rodin'], 'La Joconde is the French name of the Mona Lisa, by Leonardo da Vinci.', 'La Joconde est un tableau de Léonard de Vinci.'),
      card(b('Four public holidays to know', 'Quatre jours fériés à connaître'), b('On these days, most people do not work.', 'Ces jours-là, la plupart des gens ne travaillent pas.'), {
        table: {
          head: [b('Day', 'Jour'), b('Why?', 'Pourquoi ?')],
          rows: [
            ['le 1er mai', b('Labour Day: people give a sprig of muguet (lily of the valley)', 'la fête du Travail : on offre du muguet')],
            ['le 8 mai', b('victory of 1945', 'la victoire de 1945')],
            ['le 14 juillet', b('the national day', 'la fête nationale')],
            ['le 11 novembre', b('armistice of 1918', 'l’armistice de 1918')],
          ],
        },
      }),
      doc({ look: 'notice', title: b('Poster in a museum', 'Affiche dans un musée'), text: 'JOURNÉES EUROPÉENNES DU PATRIMOINE\n\nLe troisième week-end de septembre\nEntrée gratuite pour tous\n\nVisitez les châteaux, les musées, les mairies, les théâtres et même le palais de l’Élysée !' },
        b('What is special about this weekend?', 'Qu’est-ce qui est spécial ce week-end-là ?'), [
          b('Visits are free in many places', 'De nombreuses visites sont gratuites'),
          b('All museums are closed', 'Tous les musées de France sont fermés'),
          b('Only children can come in', 'Seuls les enfants peuvent entrer'),
          b('People celebrate the national day', 'On célèbre la fête nationale'),
        ], { explain: b('Many national museums are also free on the first Sunday of the month.', 'Beaucoup de musées nationaux sont aussi gratuits le premier dimanche du mois.') }),
      gap(P.complete, 'La tour Eiffel a été construite pour l’Exposition universelle de ___. Le 1er mai, c’est la fête du ___.', ['1889', 'Travail'], { choices: [['1889', '1789', '1918'], ['Travail', 'Drapeau', 'Patrimoine']] }),
      say('Mon monument préféré, c’est le Mont-Saint-Michel, parce que je l’ai visité avec mes enfants.', 'My favourite monument is Mont-Saint-Michel, because I visited it with my children.', { tip: b('Say it again with your own monument and your own reason: useful for the interview.', 'Répétez avec votre monument et votre raison : utile pour l’entretien.') }),
    ],
    [
      b('One name = one job + one work.', 'Un nom = un métier + une œuvre.'),
      b('George Sand is a woman. Marie Curie won two Nobel Prizes.', 'George Sand est une femme. Marie Curie a reçu deux prix Nobel.'),
      b('8 May 1945, 11 November 1918: do not mix them up.', '8 mai 1945, 11 novembre 1918 : ne les confondez pas.'),
    ],
    [['le patrimoine', b('heritage', 'richesses culturelles et historiques d’un pays')], ['une œuvre', b('a work (of art)', 'livre, tableau, sculpture…')], ['un jour férié', b('a public holiday', 'jour où la plupart des gens ne travaillent pas')], ['couronner', b('to crown', 'faire roi ou reine')]],
  ),
];
