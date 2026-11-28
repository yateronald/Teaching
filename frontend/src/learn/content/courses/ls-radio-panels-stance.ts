import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'French morning radio panels pack moderators and two or three guests into fast, overlapping exchanges. Speakers concede half a point before pivoting sharply, interrupt with je vous coupe deux secondes, and push back against unfair framing. Train yourself at B2 level to track every speaker’s exact stance.',
    'Les débats radiophoniques en direct enchaînent modérateur et invités dans des échanges vifs où chacun coupe la parole, concède un argument pour mieux le retourner, ou récuse un amalgame. Au niveau B2, entraînez-vous à suivre précisément la position et les répliques de chaque intervenant.',
  ),
  outcomes: [
    b('Identify moderator framing and track who holds which stance in fast multi-guest exchanges', 'Repérer le cadrage de l’animateur et la position exacte de chaque invité'),
    b('Catch polite concessions (certes, je vous l’accorde) before a sharp counter-pivot (mais, toutefois)', 'Saisir les concessions polies avant le pivot d’opposition (mais, toutefois, il n’en demeure pas moins)'),
    b('Decode pushback tactics: reclaiming the floor, rejecting amalgames, and sarcastic paraphrasing', 'Décoder les répliques vives : reprendre la parole, dénoncer un amalgame, parodier l’adversaire'),
    b('Formulate a sharp B2 debate intervention balancing concession and rebuttal', 'Formuler une intervention B2 nuancée mêlant concession mesurée et réfutation précise'),
  ],
};

const PANEL_WORKWEEK: Doc = {
  look: 'article',
  title: b('Radio panel transcript – Four-day workweek debate', 'Transcription radio – Débat sur la semaine de quatre jours'),
  text: 'Animatrice : Bonjour à tous ! La semaine de quatre jours séduit certains grands groupes, mais inquiète les PME. Hélène, vous êtes cheffe d’entreprise : fausse bonne idée ?\nHélène : Pour ma part, j’estime que l’équilibre reste fragile : compresser cinq jours de travail en quatre risque d’épuiser les équipes.\nTariq : Je vous coupe deux secondes, Hélène ! Dans nos ateliers à Lyon, l’absentéisme a chuté de vingt pour cent depuis qu’on a testé les quatre jours sans baisse de salaire.',
};

const PANEL_TOLL: Doc = {
  look: 'article',
  title: b('Radio panel transcript – Urban congestion toll', 'Transcription radio – Péage urbain en centre-ville'),
  text: 'Nadia : Je vous l’accorde volontiers, le péage urbain a réduit le trafic automobile au centre-ville dès le premier trimestre. Toutefois, là où je ne vous suis plus, c’est sur l’équité sociale : sans transports de banlieue fiables, cette taxe pénalise d’abord les travailleurs venus de loin.\nJulien : Certes, le réseau reste inégal par endroits, il n’en demeure pas moins que les recettes financent justement de nouvelles lignes de bus.',
};

const PANEL_AI: Doc = {
  look: 'article',
  title: b('Radio panel transcript – Heated pushback on regulation', 'Transcription radio – Échange vif sur la régulation'),
  text: 'Luc : À vous entendre, toute règle publique bloquerait immédiatement l’innovation européenne !\nSofia : Permettez-moi de terminer : ne me faites pas dire ce que je n’ai pas dit. Je ne réclame pas l’interdiction de ces outils ; je conteste seulement l’opacité sur les données d’entraînement. Vous faites un amalgame entre encadrer les abus et freiner la recherche.',
};

const C = 'ls-radio-panels-stance';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['radio-panels-framing-stances', 'debat-radio-cadrage-positions'],
    b('Moderator framing & opening stances', 'Cadrage du débat et prises de position'),
    b('Track who speaks, catch moderator traps like fausse bonne idée, and identify each guest’s opening stance.', 'Identifier chaque intervenant, décoder les questions pièges et saisir la thèse initiale de chaque invité.'),
    [
      b('Recognise moderator cues that frame or challenge a guest (fausse bonne idée ?)', 'Repérer les questions de cadrage de l’animateur (fausse bonne idée ?)'),
      b('Spot opening stance markers: pour ma part, j’estime que, à mon sens', 'Identifier les marqueurs de position : pour ma part, j’estime que, à mon sens'),
      b('Track quick mid-sentence interruptions without losing who holds which claim', 'Suivre une interruption rapide sans confondre les thèses des deux invités'),
    ],
    13,
    [
      card(
        b('How French talk-radio debates open', 'L’ouverture d’un débat radio en France'),
        b(
          'On French morning radio (*France Inter*, *RFI*, *Radio-Canada*), the host frames two rival poles right away—often testing a guest with **fausse bonne idée ?** (a tempting idea that backfires?). Guests stake their ground with **Pour ma part, j’estime que…** (For my part, I consider that…) or **Il convient de distinguer…**, and rivals jump in fast using **Je vous coupe deux secondes !** (Let me jump in for two seconds!).',
          'À la radio francophone, l’animateur pose d’emblée deux camps opposés — souvent avec une question vive comme **fausse bonne idée ?**. Les invités posent leur thèse avec **Pour ma part, j’estime que…** ou **Il convient de distinguer…**, avant qu’un contradicteur n’intervienne avec **Je vous coupe deux secondes !**.',
        ),
        {
          ex: [
            ['Pour ma part, j’estime que la mesure reste prématurée.', 'For my part, I believe the measure remains premature.'],
            ['Je vous coupe deux secondes : les chiffres montrent l’inverse !', 'Let me cut in for two seconds: the numbers show the opposite!'],
          ],
        },
      ),
      flash(
        b('Opening debate vocabulary', 'Lexique d’ouverture de débat'),
        [
          ['une fausse bonne idée', b('an appealing idea that backfires', 'idée séduisante en apparence mais nuisible')],
          ['pour ma part', b('for my part / speaking for myself', 'quant à moi, de mon côté')],
          ['je vous coupe deux secondes', b('let me jump in for a second', 'pardon de vous interrompre brièvement')],
          ['nuancer son propos', b('to qualify / temper one’s point', 'apporter des nuances à sa thèse')],
          ['épuiser les équipes', b('to burn out / exhaust staff', 'fatiguer excessivement les salariés')],
        ],
      ),
      doc(
        PANEL_WORKWEEK,
        b('What risk does Hélène raise, and how does Tariq immediately counter her?', 'Quel risque Hélène soulève-t-il et comment Tariq la contredit-il aussitôt ?'),
        [
          b('Hélène warns that packing 5 days of work into 4 risks burning out staff; Tariq counters that absenteeism dropped 20% in his Lyon workshops.', 'Hélène craint d’épuiser les équipes ; Tariq répond que l’absentéisme a chuté de 20 % dans ses ateliers à Lyon.'),
          b('Hélène defends cutting salaries by 20%; Tariq rejects small business participation.', 'Hélène veut baisser les salaires de 20 % ; Tariq refuse de parler des ateliers.'),
          b('Both agree the four-day week always fails in industrial workshops.', 'Tous deux estiment que la semaine de quatre jours échoue en atelier.'),
          b('The host ends the debate because Tariq interrupted Hélène.', 'L’animatrice met fin au débat après l’interruption de Tariq.'),
        ],
        {
          explain: b('Hélène fears burnout (« épuiser les équipes »); Tariq cuts in with hard figures (« chuté de vingt pour cent »).', 'Hélène alerte sur la fatigue ; Tariq oppose un chiffre concret issu de son entreprise.'),
        },
      ),
      mc(
        P.best,
        [
          'Pousser l’invitée à se positionner net dès la première réponse',
          'Annoncer qu’elle soutient personnellement le projet',
          'Lire la liste complète des sponsors de l’émission',
          'Demander à l’invitée de changer de sujet immédiatement',
        ],
        {
          fr: 'Pourquoi l’animatrice demande-t-elle : « Hélène, vous êtes cheffe d’entreprise : fausse bonne idée ? » ?',
          explain: b('A provocative binary (« fausse bonne idée ? ») forces an immediate clear stance at the start of a radio panel.', 'La formule polarisante pousse l’invitée à énoncer sans détour sa réserve ou son accord.'),
        },
      ),
      sort(
        b('Sort each line: Moderator steering flow or Guest staking/challenging stance?', 'Classez : animateur qui régule ou invité qui débat ?'),
        [b('Moderator steering flow', 'Animateur / Cadre'), b('Guest staking/challenging', 'Invité / Argument')],
        [
          ['La question qui nous réunit ce matin…', 0],
          ['Pour ma part, j’estime que l’équilibre reste fragile.', 1],
          ['Je me tourne maintenant vers notre second invité.', 0],
          ['Je vous coupe deux secondes : les faits disent autre chose !', 1],
          ['Fausse bonne idée, selon vous ?', 0],
          ['L’absentéisme a chuté depuis cette réforme.', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['une fausse bonne idée', b('a deceptive / flawed good idea', 'solution trompeuse en apparence')],
          ['je vous coupe un instant', b('let me cut in briefly', 'permettez une brève interruption')],
          ['pour ma part', b('for my part', 'en ce qui me concerne')],
          ['épuiser les équipes', b('to exhaust the staff', 'mener les salariés au surmenage')],
          ['chuter de 20 %', b('to drop by 20%', 'baisser fortement d’un cinquième')],
        ],
      ),
      gap(
        P.complete,
        'Pour ma ___, il convient de ___ ce bilan positif en regardant aussi la réalité des petites entreprises.',
        [['part'], ['nuancer']],
        {
          choices: [
            ['part', 'gare', 'boîte'],
            ['nuancer', 'cuisiner', 'dormir'],
          ],
          explain: b('pour ma part = for my part; nuancer = qualify/balance.', '« Pour ma part » situe l’avis personnel et « nuancer » modère l’enthousiasme général.'),
        },
      ),
      ord(
        P.order,
        'Pour ma part, j’estime que cette mesure reste encore fragile.',
        {
          tr: 'For my part, I consider that this measure remains fragile.',
          extra: ['coupe'],
          explain: b('Pour ma part + j’estime que + clause stating nuanced stance.', 'Ouverture d’argument classique avant d’exposer la réserve.'),
        },
      ),
      tip(
        b('Interruption on French radio is normal rhythm, not hostility', 'L’interruption à la radio : un rythme normal'),
        b(
          'Hearing two French guests speak over each other with **« Je vous coupe deux secondes »** can feel startling, yet it’s standard live debate energy—not personal animosity. Keep your focus on **who introduces numbers or concrete counter-examples** versus **who frames general principles**.',
          'Entendre des invités s’interrompre avec **« Je vous coupe deux secondes »** surprend parfois, mais relève du rythme habituel du débat en direct. Repérez simplement qui avance des faits chiffrés et qui défend un principe général.',
        ),
      ),
    ],
    [
      b('Moderator prompts like fausse bonne idée ? push guests into clear opening stances.', 'Les formules de l’animateur poussent vite chaque invité à dévoiler sa thèse.'),
      b('Pour ma part / À mon sens signal a personal position; Je vous coupe… marks a live challenge.', 'Pour ma part / À mon sens ouvrent la position ; Je vous coupe… lance la contradiction.'),
      b('Stay alert for concrete counter-evidence (chiffres, études de cas) immediately after an interruption.', 'Repérez l’exemple chiffré qui suit presque toujours une interruption.'),
    ],
    [
      ['une fausse bonne idée', b('an idea that backfires', 'fausse solution séduisante')],
      ['pour ma part', b('for my part', 'quant à moi')],
      ['nuancer', b('to qualify / add nuance', 'éviter une vision trop tranchée')],
      ['épuiser', b('to burn out / exhaust', 'fatiguer à l’excès')],
      ['chuter de', b('to fall / drop by', 'baisser nettement de')],
    ],
  ),

  lesson(
    C,
    2,
    ['radio-panels-conceding-pivoting', 'debat-radio-concessions-pivots'],
    b('Concessions & counter-pivots', 'Concessions polies et pivots argumentatifs'),
    b('Avoid getting fooled by polite agreement: wait for the pivot after certes and je vous l’accorde.', 'Ne pas se laisser piéger par un accord apparent : attendre le pivot après certes ou je vous l’accorde.'),
    [
      b('Spot concession signals: certes, je vous l’accorde volontiers, admettons que', 'Repérer les concessions : certes, je vous l’accorde volontiers, admettons que'),
      b('Track the real thesis right after toutefois, là où je ne vous suis plus, and il n’en demeure pas moins que', 'Saisir la thèse réelle après toutefois, là où je ne vous suis plus et il n’en demeure pas moins que'),
      b('Distinguish partial agreement on facts from disagreement on fairness or outcomes', 'Distinguer l’accord sur un constat du désaccord sur ses effets sociaux'),
    ],
    13,
    [
      card(
        b('Don’t stop at the first polite clause!', 'Attendez toujours le pivot après la concession !'),
        b(
          'At B2 level, French radio guests show mastery by granting their rival’s strongest point first: **Je vous l’accorde volontiers** (I gladly grant you that), **Certes…** (Granted…). Never mark them down as agreeing! Wait two seconds for the **pivot**—**toutefois**, **il n’en demeure pas moins que** (the fact remains that), or **là où je ne vous suis plus, c’est sur…** (where I part company with you is on…). That second half carries their true argument.',
          'Au niveau B2, un intervenant habile accorde d’abord le meilleur point à son adversaire (**Je vous l’accorde volontiers**, **Certes…**). Ne concluez surtout pas qu’il est d’accord ! Attendez le **pivot** (**toutefois**, **il n’en demeure pas moins que**, **là où je ne vous suis plus, c’est sur…**) : c’est là que réside son véritable argument.',
        ),
        {
          ex: [
            ['Certes le projet a un coût, il n’en demeure pas moins urgent.', 'Granted the project has a cost, it nonetheless remains urgent.'],
            ['Là où je ne vous suis plus, c’est sur l’impact dans les campagnes.', 'Where I stop agreeing with you is on the impact in rural areas.'],
          ],
        },
      ),
      flash(
        b('Concession & pivot markers', 'Outils de concession et d’opposition'),
        [
          ['je vous l’accorde volontiers', b('I gladly grant you that', 'j’admets volontiers ce point précis')],
          ['certes… toutefois', b('admittedly… however', 'il est vrai que… cependant')],
          ['il n’en demeure pas moins que', b('the fact remains that', 'malgré cela, il reste vrai que')],
          ['là où je ne vous suis plus', b('where I can no longer follow/agree with you', 'le point précis où je diverge')],
          ['à court terme', b('in the short term', 'dans un avenir très proche')],
        ],
      ),
      doc(
        PANEL_TOLL,
        b('How do Nadia and Julien position themselves regarding the urban congestion toll?', 'Comment Nadia et Julien se positionnent-ils sur le péage urbain ?'),
        [
          b('Nadia admits traffic dropped but critiques social unfairness to suburban commuters; Julien concedes uneven transit yet stresses toll revenue funds new buses.', 'Nadia reconnaît la baisse du trafic mais dénonce l’iniquité envers les banlieusards ; Julien admet des inégalités de réseau mais défend le financement de nouveaux bus.'),
          b('Nadia wholeheartedly supports the congestion toll while Julien opposes it.', 'Nadia défend sans réserve le péage urbain alors que Julien veut le supprimer.'),
          b('Both argue that suburban transit is already flawless everywhere.', 'Tous deux affirment que les transports de banlieue fonctionnent parfaitement.'),
          b('Julien rejects the idea that tolls generate any municipal funding.', 'Julien nie que le péage puisse financer des transports publics.'),
        ],
        {
          explain: b('Nadia concedes traffic drop -> pivots to « l’équité sociale »; Julien concedes « réseau inégal » -> pivots with « il n’en demeure pas moins que les recettes financent… ».', 'Chaque invité concède un fait à l’autre avant de recentrer le débat sur sa priorité.'),
        },
      ),
      mc(
        P.best,
        [
          'L’orateur soutient fermement le projet tout en reconnaissant son prix de départ.',
          'L’orateur exige l’abandon immédiat du dispositif car il coûte trop cher.',
          'L’orateur hésite encore entre deux projets sans avoir d’avis.',
          'L’orateur affirme que le projet est entièrement gratuit dès demain.',
        ],
        {
          fr: 'Un invité déclare : « Certes, ce dispositif coûte cher à court terme, il n’en demeure pas moins indispensable pour nos hôpitaux. » Quelle est sa vraie position ?',
          explain: b('What follows « il n’en demeure pas moins » (= indispensable) is always the speaker’s overriding conviction.', 'La clause qui suit « il n’en demeure pas moins » porte toujours la thèse défendue.'),
        },
      ),
      sort(
        b('Sort each marker: Partial concession or Counter-pivot / Disagreement?', 'Classez : concession partielle ou pivot d’opposition ?'),
        [b('Partial concession', 'Concession partielle'), b('Counter-pivot / Disagreement', 'Pivot / Désaccord')],
        [
          ['Je vous l’accorde volontiers…', 0],
          ['Là où je ne vous suis plus…', 1],
          ['Certes, les premiers chiffres rassurent…', 0],
          ['Il n’en demeure pas moins que…', 1],
          ['Admettons que cela prenne du temps…', 0],
          ['Toutefois, la facture reste injuste.', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['l’équité sociale', b('social fairness / equity', 'justice entre groupes sociaux')],
          ['pénaliser', b('to penalise / disadvantage', 'désavantager injustement')],
          ['les recettes', b('public revenues / proceeds', 'sommes encaissées')],
          ['par endroits', b('in places / unevenly', 'dans certaines zones seulement')],
          ['volontiers', b('willingly / readily', 'sans difficulté, de bon gré')],
        ],
      ),
      gap(
        P.complete,
        'Je vous ___ ce point volontiers ; ___ où je ne vous suis plus, c’est sur le calendrier.',
        [['accorde'], ['là']],
        {
          choices: [
            ['accorde', 'interdis', 'oublie'],
            ['là', 'hier', 'jamais'],
          ],
          explain: b('je vous accorde ce point = I grant you that point; là où je ne vous suis plus = where I disagree.', 'Les deux formules canoniques sont « je vous accorde » et « là où je ne vous suis plus ».'),
        },
      ),
      ord(
        P.order,
        'Certes la mesure séduit, mais son coût demeure élevé.',
        {
          tr: 'Admittedly the measure is appealing, yet its cost remains high.',
          extra: ['volontiers'],
          explain: b('Certes + conceded point, + mais + opposing drawback.', 'Enchaînement classique : « Certes… mais… ».'),
        },
      ),
      trap(
        b('Listening trap: « Vous avez raison sur ce point »', 'Piège d’écoute : « Vous avez raison sur ce point »'),
        b(
          'In DALF B2 listening tasks, distractors often claim Speaker B *agrees entirely* with Speaker A just because B opened with **« Vous avez raison sur ce point »** or **« Effectivement »**. Check what immediately follows: **« sur ce point »** limits agreement to one narrow detail before a decisive **mais / cela dit**!',
          'Dans les épreuves B2, un piège classique consiste à croire que l’invité B approuve totalement A parce qu’il commence par **« Vous avez raison sur ce point »**. Écoutez la suite : *sur ce point* restreint l’accord avant un **mais** ou **cela dit** décisif !',
        ),
      ),
    ],
    [
      b('Concessions (certes, je vous l’accorde) acknowledge one narrow fact before pivoting.', 'Les concessions reconnaissent un point limité avant le contre-argument.'),
      b('The speaker’s true stance always sits after toutefois, mais, or il n’en demeure pas moins que.', 'La thèse réelle se place après toutefois, mais ou il n’en demeure pas moins que.'),
      b('Là où je ne vous suis plus pinpoints the exact issue dividing two guests.', 'Là où je ne vous suis plus isole le véritable point de fracture.'),
    ],
    [
      ['je vous l’accorde', b('I grant you that', 'j’admets ce point')],
      ['il n’en demeure pas moins', b('nonetheless / the fact remains', 'malgré tout, il reste vrai que')],
      ['là où je ne vous suis plus', b('where I part ways with you', 'le point précis où je diverge')],
      ['l’équité sociale', b('social fairness', 'juste répartition des efforts')],
      ['pénaliser', b('to penalise / hurt unfairly', 'mettre en difficulté')],
    ],
  ),

  lesson(
    C,
    3,
    ['radio-panels-pushback-reclaiming', 'debat-radio-repliques-recadrage'],
    b('Pushback, amalgames & reclaiming the floor', 'Répliques vives, amalgames et reprise de parole'),
    b('Decode sharp debate tactics: reclaiming the floor, rejecting distortion, and drafting a crisp B2 rebuttal.', 'Décoder les répliques vives : reprendre la parole, dénoncer un amalgame et rédiger une réfutation B2.'),
    [
      b('Spot how speakers reclaim the floor (Permettez-moi de terminer, Ne me faites pas dire…)', 'Repérer les formules de défense : Permettez-moi de terminer, Ne me faites pas dire…'),
      b('Understand key pushback terms: faire un amalgame, à vous entendre, contester', 'Comprendre faire un amalgame, à vous entendre et contester'),
      b('Write a structured B2 radio debate turn combining concession, pivot, and distinction', 'Rédiger une prise de parole B2 articulant concession, pivot et mise au point'),
    ],
    13,
    [
      card(
        b('High-stakes pushback on live radio', 'Les armes de la réplique en direct'),
        b(
          'When debates heat up, speakers defend their exact framing with sharp phrases: **Permettez-moi de terminer !** (Let me finish!), **Ne me faites pas dire ce que je n’ai pas dit** (Don’t put words in my mouth), **Vous faites un amalgame entre A et B** (You’re conflating two separate things), and **À vous entendre…** (To hear you tell it…—parodying an opponent’s exaggeration before dismantling it).',
          'Quand le ton monte à l’antenne, les invités défendent leur propos : **Permettez-moi de terminer !**, **Ne me faites pas dire ce que je n’ai pas dit**, **Vous faites un amalgame entre A et B** (confusion injustifiée entre deux notions) et **À vous entendre…**, qui grossit la caricature adverse pour la démonter.',
        ),
        {
          ex: [
            ['Vous faites un amalgame entre réguler les dérives et interdire la recherche.', 'You are conflating regulating abuses with banning research.'],
            ['Ne me faites pas dire ce que je n’ai pas dit : je demande simplement plus de clarté.', 'Don’t twist my words: I am simply asking for more clarity.'],
          ],
        },
      ),
      flash(
        b('Pushback & floor-control vocabulary', 'Vocabulaire de la réplique vive'),
        [
          ['faire un amalgame', b('to conflate / lump distinct things unfairly', 'confondre deux réalités très différentes')],
          ['ne me faites pas dire…', b('don’t put words in my mouth', 'ne déformez pas mes propos')],
          ['à vous entendre', b('to hear you tell it (ironic)', 'si l’on suivait votre exagération')],
          ['permettez-moi de terminer', b('allow me to finish my sentence', 'laissez-moi achever mon idée')],
          ['contester', b('to dispute / challenge firmly', 'remettre en cause nettement')],
        ],
      ),
      doc(
        PANEL_AI,
        b('What distortion does Sofia accuse Luc of making?', 'Quelle déformation Sofia reproche-t-elle à Luc ?'),
        [
          b('She denies wanting to ban AI tools, accusing Luc of conflating abuse regulation with halting research.', 'Elle nie vouloir interdire ces outils et lui reproche de confondre encadrement des abus et blocage de la recherche.'),
          b('She admits she wants all European AI companies closed immediately.', 'Elle reconnaît souhaiter la fermeture immédiate de toute recherche européenne.'),
          b('She agrees with Luc that training data transparency is unnecessary.', 'Elle concède à Luc que la transparence sur les données est inutile.'),
          b('She interrupts Luc only to ask about his research funding.', 'Elle coupe Luc uniquement pour parler de budgets européens.'),
        ],
        {
          explain: b('Sofia distinguishes banning tools from requiring transparency on training data, accusing Luc of « un amalgame ».', 'Sofia sépare nettement transparence des données et interdiction, refusant l’amalgame.'),
        },
      ),
      mc(
        P.meaning,
        [
          'Il reproche à son interlocuteur de mélanger à tort deux idées distinctes.',
          'Il félicite son interlocuteur pour sa synthèse équilibrée.',
          'Il propose une pause publicitaire avant la fin du journal.',
          'Il demande au modérateur de répéter les chiffres économiques.',
        ],
        {
          fr: 'Dans un débat, un invité lance : « Attendez, vous faites un amalgame ! » Que reproche-t-il à son contradicteur ?',
          explain: b('faire un amalgame = conflate two separate realities as though they were identical.', 'Faire un amalgame consiste à confondre deux sujets différents pour attaquer son adversaire.'),
        },
      ),
      dlg(
        b('Holding your ground on live radio', 'Garder la parole en plateau'),
        b('Respond sharply yet constructively when the host sums up your view too bluntly.', 'Répondez avec précision quand l’animateur caricature votre position.'),
        [['Animateur', 'm'], ['Vous', 'f']],
        [
          [0, 'Donc, à vous entendre, on devrait interdire toutes les livraisons en centre-ville dès demain !', 'So, to hear you tell it, we should ban all city-centre deliveries starting tomorrow!'],
          [1, {
            options: [
              'Permettez-moi de nuancer : ne me faites pas dire ce que je n’ai pas dit ! Je propose simplement de regrouper les créneaux le matin.',
              'Oui, le point relais ferme à seize heures pour la baguette.',
              'Merci, j’ai bouclé ma carte Vitale hier soir.',
            ],
            explain: b('Push back calmly against « À vous entendre » using « ne me faites pas dire… » and state your actual proposal.', 'Recadrez aussitôt la caricature avec « ne me faites pas dire… » puis clarifiez la proposition.'),
          }],
          [0, 'Très bien, mais les commerçants craignent tout de même une baisse des ventes.', 'Alright, yet shopkeepers still fear a drop in sales.'],
          [1, {
            options: [
              'Je comprends cette inquiétude ; il n’en demeure pas moins que des rues apaisées attirent davantage de piétons l’après-midi.',
              'Laisse tomber, c’était juste les vacances.',
              'Non, tapez 1 pour le numéro de commande.',
            ],
            explain: b('Concede the merchants’ worry then pivot with « il n’en demeure pas moins que… ».', 'Reconnaissez la crainte puis opposez l’effet positif sur la fréquentation piétonne.'),
          }],
        ],
      ),
      pairs(
        P.match,
        [
          ['faire un amalgame', b('to conflate two separate issues', 'confondre à tort deux choses')],
          ['à vous entendre', b('to listen to you (mocking exaggeration)', 'selon votre présentation excessive')],
          ['contester un constat', b('to dispute an assessment', 'remettre en cause une affirmation')],
          ['reprendre la parole', b('to reclaim the floor', 'retrouver son tour de parole')],
          ['l’opacité', b('lack of transparency', 'manque de clarté ou de transparence')],
        ],
      ),
      gap(
        P.complete,
        '___-moi de terminer : vous faites un ___ entre prudence juridique et blocage économique.',
        [['Permettez'], ['amalgame']],
        {
          choices: [
            ['Permettez', 'Refusez', 'Oubliez'],
            ['amalgame', 'croissant', 'billet'],
          ],
          explain: b('Permettez-moi de terminer = Let me finish; faire un amalgame = conflate two distinct things.', 'Formule de reprise de parole (« Permettez-moi de terminer ») + dénonciation d’un « amalgame ».'),
        },
      ),
      write(
        b('Write a B2 radio debate rebuttal', 'Rédigez une réplique B2 de débat radio'),
        b('Write 65–95 words responding to an opponent who exaggerates your position on remote work, urban cars, or AI rules. Reclaim the floor or reject an exaggeration (ne me faites pas dire / amalgame), concede one valid aspect (certes / je vous l’accorde), and defend your core claim with il n’en demeure pas moins que.', 'Écrivez 65 à 95 mots pour répondre à un contradicteur qui caricature votre avis (télétravail, voiture en ville ou régulation de l’IA). Recadrez son propos (ne me faites pas dire / amalgame), concédez un point réel (certes / je vous l’accorde) et soutenez votre thèse avec il n’en demeure pas moins que.'),
        65,
        95,
        [
          b('Reject distortion clearly without losing composure', 'Recadrer la déformation sans perdre son calme'),
          b('Grant one valid point through certes or je vous l’accorde', 'Concéder un point juste avec certes ou je vous l’accorde'),
          b('Land your core distinction cleanly using il n’en demeure pas moins que', 'Poser votre distinction finale avec il n’en demeure pas moins que'),
        ],
        'Permettez-moi de terminer : ne me faites pas dire ce que je n’ai pas dit ! Vous faites un amalgame entre encadrer le télétravail et vouloir supprimer toute souplesse aux salariés. Je vous l’accorde volontiers, le travail à distance réduit les trajets fatigants et améliore la concentration sur certaines tâches. Il n’en demeure pas moins que l’isolement prolongé fragilise la cohésion des équipes et l’accueil des plus jeunes.',
      ),
      exam(
        b('B2 Listening Strategy: Two-column speaker tracking', 'Stratégie B2 : suivre un débat à deux colonnes'),
        b(
          'In DALF B2 studio debates with two or three voices, jot down each speaker’s initials and split notes mentally into **Concède (admits)** vs **Défend / Conteste (argues / rejects)**. Never assume the first clause of a turn is the speaker’s verdict—always listen past the pivot!',
          'Dans une écoute DALF B2 à plusieurs voix, associez à chaque invité ce qu’il **concède** d’abord et ce qu’il **défend ou conteste** ensuite. La vraie thèse vient toujours après le pivot !',
        ),
      ),
    ],
    [
      b('Permettez-moi de terminer and ne me faites pas dire… reclaim control after an interruption.', 'Permettez-moi de terminer et ne me faites pas dire… recadrent une interruption.'),
      b('faire un amalgame calls out unfair lumping together of two separate policies or ideas.', 'faire un amalgame dénonce la confusion injustifiée de deux sujets distincts.'),
      b('Track Concède vs Défend / Conteste for every speaker across long B2 studio debates.', 'Distinguez toujours ce que chaque invité concède et ce qu’il conteste.'),
    ],
    [
      ['faire un amalgame', b('to conflate unfairly', 'confondre deux choses distinctes')],
      ['ne me faites pas dire', b('don’t put words in my mouth', 'ne déformez pas ma pensée')],
      ['à vous entendre', b('to hear you tell it', 'selon votre caricature')],
      ['contester', b('to dispute / challenge', 'refuser d’admettre un point')],
      ['l’opacité', b('lack of transparency', 'absence de transparence')],
    ],
  ),
];

export default lessons;
