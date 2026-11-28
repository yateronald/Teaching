import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, culture, doc, flash, gap, lesson, mc, ord, pairs, sort, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Climate, urban planning, and energy transition dominate French local and national reporting. Practise reading accessible press articles on cool-city tree canopies, heatwave water alerts, renewable grids, and energy sobriety.',
    'Climat, aménagement urbain et transition énergétique occupent une place centrale dans la presse francophone. Entraînez-vous à lire des articles sur les îlots de fraîcheur, les restrictions d’eau, les énergies renouvelables et la sobriété énergétique.',
  ),
  outcomes: [
    b('Follow French urban-planning articles on greening streets, bike lanes, and trams', 'Comprendre les articles sur la végétalisation, les pistes cyclables et le tramway'),
    b('Read drought and heatwave bulletins including water-table levels and usage bans', 'Décoder les bulletins canicule et sécheresse, nappes phréatiques et restrictions'),
    b('Understand energy transition reporting on renewables, grids, and home insulation', 'Lire les articles sur le mix électrique, les renouvelables et la rénovation thermique'),
    b('Write a clear B1 press summary connecting a local climate problem and solution', 'Rédiger un court résumé B1 reliant un problème climatique local et une solution'),
  ],
};

const URBAN_DOC: Doc = {
  look: 'article',
  title: b('Urban news – Cooling city centres', 'Actualité locale – Rafraîchir les centres-villes'),
  text: 'À Lyon comme à Bordeaux, plusieurs municipalités transforment d’anciens parkings minéraux en places plantées d’arbres. L’objectif est double : limiter les îlots de chaleur en été et faciliter les déplacements doux.\n\nRue Garibaldi, une voie jusque-là réservée aux voitures laisse désormais place à une piste cyclable protégée et à des bandes de pleine terre. Selon les relevés municipaux, l’ombre de la canopée abaisse la température ressentie de 3 à 4 °C lors des journées caniculaires, tout en favorisant la fréquentation des commerces de proximité.',
};

const WATER_DOC: Doc = {
  look: 'notice',
  title: b('Prefecture bulletin – Drought alert', 'Communiqué préfectoral – Vigilance sécheresse'),
  text: 'ARRÊTÉ SÉCHERESSE – NIVEAU ALERTE RENFORCÉE\n\nEn raison d’un déficit de pluie prolongé, le niveau des nappes phréatiques reste inférieur aux normales de saison dans le bassin de la Loire.\n\nÀ compter de lundi, il est interdit d’arroser les pelouses, de laver les voitures à domicile et de remplir les piscines privées. L’arrosage des potagers reste autorisé uniquement de 20 h à 8 h afin de limiter l’évaporation. Les usages prioritaires (eau potable, santé, sécurité) ne sont pas concernés.',
};

const ENERGY_DOC: Doc = {
  look: 'article',
  title: b('Energy – Renewables & sobriety', 'Énergie – Réseaux et sobriété'),
  text: 'L’hiver dernier, la baisse de consommation électrique des ménages et des entreprises — appelée « sobriété énergétique » — a soulagé le réseau aux heures de pointe. Mais pour sortir durablement des énergies fossiles, les experts rappellent deux priorités.\n\nD’abord, accélérer la rénovation thermique des logements mal isolés, souvent appelés « passoires thermiques ». Ensuite, adapter le réseau électrique pour mieux intégrer la production intermittente du solaire et de l’éolien, tout en évitant le gaspillage à la source.',
};

const C = 'rd-climate-energy-news';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['urban-transit-and-cool-cities', 'mobilites-urbaines-et-ilots-de-fraicheur'],
    b('Urban transit & cool cities', 'Mobilités urbaines et îlots de fraîcheur'),
    b('Read French city-desk articles on cooling concrete squares, bike lanes, and shade.', 'Lire des articles locaux sur la végétalisation des places, les pistes cyclables et l’ombre.'),
    [
      b('Understand urban climate vocabulary: îlot de chaleur, canopée, pleine terre', 'Maîtriser le lexique urbain : îlot de chaleur, canopée, pleine terre'),
      b('Recognise transport shifts like déplacements doux and voie réservée', 'Comprendre les termes de mobilité : déplacements doux et voie réservée'),
      b('Connect policy goals (objectif double) with measured local results', 'Relier l’objectif double d’un projet aux résultats mesurés sur place'),
    ],
    13,
    [
      card(
        b('French city-climate vocabulary', 'Le lexique climat des villes françaises'),
        b(
          'French local newspapers cover urban cooling using concrete terms: an **îlot de chaleur** (urban heat island, caused by dark asphalt), **végétaliser / planter en pleine terre** (planting directly in soil rather than pots), **la canopée** (tree canopy), and **les déplacements doux** (active transit: walking, cycling).',
          'La presse locale traite du climat urbain avec des mots très concrets : un **îlot de chaleur** (zone très chaude à cause du béton), **planter en pleine terre** (directement dans le sol), **la canopée** (couverture des arbres) et **les déplacements doux** (marche, vélo).',
        ),
        {
          ex: [
            ['La mairie transforme un parking minéral en square ombragé.', 'The town hall turns a concrete car park into a shaded square.'],
            ['La température ressentie baisse grâce aux arbres.', 'The feels-like temperature drops thanks to the trees.'],
            ['Les déplacements doux gagnent du terrain en centre-ville.', 'Active mobility is gaining ground downtown.'],
          ],
        },
      ),
      doc(
        URBAN_DOC,
        b('What replaced a car lane on Rue Garibaldi?', 'Qu’est-ce qui a remplacé une voie de voiture rue Garibaldi ?'),
        [
          b('A protected bike lane and strips of planted soil', 'Une piste cyclable protégée et des bandes de pleine terre'),
          b('An underground concrete parking garage', 'Un grand parking souterrain en béton'),
          b('A new motorway exit toward Bordeaux', 'Une nouvelle bretelle vers Bordeaux'),
          b('An open-air market reserved for delivery trucks', 'Un marché réservé aux camions de livraison'),
        ],
        {
          explain: b('The article reports: « laisse désormais place à une piste cyclable protégée et à des bandes de pleine terre ».', 'La rue laisse place à une piste cyclable protégée et à des bandes de pleine terre.'),
        },
      ),
      doc(
        URBAN_DOC,
        b('Besides cooling streets by 3 to 4 °C, what local benefit did the city measure?', 'En plus de baisser la température de 3 à 4 °C, quel autre effet positif a été observé ?'),
        [
          b('Higher footfall for local neighbourhood shops', 'Une hausse de la fréquentation des commerces de proximité'),
          b('Faster car speeds through the city centre', 'Une circulation automobile plus rapide en centre-ville'),
          b('Lower water needs for summer fountains', 'Moins d’eau nécessaire pour les fontaines en été'),
          b('Fewer cyclists during weekend mornings', 'Moins de cyclistes les matins de week-end'),
        ],
        {
          explain: b('The final phrase states: « tout en favorisant la fréquentation des commerces de proximité ».', 'La fin précise que cela favorise la fréquentation des commerces de proximité.'),
        },
      ),
      flash(
        b('Cool-city press words', 'Mots de la ville verte'),
        [
          ['un îlot de chaleur', b('urban heat island', 'zone urbaine qui accumule la chaleur')],
          ['la canopée', b('tree canopy', 'couverture feuillue des arbres')],
          ['en pleine terre', b('planted directly in natural soil', 'planté dans le sol et non en bac')],
          ['les déplacements doux', b('walking, cycling, active mobility', 'marche et vélo non polluants')],
          ['commerces de proximité', b('local neighbourhood shops', 'petites boutiques du quartier')],
        ],
      ),
      pairs(
        P.match,
        [
          ['un parking minéral', b('a paved / concrete car park', 'parking sans végétation')],
          ['température ressentie', b('feels-like temperature', 'chaleur perçue par le corps')],
          ['une voie réservée', b('a dedicated lane', 'couloir destiné à un usage précis')],
          ['l’objectif est double', b('there is a twofold goal', 'il y a deux buts complémentaires')],
        ],
      ),
      sort(
        b('Sort each phrase: Heat Problem or Urban Solution?', 'Classez chaque expression : problème climatique ou solution urbaine ?'),
        [b('Climate / heat problem', 'Problème de chaleur'), b('Urban solution', 'Solution d’aménagement')],
        [
          ['Îlot de chaleur urbain', 0],
          ['Parking entièrement minéral', 0],
          ['Journées caniculaires', 0],
          ['Piste cyclable protégée', 1],
          ['Ombre de la canopée', 1],
          ['Bandes de pleine terre', 1],
        ],
      ),
      gap(
        P.complete,
        'Planter en pleine ___ aide à réduire les ___ de chaleur en ville.',
        [['terre'], ['îlots']],
        {
          choices: [
            ['terre', 'voiture', 'ombre'],
            ['îlots', 'commerces', 'relevés'],
          ],
          explain: b('En pleine terre = directly in soil; îlots de chaleur = urban heat islands.', 'Planter en pleine terre permet de lutter contre les îlots de chaleur.'),
        },
      ),
      ord(
        P.order,
        'Les arbres abaissent la température ressentie dans la rue.',
        {
          tr: 'Trees lower the feels-like temperature in the street.',
          extra: ['parking'],
          explain: b('Les arbres + abaissent + la température ressentie + dans la rue.', 'Les arbres + abaissent + la température ressentie + dans la rue.'),
        },
      ),
    ],
    [
      b('îlot de chaleur = heat island; pleine terre = natural ground soil; canopée = tree canopy.', 'îlot de chaleur = zone surchauffée ; pleine terre = sol naturel ; canopée = couvert des arbres.'),
      b('déplacements doux covers cycling, walking, and low-impact urban travel.', 'déplacements doux regroupe vélo, marche et mobilités sans moteur.'),
      b('tout en + present participle (« tout en favorisant… ») adds a simultaneous positive effect.', 'tout en + participe présent ajoute un effet secondaire simultané.'),
    ],
    [
      ['un îlot de chaleur', b('urban heat island', 'zone très chaude en ville')],
      ['la canopée', b('tree canopy', 'ensemble des cimes d’arbres')],
      ['la pleine terre', b('natural unsealed soil', 'sol naturel perméable')],
      ['les déplacements doux', b('active mobility', 'marche et vélo')],
    ],
  ),

  lesson(
    C,
    2,
    ['heatwaves-drought-and-water-alerts', 'canicules-secheresse-et-alertes-eau'],
    b('Heatwaves, drought & water alerts', 'Canicules, sécheresse et alertes eau'),
    b('Decode prefectural drought decrees, groundwater warnings, and permitted watering hours.', 'Lire les arrêtés sécheresse, niveaux des nappes phréatiques et horaires d’arrosage autorisés.'),
    [
      b('Read official alert vocabulary: arrêté, nappe phréatique, déficit de pluie', 'Maîtriser le lexique des bulletins : arrêté, nappe phréatique, déficit'),
      b('Separate banned uses from time-restricted allowances (de 20 h à 8 h)', 'Distinguer usages interdits et tolérances horaires'),
      b('Recognise priority exemptions (eau potable, santé, sécurité)', 'Repérer les usages prioritaires non concernés par les coupures'),
    ],
    13,
    [
      card(
        b('How French drought decrees are structured', 'Lire un arrêté sécheresse'),
        b(
          'During dry summers, French prefectures issue an **arrêté sécheresse** with four alert tiers (*vigilance, alerte, alerte renforcée, crise*). Notices always explain the cause (**déficit de pluie**, low **nappes phréatiques**), then list **il est interdit de…** followed by exceptions (**reste autorisé uniquement…**).',
          'En été sec, les préfectures publient un **arrêté sécheresse** en quatre niveaux (*vigilance, alerte, alerte renforcée, crise*). Le texte donne d’abord la cause (**déficit de pluie**, **nappes phréatiques** basses), puis les interdictions (**il est interdit de…**) et exceptions (**reste autorisé uniquement…**).',
        ),
      ),
      doc(
        WATER_DOC,
        b('What can a resident still water, and at what hours?', 'Que peut-on encore arroser, et à quelles heures ?'),
        [
          b('Vegetable gardens only, between 8 p.m. and 8 a.m.', 'Les potagers uniquement, entre 20 h et 8 h'),
          b('Lawns and flowerbeds, anytime before noon', 'Les pelouses et fleurs, à toute heure avant midi'),
          b('Vegetable gardens all afternoon to cool the soil', 'Les potagers tout l’après-midi'),
          b('Nothing at all: all garden watering is banned 24/7', 'Rien du tout : tout arrosage est interdit 24 h/24'),
        ],
        {
          explain: b('The notice specifies: « L’arrosage des potagers reste autorisé uniquement de 20 h à 8 h afin de limiter l’évaporation. »', 'Le communiqué autorise l’arrosage des potagers uniquement la nuit, de 20 h à 8 h.'),
        },
      ),
      doc(
        WATER_DOC,
        b('Which of these activities is BANNED starting Monday?', 'Laquelle de ces actions est INTERDITE à compter de lundi ?'),
        [
          b('Washing your car in your driveway at home', 'Laver sa voiture chez soi à domicile'),
          b('Supplying drinking water to households', 'Distribuer l’eau potable aux habitants'),
          b('Using water in local hospitals and clinics', 'Utiliser l’eau dans les hôpitaux'),
          b('Fighting fires with municipal hydrants', 'Assurer la sécurité incendie'),
        ],
        {
          explain: b('Washing cars at home, watering lawns, and filling private pools are forbidden; drinking water, health, and safety remain protected.', 'Laver sa voiture à domicile est interdit, tandis que l’eau potable, la santé et la sécurité sont prioritaires.'),
        },
      ),
      flash(
        b('Drought & water vocabulary', 'Vocabulaire de la sécheresse'),
        [
          ['la sécheresse', b('drought', 'manque prolongé d’eau et de pluie')],
          ['la canicule', b('severe heatwave', 'forte chaleur durable jour et nuit')],
          ['la nappe phréatique', b('underground water table / aquifer', 'réserve d’eau souterraine')],
          ['la pelouse', b('lawn / grass', 'gazon d’un jardin')],
          ['le potager', b('vegetable garden', 'jardin où l’on cultive des légumes')],
        ],
      ),
      sort(
        b('Sort each action under Monday’s reinforced drought alert.', 'Classez chaque usage selon l’arrêté d’alerte renforcée.'),
        [b('Prohibited (Interdit)', 'Interdit'), b('Allowed / Priority (Autorisé)', 'Autorisé ou prioritaire')],
        [
          ['Arroser la pelouse', 0],
          ['Remplir une piscine privée', 0],
          ['Laver sa voiture chez soi', 0],
          ['Arroser le potager à 21 h', 1],
          ['Usages liés à l’eau potable et à la santé', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['un déficit de pluie', b('a rainfall shortage', 'manque de précipitations')],
          ['à compter de lundi', b('starting Monday', 'à partir de lundi')],
          ['afin de limiter', b('in order to limit', 'dans le but de réduire')],
          ['les normales de saison', b('seasonal averages', 'niveaux habituels pour la période')],
        ],
      ),
      gap(
        P.complete,
        'En raison de la ___, le niveau des ___ phréatiques reste très bas.',
        [['sécheresse'], ['nappes']],
        {
          choices: [
            ['sécheresse', 'pelouse', 'santé'],
            ['nappes', 'piscines', 'voitures'],
          ],
          explain: b('Drought = sécheresse; groundwater tables = nappes phréatiques.', 'À cause de la sécheresse, les nappes phréatiques restent basses.'),
        },
      ),
      ord(
        P.order,
        'Il est interdit de laver sa voiture à domicile.',
        {
          tr: 'It is forbidden to wash one’s car at home.',
          extra: ['potager'],
          explain: b('Il est interdit de + infinitive (laver) + sa voiture à domicile.', 'Il est interdit de + infinitif (laver) + sa voiture à domicile.'),
        },
      ),
    ],
    [
      b('nappe phréatique = groundwater aquifer; déficit de pluie = rainfall deficit.', 'nappe phréatique = réserve souterraine ; déficit de pluie = manque de pluie.'),
      b('Notice the contrast between pelouse (lawn, banned) and potager (veg patch, night hours only).', 'Distinguez pelouse (interdite) et potager (autorisé de 20 h à 8 h).'),
      b('en raison de = due to; afin de = in order to; ne sont pas concernés = exempt.', 'en raison de = à cause de ; afin de = pour ; ne sont pas concernés = hors restriction.'),
    ],
    [
      ['la sécheresse', b('drought', 'longue période sans pluie')],
      ['la nappe phréatique', b('groundwater table', 'eau souterraine')],
      ['le potager', b('vegetable garden', 'coin de jardin pour légumes')],
      ['en raison de', b('because of / due to', 'à cause de')],
    ],
  ),

  lesson(
    C,
    3,
    ['renewables-grids-and-energy-sobriety', 'renouvelables-reseaux-et-sobriete'],
    b('Renewables, grids & energy sobriety', 'Renouvelables, réseaux et sobriété'),
    b('Read French press explainers on energy sobriety, poorly insulated homes, and wind/solar grids.', 'Lire les articles sur la sobriété énergétique, les passoires thermiques et les réseaux renouvelables.'),
    [
      b('Understand French policy terms: sobriété énergétique and passoire thermique', 'Comprendre les expressions clés : sobriété énergétique et passoire thermique'),
      b('Follow why grid flexibility matters for wind (éolien) and solar (solaire)', 'Saisir l’enjeu de l’intermittence du solaire et de l’éolien pour le réseau'),
      b('Write a B1 summary linking climate pressures and local or energy solutions', 'Rédiger un résumé B1 reliant pression climatique et solutions concrètes'),
    ],
    13,
    [
      culture(
        b('Sobriété & passoire thermique in French news', 'Sobriété et passoire thermique dans le débat'),
        b(
          'Two phrases appear constantly in French climate journalism: **la sobriété énergétique** (cutting avoidable energy waste through collective habits and better design, not deprivation) and **une passoire thermique** (literally “thermal colander”—a poorly insulated flat leaking heat in winter and overheating in summer).',
          'Deux expressions reviennent sans cesse dans les médias : **la sobriété énergétique** (réduire les consommations évitables par l’organisation et le bon sens) et **une passoire thermique** (un logement mal isolé où la chaleur s’échappe en hiver et entre trop en été).',
        ),
      ),
      doc(
        ENERGY_DOC,
        b('How did « sobriété énergétique » help the power grid last winter?', 'Comment la « sobriété énergétique » a-t-elle aidé le réseau l’hiver dernier ?'),
        [
          b('Lower demand from homes and businesses eased peak-hour pressure.', 'La baisse de consommation des ménages et entreprises a soulagé les heures de pointe.'),
          b('Every household switched off electricity permanently at night.', 'Tous les foyers ont coupé l’électricité toute la nuit.'),
          b('Solar panels produced twice as much power in January.', 'Les panneaux solaires ont doublé leur production en janvier.'),
          b('Old poorly insulated flats stopped using any heating.', 'Les logements mal isolés ont cessé d’utiliser le chauffage.'),
        ],
        {
          explain: b('The text states: « la baisse de consommation électrique des ménages et des entreprises… a soulagé le réseau aux heures de pointe ».', 'La sobriété a réduit la demande aux heures de pointe et soulagé le réseau.'),
        },
      ),
      doc(
        ENERGY_DOC,
        b('Which two priorities do experts highlight to move away from fossil fuels?', 'Quelles deux priorités les experts citent-ils pour sortir des énergies fossiles ?'),
        [
          b('Insulating leaky homes and adapting the grid for solar and wind', 'La rénovation thermique des logements et l’adaptation du réseau au solaire et à l’éolien'),
          b('Building more fossil-fuel plants and expanding car parks', 'Construire plus de centrales fossiles et élargir les parkings'),
          b('Banning home thermostats and disconnecting wind farms', 'Interdire les thermostats et débrancher les éoliennes'),
          b('Selling electric cars without upgrading power lines', 'Vendre des voitures électriques sans toucher au réseau'),
        ],
        {
          explain: b('« D’abord, accélérer la rénovation thermique… Ensuite, adapter le réseau électrique pour… le solaire et l’éolien. »', 'Le second paragraphe structure les deux priorités avec D’abord et Ensuite.'),
        },
      ),
      flash(
        b('Energy transition terms', 'Lexique de la transition'),
        [
          ['la sobriété énergétique', b('energy sobriety / cutting waste', 'réduction volontaire du gaspillage')],
          ['une passoire thermique', b('poorly insulated building', 'logement très mal isolé')],
          ['les heures de pointe', b('peak demand hours', 'moments de plus forte consommation')],
          ['l’éolien (m.)', b('wind power', 'électricité produite par le vent')],
          ['intermittent', b('intermittent / variable', 'qui varie selon le soleil ou le vent')],
        ],
      ),
      pairs(
        P.match,
        [
          ['rénovation thermique', b('thermal / insulation upgrade', 'travaux d’isolation du bâtiment')],
          ['énergies fossiles', b('fossil fuels', 'pétrole, gaz et charbon')],
          ['soulager le réseau', b('to ease strain on the grid', 'réduire la tension électrique')],
          ['à la source', b('at the source', 'dès le point de départ')],
        ],
      ),
      gap(
        P.complete,
        'Pour rénover les ___ thermiques et soutenir le réseau aux heures de ___, il faut isoler les logements.',
        [['passoires'], ['pointe']],
        {
          choices: [
            ['passoires', 'centrales', 'sources'],
            ['pointe', 'pluie', 'terre'],
          ],
          explain: b('Passoires thermiques = poorly insulated buildings; heures de pointe = peak hours.', 'Les passoires thermiques doivent être isolées pour soulager le réseau aux heures de pointe.'),
        },
      ),
      mc(
        P.best,
        [
          'elle varie selon la météo et l’heure de la journée',
          'elle coûte toujours zéro euro à produire',
          'elle fonctionne uniquement dans les logements neufs',
          'elle supprime automatiquement toutes les heures de pointe',
        ],
        {
          fr: 'Pourquoi l’article qualifie-t-il la production solaire et éolienne d’« intermittente » ?',
          explain: b('Wind and solar output fluctuate with weather and daylight, requiring grid adaptation.', 'La production solaire et éolienne dépend du vent et de l’ensoleillement, d’où son intermittence.'),
        },
      ),
      write(
        b('Summarise a climate & energy solution', 'Résumez une solution climat et énergie'),
        b('Write 40–65 words summarising one urban climate or energy challenge in France and two concrete solutions mentioned in this course (such as canopy shade, water limits, insulation, or grid sobriety).', 'Écrivez 40 à 65 mots pour résumer un défi climatique ou énergétique en France et deux solutions concrètes vues dans ce cours (canopée, gestion de l’eau, rénovation thermique, sobriété).'),
        40,
        65,
        [
          b('Identify a clear climate or energy challenge', 'Nommer un défi précis (canicule, sécheresse, consommation)'),
          b('Cite two concrete solutions using French terms', 'Citer deux solutions concrètes avec le lexique français'),
          b('Link cause and solution clearly (afin de, grâce à, d’abord / ensuite)', 'Relier cause et solution avec des connecteurs clairs'),
        ],
        'Face aux canicules et aux pics de consommation, les villes et l’État combinent deux actions. D’abord, planter des arbres en pleine terre rafraîchit les rues grâce à la canopée. Ensuite, isoler les passoires thermiques et adopter la sobriété énergétique protège le réseau électrique tout l’année.',
      ),
    ],
    [
      b('passoire thermique = poorly insulated flat; rénovation thermique = insulation retrofit.', 'passoire thermique = logement mal isolé ; rénovation thermique = travaux d’isolation.'),
      b('heures de pointe = peak hours; intermittent = weather-dependent output.', 'heures de pointe = pics de demande ; intermittent = variable selon la météo.'),
      b('D’abord… Ensuite… tout en… cleanly organises policy explanations in French press.', 'D’abord… Ensuite… tout en… structure clairement les articles explicatifs.'),
    ],
    [
      ['la sobriété énergétique', b('energy sobriety', 'usage modéré et sans gaspillage')],
      ['la passoire thermique', b('energy-leaking building', 'logement mal isolé')],
      ['les heures de pointe', b('peak hours', 'créneaux de demande maximale')],
      ['l’éolien', b('wind energy', 'énergie produite par le vent')],
    ],
  ),
];

export default lessons;
