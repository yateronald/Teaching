import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Sudden hailstorms, metro power failures, freezing rain, and winter train disruptions appear regularly in B1 TEF Writing Section A. This course trains you to narrate meteorological conditions (imparfait), sudden transit breakdowns (passe compose), passenger solidarity, and clean restoration using authentic emergency and transit terminology.',
    'Orages soudains, pannes de métro, verglas et interruptions ferroviaires reviennent régulièrement en Section A B1 du TEF. Ce cours vous apprend à mêler décor météo à l’imparfait, incidents de transport au passé composé, évacuation ordonnée et solidarité citoyenne avec le lexique exact.',
  ),
  outcomes: [
    b('Contrast ongoing storm/crowd atmosphere (imparfait) with sudden transit alerts (passe compose)', 'Alterner météo ou affluence à l’imparfait et incident soudain au passé composé'),
    b('Use exact transit and civil-response vocabulary (trafic interrompu, navette, mettre à l’abri)', 'Employer le vocabulaire exact des transports et secours (trafic interrompu, navette, mettre à l’abri)'),
    b('Connect weather causes and emergency responses smoothly with comme, alors que, and avant que + subjunctive', 'Relier causes météo et réactions de secours grâce à comme, alors que et avant que + subjonctif'),
    b('Write calm, well-paced 95-120 word emergency and transit continuations under TEF exam pressure', 'Rédiger des suites fluides de 95 à 120 mots sur les intempéries et pannes en conditions TEF'),
  ],
};

const LEAD_HAIL: Doc = {
  look: 'article',
  title: b('Meteo locale - Centre-ville de Lille', 'Météo locale - Centre-ville de Lille'),
  text: 'Hier soir, vers 17 h 30, dans le centre-ville de Lille, un violent orage de grêle a soudain éclaté alors que des centaines de piétons et de cyclistes sortaient des bureaux…',
};

const LEAD_METRO: Doc = {
  look: 'article',
  title: b('Alerte transport - Station Berri-UQAM (Montreal)', 'Alerte transport - Station Berri-UQAM (Montréal)'),
  text: 'Mardi matin, à l’heure de pointe, une panne électrique soudaine a immobilisé une rame de métro dans le tunnel juste avant la station Berri-UQAM, plongeant les wagons dans la pénombre…',
};

const LEAD_BUS: Doc = {
  look: 'article',
  title: b('Verglas en ville - Boulevard Laurier (Quebec)', 'Verglas en ville - Boulevard Laurier (Québec)'),
  text: 'Jeudi soir, une pluie verglaçante tombée brutalement sur le boulevard Laurier à Québec a transformé la chaussée en patinoire et bloqué plusieurs autobus articulés dans la pente…',
};

const LEAD_STATION: Doc = {
  look: 'article',
  title: b('Intemperies - Gare de Grenoble', 'Intempéries - Gare de Grenoble'),
  text: 'Dimanche soir, vers 19 h 10, en gare de Grenoble, alors qu’une forte tempête de neige bloquait les voies vers les Alpes, près de quatre-vingts voyageurs se sont retrouvés sans train…',
};

const LEAD_FERRY: Doc = {
  look: 'article',
  title: b('Coup de vent - Port de Saint-Malo', 'Coup de vent - Port de Saint-Malo'),
  text: 'Hier en fin d’après-midi, au port de Saint-Malo, de violentes rafales de vent ont forcé les autorités maritimes à suspendre les traversées alors qu’une classe de collégiens attendait sur le quai…',
};

const C = 'tef26-eea-04';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eea-04-l1-weather-transit-tenses', 'tef26-eea-04-l1-intemperies-et-temps-du-passe'],
    b('Storm backgrounds vs sudden transit disruptions', 'Météo à l’imparfait et pannes au passé composé'),
    b('Frame sudden storms and blocked streets cleanly by pairing meteorological imparfait with decisive passe compose actions.', 'Cadrer orages soudains et perturbations de circulation grâce à l’alternance imparfait météo et passé composé d’action.'),
    [
      b('Contrast ongoing storm atmosphere (soufflait, tombait) with sudden events (s’est abattu, a coupé)', 'Opposer la météo continue (soufflait, tombait) aux ruptures nettes (s’est abattu, a coupé)'),
      b('Mobilize local solidarity and shopkeeper shelter in sudden weather crises', 'Mettre en scène l’entraide des commerçants et passants lors d’une intempérie'),
      b('Use exact weather and shelter phrases (s’abriter, des rafales, un abri)', 'Employer le vocabulaire précis des intempéries et de la mise à l’abri'),
    ],
    12,
    [
      exam(
        b('How TEF B1 tests weather & transit emergencies in Section A', 'Comment le TEF B1 évalue les sujets météo et transports en Section A'),
        b(
          'Weather and public-transit leads are favourites at **B1 level** because they naturally showcase **imparfait vs passé composé** (*les rues étaient inondées quand les pompiers ont fermé le boulevard*), **passive / coordinated action** (*des navettes ont été mises en place*), and **calm civic solidarity** instead of panic. Keep your tone **factual and reassuring** like a real regional journalist.',
          'Les amorces météo et transports reviennent souvent au **niveau B1** parce qu’elles appellent naturellement le contraste **imparfait / passé composé** (*la grêle tombait quand les commerçants ont ouvert*), le **passif de gestion de crise** (*des navettes ont été déployées*) et la **solidarité collective**. Gardez un ton calme et factuel de presse locale.',
        ),
      ),
      card(
        b('Weather verbs: Imparfait (scene) vs Passé Composé (impact)', 'Verbes météo : Imparfait (décor) vs Passé Composé (impact)'),
        b(
          'Match the tense to what the weather is doing:\n• **Ongoing background (Imparfait)**: *Un vent glacial **soufflait**, la grêle **tombait** dru, les passants **cherchaient** un abri.*\n• **Sudden crisis or action (Passé Composé)**: *Un arbre **est tombé** sur les câbles, les commerçants **ont ouvert** leurs portes, la circulation **a été interrompue**.*',
          'Adaptez le temps au rôle de la météo dans la phrase :\n• **Décor continu (Imparfait)** : *Le vent **soufflait** fort, les rues **se vidaient**, la neige **recouvrait** les rails.*\n• **Rupture ou réaction (Passé Composé)** : *Un arbre **s’est abattu** sur la voie, la mairie **a ouvert** un gymnase, les agents **ont guidé** les usagers.*',
        ),
        {
          ex: [
            ['La pluie redoublait tandis que les commerçants accueillaient les passants.', b('The rain was pouring harder while shopkeepers welcomed passers-by inside.', 'Deux actions parallèles à l’imparfait.')],
            ['En dix minutes, les bouches d’égout ont débordé sous la violence de l’orage.', b('Within ten minutes, storm drains overflowed under the fierce storm.', 'Impact soudain délimité au passé composé.')],
          ],
        },
      ),
      flash(
        b('Weather crisis & public shelter vocabulary', 'Vocabulaire des intempéries et de la mise à l’abri'),
        [
          ['s’abattre sur', b('to strike / beat down heavily on (storm)', 'tomber avec violence sur une ville')],
          ['se mettre à l’abri', b('to take shelter / get out of the storm', 'se protéger dans un endroit couvert')],
          ['des rafales de vent', b('strong gusts of wind', 'coups de vent brusques et violents')],
          ['une panne électrique', b('a power outage / blackout', 'coupure soudaine de courant')],
          ['rétablir le courant / trafic', b('to restore power / service', 'remettre en marche après une panne')],
          ['la pénombre', b('dim twilight / near-darkness', 'obscurité partielle sans panne totale')],
        ],
      ),
      doc(
        LEAD_HAIL,
        b('In LEAD_HAIL, which continuation sounds most like authentic French regional journalism at B1?', 'Dans l’amorce de Lille, quelle suite ressemble le plus à un vrai article de presse régionale B1 ?'),
        [
          b('Shopkeepers along the square quickly opened their doors to shelter pedestrians and cyclists while firefighters cleared two flooded intersections.', 'Les commerçants de la place ont aussitôt ouvert leurs portes pour abriter piétons et cyclistes, tandis que les pompiers dégageaient deux carrefours inondés.'),
          b('All pedestrians bought umbrellas made of steel and stood outside watching the hail for three hours.', 'Tous les piétons ont acheté des parapluies en acier et sont restés dehors trois heures sous la grêle.'),
          b('Because of the hailstorm, Lille cancelled winter and turned off all streetlights until June.', 'À cause de la grêle, Lille a supprimé l’hiver et coupé tous les lampadaires jusqu’en juin.'),
          b('Then I walked home quickly because I always carry a raincoat in my bag.', 'Puis je suis rentré chez moi très vite parce que je garde toujours un imperméable.'),
        ],
        {
          explain: b('Shopkeepers opening doors ("ont ouvert... pour abriter") + firefighters clearing flooded intersections pairs human solidarity with public response cleanly.', 'Commerçants accueillants et pompiers dégageant les carrefours forment une suite réaliste, solidaire et typiquement B1.'),
        },
      ),
      mc(
        P.best,
        [
          'Des commerçants et des cafés du centre ont invité les passants trempés à entrer se réchauffer autour d’une boisson chaude.',
          'Des cafés du centre invitent les passants trempés et donnent à eux des boissons chaudes.',
          'Tous les magasins ont fermé leurs portes pour laisser les cyclistes sous les grêlons.',
          'Les passants étaient très secs malgré les gros morceaux de glace qui tombaient.',
        ],
        {
          fr: 'Quelle phrase décrit la solidarité locale au passé de façon juste et vivante ?',
          explain: b('"Ont invité... à entrer se réchauffer" uses passe compose + "inviter à + infinitif" cleanly with vivid adjective "trempés".', 'Passé composé juste (« ont invité... à entrer se réchauffer ») et adjectif concret (« trempés »).'),
        },
      ),
      sort(
        b('Sort each sentence into Ongoing background / weather (Imparfait) or Sudden event / crisis response (Passé composé).', 'Classez : Décor continu (Imparfait) ou Rupture / réaction (Passé composé).'),
        [b('Ongoing weather / background', 'Décor / météo (Imparfait)'), b('Sudden event / response', 'Rupture / action (Passé composé)')],
        [
          ['Des rafales violentes balayaient les trottoirs déserts.', 0],
          ['Un panneau publicitaire s’est décroché devant la station.', 1],
          ['Les voyageurs attendaient calmement des informations.', 0],
          ['La police municipale a aussitôt barré la rue inondée.', 1],
          ['La chaussée verglacée devenait dangereuse dans la pente.', 0],
          ['Les services techniques ont rétabli la lumière en vingt minutes.', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['trempé(e)', b('soaked through', 'entièrement mouillé par la pluie')],
          ['inondé(e)', b('flooded', 'recouvert d’eau après de fortes pluies')],
          ['barrer une rue', b('to close / block off a street', 'interdire le passage avec des barrières')],
          ['une chaussée glissante', b('a slippery roadway', 'route rendue dangereuse par le verglas ou la pluie')],
          ['dégager la voie', b('to clear the track / roadway', 'retirer les obstacles qui bloquent la route')],
        ],
      ),
      gap(
        P.completeText,
        'La grêle ___ sur les toits tandis que les cyclistes ___ refuge sous les arcades. Au bout de trente minutes, le soleil ___ enfin.',
        [['tombait'], ['cherchaient'], ['est réapparu']],
        {
          choices: [
            ['tombait', 'est tombée', 'tombe'],
            ['cherchaient', 'ont cherché', 'chercheront'],
            ['est réapparu', 'réapparaissait', 'a réapparu'],
          ],
          explain: b('Two simultaneous ongoing actions with tandis que take imparfait (tombait / cherchaient); final shift takes passe compose with etre (est réapparu).', 'Deux actions parallèles en cours après « tandis que » à l’imparfait, puis retour soudain du soleil avec être (« est réapparu »).'),
        },
      ),
      ord(
        P.order,
        'Les commerçants ont aussitôt ouvert leurs portes pour abriter les passants.',
        {
          tr: b('Shopkeepers immediately opened their doors to shelter passers-by.', 'Les commerçants ont aussitôt ouvert leurs portes pour abriter les passants.'),
          extra: ['jamais'],
          explain: b('Subject + auxiliary + adverb + irregular participle (ont aussitôt ouvert) + object + purpose (pour abriter les passants).', 'Passé composé irrégulier d’ouvrir avec adverbe intercalé (« ont aussitôt ouvert »).'),
        },
      ),
      conj(
        'rétablir',
        b('Passe compose (regular -ir verb -> rétabli)', 'Passé composé (verbe régulier du 2e groupe -> rétabli)'),
        [
          ['j’', 'ai rétabli'],
          ['tu', 'as rétabli'],
          ['il / elle', 'a rétabli'],
          ['nous', 'avons rétabli'],
          ['vous', 'avez rétabli'],
          ['ils / elles', 'ont rétabli'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -ir verbs like rétablir take avoir + -i (rétabli). Very useful for transit: "Les techniciens ont rétabli la ligne."', 'Rétablir suit finir : avoir + rétabli. Essentiel pour conclure une panne (« ont rétabli la circulation »).'),
        },
      ),
    ],
    [
      b('Use imparfait for simultaneous storm atmosphere ("tandis que la grêle tombait") and passe compose for sudden alerts or interventions.', 'Réservez l’imparfait au décor parallèle (« tandis que... ») et le passé composé aux ruptures et secours.'),
      b('Show real civic solidarity in sudden storms: shopkeepers sheltering passers-by, warm drinks, municipal shelters.', 'Valorisez l’entraide réaliste : commerçants accueillants, boissons chaudes, gymnase ouvert par la mairie.'),
      b('Use exact transit/crisis verbs like rétablir, dégager, barrer, and s’abriter.', 'Précisez votre récit grâce à « rétablir », « dégager », « barrer » et « s’abriter ».'),
    ],
    [
      ['s’abattre sur', b('to hit / pour down forcefully on', 'frapper violemment une zone')],
      ['se mettre à l’abri', b('to take shelter', 'entrer dans un lieu protégé')],
      ['inondé(e)', b('flooded / underwater', 'submergé par l’eau de pluie')],
      ['dégager la voie', b('to clear the street or track', 'libérer le passage obstrué')],
      ['rétablir', b('to restore (power / service)', 'remettre en service normal')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eea-04-l2-metro-outage-evacuation', 'tef26-eea-04-l2-panne-metro-et-evacuation'],
    b('Metro outages, calm announcements & transit passive', 'Panne de métro, annonces et passif des transports'),
    b('Narrate underground power failures and bus-shuttle replacements cleanly using passive past constructions and calm commuter reactions.', 'Raconter une panne de métro et la mise en place de navettes avec le passif au passé et un ton maîtrisé.'),
    [
      b('Use passive transit constructions ("le trafic a été interrompu", "des navettes ont été déployées") accurately', 'Employer avec justesse le passif des transports (« le trafic a été interrompu »)'),
      b('Avoid exaggerated panic clichés by describing calm staff guidance and passenger mutual aid', 'Éviter les scènes de panique irréalistes en montrant sang-froid et entraide'),
      b('Connect transit cause and solution smoothly using comme and alors que', 'Relier cause de la panne et solution grâce à comme et alors que'),
    ],
    12,
    [
      trap(
        b('The "Movie-Disaster Panic" & Passive-Agreement Traps', 'Les pièges du film catastrophe et de l’accord du passif'),
        b(
          'Two things weaken B1 transit stories:\n1. **Over-the-top panic**: In a routine metro blackout or snow delay, passengers do not jump out of windows screaming! Real newspapers emphasize **calm announcements** (*le conducteur a diffusé un message rassurant*), **lighting emergency lamps**, and **steady evacuation**.\n2. **Passive agreement errors**: When you write *des navettes ont été...*, the subject is **feminine plural**, so you MUST agree: *des navettes ont été **mises en place*** (or **déployées**) and *les voyageurs ont été **évacués***!',
          'Deux erreurs nuisent aux récits B1 de transports :\n1. **La panique exagérée** : Dans une panne de métro ou un arrêt de bus, décrivez plutôt **des messages rassurants au micro**, **l’éclairage de secours** et **l’évacuation encadrée**.\n2. **L’oubli d’accord au passif** : Avec *être*, le participe s’accorde toujours avec le sujet : *des navettes ont été **mises en place*** (féminin pluriel), *les rames ont été **évacuées*** !',
        ),
      ),
      tip(
        b('High-value B1 transit vocabulary toolkit', 'Boîte à outils B1 des incidents de transport'),
        b(
          'Memorize these five ready-to-type building blocks:\n• **L’éclairage de secours s’est allumé** = emergency lights came on\n• **Le conducteur a pris la parole au micro** = the driver spoke on the PA\n• **Des équipes techniques sont descendues sur les voies** = technical crews went onto the tracks\n• **Des navettes de remplacement ont été mises en place** = replacement shuttles were deployed\n• **Le trafic a repris progressivement** = service gradually resumed',
          'Retenez ces cinq briques prêtes à l’emploi :\n• **L’éclairage de secours s’est allumé aussitôt**\n• **Le conducteur a diffusé un message rassurant**\n• **Les usagers ont été guidés vers la sortie**\n• **Des navettes de remplacement ont été mises en place**\n• **Le trafic a repris progressivement vers midi**',
        ),
      ),
      flash(
        b('Metro & rail disruption vocabulary', 'Lexique des pannes de métro et perturbations'),
        [
          ['l’éclairage de secours', b('emergency lighting', 'lampes automatiques qui s’allument lors d’une coupure')],
          ['rester coincé(e) / bloqué(e)', b('to be stuck / stranded', 'être immobilisé sans pouvoir avancer')],
          ['une navette de remplacement', b('a replacement shuttle bus', 'autobus mis en service quand le train s’arrête')],
          ['évacuer (a été évacué)', b('to evacuate (was evacuated)', 'faire sortir les personnes en sécurité')],
          ['reprendre progressivement', b('to resume gradually', 'redémarrer peu à peu sans tout bloquer')],
          ['garder son sang-froid', b('to keep one’s cool / stay calm', 'rester calme malgré le stress')],
        ],
      ),
      doc(
        LEAD_METRO,
        b('In LEAD_METRO, which continuation picks up most naturally from "...plongeant les wagons dans la pénombre..."?', 'Dans l’amorce Berri-UQAM, quelle suite enchaîne le mieux après « ...plongeant les wagons dans la pénombre... » ?'),
        [
          b('Almost immediately, the emergency lights came on and the driver reassured passengers over the loudspeaker while technicians located the fault.', 'Presque aussitôt, l’éclairage de secours s’est allumé et le conducteur a rassuré les passagers au micro pendant que les équipes localisaient la panne.'),
          b('All passengers broke the subway doors immediately and ran two kilometres through the dark tunnel alone.', 'Tous les voyageurs ont brisé les portes du métro et ont couru deux kilomètres dans le noir.'),
          b('Everybody slept inside the dark subway car for three full days without asking for help.', 'Tout le monde a dormi dans la rame noire pendant trois jours sans prévenir personne.'),
          b('The subway car suddenly flew above Montreal streets toward the river.', 'La rame de métro s’est envolée au-dessus des rues de Montréal vers le fleuve.'),
        ],
        {
          explain: b('Emergency lights activating + calm driver announcement + technical crew dispatch keeps the Montréal metro scene realistic and crisp.', 'Éclairage de secours + message rassurant du conducteur + intervention technique rendent la scène authentique et fluide.'),
        },
      ),
      mc(
        P.best,
        [
          'Après trente minutes d’attente calme, les voyageurs ont été guidés en toute sécurité vers le quai voisin par les agents de la station.',
          'Après trente minutes, les voyageurs ont guidé par les agents vers la sortie.',
          'Les voyageurs ont été guidé sans aide par le tunnel noir.',
          'Pendant la panne, personne n’a reçu aucune information et tout le monde a crié.',
        ],
        {
          fr: 'Quelle phrase emploie le passif au passé avec un accord exact ?',
          explain: b('Passive past: "ont été guidés" (masculine plural matching les voyageurs) + "en toute sécurité".', 'Passif correct avec accord pluriel (« ont été guidés ») et formule journalistique « en toute sécurité ».'),
        },
      ),
      sort(
        b('Sort each passive/reflexive phrase into Agreement matches cleanly or Agreement error.', 'Classez : Accord correct ou Erreur d’accord au passé.'),
        [b('Correct agreement', 'Accord correct'), b('Agreement error', 'Erreur d’accord')],
        [
          ['Des navettes ont été mises en place dès 9 heures.', 0],
          ['La ligne verte a été interrompu pendant une heure.', 1],
          ['Les rames arrêtées ont été évacuées dans le calme.', 0],
          ['Plusieurs rues ont été bloqué par les branches.', 1],
          ['L’alimentation électrique a été rétablie sans incident.', 0],
          ['Les passagers se sont montré très patients.', 1],
        ],
      ),
      gap(
        P.completeText,
        'En surface, des ___ de remplacement ont été ___ en place devant la bouche de métro. Une heure plus tard, la circulation des rames a ___ progressivement.',
        [['navettes'], ['mises'], ['repris']],
        {
          choices: [
            ['navettes', 'pénombre', 'rafales'],
            ['mises', 'mis', 'mettre'],
            ['repris', 'reprise', 'reprenait'],
          ],
          explain: b('Navettes (f. pl.) requires feminine plural "mises en place"; "la circulation a repris" uses active avoir + repris (no agreement!).', 'Navettes (fém. pl.) impose « mises en place », tandis qu’avec avoir « la circulation a repris » reste invariable.'),
        },
      ),
      ord(
        P.order,
        'Des navettes de remplacement ont aussitôt été mises en place.',
        {
          tr: b('Replacement shuttles were immediately put into service.', 'Des navettes de remplacement ont aussitôt été mises en place.'),
          extra: ['demain'],
          explain: b('Subject (Des navettes de remplacement) + passive with adverb (ont aussitôt été mises) + idiom (en place).', 'Passif féminin pluriel avec adverbe placé entre « ont » et « été ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['l’heure de pointe', b('rush hour / peak commuting time', 'moment de la journée où les transports sont pleins')],
          ['en toute sécurité', b('safely / securely', 'sans aucun danger pour les personnes')],
          ['localiser la panne', b('to pinpoint the technical fault', 'trouver l’endroit exact du problème')],
          ['un usager / une usagère', b('a transit rider / commuter', 'personne qui utilise les transports en commun')],
          ['dans le calme', b('calmly / orderly', 'sans panique ni bousculade')],
        ],
      ),
      conj(
        'interrompre',
        b('Passe compose (Watch silent -p- before -u: interrompu)', 'Passé composé (attention au -p- devant -u : interrompu)'),
        [
          ['j’', 'ai interrompu'],
          ['tu', 'as interrompu'],
          ['il / elle', 'a interrompu'],
          ['nous', 'avons interrompu'],
          ['vous', 'avez interrompu'],
          ['ils / elles', 'ont interrompu'],
        ],
        {
          given: [0, 3],
          explain: b('Interrompre takes avoir + interrompu (passive: "Le trafic a été interrompu"). Watch the double -rr- and -pu ending!', 'Interrompre prend deux -r- et forme son participe en -pu : « Le trafic a été interrompu ».'),
        },
      ),
    ],
    [
      b('Avoid melodramatic panic in transit breakdowns: show emergency lights, reassuring announcements, and calm staff guidance.', 'Privilégiez le sang-froid (éclairage de secours, annonce rassurante, évacuation calme) plutôt que la panique.'),
      b('Verify passive past-participle agreement every time ("des navettes ont été mises", "les voyageurs ont été guidés").', 'Accordez toujours le participe passé du passif avec le sujet (« mises », « guidés », « évacuées »).'),
      b('Keep "avoir + repris" uninflected in "la circulation a repris progressivement".', 'Avec l’auxiliaire avoir, « la circulation a repris » ne s’accorde pas.'),
    ],
    [
      ['l’éclairage de secours', b('emergency backup lights', 'lumières autonomes en cas de coupure')],
      ['garder son sang-froid', b('to stay calm under pressure', 'ne pas paniquer face à un imprévu')],
      ['une navette de remplacement', b('a replacement shuttle bus', 'bus provisoire remplaçant un métro arrêté')],
      ['interrompu(e)', b('halted / suspended', 'arrêté temporairement')],
      ['un usager', b('a public-transit passenger / user', 'utilisateur régulier des transports')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eea-04-l3-freezing-rain-solidarity', 'tef26-eea-04-l3-verglas-et-coordination'],
    b('Freezing rain, coordination & subjunctive transitions', 'Verglas, coordination et subjonctif de temps'),
    b('Narrate icy road blockages in Québec City cleanly using timed analysis, a transit-crew dialogue, and before-clauses (avant que + subjonctif).', 'Raconter un épisode de verglas à Québec avec lecture chronométrée, appel de coordination et subordonnées temporelles.'),
    [
      b('Select the most practical emergency response for a freezing-rain bus blockage under a timer', 'Identifier sous chrono l’intervention la plus réaliste lors d’un épisode de verglas'),
      b('Use "avant que... ne + subjonctif" accurately to pace emergency action', 'Employer « avant que... ne + subjonctif » pour marquer la rapidité des secours'),
      b('Role-play a municipal transit coordinator updating passengers calmly', 'Simuler un échange de coordination entre régulation et conducteur de bus'),
    ],
    13,
    [
      card(
        b('Coordinating public services in winter emergencies', 'Montrer la coordination des services en urgence hivernale'),
        b(
          'In `LEAD_BUS`, freezing rain turns Boulevard Laurier into a skating rink and stops articulated buses on a slope. Show how a city handles it realistically:\n• **Driver action**: brakes steadily, activates hazard lights, keeps riders warm inside.\n• **City response**: salt/sand spreaders (**les épandeuses de sel / sableuses**) arrive ahead of emergency crews.\n• **Closing**: traffic clears carefully within an hour with zero injuries (*aucun blessé n’est à déplorer*).',
          'Dans l’amorce `Boulevard Laurier`, le verglas bloque des autobus articulés dans une côte. Montrez une gestion urbaine réaliste :\n• **Réflexe du chauffeur** : feux de détresse allumés, voyageurs gardés au chaud.\n• **Réponse municipale** : passage rapide des **épandeuses de sel** et de la police.\n• **Clôture sobre** : reprise prudente sans aucun blessé (*aucun blessé n’est à déplorer*).',
        ),
      ),
      doc(
        LEAD_BUS,
        b('Timed check: Which middle action best fits LEAD_BUS in Québec City?', 'Sous chrono : quelle réaction intermédiaire convient le mieux au verglas du boulevard Laurier à Québec ?'),
        [
          b('Drivers kept passengers warm inside while city salt spreaders sanded the hill and police redirected incoming cars.', 'Les chauffeurs ont gardé les passagers au chaud à bord pendant que les saleuses sablaient la côte et que la police déviait la circulation.'),
          b('Passengers got out and pushed the 18-metre articulated buses two kilometres uphill barefoot.', 'Les voyageurs sont descendus pousser les autobus articulés de dix-huit mètres jusqu’en haut de la côte.'),
          b('The freezing rain turned instantly into summer heat at 8:00 p.m. on Thursday.', 'Le verglas s’est aussitôt transformé en chaleur d’été dès vingt heures ce jeudi soir.'),
          b('All bus drivers abandoned their vehicles in the middle of the road to go skiing.', 'Tous les chauffeurs ont abandonné les autobus sur la chaussée pour aller skier.'),
        ],
        {
          timer: 40,
          explain: b('Keeping riders warm inside + dispatching salt/sand trucks ("les saleuses") + traffic diversion is realistic for Québec winter reporting.', 'Garder les usagers au chaud, faire intervenir les saleuses et dévier la circulation reflète fidèlement l’hiver québécois.'),
        },
      ),
      dlg(
        b('Transit dispatch call: freezing rain on Boulevard Laurier', 'Appel à la régulation : verglas boulevard Laurier'),
        b('A municipal transit dispatcher coordinates with a bus driver stopped on an icy incline in Québec City.', 'Une régulatrice du réseau de transport coordonne l’intervention avec un chauffeur bloqué dans la côte.'),
        [['Régulatrice', 'f2'], ['Chauffeur', 'm2']],
        [
          [0, 'Allô Marc, quelle est la situation exacte sur le boulevard Laurier avec vos passagers ?', 'Hello Marc, what is the exact situation on Boulevard Laurier with your passengers?'],
          [1, {
            options: [
              'J’ai activé les feux de détresse et gardé les voyageurs au chaud à l’intérieur en attendant le passage de la sableuse.',
              'Tout le monde marche actuellement sur la patinoire sans manteau jusqu’au terminus.',
              'J’essaie d’accélérer très vite dans la pente glacée pour dépasser les voitures.',
            ],
            explain: b('Safe, calm driver protocol ("feux de détresse", "gardé au chaud", "en attendant la sableuse").', 'Réflexe professionnel sûr : feux de détresse, chaleur à bord et attente de la sableuse.'),
          }],
          [0, 'Parfait : les deux véhicules de sablage arrivent d’ici dix minutes avec une escorte policière.', 'Perfect: two sand spreaders are arriving within ten minutes with a police escort.'],
          [1, {
            options: [
              'Très bien, je l’annonce aussitôt au micro pour rassurer tout le monde avant que l’inquiétude ne monte.',
              'Ne les envoyez pas, le verglas va sûrement disparaître tout seul d’ici cinq secondes.',
              'Je vais plutôt fermer le chauffage et éteindre les lumières du bus.',
            ],
            explain: b('Uses crisp B1 transition "avant que l’inquiétude ne monte" + calm passenger communication.', 'Annonce rassurante au micro avec la charnière B1 « avant que l’inquiétude ne monte ».'),
          }],
        ],
        true,
      ),
      dict(
        'Les saleuses sont passées avant que la chaussée ne devienne impraticable.',
        {
          voice: 'f2',
          hint: b('Notice plural saleuses, feminine chaussée, and subjunctive ne devienne.', 'Attention au pluriel saleuses, à chaussée (féminin) et au subjonctif « ne devienne ».'),
        },
      ),
      mc(
        P.best,
        [
          'Les équipes municipales ont répandu du sel et du gravier sur la pente avant que la glace ne bloque complètement le carrefour.',
          'Les équipes municipales répandent du sel avant que la glace bloque la rue hier soir.',
          'Comme la route était sèche, les voitures ont glissé partout dans le boulevard.',
          'Les pompiers ont attendu le lendemain matin avant de jeter de l’eau chaude sur le verglas.',
        ],
        {
          fr: 'Quelle phrase combine passé composé précis et subjonctif correct après « avant que » ?',
          explain: b('"Avant que + ne + devienne/bloque" uses clean B1 subjunctive and realistic winter road treatment ("sel et gravier").', '« Avant que... ne bloque » maîtrise le subjonctif après « avant que » avec un lexique hivernal juste.'),
        },
      ),
      sort(
        b('Sort each sentence by clause role: Explains cause (comme / car) or Signals urgency before trouble (avant que / afin de).', 'Classez : Explique la cause ou Marque l’urgence avant un risque.'),
        [b('Explains cause (comme / car)', 'Explique la cause'), b('Urgency / prevention', 'Urgence / prévention')],
        [
          ['Comme une fine glace couvrait la pente, le bus s’est arrêté.', 0],
          ['Les agents ont sablé la voie avant que le gel ne s’aggrave.', 1],
          ['Le trafic a ralenti car la visibilité tombait à dix mètres.', 0],
          ['Le chauffeur a fermé les portes afin de garder la chaleur.', 1],
          ['Une panne de courant s’est produite car un câble avait cédé.', 0],
          ['Les secours ont balisé la rue avant que les voitures n’arrivent.', 1],
        ],
      ),
      gap(
        P.completeText,
        '___ la pente devenait trop glissante, les agents ont dévié la circulation ___ un accident ne se produise. Heureusement, aucun ___ n’a été signalé.',
        [['Comme'], ['avant qu’'], ['blessé']],
        {
          choices: [
            ['Comme', 'Pendant', 'Finalement'],
            ['avant qu’', 'après qu’', 'depuis qu’'],
            ['blessé', 'verglas', 'chauffage'],
          ],
          explain: b('Clause-opening Comme (= since/as), urgency conjunction avant qu’ + subjunctive (ne se produise), press closing "aucun blessé".', '« Comme » en tête de phrase, « avant qu’ » + subjonctif et formule de bilan « aucun blessé ».'),
        },
      ),
      ord(
        P.order,
        'Heureusement, aucun blessé n’est à déplorer malgré cette soirée difficile.',
        {
          tr: b('Fortunately, no injuries were reported despite this difficult evening.', 'Heureusement, aucun blessé n’est à déplorer malgré cette soirée difficile.'),
          extra: ['jamais'],
          explain: b('Adverb opener + press idiom (aucun blessé n’est à déplorer) + concession (malgré cette soirée difficile).', 'Formule journalistique classique : « aucun blessé n’est à déplorer malgré... ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['une saleuse / sableuse', b('a salt / sand spreader truck', 'camion qui répand du sel ou du sable contre le verglas')],
          ['dévier la circulation', b('to divert traffic onto another street', 'envoyer les voitures par une autre route')],
          ['les feux de détresse', b('hazard warning lights', 'clignotants d’urgence sur un véhicule arrêté')],
          ['impraticable', b('impassable / unsafe to drive on', 'où l’on ne peut plus circuler sans danger')],
          ['aucun blessé à déplorer', b('no injuries to report', 'personne n’a été blessé durant l’incident')],
        ],
      ),
      conj(
        'devenir',
        b('Subjonctif present (after avant que: ne devienne)', 'Subjonctif présent (utile après avant que : ne devienne)'),
        [
          ['que je', 'devienne'],
          ['que tu', 'deviennes'],
          ['qu’il / elle', 'devienne'],
          ['que nous', 'devenions'],
          ['que vous', 'deveniez'],
          ['qu’ils / elles', 'deviennent'],
        ],
        {
          given: [0, 3],
          explain: b('Double -nn- on singular & ils/elles forms (devienne, deviennent); single -n- on nous/vous (devenions, deveniez).', 'Deux -n- au singulier et à la 3e du pluriel (devienne, deviennent), un seul à nous et vous.'),
        },
      ),
    ],
    [
      b('Use "Comme + imparfait" at the start of a sentence to explain weather causes smoothly ("Comme le verglas recouvrait la pente...").', 'Placez « Comme + imparfait » en début de phrase pour expliquer la cause météo sans lourdeur.'),
      b('Use "avant que + ne + subjonctif" ("avant que la situation ne s’aggrave") to show timely emergency response.', 'Ajoutez « avant que... ne + subjonctif » pour montrer la rapidité de l’intervention.'),
      b('Remember the crisp press closing "aucun blessé n’est à déplorer" whenever an emergency ends peacefully.', 'Retenez la formule de presse « aucun blessé n’est à déplorer » pour conclure proprement.'),
    ],
    [
      ['une saleuse', b('a road-salting truck', 'véhicule qui épand du sel contre la glace')],
      ['dévier la circulation', b('to reroute / divert traffic', 'diriger les véhicules vers un autre itinéraire')],
      ['impraticable', b('impassable', 'impossible à emprunter en sécurité')],
      ['les feux de détresse', b('hazard flashers', 'feux clignotants signalant un véhicule immobilisé')],
      ['à déplorer', b('to report / lament (formal press phrase)', 'à regretter (formule neutre de bilan)')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eea-04-l4-snowstorm-station-workshop', 'tef26-eea-04-l4-atelier-tempete-grenoble'],
    b('Workshop: winter rail disruption (85-130 words)', 'Atelier : tempête en gare de Grenoble (85-130 mots)'),
    b('Combine railway disruption vocabulary, participatory cause clauses (ayant endommagé), and passenger solidarity before writing 85-130 words.', 'Mobiliser le lexique ferroviaire, les causes précises et l’entraide hivernale sur la gare de Grenoble avant de rédiger 85 à 130 mots.'),
    [
      b('Organize a stranded-passengers news story into shelter, cause/solution, and warm departure', 'Structurer un récit de voyageurs bloqués : abri, cause/navettes et départ soulagé'),
      b('Use clean B1 linking tools ("afin de mettre à l’abri", "pendant que", "une chute d’arbre ayant endommagé")', 'Manier les charnières B1 (« afin de », « pendant que », participe composé causal)'),
      b('Draft a complete 85-130 word B1 continuation for the Grenoble snowstorm prompt', 'Rédiger une suite B1 de 85 à 130 mots pour la tempête de neige en gare de Grenoble'),
    ],
    13,
    [
      tip(
        b('How to pack rich B1 flow into 100 words without rambling', 'Densifier 100 mots de style B1 sans longueurs'),
        b(
          'In stranded-passenger prompts (`LEAD_STATION`), combine **two details inside one sentence** instead of writing four baby sentences:\n• Weak A2: *Il y avait une tempête. Un arbre est tombé. Les câbles sont cassés. La ville a envoyé deux bus.*\n• Strong B1: *Comme le trafic restait interrompu pour plusieurs heures, **une chute d’arbre ayant endommagé les câbles électriques**, la municipalité a aussitôt envoyé deux autocars de remplacement.*',
          'Dans une histoire de voyageurs bloqués, réunissez **cause et conséquence** dans une même phrase fluide :\n• Niveau A2 : *Le train s’est arrêté. Un arbre est tombé sur les câbles. La ville a envoyé des bus.*\n• Niveau B1 : *Comme le trafic restait interrompu pour plusieurs heures, **une chute d’arbre ayant endommagé les câbles électriques**, la municipalité a aussitôt envoyé deux autocars de remplacement.*',
        ),
      ),
      doc(
        LEAD_STATION,
        b('Before drafting: Which sequence gives LEAD_STATION the most realistic B1 human-interest story?', 'Avant de rédiger : quel scénario donne à l’amorce de Grenoble l’article le plus crédible et humain ?'),
        [
          b('Station chief shelters passengers in heated hall -> city dispatches replacement coaches after fallen tree cuts power lines -> locals offer lodging while staff serve hot drinks -> coaches depart late evening.', 'Le chef de gare réunit les voyageurs au chaud -> la mairie envoie des autocars suite à un câble endommagé -> agents et habitants offrent boissons et hébergement -> départ serein en soirée.'),
          b('Passengers walk 60 kilometres through mountain snowdrifts in dress shoes to reach ski resorts.', 'Les voyageurs marchent soixante kilomètres dans la neige profonde en chaussures de ville.'),
          b('The station chief turns off the heat and locks all eighty passengers outside on the icy platform.', 'Le chef de gare coupe le chauffage et enferme les quatre-vingts voyageurs sur le quai gelé.'),
          b('A snowplow drives onto the railway tracks and carries everyone on its front shovel.', 'Un chasse-neige roule sur les rails et transporte tout le monde dans sa pelle avant.'),
        ],
        {
          explain: b('Station shelter + realistic electrical/tree cause + municipal coaches + community kindness forms an authentic B1 winter story.', 'Mise à l’abri, cause matérielle réaliste, autocars municipaux et solidarité locale bâtissent un vrai fait divers B1.'),
        },
      ),
      mc(
        P.best,
        [
          'Pendant que les agents ferroviaires distribuaient des boissons chaudes et des couvertures, plusieurs habitants du quartier ont même proposé d’héberger gratuitement les familles.',
          'Pendant que les agents distribuent du café, les habitants proposent leurs maisons demain.',
          'Les agents ont donné des couvertures et les habitants ont dormi sur les rails de la gare.',
          'Tout le monde a bu du café froid et est rentré à pied sous la tempête.',
        ],
        {
          fr: 'Quelle phrase met le mieux en valeur la solidarité locale avec une concordance des temps parfaite ?',
          explain: b('Ongoing background ("Pendant que... distribuaient", imparfait) paired with generous action ("ont même proposé d’héberger", passe compose).', 'Imparfait d’action continue (« distribuaient ») couplé au geste généreux au passé composé (« ont même proposé d’héberger »).'),
        },
      ),
      sort(
        b('Sort each phrase into Technical cause / response or Community solidarity.', 'Classez : Cause technique / organisation ou Solidarité locale.'),
        [b('Technical cause / response', 'Cause / gestion technique'), b('Community solidarity', 'Solidarité locale')],
        [
          ['une chute d’arbre ayant endommagé les câbles électriques', 0],
          ['proposer d’héberger gratuitement les familles', 1],
          ['envoyer aussitôt deux autocars de remplacement', 0],
          ['distribuer des boissons chaudes et des couvertures', 1],
          ['réunir les passagers dans le hall chauffé', 0],
          ['reconnaissant devant cette belle solidarité hivernale', 1],
        ],
      ),
      gap(
        P.completeText,
        'Sans ___ de temps, le chef de gare a réuni les voyageurs afin de les mettre ___ du froid. Finalement, chacun a pu ___ sa destination tard dans la soirée.',
        [['perdre'], ['à l’abri'], ['rejoindre']],
        {
          choices: [
            ['perdre', 'prendre', 'mettre'],
            ['à l’abri', 'en danger', 'sur place'],
            ['rejoindre', 'quitter', 'rompre'],
          ],
          explain: b('Sans perdre de temps (without losing time), mettre à l’abri de (shelter from), rejoindre sa destination (reach one’s destination).', '« Sans perdre de temps », « mettre à l’abri du froid » et « rejoindre sa destination » sont trois collocations B1 exactes.'),
        },
      ),
      ord(
        P.order,
        'Plusieurs habitants du quartier ont même proposé d’héberger les familles.',
        {
          tr: b('Several neighborhood residents even offered to host the families.', 'Plusieurs habitants du quartier ont même proposé d’héberger les familles.'),
          extra: ['toujours'],
          explain: b('Subject (Plusieurs habitants du quartier) + verb with même (ont même proposé) + de + infinitive (d’héberger les familles).', 'Adverbe « même » entre l’auxiliaire et le participe + « proposer de + infinitif ».'),
        },
      ),
      conj(
        'rejoindre',
        b('Passe compose (Watch -int -> rejoint, same family as joindre)', 'Passé composé (attention au participe rejoint)'),
        [
          ['j’', 'ai rejoint'],
          ['tu', 'as rejoint'],
          ['il / elle', 'a rejoint'],
          ['nous', 'avons rejoint'],
          ['vous', 'avez rejoint'],
          ['ils / elles', 'ont rejoint'],
        ],
        {
          given: [0, 4],
          explain: b('Rejoindre takes avoir + rejoint (no -d-, ends in -nt!). Useful for concluding travel stories: "Ils ont rejoint leur domicile."', 'Rejoindre perd son -d- au participe passé : avoir + rejoint. Parfait pour conclure un trajet.'),
        },
      ),
      pairs(
        P.match,
        [
          ['un autocar de remplacement', b('a long-distance replacement coach', 'grand bus affrété à la place d’un train')],
          ['le parvis de la gare', b('the open square in front of the station', 'esplanade devant l’entrée de la gare')],
          ['une chute d’arbre', b('a fallen tree', 'arbre tombé à cause du vent ou de la neige')],
          ['héberger', b('to put up / host overnight', 'loger temporairement chez soi')],
          ['reconnaissant(e)', b('grateful / appreciative', 'qui éprouve de la gratitude')],
        ],
      ),
      mc(
        P.best,
        [
          'Finalement, les autocars ont quitté le parvis vers vingt-deux heures, et chacun a pu rejoindre sa destination tard dans la soirée.',
          'Enfin les bus sont partis et tout le monde a rejoigné sa maison très content.',
          'Le chef de gare a dormi sur les câbles électriques jusqu’à demain matin.',
          'Puis la tempête de neige a bloqué les autocars jusqu’à la fin de l’hiver.',
        ],
        {
          fr: 'Quelle phrase conclut logiquement le fait divers de Grenoble sans faute de participe ?',
          explain: b('"A pu rejoindre" avoids the frequent *rejoigné mistake and concludes the evening timeline clearly.', '« A pu rejoindre » évite l’erreur fréquente *rejoigné et boucle la chronologie du dimanche soir.'),
        },
      ),
      write(
        b('Workshop Task: Continue the Grenoble Station Snowstorm lead (85-130 words)', 'Atelier : poursuivre la brève de la gare de Grenoble (85-130 mots)'),
        b(
          'Read the lead again:\n*"Dimanche soir, vers 19 h 10, en gare de Grenoble, alors qu’une forte tempête de neige bloquait les voies vers les Alpes, près de quatre-vingts voyageurs se sont retrouvés sans train…"* \n\nWrite an 85-130 word B1 continuation covering sheltering the passengers, explaining the power/tree disruption and municipal coaches, showing solidarity, and wrapping up the evening departure.',
          'Relisez l’amorce :\n*« Dimanche soir, vers 19 h 10, en gare de Grenoble, alors qu’une forte tempête de neige bloquait les voies vers les Alpes, près de quatre-vingts voyageurs se sont retrouvés sans train… »* \n\nRédigez une suite B1 de 85 à 130 mots couvrant la mise à l’abri, la cause de la coupure, les autocars, l’entraide locale et le départ final.',
        ),
        85,
        130,
        [
          b('Starts cleanly after "...sans train" without repeating the Grenoble opening', 'Démarre juste après « ...sans train » sans recopier l’amorce'),
          b('Includes clear cause + transit replacement + local solidarity details', 'Inclut cause précise, autocars de remplacement et geste de solidarité'),
          b('Clean imparfait / passe compose balance inside 85-130 words', 'Alternance juste imparfait / passé composé entre 85 et 130 mots'),
        ],
        'Sans perdre de temps, le chef de gare a réuni les passagers dans le hall chauffé afin de les mettre à l’abri du froid. Comme le trafic restait interrompu pour plusieurs heures, une chute d’arbre ayant endommagé les câbles électriques, la municipalité a aussitôt envoyé deux autocars de remplacement.\n\nPendant que les agents ferroviaires distribuaient des boissons chaudes et des couvertures, plusieurs habitants du quartier ont même proposé d’héberger gratuitement les familles avec jeunes enfants.\n\nFinalement, les autocars ont quitté le parvis vers vingt-deux heures, et chacun a pu rejoindre sa destination tard dans la soirée, reconnaissant devant cette belle solidarité hivernale.',
        {
          phrases: ['Sans perdre de temps,', 'afin de les mettre à l’abri', 'Comme le trafic restait interrompu', 'autocars de remplacement', 'Pendant que', 'a pu rejoindre sa destination'],
          modelNote: b('Notice the tight 102-word synthesis: emergency shelter + fallen-tree cause + municipal coaches (49 words), staff/resident solidarity (26 words), smooth late-evening arrival (27 words).', 'Synthèse dense de 102 mots : abri immédiat + cause matérielle + autocars (49 mots), entraide locale (26 mots) puis départ serein (27 mots).'),
        },
      ),
    ],
    [
      b('Combine cause and action cleanly with participial clauses ("une chute d’arbre ayant endommagé les câbles").', 'Enchaînez cause et réaction avec fluidité (« une chute d’arbre ayant endommagé les câbles »).'),
      b('Contrast ongoing staff/resident solidarity ("Pendant que... distribuaient") with concrete milestones.', 'Mettez en relief l’entraide des agents et riverains face à l’imprévu hivernal.'),
      b('Verify tricky -oindre participles: rejoindre -> rejoint (never *rejoigné).', 'Retenez le participe de rejoindre : « rejoint » (sans -d- ni -é).'),
    ],
    [
      ['mettre à l’abri', b('to move into shelter / out of danger', 'placer en sécurité contre le froid ou le danger')],
      ['les agents ferroviaires', b('railway station staff', 'employés chargés de l’accueil et des trains')],
      ['le parvis', b('station forecourt / front plaza', 'place située juste devant une gare')],
      ['héberger', b('to lodge / put up guests', 'offrir un lit pour la nuit')],
      ['la solidarité hivernale', b('winter community spirit / mutual aid', 'entraide chaleureuse pendant les intempéries')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eea-04-l5-graded-tef-assignment', 'tef26-eea-04-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Weather & Transit Alerts (B1)', 'Devoir noté type TEF : intempéries et transports (B1)'),
    b('Pass a graded B1 TEF Section A assignment testing weather vs action tenses, passive transit agreements, subjunctive urgencies, dictation, and a 85-130 word Saint-Malo ferry continuation.', 'Réussir un devoir noté type TEF B1 : temps météo, passif des transports, subjonctif après avant que, dictée et rédaction de 85 à 130 mots sur le port de Saint-Malo.'),
    [
      b('Solve 8 timed B1 grammar, passive agreement, and emergency-story exercises', 'Réussir 8 exercices notés B1 sur temps, accords passifs et cohérence de crise'),
      b('Assess the safest coastal-wind contingency plan for the Saint-Malo school group', 'Choisir le plan d’accueil le plus réaliste pour des collégiens bloqués à Saint-Malo'),
      b('Write a complete, polished 85-130 word B1 Section A continuation for Saint-Malo', 'Rédiger et relire une suite B1 complète de 85 à 130 mots pour Saint-Malo'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: B1 Weather Emergencies & Transit Alerts', 'Devoir noté type TEF : intempéries et alertes de transport (B1)'),
        b(
          '**2026 TEF B1 Exam Rules**: Complete **8 timed verification drills** covering weather imparfait, passive agreements, subjunctive after *avant que*, and journalistic vocabulary. Then write your **85-130 word continuation** of the Saint-Malo port story in calm, accurate B1 French.',
          '**Règles du devoir TEF B1** : réussissez d’abord **8 exercices chronométrés** sur l’imparfait météo, les accords passifs, le subjonctif après *avant que* et le lexique de crise. Rédigez ensuite votre **suite de 85 à 130 mots** sur le port de Saint-Malo.',
        ),
      ),
      doc(
        LEAD_FERRY,
        b('Timed check: Which response fits the stranded middle-school class at Saint-Malo best?', 'Sous chrono : quelle suite convient le mieux à la classe bloquée par le coup de vent à Saint-Malo ?'),
        [
          b('Teachers calmed the pupils while port staff opened a heated hall; city hall provided cots in a gym overnight before the calm dawn crossing.', 'Les professeurs ont calmé les élèves pendant que le port ouvrait la salle chauffée ; la mairie a mis un gymnase à disposition avant le départ calme à l’aube.'),
          b('The teachers hired wooden rowboats so thirty teenagers could row across the stormy waves at night.', 'Les professeurs ont loué de petites barques pour faire ramer les trente collégiens dans la tempête nocturne.'),
          b('The middle-schoolers stayed outside on the sea wall all night singing loudly under the gusts.', 'Les collégiens sont restés dehors sur la digue toute la nuit sous les fortes rafales.'),
          b('The ferry sailed anyway without passengers while the class walked home across the sea floor.', 'Le ferry est parti sans passagers pendant que la classe rentrait à pied par la mer.'),
        ],
        {
          timer: 40,
          explain: b('Heated port hall + warm meal + municipal gymnasium cots overnight + calm sunrise boarding matches real French maritime emergency practice.', 'Salle chauffée, repas chaud, gymnase municipal pour la nuit puis embarquement calme à l’aube : 100 % réaliste.'),
        },
      ),
      doc(
        LEAD_FERRY,
        b('Which sentence best bridges the teachers’ immediate reaction with the storm background outside?', 'Quelle phrase relie le mieux le réflexe des enseignants et l’état de la mer dehors ?'),
        [
          b('Immédiatement, les deux professeurs ont calmé les élèves surpris tandis que le personnel du port ouvrait la grande salle d’attente chauffée.', 'Immédiatement, les deux professeurs ont calmé les élèves surpris tandis que le personnel du port ouvrait la grande salle d’attente chauffée.'),
          b('Hier à Saint-Malo, le vent soufflait fort sur le quai et les autorités ont arrêté tous les bateaux.', 'Hier à Saint-Malo, le vent soufflait fort sur le quai et les autorités ont arrêté tous les bateaux.'),
          b('D’abord, je trouve que les voyages scolaires en bateau sont toujours trop dangereux en automne.', 'D’abord, je trouve que les voyages scolaires en bateau sont toujours trop dangereux en automne.'),
          b('Puis les élèves ont calmé les professeurs et ont pris le volant du grand ferry.', 'Puis les élèves ont calmé les professeurs et ont pris le volant du grand ferry.'),
        ],
        {
          timer: 35,
          explain: b('Pairs immediate action ("ont calmé les élèves") with simultaneous staff preparation ("tandis que... ouvrait") without repeating the prompt or injecting opinion.', 'Réaction immédiate au passé composé + préparation simultanée à l’imparfait, sans répétition de l’amorce.'),
        },
      ),
      mc(
        P.best,
        [
          'La compagnie maritime a organisé un repas chaud pour le groupe, avant que la mairie ne mette un gymnase équipé de lits de camp à leur disposition.',
          'La compagnie a donné un repas avant que la mairie met un gymnase pour eux.',
          'Alors la mairie a mis des lits sur le quai du port pendant la tempête de vent.',
          'Le repas chaud a été organisés par la compagnie avant le soir.',
        ],
        {
          fr: 'Quelle phrase maîtrise parfaitement la locution « mettre à disposition » et le subjonctif après « avant que » ?',
          explain: b('Clean B1 grammar: "avant que la mairie ne mette" (present subjunctive of mettre) + idiom "mettre à leur disposition".', 'Subjonctif exact (« ne mette ») + expression idiomatique « mettre à leur disposition ».'),
        },
      ),
      gap(
        P.completeText,
        'Dehors, les vagues ___ la digue avec force, mais la situation ___ parfaitement maîtrisée. Dès le lever du jour, le vent ___ enfin retombé.',
        [['frappaient'], ['restait'], ['était']],
        {
          choices: [
            ['frappaient', 'ont frappé', 'frappent'],
            ['restait', 'est restée', 'reste'],
            ['était', 'avait', 'a'],
          ],
          explain: b('Storm waves & calm control (imparfait: frappaient, restait); dawn plus-que-parfait result with etre (était retombé).', 'Imparfait de situation (frappaient, restait) puis état achevé à l’aube avec être (« était retombé »).'),
        },
      ),
      ord(
        P.order,
        'Les jeunes collégiens ont finalement embarqué sous un ciel clair.',
        {
          tr: b('The young middle-schoolers finally boarded under a clear sky.', 'Les jeunes collégiens ont finalement embarqué sous un ciel clair.'),
          extra: ['jamais'],
          explain: b('Subject (Les jeunes collégiens) + passe compose with adverb (ont finalement embarqué) + weather closing (sous un ciel clair).', 'Sujet + passé composé avec adverbe intercalé + image finale claire.'),
        },
      ),
      conj(
        'mettre',
        b('Subjonctif present (after avant que: ne mette à disposition)', 'Subjonctif présent (après avant que : qu’elle mette à disposition)'),
        [
          ['que je', 'mette'],
          ['que tu', 'mettes'],
          ['qu’il / elle', 'mette'],
          ['que nous', 'mettions'],
          ['que vous', 'mettiez'],
          ['qu’ils / elles', 'mettent'],
        ],
        {
          given: [0, 3],
          explain: b('Keep double -tt- throughout present subjunctive: mette, mettes, mette, mettions, mettiez, mettent.', 'Gardez les deux -t- dans tout le subjonctif présent de mettre (mettre -> mette / mettions).'),
        },
      ),
      dict(
        'Dès le lever du jour, le vent était retombé et la mer s’était calmée.',
        {
          voice: 'm',
          hint: b('Watch grave accent on Dès and feminine agreement on s’était calmée.', 'Attention à l’accent grave de Dès et à l’accord féminin « s’était calmée ».'),
        },
      ),
      sort(
        b('Final pre-write check: Sort each transit-crisis line into Natural B1 press tone or Error / exaggeration.', 'Dernier contrôle : Ton B1 juste ou Erreur / exagération.'),
        [b('Natural B1 press tone', 'Ton journalistique B1'), b('Error / exaggeration', 'Erreur ou exagération')],
        [
          ['Dehors, les vagues frappaient la digue avec force, mais le calme régnait.', 0],
          ['La mairie a mis un gymnase avant que la tempête commence hier.', 1],
          ['Dès le lever du jour, le vent était retombé et chacun a embarqué.', 0],
          ['Tous les collégiens ont traversé la mer à la nage dès 18 heures.', 1],
        ],
      ),
      write(
        b('Graded Capstone: Continue the Saint-Malo Ferry lead (85-130 words)', 'Devoir final : poursuivre la brève du port de Saint-Malo (85-130 mots)'),
        b(
          'Read the exam lead carefully:\n*"Hier en fin d’après-midi, au port de Saint-Malo, de violentes rafales de vent ont forcé les autorités maritimes à suspendre les traversées alors qu’une classe de collégiens attendait sur le quai…"* \n\nWrite a complete 85-130 word B1 continuation covering sheltering the students, overnight municipal care (avant que + subjunctive), and calm sunrise boarding.',
          'Lisez attentivement le sujet d’examen :\n*« Hier en fin d’après-midi, au port de Saint-Malo, de violentes rafales de vent ont forcé les autorités maritimes à suspendre les traversées alors qu’une classe de collégiens attendait sur le quai… »* \n\nRédigez une suite B1 complète de 85 à 130 mots décrivant la mise à l’abri, l’accueil de la mairie (avec avant que + subjonctif) et l’embarquement serein à l’aube.',
        ),
        85,
        130,
        [
          b('Continues seamlessly from "...attendait sur le quai" in calm, journalistic past tenses', 'Reprend directement après « ...attendait sur le quai » dans un ton journalistique posé'),
          b('Combines storm imparfait, municipal overnight shelter, and avant que + subjunctive', 'Allie imparfait météo, hébergement municipal et « avant que... ne + subjonctif »'),
          b('Clear 85-130 word narrative closing cleanly on the morning crossing', 'Récit complet de 85 à 130 mots conclu sur le départ calme du matin'),
        ],
        'Immédiatement, les deux professeurs ont calmé les élèves surpris tandis que le personnel du port ouvrait la grande salle d’attente chauffée. Dehors, les vagues frappaient déjà la digue avec force, mais la situation restait parfaitement maîtrisée.\n\nUne heure plus tard, la compagnie maritime a organisé un repas chaud pour le groupe, avant que la mairie ne mette un gymnase équipé de lits de camp à leur disposition pour la nuit.\n\nDès le lever du jour, le vent était enfin retombé et la mer s’était calmée. Les jeunes collégiens ont finalement embarqué sur le ferry sous un ciel clair, ravis de cette aventure collective imprévue.',
        {
          phrases: ['Immédiatement,', 'tandis que', 'restait parfaitement maîtrisée', 'avant que la mairie ne mette', 'Dès le lever du jour,', 'ravis de cette aventure'],
          modelNote: b('Notice how this 104-word model balances crisp storm atmosphere (frappaient, restait), smooth subjunctive contingency (avant que la mairie ne mette), and dawn plus-que-parfait recovery (était retombé, s’était calmée).', 'Ce modèle de 104 mots équilibre décor marin (frappaient), subjonctif précis (avant que la mairie ne mette) et dénouement à l’aube au plus-que-parfait (était retombé, s’était calmée).'),
        },
      ),
    ],
    [
      b('Contrast crashing storm conditions (imparfait) with calm human management (restait maîtrisée, a organisé).', 'Opposez la violence météo à l’imparfait au sang-froid de l’organisation humaine.'),
      b('Use "avant que + sujet + ne + subjonctif" ("avant que la mairie ne mette") to show rapid municipal care.', 'Employez « avant que + ne + subjonctif » pour souligner l’anticipation des secours.'),
      b('Use plus-que-parfait ("le vent était retombé", "la mer s’était calmée") right before a bright final departure.', 'Servez-vous du plus-que-parfait pour marquer l’accalmie météo avant le départ final.'),
      b('Keep Section A factual, well-paced, and strictly within 95-120 words to protect 40 minutes for Section B.', 'Gardez un récit posé entre 95 et 120 mots pour préserver 40 minutes pour la Section B.'),
    ],
    [
      ['la digue', b('the seawall / breakwater', 'mur qui protège un port contre les vagues')],
      ['des lits de camp', b('folding camp cots', 'lits provisoires installés en urgence')],
      ['mettre à disposition', b('to make available to', 'prêter ou fournir pour aider un groupe')],
      ['dès le lever du jour', b('at daybreak / first light', 'au tout début de la matinée')],
      ['embarquer', b('to board (a ship/ferry)', 'monter à bord d’un navire')],
    ],
  ),
];

export default lessons;
