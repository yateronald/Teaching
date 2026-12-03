import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, exam, flash, gap, hear, lesson, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At A2 on the 2026 TEF Listening exam, public announcements move fast over station, airport, metro, and store loudspeakers. A single 20-second clip packs a track change, a bus detour, a new boarding gate, or a closing deadline. This course trains your ear to catch the exact action, number, and alternative on one play without getting trapped by the original schedule.',
    'Au niveau A2 du TEF Compréhension orale 2026, les annonces publiques s’enchaînent vite dans les gares, aéroports, métros et magasins. En vingt secondes, une voix annonce un changement de voie, une navette de remplacement, une nouvelle porte d’embarquement ou la fermeture des caisses. Ce cours vous entraîne à saisir l’action exacte, le numéro et la solution en une seule écoute.',
  ),
  outcomes: [
    b('Catch track numbers, delays, and platform changes in SNCF, EXO, and VIA Rail announcements', 'Repérer numéros de voie, retards et changements de quai dans les gares'),
    b('Follow metro interruptions, replacement shuttles, and relocated bus stops without panic', 'Comprendre coupures de métro, navettes de bus et arrêts reportés'),
    b('Extract boarding gates, final calls, and baggage carousel numbers at airports', 'Saisir portes d’embarquement, derniers appels et tapis à bagages à l’aéroport'),
    b('Identify store closing cutoffs, lost-item notices, and restricted promos accurately', 'Identifier horaires de fermeture, objets trouvés et conditions de promotions en magasin'),
  ],
};

const C = 'tef26-co-03';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-co-03-l1-train-station-platforms', 'tef26-co-03-l1-annonces-gare-quais'],
    b('Train station announcements & track changes', 'Annonces en gare et changements de quai'),
    b('Recognise SNCF, EXO, and VIA Rail formulas to catch new platforms, delays, and cancellations on one listen.', 'Reconnaître les formules SNCF, EXO et VIA Rail pour saisir nouveau quai, retard ou suppression en une écoute.'),
    [
      b('Distinguish à destination de (going to) from en provenance de (coming from)', 'Distinguer « à destination de » (direction) et « en provenance de » (origine)'),
      b('Catch track switches announced with exceptionnellement or initialement prévu', 'Repérer les changements de voie annoncés par « exceptionnellement » ou « initialement prévu »'),
      b('Separate delay durations from departure times in station broadcasts', 'Distinguer la durée du retard de la nouvelle heure de départ'),
    ],
    12,
    [
      exam(
        b('How TEF A2 tests public station announcements', 'Les annonces en gare au TEF A2'),
        b(
          'In TEF Compréhension orale, public announcements are heard **once only** in a **single-play tunnel** with **zero penalty for guessing**. Station clips love mentioning the **old track first** (voie 4) and then the **new track** (voie 9). Wait for the pivot word (**exceptionnellement, est déplacé, partira finalement**) before clicking!',
          'En Compréhension orale du TEF, les annonces publiques passent **une seule fois** sans retour en arrière et **sans point négatif**. Le piège classique cite d’abord l’**ancien quai** (voie 4), puis le **nouveau quai** (voie 9). Attendez le mot pivot (**exceptionnellement, est déplacé, partira finalement**) avant de valider !',
        ),
      ),
      card(
        b('Core railway announcement formulas', 'Formules fixes des annonces ferroviaires'),
        b(
          'Public speakers rely on predictable phrases. Train your ear to hear the structure behind the echo:',
          'Les haut-parleurs utilisent des phrases très stables. Habituez votre oreille à ces blocs clés :',
        ),
        {
          ex: [
            ['Le train à destination de Québec partira voie six.', b('The train bound for Québec City will depart from track 6.', 'Le train qui va à Québec part du quai 6.')],
            ['Le TGV en provenance de Lyon entre en gare quai B.', b('The TGV arriving from Lyon is pulling into platform B.', 'Le train qui arrive de Lyon entre au quai B.')],
            ['Initialement prévu voie trois, le train est déplacé voie huit.', b('Originally scheduled on track 3, the train is moved to track 8.', 'Prévu au départ voie 3, il part finalement voie 8.')],
          ],
        },
      ),
      flash(
        b('Essential train station vocabulary', 'Vocabulaire des annonces en gare'),
        [
          ['à destination de', b('bound for / heading to', 'en direction de cette ville')],
          ['en provenance de', b('arriving from / coming from', 'qui arrive de cette ville')],
          ['la voie / le quai', b('the track / the platform', 'endroit où l’on monte dans le train')],
          ['supprimé', b('cancelled (train or service)', 'annulé, le train ne circule pas')],
          ['avoir vingt minutes de retard', b('to be twenty minutes delayed', 'partir ou arriver vingt minutes plus tard')],
          ['s’éloigner de la bordure du quai', b('to step back from the platform edge', 'consigne de sécurité avant l’arrivée du train')],
        ],
      ),
      hear(
        'Votre attention s’il vous plaît. Le train express numéro quatre-cent-douze à destination de Lyon, initialement prévu voie trois, partira exceptionnellement voie neuf. Merci de vérifier votre voiture avant de monter.',
        b('Where must passengers go to catch train 412 to Lyon?', 'Où les voyageurs doivent-ils aller pour prendre le train 412 vers Lyon ?'),
        [
          b('To track 9', 'À la voie 9.'),
          b('To track 3', 'À la voie 3.'),
          b('To track 4', 'À la voie 4.'),
          b('To track 12', 'À la voie 12.'),
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('Track 3 was the original platform ("initialement prévu"); the train will exceptionally leave from track 9.', 'La voie 3 était prévue au départ ; le train part exceptionnellement voie 9.'),
        },
      ),
      hear(
        'En raison d’un problème de signalisation, le train VIA Rail en provenance d’Ottawa aura environ vingt-cinq minutes de retard. Son arrivée est désormais estimée à quatorze heures quarante, au quai numéro deux.',
        b('When and where is the train from Ottawa now expected to arrive?', 'Quand et où le train en provenance d’Ottawa doit-il arriver maintenant ?'),
        [
          b('At 2:40 p.m. on platform 2', 'À 14 h 40, au quai numéro 2.'),
          b('At 2:25 p.m. on platform 2', 'À 14 h 25, au quai numéro 2.'),
          b('At 2:40 p.m. on platform 14', 'À 14 h 40, au quai numéro 14.'),
          b('The train is cancelled today.', 'Le train est annulé aujourd’hui.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('25 minutes is the delay duration, while 14 h 40 (2:40 p.m.) is the estimated arrival time on platform 2.', 'Vingt-cinq minutes est la durée du retard ; l’arrivée estimée est à 14 h 40 au quai 2.'),
        },
      ),
      sort(
        b('Listen to each railway phrase and sort it: Change / Problem or Normal Instruction.', 'Écoutez chaque extrait et classez : Changement / Problème ou Consigne normale.'),
        [b('Change / Problem', 'Changement / Problème'), b('Normal Instruction', 'Consigne normale')],
        [
          ['Le train est supprimé en raison d’une panne.', 0],
          ['Éloignez-vous de la bordure du quai.', 1],
          ['La rame partira exceptionnellement voie sept.', 0],
          ['Compostez votre billet avant de monter.', 1],
          ['Le départ est retardé de quinze minutes.', 0],
          ['Préparez votre titre de transport.', 1],
        ],
        {
          listen: true,
          explain: b('"Supprimé", "exceptionnellement", and "retardé" signal disruptions; boarding rules are normal instructions.', '« Supprimé », « exceptionnellement » et « retardé » annoncent une perturbation.'),
        },
      ),
      pairs(
        P.match,
        [
          ['en provenance de', b('arriving from', 'qui vient d’une gare')],
          ['à destination de', b('bound for', 'qui va vers une gare')],
          ['composter un billet', b('to validate a paper ticket', 'valider son billet dans la borne')],
          ['une rame / une voiture', b('a train set / a carriage', 'ensemble du train ou wagon')],
          ['un titre de transport', b('a ticket or transit pass', 'billet ou carte de transport')],
        ],
      ),
      gap(
        P.completeText,
        'Le train à ___ de Montréal, ___ prévu voie cinq, partira finalement ___ huit.',
        [['destination'], ['initialement'], ['voie']],
        {
          choices: [
            ['destination', 'provenance', 'panne'],
            ['initialement', 'jamais', 'gratuitement'],
            ['voie', 'voiture', 'minute'],
          ],
          explain: b('À destination de (bound for), initialement prévu (originally scheduled), voie huit (track 8).', '« À destination de », « initialement prévu », puis « voie huit ».'),
        },
      ),
      ord(
        P.order,
        'Le train partira exceptionnellement du quai quatre.',
        {
          tr: b('The train will exceptionally depart from platform 4.', 'Le train partira exceptionnellement du quai quatre.'),
          extra: ['jamais'],
          explain: b('Subject (Le train) + future verb (partira) + adverb (exceptionnellement) + platform.', 'Sujet + verbe au futur + adverbe + lieu de départ.'),
        },
      ),
      dict(
        'Le train en provenance de Tours entre en gare voie cinq.',
        {
          voice: 'm2',
          hint: b('Watch "en provenance de" and the spelling of "voie" (track).', 'Attention à « en provenance de » et à « voie ».'),
        },
      ),
      say(
        'Excusez-moi, le train pour Québec part bien de la voie neuf ?',
        b('Excuse me, does the train to Québec City leave from track 9?', 'Excusez-moi, le train pour Québec part bien de la voie neuf ?'),
        { tip: b('Keep a clear rising intonation on "neuf ?" to double-check a track change.', 'Faites monter l’intonation sur « neuf ? » pour vérifier un changement de voie.') },
      ),
    ],
    [
      b('Never grab the first track number you hear: listen for "initialement prévu" vs "exceptionnellement".', 'Ne retenez jamais le premier numéro de quai sans vérifier « initialement prévu » et « exceptionnellement ».'),
      b('"À destination de" indicates where the train goes; "en provenance de" indicates where it comes from.', '« À destination de » indique l’arrivée ; « en provenance de » indique la gare de départ.'),
      b('Separate delay length ("vingt minutes de retard") from the new clock time ("quatorze heures quarante").', 'Distinguez la durée du retard de la nouvelle heure annoncée.'),
    ],
    [
      ['à destination de', b('bound for', 'en direction de')],
      ['en provenance de', b('arriving from', 'en venant de')],
      ['initialement prévu', b('originally scheduled', 'prévu au départ')],
      ['la voie / le quai', b('track / platform', 'emplacement de départ du train')],
      ['supprimé', b('cancelled (transit)', 'annulé')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-co-03-l2-metro-bus-disruptions', 'tef26-co-03-l2-incidents-metro-et-bus'],
    b('Metro, tram & bus route disruptions', 'Incidents de métro, tramway et bus'),
    b('Decode transit interruptions, shuttle buses, closed exits, and temporary stops across STM, RATP, and city networks.', 'Décoder coupures de ligne, navettes de remplacement, sorties fermées et arrêts reportés dans le métro et le bus.'),
    [
      b('Understand the difference between a partial interruption and a complete line closure', 'Distinguer interruption partielle entre deux stations et fermeture totale'),
      b('Catch replacement options: navette de bus, arrêt reporté, autre correspondance', 'Repérer les solutions : navette d’autobus, arrêt reporté, correspondance'),
      b('Avoid trap words like "ne dessert pas" and "fermé jusqu’à nouvel ordre"', 'Éviter les pièges avec « ne dessert pas » et « fermé jusqu’à nouvel ordre »'),
    ],
    12,
    [
      trap(
        b('The "ne dessert pas" & partial-closure trap', 'Le piège « ne dessert pas » et coupure partielle'),
        b(
          'In metro and bus alerts, **le bus ne dessert pas la station X** means it **skips** that stop! Also watch the difference between **entre les stations A et B** (only that segment is stopped) and **sur l’ensemble de la ligne** (the whole line is down).',
          'Dans le métro ou le bus, **ne dessert pas la station X** veut dire que le véhicule **n’y marque pas l’arrêt** ! Attention aussi à **entre A et B** (coupure limitée à un tronçon) face à **sur l’ensemble de la ligne** (toute la ligne est arrêtée).',
        ),
      ),
      card(
        b('How transit alerts present a detour', 'La structure d’une annonce de perturbation'),
        b(
          'Almost every metro or bus message follows **Reason -> Impact -> Solution**:',
          'Presque chaque message de transport suit l’ordre **Cause -> Conséquence -> Solution** :',
        ),
        {
          table: {
            head: [b('Stage', 'Étape'), b('Key French phrases', 'Formules clés'), b('What to note', 'À noter')],
            rows: [
              [b('Reason', 'Cause'), 'en raison de travaux / d’un incident technique', b('Why it stopped', 'Pourquoi c’est bloqué')],
              [b('Impact', 'Conséquence'), 'le trafic est interrompu entre… et…', b('Which stops are closed', 'Quelles stations sont coupées')],
              [b('Solution', 'Solution'), 'des navettes gratuites sont mises en place', b('How to keep moving', 'Comment contourner')],
            ],
          },
        },
      ),
      flash(
        b('Metro & bus disruption terms', 'Vocabulaire des incidents métro et bus'),
        [
          ['le trafic est interrompu', b('service is suspended / stopped', 'les rames ne circulent plus')],
          ['une navette de remplacement', b('a replacement shuttle bus', 'bus spécial qui remplace le métro')],
          ['une correspondance', b('a transit transfer / connection', 'changement vers une autre ligne')],
          ['un arrêt reporté', b('a relocated bus stop', 'arrêt déplacé quelques mètres plus loin')],
          ['ne pas desservir', b('to skip / not serve (a stop)', 'ne pas s’arrêter à cette station')],
          ['jusqu’à nouvel ordre', b('until further notice', 'sans heure précise de reprise')],
        ],
      ),
      hear(
        'Chers usagers de la STM, en raison d’un incident technique, le service est interrompu sur la ligne verte entre les stations Berri-UQAM et Honoré-Beaugrand. Des autobus navettes circulent dans les deux sens devant chaque station fermée.',
        b('What should green-line passengers between Berri-UQAM and Honoré-Beaugrand do?', 'Que doivent faire les usagers de la ligne verte entre Berri-UQAM et Honoré-Beaugrand ?'),
        [
          b('Take the replacement shuttle buses running in both directions.', 'Prendre les autobus navettes qui circulent dans les deux sens.'),
          b('Wait on the green-line platform for five minutes.', 'Attendre cinq minutes sur le quai de la ligne verte.'),
          b('Switch to the orange line because no buses are provided.', 'Prendre la ligne orange car aucun bus n’est prévu.'),
          b('Leave the metro because the whole network is closed.', 'Quitter le réseau car tout le métro est fermé.'),
        ],
        {
          voice: 'f2',
          timer: 35,
          explain: b('The green line is stopped only between those two stations, and shuttle buses ("autobus navettes") serve every closed station in both directions.', 'La ligne verte est coupée entre ces deux stations, et des autobus navettes assurent la liaison dans les deux sens.'),
        },
      ),
      hear(
        'Attention, en raison de travaux sur la rue Saint-Denis, l’autobus quarante-cinq ne dessert pas l’arrêt Rachel aujourd’hui. Veuillez vous rendre à l’arrêt provisoire situé cent mètres plus haut, devant la pharmacie.',
        b('Where can passengers catch bus 45 today instead of the Rachel stop?', 'Où les passagers peuvent-ils prendre l’autobus 45 aujourd’hui à la place de l’arrêt Rachel ?'),
        [
          b('At a temporary stop 100 metres uphill, in front of the pharmacy', 'À l’arrêt provisoire situé 100 mètres plus haut, devant la pharmacie.'),
          b('At the metro entrance 100 metres downhill', 'À l’entrée du métro 100 mètres plus bas.'),
          b('Bus 45 is cancelled all day on Saint-Denis Street.', 'L’autobus 45 est supprimé toute la journée.'),
          b('At the usual Rachel stop until noon', 'À l’arrêt Rachel habituel jusqu’à midi.'),
        ],
        {
          voice: 'm',
          timer: 25,
          explain: b('"Ne dessert pas l’arrêt Rachel" means it skips Rachel; the temporary stop ("arrêt provisoire") is 100 metres uphill in front of the pharmacy.', 'L’arrêt Rachel n’est pas desservi ; il faut marcher jusqu’à l’arrêt provisoire devant la pharmacie.'),
        },
      ),
      hear(
        'Information voyageurs : à la station Châtelet, la correspondance vers la ligne quatre est exceptionnellement fermée pour maintenance ce dimanche jusqu’à seize heures. Empruntez la sortie rue de Rivoli ou continuez jusqu’à la station suivante.',
        b('Who is affected by the closure at Châtelet station on Sunday until 4 p.m.?', 'Qui est concerné par la fermeture à la station Châtelet dimanche jusqu’à 16 h ?'),
        [
          b('Passengers transferring to line 4 at Châtelet', 'Les voyageurs voulant prendre la correspondance vers la ligne 4.'),
          b('All passengers entering rue de Rivoli', 'Tous les voyageurs qui utilisent la sortie rue de Rivoli.'),
          b('Passengers travelling after 4 p.m. on Sunday', 'Les voyageurs circulant après 16 h dimanche.'),
          b('Everyone riding line 1 on weekdays', 'Tous les passagers de la ligne 1 en semaine.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('Only the transfer ("correspondance") to line 4 is closed until 4 p.m.; the rue de Rivoli exit stays open to use.', 'Seule la correspondance vers la ligne 4 est fermée jusqu’à 16 h ; la sortie rue de Rivoli reste ouverte.'),
        },
      ),
      sort(
        b('Listen to each transit message and sort it: Segment Closed / Skipped or Alternative Solution.', 'Écoutez chaque extrait et classez : Fermeture / Arrêt non desservi ou Solution proposée.'),
        [b('Segment Closed / Skipped', 'Fermeture / Arrêt sauté'), b('Alternative Solution', 'Solution proposée')],
        [
          ['Le tramway ne dessert pas la place Centrale.', 0],
          ['Des navettes gratuites partent devant la mairie.', 1],
          ['La sortie nord est fermée jusqu’à seize heures.', 0],
          ['Utilisez la correspondance de la station suivante.', 1],
          ['Le trafic est interrompu entre deux stations.', 0],
          ['Rejoignez l’arrêt provisoire devant le parc.', 1],
        ],
        {
          listen: true,
          explain: b('Negative closures tell you what is blocked; shuttles, next stations, and temporary stops tell you what to do.', 'Les phrases négatives ou de coupure signalent le blocage ; navettes et arrêts provisoires donnent la solution.'),
        },
      ),
      gap(
        P.completeText,
        'En raison de travaux, le bus ne ___ pas l’arrêt Gare. Des ___ gratuites circulent jusqu’à la ___ suivante.',
        [['dessert'], ['navettes'], ['station']],
        {
          choices: [
            ['dessert', 'ferme', 'monte'],
            ['navettes', 'voies', 'caisses'],
            ['station', 'valise', 'bordure'],
          ],
          explain: b('Ne dessert pas (does not serve), navettes gratuites (free shuttles), station suivante (next station).', '« Ne dessert pas » l’arrêt, « navettes gratuites », « station suivante ».'),
        },
      ),
      ord(
        P.order,
        'Le service reprendra progressivement vers quinze heures.',
        {
          tr: b('Service will gradually resume around 3:00 p.m.', 'Le service reprendra progressivement vers quinze heures.'),
          extra: ['hier'],
          explain: b('Subject (Le service) + future (reprendra) + manner (progressivement) + approximate time.', 'Sujet + verbe au futur + adverbe + heure approximative.'),
        },
      ),
      conj(
        'partir',
        b('Present tense (departures & shuttles leaving)', 'Présent (départs des trains et navettes)'),
        [
          ['je', 'pars'],
          ['tu', 'pars'],
          ['il / elle', 'part'],
          ['nous', 'partons'],
          ['vous', 'partez'],
          ['ils / elles', 'partent'],
        ],
        {
          given: [0, 3],
          explain: b('Drop the -t- in singular forms (je pars, il part), then keep -t- in plural (nous partons, ils partent).', 'On perd le -t au singulier (je pars, il part), puis on le retrouve au pluriel (nous partons, ils partent).'),
        },
      ),
      tip(
        b('Don’t confuse "interrompu" with "ralenti"', 'Ne confondez pas « interrompu » et « ralenti »'),
        b(
          '**Interrompu** means **completely stopped** (no trains running). **Ralenti** or **perturbé** means trains **are still moving**, just slower with gaps. TEF distractors frequently swap these two!',
          '**Interrompu** signifie **totalement arrêté** (aucune rame ne passe). **Ralenti** ou **perturbé** veut dire que les trains **roulent encore**, mais moins vite. Un grand classique des distracteurs du TEF !',
        ),
      ),
    ],
    [
      b('Transit announcements follow Reason -> Impact -> Alternative solution.', 'Les annonces suivent Cause -> Conséquence -> Solution de remplacement.'),
      b('"Ne dessert pas" means the bus or train skips that stop without opening doors.', '« Ne dessert pas » signifie que le bus ou le train passe sans s’arrêter.'),
      b('Distinguish "trafic interrompu" (stopped) from "trafic ralenti" (moving slowly).', 'Distinguez « trafic interrompu » (arrêté) et « trafic ralenti » (encore en service mais lent).'),
    ],
    [
      ['ne pas desservir', b('to skip / not serve a stop', 'ne pas s’arrêter à un arrêt')],
      ['une navette', b('a shuttle bus', 'bus spécial de remplacement')],
      ['un arrêt provisoire', b('a temporary stop', 'arrêt installé pour la durée des travaux')],
      ['interrompu', b('suspended / stopped', 'complètement arrêté')],
      ['une correspondance', b('a transfer between lines', 'changement de ligne')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-co-03-l3-airport-boarding-baggage', 'tef26-co-03-l3-aeroport-embarquement-bagages'],
    b('Airport boarding gates, delays & baggage', 'Aéroport : embarquement, retards et bagages'),
    b('Navigate YUL and CDG announcements for gate changes, final calls, luggage rules, and airline help-desk calls.', 'Comprendre portes d’embarquement, derniers appels, tapis à bagages et échanges téléphoniques à l’aéroport.'),
    [
      b('Catch gate numbers, flight codes, and boarding zone changes on one play', 'Saisir numéros de porte, codes de vol et zones d’embarquement en une écoute'),
      b('Distinguish carry-on size limits from checked baggage carousel numbers', 'Distinguer consignes sur les bagages cabine et numéros de tapis à l’arrivée'),
      b('Follow a live airport help-desk phone call to rebook or trace delayed luggage', 'Suivre un appel téléphonique avec le service client d’une compagnie aérienne'),
    ],
    13,
    [
      card(
        b('Inside the terminal: YUL & CDG vocabulary', 'À l’aérogare : vocabulaire clé YUL et CDG'),
        b(
          'Airport clips are clear and formal, yet fast. Listen for **le vol à destination de**, **porte d’embarquement**, **dernier appel**, and **tapis numéro…**:',
          'Les annonces d’aéroport sont claires mais rapides. Guettez **le vol à destination de**, **porte d’embarquement**, **dernier appel** et **tapis numéro…** :',
        ),
        {
          ex: [
            ['Les passagers du vol AF trois-cent-quarante embarquent porte vingt-deux.', b('Passengers on flight AF340 are boarding at gate 22.', 'Le vol AF340 embarque à la porte 22.')],
            ['Dernier appel pour Monsieur Karim Benali, attendu porte B-douze.', b('Final call for Mr Karim Benali, expected at gate B12.', 'Dernier appel pour M. Benali, porte B12.')],
            ['Vos bagages en soute seront livrés sur le tapis numéro quatre.', b('Your checked bags will arrive on baggage carousel 4.', 'Vos valises enregistrées arrivent au tapis 4.')],
          ],
        },
      ),
      flash(
        b('Airport boarding & luggage terms', 'Vocabulaire de l’embarquement et des bagages'),
        [
          ['la porte d’embarquement', b('the boarding gate', 'porte où l’on monte dans l’avion')],
          ['le dernier appel', b('the final boarding call', 'ultime message avant la fermeture des portes')],
          ['un bagage en soute', b('checked luggage (in the hold)', 'valise enregistrée au comptoir')],
          ['un bagage à main / cabine', b('carry-on bag', 'petit sac gardé avec soi dans l’avion')],
          ['le tapis à bagages', b('baggage claim carousel', 'tapis roulant où l’on récupère sa valise')],
          ['le comptoir d’enregistrement', b('check-in counter', 'guichet où l’on dépose les valises')],
        ],
      ),
      hear(
        'Mesdames et messieurs, votre attention. Les passagers du vol Air Transat sept-cent-dix pour Paris sont informés d’un changement de porte. L’embarquement n’aura pas lieu porte cinquante-deux mais porte soixante-quatre, dans dix minutes.',
        b('Where and when does flight 710 to Paris board now?', 'Où et quand embarque finalement le vol 710 pour Paris ?'),
        [
          b('At gate 64, in ten minutes', 'À la porte 64, dans dix minutes.'),
          b('At gate 52, in ten minutes', 'À la porte 52, dans dix minutes.'),
          b('At gate 64, in fifty-two minutes', 'À la porte 64, dans cinquante-deux minutes.'),
          b('Flight 710 has just departed.', 'Le vol 710 vient de décoller.'),
        ],
        {
          voice: 'm2',
          timer: 35,
          explain: b('"N’aura pas lieu porte cinquante-deux mais porte soixante-quatre" shifts the gate from 52 to 64.', '« N’aura pas lieu porte 52 mais porte 64 » annule l’ancienne porte au profit de la 64.'),
        },
      ),
      hear(
        'Dernier appel avant fermeture immédiate des portes. Monsieur Laurent Mercier et Madame Nadia Haddad, passagers du vol à destination de Nice, sont priés de se présenter sans délai à la porte quatorze.',
        b('Why are Laurent Mercier and Nadia Haddad called over the loudspeaker?', 'Pourquoi Laurent Mercier et Nadia Haddad sont-ils appelés au micro ?'),
        [
          b('Boarding at gate 14 is about to close right away.', 'L’embarquement à la porte 14 va fermer immédiatement.'),
          b('Their checked suitcases were left behind.', 'Leurs valises en soute ont été oubliées.'),
          b('Their flight to Nice has been postponed until tomorrow.', 'Leur vol pour Nice est reporté à demain.'),
          b('They need to pick up a new ticket at check-in.', 'Ils doivent retirer un nouveau billet au comptoir.'),
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('"Dernier appel avant fermeture immédiate des portes" means gate 14 is closing now ("sans délai").', '« Dernier appel avant fermeture immédiate des portes » indique qu’il faut courir porte 14 tout de suite.'),
        },
      ),
      hear(
        'À l’attention des passagers en provenance de Montréal : la livraison des bagages en soute du vol AC huit-cent-soixante aura lieu sur le tapis numéro six, et non sur le tapis numéro trois comme affiché précédemment.',
        b('Where should passengers from Montreal collect their checked bags?', 'Où les passagers arrivant de Montréal doivent-ils récupérer leurs valises ?'),
        [
          b('At baggage carousel 6', 'Sur le tapis numéro 6.'),
          b('At baggage carousel 3', 'Sur le tapis numéro 3.'),
          b('At gate 86', 'À la porte 86.'),
          b('At the customs exit counter', 'Au comptoir de sortie de la douane.'),
        ],
        {
          voice: 'f2',
          timer: 35,
          explain: b('"Sur le tapis numéro six, et non sur le tapis numéro trois" replaces the old display.', '« Sur le tapis numéro 6, et non sur le tapis numéro 3 » corrige l’ancien affichage.'),
        },
      ),
      dlg(
        b('Phone call: airline baggage service', 'Appel : service bagages de la compagnie'),
        b('You listen to a live phone call between a passenger and an airline agent about a delayed bag. Listen first, then choose the right reply.', 'Vous écoutez un appel réel entre un passager et un agent d’aéroport au sujet d’une valise retardée.'),
        [['Agent', 'm'], ['Voyageuse', 'f']],
        [
          [0, 'Service bagages d’Air Horizon, bonjour. Vous avez le numéro de votre étiquette bagage ?', 'Air Horizon baggage service, hello. Do you have your baggage tag number?'],
          [1, 'Oui, c’est le AH quatre-vingt-deux-zéro-neuf. Ma valise n’était pas sur le tapis à Montréal.', 'Yes, it’s AH 8209. My suitcase wasn’t on the carousel in Montréal.'],
          [0, 'Je regarde votre dossier. Bonne nouvelle : votre valise arrive par le vol de dix-neuf heures trente ce soir.', 'Let me check your file. Good news: your suitcase arrives on the 7:30 p.m. flight tonight.'],
          [1, {
            options: [
              'Parfait ! Est-ce que vous pouvez la livrer à mon hôtel demain matin ?',
              'Non merci, je vais prendre l’avion pour Paris ce soir.',
              'D’accord, je reste dormir sur le tapis numéro trois.',
            ],
            explain: b('At A2, politely asking for delivery to your hotel is the logical follow-up when a bag arrives on a later flight.', 'Demander poliment la livraison à l’hôtel le lendemain matin est la réponse logique.'),
          }],
          [0, 'Bien sûr, notre livreur passera entre neuf heures et midi demain à votre adresse.', 'Of course, our courier will stop by your address tomorrow between 9 a.m. and noon.'],
        ],
        true,
      ),
      dict(
        'Les passagers pour Québec embarquent porte vingt-quatre.',
        {
          voice: 'm',
          hint: b('Watch the plural verb "embarquent" (-ent) and the hyphen in "vingt-quatre".', 'Attention à « embarquent » (-ent) et au trait d’union de « vingt-quatre ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['un décollage', b('takeoff', 'moment où l’avion quitte le sol')],
          ['un atterrissage', b('landing', 'moment où l’avion touche la piste')],
          ['la salle d’embarquement', b('the departure lounge', 'zone d’attente avant de monter')],
          ['une escale', b('a layover / stopover', 'arrêt intermédiaire avant la destination finale')],
          ['sans délai', b('immediately / without delay', 'tout de suite, sans attendre')],
        ],
      ),
      gap(
        P.completeText,
        'En raison du trop grand nombre de valises en ___ , vos sacs à ___ seront enregistrés gratuitement en ___ .',
        [['cabine'], ['main'], ['soute']],
        {
          choices: [
            ['cabine', 'douane', 'piste'],
            ['main', 'tapis', 'porte'],
            ['soute', 'escale', 'garde'],
          ],
          explain: b('Cabine (cabin), sacs à main / bagages à main (carry-ons), en soute (in the aircraft hold).', 'Valises en cabine, sacs à main, placés gratuitement en soute.'),
        },
      ),
      ord(
        P.order,
        'Vos bagages vous attendent sur le tapis six.',
        {
          tr: b('Your bags are waiting for you on carousel 6.', 'Vos bagages vous attendent sur le tapis six.'),
          extra: ['sous'],
          explain: b('Subject (Vos bagages) + object pronoun (vous) + verb (attendent) + sur le tapis six.', 'Sujet + pronom objet + verbe + lieu exact.'),
        },
      ),
      say(
        'Excusez-moi, est-ce que la porte soixante-quatre a déjà commencé l’embarquement ?',
        b('Excuse me, has boarding already started at gate 64?', 'Excusez-moi, est-ce que la porte soixante-quatre a déjà commencé l’embarquement ?'),
        { tip: b('Keep "soixante-quatre" crisp without dropping the /t/ at the end of "quatre".', 'Articulez bien « soixante-quatre » sans avaler le son final.') },
      ),
    ],
    [
      b('Listen for contrasting corrections: "n’aura pas lieu porte 52 mais porte 64" / "tapis 6, et non 3".', 'Guettez les rectifications : « et non », « mais porte… », « au lieu de… ».'),
      b('"En soute" = checked baggage in the hold; "en cabine / à main" = carry-on inside the plane.', '« En soute » désigne les valises enregistrées ; « en cabine » désigne le bagage gardé avec soi.'),
      b('"Dernier appel" and "sans délai" always signal immediate boarding before gate closure.', '« Dernier appel » et « sans délai » demandent de se présenter immédiatement.'),
    ],
    [
      ['la porte d’embarquement', b('boarding gate', 'porte d’accès à l’avion')],
      ['le tapis à bagages', b('baggage carousel', 'tapis roulant d’arrivée')],
      ['un bagage en soute', b('checked suitcase', 'bagage enregistré avant le vol')],
      ['une escale', b('a layover', 'arrêt entre deux vols')],
      ['sans délai', b('without delay / right away', 'immédiatement')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-co-03-l4-store-closing-safety-offers', 'tef26-co-03-l4-magasins-fermeture-promos-securite'],
    b('Supermarket closing, promos & safety alerts', 'Magasins : fermeture, promos et sécurité'),
    b('Catch checkout deadlines, restricted store promos, lost-and-found notices, and security messages amid store chatter.', 'Saisir fermeture des caisses, promotions sous conditions, objets trouvés et consignes de sécurité en magasin.'),
    [
      b('Distinguish checkout closing time from store door closing time', 'Distinguer l’heure de fermeture des caisses de la fermeture des portes'),
      b('Spot restrictions inside store promo announcements (réservé aux membres, rayon boulangerie)', 'Repérer les conditions des promotions (carte fidélité, rayon précis, horaire limité)'),
      b('Understand urgent safety vs routine lost-property announcements', 'Différencier alerte sécurité urgente et simple avis d’objet trouvé'),
    ],
    13,
    [
      tip(
        b('Catch the cutoff time and the condition in stores', 'Repérez l’heure limite et la condition en magasin'),
        b(
          'Supermarket and museum clips in TEF A2 rarely ask about the price alone. They ask **who gets the discount** (**uniquement avec la carte fidélité**), **which department** (**au rayon poissonnerie**), or **how many minutes remain** before checkouts close!',
          'En magasin ou au musée, le TEF A2 demande rarement le prix seul. La question cible **qui bénéficie de l’offre** (**uniquement avec la carte**), **quel rayon** ou **combien de minutes il reste** avant la fermeture des caisses !',
        ),
      ),
      flash(
        b('Store & public venue announcement words', 'Vocabulaire des annonces en magasin et lieu public'),
        [
          ['se diriger vers les caisses', b('to head toward the checkouts', 'aller payer aux caisses')],
          ['le rayon boulangerie', b('the bakery section', 'partie du magasin dédiée au pain')],
          ['l’accueil (m.) / le comptoir', b('customer service / welcome desk', 'bureau d’information à l’entrée')],
          ['un objet trouvé / oublié', b('a lost-and-found item', 'objet laissé par un client')],
          ['un bagage abandonné', b('an unattended bag', 'sac laissé seul sans propriétaire')],
          ['évacuer calmement', b('to evacuate calmly', 'sortir du bâtiment dans le calme')],
        ],
      ),
      hear(
        'Chers clients, votre magasin IGA fermera ses portes dans quinze minutes, à vingt et une heures précises. Nous vous invitons à terminer vos achats et à vous diriger dès maintenant vers les caisses centrales.',
        b('What time is it right now when this store announcement plays?', 'Quelle heure est-il au moment où cette annonce est diffusée ?'),
        [
          b('8:45 p.m.', '20 h 45.'),
          b('9:00 p.m.', '21 h 00.'),
          b('9:15 p.m.', '21 h 15.'),
          b('8:15 p.m.', '20 h 15.'),
        ],
        {
          voice: 'f2',
          timer: 25,
          explain: b('If the store closes in 15 minutes at 9:00 p.m. ("vingt et une heures"), the announcement is made at 8:45 p.m.', 'Si le magasin ferme dans quinze minutes à 21 h précises, il est donc 20 h 45.'),
        },
      ),
      hear(
        'Offre spéciale de fin de journée au rayon boulangerie : profitez de trente pour cent de rabais sur tous les pains artisanaux jusqu’à dix-neuf heures, uniquement sur présentation de votre carte de fidélité.',
        b('Who gets the 30% discount on bread?', 'Qui obtient les 30 % de rabais sur le pain ?'),
        [
          b('Shoppers showing a loyalty card before 7:00 p.m.', 'Les clients qui présentent leur carte de fidélité avant 19 h.'),
          b('Every shopper buying pastries at any time of day', 'Tous les clients achetant des gâteaux toute la journée.'),
          b('Customers shopping after 7:00 p.m. without a card', 'Les clients qui passent après 19 h sans carte.'),
          b('Customers buying meat and fish only', 'Uniquement les clients du rayon poissonnerie.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('Two conditions apply: before 7:00 p.m. ("jusqu’à dix-neuf heures") AND showing a loyalty card ("uniquement sur présentation de votre carte").', 'Deux conditions s’appliquent : avant 19 h et sur présentation de la carte de fidélité.'),
        },
      ),
      hear(
        'Votre attention s’il vous plaît. Un trousseau de clés avec un porte-clés rouge a été retrouvé au deuxième étage, près des cabines d’essayage. Son propriétaire est prié de venir le réclamer au comptoir d’accueil, muni d’une pièce d’identité.',
        b('What must the owner of the lost keys bring to the welcome desk?', 'Que doit apporter le propriétaire des clés au comptoir d’accueil ?'),
        [
          b('An ID document', 'Une pièce d’identité.'),
          b('A store receipt', 'Un ticket de caisse.'),
          b('A red shopping bag', 'Un sac rouge du magasin.'),
          b('A loyalty card', 'Une carte de fidélité.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('"Muni d’une pièce d’identité" means carrying an official ID to prove ownership at the desk.', '« Muni d’une pièce d’identité » signifie qu’il faut présenter un document officiel d’identité.'),
        },
      ),
      hear(
        'Message de sécurité dans le hall central : un sac à dos noir a été laissé sans surveillance près des consignes automatiques. Si vous en êtes le propriétaire, merci de vous manifester immédiatement. Sans réponse, les équipes de sécurité devront intervenir.',
        b('Why is this announcement broadcast in the main hall?', 'Pourquoi cette annonce est-elle diffusée dans le hall central ?'),
        [
          b('To ask the owner of an unattended black backpack to come forward quickly', 'Pour demander au propriétaire d’un sac oublié de se signaler immédiatement.'),
          b('To advertise new automatic lockers for rent', 'Pour faire la publicité de nouvelles consignes payantes.'),
          b('To inform visitors that the hall is closing for cleaning', 'Pour prévenir que le hall ferme pour le ménage.'),
          b('To invite travellers to leave their backpacks near the lockers', 'Pour inviter les gens à laisser leurs sacs près des consignes.'),
        ],
        {
          voice: 'm2',
          timer: 40,
          explain: b('An unattended black backpack ("laissé sans surveillance") triggers a security alert asking the owner to step forward ("se manifester").', 'Un sac laissé sans surveillance déclenche un appel de sécurité pour que le propriétaire se manifeste vite.'),
        },
      ),
      sort(
        b('Listen to each public message and classify: Security / Closing Action or Offer / Lost Item.', 'Écoutez chaque extrait et classez : Sécurité / Fermeture ou Offre / Objet trouvé.'),
        [b('Security / Closing Action', 'Sécurité / Fermeture'), b('Offer / Lost Item', 'Offre / Objet trouvé')],
        [
          ['Veuillez évacuer le bâtiment par les sorties de secours.', 0],
          ['Une montre a été déposée à l’accueil.', 1],
          ['Nos caisses ferment dans dix minutes.', 0],
          ['Vingt pour cent de remise au rayon librairie.', 1],
          ['Ne laissez jamais vos bagages sans surveillance.', 0],
          ['Les cartes de fidélité doublent vos points aujourd’hui.', 1],
        ],
        {
          listen: true,
          explain: b('Evacuations, closing checkouts, and unattended luggage require immediate compliance; promos and lost items are informational.', 'Évacuations, fermetures et surveillance des sacs sont des consignes d’action rapide.'),
        },
      ),
      dict(
        'Merci de vous diriger dès maintenant vers les caisses.',
        {
          voice: 'f',
          hint: b('Watch "dès" (accent grave) and plural "caisses".', 'Attention à l’accent sur « dès » et au pluriel « les caisses ».'),
        },
      ),
      gap(
        P.completeText,
        'Un portefeuille a été ___ près de l’entrée. Son ___ peut le ___ à l’accueil avec une pièce d’identité.',
        [['retrouvé'], ['propriétaire'], ['réclamer']],
        {
          choices: [
            ['retrouvé', 'fermé', 'payé'],
            ['propriétaire', 'tapis', 'rayon'],
            ['réclamer', 'laisser', 'évacuer'],
          ],
          explain: b('Retrouvé (found), propriétaire (owner), réclamer (claim).', 'Objet « retrouvé », son « propriétaire » vient le « réclamer » à l’accueil.'),
        },
      ),
      ord(
        P.order,
        'Ne laissez jamais vos bagages sans surveillance.',
        {
          tr: b('Never leave your bags unattended.', 'Ne laissez jamais vos bagages sans surveillance.'),
          extra: ['toujours'],
          explain: b('Negative imperative: Ne + verb + jamais + object + sans surveillance.', 'Impératif négatif : Ne laissez jamais + complément + sans surveillance.'),
        },
      ),
      conj(
        'prendre',
        b('Present tense (taking a shuttle, ticket, or checkout line)', 'Présent (prendre une navette, un billet, une file)'),
        [
          ['je', 'prends'],
          ['tu', 'prends'],
          ['il / elle', 'prend'],
          ['nous', 'prenons'],
          ['vous', 'prenez'],
          ['ils / elles', 'prennent'],
        ],
        {
          given: [0, 3],
          explain: b('Watch the single n in nous prenons / vous prenez, and double nn in ils prennent.', 'Un seul n pour nous prenons / vous prenez, mais deux n pour ils / elles prennent.'),
        },
      ),
    ],
    [
      b('Do quick clock math on closing announcements ("dans 15 minutes, à 21 h" = it is 20 h 45 now).', 'Faites le calcul rapide de l’heure actuelle lors des annonces de fermeture.'),
      b('Check every promo condition: time cutoff, specific section ("rayon"), and required loyalty card.', 'Vérifiez chaque restriction d’une promo : horaire, rayon concerné et carte exigée.'),
      b('"Sans surveillance" always announces an unattended bag safety warning.', '« Sans surveillance » signale toujours un message de sécurité pour un sac abandonné.'),
    ],
    [
      ['les caisses (f.)', b('checkout counters', 'endroit où l’on paie ses achats')],
      ['le rayon', b('store department / aisle', 'secteur du magasin')],
      ['se manifester', b('to come forward / identify oneself', 'se présenter pour se faire connaître')],
      ['sans surveillance', b('unattended', 'laissé seul sans gardien')],
      ['réclamer (un objet)', b('to claim (a lost item)', 'demander qu’on nous rende un objet')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-co-03-l5-devoir-note-tef', 'tef26-co-03-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Public Announcements', 'Devoir noté type TEF : annonces publiques'),
    b('Complete a timed A2 TEF listening test across trains, metro detours, airports, store counters, and a multi-part capstone announcement.', 'Réussir un devoir noté chronométré type TEF sur gares, métro, aéroport, magasin et une annonce de synthèse complète.'),
    [
      b('Answer 7 single-play public announcement clips within 25-40 seconds each', 'Répondre à 7 extraits d’annonces en une seule écoute sous 25 à 40 secondes'),
      b('Verify your spelling and word order across announcement dictation and grammar items', 'Valider orthographe et structure des annonces en dictée et remise en ordre'),
      b('Capture 3 simultaneous updates in the final airport-and-shuttle capstone clip', 'Saisir trois informations simultanées dans l’extrait final de synthèse'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Announcements (A2)', 'Devoir noté type TEF : annonces publiques (A2)'),
        b(
          '**2026 TEF CO Rules**: Every audio plays **once only** in exam mode with a live countdown (25-40 s). Stay calm if you miss one word: latch onto **numbers**, **locations**, **exceptions (mais, sauf, au lieu de)**, and **required actions**. Remember: **zero negative points**, so answer every item!',
          '**Règles du TEF CO 2026** : chaque extrait passe **une seule fois** avec chronomètre (25-40 s). Ne bloquez pas sur un mot manqué : accrochez-vous aux **chiffres**, aux **lieux**, aux **pivots (mais, sauf, au lieu de)** et à l’**action demandée**. **Zéro point négatif** : répondez à tout !',
        ),
      ),
      hear(
        'Le TGV numéro six-mille-deux-cent-quatre à destination de Marseille va partir dans cinq minutes, voie G. Attention, les voitures un à quatre s’arrêteront à Avignon, tandis que les voitures cinq à huit continueront jusqu’à Marseille.',
        b('Which carriage should a passenger going all the way to Marseille board?', 'Dans quelle voiture un voyageur allant jusqu’à Marseille doit-il monter ?'),
        [
          b('In carriage 6 (between carriages 5 and 8)', 'Dans la voiture 6 (entre les voitures 5 et 8).'),
          b('In carriage 2 (between carriages 1 and 4)', 'Dans la voiture 2 (entre les voitures 1 et 4).'),
          b('In any carriage on track 4', 'Dans n’importe quelle voiture sur la voie 4.'),
          b('This train does not stop in Avignon or Marseille.', 'Ce train ne dessert ni Avignon ni Marseille.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('Carriages 1-4 stop in Avignon; only carriages 5-8 continue to Marseille.', 'Les voitures 1 à 4 s’arrêtent à Avignon ; seules les voitures 5 à 8 vont jusqu’à Marseille.'),
        },
      ),
      hear(
        'Avis aux voyageurs de la station Berri-UQAM : l’escalier mécanique menant à la sortie Sainte-Catherine est hors service aujourd’hui pour réparation. Veuillez utiliser l’ascenseur situé au bout du quai ou la sortie Saint-Denis.',
        b('How can travellers reach street level if they usually take the Sainte-Catherine escalator?', 'Comment les voyageurs peuvent-ils sortir s’ils prennent d’habitude l’escalier Sainte-Catherine ?'),
        [
          b('By taking the elevator at the end of the platform or the Saint-Denis exit', 'En prenant l’ascenseur au bout du quai ou la sortie Saint-Denis.'),
          b('By walking up the stopped Sainte-Catherine escalator', 'En montant à pied l’escalier mécanique Sainte-Catherine.'),
          b('By taking a shuttle bus inside the station', 'En prenant une navette à l’intérieur de la station.'),
          b('The entire Berri-UQAM station is closed today.', 'Toute la station Berri-UQAM est fermée aujourd’hui.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('The escalator is out of order ("hors service"); passengers are directed to the elevator or the Saint-Denis exit.', 'L’escalier mécanique est hors service ; l’annonce oriente vers l’ascenseur ou la sortie Saint-Denis.'),
        },
      ),
      hear(
        'Compagnie Air France, vol AF trois-cent-quarante-cinq à destination de Toronto. En raison d’un contrôle technique de routine, l’embarquement est décalé de vingt minutes et commencera porte trente-deux à quinze heures cinquante, par la zone un d’abord.',
        b('When and where will boarding begin, and who boards first?', 'Quand et où commencera l’embarquement, et qui monte en premier ?'),
        [
          b('At 3:50 p.m., at gate 32, starting with zone 1', 'À 15 h 50, porte 32, en commençant par la zone 1.'),
          b('At 3:20 p.m., at gate 32, for all zones together', 'À 15 h 20, porte 32, toutes zones ensemble.'),
          b('At 3:50 p.m., at gate 20, starting with zone 2', 'À 15 h 50, porte 20, en commençant par la zone 2.'),
          b('At 4:10 p.m., at gate 34, starting with zone 1', 'À 16 h 10, porte 34, en commençant par la zone 1.'),
        ],
        {
          voice: 'f2',
          timer: 40,
          explain: b('20 minutes is the delay; boarding begins at 15 h 50 (3:50 p.m.) at gate 32 with zone 1 first.', 'Vingt minutes est le délai de décalage ; le début est à 15 h 50 porte 32 pour la zone 1.'),
        },
      ),
      hear(
        'Chers clients, le comptoir de la pharmacie situé au fond du magasin ferme exceptionnellement à dix-huit heures ce soir. L’épicerie et les caisses principales restent toutefois ouvertes jusqu’à vingt-deux heures comme d’habitude.',
        b('What stays open after 6:00 p.m. tonight?', 'Qu’est-ce qui reste ouvert après 18 h ce soir ?'),
        [
          b('The grocery store and main checkouts until 10:00 p.m.', 'L’épicerie et les caisses principales jusqu’à 22 h.'),
          b('The pharmacy counter until 10:00 p.m.', 'Le comptoir de la pharmacie jusqu’à 22 h.'),
          b('Only the pharmacy counter until 8:00 p.m.', 'Uniquement la pharmacie jusqu’à 20 h.'),
          b('The entire store closes at 6:00 p.m.', 'Tout le magasin ferme à 18 h.'),
        ],
        {
          voice: 'm2',
          timer: 35,
          explain: b('Only the pharmacy counter closes early at 6:00 p.m.; the grocery and main checkouts stay open until 10:00 p.m.', 'Seul le comptoir pharmacie ferme à 18 h ; l’épicerie et les caisses ferment à 22 h.'),
        },
      ),
      hear(
        'Information aux passagers du train international vers Bruxelles : le contrôle des billets et des passeports aura lieu à bord après le départ. Veuillez préparer votre pièce d’identité dès maintenant pour faciliter le passage des agents.',
        b('Where and when will passports and tickets be checked?', 'Où et quand aura lieu le contrôle des passeports et des billets ?'),
        [
          b('On board the train after departure', 'À bord du train, après le départ.'),
          b('On the platform before boarding', 'Sur le quai, avant de monter.'),
          b('At the Brussels station exit counter only', 'Uniquement à la sortie de la gare à Bruxelles.'),
          b('Only tickets are checked; no ID is needed.', 'Seuls les billets sont contrôlés, sans pièce d’identité.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('"Aura lieu à bord après le départ" and passengers are asked to have ID ready ("pièce d’identité").', 'Le contrôle se fait à bord après le départ, billet et passeport en main.'),
        },
      ),
      gap(
        P.completeText,
        'L’escalier mécanique est ___ service : utilisez l’___ . L’embarquement est ___ de vingt minutes et aura lieu porte trente-deux ___ la zone un.',
        [['hors'], ['ascenseur'], ['décalé'], ['pour']],
        {
          choices: [
            ['hors', 'en', 'sans'],
            ['ascenseur', 'tapis', 'comptoir'],
            ['décalé', 'fermé', 'retrouvé'],
            ['pour', 'contre', 'entre'],
          ],
          explain: b('Hors service (out of order), ascenseur (elevator), décalé (pushed back), pour la zone un (for zone 1).', '« Hors service », « ascenseur », « décalé de vingt minutes », « pour la zone un ».'),
        },
      ),
      ord(
        P.order,
        'Les caisses principales restent ouvertes jusqu’à vingt-deux heures.',
        {
          tr: b('The main checkouts remain open until 10:00 p.m.', 'Les caisses principales restent ouvertes jusqu’à vingt-deux heures.'),
          extra: ['fermées'],
          explain: b('Subject (Les caisses principales) + verb (restent ouvertes) + time limit.', 'Sujet + verbe d’état + adjectif accordé + heure limite.'),
        },
      ),
      conj(
        'attendre',
        b('Present tense (waiting on a platform or at a gate)', 'Présent (attendre sur un quai ou à une porte)'),
        [
          ['j’', 'attends'],
          ['tu', 'attends'],
          ['il / elle', 'attend'],
          ['nous', 'attendons'],
          ['vous', 'attendez'],
          ['ils / elles', 'attendent'],
        ],
        {
          given: [0, 3],
          explain: b('Remember: 3rd person singular "il / elle attend" ends in -d with no -t!', 'Attention : « il / elle attend » se termine par -d, sans -t.'),
        },
      ),
      dict(
        'Veuillez préparer votre titre de transport et votre pièce d’identité.',
        {
          voice: 'm2',
          hint: b('Watch "Veuillez", "titre de transport", and "pièce d’identité".', 'Attention à « Veuillez » et aux accents de « pièce d’identité ».'),
        },
      ),
      hear(
        'Synthèse aéroport YUL : attention aux passagers du vol huit-cent-deux pour Québec. Suite aux travaux devant le terminal, la navette vers le stationnement économique part exceptionnellement de la porte quatre au niveau des arrivées, et non du niveau des départs, toutes les dix minutes jusqu’à minuit.',
        b('Capstone check: Where and how often does the economy parking shuttle leave until midnight?', 'Synthèse : d’où part la navette du stationnement économique et à quelle fréquence jusqu’à minuit ?'),
        [
          b('From door 4 on the arrivals level, every ten minutes until midnight', 'De la porte 4 au niveau des arrivées, toutes les dix minutes jusqu’à minuit.'),
          b('From door 4 on the departures level, every ten minutes', 'De la porte 4 au niveau des départs, toutes les dix minutes.'),
          b('From gate 802, once per hour until midnight', 'De la porte 802, une fois par heure jusqu’à minuit.'),
          b('Shuttle service is cancelled due to roadwork.', 'La navette est annulée à cause des travaux.'),
        ],
        {
          voice: 'f2',
          timer: 40,
          explain: b('Look past the flight number 802: the shuttle leaves from door 4 at the arrivals level ("niveau des arrivées, et non du niveau des départs"), every 10 minutes until midnight.', 'La navette part de la porte 4 au niveau des arrivées (et non des départs), toutes les dix minutes jusqu’à minuit.'),
        },
      ),
    ],
    [
      b('In split-train announcements, check which carriage numbers actually go to your final city.', 'Dans les trains coupés en deux destinations, notez les numéros de voitures qui vont jusqu’à votre ville.'),
      b('"Hors service" means broken / out of order; scan immediately for the suggested detour.', '« Hors service » indique une panne : écoutez tout de suite l’alternative proposée.'),
      b('When two store departments are named, separate early closure (pharmacy) from normal hours (grocery).', 'Quand deux rayons sont cités, ne mélangez pas l’horaire exceptionnel et l’horaire normal.'),
      b('Always check level/floor switches in terminals ("niveau arrivées, et non départs").', 'Vérifiez les changements de niveau dans les aéroports (« niveau des arrivées, et non des départs »).'),
    ],
    [
      ['hors service', b('out of order / broken', 'en panne, inutilisable')],
      ['l’escalier mécanique (m.)', b('escalator', 'escalier qui avance automatiquement')],
      ['à bord', b('on board (train or plane)', 'à l’intérieur du train ou de l’avion')],
      ['toutes les dix minutes', b('every ten minutes', 'à un intervalle de dix minutes')],
      ['au bout du quai', b('at the end of the platform', 'à l’extrémité du quai')],
    ],
  ),
];

export default lessons;
