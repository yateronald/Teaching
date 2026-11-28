import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Move around French-speaking cities with zero stress. Learn to read metro and bus signs, transfer lines smoothly, top up a travel pass, and unlock a city bike at the docking station.',
    'Déplacez-vous sereinement dans les villes francophones. Apprenez à lire les panneaux du métro et du bus, faire une correspondance, recharger votre titre et louer un vélo en libre-service.',
  ),
  outcomes: [
    b('Read essential station signs: quai, direction, correspondance, sortie', 'Lire les panneaux clés en station : quai, direction, correspondance, sortie'),
    b('Buy a single ticket or top up a travel card (recharger son passe)', 'Acheter un ticket ou recharger un titre de transport'),
    b('Use prendre, monter, changer, and descendre to ride metro and bus', 'Employer prendre, monter, changer et descendre dans le métro et le bus'),
    b('Rent and return a shared city bike and understand delay alerts', 'Louer et déposer un vélo en libre-service et comprendre les messages de retard'),
  ],
};

const C = 'bg-metro-bus-bike';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['station-signs-and-tickets', 'panneaux-et-billets-station'],
    b('Station signs, tickets & passes', 'Panneaux, tickets et passes'),
    b('Decode station signs and buy or top up a ticket before stepping through the gates.', 'Décoder les panneaux de la station et acheter ou recharger son titre avant les portillons.'),
    [
      b('Understand le quai, la direction, la correspondance, and la sortie', 'Comprendre le quai, la direction, la correspondance et la sortie'),
      b('Buy a ticket or top up a pass at the machine or counter', 'Acheter un ticket ou recharger un passe au guichet ou à la borne'),
      b('Know why validating your ticket (valider) matters', 'Comprendre l’importance de valider son titre de transport'),
    ],
    13,
    [
      card(
        b('Navigating the station', 'Se repérer dans la station'),
        b(
          'At a metro station, look for four blue or white signs: **Sortie** (Exit), **Correspondance** (Transfer to another line), **Direction** (the final stop of that side of the track), and **Quai** (Platform). Before boarding, buy **un ticket** or **recharger votre passe** at the machine, then **validez** (tap/insert it) at the gate!',
          'Dans une station de métro, repérez quatre mots essentiels : **Sortie**, **Correspondance** (changement de ligne), **Direction** (le terminus dans ce sens) et **Quai**. Avant d’entrer, achetez **un ticket** ou **rechargez votre passe** à la borne, puis **validez** au portillon !',
        ),
        {
          table: {
            head: [b('Sign / word', 'Panneau / mot'), b('Meaning', 'Sens')],
            rows: [
              ['la sortie', b('the exit', 'le chemin vers la rue')],
              ['la correspondance', b('line transfer / connection', 'changement vers une autre ligne')],
              ['le quai', b('the platform', 'l’endroit où l’on attend la rame')],
              ['direction + terminus', b('bound for (last stop on the line)', 'le sens indiqué par le terminus')],
              ['valider son titre', b('to tap/validate your ticket or pass', 'passer son titre sur la borne')],
            ],
          },
          ex: [
            ['Excusez-moi, où est le quai pour la ligne 1, direction La Défense ?', 'Excuse me, where is the platform for line 1, towards La Défense?'],
            ['N’oubliez pas de valider votre ticket à l’entrée du bus.', 'Don’t forget to validate your ticket when boarding the bus.'],
          ],
        },
      ),
      tip(
        b('Follow the terminus, not North/South', 'Suivez le terminus, pas Nord/Sud'),
        b(
          'French metros don’t say “Northbound” or “Eastbound”. Signs always show **Direction + the final station on that track**. Check the line map to see the last stop in your direction!',
          'Le métro francophone n’indique pas « Nord » ou « Sud ». Les panneaux affichent toujours **Direction + le nom du terminus**. Regardez le bout de la ligne sur le plan !',
        ),
      ),
      flash(
        b('Station essentials', 'Les mots de la station'),
        [
          ['le quai', b('the platform', 'zone d’attente du métro')],
          ['la correspondance', b('the line transfer', 'changement de ligne')],
          ['la sortie', b('the exit', 'accès vers l’extérieur')],
          ['recharger un passe', b('to top up a pass', 'ajouter un forfait ou des tickets')],
          ['valider', b('to tap / validate a ticket', 'enregistrer son passage')],
        ],
      ),
      pairs(
        P.match,
        [
          ['la sortie', b('the exit', 'vers la rue')],
          ['le quai', b('the platform', 'où arrive le métro')],
          ['la correspondance', b('the transfer', 'changer de ligne')],
          ['le guichet', b('ticket desk / booth', 'comptoir avec un agent')],
          ['la borne', b('ticket kiosk / machine', 'appareil automatique')],
        ],
      ),
      mc(
        P.best,
        [
          'Direction Nation (le terminus)',
          'Direction Est',
          'Sortie Nation',
          'Quai gratuit',
        ],
        {
          fr: 'Vous voulez savoir dans quel sens prendre la ligne 2. Que cherchez-vous sur le panneau ?',
          explain: b('Metro signs show Direction + the terminus station name.', 'Les panneaux indiquent toujours Direction + le nom du terminus.'),
        },
      ),
      mc(
        b('You already have a pass, but it has no rides left. What do you do?', 'Vous avez déjà une carte de transport, mais elle est vide. Que faites-vous ?'),
        [
          b('Je recharge mon passe à la borne.', 'Je recharge mon passe à la borne.'),
          b('Je sors par la correspondance.', 'Je sors par la correspondance.'),
          b('Je valide le panneau.', 'Je valide le panneau.'),
          b('Je descends au guichet du vélo.', 'Je descends au guichet du vélo.'),
        ],
        {
          explain: b('Topping up a pass is recharger son passe (at a kiosk, la borne).', 'Ajouter des trajets sur une carte se dit recharger son passe à la borne.'),
        },
      ),
      gap(
        P.complete,
        'J’achète un ___ à la borne, je ___ à l’entrée et je cherche le ___ de la ligne 4.',
        [['ticket'], ['valide'], ['quai']],
        {
          choices: [
            ['ticket', 'velo', 'arrêt'],
            ['valide', 'sorte', 'change'],
            ['quai', 'bus', 'guichet'],
          ],
          tr: 'I buy a ticket at the machine, I validate it at the entrance, and I look for the platform for line 4.',
          explain: b('Buy un ticket -> valide (tap in) -> find le quai (platform).', 'On achète un ticket, on valide, puis on rejoint le quai.'),
        },
      ),
      ord(
        P.order,
        'Où est le quai pour la ligne quatre, s’il vous plaît ?',
        {
          tr: 'Where is the platform for line four, please?',
          extra: ['quel'],
          explain: b('Use Où est + noun + pour la ligne quatre + s’il vous plaît ?', 'Structure claire : Où est + le quai + pour la ligne quatre, s’il vous plaît ?'),
        },
      ),
    ],
    [
      b('Key station signs: Sortie (Exit), Correspondance (Transfer), Quai (Platform), Direction (Terminus).', 'Panneaux clés : Sortie, Correspondance, Quai, Direction (terminus).'),
      b('Always tap/validate your ticket (valider) before entering the platform or bus.', 'Pensez toujours à valider votre ticket ou votre passe avant de monter.'),
      b('Top up a transit card with recharger mon passe at the machine (la borne).', 'On utilise recharger son passe à la borne automatique.'),
    ],
    [
      ['le quai', b('the platform', 'quai du métro ou du train')],
      ['la correspondance', b('transfer / connection', 'changement de ligne')],
      ['la sortie', b('the exit', 'sortie vers la rue')],
      ['recharger', b('to top up', 'remettre du crédit ou des trajets')],
      ['valider', b('to validate / tap in', 'composter ou biper son titre')],
    ],
  ),

  lesson(
    C,
    2,
    ['changing-lines-and-bus-stops', 'correspondances-et-arrets-de-bus'],
    b('Changing lines & riding the bus', 'Correspondances et arrêts de bus'),
    b('Take the metro or bus, transfer lines cleanly, and get off at the right stop.', 'Prendre le métro ou le bus, changer de ligne et descendre au bon arrêt.'),
    [
      b('Conjugate prendre and use prendre le métro / le bus / à pied', 'Conjuguer prendre et utiliser prendre le métro / le bus / marcher à pied'),
      b('Use monter dans, changer à, and descendre à naturally', 'Employer monter dans, changer à et descendre à sans erreur'),
      b('Ask a local which stop to get off at and understand the reply', 'Demander à quel arrêt descendre et comprendre la réponse'),
    ],
    13,
    [
      card(
        b('From boarding to getting off', 'Monter, changer, descendre'),
        b(
          'Use **prendre** for your transport (**Je prends le bus 38**), **monter dans** to get on, **changer à** to transfer lines, and **descendre à** to get off at a stop (**Je descends à République**). On a bus, press the red button **Arrêt demandé** just before your stop!',
          'On dit **prendre** le métro/bus, **monter dans** le bus, **changer à** une station pour la correspondance, et **descendre à** son arrêt (**Je descends à République**). Dans le bus, appuyez sur le bouton **Arrêt demandé** juste avant votre arrêt !',
        ),
        {
          ex: [
            ['Vous prenez la ligne 1 et vous changez à Châtelet.', 'You take line 1 and change at Châtelet.'],
            ['Pour le musée, descendez au prochain arrêt !', 'For the museum, get off at the next stop!'],
          ],
        },
      ),
      trap(
        b('En métro, en bus — but à pied and à vélo!', 'En métro, en bus — mais à pied et à vélo !'),
        b(
          'Use **en** when you sit inside a vehicle: **en métro**, **en bus**, **en tram**, **en voiture**. Use **à** when you are on your own feet or saddle: **à pied** (on foot) and **à vélo** (by bike).',
          'Employez **en** pour un transport fermé : **en métro**, **en bus**, **en tram**, **en voiture**. Employez **à** pour la marche ou le vélo : **à pied** et **à vélo**.',
        ),
      ),
      conj(
        'prendre',
        b('present', 'présent'),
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
          explain: b('Remember: prendre never has a -d- in nous prenons / vous prenez / ils prennent.', 'Retenez : il n’y a plus de -d- avec nous prenons, vous prenez, ils prennent.'),
        },
      ),
      sort(
        b('Sort by preposition: en or à?', 'Classez : avec en ou avec à ?'),
        [b('en + transport', 'en + transport'), b('à + pied / vélo', 'à + pied / vélo')],
        [
          ['métro', 0],
          ['pied', 1],
          ['bus', 0],
          ['vélo', 1],
          ['tramway', 0],
          ['trottinette', 1],
        ],
      ),
      mc(
        P.best,
        [
          'à',
          'en',
          'dans',
          'pour',
        ],
        {
          fr: 'Excusez-moi, je descends ___ la station Gare du Nord ?',
          explain: b('Always use descendre à + stop or station name.', 'On dit toujours descendre à + nom de station ou d’arrêt.'),
        },
      ),
      gap(
        P.complete,
        'Tous les matins, mes voisins ___ le bus à huit heures, mais moi, j’y vais ___ pied.',
        [['prennent'], ['à']],
        {
          choices: [
            ['prennent', 'prends', 'prenons'],
            ['à', 'en', 'sur'],
          ],
          tr: 'Every morning, my neighbours take the bus at eight o’clock, but I go on foot.',
          explain: b('mes voisins = ils prennent; walking is always à pied.', 'mes voisins = ils prennent ; marcher se dit toujours à pied.'),
        },
      ),
      dlg(
        b('Finding the right transfer', 'Trouver la bonne correspondance'),
        b('You ask a fellow passenger how to reach Bastille by metro.', 'Vous demandez à une voyageuse comment aller à Bastille en métro.'),
        [['Vous', 'm'], ['Voyageuse', 'f']],
        [
          [0, 'Excusez-moi madame, pour aller à Bastille, je prends bien la ligne 4 ?', 'Excuse me ma’am, to go to Bastille, do I take line 4?'],
          [1, 'Oui, prenez la ligne 4 direction Porte de Clignancourt, puis changez à Châtelet.', 'Yes, take line 4 towards Porte de Clignancourt, then change at Châtelet.'],
          [0, {
            options: [
              'D’accord, et à Châtelet je prends quelle ligne ?',
              'D’accord, et je marche en pied ?',
              'Merci, je recharge mon vélo à Châtelet.',
            ],
            explain: b('Ask which line to take next with je prends quelle ligne ?', 'Demandez quelle ligne suivre ensuite avec je prends quelle ligne ?'),
          }],
          [1, 'Là, vous prenez la ligne 1 direction Château de Vincennes et vous descendez à Bastille.', 'There, you take line 1 towards Château de Vincennes and get off at Bastille.'],
          [0, {
            options: [
              'C’est très clair, merci beaucoup !',
              'Non, je valide la sortie.',
              'Oui, je monte dans le quai.',
            ],
            explain: b('Thank the passenger warmly with C’est très clair, merci beaucoup !', 'Remerciez simplement avec C’est très clair, merci beaucoup !'),
          }],
        ],
      ),
      ord(
        P.order,
        'Je prends le métro et je descends à la prochaine station.',
        {
          tr: 'I take the metro and I get off at the next station.',
          extra: ['monte'],
          explain: b('Combine je prends le métro with je descends à la prochaine station.', 'Reliez je prends le métro et je descends à la prochaine station.'),
        },
      ),
    ],
    [
      b('prendre le métro/bus, changer à (transfer at), descendre à (get off at).', 'prendre le métro/bus, changer à (correspondance), descendre à (arrêt).'),
      b('Use en for enclosed transit (en métro, en bus) and à for foot/bike (à pied, à vélo).', 'On dit en métro, en bus, mais à pied et à vélo.'),
      b('On buses, signal the driver to stop with the button or say “Arrêt demandé”.', 'Dans le bus, appuyez sur le bouton rouge avant votre arrêt.'),
    ],
    [
      ['monter dans', b('to get on / board', 'entrer dans le bus ou le train')],
      ['changer à', b('to transfer at', 'prendre une autre ligne à')],
      ['descendre à', b('to get off at', 'quitter le transport à')],
      ['le prochain arrêt', b('the next stop', 'l’arrêt suivant')],
      ['à pied / à vélo', b('on foot / by bike', 'en marchant / à bicyclette')],
    ],
  ),

  lesson(
    C,
    3,
    ['city-bikes-and-getting-around', 'velos-en-ville-et-trajets'],
    b('City bikes & service alerts', 'Vélo en ville et imprévus'),
    b('Unlock a shared city bike, follow bike lanes, and handle delays or closed lines.', 'Déverrouiller un vélo en libre-service, suivre les pistes cyclables et gérer les retards.'),
    [
      b('Use city-bike words: borne, vélo en libre-service, déverrouiller, piste cyclable', 'Maîtriser les mots du vélo partagé : borne, libre-service, déverrouiller, piste cyclable'),
      b('Read common transit alerts: retard, trafic interrompu, travaux', 'Comprendre les annonces de perturbation : retard, trafic interrompu, travaux'),
      b('Write a short summary of your daily commute and backup plan', 'Décrire son trajet quotidien et son plan B en quelques phrases'),
    ],
    13,
    [
      card(
        b('Hopping on a city bike', 'Prendre un vélo en libre-service'),
        b(
          'Cities like Paris (Vélib’), Lyon (Vélo’v), and Montréal (BIXI) offer **des vélos en libre-service**. Go to **la station de vélos**, scan your pass at **la borne** (docking kiosk) or in the app to **déverrouiller** (unlock) a bike, ride on **la piste cyclable** (bike lane), and dock it back cleanly until the green light!',
          'De nombreuses villes proposent **des vélos en libre-service**. Allez à **la station de vélos**, scannez votre carte à **la borne** ou sur l’appli pour **déverrouiller** un vélo, roulez sur **la piste cyclable** et raccrochez-le jusqu’au voyant vert !',
        ),
        {
          ex: [
            ['Le métro a dix minutes de retard, alors je loue un vélo.', 'The metro is ten minutes late, so I’m renting a bike.'],
            ['Attention, le trafic est interrompu sur la ligne 6 pour travaux.', 'Careful, service is suspended on line 6 for maintenance.'],
          ],
        },
      ),
      culture(
        b('Check the saddle and tyres first!', 'Le petit réflexe avant de partir'),
        b(
          'Locals have a quick rule at city bike docks: check the tyres and brakes before unlocking, and when you return the bike, **wait for the green light and two beeps** so the trip stops billing!',
          'Un réflexe bien utile : vérifiez les pneus et les freins avant de partir, et au retour, **attendez le voyant vert et le bip** pour être sûr que le vélo est bien verrouillé !',
        ),
      ),
      flash(
        b('City bikes & alerts', 'Vélo partagé et perturbations'),
        [
          ['un vélo en libre-service', b('a shared city bike', 'vélo de location en station')],
          ['déverrouiller', b('to unlock', 'libérer le vélo de sa borne')],
          ['la piste cyclable', b('the bike lane', 'voie réservée aux vélos')],
          ['avoir du retard', b('to be delayed', 'ne pas arriver à l’heure')],
          ['trafic interrompu', b('service suspended', 'aucun train ne circule')],
        ],
      ),
      pairs(
        P.match,
        [
          ['la piste cyclable', b('bike lane', 'voie réservée aux vélos')],
          ['le casque', b('helmet', 'protection pour la tête')],
          ['déverrouiller', b('to unlock', 'détacher le vélo')],
          ['en panne', b('out of order / broken', 'qui ne fonctionne pas')],
          ['trafic interrompu', b('service suspended', 'ligne fermée momentanément')],
        ],
      ),
      mc(
        b('An announcement says: « Trafic interrompu entre Bastille et Nation pour travaux. » What does it mean?', 'Une annonce indique : « Trafic interrompu entre Bastille et Nation pour travaux. » Que signifie-t-elle ?'),
        [
          b('Trains are not running between those two stations due to maintenance.', 'Le métro ne circule pas entre ces deux stations à cause de travaux.'),
          b('Tickets are free between Bastille and Nation today.', 'Les tickets sont gratuits entre Bastille et Nation aujourd’hui.'),
          b('The bike station at Bastille is newly opened.', 'La station de vélos de Bastille vient d’ouvrir.'),
          b('All trains are five minutes early.', 'Tous les trains arrivent avec cinq minutes d’avance.'),
        ],
        {
          explain: b('trafic interrompu = service suspended; travaux = engineering/road works.', 'trafic interrompu signifie que la circulation est coupée ; travaux = chantier.'),
        },
      ),
      gap(
        P.complete,
        'Le bus est en ___, alors je ___ un vélo à la station et je suis la ___ cyclable.',
        [['retard'], ['loue'], ['piste']],
        {
          choices: [
            ['retard', 'avance', 'sortie'],
            ['loue', 'descends', 'valide'],
            ['piste', 'ligne', 'borne'],
          ],
          tr: 'The bus is delayed, so I rent a bike at the station and follow the bike lane.',
          explain: b('en retard = delayed; louer un vélo = rent a bike; la piste cyclable = the bike lane.', 'en retard = en délai ; louer un vélo = prendre un vélo en location ; piste cyclable = voie vélo.'),
        },
      ),
      ord(
        P.order,
        'Je loue un vélo quand le bus est en retard.',
        {
          tr: 'I rent a bike when the bus is delayed.',
          extra: ['prends'],
          explain: b('Je loue un vélo + quand + le bus est en retard.', 'Je loue un vélo + quand + le bus est en retard.'),
        },
      ),
      write(
        b('Describe your commute & backup plan', 'Décrivez votre trajet et votre plan B'),
        b('Write 2–3 sentences (20–45 words) explaining how you normally travel in the city (metro, bus, bike, or on foot) and what you do when there is a delay.', 'Écrivez 2 à 3 phrases (20–45 mots) sur votre trajet habituel en ville (métro, bus, vélo ou à pied) et ce que vous faites en cas de retard.'),
        20,
        45,
        [
          b('Name at least one transport mode with en or à (en métro, en bus, à vélo, à pied)', 'Citer au moins un mode de transport avec en ou à'),
          b('Mention a line, direction, or stop', 'Mentionner une ligne, une direction ou un arrêt'),
          b('Explain what you do during a delay or nice weather', 'Dire ce que vous faites en cas de retard ou de beau temps'),
        ],
        'Chaque matin, je prends le métro ligne 4 direction Bagneux. Je descends à Châtelet pour prendre le bus 38. S’il fait beau, je loue plutôt un vélo en libre-service près de mon arrêt.',
        { phrases: ['Je prends le métro', 'direction', 'je descends à', 'en retard', 'je loue un vélo'] },
      ),
    ],
    [
      b('Renting a bike: louer un vélo en libre-service, déverrouiller à la borne, rouler sur la piste cyclable.', 'Vélo partagé : louer un vélo, déverrouiller à la borne, suivre la piste cyclable.'),
      b('Wait for the green light and beep when docking the bike back.', 'Attendez le voyant vert et le bip sonore quand vous reposez le vélo.'),
      b('Key alert phrases: avoir du retard (delayed), trafic interrompu (suspended), en panne (out of order).', 'Alertes courantes : avoir du retard, trafic interrompu, en panne.'),
    ],
    [
      ['un vélo en libre-service', b('shared city bike', 'vélo en location libre')],
      ['la piste cyclable', b('bike lane', 'voie réservée aux cyclistes')],
      ['déverrouiller', b('to unlock', 'libérer de l’attache')],
      ['avoir du retard', b('to be delayed', 'arriver après l’heure prévue')],
      ['trafic interrompu', b('service suspended', 'circulation arrêtée')],
    ],
  ),
];

export default lessons;
