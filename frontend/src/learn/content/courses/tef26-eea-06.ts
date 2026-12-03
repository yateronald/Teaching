import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Travel chaos, swapped suitcases, missed trains, and hotel double-bookings are staples of TEF Writing Section A. At B1 level, turn everyday transport and hospitality mix-ups into crisp 100-word press stories with exact time progression, passive structures (avait été attribuée), clear cause-consequence connectors (en raison de, si bien que), and upbeat endings.',
    'Bagages échangés, trains immobilisés et doubles réservations d’hôtel reviennent souvent en section A de l’expression écrite du TEF. Au niveau B1, transformez ces imprévus de voyage en articles nets d’environ 100 mots grâce à une chronologie rigoureuse, au passif, aux connecteurs de cause-conséquence et à un dénouement souriant.',
  ),
  outcomes: [
    b('Structure airport, train, and hotel mishap continuations with crisp chronological connectors', 'Structurer un imprévu d’aéroport, de train ou d’hôtel grâce à une chronologie nette'),
    b('Explain booking and transit glitches passively without emotional first-person rants', 'Expliquer pannes et erreurs de réservation au passif en gardant un ton journalistique neutre'),
    b('Connect delays to practical hospitality solutions using en raison de and si bien que', 'Relier incidents et solutions concrètes avec en raison de et si bien que'),
    b('Write complete 85-130 word travel-mishap press continuations on exam pace', 'Rédiger des suites complètes de 85 à 130 mots sur le thème du voyage dans le temps imparti'),
  ],
};

const LEAD_VALISE_YUL: Doc = {
  look: 'article',
  title: b('Montréal-Express - Valise mystère à l’arrivée de Paris', 'Montréal-Express - Valise mystère à l’arrivée de Paris'),
  text: 'À peine arrivé à son hôtel du centre-ville après un vol entre Paris et Montréal-Trudeau, un consultant français a ouvert sa valise noire à coque rigide. À sa grande stupeur, il n’y a trouvé ni ses chemises ni son ordinateur, mais des bottes de ski et un bouquet de fleurs séchées...',
};

const LEAD_HOTEL_QUEBEC: Doc = {
  look: 'article',
  title: b('Le Soleil de Québec - Deux inconnus pour la chambre 304', 'Le Soleil de Québec - Deux inconnus pour la chambre 304'),
  text: 'Vendredi soir à 23 heures, en plein carnaval d’hiver dans le Vieux-Québec, deux voyageurs épuisés ont ouvert simultanément la porte de la chambre 304 dans un hôtel complet. Chacun tenait en main une carte magnétique parfaitement valide délivrée par la réception...',
};

const LEAD_TRAIN_TOULOUSE: Doc = {
  look: 'article',
  title: b('La Dépêche Locale - Cent vingt voyageurs bloqués près de Toulouse', 'La Dépêche Locale - Cent vingt voyageurs bloqués près de Toulouse'),
  text: 'Jeudi en fin d’après-midi, une chute de neige inhabituelle a bloqué les aiguillages sur la ligne ferroviaire au sud de Toulouse, immobilisant un train régional avec cent vingt passagers à bord. Privé de chauffage au bout d’une heure, le convoi s’est arrêté face à une petite commune rurale...',
};

const LEAD_FERRY_TADOUSSAC: Doc = {
  look: 'article',
  title: b('Journal Côte-Nord - Traversier suspendu à Tadoussac', 'Journal Côte-Nord - Traversier suspendu à Tadoussac'),
  text: 'Samedi soir, de violentes rafales sur le Saint-Laurent ont contraint le dernier traversier de Tadoussac à rester à quai, laissant quarante automobilistes bloqués devant l’embarcadère alors que tous les motels du secteur affichaient complet...',
};

const LEAD_VOL_NICE: Doc = {
  look: 'article',
  title: b('Sud-Info - Mauvaise destination au départ de Nice', 'Sud-Info - Mauvaise destination au départ de Nice'),
  text: 'À l’aéroport de Nice, un voyageur pressé a présenté son billet à la porte d’embarquement et s’est rapidement assis près du hublot. Dix minutes après le décollage, il a entendu avec stupeur le commandant souhaiter la bienvenue aux passagers à destination de Marrakech...',
};

const LEAD_EXAM_PASSEPORT: Doc = {
  look: 'article',
  title: b('Rhône-Actualités - Un passeport oublié avant Montréal', 'Rhône-Actualités - Un passeport oublié avant Montréal'),
  text: 'Deux heures avant son vol de Lyon vers Montréal, un voyageur a réalisé que son passeport était resté dans la poche d’un costume déposé au pressing. Malheureusement, le commerçant lui a appris qu’un autre client venait d’emporter par erreur la housse similaire...',
};

const LEAD_EXAM_CHALET: Doc = {
  look: 'article',
  title: b('Voix de Charlevoix - Surprise dans le mauvais chalet', 'Voix de Charlevoix - Surprise dans le mauvais chalet'),
  text: 'Vendredi soir sous la tempête à Charlevoix, une famille arrivée tardivement a déverrouillé la porte du chalet loué en ligne. À leur grande surprise, un feu crépitait déjà dans la cheminée et un souper fumant attendait sur la table de la cuisine...',
};

const C = 'tef26-eea-06';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eea-06-l1-suitcase-swaps-chronology', 'tef26-eea-06-l1-valises-echangees-chronologie'],
    b('Airport & suitcase swaps: fast chronology', 'Aéroport et valises échangées : chronologie nette'),
    b('Pick up smoothly from airport baggage-mix-up leads and organize rapid exchanges using crisp time markers.', 'Prolonger avec précision une amorce de valise échangée à l’aéroport grâce aux repères chronologiques.'),
    [
      b('Continue directly from the luggage shock without changing cities or flights', 'Enchaîner directement sur la découverte du bagage sans modifier villes ni vols'),
      b('Trace the exchange step by step with time connectors (entre-temps, peu après, le soir même)', 'Suivre les étapes de l’échange avec entre-temps, peu après et le soir même'),
      b('Use accurate airport and luggage collocations in past tenses', 'Employer le lexique exact de l’aéroport et des bagages au passé'),
    ],
    12,
    [
      exam(
        b('Travel & Transit Leads in TEF Section A', 'Les imprévus de voyage en section A du TEF'),
        b(
          'Airport, train, and hotel mishaps test your ability to keep **a clean chronological timeline** without dropping key details from the prompt (airports, flight routes, room numbers, exact objects inside bags). Stay in **the past tense**, explain the swap logically with **plus-que-parfait**, and land on a practical, positive outcome in **95-120 words**.',
          'Les imprévus d’avion, de train ou d’hôtel évaluent la **clarté chronologique** et le respect exact des indices de l’amorce (itinéraire, numéro de chambre, contenu de valise). Restez au **passé**, éclairez la confusion au **plus-que-parfait** et concluez par une issue concrète en **95 à 120 mots**.',
        ),
      ),
      card(
        b('The Suitcase-Swap Timeline', 'Chronologie en 3 temps d’une valise échangée'),
        b(
          'Keep every travel-mix-up continuation clear by linking three rapid moments:',
          'Enchaînez trois étapes limpides pour résoudre une erreur de bagage :',
        ),
        {
          ex: [
            ['1. Vérification : Sidéré, le voyageur a examiné l’étiquette et aperçu un autre nom.', b('Immediate check on the luggage tag.', 'Vérification immédiate de l’étiquette.')],
            ['2. Explication (PQP) : Sur le tapis roulant, une passagère avait pris le mauvais bagage par erreur.', b('Explain the swap using plus-que-parfait.', 'Expliquez l’échange au plus-que-parfait.')],
            ['3. Échange & chute : Contactée par l’aéroport, elle lui a rapporté son ordinateur dès le soir même.', b('Arrange the swap cleanly and wrap up.', 'Organisez l’échange concret avec une chute nette.')],
          ],
        },
      ),
      flash(
        b('Airport & baggage mishap vocabulary', 'Lexique de l’aéroport et des bagages'),
        [
          ['un tapis à bagages', b('baggage claim carousel', 'tapis roulant où l’on récupère les valises')],
          ['une étiquette', b('a luggage tag / label', 'petite fiche indiquant le nom du passager')],
          ['échanger par erreur', b('to swap by mistake', 'prendre la chose de quelqu’un sans le vouloir')],
          ['le comptoir des réclamations', b('baggage claims desk', 'guichet chargé des objets perdus ou échangés')],
          ['en main propre', b('in person / directly by hand', 'remis directement d’une personne à l’autre')],
          ['entre-temps', b('meanwhile / in the meantime', 'pendant ce même moment')],
        ],
      ),
      doc(
        LEAD_VALISE_YUL,
        b('Which opening sentence links seamlessly onto LEAD_VALISE_YUL while preserving every lead detail?', 'Quelle phrase d’ouverture prolonge le mieux LEAD_VALISE_YUL en respectant tous ses repères ?'),
        [
          b('Sidéré devant le contenu inattendu, le consultant a aussitôt vérifié l’étiquette accrochée à la poignée et découvert le nom d’une autre passagère.', 'Sidéré devant le contenu inattendu, le consultant a aussitôt vérifié l’étiquette accrochée à la poignée et découvert le nom d’une autre passagère.'),
          b('Le consultant français était en vacances à Toronto après un train depuis New York.', 'Le consultant français était en vacances à Toronto après un train depuis New York.'),
          b('À sa grande stupeur, un voyageur français a ouvert sa valise noire à l’hôtel.', 'À sa grande stupeur, un voyageur français a ouvert sa valise noire à l’hôtel.'),
          b('Je pense qu’il faut toujours attacher un ruban coloré sur sa valise à Paris.', 'Je pense qu’il faut toujours attacher un ruban coloré sur sa valise à Paris.'),
        ],
        {
          explain: b('Moves directly from discovering the ski boots and bouquet to inspecting the luggage tag without repeating the lead or altering Paris/Montréal.', 'Passe aussitôt de la découverte des bottes à la lecture de l’étiquette sans répéter l’amorce ni changer de villes.'),
        },
      ),
      mc(
        P.best,
        [
          'Pendant ce temps, la skieuse, qui avait pris par erreur la valise identique sur le tapis roulant de Montréal-Trudeau, s’est aperçue de la méprise à son tour.',
          'Pendant ce temps, la skieuse a jeté l’ordinateur dans la neige et a acheté des vêtements neufs.',
          'Alors la valise a disparu à Paris pour toujours sans aucune explication logique.',
          'La police a arrêté le consultant à l’hôtel parce qu’il avait des bottes de ski.',
        ],
        {
          fr: 'Quelle phrase explique le plus logiquement l’échange des deux valises noires ?',
          explain: b('Connects the identical black hard-shell suitcases on the Montréal-Trudeau carousel using plus-que-parfait (avait pris).', 'Explique logiquement l’échange des deux valises noires identiques sur le tapis de Montréal-Trudeau.'),
        },
      ),
      mc(
        P.best,
        [
          'Après un rapide appel au comptoir de la compagnie, les deux voyageurs se sont retrouvés dans un café du centre-ville pour procéder à l’échange.',
          'Après deux mois d’attente, le consultant est rentré à Paris sans revoir son ordinateur.',
          'Finalement, chacun a décidé de garder la valise de l’autre comme souvenir de voyage.',
          'Et voilà, le consultant a écrit un livre entier sur les bottes de ski.',
        ],
        {
          fr: 'Quelle résolution convient le mieux au rythme alerte d’une brève de presse B1 ?',
          explain: b('Fast, realistic meeting at a downtown café arranged via the airline desk resolves both sides smoothly.', 'Une rencontre rapide via le comptoir aérien offre une résolution crédible et vivante.'),
        },
      ),
      gap(
        P.completeText,
        '___, le voyageur a téléphoné au comptoir des réclamations. ___, une autre passagère ___ le même modèle de valise au moment de quitter l’aérogare.',
        [['À sa grande stupeur'], ['Entre-temps'], ['avait pris']],
        {
          choices: [
            ['À sa grande stupeur', 'En dépit de', 'À parts égales'],
            ['Entre-temps', 'Demain', 'Jamais'],
            ['avait pris', 'prendra', 'prenait'],
          ],
          explain: b('À sa grande stupeur (to his astonishment), Entre-temps (meanwhile), avait pris (plus-que-parfait prior action).', '« À sa grande stupeur », « Entre-temps » et l’antériorité « avait pris ».'),
        },
      ),
      ord(
        P.order,
        'Les deux voyageurs ont échangé leurs valises identiques à la sortie de l’aéroport.',
        {
          tr: b('The two travelers swapped their identical suitcases at the airport exit.', 'Les deux voyageurs ont échangé leurs valises identiques à la sortie de l’aéroport.'),
          extra: ['souvent'],
          explain: b('Les deux voyageurs + ont échangé + leurs valises identiques + à la sortie de l’aéroport.', 'Accord pluriel : leurs valises identiques.'),
        },
      ),
      pairs(
        P.match,
        [
          ['le tapis à bagages', b('luggage carousel', 'bande roulante à l’arrivée des vols')],
          ['en main propre', b('personally handed over', 'remis directement de main à main')],
          ['sidéré', b('stunned / dumbfounded', 'frappé d’un grand étonnement')],
          ['une correspondance', b('a flight or train connection', 'changement d’avion ou de train')],
        ],
      ),
      conj(
        'reconnaître',
        b('Passé composé (recognizing one’s bag or mistake)', 'Passé composé (reconnaître un bagage ou une erreur)'),
        [
          ['j’', 'ai reconnu'],
          ['tu', 'as reconnu'],
          ['il / elle', 'a reconnu'],
          ['nous', 'avons reconnu'],
          ['vous', 'avez reconnu'],
          ['ils / elles', 'ont reconnu'],
        ],
        {
          given: [0, 3],
          explain: b('Reconnaître follows connaître: avoir + reconnu (drops the circumflex on u).', 'Reconnaître suit connaître : avoir + reconnu (sans accent circonflexe).'),
        },
      ),
    ],
    [
      b('Keep every flight route, suitcase detail, and city exact when continuing travel leads.', 'Respectez chaque itinéraire, modèle de bagage et ville de l’amorce.'),
      b('Use entre-temps and plus-que-parfait to link two travelers’ timelines smoothly.', 'Reliez les deux parcours simultanés grâce à entre-temps et au plus-que-parfait.'),
      b('Solve airport swaps briskly via the airline claims desk and a realistic handover.', 'Dénouez l’échange vite via le comptoir des réclamations et une remise en main propre.'),
    ],
    [
      ['sidéré', b('astounded / stunned', 'extrêmement surpris')],
      ['entre-temps', b('meanwhile / in the meantime', 'pendant ce laps de temps')],
      ['en main propre', b('in person / by hand', 'directement à la personne concernée')],
      ['une coque rigide', b('hard-shell suitcase exterior', 'enveloppe dure d’une valise')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eea-06-l2-trains-hotels-double-booking', 'tef26-eea-06-l2-trains-manques-et-reservations'],
    b('Missed trains & hotel double-bookings', 'Trains manqués et doubles réservations d’hôtel'),
    b('Narrate booking glitches and transit delays calmly using passive verbs, cause markers, and smart hospitality fixes.', 'Raconter erreurs de réservation et retards de train grâce au passif, aux marqueurs de cause et à une solution hôtelière.'),
    [
      b('Replace angry personal complaints with neutral passive explanations', 'Remplacer plaintes personnelles par des explications neutres au passif'),
      b('Use cause phrases (en raison d’une panne, à la suite d’une erreur de saisie) accurately', 'Employer avec justesse en raison de et à la suite d’une erreur de saisie'),
      b('Close hotel double-booking leads with upgrades or unexpected coincidences', 'Conclure une double réservation par un surclassement ou une coïncidence souriante'),
    ],
    12,
    [
      trap(
        b('Cut angry reviews from your press story!', 'Bannissez le ton de plainte client !'),
        b(
          'When a hotel assigns the same room twice, TEF candidates sometimes write like an angry travel review: *« C’est inacceptable, le réceptionniste ne savait rien faire ! »* Keep the press detached and factual: **En raison d’une panne informatique, la chambre avait été attribuée deux fois.**',
          'Devant une double réservation, évitez le ton d’avis client furieux (*« C’est scandaleux ! »*). Restez neutre et factuel comme un journaliste : **En raison d’une panne informatique, la chambre avait été attribuée deux fois.**',
        ),
      ),
      tip(
        b('Two passive patterns for travel glitches', 'Deux tournures passives idéales pour les pannes'),
        b(
          'Passive *plus-que-parfait* shows the technical glitch before arrival: **La suite avait déjà été réservée en ligne.** Passive *passé composé* shows the immediate fix: **Les deux voyageurs ont été surclassés sans frais.**',
          'Le **passif au plus-que-parfait** explique l’erreur antérieure (**La chambre avait déjà été réservée**). Le **passif au passé composé** montre la solution (**Les clients ont été surclassés sans frais**).',
        ),
      ),
      flash(
        b('Hotel & rail incident vocabulary', 'Lexique des pannes d’hôtel et de train'),
        [
          ['une panne informatique', b('a computer system outage/glitch', 'dysfonctionnement du logiciel de réservation')],
          ['attribuer une chambre', b('to assign a room', 'donner un numéro de chambre à un client')],
          ['surclasser', b('to upgrade (a guest or seat)', 'offrir une catégorie supérieure sans supplément')],
          ['sans frais supplémentaires', b('at no extra charge', 'gratuitement, sans payer davantage')],
          ['une rame immobilisée', b('a halted train / subway set', 'train arrêté sur les voies')],
          ['prendre en charge', b('to cover costs / look after', 'payer ou organiser l’accueil d’un usager')],
        ],
      ),
      doc(
        LEAD_HOTEL_QUEBEC,
        b('Which sentence best explains how the two strangers both received keycards to room 304 in Vieux-Québec?', 'Quelle phrase explique le mieux comment deux inconnus ont reçu la clé de la chambre 304 ?'),
        [
          b('En raison d’une mise à jour nocturne du logiciel, la réception avait involontairement attribué la chambre 304 aux deux réservations.', 'En raison d’une mise à jour nocturne du logiciel, la réception avait involontairement attribué la chambre 304 aux deux réservations.'),
          b('Un des deux voyageurs avait fabriqué une fausse carte magnétique devant le château.', 'Un des deux voyageurs avait fabriqué une fausse carte magnétique devant le château.'),
          b('L’hôtel était entièrement vide mais les deux clients ont voulu partager un seul lit.', 'L’hôtel était entièrement vide mais les deux clients ont voulu partager un seul lit.'),
          b('Moi, je vérifie toujours deux fois ma chambre d’hôtel avant le carnaval.', 'Moi, je vérifie toujours deux fois ma chambre d’hôtel avant le carnaval.'),
        ],
        {
          explain: b('Passive plus-que-parfait + realistic software glitch explains why both guests held valid keycards in a sold-out hotel.', 'Le bug informatique au plus-que-parfait explique de façon neutre et crédible la présence de deux cartes valides.'),
        },
      ),
      mc(
        P.best,
        [
          'Après avoir présenté ses excuses, la direction a débloqué une suite voisine réservée pour les imprévus et surclassé le second arrivant sans frais.',
          'La direction a fermé les portes et laissé les deux voyageurs dormir dehors dans la neige.',
          'Les deux clients se sont disputés toute la nuit dans le couloir devant le réceptionniste.',
          'Le réceptionniste est parti en vacances le lendemain sans laisser de message.',
        ],
        {
          fr: 'Comment l’hôtel règle-t-il l’incident de façon plausible dans une brève B1 ?',
          explain: b('Releasing an emergency reserve suite and upgrading one guest at no cost provides a realistic, polite hospitality fix.', 'Débloquer une suite de secours et surclasser sans frais offre une issue hôtelière plausible.'),
        },
      ),
      gap(
        P.completeText,
        '___ une erreur de synchronisation, la chambre 304 ___ à deux clients différents. Confuse, la réceptionniste ___ deux suites supérieures pour compenser le désagrément.',
        [['En raison d’'], ['avait été attribuée'], ['a aussitôt proposé']],
        {
          choices: [
            ['En raison d’', 'Grâce à', 'Afin de'],
            ['avait été attribuée', 'attribuait', 'est attribuée'],
            ['a aussitôt proposé', 'proposait déjà', 'proposera'],
          ],
          explain: b('En raison d’ (because of a glitch), avait été attribuée (passive plus-que-parfait), a aussitôt proposé (immediate fix).', '« En raison d’une erreur », passif antérieur « avait été attribuée », puis action immédiate « a aussitôt proposé ».'),
        },
      ),
      sort(
        b('Sort into Neutral press reporting or Angry / informal complaint.', 'Classez : Ton journalistique neutre ou Plainte familière à éviter.'),
        [b('Neutral press reporting', 'Ton journalistique neutre'), b('Angry / informal complaint', 'Plainte familière')],
        [
          ['En raison d’un incident technique, le départ du train a été retardé de deux heures.', 0],
          ['Cet hôtel est vraiment mal organisé et je n’y remettrai jamais les pieds !', 1],
          ['La direction a aussitôt offert le petit-déjeuner pour compenser le contretemps.', 0],
          ['Franchement, les employés étaient nuls et n’ont rien compris à la panne.', 1],
          ['Un hébergement d’urgence a été mis en place pour les passagers en correspondance.', 0],
          ['C’était un cauchemar total, j’ai trop galéré toute la nuit.', 1],
        ],
      ),
      ord(
        P.order,
        'La réceptionniste a surclassé les deux clients sans frais supplémentaires.',
        {
          tr: b('The receptionist upgraded both guests at no extra charge.', 'La réceptionniste a surclassé les deux clients sans frais supplémentaires.'),
          extra: ['malgré'],
          explain: b('La réceptionniste + a surclassé + les deux clients + sans frais supplémentaires.', 'Vocabulaire hôtelier clé : surclasser + sans frais supplémentaires.'),
        },
      ),
      pairs(
        P.match,
        [
          ['un surclassement', b('a complimentary upgrade', 'passage en catégorie supérieure')],
          ['prendre en charge', b('to arrange / cover expenses', 'assumer les frais et la logistique')],
          ['en raison de', b('due to / owing to', 'à cause de (style soigné)')],
          ['un contretemps', b('an unexpected setback / delay', 'imprévu qui retarde un programme')],
        ],
      ),
      conj(
        'prévoir',
        b('Plus-que-parfait (what had been planned before the trip)', 'Plus-que-parfait (ce qui avait été organisé avant le départ)'),
        [
          ['j’', 'avais prévu'],
          ['tu', 'avais prévu'],
          ['il / elle', 'avait prévu'],
          ['nous', 'avions prévu'],
          ['vous', 'aviez prévu'],
          ['ils / elles', 'avaient prévu'],
        ],
        {
          given: [0, 3],
          explain: b('Prévoir takes avoir + prévu (regular -u participle).', 'Prévoir se conjugue avec avoir + prévu.'),
        },
      ),
      mc(
        P.best,
        [
          'Amusés par le quiproquo, les deux voyageurs ont découvert au petit-déjeuner qu’ils venaient du même village et ont partagé un café.',
          'Le carnaval de Québec a été annulé à cause de cette chambre 304.',
          'Et voilà comment il ne faut jamais réserver d’hôtel en hiver.',
          'Les deux inconnus ne se sont plus jamais parlé après ce terrible incident.',
        ],
        {
          fr: 'Quelle chute ajoute une touche humaine souriante à la scène du Vieux-Québec ?',
          explain: b('Turning an awkward midnight mix-up into a cheerful breakfast discovery makes a classic warm local-press ending.', 'Une coïncidence souriante au petit-déjeuner boucle avec chaleur la méprise nocturne.'),
        },
      ),
    ],
    [
      b('Use passive plus-que-parfait (avait été attribuée) and en raison de to keep hotel/transit causes neutral.', 'Employez le passif antérieur (avait été attribuée) et en raison de pour rester neutre.'),
      b('Replace subjective complaints with concrete fixes (surclasser sans frais, prendre en charge).', 'Remplacez les plaintes subjectives par des mesures concrètes (surclassement, prise en charge).'),
      b('A friendly coincidence or breakfast chat makes an ideal closing for hotel-room mix-ups.', 'Une rencontre amicale le lendemain offre une chute chaleureuse aux erreurs de chambre.'),
    ],
    [
      ['une panne informatique', b('a software / IT outage', 'problème technique d’ordinateur ou réseau')],
      ['surclasser', b('to upgrade', 'offrir une chambre ou place de catégorie supérieure')],
      ['sans frais supplémentaires', b('at no extra cost', 'gratuitement, sans supplément')],
      ['un contretemps', b('a hitch / setback', 'incident imprévu qui retarde')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eea-06-l3-stranded-passengers-simulation', 'tef26-eea-06-l3-voyageurs-bloques-simulation'],
    b('Stranded travelers & hospitality simulation', 'Voyageurs bloqués : simulation et dialogue'),
    b('Practice timed reading of severe-weather transit leads, link causes to results with si bien que, and interview a local host.', 'Traiter en temps limité des incidents météo de transport, relier cause et effet par si bien que et interroger un hôte local.'),
    [
      b('Link transit breakdowns to community shelter using si bien que and c’est pourquoi', 'Relier pannes de transport et accueil citoyen grâce à si bien que et c’est pourquoi'),
      b('Distinguish cause connectors from consequence connectors accurately', 'Distinguer avec rigueur les marqueurs de cause et de conséquence'),
      b('Extract logistical facts and warm hospitality quotes in a live dialogue', 'Recueillir faits logistiques et citations chaleureuses lors d’un dialogue'),
    ],
    13,
    [
      card(
        b('From stranded transit to warm shelter', 'Du blocage ferroviaire à l’accueil villageois'),
        b(
          'In TEF snowstorm or ferry-cancellation leads, link three elements smoothly:\n1. **Exact obstacle** (*En raison des rafales / de la neige sur les aiguillages...*).\n2. **Immediate consequence** (*...si bien que la circulation a été interrompue jusqu’au matin*).\n3. **Local mobilization** (*Alertée, la mairie a ouvert le gymnase avec lits de camp et boissons chaudes*).',
          'Dans une brève d’intempéries, reliez trois éléments nets :\n1. **Obstacle exact** (*En raison des rafales / de la neige sur les voies...*).\n2. **Conséquence directe** (*...si bien que le trafic a été interrompu jusqu’au matin*).\n3. **Accueil local** (*Alertée, la mairie a ouvert sa salle avec couvertures et soupe chaude*).',
        ),
      ),
      doc(
        LEAD_TRAIN_TOULOUSE,
        b('Which continuation keeps 100% coherence with LEAD_TRAIN_TOULOUSE (120 passengers, rural town near Toulouse, snow)?', 'Quelle suite respecte intégralement LEAD_TRAIN_TOULOUSE (120 passagers, neige, commune près de Toulouse) ?'),
        [
          b('Prévenu par le contrôleur, le maire de ce village a immédiatement ouvert la salle des fêtes et mobilisé les habitants pour servir thé chaud et couvertures.', 'Prévenu par le contrôleur, le maire de ce village a immédiatement ouvert la salle des fêtes et mobilisé les habitants pour servir thé chaud et couvertures.'),
          b('Les cent vingt passagers ont traversé la rivière à la nage sous le soleil brûlant de juillet.', 'Les cent vingt passagers ont traversé la rivière à la nage sous le soleil brûlant de juillet.'),
          b('Le train a finalement continué sa route jusqu’à Montréal sans s’arrêter.', 'Le train a finalement continué sa route jusqu’à Montréal sans s’arrêter.'),
          b('Tout le monde est resté dans le train sans chauffage pendant trois semaines.', 'Tout le monde est resté dans le train sans chauffage pendant trois semaines.'),
        ],
        {
          timer: 45,
          explain: b('Turning the nearby rural village into a welcoming shelter directly answers the frozen train and 120 passengers.', 'L’ouverture de la salle des fêtes par la commune voisine prolonge logiquement l’arrêt face au village.'),
        },
      ),
      doc(
        LEAD_FERRY_TADOUSSAC,
        b('What plausible solution fits LEAD_FERRY_TADOUSSAC (40 motorists stranded, motels full)?', 'Quelle suite réaliste correspond à LEAD_FERRY_TADOUSSAC (40 automobilistes bloqués, motels complets) ?'),
        [
          b('En apprenant que quarante personnes étaient bloquées, l’école primaire et plusieurs familles de Tadoussac ont offert lits d’appoint et repas chauds pour la nuit.', 'En apprenant que quarante personnes étaient bloquées, l’école primaire et plusieurs familles de Tadoussac ont offert lits d’appoint et repas chauds pour la nuit.'),
          b('Les automobilistes ont construit un pont en bois sur le Saint-Laurent en deux heures.', 'Les automobilistes ont construit un pont en bois sur le Saint-Laurent en deux heures.'),
          b('Les quarante voyageurs ont pris une chambre dans les motels qui étaient pourtant complets.', 'Les quarante voyageurs ont pris une chambre dans les motels qui étaient pourtant complets.'),
          b('Le traversier a traversé malgré les rafales sans aucun problème technique.', 'Le traversier a traversé malgré les rafales sans aucun problème technique.'),
        ],
        {
          timer: 45,
          explain: b('Since motels were already full, opening the local school or private homes maintains strict coherence.', 'Puisque les motels affichaient complet, l’ouverture de l’école ou des maisons respecte l’amorce.'),
        },
      ),
      mc(
        P.best,
        [
          'La neige a rapidement bloqué les aiguillages, si bien que les cent vingt usagers ont dû passer la nuit dans le village voisin.',
          'La neige a rapidement bloqué les aiguillages, en raison de que les cent vingt usagers sont restés.',
          'La neige a bloqué les aiguillages, malgré que les usagers soient entrés au village.',
          'La neige a bloqué les aiguillages, grâce à quoi le train a roulé plus vite.',
        ],
        {
          fr: 'Quelle phrase relie correctement la cause météo à sa conséquence logique ?',
          explain: b('Si bien que + indicative introduces a natural factual result ("with the result that").', '« Si bien que » suivi de l’indicatif exprime exactement la conséquence logique.'),
        },
      ),
      dlg(
        b('Reporter call: Village hospitality after the snow halt', 'Entretien : l’accueil villageois après l’arrêt du train'),
        b('A reporter speaks with hotel & restaurant host Nadia in the village near Toulouse.', 'Un journaliste interroge Nadia, restauratrice dans le village voisin près de Toulouse.'),
        [['Journaliste', 'm'], ['Nadia', 'f2']],
        [
          [0, 'Nadia, comment le village s’est-il organisé lorsque le convoi s’est immobilisé sans chauffage ?', 'Nadia, how did the village organize when the train stalled without heating?'],
          [1, {
            options: [
              'En moins de vingt minutes, la mairie a chauffé la salle polyvalente pendant que nous préparions de grands marmites de soupe.',
              'Personne n’était disponible alors les voyageurs ont attendu dans le noir.',
              'Nous avons vendu des sandwichs hors de prix à tout le monde sur le quai.',
            ],
            explain: b('Rapid timing + concrete warm soup + village hall sets up a lively local press narrative.', 'Délai précis, salle chauffée et soupe chaude fournissent une matière journalistique vivante.'),
          }],
          [0, 'Quand les voyageurs ont-ils pu repartir vers Toulouse ?', 'When were the travelers able to head back toward Toulouse?'],
          [1, {
            options: [
              'Dès huit heures le lendemain matin, une fois les voies dégagées : plusieurs passagers nous ont promis de revenir cet été.',
              'Ils ont tous déménagé dans notre village et abandonné leur train.',
              'Je ne sais pas, je suis partie avant leur réveil.',
            ],
            explain: b('Exact departure time + warm promise to return in summer gives a classic happy press ending.', 'L’heure de reprise et la promesse de revenir cet été forment une excellente chute.'),
          }],
        ],
      ),
      dict(
        'La mairie a ouvert ses portes afin d’accueillir les passagers bloqués par la neige.',
        {
          voice: 'm2',
          hint: b('Watch plural agreement on bloqués (masculine plural for passagers).', 'Attention à l’accord de « bloqués » avec « les passagers ».'),
        },
      ),
      gap(
        P.completeText,
        'Le convoi s’est ___ en pleine campagne, ___ les habitants du hameau ont ouvert la salle communale et accueilli ___ les voyageurs frigorifiés.',
        [['immobilisé'], ['si bien que'], ['chaleureusement']],
        {
          choices: [
            ['immobilisé', 'décollé', 'surclassé'],
            ['si bien que', 'en raison de', 'faute de'],
            ['chaleureusement', 'brutalement', 'rarement'],
          ],
          explain: b('S’est immobilisé (came to a standstill), si bien que (so that / with the result that), chaleureusement (warmly).', '« S’est immobilisé », « si bien que » (conséquence) et « chaleureusement ».'),
        },
      ),
      sort(
        b('Sort each connector: Introduces a CAUSE or Introduces a CONSEQUENCE.', 'Classez chaque connecteur : Cause ou Conséquence.'),
        [b('Cause (reason)', 'Cause'), b('Consequence (result)', 'Conséquence')],
        [
          ['en raison d’une chute de neige', 0],
          ['si bien que le trafic a cessé', 1],
          ['faute de visibilité suffisante', 0],
          ['c’est pourquoi les secours sont venus', 1],
          ['à la suite d’une panne électrique', 0],
          ['par conséquent, l’hôtel a ouvert ses salons', 1],
        ],
      ),
      ord(
        P.order,
        'Aucun voyageur n’a dû dormir dans le train grâce à l’accueil des habitants.',
        {
          tr: b('Not a single traveler had to sleep on the train thanks to the residents’ welcome.', 'Aucun voyageur n’a dû dormir dans le train grâce à l’accueil des habitants.'),
          extra: ['toujours'],
          explain: b('Aucun voyageur + n’a dû dormir + dans le train + grâce à l’accueil des habitants.', 'Négation « Aucun… ne » sans « pas », suivie de grâce à.'),
        },
      ),
      conj(
        'accueillir',
        b('Passé composé (welcoming stranded passengers)', 'Passé composé (accueillir des voyageurs bloqués)'),
        [
          ['j’', 'ai accueilli'],
          ['tu', 'as accueilli'],
          ['il / elle', 'a accueilli'],
          ['nous', 'avons accueilli'],
          ['vous', 'avez accueilli'],
          ['ils / elles', 'ont accueilli'],
        ],
        {
          given: [0, 3],
          explain: b('Notice the spelling -cueill- before -i in accueillir -> accueilli.', 'Attention à l’orthographe -cueill- dans accueilli.'),
        },
      ),
    ],
    [
      b('Pair cause markers (en raison de, faute de) with consequence markers (si bien que, par conséquent).', 'Associez connecteurs de cause (en raison de) et de conséquence (si bien que).'),
      b('Verify every constraint in the prompt (e.g., "all motels full") so your fix never contradicts it.', 'Respectez chaque contrainte de l’amorce (par ex. motels complets) pour rester logique.'),
      b('Close stranded-passenger articles with resumption time and genuine gratitude.', 'Concluez par l’heure de reprise du trafic et la reconnaissance des voyageurs.'),
    ],
    [
      ['immobiliser', b('to bring to a standstill / halt', 'arrêter complètement un véhicule')],
      ['si bien que', b('so that / with the result that', 'introduit la conséquence directe d’un fait')],
      ['un lit d’appoint', b('a camp bed / extra fold-out bed', 'lit provisoire installé en secours')],
      ['dégager les voies', b('to clear the tracks / roads', 'retirer la neige ou les obstacles pour circuler')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eea-06-l4-guided-travel-writing', 'tef26-eea-06-l4-atelier-ecriture-voyage'],
    b('Drafting & polishing travel news stories', 'Atelier rédaction : récit d’imprévu de voyage'),
    b('Analyze a wrong-flight Nice lead, prevent impossible teleportations or broken timelines, and write a clean 85-130 word draft.', 'Analyser une amorce d’erreur d’avion au départ de Nice, éviter les invraisemblances chronologiques et rédiger un récit complet de 85 à 130 mots.'),
    [
      b('Prevent timeline gaps in boarding and flight-diversion stories', 'Éviter ruptures chronologiques et invraisemblances dans un récit d’avion'),
      b('Integrate plus-que-parfait cause + airline rebooking resolution smoothly', 'Enchaîner cause au plus-que-parfait et prise en charge aérienne réaliste'),
      b('Produce a well-paced 85-130 word travel-mishap continuation with a light quote', 'Rédiger une suite fluide de 85 à 130 mots terminée par une citation souriante'),
    ],
    13,
    [
      tip(
        b('Avoid impossible jumps in travel stories!', 'Évitez les sauts irréalistes en vol ou en gare !'),
        b(
          'In boarding-error stories, keep every physical step realistic: the passenger cannot suddenly turn the plane around in mid-air or jump off! Instead: **realizes the mix-up mid-flight -> speaks calmly with cabin crew -> airline rebooks return flight and hotel upon landing**.',
          'Dans une erreur d’embarquement, respectez le réalisme : on ne fait pas demi-tour en plein vol ! Enchaînez logiquement : **prise de conscience en cabine -> échange avec le personnel -> prise en charge à l’atterrissage**.',
        ),
      ),
      doc(
        LEAD_VOL_NICE,
        b('Which travel details in LEAD_VOL_NICE must stay completely intact?', 'Quels repères de LEAD_VOL_NICE doivent rester parfaitement intacts ?'),
        [
          b('Departure from Nice airport, a rushed passenger by the window, and an unexpected announcement welcoming passengers to Marrakech.', 'Départ de l’aéroport de Nice, passager pressé près du hublot et annonce d’arrivée prochaine à Marrakech.'),
          b('A missed high-speed train between Lyon and Geneva.', 'Un TGV manqué entre Lyon et Genève.'),
          b('A lost suitcase at Montréal airport containing ski boots.', 'Une valise perdue à l’aéroport de Montréal contenant des bottes de ski.'),
          b('An emergency landing in Marseille before takeoff.', 'Un atterrissage d’urgence à Marseille avant le décollage.'),
        ],
      ),
      mc(
        P.best,
        [
          'En vérifiant sa carte d’embarquement froissée, il a compris le quiproquo : deux vols partaient presque simultanément de portes voisines, et l’agent avait laissé passer le billet par distraction.',
          'Le pilote a arrêté l’avion au milieu de la mer Méditerranée pour le déposer dans un bateau.',
          'Le voyageur avait acheté un billet pour Marrakech mais il avait oublié où il voulait aller.',
          'Aujourd’hui l’homme regarde par le hublot et il demande où va cet avion.',
        ],
        {
          fr: 'Quelle explication rend crédible l’erreur d’embarquement de LEAD_VOL_NICE ?',
          explain: b('Two simultaneous flights at adjacent gates + distraction at boarding gives a believable, everyday airport explanation.', 'Deux vols simultanés à des portes voisines expliquent simplement la confusion sans invraisemblance.'),
        },
      ),
      mc(
        P.best,
        [
          'Fort heureusement, la compagnie aérienne a pris en charge son hébergement ainsi que son billet retour vers Bordeaux dès le lendemain matin.',
          'Ensuite il a marché de Marrakech jusqu’à Nice pendant trois semaines.',
          'Les passagers l’ont obligé à payer mille euros d’amende pendant le vol.',
          'Voilà pourquoi il ne faut jamais s’asseoir près du hublot sans regarder les panneaux.',
        ],
        {
          fr: 'Quelle suite logistique conclut le plus fidèlement ce fait divers aérien ?',
          explain: b('Airline covering overnight stay and next-morning return flight is standard, credible press reporting.', 'La prise en charge de la nuit d’hôtel et du vol retour dès le lendemain reflète la réalité aérienne.'),
        },
      ),
      gap(
        P.completeText,
        '___, le voyageur avait confondu les deux portes voisines. Alerté sans panique, l’équipage a vérifié qu’il ___ fichier d’embarquement et ___ son retour dès l’atterrissage.',
        [['Au moment d’embarquer'], ['s’était trompé de'], ['a pris en charge']],
        {
          choices: [
            ['Au moment d’embarquer', 'En main propre', 'Sans frais'],
            ['s’était trompé de', 'avait raison sur', 'avait échangé pour'],
            ['a pris en charge', 'a mis en panne', 'a abandonné'],
          ],
          explain: b('Au moment d’embarquer (when boarding), s’était trompé de (had mistaken the flight/gate), a pris en charge (handled/covered).', '« Au moment d’embarquer », « s’était trompé de » et « a pris en charge ».'),
        },
      ),
      sort(
        b('Logical next beat or Contradicts the lead?', 'Étape logique ou Contradiction avec l’amorce ?'),
        [b('Logical next beat', 'Étape logique'), b('Contradicts the lead', 'Contredit l’amorce')],
        [
          ['Le chef de cabine a rassuré le passager surpris et prévenu l’escale de Marrakech.', 0],
          ['Le voyageur est descendu de l’avion à Nice avant le décollage.', 1],
          ['À l’atterrissage, un agent l’attendait pour réserver un vol retour dès le matin.', 0],
          ['Il avait en réalité pris un train de nuit vers Bordeaux.', 1],
        ],
      ),
      ord(
        P.order,
        'La compagnie aérienne a pris en charge son billet retour dès le soir même.',
        {
          tr: b('The airline covered his return ticket that very evening.', 'La compagnie aérienne a pris en charge son billet retour dès le soir même.'),
          extra: ['hier'],
          explain: b('La compagnie aérienne + a pris en charge + son billet retour + dès le soir même.', 'Expression fixe « prendre en charge » au passé composé.'),
        },
      ),
      conj(
        'repartir',
        b('Passé composé (returning from a mistaken destination - auxiliary être!)', 'Passé composé (repartir avec l’auxiliaire être)'),
        [
          ['je', 'suis reparti'],
          ['tu', 'es reparti'],
          ['il / elle', 'est reparti'],
          ['nous', 'sommes repartis'],
          ['vous', 'êtes repartis'],
          ['ils / elles', 'sont repartis'],
        ],
        {
          given: [0, 3],
          explain: b('Partir and repartir use être as auxiliary: il est reparti, nous sommes repartis.', 'Repartir se conjugue avec être : il est reparti, nous sommes repartis.'),
        },
      ),
      say(
        '« Au moins, j’aurai découvert le ciel de Marrakech sans l’avoir prévu », a plaisanté le voyageur.',
        b('“At least I will have seen the Marrakech sky without having planned it,” joked the traveler.', '« Au moins, j’aurai découvert le ciel de Marrakech sans l’avoir prévu », a plaisanté le voyageur.'),
        { tip: b('Keep the smiling tone crisp before the inverted verb « a plaisanté le voyageur ».', 'Gardez un ton léger sur la citation avant l’incise « a plaisanté le voyageur ». ') },
      ),
      write(
        b('Workshop: Continue the Nice-to-Marrakech boarding mishap (85-130 words)', 'Atelier : poursuivre l’erreur de vol au départ de Nice (85-130 mots)'),
        b('Continue LEAD_VOL_NICE: a rushed traveler boards at Nice airport and hears the captain welcome passengers bound for Marrakech ten minutes after takeoff. Write 85-130 words explaining how the mix-up happened, cabin crew assistance, airline arrangements upon landing, and a light closing quote.', 'Poursuivez LEAD_VOL_NICE : un passager pressé embarque à Nice et entend dix minutes après le décollage que le vol se rend à Marrakech. Rédigez 85 à 130 mots : explication de la confusion, réaction en cabine, prise en charge à l’arrivée et citation souriante.'),
        85,
        130,
        [
          b('Preserves Nice takeoff, window seat, and Marrakech destination', 'Fidèle au départ de Nice, au hublot et à Marrakech'),
          b('Realistic airline explanation (plus-que-parfait) and landing fix', 'Explication crédible au plus-que-parfait et solution aérienne réaliste'),
          b('Crisp quote + humor-tinged closing (85-130 words)', 'Citation brève bien ponctuée et chute souriante (85-130 mots)'),
        ],
        'Sidéré par cette annonce imprévue, l’homme a aussitôt interrogé sa voisine, qui lui a confirmé la destination marocaine. En vérifiant sa carte d’embarquement froissée, il a compris le quiproquo : deux vols partaient presque simultanément de portes voisines, et le personnel n’avait pas remarqué la confusion lors du contrôle. Prévenu avec calme, le chef de cabine a rassuré le passager et contacté le service au sol dès l’atterrissage. Fort heureusement, la compagnie aérienne a pris en charge son hébergement ainsi que son billet retour vers Bordeaux dès le lendemain matin. « Au moins, j’aurai découvert le ciel de Marrakech sans l’avoir prévu », a plaisanté le voyageur.',
        {
          phrases: ['Sidéré par cette annonce...', 'En vérifiant sa carte...', 'Fort heureusement,', 'a plaisanté le voyageur'],
          modelNote: b('104 words: realistic boarding explanation, calm cabin coordination, paid hotel/return flight, and wry quote.', '104 mots : cause crédible, gestion calme en cabine, prise en charge et trait d’humour final.'),
        },
      ),
    ],
    [
      b('Never break physical realism in flight or train stories: solve mix-ups upon arrival or at the next station.', 'Restez fidèle au réel dans les récits de vol ou de train : résolvez l’erreur à l’escale.'),
      b('Remember movement verbs like repartir and parvenir conjugate with être in past tenses.', 'N’oubliez pas l’auxiliaire être pour les verbes de déplacement comme repartir et parvenir.'),
      b('A dry, good-natured traveler quote turns an awkward transit error into a memorable press brief.', 'Une remarque souriante du voyageur donne du relief à la chute du fait divers.'),
    ],
    [
      ['une carte d’embarquement', b('a boarding pass', 'document autorisant à monter dans l’avion')],
      ['le chef de cabine', b('chief flight attendant / purser', 'responsable de l’équipage en cabine')],
      ['l’atterrissage (m.)', b('the landing (aircraft)', 'moment où l’avion touche la piste')],
      ['simultanément', b('simultaneously / at the same time', 'exactement au même moment')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eea-06-l5-graded-assignment', 'tef26-eea-06-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Travel & Hotel Mishaps', 'Devoir noté type TEF : imprévus de voyage'),
    b('Complete a timed TEF B1 exam assignment across airport passport panic, cabin double-booking, grammar mastery, and a full capstone article.', 'Réussir un devoir noté type TEF B1 sur passeport égaré avant un vol, chalet occupé à Charlevoix, grammaire et rédaction finale.'),
    [
      b('Analyze travel and hotel leads rapidly under 40-45 second exam clocks', 'Analyser amorces de voyage et d’hôtel en 40 à 45 secondes'),
      b('Control cause/consequence connectors, passive backstory, and movement verbs with être', 'Maîtriser cause, conséquence, passif antérieur et verbes conjugués avec être'),
      b('Write a complete 85-130 word Section A continuation on the Lyon-Montréal passport race', 'Rédiger une suite complète de 85 à 130 mots sur la course au passeport entre Lyon et Montréal'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Travel, Airport & Hotel Mishaps', 'Devoir noté type TEF : imprévus de voyage'),
        b(
          '**Exam Conditions**: Answer the 8 timed diagnostic questions cleanly (zero penalty on TEF), then compose your **85-130 word** capstone continuation in **20-25 minutes**, preserving **35-40 minutes** for Section B. Check every city, route, and object against the lead.',
          '**Conditions d’examen** : répondez aux 8 questions chronométrées (zéro point négatif au TEF), puis rédigez votre article final (**85 à 130 mots**) en **20 à 25 minutes** afin de garder **35 à 40 minutes** pour la section B. Vérifiez villes, trajets et objets.',
        ),
      ),
      doc(
        LEAD_EXAM_PASSEPORT,
        b('What exact obstacle must your continuation of LEAD_EXAM_PASSEPORT resolve within two hours?', 'Quel obstacle précis votre suite de LEAD_EXAM_PASSEPORT doit-elle résoudre en moins de deux heures ?'),
        [
          b('Recovering the traveler’s passport from the suit jacket mistakenly taken by another dry-cleaner customer before the Lyon-to-Montréal flight closes.', 'Récupérer le passeport dans le costume emporté par erreur par un autre client du pressing avant la fermeture du vol Lyon-Montréal.'),
          b('Buying a brand-new suitcase at Montréal airport after losing luggage.', 'Acheter une valise neuve à l’aéroport de Montréal après une perte de bagage.'),
          b('Canceling a hotel reservation in Charlevoix during a snowstorm.', 'Annuler une réservation d’hôtel à Charlevoix pendant une tempête de neige.'),
          b('Finding a new dry cleaner in Lyon to wash a shirt before next week.', 'Trouver un nouveau pressing à Lyon pour laver une chemise la semaine suivante.'),
        ],
        {
          timer: 45,
          explain: b('The 2-hour countdown before Lyon -> Montréal, the dry cleaner’s suit cover, and the other customer hold the entire tension.', 'Le compte à rebours de deux heures avant Lyon-Montréal et la housse emportée par un autre client portent toute la tension.'),
        },
      ),
      doc(
        LEAD_EXAM_CHALET,
        b('Which continuation best explains LEAD_EXAM_CHALET (Charlevoix storm, wrong cabin with fireplace and hot dinner)?', 'Quelle suite explique le mieux LEAD_EXAM_CHALET (tempête à Charlevoix, cheminée allumée et souper prêt) ?'),
        [
          b('Stupéfaits, ils ont compris en voyant des bottes inconnues qu’ils avaient ouvert le chalet voisin aux serrures identiques, dont le propriétaire venait de leur préparer un accueil chaleureux par erreur.', 'Stupéfaits, ils ont compris en voyant des bottes inconnues qu’ils avaient ouvert le chalet voisin aux serrures identiques, dont le propriétaire venait de leur préparer un accueil chaleureux par erreur.'),
          b('Ils ont immédiatement appelé la police parce qu’un ours sauvage avait cuisiné un dîner chaud.', 'Ils ont immédiatement appelé la police parce qu’un ours sauvage avait cuisiné un dîner chaud.'),
          b('La famille a mangé le souper en silence puis est repartie vers Lyon sous la neige.', 'La famille a mangé le souper en silence puis est repartie vers Lyon sous la neige.'),
          b('Le chalet de Charlevoix s’est effondré aussitôt après qu’ils ont fermé la porte.', 'Le chalet de Charlevoix s’est effondré aussitôt après qu’ils ont fermé la porte.'),
        ],
        {
          timer: 45,
          explain: b('Neighboring cabin with matching keypad/lock or mistaken welcome explains the warm fire and dinner realistically.', 'Le chalet voisin aux codes semblables ou la confusion d’adresse explique feu et souper de façon réaliste.'),
        },
      ),
      mc(
        P.best,
        [
          'Pris de court par ce contretemps, le passager a supplié le gérant de consulter aussitôt son registre afin de joindre l’autre client par téléphone.',
          'Le passager est parti tout de suite vers Montréal sans son passeport en espérant passer quand même.',
          'Hier, le gérant cherche son registre mais il préfère fermer la boutique pour déjeuner.',
          'Je sais que ce client de Lyon était très distrait quand il a pris la mauvaise housse.',
        ],
        {
          timer: 40,
          fr: 'Quelle phrase lance le plus efficacement la suite de LEAD_EXAM_PASSEPORT ?',
          explain: b('Urgent past-tense action (consulting the customer log by phone) launches the 2-hour race cleanly.', 'Action d’urgence au passé (consulter le registre téléphonique) enclenche aussitôt la course contre la montre.'),
        },
      ),
      mc(
        P.best,
        [
          'Amusées par la méprise, les deux familles ont finalement partagé ce repas imprévu devant la cheminée avant que chacun rejoigne son logement.',
          'Finalement, tout le monde a dormi dans la voiture dehors à cause du dîner chaud.',
          'Voilà pourquoi les chalets de Charlevoix sont toujours trop difficiles à trouver.',
          'Cette aventure montre qu’il ne faut jamais partir en voyage en hiver au Québec.',
        ],
        {
          timer: 40,
          fr: 'Quelle chute convient le mieux à la méprise du chalet de Charlevoix ?',
          explain: b('Sharing the unexpected warm meal during a storm before heading next door makes an endearing press ending.', 'Partager ce repas improvisé pendant la tempête avant de rejoindre le bon chalet offre une chute chaleureuse.'),
        },
      ),
      gap(
        P.completeText,
        'Le gérant ___ par erreur le costume à un habitué, ___ le voyageur risquait de manquer son avion. Par chance, l’hôtel a ensuite proposé une navette ___ .',
        [['avait confié'], ['si bien que'], ['sans frais']],
        {
          choices: [
            ['avait confié', 'confie', 'confiera'],
            ['si bien que', 'en raison de', 'malgré'],
            ['sans frais', 'à parts égales', 'par mégarde'],
          ],
          explain: b('Avait confié (plus-que-parfait), si bien que (so that / with the result that), sans frais (free of charge).', 'Antériorité « avait confié », conséquence « si bien que », et « sans frais ».'),
        },
      ),
      gap(
        P.completeText,
        '___ décoller, l’équipage a recompté les bagages ; ___, le sac perdu avait déjà été retrouvé et remis au propriétaire ___ .',
        [['Au moment de'], ['à sa grande surprise'], ['dès le lendemain']],
        {
          choices: [
            ['Au moment de', 'Faute de', 'Grâce à'],
            ['à sa grande surprise', 'en main propre', 'par mégarde'],
            ['dès le lendemain', 'avant-hier', 'simultanément'],
          ],
          explain: b('Au moment de + infinitive (just before taking off), à sa grande surprise (to his great surprise), dès le lendemain (the very next day).', '« Au moment de » + infinitif, « à sa grande surprise » et « dès le lendemain ».'),
        },
      ),
      ord(
        P.order,
        'Grâce à l’aide du commerçant, le voyageur a pu embarquer à temps.',
        {
          tr: b('Thanks to the shopkeeper’s help, the traveler managed to board on time.', 'Grâce à l’aide du commerçant, le voyageur a pu embarquer à temps.'),
          extra: ['jamais'],
          explain: b('Grâce à l’aide du commerçant, + le voyageur + a pu embarquer + à temps.', 'Cause positive « Grâce à » suivie du résultat « a pu embarquer à temps ».'),
        },
      ),
      conj(
        'parvenir',
        b('Passé composé (managing to reach the airport / gate - auxiliary être!)', 'Passé composé (parvenir à temps avec être)'),
        [
          ['je', 'suis parvenu'],
          ['tu', 'es parvenu'],
          ['il / elle', 'est parvenu'],
          ['nous', 'sommes parvenus'],
          ['vous', 'êtes parvenus'],
          ['ils / elles', 'sont parvenus'],
        ],
        {
          given: [0, 3],
          explain: b('Parvenir follows venir and takes être: il est parvenu à enregistrer ses bagages.', 'Parvenir se conjugue avec l’auxiliaire être : il est parvenu à.'),
        },
      ),
      dict(
        'En raison d’une confusion d’étiquettes, la valise avait voyagé jusqu’à Genève.',
        {
          voice: 'f',
          hint: b('Watch plural « d’étiquettes » and plus-que-parfait « avait voyagé ».', 'Attention au pluriel « d’étiquettes » et au plus-que-parfait « avait voyagé ».'),
        },
      ),
      write(
        b('Capstone TEF Section A: The Lyon-Montréal Passport Race (85-130 words)', 'Épreuve finale section A : le passeport avant Montréal (85-130 mots)'),
        b('Continue LEAD_EXAM_PASSEPORT: two hours before his flight from Lyon to Montréal, a traveler realizes his passport is inside the pocket of a suit mistakenly taken by another dry-cleaner customer. Write 85-130 words covering the phone trace, the rapid handover, reaching boarding on time, and a crisp quote.', 'Poursuivez LEAD_EXAM_PASSEPORT : deux heures avant son vol Lyon-Montréal, un voyageur comprend que son passeport est dans un costume emporté par erreur chez le teinturier. Rédigez 85 à 130 mots : appel via le registre, demi-tour du client, embarquement à temps et brève citation.'),
        85,
        130,
        [
          b('Respects Lyon-Montréal, 2-hour deadline, dry cleaner, and suit pocket', 'Fidèle au vol Lyon-Montréal, au délai de 2 h, au pressing et au costume'),
          b('Clean past-tense chain including plus-que-parfait and movement verbs', 'Enchaînement net au passé avec plus-que-parfait et verbes précis'),
          b('Realistic handover + brief witness quote (85-130 words)', 'Échange crédible, citation brève bien ponctuée et 85 à 130 mots'),
        ],
        'Pris de court par ce contretemps, le passager a supplié le gérant de consulter aussitôt son registre de commandes. Par chance, le numéro de téléphone du client qui avait pris le mauvais costume figurait sur le reçu informatique. Joint immédiatement, ce dernier a fait demi-tour sans hésiter alors qu’il roulait déjà vers l’autoroute. Vingt minutes plus tard, l’échange s’est déroulé devant la boutique dans une atmosphère soulagée, et le voyageur a foncé vers l’aéroport en taxi. Il est finalement parvenu à enregistrer ses bagages juste avant la fermeture du comptoir. « Sans ce demi-tour généreux, mes vacances au Québec tombaient à l’eau », a-t-il confié.',
        {
          phrases: ['Pris de court...', 'qui avait pris le mauvais costume', 'Vingt minutes plus tard,', 'est finalement parvenu à'],
          modelNote: b('103 words: fast logistical chain, exact Lyon-Montréal continuity, être-auxiliary precision, and grateful closing quote.', '103 mots : chaîne logique rapide, continuité Lyon-Montréal exacte, maîtrise de parvenir avec être et chute vive.'),
        },
      ),
    ],
    [
      b('In race-against-the-clock travel briefs, track exact time milestones (vingt minutes plus tard, juste avant la fermeture).', 'Dans une course contre la montre, jalonnez le récit d’horaires nets (vingt minutes plus tard, juste avant la fermeture).'),
      b('Double-check movement verbs (partir, repartir, parvenir) so they always use être in past tenses.', 'Vérifiez l’auxiliaire être pour partir, repartir et parvenir.'),
      b('Keep Section A under 20-25 minutes with 95-120 sharp words so Section B stays unhurried.', 'Bouclez la section A en 20 à 25 minutes avec 95 à 120 mots précis pour aborder la section B sereinement.'),
      b('Never contradict weather, full-hotel, or route constraints stated in the prompt.', 'Ne contredisez jamais ni la météo, ni l’état complet des hôtels, ni l’itinéraire imposé.'),
    ],
    [
      ['pris de court', b('caught short / pressed for time', 'pris au dépourvu par manque de temps')],
      ['faire demi-tour', b('to turn around / head back', 'revenir sur ses pas en sens inverse')],
      ['parvenir à', b('to manage / succeed in (takes être)', 'réussir après un effort (auxiliaire être)')],
      ['tomber à l’eau', b('to fall through / be ruined (plans)', 'échouer au dernier moment (projet)')],
      ['un contretemps', b('an unexpected hitch', 'obstacle imprévu qui retarde')],
    ],
  ),
];

export default lessons;
