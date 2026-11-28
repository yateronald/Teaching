import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Mettre and prendre appear in French kitchens, cafés, commutes and schedules all day long. Learn why setting the table is mettre la table, why taking a shower or a drink uses prendre, and how mettre du temps differs completely from prendre son temps.',
    'Mettre et prendre rythment repas, transports, pauses café et emploi du temps. Apprenez à dire mettre la table, mettre du temps, prendre une douche, prendre un verre et ne plus jamais confondre mettre du temps et prendre son temps !',
  ),
  outcomes: [
    b('Use mettre la table, mettre un manteau, mettre du temps and se mettre à', 'Employer mettre la table, mettre un vêtement, mettre du temps et se mettre à'),
    b('Use prendre son temps, prendre un verre, prendre une douche and prendre le train', 'Utiliser prendre son temps, prendre un verre, prendre une douche et prendre le train'),
    b('Distinguish mettre du temps (take long) from prendre son temps (take one’s time)', 'Distinguer mettre du temps (durer) et prendre son temps (aller sans se presser)'),
    b('Write a natural A1 note describing evening plans at home', 'Rédiger un court message A1 sur une soirée tranquille à la maison'),
  ],
};

const C = 'ex2-mettre-prendre';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['mettre-home-and-time', 'mettre-maison-et-temps'],
    b('Clothes, tables & time with mettre', 'Vêtements, table et durée avec mettre'),
    b('Set the table, put on a coat, tidy up and talk about how long things take with mettre.', 'Mettre la table, mettre un manteau, mettre de l’ordre et dire combien de temps cela prend.'),
    [
      b('Conjugate mettre accurately in the present tense', 'Conjuguer mettre au présent sans erreur'),
      b('Use mettre la table, mettre un vêtement and mettre de l’ordre', 'Employer mettre la table, mettre un manteau et mettre de l’ordre'),
      b('Express duration with mettre + time (mettre dix minutes à)', 'Indiquer une durée avec mettre + temps + à + infinitif'),
    ],
    13,
    [
      card(
        b('Everyday actions with mettre', 'Les gestes du quotidien avec mettre'),
        b(
          '**Mettre** literally means *to put / place*, and builds five high-frequency A1 phrases: **mettre la table** (to set the table), **mettre un manteau / des chaussures** (to put on clothes or shoes), **mettre de l’ordre** (to tidy up), **mettre du temps (à)** (to take a long time to), and **se mettre à + infinitive** (to start doing something).',
          '**Mettre** forme cinq expressions essentielles dès le niveau A1 : **mettre la table**, **mettre un manteau / des lunettes** (enfiler), **mettre de l’ordre** (ranger), **mettre du temps à** (prendre du temps pour faire) et **se mettre à + infinitif** (commencer à faire).',
        ),
        {
          table: {
            head: [b('Expression', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['mettre la table', b('to set the table', 'placer assiettes et couverts avant le repas')],
              ['mettre un pull / un manteau', b('to put on a sweater / coat', 'enfiler un vêtement')],
              ['mettre de l’ordre', b('to tidy up', 'ranger une pièce ou un bureau')],
              ['mettre du temps à', b('to take time to', 'avoir besoin de minutes ou d’heures')],
              ['se mettre à + inf.', b('to start doing', 'commencer une activité')],
            ],
          },
          ex: [
            ['Les enfants mettent la table pendant que je cuisine.', 'The children are setting the table while I cook.'],
            ['Je mets vingt minutes à venir à pied.', 'It takes me twenty minutes to walk here.'],
            ['Il pleut ! Mets ton manteau avant de sortir.', 'It is raining! Put your coat on before going out.'],
          ],
        },
      ),
      tip(
        b('Mettre + time + à + infinitive', 'Mettre + durée + à + verbe'),
        b(
          'In English you say *“It takes me 15 minutes to…”*, while French makes the person the subject: **Je mets quinze minutes à préparer le dîner** or **Combien de temps tu mets pour aller au travail ?** (both **à** and **pour** work in everyday speech!).',
          'En français, la personne est sujet : **Je mets quinze minutes à préparer le dîner** ou **Combien de temps tu mets pour venir ?** (les deux prépositions **à** et **pour** sont courantes à l’oral).',
        ),
      ),
      conj(
        'mettre',
        b('présent', 'présent'),
        [
          ['je', 'mets'],
          ['tu', 'mets'],
          ['il / elle', 'met'],
          ['nous', 'mettons'],
          ['vous', 'mettez'],
          ['ils / elles', 'mettent'],
        ],
        {
          given: [0, 3],
          explain: b('Singular forms drop one t (mets, mets, met); plural forms keep double tt (mettons, mettez, mettent).', 'Un seul t au singulier (mets, mets, met), deux t au pluriel (mettons, mettez, mettent).'),
        },
      ),
      flash(
        b('Everyday mettre', 'Mettre au quotidien'),
        [
          ['mettre la table', b('to set the table', 'poser assiettes, verres et couverts')],
          ['mettre un manteau', b('to put on a coat', 'enfiler un vêtement')],
          ['mettre de l’ordre', b('to tidy up', 'ranger ses affaires')],
          ['mettre du temps à', b('to take time to', 'durer un certain temps')],
          ['se mettre à', b('to start / begin to', 'commencer une action')],
        ],
      ),
      mc(
        P.best,
        [
          'mets la table',
          'prends la table',
          'fais la table',
          'donnes la table',
        ],
        {
          fr: 'Le dîner est presque prêt : tu ___ pour quatre personnes, s’il te plaît ?',
          explain: b('Setting plates and glasses for a meal is always mettre la table.', 'Pour préparer assiettes et couverts avant le repas, on dit toujours mettre la table.'),
        },
      ),
      gap(
        P.complete,
        'Il fait froid ! Tu ___ ton écharpe, puis nous ___ trente minutes à marcher jusqu’au parc.',
        [['mets'], ['mettons']],
        {
          choices: [
            ['mets', 'mettez', 'mettent'],
            ['mettons', 'met', 'mets'],
          ],
          explain: b('Tu mets (2nd singular); nous mettons (1st plural with double t).', 'Tu mets ton écharpe ; nous mettons trente minutes.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Je mets la table.', b('I am setting the table.', 'Je pose les assiettes et les verres.')],
          ['Elle met son manteau.', b('She is putting on her coat.', 'Elle enfile son manteau.')],
          ['Nous mettons dix minutes.', b('It takes us ten minutes.', 'Nous avons besoin de dix minutes.')],
          ['Il met de l’ordre.', b('He is tidying up.', 'Il range sa chambre.')],
          ['Ils se mettent à travailler.', b('They start working.', 'Ils commencent leur travail.')],
        ],
      ),
      ord(
        P.order,
        'Nous mettons vingt minutes à préparer le petit déjeuner.',
        {
          tr: b('It takes us twenty minutes to make breakfast.', 'Nous mettons vingt minutes à préparer le petit déjeuner.'),
          extra: ['prenons'],
          explain: b('Subject (Nous) + mettons + duration + à + infinitive.', 'Sujet + mettons + durée + à + infinitif.'),
        },
      ),
    ],
    [
      b('Use mettre for clothing (mettre un pull), setting the table (mettre la table) and tidying (mettre de l’ordre).', 'Employez mettre pour s’habiller, mettre la table et mettre de l’ordre.'),
      b('Say « Je mets [durée] à + infinitif » to tell how long an action takes you.', 'Dites « Je mets [durée] à… » pour indiquer le temps nécessaire.'),
      b('Watch spelling: 1 t in je mets / tu mets / il met; 2 ts in nous mettons / vous mettez / ils mettent.', 'Un seul t au singulier (mets, met) et deux t au pluriel (mettons, mettez, mettent).'),
    ],
    [
      ['mettre la table', b('to set the table', 'préparer le couvert')],
      ['mettre du temps à', b('to take time to', 'avoir besoin de temps pour')],
      ['mettre de l’ordre', b('to tidy up', 'ranger')],
      ['se mettre à', b('to begin / start', 'commencer à')],
    ],
  ),

  lesson(
    C,
    2,
    ['prendre-daily-routines', 'prendre-routines-quotidiennes'],
    b('Drinks, showers & commutes with prendre', 'Boire un verre, prendre une douche et voyager avec prendre'),
    b('Master prendre un verre, prendre une douche, prendre le bus, prendre des photos and prendre son temps.', 'Employer prendre un verre, prendre une douche, prendre le train, prendre des photos et prendre son temps.'),
    [
      b('Conjugate prendre accurately in the present tense', 'Conjuguer prendre au présent sans erreur'),
      b('Use prendre (never faire or avoir) for showers, drinks, transit and photos', 'Employer prendre (jamais faire) pour douche, verre, transport et photo'),
      b('Distinguish prendre son temps (no rush) from everyday errands', 'Employer prendre son temps dans les situations de détente'),
    ],
    13,
    [
      card(
        b('Five essential A1 idioms with prendre', 'Cinq formules clés avec prendre'),
        b(
          'English uses *have* or *take*, while French relies on **prendre**: **prendre un verre / un café** (to grab a drink / coffee), **prendre une douche / un bain** (to take a shower / bath), **prendre le bus / le train / le métro** (to take transit), **prendre des photos** (to take photos), and **prendre son temps** (to take one’s time, go slowly without stress).',
          'En français, on utilise **prendre** pour de nombreux moments de la journée : **prendre un verre / un café**, **prendre une douche**, **prendre le bus / le train**, **prendre des photos** et **prendre son temps** (faire sans se presser).',
        ),
        {
          table: {
            head: [b('Expression', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['prendre son temps', b('to take one’s time', 'agir calmement sans se presser')],
              ['prendre un verre', b('to have / grab a drink', 'boire un verre avec des amis')],
              ['prendre une douche', b('to take a shower', 'se laver sous la douche')],
              ['prendre le train / bus', b('to take the train / bus', 'voyager en transport en commun')],
              ['prendre des photos', b('to take photos', 'photographier')],
            ],
          },
          ex: [
            ['On prend un verre après le travail ?', 'Shall we grab a drink after work?'],
            ['Le dimanche matin, je prends mon temps pour déjeuner.', 'On Sunday mornings, I take my time having breakfast.'],
          ],
        },
      ),
      trap(
        b('Never say « faire une douche » or « prendre un temps »!', 'Jamais « faire une douche » ni « prendre un temps » !'),
        b(
          'Watch out for two classic A1 traps: 1) Say **prendre une douche** and **prendre des photos**—never *faire une douche* or *faire des photos* when talking casually about snapping pictures; 2) Say **prendre son temps** (possessive: *mon, ton, son, notre, votre, leur* temps!), never *prendre du temps* when you mean “no rush”.',
          'Deux erreurs classiques : 1) On dit **prendre une douche**, jamais *faire une douche* ; 2) On dit **prendre son temps** avec le possessif (*je prends mon temps*, *tu prends ton temps*, *vous prenez votre temps*), pas *prendre un temps* !',
        ),
      ),
      conj(
        'prendre',
        b('présent', 'présent'),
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
          explain: b('Notice the d disappears in the plural: nous prenons, vous prenez, ils prennent (double n!).', 'Le d disparaît au pluriel : nous prenons, vous prenez, ils prennent (avec deux n).'),
        },
      ),
      flash(
        b('Daily habits with prendre', 'Habitudes avec prendre'),
        [
          ['prendre son temps', b('to take one’s time', 'ne pas se dépêcher')],
          ['prendre un verre', b('to have a drink', 'partager un verre ensemble')],
          ['prendre une douche', b('to take a shower', 'se laver sous la douche')],
          ['prendre le bus', b('to take the bus', 'utiliser le bus')],
          ['prendre des photos', b('to take pictures', 'faire des clichés')],
        ],
      ),
      mc(
        P.best,
        [
          'prends une douche',
          'fais une douche',
          'mets une douche',
          'suis une douche',
        ],
        {
          fr: 'Chaque matin avant le café, je ___ chaude.',
          explain: b('In French, you always prendre une douche (never faire or mettre).', 'En français, on dit toujours prendre une douche.'),
        },
      ),
      sort(
        b('Sort into Uses mettre or Uses prendre.', 'Classez : s’utilise avec mettre ou avec prendre.'),
        [b('With mettre', 'Avec mettre'), b('With prendre', 'Avec prendre')],
        [
          ['___ la table pour le dîner', 0],
          ['___ un verre en terrasse', 1],
          ['___ son manteau et ses gants', 0],
          ['___ le métro jusqu’à la gare', 1],
          ['___ une douche avant de sortir', 1],
        ],
      ),
      gap(
        P.complete,
        'Le samedi, nous ___ notre temps : nous ___ le tramway vers le centre et nous prenons un ___ au café.',
        [['prenons'], ['prenons'], ['verre']],
        {
          choices: [
            ['prenons', 'mettons', 'sommes'],
            ['prenons', 'prend', 'prennent'],
            ['verre', 'table', 'manteau'],
          ],
          explain: b('Nous prenons notre temps = we take our time; nous prenons le tramway; un verre au café.', 'Nous prenons notre temps (possessif notre), puis le tramway et un verre.'),
        },
      ),
      dlg(
        b('Sunday morning plans', 'Programme du dimanche matin'),
        b('Chloé asks her partner Hugo if he is in a hurry this Sunday morning.', 'Chloé demande à Hugo s’ils sont pressés ce dimanche matin.'),
        [['Chloé', 'f'], ['Hugo (vous)', 'm']],
        [
          [0, 'Bonjour ! Tu es pressé ce matin ou on a le temps ?', 'Morning! Are you in a hurry this morning or do we have time?'],
          [1, {
            options: [
              'Non, c’est dimanche ! Je prends ma douche, puis on prend notre temps pour le petit déjeuner.',
              'Oui, je fais ma douche et je mets un verre.',
              'Non, je mets mon temps pour déjeuner.',
            ],
            explain: b('Je prends ma douche + on prend notre temps uses both idioms with exact possessives.', 'Prendre une douche et prendre notre temps sont parfaitement naturels.'),
          }],
          [0, 'Parfait ! Et cet après-midi, on va au jardin botanique ?', 'Perfect! And this afternoon, shall we go to the botanical garden?'],
          [1, {
            options: [
              'Super idée ! On prend le tram à 14 h et je prends des photos des fleurs.',
              'Oui, on met le tram à 14 h.',
              'Oui, je fais le tram et je mets des photos.',
            ],
            explain: b('On prend le tram + je prends des photos covers transport and photography cleanly.', 'Prendre le tram et prendre des photos sont les tournures idiomatiques.'),
          }],
        ],
      ),
    ],
    [
      b('Use prendre for showers, drinks, transit and photos: prendre une douche, un verre, le bus, des photos.', 'Employez prendre pour douche, verre, transport et photo.'),
      b('Match the possessive in prendre son temps: je prends mon temps, nous prenons notre temps.', 'Accordez le possessif dans prendre son temps (mon, ton, son, notre…).'),
      b('Plural prendre drops d and doubles n for ils/elles: nous prenons, ils prennent.', 'Au pluriel, prendre perd le d et double le n à ils/elles prennent.'),
    ],
    [
      ['prendre son temps', b('to take one’s time', 'ne pas se presser')],
      ['prendre un verre', b('to have a drink', 'boire un verre')],
      ['prendre une douche', b('to take a shower', 'prendre sa douche')],
      ['prendre des photos', b('to take photos', 'photographier')],
    ],
  ),

  lesson(
    C,
    3,
    ['mettre-vs-prendre-in-action', 'mettre-et-prendre-au-quotidien'],
    b('Mettre du temps vs prendre son temps & daily life', 'Mettre du temps, prendre son temps et soins du quotidien'),
    b('Contrast duration with leisure and add four practical mettre/prendre expressions for daily errands.', 'Opposer durée et rythme calme, et ajouter quatre formules courantes avec mettre et prendre.'),
    [
      b('Contrast mettre du temps à (it takes long) with prendre son temps (not rushing)', 'Distinguer mettre du temps à (durer) et prendre son temps (ne pas se presser)'),
      b('Use prendre rendez-vous, prendre soin de, mettre la musique and mettre en marche', 'Employer prendre rendez-vous, prendre soin de, mettre la musique et mettre en marche'),
      b('Write a short A1 message describing your evening routine and weekend plans', 'Rédiger un court message A1 décrivant une soirée et un projet de week-end'),
    ],
    13,
    [
      card(
        b('Do not mix up mettre du temps & prendre son temps!', 'Mettre du temps vs prendre son temps'),
        b(
          '**Mettre du temps (à)** describes *how long* something takes—often longer than expected (*Le bus met du temps à arriver !*). **Prendre son temps** describes *calmly choosing* not to rush (*Prends ton temps, rien ne presse !*). Add four useful extras: **prendre rendez-vous** (book an appointment), **prendre soin de** (take care of), **mettre de la musique** (put music on), and **mettre en marche** (turn on a machine).',
          '**Mettre du temps (à)** indique qu’une action *prend beaucoup de temps* (*Ce train met du temps à arriver !*). **Prendre son temps** veut dire *aller tranquillement sans stress* (*Prends ton temps !*). Ajoutez : **prendre rendez-vous**, **prendre soin de**, **mettre de la musique** et **mettre en marche** (allumer un appareil).',
        ),
        {
          ex: [
            ['La pizza met trente minutes à cuire.', 'The pizza takes thirty minutes to bake.'],
            ['Ne cours pas, prends ton temps !', 'Do not run, take your time!'],
            ['J’ai pris rendez-vous chez le dentiste pour mardi.', 'I made an appointment at the dentist for Tuesday.'],
          ],
        },
      ),
      tip(
        b('Mettre = turn on devices too!', 'Mettre = aussi allumer musique ou appareil !'),
        b(
          'In casual French, **mettre** means “turn on” for music, TV, heating or machines: **Tu mets de la musique ?** (Can you put on some music?), **Je mets la machine à café en marche** (I am turning the coffee maker on).',
          'À l’oral, **mettre** sert aussi à allumer : **Tu mets de la musique ?**, **Je mets la radio**, **Je mets le lave-vaisselle en marche**.',
        ),
      ),
      mc(
        b('Your friend is apologising for choosing slowly at the bakery. What friendly reply means “No rush, take your time!”?', 'Votre amie s’excuse de choisir lentement à la boulangerie. Que lui dites-vous gentiment ?'),
        [
          'Pas de problème, prends ton temps !',
          'Pas de problème, mets ton temps !',
          'Pas de problème, prends du temps à choisir !',
          'Pas de problème, mets la table !',
        ],
        {
          explain: b('Prends ton temps means take your time (no rush); mettre du temps means taking a long time.', 'Pour dire « ne te presse pas », on dit toujours prends ton temps !'),
        },
      ),
      pairs(
        P.match,
        [
          ['prendre rendez-vous', b('to book an appointment', 'fixer une heure chez le médecin ou coiffeur')],
          ['prendre soin de', b('to take care of', 's’occuper avec attention de')],
          ['mettre de la musique', b('to put on music', 'lancer une chanson ou la radio')],
          ['mettre du temps à', b('to take a long time to', 'demander beaucoup de minutes')],
          ['prendre son temps', b('to take one’s time', 'ne pas se dépêcher')],
        ],
      ),
      gap(
        P.complete,
        'J’ai pris ___ chez le médecin à 16 h, mais le bus ___ du temps à arriver ! Heureusement, j’ai pris ___ temps de partir tôt.',
        [['rendez-vous'], ['met'], ['mon']],
        {
          choices: [
            ['rendez-vous', 'verre', 'douche'],
            ['met', 'prend', 'fait'],
            ['mon', 'son', 'leur'],
          ],
          explain: b('Prendre rendez-vous = make an appointment; le bus met du temps = takes long; prendre mon temps = take my time (with je).', 'Prendre rendez-vous, le bus met du temps, et avec je on accorde « mon » temps.'),
        },
      ),
      ord(
        P.order,
        'Tu peux mettre de la musique pendant que je mets la table ?',
        {
          tr: b('Can you put on some music while I set the table?', 'Tu peux mettre de la musique pendant que je mets la table ?'),
          extra: ['prends'],
          explain: b('Mettre de la musique and mettre la table both use mettre cleanly.', 'On emploie mettre pour la musique comme pour la table.'),
        },
      ),
      dlg(
        b('Getting ready to host friends', 'Préparer une soirée entre amis'),
        b('You and your friend Inès are getting the apartment ready before dinner guests arrive.', 'Avec votre amie Inès, vous préparez l’appartement avant l’arrivée des invités.'),
        [['Inès', 'f2'], ['Vous', 'm']],
        [
          [0, 'Les invités arrivent dans une demi-heure ! Tu fais quoi en premier ?', 'The guests arrive in half an hour! What are you doing first?'],
          [1, {
            options: [
              'Je mets un peu d’ordre dans le salon et je mets la table pendant que le plat cuit.',
              'Je prends la table et je prends de l’ordre.',
              'Je mets une douche et je prends la musique.',
            ],
            explain: b('Mettre de l’ordre (tidy) and mettre la table (set the table) both use mettre.', 'Mettre de l’ordre et mettre la table préparent la pièce pour les invités.'),
          }],
          [0, 'Super ! Moi je prends soin des plantes sur le balcon et je mets de la musique douce ?', 'Great! Shall I look after the plants on the balcony and put on soft music?'],
          [1, {
            options: [
              'Oui, excellente idée ! Prends ton temps, les pâtes mettent quinze minutes à cuire.',
              'Oui, mets ton temps, les pâtes prennent du temps à la table.',
              'Non, tu prends rendez-vous avec les pâtes.',
            ],
            explain: b('Prends ton temps (no rush) + mettent quinze minutes à cuire (baking time) contrasts both idioms perfectly.', 'Prends ton temps (rythme) et mettent quinze minutes (durée) contrastent les deux sens.'),
          }],
        ],
      ),
      write(
        b('Write an A1 note about your evening', 'Écrire un petit mot A1 sur votre soirée'),
        b('Write 3 sentences (25–45 words) to a friend using at least three mettre/prendre expressions: say what you do when you get home (e.g. take a shower, put on comfortable clothes, set the table, put on music) and invite them to grab a drink this weekend.', 'Écrivez 3 phrases (25–45 mots) à un ami avec au moins trois expressions avec mettre ou prendre : racontez votre soirée à la maison (douche, vêtements, table, musique) et proposez de prendre un verre ce week-end.'),
        25,
        45,
        [
          b('Include at least one mettre phrase (mettre la table, un pull, de la musique)', 'Inclure au moins une expression avec mettre'),
          b('Include at least two prendre phrases (prendre une douche, mon temps, un verre)', 'Inclure au moins deux expressions avec prendre'),
          b('Keep spelling and present-tense forms accurate', 'Respecter l’orthographe et les formes du présent'),
        ],
        'Ce soir, je rentre chez moi et je prends une douche chaude. Ensuite, je mets un pull confortable, je mets de la musique et je prends mon temps pour dîner. On prend un verre ensemble samedi ?',
      ),
    ],
    [
      b('Mettre du temps à = take a long time; prendre son temps = take your time without rushing.', 'Mettre du temps = durer longtemps ; prendre son temps = aller calmement.'),
      b('Use prendre rendez-vous (appointment) and prendre soin de (look after).', 'Utilisez prendre rendez-vous et prendre soin de.'),
      b('Use mettre for music and machines too: mettre de la musique, mettre en marche.', 'Mettre sert aussi à allumer : mettre de la musique, mettre en marche.'),
    ],
    [
      ['mettre du temps à', b('to take long to', 'nécessiter du temps')],
      ['prendre son temps', b('to take one’s time', 'ne pas se hâter')],
      ['prendre rendez-vous', b('to make an appointment', 'réserver un créneau')],
      ['prendre soin de', b('to take care of', 'veiller sur')],
    ],
  ),
];

export default lessons;
