import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, exam, flash, gap, hear, lesson, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At B1 on the 2026 TEF Listening exam, morning radio flashes from MétéoMédia, Radio-Canada, and Franceinfo compress vital facts into 20-second broadcasts: freezing-rain time windows, highway detours, boil-water advisories, smog restrictions, and emergency safety recommendations. This course trains you to pull exact hours, impacted zones, exceptions, and required precautions on a single play.',
    'Au niveau B1 du TEF Compréhension orale 2026, les flashes radio de MétéoMédia, Ici Radio-Canada ou Franceinfo condensent l’essentiel en vingt secondes : créneaux de verglas, déviations routières, avis d’ébullition, pics de pollution et consignes de sécurité. Ce cours vous entraîne à extraire heures exactes, secteurs touchés, exceptions et précautions dès la première écoute.',
  ),
  outcomes: [
    b('Extract severity levels, regional boundaries, and safety advice from French & Canadian weather alerts', 'Repérer niveaux de vigilance, secteurs géographiques et consignes dans les alertes météo'),
    b('Follow highway directions, closed exits, and recommended detours in brisk traffic reports', 'Suivre sens de circulation, sorties fermées et déviations conseillées dans l’info trafic'),
    b('Identify exact neighbourhoods, deadlines, and exceptions in municipal radio briefs', 'Saisir quartiers concernés, échéances et exceptions dans les flashes municipaux'),
    b('Decode heatwave, air-quality, and seasonal driving restrictions accurately on one play', 'Comprendre restrictions de canicule, de pollution et de circulation différenciée en une écoute'),
  ],
};

const C = 'tef26-co-07';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-co-07-l1-weather-bulletins-alerts', 'tef26-co-07-l1-bulletins-meteo-et-vigilances'],
    b('Weather bulletins & vigilance alerts', 'Bulletins météo et alertes de vigilance'),
    b('Catch exact onset times, affected regions, wind/snow warnings, and travel precautions in brisk weather briefs.', 'Repérer heures de début, régions touchées, vents ou verglas et consignes de prudence dans les flashes météo.'),
    [
      b('Understand Francophone weather warnings: vigilance orange, pluie verglaçante, rafales, poudrerie', 'Comprendre les termes d’alerte : vigilance orange, pluie verglaçante, rafales, poudrerie'),
      b('Separate when bad weather starts ("dès 16 h") from when clearing begins ("en fin de nuit")', 'Distinguer le début des intempéries (« dès 16 h ») du retour au calme (« en fin de nuit »)'),
      b('Catch safety instructions linked to parks, beaches, and non-essential travel', 'Identifier les consignes de fermeture de parcs ou d’évitement des déplacements'),
    ],
    12,
    [
      exam(
        b('How TEF B1 tests radio weather briefs', 'Les bulletins météo au TEF B1'),
        b(
          'In TEF CO B1, radio weather clips pack **four targets** into 20 seconds: **which phenomenon** (*verglas, orages, vents violents*), **which exact area** (*rive nord, littoral atlantique*), **which time window** (*de 17 h à minuit*), and **what advice** (*reporter vos déplacements*). Under **single-play** and **zero penalty**, lock onto geography and hours first!',
          'Au TEF B1, un bulletin météo condense **quatre repères** en vingt secondes : **le phénomène** (*verglas, orages, rafales*), **la zone exacte** (*rive nord, littoral*), **le créneau horaire** (*de 17 h à minuit*) et **la recommandation** (*limiter les déplacements*). En **écoute unique** et **sans point négatif**, ciblez lieu et horaire d’abord !',
        ),
      ),
      card(
        b('Key weather alert expressions (France & Québec)', 'Expressions clés des alertes météo (France et Québec)'),
        b(
          'Compare common French and Canadian radio weather formulas:',
          'Voici les formules les plus fréquentes à la radio en France et au Québec :',
        ),
        {
          ex: [
            ['Quatre départements sont placés en vigilance orange pour orages.', b('Four departments are under an orange storm alert.', 'Quatre départements reçoivent une alerte orages.')],
            ['De la pluie verglaçante est attendue dès la fin d’après-midi.', b('Freezing rain is expected starting late afternoon.', 'Risque de verglas dès la fin d’après-midi.')],
            ['Des rafales atteignant quatre-vingt-dix kilomètres à l’heure souffleront sur la côte.', b('Wind gusts reaching 90 km/h will blow along the coast.', 'Vents violents jusqu’à 90 km/h près de la mer.')],
          ],
        },
      ),
      flash(
        b('Weather & vigilance bulletin vocabulary', 'Vocabulaire des bulletins et alertes météo'),
        [
          ['la vigilance orange / rouge', b('severe / extreme weather alert level', 'niveau d’alerte météo important ou critique')],
          ['la pluie verglaçante / le verglas', b('freezing rain / black ice', 'pluie qui gèle aussitôt au sol')],
          ['des rafales (de vent)', b('strong wind gusts', 'coups de vent soudains et puissants')],
          ['la poudrerie (Québec)', b('blowing / drifting snow', 'neige soulevée par le vent réduisant la visibilité')],
          ['une éclaircie', b('a sunny spell / break in the clouds', 'apparition du soleil entre les nuages')],
          ['reporter un déplacement', b('to postpone a trip', 'éviter de prendre la route maintenant')],
        ],
      ),
      hear(
        'MétéoMédia vous informe d’un avertissement de pluie verglaçante sur la grande région de Montréal dès dix-sept heures aujourd’hui jusqu’à trois heures du matin. Les chaussées deviendront très glissantes ce soir ; il est conseillé d’anticiper votre retour du travail.',
        b('When will freezing rain hit the greater Montréal area, and what should commuters do?', 'Quand la pluie verglaçante est-elle attendue à Montréal et que conseille-t-on aux travailleurs ?'),
        [
          b('From 5:00 p.m. today until 3:00 a.m.; leave work earlier than usual', 'De 17 h aujourd’hui à 3 h du matin ; rentrer du travail plus tôt.'),
          b('From 3:00 a.m. tomorrow until 5:00 p.m.; drive faster tonight', 'De 3 h du matin à 17 h demain ; rouler plus vite ce soir.'),
          b('All week across northern Québec; stay at work overnight', 'Toute la semaine dans le nord ; dormir sur son lieu de travail.'),
          b('Until 5:00 p.m. only; roads will already be dry by evening', 'Jusqu’à 17 h seulement ; les routes seront sèches ce soir.'),
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('"Dès dix-sept heures aujourd’hui jusqu’à trois heures du matin" sets the exact window, and "anticiper votre retour" advises heading home early.', 'Le phénomène dure de 17 h à 3 h du matin et le bulletin conseille d’anticiper le trajet retour.'),
        },
      ),
      hear(
        'Alerte vigilance orange vents violents sur toute la côte bretonne cet après-midi, avec des rafales pouvant atteindre cent kilomètres à l’heure. Par sécurité, les parcs publics et les sentiers côtiers restent fermés jusqu’à demain matin neuf heures. Une amélioration est prévue en milieu de nuit.',
        b('Which areas are closed until tomorrow morning at 9:00 a.m. in Brittany?', 'Quels lieux restent fermés jusqu’à demain matin 9 h en Bretagne ?'),
        [
          b('Public parks and coastal footpaths', 'Les parcs publics et les sentiers côtiers.'),
          b('All highway bridges and train stations', 'Tous les ponts autoroutiers et les gares.'),
          b('Only coastal beaches after 9:00 a.m. tomorrow', 'Uniquement les plages après demain 9 h.'),
          b('All schools and hospitals across France', 'Toutes les écoles et tous les hôpitaux de France.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('"Les parcs publics et les sentiers côtiers restent fermés jusqu’à demain matin neuf heures" due to 100 km/h gusts.', 'Les parcs publics et sentiers côtiers sont fermés par sécurité jusqu’à demain 9 h.'),
        },
      ),
      sort(
        b('Listen to each weather bulletin line and sort it: Weather Evolution / Forecast or Safety Recommendation.', 'Écoutez chaque phrase et classez : Évolution météo ou Consigne de sécurité.'),
        [b('Weather Evolution / Forecast', 'Évolution météo'), b('Safety Recommendation', 'Consigne de sécurité')],
        [
          ['Le mercure chutera sous zéro dès ce soir.', 0],
          ['Évitez tout déplacement non essentiel cette nuit.', 1],
          ['Les éclaircies reviendront par l’ouest demain midi.', 0],
          ['Attachez les objets légers sur votre balcon.', 1],
          ['On attend quinze centimètres de neige avant l’aube.', 0],
          ['Ne stationnez pas votre véhicule sous les arbres.', 1],
        ],
        {
          listen: true,
          explain: b('Temperature drops, clearings, and snow totals describe weather; travel, balcony, and parking warnings tell listeners what to do.', 'Températures, éclaircies et cumuls décrivent la météo ; éviter déplacements ou arbres sont des consignes.'),
        },
      ),
      pairs(
        P.match,
        [
          ['le mercure chute', b('temperature drops sharply', 'la température descend vite')],
          ['les chaussées glissantes', b('slippery road surfaces', 'routes glissantes à cause du gel')],
          ['le littoral / la côte', b('coastline / seaside', 'zone au bord de la mer')],
          ['en fin de nuit / à l’aube', b('just before dawn / early morning', 'au tout début du matin')],
          ['des averses éparses', b('scattered showers', 'pluies locales intermittentes')],
        ],
      ),
      gap(
        P.completeText,
        'En raison des ___ de vent, la région est en ___ orange. Il est conseillé de ___ tout déplacement non urgent et d’attendre les ___ prévues demain.',
        [['rafales'], ['vigilance'], ['reporter'], ['éclaircies']],
        {
          choices: [
            ['rafales', 'chaussées', 'averses'],
            ['vigilance', 'poudrerie', 'côte'],
            ['reporter', 'anticiper', 'stationner'],
            ['éclaircies', 'chutes', 'neiges'],
          ],
          explain: b('Rafales de vent (wind gusts), vigilance orange (orange alert), reporter (postpone), éclaircies (sunny breaks).', '« Rafales de vent », « vigilance orange », « reporter tout déplacement », « éclaircies ».'),
        },
      ),
      ord(
        P.order,
        'La neige cessera progressivement vers cinq heures du matin.',
        {
          tr: b('The snow will gradually stop around 5:00 a.m.', 'La neige cessera progressivement vers cinq heures du matin.'),
          extra: ['hier'],
          explain: b('Subject (La neige) + future verb (cessera) + adverb (progressivement) + time.', 'Sujet + verbe au futur + adverbe + heure.'),
        },
      ),
      dict(
        'Des pluies verglaçantes toucheront le nord de la région dès ce soir.',
        {
          voice: 'f2',
          hint: b('Watch the cedilla in "verglaçantes" and "dès" (accent grave).', 'Attention à la cédille de « verglaçantes » et à l’accent de « dès ».'),
        },
      ),
      say(
        'D’après la météo, le verglas rendra les routes glissantes dès dix-sept heures.',
        b('According to the weather forecast, black ice will make roads slippery starting at 5:00 p.m.', 'D’après la météo, le verglas rendra les routes glissantes dès dix-sept heures.'),
        { tip: b('Keep "verglas" crisp (the final -s is silent) and stress "dès dix-sept heures".', 'Ne prononcez pas le -s final de « verglas » et détachez bien l’heure.') },
      ),
    ],
    [
      b('Lock onto 4 weather-alert anchors: phenomenon, exact zone, start/end hours, and closure/advice.', 'Notez 4 repères : phénomène, secteur, début/fin des heures et consigne de sécurité.'),
      b('In Québec, "la poudrerie" means blowing snow reducing visibility, while "verglas" means freezing rain/ice.', 'Au Québec, « la poudrerie » désigne la neige soufflée par le vent ; le « verglas » est la glace sur la route.'),
      b('Watch verbs of timing: "anticiper" (do earlier), "reporter" (do later), "cesser" (stop).', 'Distinguiez « anticiper » (faire plus tôt), « reporter » (déplacer plus tard) et « cesser » (s’arrêter).'),
    ],
    [
      ['la vigilance orange', b('orange severe-weather alert', 'niveau d’alerte météo élevé')],
      ['la pluie verglaçante', b('freezing rain', 'pluie qui forme du verglas au sol')],
      ['des rafales', b('wind gusts', 'coups de vent brusques')],
      ['la poudrerie', b('blowing / drifting snow', 'neige chassée par le vent (Québec)')],
      ['anticiper (un retour)', b('to head back earlier than planned', 'partir plus tôt pour éviter le danger')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-co-07-l2-morning-traffic-detours', 'tef26-co-07-l2-info-trafic-et-deviations'],
    b('Morning traffic, closures & detours', 'Info trafic, axes fermés et déviations'),
    b('Follow direction-bound closures, exit detours, accident slowdowns, and reopening hours in rapid radio traffic bulletins.', 'Suivre sens de circulation, sorties fermées, ralentissements et heures de réouverture dans l’info trafic.'),
    [
      b('Track highway direction strictly ("en direction de Montréal" vs "sens inverse")', 'Identifier sans erreur le sens concerné (« direction est » ou « sens inverse »)'),
      b('Catch recommended exits ("empruntez la sortie 14") and reopening hours', 'Repérer la sortie conseillée (« empruntez la sortie 14 ») et l’heure de réouverture'),
      b('Avoid traps between complete closure (fermé / coupé) and heavy slowdown (ralentissement)', 'Distinguer fermeture complète (coupé) et simple ralentissement (bouchon)'),
    ],
    12,
    [
      trap(
        b('The opposite-direction & exit-number trap', 'Le piège du sens inverse et des deux numéros'),
        b(
          'Traffic announcers love saying: **« L’autoroute 40 est fermée direction Québec entre les sorties 60 et 68 ; la circulation reste normale dans l’autre sens. »** Always check **which direction** the question asks about AND which **exit** lets you bypass the crash!',
          'En info trafic, on annonce souvent : **« L’autoroute est coupée direction est entre les sorties 60 et 68 ; dans l’autre sens, ça roule bien. »** Vérifiez toujours **le sens exact** demandé par la question et **la sortie à emprunter** pour contourner le blocage !',
        ),
      ),
      card(
        b('Traffic bulletin anatomy: Cause, Direction, Detour', 'Structure d’un flash trafic : Cause, Sens, Déviation'),
        b(
          'Traffic reporters follow a tight 3-part formula during morning rush hour:',
          'Les journalistes trafic utilisent une structure rapide en trois temps :',
        ),
        {
          table: {
            head: [b('Element', 'Élément'), b('Typical French phrasing', 'Tournure radio typique'), b('Meaning', 'Sens')],
            rows: [
              [b('Problem', 'Incident'), 'un accident / un poids lourd en panne', b('Crash / broken-down truck', 'Accident ou camion en panne')],
              [b('Direction', 'Sens'), 'en direction de… / vers… (vs sens inverse)', b('Which side is blocked', 'Quel côté est bloqué')],
              [b('Detour', 'Contournement'), 'empruntez la sortie… / déviation par…', b('Exit or detour to take', 'Route alternative conseillée')],
            ],
          },
        },
      ),
      flash(
        b('Radio traffic & roadwork vocabulary', 'Vocabulaire de l’info trafic'),
        [
          ['un ralentissement / un bouchon', b('slow traffic / a traffic jam', 'file de voitures bloquées')],
          ['une déviation / un itinéraire bis', b('a detour / alternate route', 'trajet de contournement')],
          ['un poids lourd', b('a heavy truck / semi-trailer', 'gros camion sur la route')],
          ['une voie neutralisée', b('a closed traffic lane', 'voie fermée à la circulation')],
          ['en sens inverse', b('in the opposite direction', 'dans l’autre sens de la route')],
          ['emprunter une sortie', b('to take an exit', 'quitter l’autoroute par cette sortie')],
        ],
      ),
      hear(
        'Info trafic de huit heures : un accident impliquant deux véhicules bloque actuellement toutes les voies de l’autoroute quarante en direction est, juste avant le pont. Les automobilistes sont invités à emprunter la sortie soixante-deux pour suivre la déviation locale. Dans le sens ouest, la circulation reste fluide.',
        b('What should a driver heading EAST on Highway 40 do right now?', 'Que doit faire un conducteur qui roule sur l’autoroute 40 en direction EST ?'),
        [
          b('Take exit 62 and follow the local detour', 'Prendre la sortie 62 et suivre la déviation locale.'),
          b('Continue across the bridge because eastbound lanes are clear', 'Continuer sur le pont car la direction est reste fluide.'),
          b('Expect normal traffic in both directions', 'Rouler normalement dans les deux sens.'),
          b('Drive in the westbound lane to bypass the bridge', 'Passer sur les voies en direction ouest.'),
        ],
        {
          voice: 'm2',
          timer: 35,
          explain: b('Eastbound ("en direction est") is completely blocked, so drivers must take exit 62; westbound ("sens ouest") is flowing smoothly.', 'Toutes les voies direction est sont bloquées : il faut prendre la sortie 62. Le sens ouest reste fluide.'),
        },
      ),
      hear(
        'Attention cette nuit à Paris : en raison de travaux d’éclairage, le boulevard périphérique extérieur sera totalement fermé entre la porte Maillot et la porte de Clichy de vingt-deux heures à cinq heures trente demain matin. Un itinéraire bis fléché est mis en place par les boulevards intérieurs.',
        b('When will the outer ring road between Porte Maillot and Porte de Clichy reopen?', 'Quand le périphérique extérieur rouvrira-t-il entre la porte Maillot et la porte de Clichy ?'),
        [
          b('Tomorrow morning at 5:30 a.m.', 'Demain matin à 5 h 30.'),
          b('Tonight at 10:00 p.m.', 'Ce soir à 22 h 00.'),
          b('Tomorrow evening at 10:00 p.m.', 'Demain soir à 22 h 00.'),
          b('Only the inner boulevards are closed until 5:30 a.m.', 'Seuls les boulevards intérieurs ferment jusqu’à 5 h 30.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('Closed from 22:00 tonight until 5:30 a.m. tomorrow morning ("à cinq heures trente demain matin").', 'Fermé de 22 h à 5 h 30, il rouvre donc demain matin à 5 h 30.'),
        },
      ),
      hear(
        'Sur la nationale sept, un poids lourd en panne neutralise la voie de droite près de Lyon. Deux voies restent ouvertes, mais prévoyez un bouchon de quatre kilomètres et vingt minutes de retard. Le remorquage devrait libérer la chaussée vers neuf heures quarante-cinq.',
        b('Is Highway N7 completely closed near Lyon right now?', 'La nationale 7 est-elle totalement fermée près de Lyon en ce moment ?'),
        [
          b('No, two lanes remain open with a 4 km queue and 20-minute delay.', 'Non, deux voies restent ouvertes, mais il y a 4 km de bouchon et 20 minutes de retard.'),
          b('Yes, all lanes are completely shut until 9:45 a.m.', 'Oui, toutes les voies sont fermées jusqu’à 9 h 45.'),
          b('No, traffic is flowing with zero delay.', 'Non, la circulation est fluide sans aucun retard.'),
          b('Yes, trucks have blocked every side road for four hours.', 'Oui, les camions bloquent toutes les routes pendant quatre heures.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('Only the right lane is closed ("neutralise la voie de droite"); two lanes stay open with a 20-min delay until towing clears around 9:45 a.m.', 'Seule la voie de droite est neutralisée ; deux voies restent ouvertes malgré 20 minutes de retard.'),
        },
      ),
      sort(
        b('Listen to each traffic line and sort it: Blocked / Slowdown or Open / Alternate Solution.', 'Écoutez chaque extrait et classez : Voie bloquée / Ralentissement ou Ouvert / Solution.'),
        [b('Blocked / Slowdown', 'Blocage / Ralentissement'), b('Open / Alternate Solution', 'Ouvert / Solution')],
        [
          ['Un poids lourd bloque la voie de droite.', 0],
          ['La circulation reste fluide en sens inverse.', 1],
          ['Trois kilomètres de bouchon à l’entrée du tunnel.', 0],
          ['Empruntez l’itinéraire bis fléché par la nationale.', 1],
          ['L’accès numéro huit est fermé pour la nuit.', 0],
          ['Les voies rouvriront complètement dès cinq heures.', 1],
        ],
        {
          listen: true,
          explain: b('Crashes, queues, and night closures go left; opposite-direction flow, marked detours, and reopenings go right.', 'Camion bloqué, bouchons et accès fermé vont à gauche ; sens fluide, itinéraire bis et réouverture vont à droite.'),
        },
      ),
      gap(
        P.completeText,
        'Un ___ en panne neutralise une voie sur l’autoroute. Il est conseillé d’___ la sortie douze pour suivre la ___ locale.',
        [['camion'], ['emprunter'], ['déviation']],
        {
          choices: [
            ['camion', 'tunnel', 'sens'],
            ['emprunter', 'fermer', 'neutraliser'],
            ['déviation', 'chaussée', 'poudrerie'],
          ],
          explain: b('Un camion en panne (broken-down truck), emprunter la sortie (take the exit), suivre la déviation (follow the detour).', '« Un camion en panne », « emprunter la sortie », « suivre la déviation ».'),
        },
      ),
      ord(
        P.order,
        'Dans l’autre sens, la circulation reste fluide.',
        {
          tr: b('In the other direction, traffic remains smooth.', 'Dans l’autre sens, la circulation reste fluide.'),
          extra: ['bloquée'],
          explain: b('Direction phrase (Dans l’autre sens,) + subject (la circulation) + verb+adj (reste fluide.).', 'Indication de sens + sujet + verbe d’état + adjectif.'),
        },
      ),
      conj(
        'conduire',
        b('Present tense (driving during traffic alerts)', 'Présent (conduire pendant les perturbations)'),
        [
          ['je', 'conduis'],
          ['tu', 'conduis'],
          ['il / elle', 'conduit'],
          ['nous', 'conduisons'],
          ['vous', 'conduisez'],
          ['ils / elles', 'conduisent'],
        ],
        {
          given: [0, 3],
          explain: b('Add -s- in all plural forms (nous conduisons, vous conduisez, ils conduisent), silent -s/-t in singular.', 'Ajout d’un s sonore au pluriel (nous conduisons, ils conduisent) et terminaisons -s, -s, -t au singulier.'),
        },
      ),
      tip(
        b('Notice the difference between "un itinéraire bis" and "une voie neutralisée"', 'Différence entre « itinéraire bis » et « voie neutralisée »'),
        b(
          'In France, **un itinéraire bis** is an official signposted alternate route (*déviation fléchée*) designed to bypass congestion. **Une voie neutralisée** means one lane is blocked off by cones/vehicles while other lanes beside it may still move!',
          'En France, **un itinéraire bis** est une route de déviation balisée pour contourner un bouchon. **Une voie neutralisée** signifie qu’une seule file de circulation est barrée pendant que les autres files peuvent encore rouler !',
        ),
      ),
    ],
    [
      b('Always confirm which direction ("est / ouest", "extérieur / intérieur") is blocked vs flowing.', 'Vérifiez toujours quel sens est bloqué et quel sens reste fluide.'),
      b('Separate partial lane closures ("une voie neutralisée") from full highway shutdowns ("totalement fermé").', 'Ne confondez pas une voie neutralisée avec une fermeture totale de l’autoroute.'),
      b('Catch the exact exit number to take and the estimated reopening hour.', 'Notez le numéro de la sortie conseillée et l’heure prévue de réouverture.'),
    ],
    [
      ['une voie neutralisée', b('a closed lane (while others stay open)', 'file de circulation barrée')],
      ['un itinéraire bis', b('a signposted alternate route', 'trajet officiel de contournement')],
      ['un poids lourd', b('a heavy truck / lorry', 'camion de transport routier')],
      ['en sens inverse', b('in the opposite direction', 'de l’autre côté de la route')],
      ['fluide (circulation)', b('flowing smoothly', 'qui avance sans bouchon')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-co-07-l3-local-radio-news-briefs', 'tef26-co-07-l3-flashes-radio-et-infos-locales'],
    b('Local radio flashes & municipal updates', 'Flashes radio et avis municipaux'),
    b('Decode brisk community radio updates on boil-water advisories, waste pickup shifts, event moves, and live call-in alerts.', 'Décoder flashes radio locaux sur avis d’ébullition, collecte des déchets, déplacements d’événements et appels en direct.'),
    [
      b('Catch which neighbourhood is affected by municipal water or utility advisories', 'Repérer le quartier concerné par un avis municipal d’eau ou de voirie'),
      b('Track rescheduled city pickups and rain-relocated cultural events', 'Suivre reports de collecte des déchets et déplacements d’événements en salle'),
      b('Follow a live radio host + caller update about flooded roads and bus delays', 'Suivre un échange en direct à la radio entre animateur et auditeur sur la situation locale'),
    ],
    13,
    [
      card(
        b('The 5-point checklist for local radio flashes', 'Les 5 repères d’un flash d’actualité locale'),
        b(
          'Local radio bulletins pack a headline into two crisp sentences. Listen in this exact order:',
          'Les flashes locaux résument une information municipale en deux phrases rapides. Écoutez dans cet ordre :',
        ),
        {
          ex: [
            ['Avis d’ébullition préventif… (QUOI)', b('What: Preventive boil-water notice', 'Quoi ? Avis d’ébullition.')],
            ['…dans le secteur sud de Sherbrooke… (OÙ)', b('Where: South sector only', 'Où ? Secteur sud seulement.')],
            ['…jusqu’à demain matin dix heures. (QUAND)', b('Until when: Tomorrow 10:00 a.m.', 'Jusqu’à quand ? Demain 10 h.')],
            ['Faites bouillir l’eau une minute avant de la boire. (CONSIGNE)', b('Rule: Boil tap water 1 minute before drinking', 'Consigne : Bouillir 1 min.')],
          ],
        },
      ),
      flash(
        b('Local radio & municipal service terms', 'Vocabulaire des flashes municipaux'),
        [
          ['un avis d’ébullition (préventif)', b('a preventive boil-water advisory', 'consigne de faire bouillir l’eau du robinet')],
          ['la collecte des ordures / du recyclage', b('garbage / recycling collection', 'ramassage municipal des poubelles')],
          ['être reporté au lendemain', b('to be pushed to the next day', 'décalé au jour suivant')],
          ['se replier vers (une salle)', b('to move indoors to (a venue)', 'déplacer un événement à l’abri')],
          ['à compter de / dès', b('taking effect from', 'à partir de cette date')],
          ['en direct', b('live on air', 'en temps réel à la radio')],
        ],
      ),
      hear(
        'Flash info municipal : suite à la réparation d’une conduite d’eau principale ce matin, la ville émet un avis d’ébullition préventif uniquement pour les résidents du quartier Rosemont. Faites bouillir l’eau du robinet au moins une minute avant de la boire ou de cuisiner, jusqu’à nouvel avis.',
        b('Who must boil their tap water before drinking or cooking?', 'Qui doit faire bouillir l’eau du robinet avant de boire ou cuisiner ?'),
        [
          b('Only residents living in the Rosemont neighbourhood', 'Uniquement les habitants du quartier Rosemont.'),
          b('Every resident across the whole city for one month', 'Tous les habitants de la ville pendant un mois.'),
          b('Only people cooking dinner, not for drinking water', 'Uniquement pour cuisiner, pas pour boire.'),
          b('No one, because the water pipe repair is already finished', 'Personne, car la réparation de la conduite est terminée.'),
        ],
        {
          voice: 'f2',
          timer: 35,
          explain: b('"Uniquement pour les résidents du quartier Rosemont" restricts the advisory to Rosemont until further notice.', 'L’avis d’ébullition préventif concerne uniquement les habitants du quartier Rosemont.'),
        },
      ),
      hear(
        'Avis aux citoyens : en raison du lundi férié, la collecte des déchets ménagers et du recyclage prévue demain matin est exceptionnellement décalée d’une journée dans tous les arrondissements. Merci de ne sortir vos bacs que mardi soir après dix-neuf heures.',
        b('When should residents put their garbage and recycling bins out at the curb this week?', 'Quand les citoyens doivent-ils sortir leurs bacs cette semaine ?'),
        [
          b('Tuesday evening after 7:00 p.m.', 'Mardi soir après 19 h 00.'),
          b('Tomorrow morning as usual', 'Demain matin comme d’habitude.'),
          b('Only recycling moves; garbage stays Monday morning.', 'Seul le recyclage est décalé ; les ordures restent lundi matin.'),
          b('Collection is skipped completely this week.', 'La collecte est totalement annulée cette semaine.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('Pickups shift by one day; residents should put bins out Tuesday evening after 7:00 p.m. ("mardi soir après dix-neuf heures").', 'La collecte étant décalée d’un jour, il faut sortir les bacs mardi soir après 19 h.'),
        },
      ),
      hear(
        'Agenda culturel : face aux prévisions d’orages pour ce soir, le concert gratuit d’été initialement prévu dans le parc Lafontaine n’est pas annulé, mais déplacé à la salle Saint-Jean, dès vingt heures. Les portes ouvriront à dix-neuf heures quinze sans réservation.',
        b('What happened to tonight’s free summer concert in Lafontaine Park?', 'Qu’est-il arrivé au concert gratuit d’été prévu ce soir au parc Lafontaine ?'),
        [
          b('It moved indoors to Saint-Jean Hall at 8:00 p.m., with doors opening at 7:15 p.m.', 'Il est déplacé à la salle Saint-Jean à 20 h, avec ouverture des portes à 19 h 15.'),
          b('It was cancelled completely due to evening thunderstorms.', 'Il est totalement annulé à cause des orages prévus ce soir.'),
          b('It stays outdoors in Lafontaine Park at 7:15 p.m.', 'Il reste en plein air au parc Lafontaine à 19 h 15.'),
          b('Audience members must now buy paid tickets online.', 'Le public doit désormais réserver des places payantes en ligne.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('The concert is NOT cancelled ("n’est pas annulé"); it moves indoors to Saint-Jean Hall at 8:00 p.m. with no booking required.', 'Le concert n’est pas annulé : il a lieu à 20 h à la salle Saint-Jean, portes ouvertes à 19 h 15 sans réservation.'),
        },
      ),
      dlg(
        b('Live radio call-in: morning storm update', 'Appel en direct à la radio : point météo du matin'),
        b('A morning radio host takes a quick call-in update from an operations spokesperson during heavy rain. Listen and choose the accurate on-air confirmation.', 'Un animateur radio reçoit en direct un bilan de la circulation pendant de fortes pluies.'),
        [['Animateur', 'm'], ['Auditrice', 'f']],
        [
          [0, 'Sept heures vingt sur Radio Cité ! Allô Nadia, comment est la situation vers le pont du Nord ?', '7:20 on Radio Cité! Hello Nadia, how are things near the North Bridge?'],
          [1, 'Bonjour Paul ! La bretelle d’accès sud est inondée et fermée, mais la circulation passe normalement par la rue Centrale.', 'Hello Paul! The south ramp is flooded and closed, yet traffic gets through smoothly via Central Street.'],
          [0, 'Merci pour la précision ! Et les autobus scolaires fonctionnent ce matin dans votre secteur ?', 'Thanks for the update! And are school buses running this morning in your area?'],
          [1, {
            options: [
              'Oui, tous les circuits scolaires circulent, mais les chauffeurs annoncent environ quinze minutes de retard.',
              'Oui, la bretelle sud est ouverte et les écoles ferment toutes à neuf heures.',
              'Non, aucune rue n’est ouverte ni accessible au nord comme au sud.',
            ],
            explain: b('Confirming buses run with a 15-minute delay keeps both facts accurate without contradicting the flooded south ramp.', 'Confirmer que les bus roulent avec 15 minutes de retard reste cohérent et réaliste.'),
          }],
          [0, 'Parfait, merci Nadia ! Parents, pensez simplement à prévoir un quart d’heure d’avance.', 'Great, thanks Nadia! Parents, simply plan for fifteen minutes extra.'],
        ],
        true,
      ),
      dict(
        'Faites bouillir l’eau du robinet pendant au moins une minute.',
        {
          voice: 'm2',
          hint: b('Watch "Faites" (-tes), "bouillir" (-ll-), and "au moins".', 'Attention à « Faites », « bouillir » et « au moins ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['une conduite d’eau', b('a water main / pipe', 'gros tuyau d’eau potable')],
          ['un bac de recyclage', b('a recycling bin', 'poubelle dédiée au tri')],
          ['une bretelle d’accès', b('a highway on-ramp / off-ramp', 'voie d’entrée ou de sortie d’autoroute')],
          ['sans réservation', b('no booking needed', 'entrée libre sans inscription')],
          ['préventif', b('precautionary / preventive', 'fait par prudence avant tout danger')],
        ],
      ),
      gap(
        P.completeText,
        'Suite aux orages, le festival se ___ dans la grande salle sans ___ . Par ailleurs, la collecte des déchets est ___ au lendemain.',
        [['replie'], ['réservation'], ['reportée']],
        {
          choices: [
            ['replie', 'bouillit', 'inonde'],
            ['réservation', 'conduite', 'bretelle'],
            ['reportée', 'ouverte', 'gratuite'],
          ],
          explain: b('Se replie (moves indoors), sans réservation (no booking), reportée au lendemain (pushed to the next day).', '« Se replie dans la salle », « sans réservation », « reportée au lendemain ».'),
        },
      ),
      ord(
        P.order,
        'Le concert gratuit est déplacé à la salle municipale.',
        {
          tr: b('The free concert is moved to the municipal hall.', 'Le concert gratuit est déplacé à la salle municipale.'),
          extra: ['annulé'],
          explain: b('Subject (Le concert gratuit) + passive verb (est déplacé) + venue.', 'Sujet + verbe passif + lieu de repli.'),
        },
      ),
      say(
        'Le spectacle n’est pas annulé, il est simplement déplacé à l’intérieur à vingt heures.',
        b('The show is not cancelled; it is simply moved indoors at 8:00 p.m.', 'Le spectacle n’est pas annulé, il est simplement déplacé à l’intérieur à vingt heures.'),
        { tip: b('Contrast "n’est pas annulé" clearly with "simplement déplacé" using balanced pacing.', 'Marquez une pause nette entre « annulé » et « il est simplement déplacé ». ') },
      ),
    ],
    [
      b('In boil-water advisories, check WHICH neighbourhood is named ("uniquement Rosemont") and duration.', 'Dans un avis d’ébullition, vérifiez quel quartier est concerné et combien de temps faire bouillir l’eau.'),
      b('Watch when outdoor events are "déplacés / repliés" indoors rather than "annulés".', 'Distinguez un spectacle « déplacé / replié » en salle d’un événement « annulé ».'),
      b('During holiday weeks, confirm both the shifted pickup day and the evening curb hour ("après 19 h").', 'Lors des jours fériés, notez le nouveau jour de collecte et l’heure à partir de laquelle sortir les bacs.'),
    ],
    [
      ['un avis d’ébullition', b('boil-water advisory', 'consigne municipale de faire bouillir l’eau')],
      ['se replier vers', b('to relocate indoors to', 'déplacer un événement à l’abri')],
      ['une bretelle d’accès', b('highway ramp', 'voie d’entrée ou de sortie rapide')],
      ['la collecte des ordures', b('trash collection', 'ramassage des poubelles')],
      ['préventif', b('precautionary', 'par simple mesure de prudence')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-co-07-l4-heatwaves-air-quality-seasonal-alerts', 'tef26-co-07-l4-canicule-smog-et-alertes-saisonnieres'],
    b('Heatwaves, smog peaks & seasonal rules', 'Canicule, pollution et arrêtés saisonniers'),
    b('Catch vehicle restrictions, extended cooling-centre hours, watering exceptions, and air-quality health advice.', 'Saisir circulation différenciée, horaires prolongés lors des canicules, exceptions d’arrosage et conseils liés au smog.'),
    [
      b('Understand air-quality and driving alerts: pic de pollution, circulation différenciée, vignette Crit’Air', 'Comprendre les mesures antipollution : pic de pollution, circulation différenciée, vignette Crit’Air'),
      b('Spot municipal accommodations during heatwaves ("piscines ouvertes jusqu’à 22 h", "salles climatisées")', 'Repérer les aides municipales en canicule (piscines prolongées, bibliothèques climatisées)'),
      b('Catch narrow exceptions inside watering or fire bans ("arrosage du potager permis à la main")', 'Identifier les exceptions précises dans une interdiction d’arrosage ou de feu'),
    ],
    13,
    [
      tip(
        b('Catch the exception inside every municipal ban', 'Repérez toujours l’exception dans un arrêté municipal'),
        b(
          'Environmental radio briefs almost always pair a **broad rule** with **one narrow exception**: *All lawn watering is banned between 9 a.m. and 8 p.m., EXCEPT watering vegetable gardens by hand!* Or: *Older vehicles are barred from downtown, EXCEPT public buses are free!* Never pick "everything is banned" without checking the **sauf / excepté / toutefois** clause!',
          'Les flashes environnementaux associent presque toujours une **interdiction générale** et une **exception précise** : *L’arrosage est interdit de 9 h à 20 h, SAUF pour le potager à l’arrosoir !* Ou : *Circulation restreinte, MAIS transports gratuits !* Écoutez toujours après **sauf / toutefois / excepté** !',
        ),
      ),
      flash(
        b('Seasonal, smog & municipal restriction terms', 'Vocabulaire de la canicule, du smog et des arrêtés'),
        [
          ['une canicule', b('a severe heatwave', 'épisode prolongé de très fortes chaleurs')],
          ['un pic de pollution / le smog', b('an air-pollution spike / smog', 'forte concentration de polluants dans l’air')],
          ['la circulation différenciée', b('sticker-based odd/even traffic limits', 'tri des véhicules autorisés selon leur pollution')],
          ['un lieu climatisé', b('an air-conditioned facility', 'endroit rafraîchi ouvert au public')],
          ['l’arrosage (m.)', b('watering (gardens/lawns)', 'action de verser de l’eau sur les plantes')],
          ['les personnes vulnérables', b('at-risk / vulnerable people', 'aînés, jeunes enfants, malades respiratoires')],
        ],
      ),
      hear(
        'En raison d’un pic de pollution aux particules fines demain à Lyon, la préfecture active la circulation différenciée dès six heures du matin. Seules les voitures munies d’une vignette Crit’Air zéro, un ou deux pourront circuler. Pour encourager les usagers, les transports en commun seront à tarif réduit toute la journée.',
        b('Which cars are allowed to drive in Lyon tomorrow starting at 6:00 a.m.?', 'Quelles voitures ont le droit de circuler demain dès 6 h à Lyon ?'),
        [
          b('Only cars displaying a Crit’Air 0, 1, or 2 sticker', 'Uniquement les voitures ayant une vignette Crit’Air 0, 1 ou 2.'),
          b('All private cars if they buy a reduced transit ticket', 'Toutes les voitures si le conducteur paie un ticket réduit.'),
          b('Only public transit buses; zero private cars are permitted.', 'Aucune voiture privée, seulement les bus.'),
          b('Cars with Crit’Air 3 or higher until 6:00 a.m. only', 'Uniquement les vignettes Crit’Air 3 et plus.'),
        ],
        {
          voice: 'm2',
          timer: 40,
          explain: b('"Seules les voitures munies d’une vignette Crit’Air zéro, un ou deux pourront circuler" while public transit gets a discount.', 'Seules les vignettes Crit’Air 0, 1 ou 2 sont autorisées ; les transports en commun baissent leur tarif.'),
        },
      ),
      hear(
        'Alerte chaleur extrême à Montréal : la température ressentie dépassera quarante degrés cet après-midi. Pour aider la population, les piscines municipales resteront ouvertes jusqu’à vingt-deux heures et toutes les bibliothèques climatisées prolongeront leur accueil jusqu’à vingt et une heures ce soir.',
        b('Until what time will air-conditioned Montréal libraries stay open tonight?', 'Jusqu’à quelle heure les bibliothèques climatisées restent-elles ouvertes ce soir à Montréal ?'),
        [
          b('Until 9:00 p.m.', 'Jusqu’à 21 h 00.'),
          b('Until 10:00 p.m.', 'Jusqu’à 22 h 00.'),
          b('Until 4:00 p.m.', 'Jusqu’à 16 h 00.'),
          b('Libraries are closed; only pools stay open.', 'Les bibliothèques ferment ; seules les piscines ouvrent.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('Notice the two hours: swimming pools close at 22:00 (10 p.m.), while air-conditioned libraries stay open until 21:00 (9 p.m.).', 'Attention à ne pas inverser : les piscines ferment à 22 h, les bibliothèques climatisées à 21 h.'),
        },
      ),
      hear(
        'Suite au manque de pluie depuis trois semaines, la mairie interdit l’arrosage des pelouses et le lavage des voitures jusqu’à nouvel ordre. Toutefois, il reste permis d’arroser son potager ou ses fleurs à l’arrosoir manuel tôt le matin avant huit heures ou après vingt heures.',
        b('What watering activity is STILL allowed under the drought restriction?', 'Quelle activité d’arrosage reste encore permise malgré la sécheresse ?'),
        [
          b('Watering vegetable gardens or flowers by hand-held watering can before 8 a.m. or after 8 p.m.', 'Arroser son potager ou ses fleurs à l’arrosoir avant 8 h ou après 20 h.'),
          b('Washing cars on weekends before 8 a.m.', 'Laver sa voiture le week-end avant 8 h.'),
          b('Using lawn sprinklers at noon', 'Arroser la pelouse au jet automatique à midi.'),
          b('All garden watering is banned 24 hours a day.', 'Tout arrosage de jardin est interdit 24 h sur 24.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('Lawns and car washing are banned, YET ("Toutefois") watering vegetable plots or flowers with a hand can before 8 a.m. or after 8 p.m. stays permitted.', 'Pelouses et voitures sont interdites, mais le potager et les fleurs à l’arrosoir avant 8 h ou après 20 h restent autorisés.'),
        },
      ),
      hear(
        'Bulletin santé : la fumée des feux de forêt dégrade aujourd’hui la qualité de l’air dans la vallée. Les autorités demandent aux écoles d’annuler les activités sportives extérieures et conseillent aux personnes souffrant d’asthme de garder les fenêtres fermées jusqu’à l’arrivée de la pluie attendue demain.',
        b('What advice is given to people with asthma today?', 'Quel conseil donne-t-on aujourd’hui aux personnes souffrant d’asthme ?'),
        [
          b('Keep windows closed until rain arrives tomorrow', 'Garder les fenêtres fermées jusqu’à l’arrivée de la pluie demain.'),
          b('Exercise outdoors at school before rain begins', 'Faire du sport dehors à l’école avant la pluie.'),
          b('Open all windows wide to clear out smoke', 'Ouvrir toutes les fenêtres pour aérer les pièces.'),
          b('Wait until next week to stay indoors', 'Attendre la semaine prochaine avant de rester dedans.'),
        ],
        {
          voice: 'f2',
          timer: 40,
          explain: b('Schools cancel outdoor sports and people with asthma should keep windows shut ("garder les fenêtres fermées") until tomorrow’s rain.', 'Les écoles annulent le sport dehors et les asthmatiques doivent garder les fenêtres fermées jusqu’à la pluie.'),
        },
      ),
      sort(
        b('Listen to each bulletin measure and sort it: Restricted / Discouraged or Allowed / Recommended.', 'Écoutez chaque mesure radio et classez : Interdit / Déconseillé ou Autorisé / Conseillé.'),
        [b('Restricted / Discouraged', 'Interdit / Déconseillé'), b('Allowed / Recommended', 'Autorisé / Conseillé')],
        [
          ['Le lavage des voitures est interdit jusqu’à vendredi.', 0],
          ['Buvez de l’eau régulièrement même sans soif.', 1],
          ['Évitez tout effort physique intense en plein soleil.', 0],
          ['L’arrosage du potager à la main reste permis le soir.', 1],
          ['Les véhicules sans vignette ne peuvent pas entrer.', 0],
          ['Profitez des salles municipales climatisées gratuitement.', 1],
        ],
        {
          listen: true,
          explain: b('Car-wash bans, intense sun exertion, and non-sticker vehicles are restricted; hydrating, hand-watering veggies, and cooling halls are encouraged/allowed.', 'Lavage interdit, effort au soleil et véhicules sans vignette vont à gauche ; eau, potager le soir et salles climatisées à droite.'),
        },
      ),
      dict(
        'La mairie prolonge l’ouverture des piscines jusqu’à vingt-deux heures.',
        {
          voice: 'f',
          hint: b('Watch "prolonge" (-ge), "piscines" (-sc-), and hyphenated "vingt-deux".', 'Attention à « prolonge », « piscines » et « vingt-deux ».'),
        },
      ),
      gap(
        P.completeText,
        'En raison du pic de ___ , la préfecture active la circulation ___ . Par ailleurs, les personnes ___ doivent éviter le sport en plein air.',
        [['pollution'], ['différenciée'], ['vulnérables']],
        {
          choices: [
            ['pollution', 'canicule', 'pelouse'],
            ['différenciée', 'climatisée', 'gratuite'],
            ['vulnérables', 'municipales', 'manuelles'],
          ],
          explain: b('Pic de pollution (pollution spike), circulation différenciée (sticker-based driving restriction), personnes vulnérables (at-risk people).', '« Pic de pollution », « circulation différenciée », « personnes vulnérables ».'),
        },
      ),
      ord(
        P.order,
        'Gardez vos fenêtres fermées pendant tout cet épisode.',
        {
          tr: b('Keep your windows closed throughout this episode.', 'Gardez vos fenêtres fermées pendant tout cet épisode.'),
          extra: ['ouvertes'],
          explain: b('Imperative (Gardez) + noun + agreed feminine plural participle (vos fenêtres fermées) + duration.', 'Impératif + complément + adjectif accordé au féminin pluriel + durée.'),
        },
      ),
      conj(
        'prévoir',
        b('Present tense (forecasting weather & traffic shifts)', 'Présent (prévoir un épisode météo ou une mesure)'),
        [
          ['je', 'prévois'],
          ['tu', 'prévois'],
          ['il / elle', 'prévoit'],
          ['nous', 'prévoyons'],
          ['vous', 'prévoyez'],
          ['ils / elles', 'prévoient'],
        ],
        {
          given: [0, 3],
          explain: b('Like voir, prévoir keeps -oi- in singular/ils prévoient and -oy- in nous prévoyons / vous prévoyez.', 'Comme « voir », le radical alterne entre prévoi- (singulier et ils) et prévoy- (nous et vous).'),
        },
      ),
    ],
    [
      b('Listen for two distinct closing hours in municipal notices (e.g., pools at 10 p.m. vs libraries at 9 p.m.).', 'Séparez bien deux horaires différents dans la même phrase (piscines jusqu’à 22 h, bibliothèques jusqu’à 21 h).'),
      b('In water or traffic bans, always catch the "toutefois / sauf" exception (hand watering, Crit’Air 0-2).', 'Repérez l’exception introduite par « toutefois » ou « sauf » dans chaque interdiction.'),
      b('Wildfire smoke & smog bulletins target schools, outdoor sports, and respiratory conditions like asthma.', 'Les alertes smog ou fumée ciblent le sport scolaire et les personnes ayant de l’asthme.'),
    ],
    [
      ['la circulation différenciée', b('sticker-tiered traffic restriction', 'limitation selon la vignette antipollution')],
      ['la canicule', b('severe heatwave', 'chaleur extrême durant plusieurs jours')],
      ['un potager', b('a vegetable garden', 'jardin où l’on cultive des légumes')],
      ['un arrosoir', b('a watering can', 'récipient pour arroser à la main')],
      ['une vignette', b('windshield compliance sticker', 'autocollant officiel sur le pare-brise')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-co-07-l5-devoir-note-tef', 'tef26-co-07-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Radio & Alerts', 'Devoir noté type TEF : flashes radio et alertes'),
    b('Complete a timed B1 TEF listening assessment across storm alerts, bridge closures, split water notices, air quality, and a 7:30 a.m. radio synthesis.', 'Réussir un devoir noté chronométré type TEF sur alertes météo, fermeture de pont, avis d’eau, smog et flash radio complet du matin.'),
    [
      b('Answer 7 single-play B1 radio bulletins within 35-40 second countdowns', 'Répondre à 7 flashes radio B1 en écoute unique sous 35 à 40 secondes'),
      b('Keep opposing regional statuses (Sector A lifted vs Sector B maintained) cleanly separated', 'Distinguer deux secteurs opposés dans la même phrase (levée ici, maintenue là-bas)'),
      b('Synthesize weather, highway detours, and transit extensions in the 7:30 a.m. radio capstone', 'Croiser météo, déviation autoroutière et prolongation de métro dans le flash final'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Weather, Traffic & Radio Briefs (B1)', 'Devoir noté type TEF : météo, trafic et flashes radio (B1)'),
        b(
          '**2026 TEF CO B1 Rules**: Each bulletin plays **once only** with a timer (35-40 s) and **zero negative marking**. Listen systematically for **Zone + Time Window + Exception + Advice**, and verify every sector split!',
          '**Règles du TEF CO B1 2026** : chaque flash passe **une seule fois** sous chrono (35-40 s) avec **zéro point négatif**. Notez systématiquement **Zone + Créneau horaire + Exception + Consigne**, et ne mélangez jamais deux secteurs opposés !',
        ),
      ),
      hear(
        'Bulletin scolaire de six heures trente : en raison de fortes chutes de neige cette nuit, tous les circuits d’autobus scolaires du secteur Nord sont suspendus aujourd’hui. En revanche, les autobus du secteur Sud circulent normalement, et toutes les écoles des deux secteurs restent ouvertes aux élèves.',
        b('Which statement accurately describes schools and buses this morning?', 'Quelle phrase résume exactement la situation des écoles et des bus ce matin ?'),
        [
          b('North sector buses are cancelled, South sector buses run normally, and every school is open.', 'Les bus du Nord sont annulés, ceux du Sud circulent normalement, et toutes les écoles restent ouvertes.'),
          b('All schools in the North sector are closed until tomorrow.', 'Toutes les écoles du secteur Nord sont fermées jusqu’à demain.'),
          b('Buses are suspended in both North and South sectors.', 'Tous les bus sont suspendus dans les deux secteurs.'),
          b('South sector buses are cancelled while North sector buses run normally.', 'Les bus du Sud sont annulés tandis que ceux du Nord roulent.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('North buses are suspended, South buses run normally ("en revanche"), and ALL schools in both sectors remain open.', 'Seuls les bus du Nord sont suspendus ; ceux du Sud circulent et toutes les écoles ouvrent.'),
        },
      ),
      hear(
        'Info trafic : suite à un affaissement de chaussée découvert ce matin, le pont Jacques-Dumont est réduit à une seule voie dans chaque sens pour une durée minimale de deux semaines. Les autorités recommandent vivement d’emprunter le train de banlieue, renforcé aux heures de pointe.',
        b('What solution do authorities recommend while the bridge has only one lane each way?', 'Quelle solution les autorités recommandent-elles pendant la réduction des voies sur le pont ?'),
        [
          b('Taking the commuter train, which has extra service during rush hour', 'Prendre le train de banlieue, renforcé aux heures de pointe.'),
          b('Avoiding the bridge completely because all lanes are shut', 'Éviter le pont car toutes les voies sont fermées.'),
          b('Waiting two days until road repairs finish', 'Attendre deux jours la fin complète des travaux.'),
          b('Driving at night because two lanes reopen at rush hour', 'Rouler uniquement la nuit car deux voies rouvrent en pointe.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('The bridge stays open with one lane each way for at least 2 weeks; commuters are urged to use the expanded rush-hour commuter train ("train de banlieue").', 'Le pont reste à une voie par sens pour au moins deux semaines ; il est conseillé de prendre le train de banlieue.'),
        },
      ),
      hear(
        'Communiqué de la ville : les analyses d’eau potable étant revenues conformes dans le secteur Est, l’avis d’ébullition y est immédiatement levé. Toutefois, par mesure de sécurité, les habitants du secteur Centre doivent encore faire bouillir l’eau jusqu’à mercredi midi.',
        b('Who still needs to boil tap water right now?', 'Qui doit encore faire bouillir l’eau du robinet actuellement ?'),
        [
          b('Only residents of the Centre sector until Wednesday noon', 'Uniquement les habitants du secteur Centre jusqu’à mercredi midi.'),
          b('Only residents of the East sector until Wednesday noon', 'Uniquement les habitants du secteur Est jusqu’à mercredi midi.'),
          b('Both East and Centre sectors until further notice', 'Les deux secteurs Est et Centre sans limite de date.'),
          b('No one, because the boil-water advisory was lifted citywide', 'Personne, l’avis d’ébullition étant levé partout.'),
        ],
        {
          voice: 'f2',
          timer: 40,
          explain: b('East sector is lifted ("immédiatement levé"), whereas ("Toutefois") Centre sector must keep boiling water until Wednesday noon.', 'L’avis est levé à l’Est, mais maintenu dans le secteur Centre jusqu’à mercredi midi.'),
        },
      ),
      hear(
        'À la une de votre journal local : face à l’épisode de smog qui persiste, la municipalité maintient la gratuité des bus de quartier ce jeudi, de cinq heures à minuit. En revanche, l’accès au parc naturel reste interdit aux voitures particulières toute la journée.',
        b('What measure remains in effect on Thursday from 5:00 a.m. to midnight?', 'Quelle mesure est maintenue ce jeudi de 5 h à minuit ?'),
        [
          b('Free local buses, while private cars are barred from entering the nature park', 'La gratuité des bus locaux, tandis que les voitures privées sont interdites au parc naturel.'),
          b('Free private-car parking inside the nature park', 'Le stationnement gratuit des voitures dans le parc naturel.'),
          b('Paid bus fares from 5:00 a.m. until noon only', 'Les bus payants de 5 h à midi seulement.'),
          b('Closing all buses because the smog has disappeared', 'La fermeture des bus suite à la fin du smog.'),
        ],
        {
          voice: 'm2',
          timer: 40,
          explain: b('Local buses stay free ("gratuité des bus") from 5 a.m. to midnight, while private cars cannot access the nature park.', 'Les bus restent gratuits jusqu’à minuit, mais les voitures ne peuvent pas entrer au parc naturel.'),
        },
      ),
      hear(
        'Brève mobilité : dès le premier septembre, le réseau de vélos en libre-service accueillera trente nouvelles stations près des universités. Les étudiants inscrits bénéficieront également d’un abonnement annuel réduit à trente-cinq euros au lieu de soixante.',
        b('What changes for university students starting September 1?', 'Qu’est-ce qui change pour les étudiants à partir du 1er septembre ?'),
        [
          b('Thirty new bike-share stations near universities and an annual pass lowered to 35 euros', 'Trente nouvelles stations près des universités et un abonnement annuel réduit à 35 euros.'),
          b('Thirty free bikes given to every student instead of 60', 'Trente vélos gratuits donnés à chaque étudiant au lieu de 60.'),
          b('An annual pass raised from 35 euros to 60 euros', 'Une hausse de l’abonnement annuel de 35 à 60 euros.'),
          b('Bike stations removed around campuses on September 1', 'La suppression des stations de vélos près des campus.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('30 new stations near campuses + annual student pass discounted to 35 euros ("au lieu de soixante").', 'Trente nouvelles stations près des universités et un abonnement réduit à 35 euros au lieu de 60.'),
        },
      ),
      gap(
        P.completeText,
        'L’avis d’ébullition est ___ dans le secteur Est, mais ___ au Centre. Le pont étant ___ à une seule voie, prenez plutôt le train de ___ .',
        [['levé'], ['maintenu'], ['réduit'], ['banlieue']],
        {
          choices: [
            ['levé', 'interdit', 'inondé'],
            ['maintenu', 'gratuit', 'fluide'],
            ['réduit', 'ouvert', 'prolongé'],
            ['banlieue', 'pelouse', 'vitesse'],
          ],
          explain: b('Avis levé (lifted), maintenu (kept), pont réduit à une voie (narrowed to 1 lane), train de banlieue (commuter train).', '« Avis levé », « maintenu », « pont réduit à une voie », « train de banlieue ».'),
        },
      ),
      ord(
        P.order,
        'L’accès au parc reste interdit aux voitures aujourd’hui.',
        {
          tr: b('Access to the park remains prohibited to cars today.', 'L’accès au parc reste interdit aux voitures aujourd’hui.'),
          extra: ['autorisé'],
          explain: b('Subject (L’accès au parc) + verb+adj (reste interdit) + target (aux voitures) + today.', 'Sujet + verbe d’état + interdit à + moment.'),
        },
      ),
      conj(
        'interdire',
        b('Present tense (prohibiting access or watering in radio alerts)', 'Présent (interdire un accès ou un usage dans une alerte)'),
        [
          ['j’', 'interdis'],
          ['tu', 'interdis'],
          ['il / elle', 'interdit'],
          ['nous', 'interdisons'],
          ['vous', 'interdisez'],
          ['ils / elles', 'interdisent'],
        ],
        {
          given: [0, 3],
          explain: b('Watch the B1 trap: "dire" uses "vous dites", yet "interdire" uses regular "vous interdisez"!', 'Piège classique : on dit « vous dites », mais « vous interdisez » (pas « interdites »).'),
        },
      ),
      dict(
        'Les bus circulent normalement malgré le verglas sur la route.',
        {
          voice: 'm2',
          hint: b('Watch "circulent" (-ent), "malgré" (accent aigu, no -s), and "verglas" (-s).', 'Attention à « circulent », « malgré » et « verglas ».'),
        },
      ),
      hear(
        'Flash info de sept heures trente sur Ici Montréal : le verglas prévu ce matin force la fermeture de la sortie quatorze sur l’autoroute quinze en direction nord jusqu’à midi ; passez par la sortie douze. Pour faciliter vos trajets, les métros de la ligne orange circuleront aux trois minutes toute la matinée.',
        b('Capstone check: On Highway 15 north, how should drivers bypass the closed exit, and what transit help is added?', 'Synthèse : comment contourner la sortie fermée sur l’autoroute 15 nord et quelle aide offre le métro ce matin ?'),
        [
          b('Use exit 12 until noon instead of exit 14, and orange-line metros run every three minutes all morning.', 'Prendre la sortie 12 à la place de la sortie 14 jusqu’à midi, avec un métro orange toutes les trois minutes.'),
          b('Exit 12 is closed northbound until noon while exit 14 stays open.', 'La sortie 12 est fermée vers le nord et la sortie 14 reste ouverte.'),
          b('Highway 15 is closed in both directions and the orange line is suspended.', 'L’autoroute 15 est coupée dans les deux sens et la ligne orange est arrêtée.'),
          b('Metro trains run every fifteen minutes until 7:30 a.m.', 'Les métros passent toutes les quinze minutes jusqu’à 7 h 30.'),
        ],
        {
          voice: 'm',
          timer: 40,
          explain: b('Exit 14 northbound on Hwy 15 is shut until noon -> take exit 12; meanwhile orange-line metros run every 3 minutes ("aux trois minutes") all morning.', 'La sortie 14 direction nord est fermée jusqu’à midi -> empruntez la 12 ; le métro orange passe toutes les trois minutes.'),
        },
      ),
    ],
    [
      b('In split-status city bulletins, keep Sector A ("levé" / lifted) separate from Sector B ("maintenu" / active).', 'Dans les communiqués à deux zones, séparez le secteur où l’alerte est « levée » de celui où elle est « maintenue ».'),
      b('When highway lanes narrow ("réduit à une seule voie"), listen for the promoted transit option.', 'Quand un pont est réduit à une voie, repérez le transport collectif renforcé en alternative.'),
      b('Never mix up school bus cancellations with school building closures ("écoles ouvertes").', 'Ne confondez jamais l’arrêt des bus scolaires avec la fermeture des écoles.'),
      b('In rush-hour radio flashes, note direction, closed exit vs detour exit, and metro frequency.', 'Dans un flash du matin, notez direction, sortie fermée, sortie de déviation et fréquence du métro.'),
    ],
    [
      ['levé (avis / alerte)', b('lifted / cancelled (advisory)', 'supprimé car la situation est redevenue normale')],
      ['un affaissement', b('road surface collapse / subsidence', 'creux ou déformation dangereuse de la chaussée')],
      ['en revanche', b('on the other hand / by contrast', 'au contraire pour opposer deux cas')],
      ['un abonnement annuel', b('an annual pass / membership', 'carte valable toute l’année')],
      ['aux trois minutes', b('every three minutes', 'un passage toutes les trois minutes')],
    ],
  ),
];

export default lessons;
