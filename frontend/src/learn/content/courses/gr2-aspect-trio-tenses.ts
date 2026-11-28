import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Frame any moment in French with precision. Master the verbal aspect trio—venir de (recent past), être en train de (ongoing progressive), and aller + infinitive (imminent future)—in both the present and the past (imparfait).',
    'Situez n’importe quel instant avec précision en français. Maîtrisez le trio de l’aspect verbal — venir de (passé récent), être en train de (action en cours) et aller + infinitif (futur proche) — au présent comme dans un récit au passé.',
  ),
  outcomes: [
    b('Express recent past in both present (viens de) and past narratives (venait de)', 'Exprimer le passé récent au présent (viens de) et dans un récit au passé (venait de)'),
    b('Use être en train de for actions strictly in progress without overusing it like English -ing', 'Employer être en train de pour l’action en cours sans calquer le -ing anglais'),
    b('Contrast imminent future (va + inf.) with unfulfilled past plans (allait + inf.)', 'Opposer futur proche (va + inf.) et intention passée interrompue (allait + inf.)'),
    b('Combine all three aspect markers around a single reference point in B1 narratives', 'Articuler les trois aspects autour d’un même moment repère dans un récit B1'),
  ],
};

const C = 'gr2-aspect-trio-tenses';
const IMPARFAIT = b('imparfait', 'imparfait');

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['aspect-venir-de-recent-past', 'aspect-venir-de-passe-recent'],
    b('Venir de: “just did” & “had just done”', 'Venir de : passé récent au présent et au passé'),
    b('Place an action moments before now with viens de, or moments before a past event with venait de.', 'Situer un fait juste avant le présent avec viens de, ou juste avant un moment passé avec venait de.'),
    [
      b('Use venir de + infinitive in the present for “have just”', 'Employer venir de + infinitif au présent pour le passé récent'),
      b('Shift venir to the imparfait (venait de) in past storytelling for “had just”', 'Mettre venir à l’imparfait (venait de) au passé pour exprimer « venait tout juste de »'),
      b('Avoid translating English “just” literally with *j’ai juste fini', 'Éviter le calque *j’ai juste fini à la place de je viens de finir'),
    ],
    13,
    [
      card(
        b('Two timelines for venir de + infinitive', 'Deux repères pour venir de + infinitif'),
        b(
          '**venir de + infinitif** means an action happened **moments earlier**.\n\n• **Present reference**: **venir** in the **présent** (*Je viens de rentrer.* = I just got home.)\n• **Past narrative**: **venir** in the **imparfait** (*Il venait de partir quand je suis arrivé.* = He had just left when I arrived.)\n\nNever put *venir* in the passé composé for recent past: *Je suis venu de parler* means you physically travelled here from speaking!',
          '**venir de + infinitif** indique qu’une action vient tout juste de se terminer.\n\n• **Au présent** : **venir** au **présent** (*Je viens de rentrer.*)\n• **Dans un récit au passé** : **venir** à l’**imparfait** (*Il venait de partir quand je suis arrivé.*)\n\nN’employez jamais *venir* au passé composé pour cet aspect : *Je suis venu de…* évoquerait un déplacement physique !',
        ),
        {
          table: {
            head: [b('Reference point', 'Moment repère'), b('Form', 'Forme'), b('Example', 'Exemple')],
            rows: [
              [b('Now (présent)', 'Maintenant (présent)'), 'viens / vient de + inf.', 'Le train **vient de** partir.'],
              [b('Past moment (imparfait)', 'Moment passé (imparfait)'), 'venais / venait de + inf.', 'Le train **venait de** partir quand je suis arrivé.'],
            ],
          },
          ex: [
            ['Ne cherche plus tes lunettes : je viens de les poser sur ton bureau.', 'Stop looking for your glasses: I just put them on your desk.'],
            ['Nous venions de fermer la porte quand le téléphone a sonné.', 'We had just closed the door when the phone rang.'],
            ['Tu viens d’arriver à Nantes ?', 'Did you just arrive in Nantes?'],
          ],
        },
      ),
      trap(
        b('Skip *j’ai juste fait!', 'Oubliez *j’ai juste fait !'),
        b(
          'In French, **juste** means “fair” or “only / barely”. Saying *J’ai juste fini* sounds like “I barely finished” rather than “I finished a moment ago”. Use **Je viens de finir** (or **Je viens tout juste de finir** if you want extra emphasis!).',
          'En français, **juste** signifie plutôt « exact » ou « à peine ». Dire *J’ai juste fini* donne l’impression d’avoir fini de justesse. Pour le passé récent, dites **Je viens de finir** (ou **Je viens tout juste de finir** pour insister).',
        ),
      ),
      conj(
        'venir (pour venir de)',
        IMPARFAIT,
        [['je', 'venais'], ['tu', 'venais'], ['il / elle', 'venait'], ['nous', 'venions'], ['vous', 'veniez'], ['ils / elles', 'venaient']],
        { given: [0, 3], explain: b('Stem ven- + standard imparfait endings: -ais, -ais, -ait, -ions, -iez, -aient.', 'Radical ven- + terminaisons régulières de l’imparfait.') },
      ),
      mc(
        P.form,
        ['viens', 'venais', 'suis venu', 'vais'],
        {
          fr: 'Tu peux goûter la sauce, je ___ de l’éteindre à l’instant !',
          explain: b('“À l’instant” refers to right now, so use present tense viens de.', '« À l’instant » renvoie au moment présent : on emploie viens de.'),
        },
      ),
      mc(
        P.form,
        ['venait', 'vient', 'est venu', 'allait'],
        {
          fr: 'Quand nous sommes entrés dans la gare, le train ___ de partir : le quai était déjà vide.',
          explain: b('In a past narrative (“when we entered”), recent past shifts to imparfait: venait de.', 'Dans un récit au passé (« quand nous sommes entrés »), le passé récent passe à l’imparfait : venait de.'),
        },
      ),
      gap(
        P.complete,
        'Marc ne répond pas : il ___ de sortir du bureau. Hier aussi, il ___ d’éteindre son ordinateur quand le client a appelé.',
        [['vient'], ['venait']],
        {
          choices: [
            ['vient', 'venait', 'va'],
            ['venait', 'vient', 'est venu'],
          ],
          explain: b('Present observation uses vient de; past narrative (“hier… a appelé”) uses venait de.', 'Constat actuel = vient de ; récit passé = venait de.'),
        },
      ),
      ord(
        P.order,
        'Nous venions juste de dîner quand nos voisins ont sonné.',
        {
          tr: 'We had just finished dinner when our neighbours rang the bell.',
          extra: ['sommes', 'allions'],
          explain: b('Past “had just” takes imparfait venions + juste de + infinitive.', 'L’action tout juste antérieure à un fait passé prend l’imparfait venions + juste de.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Je viens d’arriver.', b('I just arrived (now).', 'Je suis arrivé il y a un instant.')],
          ['Il venait de finir.', b('He had just finished (then).', 'Il avait fini juste avant.')],
          ['Elle vient de m’appeler.', b('She just called me.', 'Elle m’a téléphoné à l’instant.')],
          ['Nous venions de partir.', b('We had just left.', 'Nous étions partis juste avant.')],
          ['Tu viens de comprendre ?', b('Did you just figure it out?', 'Tu saisis à l’instant ?')],
        ],
      ),
    ],
    [
      b('Use venir de (présent) + infinitive for “just did” relative to now.', 'Utilisez venir de au présent + infinitif pour un passé tout récent.'),
      b('Shift to venait de (imparfait) + infinitive in past stories for “had just done”.', 'Passez à l’imparfait (venait de) dans un récit au passé pour « venait tout juste de ».'),
      b('Never use passé composé on venir for recent past (*je suis venu de…).', 'N’employez jamais le passé composé pour cet aspect (*je suis venu de…).'),
    ],
    [
      ['venir de + inf.', b('to have just done', 'passé récent au présent')],
      ['venait de + inf.', b('had just done', 'passé récent dans le passé')],
      ['à l’instant', b('just now / a second ago', 'tout récemment')],
    ],
  ),

  lesson(
    C,
    2,
    ['aspect-en-train-de-progressive', 'aspect-etre-en-train-de'],
    b('Être en train de: strictly in progress', 'Être en train de : action en plein déroulement'),
    b('Zoom in on ongoing actions right now or in the past—and learn when French drops progressive aspect altogether.', 'Mettre l’accent sur une action en cours au présent ou à l’imparfait, sans abuser du calque de -ing.'),
    [
      b('Use être en train de + infinitive in present and imparfait contexts', 'Employer être en train de + infinitif au présent et à l’imparfait'),
      b('Avoid overusing en train de for habits, static verbs, or future plans', 'Éviter d’employer en train de pour une habitude, un état ou un projet futur'),
      b('Frame interrupted past actions accurately (étais en train de… quand…)', 'Décrire une action passée interrompue (étais en train de… quand…)'),
    ],
    13,
    [
      card(
        b('Zooming into the middle of an action', 'Zoomer sur le milieu d’une action'),
        b(
          '**être en train de + infinitif** means “to be in the middle of doing something” right at that exact moment. It works cleanly in the **présent** (*Je suis en train de réviser*) and the **imparfait** (*J’étais en train de cuisiner quand tu as sonné*).\n\nUnlike English *-ing*, however, French already covers ongoing actions with the plain present and imparfait—so save **en train de** for when you want to **emphasize** that the action is visibly underway!',
          '**être en train de + infinitif** insiste sur le fait qu’une action se déroule **à cet instant précis**. Il s’emploie au **présent** (*Je suis en train de réviser*) et à l’**imparfait** (*J’étais en train de cuisiner quand tu as sonné*).\n\nContrairement au *-ing* anglais, le présent et l’imparfait simples suffisent déjà en français : réservez **en train de** pour souligner l’action en cours !',
        ),
        {
          table: {
            head: [b('Context', 'Contexte'), b('Natural French', 'Français naturel'), b('Avoid', 'À éviter')],
            rows: [
              [b('In the middle right now', 'En plein milieu maintenant'), 'Je **suis en train de** conduire.', '—'],
              [b('Interrupted in the past', 'Interrompu au passé'), 'J’**étais en train de** lire quand…', '—'],
              [b('Future plan (“I’m leaving tomorrow”)', 'Projet futur'), 'Je **pars** demain matin.', '*Je suis en train de partir demain*'],
              [b('State / habit', 'État / habitude'), 'J’**aime** ce film. / Il **porte** un pull.', '*Je suis en train d’aimer*'],
            ],
          },
          ex: [
            ['Excuse-moi, je suis en train de terminer un appel important.', 'Excuse me, I’m in the middle of finishing an important call.'],
            ['Nous étions en train de traverser le pont quand l’orage a éclaté.', 'We were crossing the bridge when the storm broke out.'],
          ],
        },
      ),
      tip(
        b('Three situations where en train de sounds unnatural', 'Trois cas où en train de est incorrect'),
        b(
          'Never use **être en train de** for:\n1. **Upcoming schedules**: say *Je **dîne** avec Paul ce soir* (never *je suis en train de dîner ce soir*).\n2. **Mental states / feelings**: *avoir, savoir, connaître, aimer, préférer*.\n3. **General habits**: *Le mardi, je **cours** au parc* (never *le mardi, je suis en train de courir*).',
          'N’utilisez jamais **être en train de** pour :\n1. **Un rendez-vous futur** : *Je **dîne** avec Paul ce soir*.\n2. **Des verbes d’état** : *avoir, savoir, connaître, aimer, préférer*.\n3. **Des habitudes régulières** : *Le mardi, je **cours** au parc*.',
        ),
      ),
      flash(
        b('Progressive vs simple tenses', 'Progressif ou temps simple'),
        [
          ['Je suis en train de lire.', b('I’m right in the middle of reading.', 'action en cours en ce moment')],
          ['J’étais en train de dormir.', b('I was fast asleep / sleeping right then.', 'action en cours interrompue')],
          ['Je prends le train demain.', b('I’m taking the train tomorrow (plan).', 'projet futur au présent simple')],
          ['Il porte une veste bleue.', b('He’s wearing a blue jacket (state).', 'description statique au présent')],
          ['Ne dérange pas, il travaille.', b('Don’t disturb, he’s working.', 'présent simple déjà progressif')],
        ],
      ),
      mc(
        P.form,
        ['suis en train', 'viens', 'vais', 'étais'],
        {
          fr: 'Désolé, je ne peux pas noter ton numéro maintenant : je ___ de conduire sur l’autoroute.',
          explain: b('In the middle of driving right now uses suis en train de.', 'En pleine action au moment où l’on parle : suis en train de.'),
        },
      ),
      mc(
        b('Which sentence naturally expresses “I’m flying to Lyon tomorrow”?', 'Quelle phrase exprime naturellement un projet futur pour demain ?'),
        [
          'Je pars à Lyon demain matin.',
          'Je suis en train de partir à Lyon demain matin.',
          'Je viens de partir à Lyon demain matin.',
          'J’étais en train de partir à Lyon demain.',
        ],
        {
          explain: b('Scheduled future actions use simple present (or futur proche), never en train de.', 'Un programme futur utilise le présent simple ou le futur proche, jamais en train de.'),
        },
      ),
      sort(
        b('Sort into Use en train de vs Keep simple tense.', 'Classez : en train de possible ou temps simple obligatoire.'),
        [b('En train de (mid-action)', 'En train de (en plein cours)'), b('Simple tense (habit / state / plan)', 'Temps simple (habitude / état / projet)')],
        [
          ['Il dort en ce moment même.', 0],
          ['Je prends le train demain à 8 h.', 1],
          ['Elle préparait le dîner quand il est entré.', 0],
          ['J’aime beaucoup cette chanson.', 1],
          ['Nous étions en plein appel quand ça a coupé.', 0],
          ['Chaque lundi, il court au parc.', 1],
        ],
      ),
      gap(
        P.complete,
        'Désolée pour tout à l’heure : j’___ en train de prendre une douche quand tu ___.',
        [['étais'], ['as appelé']],
        {
          choices: [
            ['étais', 'suis', 'serai'],
            ['as appelé', 'appelais', 'appelles'],
          ],
          explain: b('Background ongoing action takes imparfait (étais en train de); interrupting event takes passé composé (as appelé).', 'Action en cours au passé = imparfait (étais en train de) ; événement qui interrompt = passé composé (as appelé).'),
        },
      ),
      ord(
        P.order,
        'Les étudiants sont en train de rédiger leur exposé.',
        {
          tr: 'The students are currently writing their presentation.',
          extra: ['vont', 'viennent'],
          explain: b('Sont en train de + infinitive highlights the ongoing writing.', 'Sont en train de + infinitif met l’accent sur la rédaction en cours.'),
        },
      ),
    ],
    [
      b('être en train de emphasizes an action actively underway right now (présent) or right then (imparfait).', 'être en train de insiste sur une action en plein déroulement au présent ou à l’imparfait.'),
      b('Never use en train de for future plans, states (aimer, savoir), or regular habits.', 'N’utilisez jamais en train de pour le futur, un état ou une habitude.'),
      b('Pair j’étais en train de + inf. with quand + passé composé for interrupted scenes.', 'Associez j’étais en train de + inf. avec quand + passé composé pour une interruption.'),
    ],
    [
      ['être en train de', b('to be in the middle of', 'être occupé à faire')],
      ['en ce moment', b('right now / currently', 'à l’instant présent')],
      ['interrompre', b('to interrupt', 'couper une action en cours')],
    ],
  ),

  lesson(
    C,
    3,
    ['aspect-aller-and-trio-contrast', 'aspect-aller-et-contraste-des-trois'],
    b('Aller + infinitive & the full aspect timeline', 'Aller + infinitif et la chronologie complète'),
    b('Complete the aspect trio with imminent future and past intentions (allait + inf.) across lively dialogue and storytelling.', 'Compléter le trio avec le futur proche et l’intention passée (allait + inf.) dans un récit B1.'),
    [
      b('Use aller + infinitive for imminent actions and allant/allait for past intentions', 'Employer aller + infinitif au présent et à l’imparfait (allait + inf.)'),
      b('Separate venir de (before), être en train de (during), and aller (just after)', 'Articuler venir de (avant), être en train de (pendant) et aller (juste après)'),
      b('Narrate an unexpected scene smoothly using all three aspect markers', 'Raconter une scène mouvementée avec les trois aspects verbaux'),
    ],
    13,
    [
      card(
        b('Before, during, and about to happen', 'Avant, pendant et sur le point d’arriver'),
        b(
          'Together, **venir de**, **être en train de**, and **aller + infinitif** frame any moment from three angles:\n\n1. **Just before**: *Le film **vient de** commencer.* / *Il **venait de** commencer.*\n2. **Right during**: *Le film **est en train de** passer.* / *Il **était en train de** passer.*\n3. **About to happen**: *Le film **va** commencer.* / *Il **allait** commencer.*',
          'Ensemble, **venir de**, **être en train de** et **aller + infinitif** encadrent n’importe quel instant sous trois angles :\n\n1. **Juste avant** : *Le film **vient de** commencer.* / *Il **venait de** commencer.*\n2. **En plein cours** : *Le film **est en train de** passer.* / *Il **était en train de** passer.*\n3. **Imminent** : *Le film **va** commencer.* / *Il **allait** commencer.*',
        ),
        {
          table: {
            head: [b('Aspect', 'Aspect'), b('Present anchor', 'Repère présent'), b('Past anchor', 'Repère passé')],
            rows: [
              [b('Recent past', 'Passé récent'), '**vient de** + inf.', '**venait de** + inf.'],
              [b('Progressive', 'En cours'), '**est en train de** + inf.', '**était en train de** + inf.'],
              [b('Imminent future', 'Futur imminent'), '**va** + inf.', '**allait** + inf. (“was about to”)'],
            ],
          },
          ex: [
            ['Dépêchez-vous, le rideau va se lever !', 'Hurry up, the curtain is about to go up!'],
            ['J’allais sortir sans parapluie quand j’ai entendu le tonnerre.', 'I was about to go out without an umbrella when I heard thunder.'],
          ],
        },
      ),
      culture(
        b('“J’allais justement t’appeler !”', '« J’allais justement t’appeler ! »'),
        b(
          'One of the warmest conversational phrases in French is **J’allais justement t’appeler / t’écrire !** (“I was literally just about to call/text you!”). Using the **imparfait** of *aller* shows an intention right on the verge of happening before something intervened.',
          'L’une des tournures les plus spontanées de l’oral est **J’allais justement t’appeler / t’écrire !** L’**imparfait** de *aller* exprime à merveille une intention prête à se réaliser juste avant un imprévu.',
        ),
      ),
      mc(
        P.form,
        ['va', 'vient de', 'est en train de', 'allait'],
        {
          fr: 'Prends ton manteau, le ciel devient tout noir : il ___ pleuvoir d’une minute à l’autre !',
          explain: b('“Any minute now” expresses an imminent event: il va pleuvoir.', '« D’une minute à l’autre » annonce un fait imminent : il va pleuvoir.'),
        },
      ),
      mc(
        P.form,
        ['allais', 'vais', 'venais de', 'suis allé'],
        {
          fr: 'Quelle coïncidence ! J’___ justement t’envoyer un message quand ton appel est arrivé.',
          explain: b('“I was just about to text you” uses imparfait of aller: J’allais.', 'Une intention passée sur le point d’aboutir demande l’imparfait : J’allais.'),
        },
      ),
      sort(
        b('Sort by aspect: Before, During, or About to.', 'Classez : juste avant, en cours, ou imminent.'),
        [b('Just before (venir de)', 'Juste avant (venir de)'), b('During (en train de)', 'En cours (en train de)'), b('Imminent (aller + inf.)', 'Imminent (aller + inf.)')],
        [
          ['Il vient de raccrocher.', 0],
          ['Elle est en train de signer.', 1],
          ['Le spectacle va commencer.', 2],
          ['Nous venions d’arriver.', 0],
          ['J’étais en train de lire.', 1],
          ['Ils allaient partir.', 2],
        ],
      ),
      gap(
        P.complete,
        'Regarde : le film ___ commencer dans deux minutes, tout le monde ___ de s’asseoir et Paul ___ d’acheter les billets à l’instant !',
        [['va'], ['est en train'], ['vient']],
        {
          choices: [
            ['va', 'vient', 'est en train'],
            ['est en train', 'va', 'vient'],
            ['vient', 'va', 'est en train'],
          ],
          explain: b('In two minutes = va; currently sitting down = est en train; just bought = vient.', 'Dans deux minutes = va ; en plein mouvement = est en train ; à l’instant = vient.'),
        },
      ),
      dlg(
        b('Live from the studio', 'En direct du studio'),
        b('Clara rushes into the radio booth moments before going live.', 'Clara arrive au studio quelques instants avant le direct.'),
        [['Clara', 'f'], ['Rémi', 'm']],
        [
          [0, 'Salut Rémi ! Ouf, je viens d’arriver à vélo, il y avait un monde fou !', 'Hi Rémi! Phew, I just arrived by bike, it was packed out there!'],
          [1, {
            options: [
              'Parfait timing ! J’allais justement t’appeler, l’émission va commencer dans une minute.',
              'Parfait timing ! Je viens justement de t’appeler demain, l’émission venait de commencer.',
              'Parfait timing ! Je suis en train de t’appeler dans une minute.',
            ],
            explain: b('“Was about to call” = j’allais t’appeler; “is about to start in one minute” = va commencer.', 'Intention passée = j’allais ; futur imminent = va commencer.'),
          }],
          [0, 'Les invités sont déjà installés dans la cabine ?', 'Are the guests already seated in the booth?'],
          [1, {
            options: [
              'Oui, le technicien est en train de tester leurs micros en ce moment même.',
              'Oui, le technicien allait tester leurs micros en ce moment même.',
              'Oui, le technicien va tester leurs micros hier.',
            ],
            explain: b('Action visibly underway right now uses est en train de.', 'Action en plein déroulement en ce moment utilise est en train de.'),
          }],
        ],
      ),
      write(
        b('Narrate an interrupted scene', 'Racontez un moment plein de rebondissements'),
        b('Write 3–4 sentences (35–65 words) describing a past or present moment using venir de, être en train de, and aller + infinitive (present or imparfait).', 'Écrivez 3 à 4 phrases (35 à 65 mots) pour raconter une scène au présent ou au passé en employant venir de, être en train de et aller + infinitif.'),
        35,
        65,
        [
          b('Frame a recent action with venir de / venait de', 'Situer une action récente avec venir de / venait de'),
          b('Show an action in progress with être en train de', 'Décrire une action en cours avec être en train de'),
          b('Include an imminent or interrupted plan with aller / allait + infinitive', 'Inclure un futur proche ou une intention interrompue avec aller / allait + infinitif'),
        ],
        'Hier soir à vingt heures, j’étais en train de préparer le dîner quand la lumière s’est coupée. Je venais juste de mettre les pâtes dans l’eau et j’allais appeler mon voisin pour savoir si son immeuble avait le même problème. Heureusement, l’électricité est revenue deux minutes plus tard !',
        { phrases: ['étais en train de', 'venais juste de', 'allais'] },
      ),
    ],
    [
      b('Use venir de (just before), être en train de (mid-action), and aller + inf. (just after).', 'Employez venir de (juste avant), être en train de (pendant) et aller + inf. (juste après).'),
      b('In past stories, shift all three auxiliaries to the imparfait: venait de, était en train de, allait.', 'Dans un récit au passé, mettez les trois verbes à l’imparfait : venait de, était en train de, allait.'),
      b('Use j’allais + inf. to express what you were on the verge of doing when interrupted.', 'Employez j’allais + inf. pour une action sur le point de se faire avant une interruption.'),
    ],
    [
      ['allait + inf.', b('was about to / was going to', 'était sur le point de')],
      ['justement', b('as it happens / literally just', 'précisément')],
      ['d’une minute à l’autre', b('any minute now', 'très prochainement')],
    ],
  ),
];

export default lessons;
