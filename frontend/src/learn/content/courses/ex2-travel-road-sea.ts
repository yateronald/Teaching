import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'French overflows with road, sea and compass metaphors—from steering a new course (changer de cap) and losing your bearings (perdre le nord) to making a clean getaway (mettre les voiles) or facing a crisis together (être dans le même bateau). Master fifteen vivid B1 idioms for travel, work and life decisions.',
    'Le français fourmille de métaphores maritimes et routières : changer de cap, perdre le nord, mettre les voiles ou être dans le même bateau. Maîtrisez quinze expressions B1 expressives pour parler de décisions, de travail d’équipe et de nouveaux départs.',
  ),
  outcomes: [
    b('Express direction, focus and momentum using changer de cap, garder le cap, perdre le nord and avoir le vent en poupe', 'Exprimer le cap, la perte de repères et l’élan avec changer de cap, garder le cap, perdre le nord et avoir le vent en poupe'),
    b('Distinguish solidarity (être dans le même bateau) from deception (mener quelqu’un en bateau)', 'Distinguer la solidarité (être dans le même bateau) de la manipulation (mener quelqu’un en bateau)'),
    b('Talk naturally about bold choices and crossroads with sortir des sentiers battus and faire fausse route', 'Parler de choix audacieux et de tournants avec sortir des sentiers battus et faire fausse route'),
    b('Write a cohesive B1 message weaving maritime and road metaphors into a real-life scenario', 'Rédiger un récit B1 cohérent mêlant métaphores de route et de mer'),
  ],
};

const C = 'ex2-travel-road-sea';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['ex2-travel-navigation-direction', 'ex2-voyage-cap-et-nord'],
    b('Compass & course: bearings and momentum', 'Boussole et cap : repères, élan et visibilité'),
    b('Talk about changing direction, staying focused, losing your bearings and riding a strong tailwind.', 'Parler de réorientation, de constance, de confusion et d’élan favorable avec les images de navigation.'),
    [
      b('Use changer de cap, garder le cap and perdre le nord accurately in personal and career contexts', 'Employer changer de cap, garder le cap et perdre le nord avec justesse'),
      b('Describe strong momentum with avoir le vent en poupe and short-term improvising with naviguer à vue', 'Décrire un bel élan avec avoir le vent en poupe et l’improvisation avec naviguer à vue'),
      b('Contrast literal compass reading with figurative panic or disorientation', 'Distinguer l’orientation réelle de la confusion figurée'),
    ],
    13,
    [
      card(
        b('Five navigation metaphors for direction & clarity', 'Cinq images maritimes pour parler de direction'),
        b(
          'Sailors gave French a crisp vocabulary for decisions: **changer de cap** (to change course / direction), **garder le cap** (to stay the course despite difficulty), **perdre le nord** (to lose one’s bearings or composure — literally lose magnetic north), **avoir le vent en poupe** (to have the wind in one’s sails / be on a roll), and **naviguer à vue** (to play it by ear / navigate without long-term visibility).',
          'La navigation a offert au français des images précises pour l’action : **changer de cap** (modifier son orientation), **garder le cap** (maintenir sa ligne malgré les obstacles), **perdre le nord** (être déboussolé, perdre son calme ou sa logique), **avoir le vent en poupe** (bénéficier d’un succès croissant) et **naviguer à vue** (avancer au jour le jour sans plan fixe).',
        ),
        {
          table: {
            head: [b('Expression', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['changer de cap', b('to change course / take a new direction', 'modifier nettement son orientation')],
              ['garder le cap', b('to stay the course', 'maintenir ses objectifs')],
              ['perdre le nord', b('to lose one’s bearings / get flustered', 'être complètement désorienté')],
              ['avoir le vent en poupe', b('to have the wind in one’s sails', 'connaître une période très favorable')],
              ['naviguer à vue', b('to play it by ear / fly blind', 'improviser à court terme')],
            ],
          },
          ex: [
            ['Après dix ans en banque, Lucie a décidé de changer de cap et d’ouvrir une librairie.', 'After ten years in banking, Lucie decided to change course and open a bookshop.'],
            ['Avec trois questions d’affilée, le candidat a un peu perdu le nord.', 'With three questions in a row, the candidate got a bit flustered.'],
            ['Depuis son dernier album, ce jeune groupe a le vent en poupe.', 'Since its latest album, this young band has the wind in its sails.'],
          ],
        },
      ),
      tip(
        b('Why « la poupe » and why « le nord »?', 'Pourquoi « la poupe » et « le nord » ?'),
        b(
          'On a sailing ship, **la poupe** is the stern (back): when the wind blows from behind into the sails, the ship surges ahead (**avoir le vent en poupe**). Meanwhile, **perdre le nord** refers to losing sight of Polaris (the North Star): in everyday French, it covers both physical disorientation and losing focus under stress — and its opposite is **ne pas perdre le nord** (to stay sharp and savvy!).',
          'Sur un voilier, **la poupe** désigne l’arrière du navire : poussé par un vent arrière, le bateau file vite (**avoir le vent en poupe**). Quant à **perdre le nord**, l’image vient du marin qui perd l’étoile Polaire : on l’emploie pour dire qu’on s’embrouille ou qu’on perd ses moyens. À l’inverse, « il ne perd pas le nord ! » salue quelqu’un de très lucide.',
        ),
      ),
      flash(
        b('Navigation & direction', 'Navigation et cap'),
        [
          ['changer de cap', b('to change direction / pivot', 'prendre une nouvelle orientation')],
          ['garder le cap', b('to stay the course', 'tenir bon sur sa trajectoire')],
          ['perdre le nord', b('to lose one’s bearings', 'perdre ses repères ou son sang-froid')],
          ['avoir le vent en poupe', b('to be on a roll / thriving', 'avoir le succès pour soi')],
          ['naviguer à vue', b('to improvise step by step', 'avancer sans visibilité à long terme')],
        ],
      ),
      mc(
        P.best,
        [
          'a le vent en poupe',
          'perd le nord',
          'navigue à vue',
          'change de cap',
        ],
        {
          fr: 'Son atelier de céramique reçoit des commandes de toute l’Europe : elle ___ depuis six mois !',
          explain: b('Growing success and favourable momentum match avoir le vent en poupe.', 'Un succès rapide et porteur correspond à avoir le vent en poupe.'),
        },
      ),
      pairs(
        P.match,
        [
          ['changer de cap', b('to pivot to a new direction', 'changer d’orientation')],
          ['garder le cap', b('to stick to the plan despite storms', 'maintenir sa ligne')],
          ['perdre le nord', b('to get flustered or disoriented', 'perdre ses repères')],
          ['avoir le vent en poupe', b('to enjoy strong momentum', 'être en plein essor')],
          ['naviguer à vue', b('to adapt day by day without a map', 'avancer sans plan précis')],
        ],
      ),
      gap(
        P.complete,
        'Faute de budget voté, l’équipe ___ à vue depuis janvier, mais la directrice demande de ___ le cap sans ___ le nord.',
        [['navigue'], ['garder'], ['perdre']],
        {
          choices: [
            ['navigue', 'change', 'gagne'],
            ['garder', 'perdre', 'quitter'],
            ['perdre', 'suivre', 'lancer'],
          ],
          explain: b('Naviguer à vue = improvise short-term; garder le cap = stay on course; sans perdre le nord = without panicking.', 'Naviguer à vue, garder le cap et ne pas perdre le nord forment un ensemble cohérent.'),
        },
      ),
      ord(
        P.order,
        'Malgré la concurrence, notre petite maison d’édition garde le cap.',
        {
          tr: b('Despite the competition, our small publishing house is staying the course.', 'Malgré la concurrence, notre petite maison d’édition garde le cap.'),
          extra: ['voiles'],
          explain: b('Place the concessive phrase (Malgré la concurrence) first, then subject + garde le cap.', 'On place la concession en tête, suivie du sujet et du verbe garder le cap.'),
        },
      ),
      dlg(
        b('Coffee with a colleague considering a career pivot', 'Un café avant une reconversion'),
        b('Hugo confides in Claire about leaving his consulting job.', 'Hugo confie à Claire son hésitation à quitter son poste de consultant.'),
        [['Hugo', 'm'], ['Claire', 'f']],
        [
          [0, 'Franchement Claire, je sature des audits. J’ai envie de changer de cap et de monter un projet dans le tourisme durable.', 'Honestly Claire, I am fed up with audits. I want to change direction and launch a sustainable tourism project.'],
          [1, {
            options: [
              'C’est un secteur qui a vraiment le vent en poupe ! Tu as déjà un plan précis ?',
              'C’est un secteur qui perd toujours le nord !',
              'Tu veux dire que tu vas garder exactement le même cap ?',
            ],
            explain: b('Sustainable tourism is booming, so avoir le vent en poupe fits naturally.', 'Le tourisme durable est en plein essor : « a le vent en poupe » est parfaitement logique.'),
          }],
          [0, 'Pas tout à fait : les premiers mois, je vais sûrement naviguer à vue, le temps de trouver mes premiers partenaires.', 'Not quite: for the first few months, I will probably play it by ear while finding my first partners.'],
          [1, {
            options: [
              'C’est normal au début ! L’essentiel, c’est de ne pas perdre le nord si un client annule.',
              'Génial, je te conseille surtout de perdre le nord dès lundi.',
              'Ne t’inquiète pas, naviguer à vue signifie avoir le vent en poupe.',
            ],
            explain: b('Ne pas perdre le nord encourages Hugo to stay calm and focused when setbacks happen.', '« Ne pas perdre le nord » conseille de rester lucide malgré les imprévus.'),
          }],
        ],
      ),
    ],
    [
      b('Changer de cap = change direction; garder le cap = stay committed to one’s goal.', 'Changer de cap = changer d’orientation ; garder le cap = maintenir son objectif.'),
      b('Perdre le nord = get confused/flustered; ne pas perdre le nord = keep a sharp head.', 'Perdre le nord = être désorienté ; ne pas perdre le nord = garder toute sa lucidité.'),
      b('Avoir le vent en poupe = thrive with momentum; naviguer à vue = improvise without long-term visibility.', 'Avoir le vent en poupe = être porté par le succès ; naviguer à vue = avancer à court terme.'),
    ],
    [
      ['changer de cap', b('to change course / direction', 'changer d’orientation')],
      ['garder le cap', b('to stay the course', 'maintenir sa ligne de conduite')],
      ['perdre le nord', b('to lose one’s bearings', 'être désorienté ou déstabilisé')],
      ['avoir le vent en poupe', b('to have the wind in one’s sails', 'avoir le succès avec soi')],
      ['naviguer à vue', b('to play it by ear', 'improviser au jour le jour')],
    ],
  ),

  lesson(
    C,
    2,
    ['ex2-travel-sail-boat-idioms', 'ex2-voyage-voiles-et-bateau'],
    b('Sails & boats: solidarity or tall tales?', 'Voiles et bateaux : solidarité ou entourloupe ?'),
    b('Set off boldly, share the same fate, or call out someone pulling your leg.', 'Prendre le départ, partager le même sort ou démasquer quelqu’un qui vous mène en bateau.'),
    [
      b('Use mettre les voiles, prendre le large and larguer les amarres in colloquial and standard French', 'Employer mettre les voiles, prendre le large et larguer les amarres selon le registre'),
      b('Avoid confusing être dans le même bateau with mener quelqu’un en bateau', 'Ne pas confondre être dans le même bateau et mener quelqu’un en bateau'),
      b('Conjugate stem-changing mener accurately in idiomatic sentences', 'Conjuguer correctement le verbe mener dans ces expressions'),
    ],
    13,
    [
      card(
        b('Five sail & boat expressions', 'Cinq expressions autour des voiles et du bateau'),
        b(
          'Boats can mean escape, teamwork, or trickery: **mettre les voiles** (colloquial: to clear off / hit the road quickly), **prendre le large** (to head off / make a getaway or seek freedom), **larguer les amarres** (to cast off / cut ties and start afresh), **être dans le même bateau** (to be in the same boat / share the same predicament), and **mener quelqu’un en bateau** (to string someone along / lead someone on with fibs).',
          'Le bateau évoque le départ, la solidarité ou la ruse : **mettre les voiles** (familier : filer vite, partir), **prendre le large** (s’éloigner pour fuir ou respirer), **larguer les amarres** (rompre ses attaches pour commencer une nouvelle vie), **être dans le même bateau** (partager les mêmes difficultés) et **mener quelqu’un en bateau** (raconter des histoires, tromper gentiment ou non).',
        ),
        {
          table: {
            head: [b('Expression', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['mettre les voiles', b('to clear out / take off (informal)', 'partir vite (familier)')],
              ['prendre le large', b('to head off / get away from it all', 's’éloigner, fuir ou chercher la liberté')],
              ['larguer les amarres', b('to cast off / break free to start anew', 'couper ses attaches pour repartir')],
              ['être dans le même bateau', b('to be in the same boat', 'partager la même situation difficile')],
              ['mener quelqu’un en bateau', b('to lead someone on / pull someone’s leg', 'duper ou faire marcher quelqu’un')],
            ],
          },
          ex: [
            ['Il se fait tard, je mets les voiles !', 'It is getting late, I am heading off!'],
            ['Inutile de paniquer chacun de son côté : nous sommes tous dans le même bateau.', 'No point panicking separately: we are all in the same boat.'],
            ['Tu me mènes en bateau ou cette histoire est vraiment vraie ?', 'Are you pulling my leg or is this story actually true?'],
          ],
        },
      ),
      trap(
        b('Do not confuse « dans le même bateau » and « mener en bateau »!', 'Attention au piège entre deux bateaux !'),
        b(
          'Both contain **bateau**, yet they express opposite dynamics: **être dans le même bateau** means **solidarity** (facing a shared challenge together), whereas **mener quelqu’un en bateau** means **deception** (taking someone for a ride, telling tall tales). Also note register: **mettre les voiles** is casual everyday speech, while **larguer les amarres** feels vivid and slightly literary.',
          'Les deux utilisent **bateau**, mais leur sens diverge totalement : **être dans le même bateau** exprime la **solidarité** face à une épreuve commune, tandis que **mener quelqu’un en bateau** veut dire **berner ou faire marcher quelqu’un**. Côté registre, **mettre les voiles** est très familier (« Allez, on met les voiles ! »), alors que **larguer les amarres** est plus imagé ou soutenu.',
        ),
      ),
      flash(
        b('Sails & boats', 'Voiles et bateaux'),
        [
          ['mettre les voiles', b('to head off quickly (colloquial)', 'filer, partir vite (familier)')],
          ['prendre le large', b('to take off / seek open space', 's’éloigner loin d’ici')],
          ['larguer les amarres', b('to cut ties and start fresh', 'couper les ponts pour un nouveau départ')],
          ['être dans le même bateau', b('to share the same plight', 'subir le même sort ensemble')],
          ['mener quelqu’un en bateau', b('to string someone along', 'tromper, raconter des sornettes')],
        ],
      ),
      mc(
        P.best,
        [
          'me mènes en bateau',
          'es dans le même bateau',
          'mets les voiles',
          'largues les amarres',
        ],
        {
          fr: 'Arrête de raconter que tu as croisé un acteur célèbre au supermarché : je vois bien que tu ___ !',
          explain: b('Telling an invented story to tease or deceive someone is mener quelqu’un en bateau.', 'Faire croire une histoire inventée se dit mener quelqu’un en bateau.'),
        },
      ),
      sort(
        b('Sort into Leaving / new start or Solidarity vs trickery.', 'Classez : Départ / nouveau départ ou Solidarité / tromperie.'),
        [b('Leaving / fresh start', 'Départ / nouveau départ'), b('Shared fate or deception', 'Solidarité ou tromperie')],
        [
          ['mettre les voiles', 0],
          ['être dans le même bateau', 1],
          ['prendre le large', 0],
          ['mener quelqu’un en bateau', 1],
          ['larguer les amarres', 0],
        ],
      ),
      gap(
        P.complete,
        'Quand l’alarme a sonné par erreur, les employés ont vite mis les ___. Heureusement, aucun client n’a cru qu’on le menait en ___.',
        [['voiles'], ['bateau']],
        {
          choices: [
            ['voiles', 'amarres', 'caps'],
            ['bateau', 'large', 'nord'],
          ],
          explain: b('Mettre les voiles = leave quickly; mener quelqu’un en bateau = deceive/trick someone.', 'On dit mettre les voiles (partir vite) et mener en bateau (tromper).'),
        },
      ),
      conj(
        'mener',
        b('Present indicative', 'Présent de l’indicatif'),
        [
          ['je', 'mène'],
          ['tu', 'mènes'],
          ['il / elle', 'mène'],
          ['nous', 'menons'],
          ['vous', 'menez'],
          ['ils / elles', 'mènent'],
        ],
        {
          given: [0, 3],
          explain: b('Mener takes an accent grave (è) before silent endings (je mène, tu mènes, il mène, ils mènent), keeping plain e in nous menons / vous menez.', 'Mener prend un accent grave (è) devant une syllabe muette (mène, mènent), mais reste sans accent avec nous et vous.'),
        },
      ),
      ord(
        P.order,
        'Après cet hiver épuisant, nous avons décidé de larguer les amarres.',
        {
          tr: b('After this exhausting winter, we decided to cast off and start fresh.', 'Après cet hiver épuisant, nous avons décidé de larguer les amarres.'),
          extra: ['poupe'],
          explain: b('Décider de + infinitive -> nous avons décidé de larguer les amarres.', 'Après « décidé de », le verbe reste à l’infinitif : larguer les amarres.'),
        },
      ),
      dlg(
        b('Two teammates during a tough software launch', 'Deux collègues pendant un lancement difficile'),
        b('Samir and Léa face a late-night server delay together.', 'Samir et Léa gèrent ensemble un retard de mise en ligne tard le soir.'),
        [['Samir', 'm'], ['Léa', 'f']],
        [
          [0, 'Le prestataire dit que tout sera réparé à minuit, mais j’ai l’impression qu’il nous mène en bateau…', 'The vendor says everything will be fixed at midnight, but I feel like he is stringing us along…'],
          [1, {
            options: [
              'S’il ne règle rien à 22 h, je reste avec toi : on est dans le même bateau sur ce dossier.',
              'S’il ne règle rien, tu n’as qu’à te mener en bateau tout seul.',
              'Ne t’inquiète pas, il faut juste perdre le nord avant minuit.',
            ],
            explain: b('On est dans le même bateau reassures Samir that they share responsibility together.', '« On est dans le même bateau » montre la solidarité entre collègues.'),
          }],
          [0, 'Merci Léa ! Dès que le site est en ligne, je mets les voiles pour dormir enfin.', 'Thanks Léa! As soon as the site is live, I am clearing out to finally get some sleep.'],
          [1, {
            options: [
              'Et vendredi soir, on largue les amarres pour de bon : cap sur le week-end à la mer !',
              'Oui, mets les amarres dans ton sac à dos dès maintenant.',
              'Tu veux donc continuer à naviguer dans le même bateau samedi ?',
            ],
            explain: b('Larguer les amarres fits the relief of disconnecting completely for the weekend.', '« Larguer les amarres » évoque joyeusement le départ vers le week-end.'),
          }],
        ],
      ),
    ],
    [
      b('Mettre les voiles (informal) & prendre le large = leave / take off; larguer les amarres = break free for a fresh start.', 'Mettre les voiles (familier) et prendre le large = s’éloigner ; larguer les amarres = couper les attaches.'),
      b('Être dans le même bateau = share the same struggle; mener quelqu’un en bateau = deceive or tease someone.', 'Être dans le même bateau = partager le même sort ; mener en bateau = tromper ou faire marcher.'),
      b('Remember the accent shift in mener: je mène / ils mènent vs nous menons.', 'Pensez à l’accent grave dans mener : je mène / ils mènent, mais nous menons.'),
    ],
    [
      ['mettre les voiles', b('to clear out / take off (informal)', 'partir vite (familier)')],
      ['prendre le large', b('to head off / get away', 's’éloigner pour respirer ou fuir')],
      ['larguer les amarres', b('to cast off / start anew', 'couper ses liens pour repartir')],
      ['être dans le même bateau', b('to be in the same boat', 'être confronté au même problème')],
      ['mener quelqu’un en bateau', b('to string someone along', 'duper ou raconter des histoires')],
    ],
  ),

  lesson(
    C,
    3,
    ['ex2-travel-road-crossroads', 'ex2-voyage-route-et-chemins'],
    b('Roads & crossroads: off the beaten track', 'Routes et carrefours : sentiers battus et faux pas'),
    b('Talk about unconventional choices, shortcuts, wrong turns and pivotal crossroads.', 'Parler de choix originaux, de raccourcis, d’erreurs de parcours et de décisions décisives.'),
    [
      b('Use sortir des sentiers battus, faire fausse route and être à la croisée des chemins', 'Employer sortir des sentiers battus, faire fausse route et être à la croisée des chemins'),
      b('Contrast taking shortcuts (prendre un raccourci) with cutting a debate short (couper court à)', 'Distinguer prendre un raccourci et couper court à une discussion'),
      b('Write a B1 story or message combining at least four road and sea idioms', 'Rédiger un récit B1 combinant au moins quatre expressions de route et de mer'),
    ],
    13,
    [
      card(
        b('Five road & path expressions', 'Cinq expressions de route et de chemin'),
        b(
          'Life choices often follow road imagery: **sortir des sentiers battus** (to go off the beaten track / innovate), **faire fausse route** (to go down the wrong path / make a mistake in reasoning or strategy), **être à la croisée des chemins** (to stand at a crossroads / major turning point), **prendre un raccourci** (to take a shortcut — literal or in reasoning), and **couper court à** (to cut short a rumour, speech, or debate).',
          'La route décrit l’originalité, l’erreur et la décision : **sortir des sentiers battus** (innover, quitter les habitudes), **faire fausse route** (se tromper de direction ou d’analyse), **être à la croisée des chemins** (arriver à un moment décisif), **prendre un raccourci** (aller plus vite par un chemin plus court ou une synthèse hâtive) et **couper court à** (arrêter net une rumeur ou un débat).',
        ),
        {
          ex: [
            ['Pour attirer un nouveau public, ce festival aime sortir des sentiers battus.', 'To attract a new audience, this festival likes to go off the beaten track.'],
            ['Si vous pensez régler ce conflit par la force, vous faites fausse route.', 'If you think you will solve this conflict by force, you are on the wrong track.'],
            ['La porte-parole a coupé court aux rumeurs dès le début de la conférence.', 'The spokesperson cut the rumours short right at the start of the conference.'],
          ],
        },
      ),
      culture(
        b('« Sentiers battus » & journalism French', '« Sentiers battus » et style journalistique'),
        b(
          'Notice the plural in **sortir des sentiers battus** (literally paths beaten flat by footsteps). In French media and job interviews, **être à la croisée des chemins** and **faire fausse route** add weight without sounding stiff—perfect B1/B2 bridges between conversation and formal writing.',
          'Notez le pluriel obligatoire dans **sortir des sentiers battus** (des chemins tassés par l’usage). Dans la presse comme en entretien, **être à la croisée des chemins** et **faire fausse route** donnent immédiatement du relief à votre propos sans paraître artificiels.',
        ),
      ),
      flash(
        b('Road & crossroads', 'Route et carrefours'),
        [
          ['sortir des sentiers battus', b('to go off the beaten track', 'éviter les clichés, innover')],
          ['faire fausse route', b('to be on the wrong track', 'se tromper de méthode ou de choix')],
          ['être à la croisée des chemins', b('to stand at a crossroads', 'devoir faire un choix décisif')],
          ['prendre un raccourci', b('to take a shortcut', 'emprunter un chemin ou raisonnement plus court')],
          ['couper court à', b('to cut short / nip in the bud', 'interrompre net une rumeur ou discussion')],
        ],
      ),
      mc(
        P.best,
        [
          'faisons fausse route',
          'sortons des sentiers battus',
          'sommes dans le même bateau',
          'prenons le large',
        ],
        {
          fr: 'Attention : les ventes baissent encore ce mois-ci, je crains que nous ___ avec cette stratégie.',
          explain: b('Falling sales signal a flawed strategy, which matches faire fausse route.', 'Une stratégie inefficace montre qu’on fait fausse route.'),
        },
      ),
      pairs(
        P.match,
        [
          ['sortir des sentiers battus', b('to try an original approach', 'innover hors des habitudes')],
          ['faire fausse route', b('to make a strategic mistake', 'se tromper de voie')],
          ['être à la croisée des chemins', b('to face a decisive choice', 'être devant un tournant majeur')],
          ['prendre un raccourci', b('to cut across / skip steps', 'gagner du temps par un chemin direct')],
          ['couper court à une rumeur', b('to put a stop to a rumour', 'arrêter net une rumeur')],
        ],
      ),
      gap(
        P.complete,
        'À trente ans, Nina était à la ___ des chemins : au lieu de suivre un parcours classique, elle a voulu ___ des sentiers ___ et couper ___ aux critiques.',
        [['croisée'], ['sortir'], ['battus'], ['court']],
        {
          choices: [
            ['croisée', 'poupe', 'voile'],
            ['sortir', 'perdre', 'mener'],
            ['battus', 'larges', 'courts'],
            ['court', 'faux', 'loin'],
          ],
          explain: b('Croisée des chemins = crossroads; sortir des sentiers battus = innovate; couper court à = silence criticism.', 'Croisée des chemins, sortir des sentiers battus et couper court à.'),
        },
      ),
      dlg(
        b('Debriefing an unusual travel itinerary', 'Bilan d’un itinéraire original'),
        b('Manon asks Karim why his trip across Brittany went so smoothly.', 'Manon demande à Karim comment s’est passé son voyage hors circuit en Bretagne.'),
        [['Manon', 'f'], ['Karim', 'm']],
        [
          [0, 'Alors, ce voyage sans autoroute ni guide touristique ? Vous n’avez pas fait fausse route parfois ?', 'So, how was that trip without motorways or guidebooks? Did you not take a wrong turn sometimes?'],
          [1, {
            options: [
              'Une ou deux fois ! Mais sortir des sentiers battus nous a permis de découvrir des criques superbes.',
              'Oui, nous avons coupé court à toutes les plages.',
              'Non, nous avons pris un raccourci pour rester dans le même bateau.',
            ],
            explain: b('Sortir des sentiers battus explains discovering hidden coves away from tourist crowds.', '« Sortir des sentiers battus » explique la découverte de lieux préservés.'),
          }],
          [0, 'Et la semaine prochaine, tu acceptes le poste à Lyon ou tu pars en freelance ?', 'And next week, are you taking the job in Lyon or going freelance?'],
          [1, {
            options: [
              'Je suis vraiment à la croisée des chemins, mais je coupe court au doute ce vendredi !',
              'Je fais fausse route ce vendredi matin pour signer mon contrat.',
              'Je prends un raccourci sur les sentiers battus de Lyon.',
            ],
            explain: b('Être à la croisée des chemins expresses a major decision, and couper court au doute means deciding firmly.', '« À la croisée des chemins » exprime le choix décisif, suivi de « couper court au doute ».'),
          }],
        ],
      ),
      write(
        b('Write a B1 travel or career crossroads note', 'Rédiger un récit B1 sur un tournant'),
        b('Write an email to a friend (65–105 words) about a turning point in your studies, job or travels. Use at least four idioms from this course: show a dilemma (être à la croisée des chemins / naviguer à vue), an original decision (changer de cap / sortir des sentiers battus), and reassurance (garder le cap / couper court à / avoir le vent en poupe).', 'Écrivez un courriel à un ami (65–105 mots) à propos d’un tournant dans vos études, votre travail ou vos voyages. Intégrez au moins quatre expressions du cours (à la croisée des chemins, changer de cap, sortir des sentiers battus, garder le cap, avoir le vent en poupe, etc.).'),
        65,
        105,
        [
          b('Describe a turning point using à la croisée des chemins or naviguer à vue', 'Décrire un tournant avec à la croisée des chemins ou naviguer à vue'),
          b('Include an active change such as changer de cap or sortir des sentiers battus', 'Mentionner un choix actif (changer de cap, sortir des sentiers battus, larguer les amarres)'),
          b('Use at least four road/sea expressions accurately in B1 French', 'Utiliser au moins quatre expressions avec justesse et cohérence'),
        ],
        'Salut Thomas,\n\nCes derniers mois, j’étais vraiment à la croisée des chemins : mon ancien poste ne me motivait plus et j’avais l’impression de naviguer à vue. J’ai donc décidé de changer de cap et de sortir des sentiers battus en rejoignant une petite coopérative à Nantes. Les débuts demandent de garder le cap, mais le secteur a le vent en poupe et je sais enfin que je ne fais pas fausse route. On en parle bientôt !',
      ),
    ],
    [
      b('Sortir des sentiers battus = innovate off the beaten track; faire fausse route = take the wrong approach.', 'Sortir des sentiers battus = innover hors des habitudes ; faire fausse route = se tromper de voie.'),
      b('Être à la croisée des chemins = stand at a decisive turning point.', 'Être à la croisée des chemins = se trouver devant un choix majeur.'),
      b('Couper court à + noun = put an immediate stop to (rumours, criticism, debate).', 'Couper court à + nom = arrêter net une rumeur, une critique ou un débat.'),
    ],
    [
      ['sortir des sentiers battus', b('to go off the beaten track', 'sortir des habitudes convenues')],
      ['faire fausse route', b('to be on the wrong track', 'commettre une erreur d’orientation')],
      ['être à la croisée des chemins', b('to be at a crossroads', 'devoir choisir une voie décisive')],
      ['prendre un raccourci', b('to take a shortcut', 'passer par un trajet ou résumé plus court')],
      ['couper court à', b('to cut short', 'mettre fin net à quelque chose')],
    ],
  ),
];

export default lessons;
