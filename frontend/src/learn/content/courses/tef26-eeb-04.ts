import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Urban ecology prompts ask candidates to weigh pedestrian zones, transit funding, local retail vitality, and climate targets persuasively. Designed for B2 learners, this course structures non-overlapping urban arguments, counters shopkeeper and accessibility objections without dismissing commuters, and guides two complete 205-260 word reader letters.',
    'Les sujets d’écologie urbaine demandent de concilier zones piétonnes, transports en commun, commerces de proximité et objectifs climatiques. Conçu pour le niveau B2, ce cours structure des arguments complémentaires sur la ville, répond sans mépris aux inquiétudes des commerçants et navetteurs et guide deux lettres complètes de 205 à 260 mots.',
  ),
  outcomes: [
    b('Separate urban arguments cleanly across public health, retail footfall, and climate resilience', 'Distinguer trois angles urbains : santé publique, vitalité des commerces et îlots de fraîcheur'),
    b('Address accessibility, early deliveries, and suburban commuter constraints fairly in B2 concessions', 'Intégrer accessibilité, livraisons et contraintes des banlieues dans des concessions B2 justes'),
    b('Contrast sudden blanket bans with phased transit investments and targeted exemptions', 'Opposer les interdictions brutales aux transitions par étapes, parcs relais et dérogations ciblées'),
    b('Produce polished 205-260 word B2 letters on car-free centres and urban congestion tolls', 'Rédiger deux lettres B2 soignées (205-260 mots) sur les centres sans voiture et le péage urbain'),
  ],
};

const PROMPT_CAR_FREE: Doc = {
  look: 'article',
  title: b('Courrier des lecteurs - Mobilité et écologie', 'Courrier des lecteurs - Mobilité et écologie'),
  text: 'Extrait d’un article récent : « Pour réduire la pollution et apaiser l’espace public, la mairie devrait interdire complètement toute voiture particulière dans le centre-ville dès l’an prochain. »\nÉcrivez au journal pour exposer votre point de vue argumenté (200 mots minimum, trois arguments et une réfutation).',
};

const PROMPT_PEAGE: Doc = {
  look: 'article',
  title: b('Courrier des lecteurs - Transports et justice sociale', 'Courrier des lecteurs - Transports et justice sociale'),
  text: 'Extrait d’un article récent : « Pour décourager la voiture individuelle et financer les transports en commun, la métropole doit instaurer dès l’automne un péage urbain payant pour chaque automobiliste entrant dans le centre. »\nÉcrivez au journal pour défendre votre avis nuancé (200 mots minimum, trois arguments et une concession).',
};

const C = 'tef26-eeb-04';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eeb-04-l1-urban-ecology-angles', 'tef26-eeb-04-l1-angles-ecologie-urbaine'],
    b('Three civic angles on car-free cities', 'Villes sans voiture : trois axes et lexique'),
    b('Structure urban climate debates around air quality, local retail vitality, and green space.', 'Structurer les débats de ville écologique autour de l’air, des commerces locaux et de la végétalisation.'),
    [
      b('Master B2 urban-planning vocabulary (piétonnisation, parcs relais, îlots de fraîcheur, riverains)', 'Maîtriser le lexique B2 de la ville durable (piétonnisation, parcs relais, riverains, îlots de fraîcheur)'),
      b('Separate health, local commerce, and urban cooling so arguments never overlap', 'Séparer qualité de l’air, vitalité des commerces et adaptation aux canicules sans redite'),
      b('Open a city-policy reader letter with a measured, civic B2 stance', 'Lancer une lettre sur l’écologie urbaine avec une thèse B2 équilibrée'),
    ],
    12,
    [
      exam(
        b('Why urban green policy rewards nuanced B2 thinking', 'Pourquoi l’écologie urbaine valorise la nuance B2'),
        b(
          'TEF prompts on **car-free centres, congestion tolls, or green taxes** specifically test whether you can hold **two truths at once**: climate action is urgent, *and* sudden rules without alternatives hurt rural workers, disabled residents, or small deliveries. Purely black-and-white essays rarely pass B2.',
          'Les sujets du TEF sur **les centres sans voiture, le péage urbain ou les taxes écologiques** vérifient si vous savez tenir **deux réalités ensemble** : l’urgence climatique est réelle, *mais* une règle brutale sans solution de rechange pénalise les personnes fragiles ou mal desservies. Les copies tout en noir et blanc peinent à décrocher B2.',
        ),
      ),
      card(
        b('Splitting urban ecology into three distinct pillars', 'Découper la ville écologique en trois axes distincts'),
        b(
          'Avoid repeating *« il y aura moins de pollution »* across every paragraph. Use three genuinely distinct lenses:\n1. **Public health & safety**: *la qualité de l’air*, *le bruit nocturne*, *la sécurité des écoliers et cyclistes*.\n2. **Local economy & footfall**: *la fréquentation des commerces*, *flâner devant les vitrines*.\n3. **Climate resilience**: *planter des arbres*, *rafraîchir les îlots urbains lors des canicules*.',
          'Évitez de répéter *« il y aura moins de pollution »* dans trois paragraphes. Appuyez-vous sur trois angles distincts :\n1. **Santé et sécurité** : *la qualité de l’air*, *le bruit nocturne*, *la sécurité des écoliers et cyclistes*.\n2. **Dynamisme des commerces** : *la fréquentation des trottoirs élargis*, *flâner devant les vitrines*.\n3. **Résilience climatique** : *planter des arbres*, *rafraîchir les quartiers lors des canicules*.',
        ),
      ),
      flash(
        b('Essential B2 urban mobility & ecology lexis', 'Lexique B2 : mobilité urbaine et écologie'),
        [
          ['la piétonnisation', b('pedestrianisation', 'transformation d’une rue en zone réservée aux piétons')],
          ['les riverains', b('local street residents', 'habitants qui vivent le long d’une rue ou d’un quartier')],
          ['un parc relais', b('a park-and-ride hub', 'parking en périphérie relié au métro ou au tramway')],
          ['les commerces de proximité', b('local neighbourhood shops', 'boulangeries, librairies et boutiques de quartier')],
          ['une artère encombrée', b('a congested main street', 'grande rue bloquée par la circulation')],
          ['les personnes à mobilité réduite', b('people with reduced mobility', 'personnes handicapées, âgées ou à déplacement difficile')],
        ],
      ),
      doc(
        PROMPT_CAR_FREE,
        b('Which opening sets the most convincing B2 frame for PROMPT_CAR_FREE?', 'Quelle ouverture installe le cadre B2 le plus convaincant face au sujet sur le centre-ville ?'),
        [
          b('Madame, Monsieur, Votre récent article proposant d’interdire toute voiture particulière dans le centre-ville dès l’an prochain aborde une priorité environnementale légitime. Toutefois, une fermeture brutale sans aménagements préalables risquerait de paralyser certains quartiers et de diviser les habitants.', 'Madame, Monsieur, Votre récent article proposant d’interdire toute voiture particulière dans le centre-ville dès l’an prochain aborde une priorité environnementale légitime. Toutefois, une fermeture brutale sans aménagements préalables risquerait de paralyser certains quartiers et de diviser les habitants.'),
          b('Madame, Monsieur, Pour réduire la pollution et apaiser l’espace public, la mairie doit fermer toutes les rues aux voitures dès l’an prochain sans exception.', 'Madame, Monsieur, Pour réduire la pollution et apaiser l’espace public, la mairie doit fermer toutes les rues aux voitures dès l’an prochain sans exception.'),
          b('Bonjour, les voitures font beaucoup de fumée et moi je préfère marcher à pied quand il fait beau en ville.', 'Bonjour, les voitures font beaucoup de fumée et moi je préfère marcher à pied quand il fait beau en ville.'),
          b('Depuis longtemps, la nature est en danger à cause des voitures et les maires doivent faire quelque chose.', 'Depuis longtemps, la nature est en danger à cause des voitures et les maires doivent faire quelque chose.'),
        ],
        {
          explain: b('Recognises the environmental priority, avoids prompt copy-paste, and announces a phased-transition nuance.', 'Reconnaît la priorité écologique sans recopier le texte, puis pose une réserve lucide sur la fermeture brutale.'),
        },
      ),
      pairs(
        P.match,
        [
          ['des aménagements préalables', b('preparatory infrastructure / setups', 'équipements installés avant d’appliquer une règle')],
          ['flâner devant les vitrines', b('to stroll past shop windows', 'regarder tranquillement les boutiques à pied')],
          ['une canicule', b('a heatwave', 'épisode prolongé de chaleur intense')],
          ['des dérogations ciblées', b('targeted exemptions', 'autorisations spéciales limitées à certains besoins')],
        ],
      ),
      sort(
        b('Sort each argument into Health & Safety, Local Commerce, or Climate Resilience.', 'Classez chaque argument : santé et sécurité, commerces locaux ou résilience climatique.'),
        [b('Health & safety', 'Santé et sécurité'), b('Local commerce', 'Commerces locaux'), b('Climate resilience', 'Résilience climatique')],
        [
          ['La piétonnisation estivale réduit nettement le bruit nocturne et rend les trajets scolaires plus sûrs.', 0],
          ['Des trottoirs élargis incitent les passants à s’arrêter devant les boulangeries et librairies.', 1],
          ['Remplacer le bitume par des arbres aide à rafraîchir les îlots urbains durant les canicules.', 2],
          ['Respirer un air moins chargé en particules fines diminue les risques respiratoires des riverains.', 0],
          ['Transformer une artère en promenade animée attire souvent de nouveaux clients le week-end.', 1],
        ],
      ),
      gap(
        P.completeText,
        'En premier lieu, des zones ___ favorisent la qualité de l’air et la santé des ___. Dans le quartier Saint-Roch à Québec, la ___ estivale a déjà réduit le bruit nocturne tout en protégeant les écoliers.',
        [['apaisées'], ['riverains'], ['piétonnisation']],
        {
          choices: [
            ['apaisées', 'bruyantes', 'fermées'],
            ['riverains', 'touristes', 'camions'],
            ['piétonnisation', 'pollution', 'facturation'],
          ],
          explain: b('zones apaisées = calmer low-traffic zones; riverains = local street residents; piétonnisation = pedestrianisation.', 'Zones apaisées, santé des riverains et piétonnisation estivale.'),
        },
      ),
      ord(
        P.order,
        'Des trottoirs élargis permettent aux passants de flâner devant les vitrines.',
        {
          tr: b('Widened pavements allow passers-by to stroll past shop windows.', 'Des trottoirs élargis permettent aux passants de flâner devant les vitrines.'),
          extra: ['jamais'],
          explain: b('Des trottoirs élargis + permettent aux passants + de flâner devant les vitrines.', 'Argument économique précis défendant le commerce de quartier.'),
        },
      ),
      conj(
        'réduire',
        b('Present & conditional (reducing pollution and noise)', 'Présent et conditionnel (réduire bruit et pollution)'),
        [
          ['cette mesure', 'réduit'],
          ['nous', 'réduisons'],
          ['vous', 'réduisez'],
          ['des navettes', 'réduiraient'],
          ['ces zones', 'réduisent'],
        ],
        {
          given: [1, 3],
          explain: b('Réduire adds -s- before plural endings (nous réduisons, elles réduisent) and drops the e in conditional (réduiraient).', 'Au pluriel du présent, réduire prend un « s » (réduisons, réduisent) ; au conditionnel : réduiraient.'),
        },
      ),
      mc(
        P.best,
        [
          'En troisième lieu, libérer la chaussée permet de végétaliser les places afin de rafraîchir la ville durant les canicules.',
          'En troisième lieu, moins de voitures veut aussi dire moins de fumée dans l’air que l’on respire.',
          'Troisièmement, marcher fait faire du sport gratuit à tout le monde en été.',
          'Aussi, les gens n’auront plus besoin d’acheter de l’essence chère.',
        ],
        {
          fr: 'Quel troisième argument apporte un angle nouveau (non redondant avec l’air pur) ?',
          explain: b('Urban greening and heatwave cooling ("végétaliser les places", "canicules") adds an independent climate angle.', 'La végétalisation contre les îlots de chaleur apporte un angle climatique distinct de la qualité de l’air.'),
        },
      ),
    ],
    [
      b('Keep urban arguments distinct: air/safety, pedestrian retail vitality, and urban heatwave cooling.', 'Séparez vos axes : air et sécurité, commerces piétons, puis végétalisation contre les canicules.'),
      b('Use exact B2 terms: piétonnisation, riverains, parcs relais, artère encombrée, dérogations ciblées.', 'Employez le vocabulaire précis de la ville : piétonnisation, riverains, parcs relais, dérogations ciblées.'),
      b('Pair environmental urgency with phased planning rather than overnight blanket bans.', 'Alliez ambition climatique et mise en œuvre progressive avec des solutions d’accès.'),
    ],
    [
      ['une zone apaisée', b('a traffic-calmed zone', 'quartier où la circulation automobile est très réduite')],
      ['végétaliser', b('to add greenery / plant trees', 'planter arbres et espaces verts en ville')],
      ['un îlot urbain', b('a city block / heat island area', 'ensemble d’immeubles et rues d’un quartier')],
      ['une fermeture brutale', b('an abrupt closure', 'arrêt soudain sans phase de transition')],
      ['la fréquentation', b('footfall / visitor numbers', 'nombre de personnes qui visitent un lieu ou commerce')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eeb-04-l2-shops-accessibility-rebuttal', 'tef26-eeb-04-l2-commerces-accessibilite-refutation'],
    b('Shopkeepers, accessibility & smart exemptions', 'Commerçants, accessibilité et dérogations'),
    b('Handle the hardest urban counter-arguments fairly: disabled access, early deliveries, and rural commuters.', 'Répondre avec tact aux objections clés : mobilité réduite, livraisons matinales et habitants ruraux.'),
    [
      b('Validate real operational barriers for disabled residents, tradespeople, and rural workers', 'Reconnaître loyalement les contraintes des personnes à mobilité réduite, artisans et banlieusards'),
      b('Counter blanket criticisms with targeted exemptions, timed delivery windows, and park-and-ride hubs', 'Répondre par des créneaux de livraison, dérogations ciblées et parcs relais gratuits'),
      b('Avoid dismissing rural or suburban drivers as "selfish"', 'Éviter tout ton moralisateur envers les automobilistes contraints'),
    ],
    12,
    [
      tip(
        b('How to rebut urban accessibility objections with credibility', 'Répondre avec crédibilité aux objections d’accès en ville'),
        b(
          'Whenever you argue for green urban policies, two opponents sound strong:\n1. **Mobility & trades**: *« Et les personnes à mobilité réduite, les ambulances ou les plombiers ? »*\n   -> **Answer**: Pedestrian zones always allow **targeted exemptions** (*des dérogations ciblées*) and **morning delivery windows** (*créneaux matinaux pour les livreurs*).\n2. **Suburban / rural drivers**: *« Je travaille à 25 km sans aucun bus à 6 h ! »*\n   -> **Answer**: Pair restrictions with **free park-and-ride hubs** (*parcs relais gratuits en périphérie*) and **frequent shuttle lines**.',
          'Sur la ville sans voiture, deux objections paraissent très solides :\n1. **Mobilité réduite et artisans** : *« Comment font les personnes handicapées ou les livreurs ? »*\n   -> **Réponse** : Prévoir des *dérogations ciblées* (badge résident/artisan/PMR) et des *créneaux de livraison matinaux*.\n2. **Habitants de périphérie** : *« Je viens d’un village sans bus à 6 h du matin ! »*\n   -> **Réponse** : Déployer des *parcs relais gratuits* reliés au tramway et des *navettes fréquentes*.',
        ),
      ),
      trap(
        b('Avoid moralising against commuters', 'Évitez le ton moralisateur envers les automobilistes'),
        b(
          'Never write *« Les automobilistes sont égoïstes et doivent changer de vie tout de suite »*. Examiners penalise condescending generalizations. Acknowledge *« les habitants des communes rurales mal desservies par les autobus »* and propose infrastructure *before* penalties.',
          'N’écrivez jamais *« Les automobilistes sont égoïstes et paresseux »*. Un ton moralisateur nuit gravement au niveau B2. Montrez que vous comprenez les *« habitants des communes mal desservies »* avant de proposer des alternatives concrètes.',
        ),
      ),
      flash(
        b('B2 urban exemptions & transit alternatives', 'Dérogations ciblées et solutions de mobilité'),
        [
          ['des créneaux matinaux', b('morning delivery windows', 'heures tôt le matin réservées aux livraisons')],
          ['en périphérie', b('on the urban outskirts', 'à l’entrée de la ville hors hypercentre')],
          ['mal desservi par les bus', b('poorly served by buses', 'avec très peu ou pas de transports publics')],
          ['lever un obstacle concret', b('to remove a practical barrier', 'résoudre une difficulté matérielle précise')],
          ['une transition par étapes', b('a phased transition', 'mise en place progressive par quartiers ou horaires')],
        ],
      ),
      mc(
        P.best,
        [
          'Certes, fermer le centre pénaliserait sans aménagement les personnes à mobilité réduite et les livreurs ; toutefois, des dérogations ciblées et des créneaux matinaux lèveraient aisément ces obstacles.',
          'Les personnes qui habitent à la campagne n’ont qu’à déménager en ville si elles veulent faire leurs courses.',
          'Interdire toutes les voitures, même les véhicules médicaux et les camions de livraison, est la seule vraie écologie.',
          'De toute façon, personne n’a vraiment besoin d’aller dans le centre-ville avec des paquets lourds.',
        ],
        {
          fr: 'Quelle concession-réfutation répond avec justesse aux inquiétudes des commerçants et personnes vulnérables ?',
          explain: b('Accepts the real accessibility and delivery issue, then answers specifically with targeted exemptions and morning delivery slots.', 'Reconnaît le problème d’accès et de livraison puis y répond par des dérogations ciblées et des créneaux matinaux.'),
        },
      ),
      sort(
        b('Sort each policy tool into Rigid Blanket Rule or Balanced Urban Transition.', 'Classez chaque mesure : interdiction rigide sans nuance ou transition urbaine équilibrée.'),
        [b('Rigid blanket rule', 'Mesure rigide sans nuance'), b('Balanced urban transition', 'Transition urbaine équilibrée')],
        [
          ['Supprimer toute circulation du jour au lendemain sans ajouter de bus ni de parkings.', 0],
          ['Créer des parcs relais gratuits en périphérie reliés au centre par des navettes électriques.', 1],
          ['Maintenir un accès par badge pour les artisans, riverains et personnes à mobilité réduite.', 1],
          ['Refuser toute livraison commerciale même entre 6 h et 9 h du matin.', 0],
          ['Tester d’abord la piétonnisation le week-end avant d’élargir le périmètre.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Certes, supprimer brusquement tout accès routier ___ les personnes à mobilité réduite et les communes rurales mal ___. Il n’en demeure pas moins que des ___ ciblées lèveraient ces obstacles.',
        [['pénaliserait'], ['desservies'], ['dérogations']],
        {
          choices: [
            ['pénaliserait', 'aiderait', 'encouragerait'],
            ['desservies', 'construites', 'ouvertes'],
            ['dérogations', 'interdictions', 'amendes'],
          ],
          explain: b('pénaliserait = conditional; communes rurales (fem. pl.) -> desservies; dérogations ciblées = targeted exemptions.', 'Conditionnel « pénaliserait », accord féminin pluriel « communes desservies » et « dérogations ciblées ».'),
        },
      ),
      ord(
        P.order,
        'Des parcs relais gratuits en périphérie faciliteraient l’accès au centre.',
        {
          tr: b('Free park-and-ride hubs on the outskirts would facilitate access to the centre.', 'Des parcs relais gratuits en périphérie faciliteraient l’accès au centre.'),
          extra: ['malgré'],
          explain: b('Des parcs relais gratuits en périphérie + faciliteraient + l’accès au centre.', 'Solution concrète reliée au conditionnel d’efficacité.'),
        },
      ),
      conj(
        'prévoir',
        b('Present & conditional (planning practical exceptions)', 'Présent et conditionnel (prévoir des aménagements)'),
        [
          ['la mairie', 'prévoit'],
          ['nous', 'prévoyons'],
          ['vous', 'prévoyez'],
          ['un bon plan', 'prévoirait'],
          ['les élus', 'prévoient'],
        ],
        {
          given: [1, 3],
          explain: b('Careful: conditional/future of prévoir uses prévoir- (not *préverr-): prévoirait!', 'Attention : le conditionnel de prévoir est régulier sur l’infinitif (prévoirait, et non *préverrait).'),
        },
      ),
      pairs(
        P.match,
        [
          ['une navette électrique', b('an electric shuttle bus', 'petit bus propre reliant parking et centre')],
          ['un artisan', b('a tradesperson / repair technician', 'plombier, électricien ou professionnel intervenant sur site')],
          ['une fermeture brutale', b('an overnight / sudden shutdown', 'changement imposé sans préparation')],
          ['l’accès par badge', b('permit / badge-controlled access', 'entrée autorisée grâce à un pass enregistré')],
        ],
      ),
      mc(
        P.choose,
        [
          'Bien que la transition écologique exige du courage, elle doit s’accompagner de solutions concrètes pour les habitants des zones mal desservies.',
          'Malgré que l’écologie est urgente, personne ne veut prendre le tramway.',
          'Parce que les voitures polluent, tous les parkings doivent disparaître immédiatement.',
          'Finalement, les commerçants n’ont jamais raison quand ils demandent des livraisons.',
        ],
        {
          fr: 'Quelle phrase formule un principe d’action juste et nuancé ?',
          explain: b('Bien que + subjunctive (exige) + requirement to provide concrete options for underserved residents.', '« Bien que » + subjonctif et exigence d’alternatives concrètes pour les zones mal desservies.'),
        },
      ),
    ],
    [
      b('Acknowledge disabled residents, delivery drivers, and underserved suburban commuters respectfully.', 'Prenez au sérieux les besoins des personnes à mobilité réduite, des livreurs et des zones rurales.'),
      b('Counter blanket objections with exact tools: morning delivery windows, permit badges, and free park-and-ride hubs.', 'Répondez par des outils précis : créneaux matinaux, badges d’accès et parcs relais gratuits.'),
      b('Watch out for prévoir at the conditional: prévoirait (never *préverrait).', 'Attention au conditionnel de prévoir : il prévoirait (régulier sur l’infinitif).'),
    ],
    [
      ['un créneau horaire', b('a time window / slot', 'plage d’heures réservée à un usage')],
      ['l’accessibilité', b('accessibility', 'facilité d’accès pour tous les publics')],
      ['un badge résident', b('a resident access pass', 'carte autorisant les riverains à circuler')],
      ['sans solution de rechange', b('without a realistic alternative', 'sans autre moyen pratique disponible')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eeb-04-l3-green-taxes-transit-simulation', 'tef26-eeb-04-l3-taxes-vertes-et-transports'],
    b('Debating green tolls & territorial fairness', 'Péages urbains, taxes vertes et équité'),
    b('Weigh urban congestion tolls, social fairness, spillover traffic, and transit financing before writing.', 'Peser péages urbains, justice fiscale, report du trafic et financement des transports avant d’écrire.'),
    [
      b('Analyse the unintended consequences of a sudden urban toll (commuter penalty, border spillover, civic backlash)', 'Analyser les effets pervers d’un péage hâtif (injustice sociale, report du trafic, rejet citoyen)'),
      b('Propose fair funding alternatives (employer transit contributions, peak-hour pricing after rail expansion)', 'Proposer des alternatives équitables (contribution des entreprises, trains régionaux avant péage)'),
      b('Defend territorial fairness convincingly in a live urban-policy dialogue', 'Défendre la justice territoriale avec calme lors d’un échange contradictoire'),
    ],
    13,
    [
      card(
        b('Four sharp B2 arguments around green urban tolls', 'Quatre arguments B2 précis sur le péage urbain'),
        b(
          'In debates about taxing cars entering cities, avoid repeating vague claims about money. Choose three distinct points:\n1. **Social & territorial equity**: shift workers and nurses starting at 5:30 a.m. cannot take trains that do not yet run.\n2. **Civic acceptance (*l’adhésion citoyenne*)**: flat charges feel punitive if clean alternatives are missing.\n3. **Border traffic spillover (*un report de circulation*)**: streets just outside the toll zone suffer parking chaos and exhaust fumes.\n4. **Concession**: tolls raise transit funds quickly, *provided* rail lines and free park-and-ride lots expand **first**.',
          'Face au sujet du péage urbain, évitez les généralités sur l’argent et choisissez trois angles distincts :\n1. **Équité sociale et territoriale** : aides-soignants ou ouvriers commençant à l’aube n’ont aucun train à 5 h 30.\n2. **Adhésion citoyenne** : un tarif uniforme sans alternative paraît punitif et fragilise le soutien à l’écologie.\n3. **Report de circulation** : les quartiers juste à l’extérieur de la zone payante subissent embouteillages et stationnement sauvage.\n4. **Concession** : le péage finance les transports, *à condition* de développer d’abord lignes régionales et parcs relais.',
        ),
      ),
      doc(
        PROMPT_PEAGE,
        b('Which set of three arguments avoids repetition and answers PROMPT_PEAGE with B2 depth?', 'Quel trio d’arguments évite toute redite et répond avec profondeur à PROMPT_PEAGE ?'),
        [
          b('1) Penalises early-shift modest workers where transit lacks; 2) Risks public backlash when seen as punitive; 3) Shifts traffic and parking onto border residential streets.', '1) Pénalise les travailleurs en horaires matinaux sans offre de train ; 2) Fragilise l’adhésion citoyenne en paraissant punitif ; 3) Déplace trafic et stationnement sauvage vers les quartiers voisins.'),
          b('1) Cars are expensive; 2) Tolls cost too much money; 3) Drivers already pay enough taxes.', '1) Les voitures coûtent cher ; 2) Le péage coûte trop d’argent ; 3) Les conducteurs paient déjà assez d’impôts.'),
          b('1) Buses are slow; 2) Trains are always late; 3) Nobody likes waiting at bus stops.', '1) Les bus sont lents ; 2) Les trains sont en retard ; 3) Personne n’aime attendre à l’arrêt.'),
          b('1) Tolls solve pollution immediately; 2) Cars should all disappear; 3) Everyone can bike 30 km in winter.', '1) Le péage règle tout de suite la pollution ; 2) Toutes les voitures doivent disparaître ; 3) Chacun peut faire 30 km à vélo l’hiver.'),
        ],
        {
          explain: b('Option 1 distinguishes social/schedule inequity, political legitimacy, and geographic spillover cleanly.', 'Le premier trio distingue injustice horaire, acceptabilité politique et report géographique du trafic.'),
        },
      ),
      mc(
        P.best,
        [
          'Certes, un péage urbain génère rapidement des recettes pour moderniser les transports ; c’est oublier toutefois que la solidarité financière exige d’abord de développer l’offre ferroviaire en banlieue.',
          'Votre idée de péage est complètement absurde parce que les travailleurs de banlieue détestent les maires des grandes villes.',
          'Il est vrai que le péage aide beaucoup l’écologie, donc il faut l’appliquer dès la semaine prochaine sans hésiter.',
          'Si les gens n’ont pas de bus à cinq heures du matin, ils n’ont qu’à dormir près de leur travail.',
        ],
        {
          fr: 'Quelle réfutation répond le mieux à l’argument financier en faveur du péage urbain ?',
          explain: b('Accepts the revenue advantage for transit upgrades, then insists infrastructure expansion must precede commuter penalties.', 'Reconnaît l’apport de recettes puis oppose la priorité d’équiper d’abord la périphérie avant de taxer.'),
        },
      ),
      dlg(
        b('Debating a congestion toll with a city transport planner', 'Convaincre une chargée de mobilité sur le calendrier du péage'),
        b('A municipal transport planner wants to introduce a flat congestion fee this autumn to fund future buses. Persuade her to build suburban options first.', 'Une conseillère en mobilité veut instaurer un péage urbain dès l’automne pour financer de futurs bus. Convainquez-la d’équiper d’abord la périphérie.'),
        [['Conseillère mobilité', 'f'], ['Vous (citoyen)', 'm']],
        [
          [0, 'Si nous n’instaurons pas le péage dès cet automne, nous n’aurons jamais les fonds pour acheter de nouveaux autobus électriques !', 'If we do not introduce the toll this autumn, we will never have the funds to buy new electric buses!'],
          [1, {
            options: [
              'Je comprends l’urgence de financer le réseau. Cependant, taxer dès l’automne une infirmière qui commence à 5 h 30 sans aucun bus disponible revient à la punir sans alternative. Finançons d’abord les lignes par une contribution des grandes entreprises et des parcs relais gratuits.',
              'Les autobus électriques sont inutiles, il vaut mieux élargir les autoroutes du centre.',
              'D’accord, les travailleurs de nuit n’ont qu’à payer dix euros par jour dès octobre.',
            ],
            explain: b('Empathise with transit funding, give a sharp concrete worker example (5:30 a.m. nurse), and propose alternative funding first.', 'Reconnaissez le besoin de financement, citez un exemple humain précis (infirmière à 5 h 30) et proposez un autre levier préalable.'),
          }],
          [0, 'Mais sans péage dissuasif, les rues autour de la gare restent bloquées toute la journée !', 'But without a deterrent toll, streets around the station stay gridlocked all day!'],
          [1, {
            options: [
              'Justement, si un péage mal préparé s’arrête à la rocade, il provoquera un stationnement sauvage massif dans les quartiers voisins. Multiplions d’abord les trains régionaux et testons ensuite une tarification ciblée aux heures de pointe.',
              'Ce n’est pas grave si les quartiers voisins ont trop de voitures garées sur leurs trottoirs.',
              'Il suffit de fermer toutes les gares pour éviter les embouteillages.',
            ],
            explain: b('Points out border spillover risk and pairs regional rail expansion with targeted peak-hour pricing later.', 'Montre le risque de report en bordure et propose trains régionaux d’abord, tarification ciblée ensuite.'),
          }],
        ],
      ),
      gap(
        P.completeText,
        'Les rues résidentielles situées juste en bordure de la zone payante subiraient un ___ massif de circulation et de stationnement ___, ___ simplement la pollution vers les quartiers voisins.',
        [['report'], ['sauvage'], ['déplaçant']],
        {
          choices: [
            ['report', 'départ', 'calme'],
            ['sauvage', 'gratuit', 'propre'],
            ['déplaçant', 'supprimant', 'nettoyant'],
          ],
          explain: b('un report de circulation = traffic spillover; stationnement sauvage = unauthorised/overflow parking; déplaçant = shifting (participe présent).', 'Un report de circulation, du stationnement sauvage et le participe présent « déplaçant ».'),
        },
      ),
      ord(
        P.order,
        'Taxer aveuglément chaque automobiliste aggraverait surtout les inégalités territoriales.',
        {
          tr: b('Blindly taxing every motorist would mainly worsen territorial inequalities.', 'Taxer aveuglément chaque automobiliste aggraverait surtout les inégalités territoriales.'),
          extra: ['jamais'],
          explain: b('Taxer aveuglément chaque automobiliste + aggraverait surtout + les inégalités territoriales.', 'Phrase de thèse B2 précise et rythmée.'),
        },
      ),
      sort(
        b('Sort each point into Argument Against Immediate Flat Toll or Funding / Infrastructure Alternative.', 'Classez chaque élément : critique du péage immédiat ou alternative de financement / d’offre.'),
        [b('Critique of flat immediate toll', 'Critique du péage immédiat'), b('Alternative funding / offer', 'Alternative d’offre ou de financement')],
        [
          ['Pénalise les employés de santé qui démarrent leur poste avant le premier train.', 0],
          ['Développer en priorité les trains régionaux et des parcs relais gratuits.', 1],
          ['Provoque un stationnement sauvage dans les rues situées juste hors du périmètre.', 0],
          ['Solliciter une contribution mobilité auprès des grandes entreprises métropolitaines.', 1],
          ['Alimente un sentiment d’injustice fiscale qui affaiblit l’adhésion citoyenne.', 0],
        ],
      ),
      conj(
        'financer',
        b('Present & conditional (funding clean urban transit)', 'Présent et conditionnel (financer les transports)'),
        [
          ['la métropole', 'finance'],
          ['nous', 'finançons'],
          ['vous', 'financez'],
          ['ces apports', 'financeraient'],
          ['les régions', 'financent'],
        ],
        {
          given: [2, 3],
          explain: b('Do not forget the cedilla ç in nous finançons before o!', 'N’oubliez jamais la cédille dans « nous finançons » devant la lettre « o ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['l’adhésion citoyenne', b('public buy-in / civic support', 'soutien et acceptation d’une mesure par les habitants')],
          ['les inégalités territoriales', b('geographic / regional inequalities', 'écarts d’accès aux services selon le lieu de vie')],
          ['le stationnement sauvage', b('unauthorised overflow parking', 'voitures garées illégalement hors emplacements')],
          ['une solution de rechange', b('a viable alternative', 'autre option pratique utilisable dès maintenant')],
        ],
      ),
      mc(
        P.best,
        [
          'Plutôt que de sanctionner les navetteurs sans solution de rechange, la métropole devrait d’abord multiplier les trains régionaux avant d’envisager une tarification ciblée aux heures de pointe.',
          'Il faut donc supprimer tous les péages autoroutiers et rendre l’essence gratuite dans tout le pays.',
          'En conclusion, personne ne doit payer quoi que ce soit pour circuler ni pour entretenir les routes.',
          'Finalement, la pollution n’est pas assez grave pour justifier un débat sur les transports.',
        ],
        {
          fr: 'Quelle conclusion propose une séquence politique crédible et nuancée ?',
          explain: b('Correct sequencing: build suburban rail alternatives first, then consider targeted peak-hour pricing.', 'Séquence juste : développer d’abord les trains régionaux, puis envisager une tarification ciblée.'),
        },
      ),
    ],
    [
      b('Distinguish territorial equity, civic buy-in, and border traffic spillover when evaluating urban tolls.', 'Distinguez équité territoriale, adhésion citoyenne et report du trafic sur les rues limitrophes.'),
      b('Propose concrete sequencing: transit expansion and park-and-ride hubs before commuter fees.', 'Défendez l’ordre juste : développer trains et parcs relais avant toute redevance urbaine.'),
      b('Mind the cedilla in -cer verbs like nous finançons.', 'Soignez la cédille dans les verbes en -cer devant « o » (nous finançons).'),
    ],
    [
      ['une redevance uniforme', b('a flat / uniform charge', 'tarif identique sans tenir compte des situations')],
      ['commencer à l’aube', b('to start at dawn', 'démarrer sa journée très tôt le matin')],
      ['un report de circulation', b('traffic spillover / diversion', 'déplacement des embouteillages vers d’autres rues')],
      ['une tarification ciblée', b('targeted pricing', 'tarif modulé selon l’heure ou la situation')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eeb-04-l4-guided-letter-car-free', 'tef26-eeb-04-l4-lettre-centre-sans-voiture'],
    b('Guided workshop: Car-free centre letter', 'Atelier guidé : centre-ville sans voiture'),
    b('Refine B2 syntax and write a complete 205-260 word reader letter advocating a phased car-free centre.', 'Affiner la syntaxe B2 et rédiger une lettre complète de 205 à 260 mots pour une piétonnisation progressive.'),
    [
      b('Correct B2 agreement errors around urban policy participles, plural nouns, and subjunctives', 'Corriger les fautes d’accord sur participes, pluriels et subjonctifs urbains'),
      b('Link three urban pillars, targeted exemptions, and phased transition smoothly', 'Articuler trois arguments urbains, dérogations ciblées et transition par étapes'),
      b('Write and review a complete 205-260 word reader letter on PROMPT_CAR_FREE', 'Rédiger et vérifier une lettre complète de 205 à 260 mots sur le centre sans voiture'),
    ],
    13,
    [
      tip(
        b('Quick B2 proofing sweep for urban-policy essays', 'Relecture B2 express pour les sujets urbains'),
        b(
          'Before submitting, verify three high-frequency B2 points:\n1. **Feminine plural agreements**: *les zones apaisées*, *des communes rurales mal desservies*, *des dérogations ciblées*, *des navettes électriques fréquentes*.\n2. **Present participles**: *permettant aux passants de flâner*, *rendant les rues plus sûres* (invariable!).\n3. **Conditional consistency**: *risquerait*, *pénaliserait*, *lèveraient*, *gagnerait à planifier*.',
          'Avant de valider votre lettre, contrôlez trois points clés :\n1. **Accords au féminin pluriel** : *des zones apaisées*, *des communes rurales mal desservies*, *des dérogations ciblées*, *des navettes fréquentes*.\n2. **Participes présents** : *permettant aux passants*, *rendant les rues plus sûres* (invariables !).\n3. **Cohérence du conditionnel** : *risquerait*, *pénaliserait*, *lèveraient*, *gagnerait à planifier*.',
        ),
      ),
      doc(
        PROMPT_CAR_FREE,
        b('Confirm task alignment before drafting your reader letter on PROMPT_CAR_FREE.', 'Vérifiez l’adéquation au sujet avant de rédiger votre lettre.'),
        [
          b('Take a clear nuanced stand (support pedestrianisation via a phased transition + targeted exemptions rather than an abrupt total ban next year), develop 3 distinct arguments + concrete Québec/local example, rebut accessibility/delivery barriers, and close formally in 205-260 words.', 'Défendre une position nuancée (piétonnisation par étapes avec dérogations plutôt qu’une interdiction brutale), développer 3 arguments illustrés, réfuter les obstacles d’accès et conclure formellement en 205-260 mots.'),
          b('Discuss highway speed limits between rural provinces in 150 words.', 'Traiter uniquement des limitations de vitesse sur autoroute en 150 mots.'),
          b('Write an emotional complaint praising cars and denying climate change.', 'Rédiger un billet polémique niant toute pollution automobile.'),
          b('List five bullet points with no salutation or transition connectors.', 'Écrire cinq tirets sans appel de lettre ni connecteurs.'),
        ],
        {
          explain: b('Meets all 2026 TEF Section B expectations: clear nuanced stance, 3 pillars, concrete urban scene, fair rebuttal, formal close.', 'Coche toutes les exigences TEF : thèse nuancée, trois axes distincts, scène urbaine réelle, réfutation et clôture.'),
        },
      ),
      mc(
        P.best,
        [
          'Dans le quartier Saint-Roch à Québec, la piétonnisation estivale a déjà réduit le bruit nocturne tout en rendant les rues plus sûres pour les écoliers.',
          'Dans le quartier Saint-Roch à Québec, la piétonnisation estivale a déjà réduite le bruit nocturne en rendants les rues plus sûr.',
          'À Québec, fermer les rues pendant l’été rend le quartier plus silencieux quand les gens dorment la nuit.',
          'Il est prouvé que toutes les voitures du centre-ville causent cent pour cent du bruit.',
        ],
        {
          fr: 'Quelle phrase illustre le mieux l’argument de santé et sécurité sans faute d’accord ?',
          explain: b('a réduit (no preceding direct object -> invariant), rendant (present participle -> invariant), plus sûres (fem. pl. with les rues).', '« a réduit » (COD après -> invariable), « rendant » (invariable) et « plus sûres » (accord avec les rues).'),
        },
      ),
      sort(
        b('Assign each sentence to its paragraph role in the car-free city letter.', 'Rangez chaque phrase dans son paragraphe de la lettre sur la ville sans voiture.'),
        [b('Hook & Stance', 'Ouverture et thèse'), b('Body (3 Arguments)', 'Corps (3 arguments)'), b('Concession & Closing', 'Concession et conclusion')],
        [
          ['Toutefois, une fermeture brutale sans aménagements préalables risquerait de paralyser certains quartiers.', 0],
          ['La fréquentation des petits commerces augmente souvent lorsque les trottoirs s’élargissent.', 1],
          ['Rendre plusieurs axes piétons libère de l’espace pour planter des arbres et rafraîchir les îlots urbains.', 1],
          ['Certes, supprimer brusquement tout accès routier pénaliserait les personnes à mobilité réduite et les livreurs matinaux.', 2],
          ['La municipalité gagnerait donc à planifier une transition progressive accompagnée de navettes électriques gratuites.', 2],
        ],
      ),
      gap(
        P.completeText,
        'En troisième lieu, rendre plusieurs axes piétons ___ de l’espace pour planter des arbres et ___ les îlots urbains lors des ___ de plus en plus fréquentes.',
        [['libère'], ['rafraîchir'], ['canicules']],
        {
          choices: [
            ['libère', 'enferme', 'interdit'],
            ['rafraîchir', 'chauffer', 'détruire'],
            ['canicules', 'neiges', 'grèves'],
          ],
          explain: b('libère de l’espace = frees up space; rafraîchir = cool down; canicules (fem. pl., matches fréquentes) = heatwaves.', 'Libère de l’espace, rafraîchir les îlots urbains et canicules (féminin pluriel).'),
        },
      ),
      ord(
        P.order,
        'Des dérogations ciblées pour les artisans lèveraient facilement ces obstacles concrets.',
        {
          tr: b('Targeted exemptions for tradespeople would easily remove these practical barriers.', 'Des dérogations ciblées pour les artisans lèveraient facilement ces obstacles concrets.'),
          extra: ['jamais'],
          explain: b('Des dérogations ciblées pour les artisans + lèveraient facilement + ces obstacles concrets.', 'Réfutation concrète au conditionnel (« lèveraient »).'),
        },
      ),
      conj(
        'aménager',
        b('Present & conditional (redesigning urban streets)', 'Présent et conditionnel (aménager l’espace public)'),
        [
          ['la ville', 'aménage'],
          ['nous', 'aménageons'],
          ['vous', 'aménagez'],
          ['un plan progressif', 'aménagerait'],
          ['les élus', 'aménagent'],
        ],
        {
          given: [1, 3],
          explain: b('Keep the e after g before o in nous aménageons (-ger verb).', 'Les verbes en -ger gardent le « e » devant « o » : nous aménageons.'),
        },
      ),
      mc(
        P.choose,
        [
          'tout en rendant les rues plus sûres pour les écoliers et les cyclistes.',
          'tout en rendants les rues plus sûres pour les écoliers et les cyclistes.',
          'tout en rendre les rues plus sûres pour les écoliers et les cyclistes.',
          'tout en rendu les rues plus sûre pour les écoliers et les cyclistes.',
        ],
        {
          fr: 'Complétez correctement : « La piétonnisation estivale a déjà réduit le bruit nocturne ___ ».',
          explain: b('tout en + invariable present participle (rendant) expresses simultaneous positive result.', '« tout en » est toujours suivi du gérondif (participe présent invariable : rendant).'),
        },
      ),
      pairs(
        P.match,
        [
          ['des aménagements préalables', b('advance preparations / infrastructure', 'équipements mis en place avant la règle')],
          ['tout en rendant…', b('while simultaneously making…', 'exprime deux effets positifs simultanés')],
          ['un bannissement uniforme', b('a one-size-fits-all ban', 'interdiction sans distinction ni nuance')],
          ['une artère encombrée', b('a jammed main street', 'axe urbain saturé de voitures')],
        ],
      ),
      write(
        b('Write your Section B reader letter (205-260 words)', 'Rédigez votre lettre complète de section B (205-260 mots)'),
        b('Write a complete formal B2 reader letter responding to PROMPT_CAR_FREE (should city hall completely ban private cars in the city centre starting next year?). Include: Madame, Monsieur, + hook & nuanced stance (phased transition over abrupt ban), 3 distinct arguments (air/safety with Saint-Roch or local example, retail footfall, urban cooling), 1 fair concession (disabled access, deliveries, rural commuters) + targeted exemptions & park-and-ride rebuttal, actionable closing, and formal signature.', 'Rédigez une lettre formelle complète de niveau B2 en réponse au sujet sur l’interdiction des voitures au centre-ville : Madame, Monsieur, + accroche et position nuancée (transition progressive plutôt qu’arrêt brutal), trois arguments distincts (air et sécurité avec exemple local, fréquentation des commerces, îlots de fraîcheur), une concession loyale sur l’accessibilité, les livreurs et les zones rurales réfutée par les dérogations et parcs relais, solution par étapes et politesse finale.'),
        205,
        260,
        [
          b('Formal salutation & closing with zero prompt copy-paste', 'Appel et politesse formels sans copier-coller du sujet'),
          b('Three distinct urban pillars + concrete street/district example', 'Trois axes urbains distincts avec au moins un exemple local concret'),
          b('Fair accessibility/commuter concession + phased exemption proposal within 205-260 words', 'Concession sur l’accessibilité, transition avec dérogations et 205-260 mots'),
        ],
        'Madame, Monsieur,\n\nVotre récent article proposant d’interdire toute voiture particulière dans le centre-ville dès l’an prochain aborde une priorité environnementale légitime. Toutefois, une fermeture brutale sans aménagements préalables risquerait de paralyser certains quartiers et de diviser les habitants.\n\nEn premier lieu, des zones apaisées favorisent la qualité de l’air et la santé des riverains. Dans le quartier Saint-Roch à Québec, la piétonnisation estivale a déjà réduit le bruit nocturne tout en rendant les rues plus sûres pour les écoliers et les cyclistes.\n\nEn deuxième lieu, la fréquentation des petits commerces augmente souvent lorsque les trottoirs s’élargissent, permettant aux passants de flâner devant les vitrines au lieu de traverser une artère encombrée.\n\nEn troisième lieu, rendre plusieurs axes piétons libère de l’espace pour planter des arbres et rafraîchir les îlots urbains lors des canicules de plus en plus fréquentes.\n\nCertes, supprimer brusquement tout accès routier pénaliserait les personnes à mobilité réduite, les livreurs matinaux et les habitants des communes rurales mal desservies par les autobus. Il n’en demeure pas moins que des dérogations ciblées pour les artisans et des parcs relais gratuits en périphérie lèveraient facilement ces obstacles concrets.\n\nPlutôt qu’un bannissement immédiat et uniforme, la municipalité gagnerait donc à planifier une transition progressive par étapes accompagnée de navettes électriques gratuites et fréquentes.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nHélène Bouchard',
        {
          phrases: ['Votre récent article proposant d’interdire…', 'En premier lieu, des zones apaisées…', 'Certes, supprimer brusquement…', 'Plutôt qu’un bannissement immédiat…'],
          modelNote: b('222 whitespace words (239 apostrophe-split): clear Québec Saint-Roch vignette, 3 distinct ecological/economic angles, and fair exemption-backed concession.', '222 mots (239 avec apostrophes) : exemple concret à Québec, trois angles complémentaires et concession résolue par dérogations et parcs relais.'),
        },
      ),
    ],
    [
      b('Keep gerunds ("tout en rendant") and present participles ("permettant") strictly invariable.', 'Gardez toujours le gérondif (« tout en rendant ») et le participe présent (« permettant ») invariables.'),
      b('Contrast abrupt closures against phased rollouts paired with electric shuttles and park-and-ride hubs.', 'Opposez fermeture brutale et transition progressive avec navettes électriques et parcs relais.'),
      b('Check feminine plural endings carefully on phrases like "communes rurales mal desservies" and "dérogations ciblées".', 'Vérifiez les accords au féminin pluriel sur « communes mal desservies » et « dérogations ciblées ».'),
    ],
    [
      ['une fermeture brutale', b('an abrupt shutdown', 'arrêt total sans préparation')],
      ['les artères encombrées', b('congested avenues', 'grandes rues bloquées par le trafic')],
      ['planifier par étapes', b('to phase in gradually', 'mettre en place progressivement')],
      ['l’écolier / l’écolière', b('schoolchild', 'enfant allant à l’école primaire')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eeb-04-l5-devoir-note-peage-urbain', 'tef26-eeb-04-l5-devoir-note-peage-urbain-fr'],
    b('Graded TEF Assignment: Urban Congestion Toll', 'Devoir noté type TEF : péage urbain'),
    b('Pass the timed urban-policy editorial check and write a complete 205-260 word B2 reader letter on urban green tolls.', 'Réussir l’évaluation chronométrée sur la ville durable et rédiger une lettre B2 de 205 à 260 mots sur le péage urbain.'),
    [
      b('Audit prompt relevance, B2 connectors, and territorial-fairness arguments under exam timing', 'Contrôler respect du sujet, connecteurs B2 et arguments de justice territoriale en temps limité'),
      b('Eliminate grammar and register errors in urban ecology prose', 'Éliminer fautes d’accord, de préposition et de registre dans vos phrases'),
      b('Deliver a complete 205-260 word B2 reader letter on PROMPT_PEAGE within 40 minutes', 'Produire une lettre B2 complète de 205 à 260 mots sur le péage urbain en 40 minutes'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: B2 Green Policy & Transit Assessment', 'Devoir noté type TEF : épreuve B2 écologie et mobilité'),
        b(
          '**2026 TEF Exam Rules**: Reserve **40 minutes** for Section B. Cross **200 words** cleanly (aim for **205-260 words**), keep formal reader-letter framing, develop **three distinct arguments** with concrete scenes, refute one solid counter-argument, and propose a realistic policy fix. Complete the 8 graded checks first, then draft your full letter.',
          '**Règles d’épreuve TEF 2026** : consacrez **40 minutes** à la section B. Dépassez nettement **200 mots** (visez **205 à 260 mots**), tenez le registre de courrier des lecteurs, développez **trois arguments illustrés distincts**, réfutez une objection forte et proposez une solution crédible. Passez les 8 contrôles notés puis rédigez votre lettre.',
        ),
      ),
      doc(
        PROMPT_PEAGE,
        b('Task check: what exact proposal and timeline does PROMPT_PEAGE ask you to evaluate?', 'Vérification du sujet : quelle mesure et quel calendrier précis PROMPT_PEAGE propose-t-il ?'),
        [
          b('Instituting a paid urban congestion toll starting this autumn for every motorist entering the city centre to deter cars and fund transit.', 'Instaurer dès l’automne un péage urbain payant pour chaque automobiliste entrant dans le centre afin de décourager la voiture et financer les transports.'),
          b('Making all regional trains free for retired citizens over 65.', 'Rendre tous les trains régionaux gratuits pour les retraités de plus de 65 ans.'),
          b('Building wider underground highways beneath historic districts.', 'Construire de nouvelles autoroutes souterraines sous les quartiers historiques.'),
          b('Banning bicycles from pedestrian zones on weekends.', 'Interdire les vélos dans les rues piétonnes le week-end.'),
        ],
        {
          timer: 40,
          explain: b('Focus directly on the autumn congestion toll, driver deterrence, transit financing, and suburban impact.', 'Ciblez précisément le péage urbain dès l’automne, son impact social et le financement des transports.'),
        },
      ),
      mc(
        P.best,
        [
          'Votre récent éditorial prônant l’instauration d’un péage urbain obligatoire dès l’automne part d’une nécessité écologique indéniable. Néanmoins, taxer aveuglément chaque automobiliste avant de renforcer les lignes périphériques aggraverait surtout les inégalités territoriales.',
          'Madame, Monsieur, Pour décourager la voiture individuelle et financer les transports en commun, la métropole doit instaurer dès l’automne un péage urbain.',
          'Bonjour ! À mon avis, faire payer tout le monde pour entrer en ville est vraiment injuste parce que la vie coûte déjà cher.',
          'Les voitures polluent énormément mais les travailleurs de banlieue ont aussi besoin de travailler tous les matins.',
        ],
        {
          timer: 40,
          fr: 'Quelle ouverture lance le mieux votre lettre B2 sur le péage urbain ?',
          explain: b('Strong B2 opening: validates ecological urgency ("nécessité écologique indéniable") before contrasting premature tolls with transit expansion.', 'Ouverture B2 solide : valide l’enjeu écologique puis critique l’ordre des mesures (« avant de renforcer les lignes »).'),
        },
      ),
      gap(
        P.completeText,
        'Tout d’abord, cette redevance uniforme pénaliserait lourdement les travailleurs aux revenus modestes ___ de se loger loin du centre. À Bordeaux comme à Ottawa, de nombreux employés de la santé commencent à l’aube, à une heure où ___ train régional ne ___ encore.',
        [['contraints'], ['aucun'], ['circule']],
        {
          choices: [
            ['contraints', 'heureux', 'libres'],
            ['aucun', 'chaque', 'plusieurs'],
            ['circule', 'circulent', 'circuler'],
          ],
          explain: b('travailleurs (masc. pl.) contraints de = forced to; aucun + singular noun + singular verb (ne circule).', 'Travailleurs « contraints de » ; « aucun train » commande le singulier (« ne circule »).'),
        },
      ),
      gap(
        P.completeText,
        'Certes, un péage urbain rapporte rapidement des ___ utiles pour moderniser le réseau d’autobus. C’est oublier toutefois que la solidarité financière passe d’abord par la ___ des grandes entreprises et le développement préalable de parcs relais ___ reliés au métro.',
        [['recettes'], ['contribution'], ['gratuits']],
        {
          choices: [
            ['recettes', 'amendes', 'routes'],
            ['contribution', 'fermeture', 'interdiction'],
            ['gratuits', 'payants', 'fermés'],
          ],
          explain: b('des recettes = revenue; la contribution des entreprises = corporate contribution; parcs relais gratuits (masc. pl.) = free park-and-rides.', 'Des recettes utiles, la contribution des grandes entreprises et des parcs relais gratuits.'),
        },
      ),
      ord(
        P.order,
        'Une telle mesure risque d’engendrer un profond sentiment d’injustice fiscale.',
        {
          tr: b('Such a measure risks generating a deep sense of tax unfairness.', 'Une telle mesure risque d’engendrer un profond sentiment d’injustice fiscale.'),
          extra: ['jamais'],
          explain: b('Une telle mesure + risque d’engendrer + un profond sentiment d’injustice fiscale.', 'Connecte directement politique mal calibrée et perte d’adhésion citoyenne.'),
        },
      ),
      conj(
        'investir',
        b('Present & conditional (investing in clean transit)', 'Présent et conditionnel (investir dans les transports)'),
        [
          ['la métropole', 'investit'],
          ['nous', 'investissons'],
          ['vous', 'investissez'],
          ['les élus', 'investiraient'],
          ['les régions', 'investissent'],
        ],
        {
          given: [1, 3],
          explain: b('Regular -ir verb like finir: singular takes -it, plural takes -issent.', 'Verbe régulier du 2e groupe : investit au singulier, investissent (-iss-) au pluriel.'),
        },
      ),
      mc(
        P.best,
        [
          'Plutôt que de sanctionner les navetteurs sans solution de rechange, la métropole devrait d’abord multiplier les trains régionaux avant d’envisager une tarification ciblée aux heures de pointe.',
          'Il faut absolument supprimer tous les impôts locaux et laisser les voitures circuler sans aucune règle environnementale.',
          'En conclusion, il convient de fermer tous les hôpitaux le matin afin que personne ne conduise avant huit heures.',
          'Merci d’avance pour la publication de mon texte court sur les transports en commun.',
        ],
        {
          timer: 40,
          fr: 'Quelle conclusion propose une solution réaliste et mesurée avant la formule finale ?',
          explain: b('Offers a concrete alternative sequence: expand regional rail first, then consider targeted peak-hour pricing.', 'Séquence pragmatique et mesurée : trains régionaux d’abord, tarification ciblée ensuite.'),
        },
      ),
      mc(
        P.choose,
        [
          b('...où aucun train régional ne circule encore à cette heure matinale.', '...où aucun train régional ne circule encore à cette heure matinale.'),
          b('...où aucun train régional ne circulent encore à cette heure matinale.', '...où aucun train régional ne circulent encore à cette heure matinale.'),
          b('...ou aucun train régional ne circule encore à cette heure matinale.', '...ou aucun train régional ne circule encore à cette heure matinale.'),
          b('...où aucuns trains régionaux ne circule encore à cette heure matinale.', '...où aucuns trains régionaux ne circule encore à cette heure matinale.'),
        ],
        {
          timer: 35,
          fr: 'Repérez l’expression sans faute de grammaire ni d’accent avant de passer à la rédaction.',
          explain: b('où (with accent for time/place) + aucun (singular) + circule (3rd person singular).', '« où » avec accent grave, puis « aucun train » suivi du verbe au singulier « ne circule ».'),
        },
      ),
      write(
        b('Graded TEF Assignment: Full 205-260 word reader letter', 'Devoir noté : lettre B2 complète (205-260 mots)'),
        b('Write your complete formal B2 TEF Section B reader letter responding to PROMPT_PEAGE (should the metropolitan area introduce a mandatory green congestion toll this autumn for every motorist entering the centre?). Include: Madame, Monsieur, + hook & nuanced stance, 3 distinct arguments (modest early-shift workers, civic acceptance vs punitive perception, border spillover & illegal parking), 1 fair revenue concession + corporate/park-and-ride rebuttal, regional-rail-first proposal, and formal closing.', 'Rédigez votre lettre formelle complète de section B (niveau B2) en réponse au sujet sur le péage urbain : Madame, Monsieur, + accroche et thèse nuancée, trois arguments distincts (travailleurs matinaux modestes, adhésion citoyenne contre perception punitive, report du trafic et stationnement sauvage en bordure), une concession sur les recettes rapides réfutée par la contribution des entreprises et les parcs relais gratuits, solution centrée sur le train régional préalable et politesse finale.'),
        205,
        260,
        [
          b('Formal editorial framing, zero prompt copy-paste, clear nuanced position', 'Cadre épistolaire formel, zéro copier-coller du sujet, thèse nuancée nette'),
          b('Three non-overlapping arguments + concrete healthcare/border-street examples', 'Trois arguments distincts appuyés d’exemples concrets (horaires de santé, rues limitrophes)'),
          b('Fair revenue concession + corporate/rail alternative within 205-260 words', 'Concession loyale sur le financement, alternative préalable et 205-260 mots'),
        ],
        'Madame, Monsieur,\n\nVotre récent éditorial prônant l’instauration d’un péage urbain obligatoire dès l’automne part d’une nécessité écologique indéniable. Néanmoins, taxer aveuglément chaque automobiliste avant de renforcer les lignes périphériques aggraverait surtout les inégalités territoriales.\n\nTout d’abord, cette redevance uniforme pénaliserait lourdement les travailleurs aux revenus modestes contraints de se loger loin du centre. À Bordeaux comme à Ottawa, de nombreux employés de la santé commencent leur service dès l’aube, à une heure matinale où aucun train régional ne circule encore.\n\nEnsuite, une telle mesure risque d’engendrer un profond sentiment d’injustice fiscale qui fragilise l’adhésion citoyenne à la transition écologique, perçue alors comme une sanction plutôt que comme un projet collectif.\n\nEnfin, les rues résidentielles situées juste en bordure de la zone payante subiraient un report massif de circulation et de stationnement sauvage, déplaçant simplement la pollution vers les quartiers voisins.\n\nCertes, un péage urbain rapporte rapidement des recettes utiles pour moderniser le réseau d’autobus et de tramway. C’est oublier toutefois que la solidarité financière passe d’abord par la contribution des grandes entreprises et le développement préalable de parcs relais gratuits reliés au métro.\n\nPlutôt que de sanctionner les navetteurs sans solution de rechange, la métropole devrait d’abord multiplier les trains régionaux avant d’envisager une tarification ciblée aux heures de pointe.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nAlexandre Lefebvre',
        {
          phrases: ['Votre récent éditorial prônant…', 'Tout d’abord, cette redevance uniforme…', 'Certes, un péage urbain rapporte…', 'Plutôt que de sanctionner les navetteurs…'],
          modelNote: b('221 whitespace words (236 apostrophe-split): 3 distinct social/political/geographic angles, Bordeaux/Ottawa healthcare worker scene, and well-sequenced alternative.', '221 mots (236 avec apostrophes) : trois angles (social, politique, géographique), exemple concret à Bordeaux et Ottawa et séquence réaliste.'),
        },
      ),
    ],
    [
      b('Anchor green-tax arguments in real worker schedules, public consent, and border traffic dynamics.', 'Appuyez vos arguments écologiques sur les horaires réels des travailleurs, l’adhésion citoyenne et les rues limitrophes.'),
      b('Keep "aucun" strictly singular (aucun train régional ne circule).', 'Accordez toujours « aucun » au singulier (« aucun train ne circule »).'),
      b('Propose infrastructure first and targeted fees second to show balanced B2 policy judgement.', 'Proposez d’abord l’offre de transport puis la régulation tarifaire pour démontrer une vraie nuance B2.'),
    ],
    [
      ['prôner', b('to advocate / call for', 'défendre publiquement une idée ou mesure')],
      ['les navetteurs', b('daily commuters', 'personnes effectuant chaque jour le trajet domicile-travail')],
      ['la solidarité financière', b('shared financial responsibility', 'répartition équitable du financement public')],
      ['au préalable / préalable', b('prior / beforehand', 'qui doit être réalisé avant une autre étape')],
    ],
  ),
];

export default lessons;
