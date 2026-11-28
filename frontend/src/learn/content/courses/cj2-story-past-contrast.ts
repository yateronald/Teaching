import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dlg, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Every lively anecdote in French relies on a crisp dance between the imparfait and the passé composé. In this B1 clinic, you will turn flat sentences into vivid stories—setting the scene, interrupting with sudden events, chaining finished actions, and handling verbs whose meaning shifts across tenses.',
    'Tout récit vivant en français repose sur un équilibre précis entre l’imparfait et le passé composé. Dans cet atelier B1, vous apprendrez à poser le décor, déclencher l’imprévu, enchaîner les actions achevées et maîtriser les verbes qui changent de sens selon le temps.',
  ),
  outcomes: [
    b('Separate background atmosphere and habits (imparfait) from sudden events (passé composé)', 'Distinguer le décor et les habitudes (imparfait) des événements soudains (passé composé)'),
    b('Chain completed actions and express bounded durations accurately with passé composé', 'Enchaîner des actions achevées et exprimer des durées limitées au passé composé'),
    b('Control verbs that change nuance between tenses: savoir, connaître, avoir, pouvoir, devoir', 'Maîtriser les nuances de sens de savoir, connaître, avoir, pouvoir et devoir au passé'),
    b('Tell a cohesive, engaging B1 anecdote combining setting, climax, and reaction', 'Raconter une anecdote B1 fluide mêlant décor, rebondissement et réaction'),
  ],
};

const C = 'cj2-story-past-contrast';
const IMP = b('imparfait', 'imparfait');
const PC = b('passé composé', 'passé composé');

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['scene-setting-vs-trigger', 'decor-et-declencheur-du-recit'],
    b('Scene-setting vs sudden triggers', 'Poser le décor et déclencher l’action'),
    b('Paint the backdrop in the imparfait, then drop in the unexpected event in the passé composé.', 'Installer l’atmosphère à l’imparfait puis faire surgir l’événement au passé composé.'),
    [
      b('Describe weather, places, moods, and ongoing actions with the imparfait', 'Décrire la météo, les lieux, l’humeur et les actions en cours à l’imparfait'),
      b('Introduce interrupting events with soudain, tout à coup, and quand + passé composé', 'Introduire un événement déclencheur avec soudain, tout à coup et quand + passé composé'),
      b('Switch cleanly between imparfait and passé composé within the same sentence', 'Alterner avec précision imparfait et passé composé dans une même phrase'),
    ],
    13,
    [
      card(
        b('The camera vs the action', 'La caméra et l’événement'),
        b(
          'Imagine filming a scene: **l’imparfait** is the wide camera shot—what was already going on, how things looked, what the weather or mood was like (**il faisait nuit, je marchais, les rues étaient calmes**). **Le passé composé** is the sudden cut that moves the plot forward (**soudain, mon téléphone a sonné**).',
          'Imaginez un film : l’**imparfait** est le plan d’ensemble — ce qui durait déjà, l’ambiance, la météo ou l’action en cours (**il faisait nuit, je marchais, les rues étaient calmes**). Le **passé composé** est l’événement qui fait avancer l’histoire (**soudain, mon téléphone a sonné**).',
        ),
        {
          table: {
            head: [b('Role in the story', 'Rôle dans le récit'), b('Tense', 'Temps'), b('Example', 'Exemple')],
            rows: [
              [b('Weather, time, setting', 'Météo, heure, décor'), b('Imparfait', 'Imparfait'), 'Il pleuvait fort et il était minuit.'],
              [b('Ongoing action', 'Action en cours'), b('Imparfait', 'Imparfait'), 'Je préparais le dîner quand…'],
              [b('Sudden interruption', 'Interruption soudaine'), b('Passé composé', 'Passé composé'), '… quelqu’un a frappé à la porte.'],
              [b('Emotional state', 'État ou sentiment'), b('Imparfait', 'Imparfait'), 'Tout le monde semblait fatigué.'],
            ],
          },
          ex: [
            ['Nous traversions le pont quand un orage a éclaté.', 'We were crossing the bridge when a storm broke out.'],
            ['La salle était pleine, mais personne ne parlait encore.', 'The room was full, yet nobody was speaking yet.'],
          ],
        },
      ),
      tip(
        b('Signal words that guide your choice', 'Les indices qui orientent le choix'),
        b(
          'Words like **pendant que** (while), **d’habitude**, and **encore** often anchor the **imparfait** background. Connectors like **soudain**, **tout à coup**, **à ce moment-là**, and **brusquement** nearly always launch the **passé composé**.',
          'Les expressions comme **pendant que**, **d’habitude** et **encore** ancrent souvent le décor à l’**imparfait**. À l’inverse, **soudain**, **tout à coup**, **à ce moment-là** et **brusquement** déclenchent presque toujours le **passé composé**.',
        ),
      ),
      flash(
        b('Storytelling connectors', 'Connecteurs du récit'),
        [
          ['pendant que je dormais', b('while I was sleeping', 'action en arrière-plan à l’imparfait')],
          ['tout à coup', b('all of a sudden', 'déclencheur d’une action brève')],
          ['à ce moment-là', b('at that moment', 'point précis du récit')],
          ['comme il pleuvait', b('as it was raining', 'cause de contexte à l’imparfait')],
          ['dès que le feu est passé au vert', b('as soon as the light turned green', 'événement déclencheur au passé composé')],
        ],
      ),
      conj(
        'prendre',
        IMP,
        [
          ['je', 'prenais'],
          ['tu', 'prenais'],
          ['il / elle', 'prenait'],
          ['nous', 'prenions'],
          ['vous', 'preniez'],
          ['ils / elles', 'prenaient'],
        ],
        {
          given: [0, 3],
          explain: b('From nous prenons → stem pren- + imparfait endings (never double n in the imparfait!).', 'À partir de nous prenons → radical pren- + terminaisons de l’imparfait (un seul n !).'),
        },
      ),
      sort(
        b('Sort each clause into Backdrop / ongoing (imparfait) or Sudden event (passé composé).', 'Classez chaque proposition : décor / action en cours (imparfait) ou événement soudain (passé composé).'),
        [b('Backdrop / ongoing (imparfait)', 'Décor / en cours (imparfait)'), b('Sudden event (passé composé)', 'Événement soudain (passé composé)')],
        [
          ['Le soleil brillait sur la place.', 0],
          ['Un chien a traversé la rue en courant.', 1],
          ['Je cherchais mes clés dans mon sac.', 0],
          ['L’alarme s’est déclenchée tout à coup.', 1],
          ['Les invités discutaient tranquillement.', 0],
          ['La lumière s’est éteinte d’un seul coup.', 1],
        ],
      ),
      mc(
        P.form,
        ['a sonné', 'sonnait', 'sonne', 'avait sonné'],
        {
          fr: 'Pendant que je prenais ma douche, mon téléphone ___ trois fois.',
          explain: b('Taking a shower is the ongoing backdrop (imparfait); the phone ringing three times is a completed interrupting event (passé composé).', 'La douche est l’action en cours (imparfait) ; le téléphone qui sonne trois fois est l’événement ponctuel (passé composé).'),
        },
      ),
      gap(
        P.complete,
        'Il ___ froid ce matin-là et je ___ un café chaud quand mon voisin ___ à ma fenêtre.',
        [['faisait'], ['buvais'], ['a tapé']],
        {
          choices: [
            ['faisait', 'a fait', 'fait'],
            ['buvais', 'ai bu', 'bois'],
            ['a tapé', 'tapait', 'tape'],
          ],
          explain: b('Weather and ongoing coffee drinking set the scene (imparfait); knocking on the window interrupts (passé composé).', 'La météo et l’action en cours posent le décor (imparfait) ; le voisin qui tape interrompt la scène (passé composé).'),
        },
      ),
      ord(
        P.order,
        'Nous roulions tranquillement quand un pneu a éclaté.',
        {
          tr: b('We were driving calmly when a tire blew out.', 'Nous roulions tranquillement quand un pneu a éclaté.'),
          extra: ['avons roulé'],
          explain: b('Ongoing driving (imparfait: roulions) interrupted by quand + passé composé (a éclaté).', 'Conduite en cours (imparfait : roulions) interrompue par quand + passé composé (a éclaté).'),
        },
      ),
      dlg(
        b('What happened on the commute?', 'Un trajet mouvementé'),
        b('Julien tells Sara why he arrived at the office soaked.', 'Julien raconte à Sara pourquoi il est arrivé trempé au bureau.'),
        [['Sara', 'f'], ['Julien', 'm']],
        [
          [0, 'Mais Julien, tu es complètement trempé ! Qu’est-ce qui s’est passé ?', b('Julien, you’re completely soaked! What happened?', 'Mais Julien, tu es complètement trempé ! Qu’est-ce qui s’est passé ?')],
          [1, {
            options: [
              'Quand je suis sorti de chez moi, il faisait beau, alors je n’ai pas pris de parapluie.',
              'Quand je sortais de chez moi, il a fait beau toute la journée.',
              'Quand je suis sorti, il pleut fort pendant que je prenais un parapluie.',
            ],
            explain: b('Leaving home = event (suis sorti); nice weather = scene (faisait beau); decision not to take an umbrella = action (n’ai pas pris).', 'Sortir = événement (suis sorti) ; beau temps = décor (faisait beau) ; décision = action (n’ai pas pris).'),
          }],
          [0, 'Et bien sûr, la pluie est tombée pendant que tu marchais vers le métro !', b('And of course, the rain fell while you were walking to the metro!', 'Et bien sûr, la pluie est tombée pendant que tu marchais vers le métro !')],
          [1, {
            options: [
              'Exactement ! En plus, j’avais les mains prises, donc je n’ai même pas pu courir.',
              'Exactement ! En plus, j’ai eu les mains prises toute la matinée pendant que je courais.',
              'Exactement ! En plus, je ne pouvais courir tout à coup.',
            ],
            explain: b('Hands full = state (j’avais); unable to run at that moment = result (je n’ai pas pu).', 'Les mains prises = état (j’avais) ; impossibilité de courir = résultat ponctuel (je n’ai pas pu).'),
          }],
        ],
      ),
    ],
    [
      b('Imparfait sets the scene (weather, mood, ongoing action); passé composé advances the plot.', 'L’imparfait pose le décor (météo, ambiance, action en cours) ; le passé composé fait avancer l’action.'),
      b('Connectors like soudain and tout à coup signal the passé composé.', 'Les marqueurs soudain et tout à coup appellent le passé composé.'),
      b('Combine both tenses in one sentence: Je dormais quand le réveil a sonné.', 'Combinez les deux temps : Je dormais quand le réveil a sonné.'),
    ],
    [
      ['tout à coup', b('all of a sudden', 'brusquement, sans prévenir')],
      ['pendant que', b('while', 'en même temps qu’une autre action')],
      ['éclater', b('to burst / break out', 'se déclencher violemment (orage, pneu)')],
      ['trempé(e)', b('soaked', 'complètement mouillé')],
      ['avoir les mains prises', b('to have one’s hands full', 'porter plusieurs choses en même temps')],
    ],
  ),

  lesson(
    C,
    2,
    ['chain-of-events-and-duration', 'enchainer-les-actions-et-la-duree'],
    b('Chaining actions & bounded time', 'Enchaîner les actions et borner la durée'),
    b('Use the passé composé for sequences and closed timeframes, and keep the imparfait for depuis.', 'Employer le passé composé pour les suites d’actions et durées fermées, et l’imparfait avec depuis.'),
    [
      b('Chain three or more completed actions naturally with the passé composé', 'Enchaîner plusieurs actions achevées au passé composé'),
      b('Use the passé composé for long but bounded durations (pendant trois ans, de 2018 à 2022)', 'Employer le passé composé pour une durée délimitée (pendant trois ans, de 2018 à 2022)'),
      b('Use the imparfait with depuis to show how long a situation had already been lasting', 'Utiliser l’imparfait avec depuis pour une durée déjà en cours'),
    ],
    13,
    [
      card(
        b('Sequence & closed duration take passé composé', 'Suite d’actions et durée délimitée'),
        b(
          'Two rules trip up many learners at B1. First, **a chain of events** uses the **passé composé** one after another: *Il est entré, il a posé son manteau et il a allumé la radio.* Second, **length does NOT decide the tense—boundaries do!** If a timeframe has a clear start or end (**pendant cinq ans**, **de midi à quatorze heures**, **trois fois**), use the **passé composé**.',
          'Deux règles piègent souvent au niveau B1. D’abord, **une suite d’actions** enchaîne les **passés composés** : *Il est entré, il a posé son manteau et il a allumé la radio.* Ensuite, **ce n’est pas la longueur qui décide du temps, mais la limite !** Avec une durée fermée (**pendant cinq ans**, **de midi à quatorze heures**, **trois fois**), employez le **passé composé**.',
        ),
        {
          table: {
            head: [b('Cue', 'Indice'), b('Tense', 'Temps'), b('Example', 'Exemple')],
            rows: [
              ['pendant deux heures', b('Passé composé', 'Passé composé'), 'J’ai attendu le train pendant deux heures.'],
              ['de 2019 à 2023', b('Passé composé', 'Passé composé'), 'Nous avons vécu à Nantes de 2019 à 2023.'],
              ['quatre fois', b('Passé composé', 'Passé composé'), 'Elle a relu le contrat quatre fois.'],
              ['depuis vingt minutes (+ quand)', b('Imparfait', 'Imparfait'), 'J’attendais depuis vingt minutes quand il est arrivé.'],
            ],
          },
          ex: [
            ['Elle a pris ses clés, a fermé la porte et a descendu les marches deux à deux.', 'She grabbed her keys, closed the door, and ran down the stairs two at a time.'],
            ['Il habitait à Lyon depuis six mois quand il a trouvé ce poste.', 'He had been living in Lyon for six months when he found this job.'],
          ],
        },
      ),
      trap(
        b('Long does not mean imparfait!', 'Une action longue n’est pas toujours à l’imparfait !'),
        b(
          'Even if an event lasted ten years, **pendant dix ans** treats it as one closed block: **J’ai étudié le violon pendant dix ans.** Use the **imparfait** only when you step inside an open past period without framing its end, or after **depuis**: **À cette époque, j’étudiais le violon.**',
          'Même si une période a duré dix ans, **pendant dix ans** la ferme comme un bloc : **J’ai étudié le violon pendant dix ans.** Gardez l’**imparfait** pour une époque ouverte sans bornes, ou après **depuis** : **À cette époque, j’étudiais le violon.**',
        ),
      ),
      conj(
        'voir',
        PC,
        [
          ['j’', 'ai vu'],
          ['tu', 'as vu'],
          ['il / elle', 'a vu'],
          ['nous', 'avons vu'],
          ['vous', 'avez vu'],
          ['ils / elles', 'ont vu'],
        ],
        {
          given: [0],
          explain: b('Voir uses avoir + past participle vu (without e or s at the end).', 'Voir prend avoir + participe passé vu.'),
        },
      ),
      pairs(
        P.match,
        [
          ['pendant trois ans', b('for three years (closed period → PC)', 'durée délimitée → passé composé')],
          ['depuis trois ans', b('for three years already (ongoing → imparfait)', 'durée en cours → imparfait')],
          ['d’abord… puis… ensuite…', b('first… then… next… (chain → PC)', 'succession d’actions → passé composé')],
          ['à cette époque-là', b('back in those days (open era → imparfait)', 'cadre ouvert → imparfait')],
          ['à deux reprises', b('twice / on two occasions (counted → PC)', 'nombre précis → passé composé')],
        ],
      ),
      sort(
        b('Sort by tense: Passé composé (bounded / sequence) or Imparfait (open duration with depuis / frame).', 'Classez : passé composé (durée bornée / suite) ou imparfait (depuis / cadre ouvert).'),
        [b('Passé composé', 'Passé composé'), b('Imparfait', 'Imparfait')],
        [
          ['J’ai travaillé dans cette librairie de 2020 à 2022.', 0],
          ['Je travaillais là-bas depuis deux ans quand elle a fermé.', 1],
          ['Nous avons visité trois musées en une journée.', 0],
          ['À l’époque, nous marchions souvent le long du canal.', 1],
          ['Il a ouvert le colis, a lu la carte et a souri.', 0],
          ['Il pleuvait depuis le matin sans s’arrêter.', 1],
        ],
      ),
      mc(
        P.form,
        ['a habité', 'habitait', 'habite', 'habitera'],
        {
          fr: 'Ma sœur ___ à Montréal pendant quatre ans, puis elle est rentrée en France.',
          explain: b('Pendant quatre ans gives a closed timeframe followed by a next event → passé composé (a habité).', 'Pendant quatre ans borne la durée avant l’étape suivante → passé composé (a habité).'),
        },
      ),
      gap(
        P.complete,
        'Ce soir-là, Léa ___ depuis une demi-heure devant le cinéma ; soudain, elle ___ son manteau et ___ chez elle.',
        [['attendait'], ['a enfilé'], ['est rentrée']],
        {
          choices: [
            ['attendait', 'a attendu', 'attend'],
            ['a enfilé', 'enfilait', 'enfile'],
            ['est rentrée', 'rentrait', 'a rentré'],
          ],
          explain: b('Ongoing duration with depuis (attendait) + two sequential actions (a enfilé, est rentrée).', 'Action déjà en cours avec depuis (attendait) + deux actions qui s’enchaînent (a enfilé, est rentrée).'),
        },
      ),
      ord(
        P.order,
        'J’attendais depuis dix minutes quand le bus est enfin arrivé.',
        {
          tr: b('I had been waiting for ten minutes when the bus finally arrived.', 'J’attendais depuis dix minutes quand le bus est enfin arrivé.'),
          extra: ['ai attendu'],
          explain: b('Ongoing wait before interruption uses imparfait + depuis; arrival uses passé composé.', 'Attente en cours avec depuis (imparfait) puis arrivée ponctuelle (passé composé).'),
        },
      ),
      dlg(
        b('A chaotic dinner party', 'Un dîner plein de rebondissements'),
        b('Manon tells Lucas how her evening with friends unfolded.', 'Manon raconte à Lucas comment s’est passée sa soirée entre amis.'),
        [['Lucas', 'm'], ['Manon', 'f']],
        [
          [0, 'Alors, ce dîner chez Paul hier soir, comment ça s’est passé ?', b('So, how did dinner at Paul’s go last night?', 'Alors, ce dîner chez Paul hier soir, comment ça s’est passé ?')],
          [1, {
            options: [
              'On cuisinait depuis une heure quand le four est tombé en panne !',
              'On a cuisiné pendant une heure quand le four tombait en panne !',
              'On cuisine depuis une heure quand le four est tombé en panne !',
            ],
            explain: b('Action already in progress (cuisinait depuis) interrupted by sudden failure (est tombé).', 'Action déjà en cours avec depuis (cuisinait) interrompue par la panne (est tombé).'),
          }],
          [0, 'Oh non ! Et qu’est-ce que vous avez fait ?', b('Oh no! And what did you do?', 'Oh non ! Et qu’est-ce que vous avez fait ?')],
          [1, {
            options: [
              'Paul a gardé son calme, il a commandé des pizzas et on a ri toute la soirée.',
              'Paul gardait son calme, il commandait des pizzas et on riait une fois.',
              'Paul a gardé son calme, puis il commandera des pizzas.',
            ],
            explain: b('A lively chain of completed actions + closed evening duration takes the passé composé.', 'Une suite d’actions achevées et une durée délimitée (toute la soirée) prennent le passé composé.'),
          }],
        ],
      ),
    ],
    [
      b('A sequence of events uses consecutive passé composé verbs (a ouvert, a lu, a souri).', 'Une suite d’événements enchaîne les passés composés (a ouvert, a lu, a souri).'),
      b('Closed durations (pendant + time, de X à Y, trois fois) take the passé composé.', 'Les durées délimitées (pendant…, de… à…, trois fois) prennent le passé composé.'),
      b('An ongoing situation up to a past moment uses imparfait + depuis.', 'Une situation déjà en cours jusqu’à un moment du passé prend l’imparfait + depuis.'),
    ],
    [
      ['pendant (+ durée)', b('for (a bounded duration)', 'durée délimitée dans le temps')],
      ['depuis (+ durée)', b('for / since (still ongoing at that point)', 'durée déjà en cours à ce moment-là')],
      ['à deux reprises', b('twice / on two occasions', 'deux fois précisément')],
      ['enfiler un manteau', b('to slip on a coat', 'mettre rapidement un manteau')],
      ['garder son calme', b('to stay calm', 'rester serein face à un problème')],
    ],
  ),

  lesson(
    C,
    3,
    ['verbs-that-shift-meaning', 'verbes-qui-changent-de-sens'],
    b('Verbs that shift meaning & full anecdote', 'Verbes à nuance et récit complet'),
    b('Master meaning changes in savoir, connaître, avoir, and pouvoir, then write a polished story.', 'Maîtriser les nuances de savoir, connaître, avoir et pouvoir, puis rédiger un récit complet.'),
    [
      b('Spot how savoir, connaître, avoir, and pouvoir change sense between imparfait and passé composé', 'Repérer les changements de sens de savoir, connaître, avoir et pouvoir selon le temps'),
      b('Balance backdrop, events, and inner reactions like a B1 storyteller', 'Équilibrer décor, péripéties et réactions personnelles dans un récit B1'),
      b('Write a cohesive short anecdote with clear temporal markers', 'Rédiger une anecdote cohérente avec des connecteurs temporels justes'),
    ],
    13,
    [
      card(
        b('Same verb, sharper meaning in the passé composé', 'Même verbe, sens plus précis au passé composé'),
        b(
          'Some verbs express a **continuous state** in the imparfait, while their **passé composé** focuses on the **starting point or concrete outcome**: **connaître** (to know vs to meet for the first time), **avoir** (to possess/feel vs to receive/experience), **savoir** (to know vs to find out), **pouvoir** (general ability vs succeeding).',
          'Certains verbes expriment un **état continu** à l’imparfait, alors que leur **passé composé** désigne le **point de départ ou l’aboutissement** : **connaître** (savoir vs rencontrer), **avoir** (posséder vs recevoir/subir), **savoir** (être au courant vs apprendre), **pouvoir** (capacité vs réussite ponctuelle).',
        ),
        {
          table: {
            head: [b('Verb', 'Verbe'), b('Imparfait (state)', 'Imparfait (état)'), b('Passé composé (event / onset)', 'Passé composé (événement / début)')],
            rows: [
              ['connaître', b('je le connaissais bien (knew him)', 'je le connaissais bien'), b('je l’ai connu à Lyon (met him)', 'je l’ai connu à Lyon (rencontre)')],
              ['avoir', b('j’avais peur / un vélo (had)', 'j’avais peur / un vélo'), b('j’ai eu peur / un cadeau (got scared / received)', 'j’ai eu peur / un cadeau (soudain / reçu)')],
              ['savoir', b('je savais la réponse (knew)', 'je savais la réponse'), b('j’ai su la nouvelle (found out)', 'j’ai su la nouvelle (découverte)')],
              ['vouloir', b('je voulais partir (wanted)', 'je voulais partir'), b('j’ai voulu essayer (tried / insisted)', 'j’ai voulu essayer (tentative)')],
            ],
          },
          ex: [
            ['J’ai connu ma meilleure amie à l’université, mais je connaissais déjà son frère.', 'I met my best friend at university, though I already knew her brother.'],
            ['Quand la porte a claqué, j’ai vraiment eu peur !', 'When the door slammed, I really got scared!'],
          ],
        },
      ),
      exam(
        b('DELF B1 storytelling gold rule', 'Astuce clé pour le récit DELF B1'),
        b(
          'Examiners look for **contrast**, not just one past tense. In any anecdote, weave together at least three threads: **1) le décor** (*il faisait…*, *j’étais…*), **2) les actions** (*j’ai ouvert…*, *je suis allé…*), and **3) votre réaction** (*j’ai eu peur*, *j’étais ravi(e)*).',
          'Au niveau B1, les examinateurs attendent de la **nuance**, pas un seul temps du passé. Dans tout récit, tissez ensemble trois fils : **1) le décor** (*il faisait…*, *j’étais…*), **2) les péripéties** (*j’ai ouvert…*, *je suis allé…*) et **3) votre ressenti** (*j’ai eu peur*, *j’étais ravi(e)*).',
        ),
      ),
      flash(
        b('Meaning shifts in action', 'Changements de sens en contexte'),
        [
          ['j’ai connu Claire en 2021', b('I met Claire in 2021', 'première rencontre avec Claire')],
          ['je connaissais déjà le quartier', b('I already knew the neighbourhood', 'familiarité déjà existante')],
          ['j’ai eu une bonne surprise', b('I got a pleasant surprise', 'événement reçu sur le moment')],
          ['j’avais une grande valise', b('I had a big suitcase', 'description matérielle de départ')],
          ['j’ai voulu ouvrir la fenêtre', b('I tried to open the window', 'tentative concrète')],
        ],
      ),
      pairs(
        P.match,
        [
          ['j’ai eu peur', b('I got scared (sudden fright)', 'frayeur soudaine à un instant précis')],
          ['j’avais peur du noir', b('I was afraid of the dark (habit/state)', 'crainte durable')],
          ['nous avons connu le directeur', b('we met the director', 'première rencontre')],
          ['nous connaissions le chemin', b('we knew the way', 'connaissance préalable')],
          ['ils ont su la vérité', b('they found out the truth', 'découverte soudaine')],
        ],
      ),
      mc(
        P.best,
        [
          'ai connu',
          'connaissais',
          'savais',
          'ai su',
        ],
        {
          fr: 'C’est pendant mon stage à Bordeaux que j’___ mon associé actuel.',
          explain: b('Meeting someone for the first time at a specific moment takes j’ai connu.', 'Faire la connaissance de quelqu’un à un moment précis demande le passé composé : j’ai connu.'),
        },
      ),
      gap(
        P.complete,
        'Ce jour-là, il ___ très chaud et nous ___ soif. Heureusement, nous ___ une fontaine sur la place et nous ___ de l’eau fraîche.',
        [['faisait'], ['avions'], ['avons vu'], ['avons eu']],
        {
          choices: [
            ['faisait', 'a fait', 'fait'],
            ['avions', 'avons eu', 'avons'],
            ['avons vu', 'voyions', 'voyons'],
            ['avons eu', 'avions', 'eu'],
          ],
          explain: b('Heat & thirst set the scene (faisait, avions); spotting the fountain & getting water move the story (avons vu, avons eu).', 'La chaleur et la soif décrivent l’état (faisait, avions) ; voir la fontaine et obtenir de l’eau sont des événements (avons vu, avons eu).'),
        },
      ),
      ord(
        P.order,
        'J’ai voulu payer par carte mais la machine ne marchait plus.',
        {
          tr: b('I tried to pay by card, but the machine was no longer working.', 'J’ai voulu payer par carte mais la machine ne marchait plus.'),
          extra: ['voulais'],
          explain: b('Specific attempt (j’ai voulu) + ongoing malfunction (ne marchait plus).', 'Tentative précise (j’ai voulu) + état de panne (ne marchait plus).'),
        },
      ),
      dlg(
        b('A forgotten passport at the station', 'Un passeport oublié à la gare'),
        b('Élodie tells Théo how she nearly missed her Eurostar.', 'Élodie raconte à Théo comment elle a failli rater son train.'),
        [['Théo', 'm'], ['Élodie', 'f']],
        [
          [0, 'Tu as réussi à avoir ton train finalement ?', b('Did you manage to catch your train in the end?', 'Tu as réussi à avoir ton train finalement ?')],
          [1, {
            options: [
              'Oui, mais j’ai eu tellement peur quand j’ai vu que mon passeport n’était pas dans mon sac !',
              'Oui, mais j’avais tellement peur une seconde quand je voyais mon passeport.',
              'Oui, mais je connaissais mon passeport dans mon sac.',
            ],
            explain: b('Sudden fright + spotting the issue take passé composé (j’ai eu peur, j’ai vu); absence in the bag is a state (n’était pas).', 'Frayeur soudaine et constat prennent le passé composé (j’ai eu, j’ai vu) ; la situation du passeport prend l’imparfait (n’était pas).'),
          }],
          [0, 'Et où était-il ?', b('And where was it?', 'Et où était-il ?')],
          [1, {
            options: [
              'Il était resté sur mon bureau, mais mon colocataire savait où je rangeais mes papiers et il me l’a apporté en vélo !',
              'Il restait sur mon bureau quand mon colocataire a connu mes papiers.',
              'Il était sur mon bureau et il m’a su où je le rangeais.',
            ],
            explain: b('Continuous knowledge (savait, rangeais) vs rescue action (a apporté).', 'Connaissance préalable (savait, rangeais) suivie de l’action décisive (a apporté).'),
          }],
        ],
      ),
      write(
        b('Write a lively travel or daily surprise', 'Racontez une surprise de voyage ou du quotidien'),
        b('Write 45 to 80 words telling a short true or invented anecdote. Set the background in the imparfait (weather, what you were doing), introduce a sudden event in the passé composé, and end with how you reacted.', 'Écrivez 45 à 80 mots pour raconter une courte anecdote réelle ou imaginée. Posez le décor à l’imparfait (météo, action en cours), introduisez un imprévu au passé composé et concluez par votre réaction.'),
        45,
        80,
        [
          b('Include at least two imparfait verbs for the background scene', 'Inclure au moins deux verbes à l’imparfait pour le décor'),
          b('Include at least three passé composé verbs for the events', 'Inclure au moins trois verbes au passé composé pour les actions'),
          b('Use a clear time trigger such as soudain, quand, or tout à coup', 'Utiliser un marqueur temporel clair comme soudain, quand ou tout à coup'),
        ],
        'Samedi dernier, il faisait doux et je me promenais tranquillement le long du Rhône avec mon appareil photo. Tout à coup, j’ai entendu un musicien de rue qui jouait une mélodie magnifique. Je me suis arrêté pour l’écouter et j’ai connu un couple de voyageurs très sympathiques. Nous avons discuté pendant une heure au soleil et j’ai passé une après-midi inoubliable.',
        {
          phrases: ['Tout à coup', 'il faisait', 'pendant une heure'],
        },
      ),
    ],
    [
      b('j’ai connu = I met; je connaissais = I knew.', 'j’ai connu = j’ai rencontré ; je connaissais = je savais qui c’était.'),
      b('j’ai eu peur = I got scared; j’avais peur = I was afraid.', 'j’ai eu peur = frayeur soudaine ; j’avais peur = crainte durable.'),
      b('Great stories weave backdrop (imparfait), events (passé composé), and reactions together.', 'Un bon récit mêle décor (imparfait), péripéties (passé composé) et réactions.'),
    ],
    [
      ['j’ai connu', b('I met (for the first time)', 'j’ai fait la connaissance de')],
      ['j’ai eu peur', b('I got scared', 'j’ai ressenti une frayeur soudaine')],
      ['j’ai voulu', b('I tried / insisted', 'j’ai fait une tentative décidée')],
      ['claquer', b('to slam', 'se fermer bruyamment')],
      ['un colocataire', b('a roommate / flatmate', 'personne qui partage un logement')],
    ],
  ),
];

export default lessons;
