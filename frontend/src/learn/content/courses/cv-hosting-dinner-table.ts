import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Around a French dinner table, conversation is half the meal. Learn how to welcome guests effortlessly, bridge topics so everyone feels included, weave in quieter voices, raise a genuine toast and bring an evening to a warm close.',
    'Autour d’une table française, la conversation fait la moitié du repas. Apprenez à accueillir vos invités avec aisance, relancer la discussion pour inclure chacun, donner la parole aux plus discrets, porter un toast sincère et clore la soirée en douceur.',
  ),
  outcomes: [
    b('Welcome guests warmly and spark easy starter talk', 'Accueillir ses invités avec chaleur et lancer la conversation'),
    b('Include quieter guests and bridge topics gracefully', 'Impliquer les invités discrets et changer de sujet en douceur'),
    b('Raise natural toasts and compliment the host authentically', 'Porter un toast naturel et complimenter le repas'),
    b('Wrap up a lively dinner smoothly without awkwardness', 'Clore un dîner chaleureux sans fausse note'),
  ],
};

const C = 'cv-hosting-dinner-table';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['cv-dinner-welcoming', 'cv-table-accueil'],
    b('Welcoming guests & starting table talk', 'Accueillir et lancer la discussion'),
    b('Make guests feel at home from the doorway and spark natural conversation before the meal begins.', 'Mettre ses invités à l’aise dès l’entrée et amorcer les échanges avant de passer à table.'),
    [
      b('Greet and settle guests with warm hospitality phrases', 'Mettre à l’aise avec des formules d’accueil chaleureuses'),
      b('Introduce guests who do not know each other yet', 'Présenter des convives qui se rencontrent'),
      b('Connect small groups around shared threads', 'Créer des passerelles entre les invités'),
    ],
    13,
    [
      card(
        b('From doorway to first glass', 'De l’entrée au premier verre'),
        b(
          'Great hosting puts guests at ease in the first minute: **Entre, fais comme chez toi !** · **Pose ton manteau ici.** · **Qu’est-ce que je te sers pour commencer ?** When guests haven’t met, give them an instant thread: **Vous vous connaissez déjà ? Paul et moi, on s’est rencontrés à Lyon — et comme toi, il adore le cinéma.**',
          'Bien recevoir commence dès le seuil : **Entre, fais comme chez toi !** · **Pose ton manteau ici.** · **Qu’est-ce que je te sers pour commencer ?** Si deux convives ne se connaissent pas, offrez-leur un point d’accroche : **Vous vous connaissez déjà ? Paul et moi, on s’est rencontrés à Lyon — et comme toi, il adore le cinéma.**',
        ),
        {
          table: {
            head: [b('Moment', 'Moment'), b('Host phrase', 'Formule de l’hôte'), b('Purpose', 'Effet')],
            rows: [
              [b('Arrival', 'Arrivée'), 'Fais comme chez toi !', b('Dissolves formality', 'Met aussitôt à l’aise')],
              [b('Apéro', 'Apéritif'), 'Qu’est-ce que je te sers ?', b('Offers a drink warmly', 'Propose à boire avec soin')],
              [b('Linking guests', 'Présentations'), 'Vous vous connaissez déjà ?', b('Opens introductions', 'Lance la rencontre')],
              [b('Passing dishes', 'À table'), 'Servez-vous, n’attendez pas !', b('Keeps table relaxed', 'Rend le repas détendu')],
            ],
          },
          ex: [
            ['Installez-vous au salon, j’arrive avec les verres dans deux minutes.', 'Make yourselves comfortable in the living room, I’ll be right in with the drinks.'],
            ['Claire, je te présente Karim : figure-toi qu’il revient tout juste de Lisbonne !', 'Claire, meet Karim: believe it or not, he just got back from Lisbon!'],
          ],
        },
      ),
      culture(
        b('L’apéro — the social warm-up', 'L’apéritif : l’échauffement convivial'),
        b(
          'In France, **l’apéro** before sitting down is not optional filler—it is where guests unwind, nibble on light bites and mingle freely. Hosts rarely rush straight to the main course; giving 30 minutes to l’apéro lets everyone warm up naturally.',
          'En France, **l’apéritif** avant le dîner n’est pas un simple détail : c’est le sas où les invités se détendent, grignotent et discutent librement. On passe rarement à table dès l’arrivée ; cette demi-heure d’apéro lance la soirée en douceur.',
        ),
      ),
      flash(
        b('Warm hosting essentials', 'Les bases de l’accueil'),
        [
          ['Fais comme chez toi !', b('Make yourself at home!', 'Détend l’atmosphère dès l’entrée')],
          ['Installe-toi !', b('Have a seat / settle in!', 'Invite à s’asseoir')],
          ['Qu’est-ce que je te sers ?', b('What can I pour/get you?', 'Propose boisson ou plat')],
          ['Vous vous connaissez déjà ?', b('Have you two met yet?', 'Vérifie et présente')],
          ['les convives', b('the dinner guests', 'personnes réunies à table')],
        ],
      ),
      mc(
        P.best,
        [
          'Léa, je te présente Thomas ! Vous avez un point commun : vous revenez tous les deux de Montréal.',
          'Léa, voici Thomas. Parlez ensemble maintenant.',
          'Vous devez sûrement déjà tout savoir l’un sur l’autre.',
          'Assieds-toi là et attends que le dîner soit prêt.',
        ],
        {
          fr: 'Vous présentez deux amis qui ne se sont jamais vus pendant l’apéritif :',
          explain: b('Giving a shared topic right away lets two strangers start talking effortlessly.', 'Donner d’emblée un sujet commun évite tout silence gênant.'),
        },
      ),
      sort(
        b('Sort into Host welcoming phrase or Polite guest phrase.', 'Classez : parole de l’hôte ou parole de l’invité.'),
        [b('Host phrase', 'Parole de l’hôte'), b('Guest phrase', 'Parole de l’invité')],
        [
          ['Pose ton manteau et fais comme chez toi !', 0],
          ['Merci beaucoup de nous recevoir ce soir !', 1],
          ['Qu’est-ce que je peux te servir pour commencer ?', 0],
          ['C’est adorable chez toi, j’adore l’ambiance !', 1],
          ['Servez-vous pendant que c’est bien chaud.', 0],
          ['Je peux t’aider à apporter quelque chose à table ?', 1],
        ],
      ),
      gap(
        P.completeText,
        'Entre, ___ comme chez toi ! Pose ton sac là et ___-toi au salon. Qu’est-ce que je te ___ pour l’apéro ?',
        [['fais'], ['installe'], ['sers']],
        {
          choices: [
            ['fais', 'sois', 'va'],
            ['installe', 'prends', 'mets'],
            ['sers', 'mets', 'prends'],
          ],
          explain: b('fais comme chez toi, installe-toi (settle in), je te sers (pour/serve).', 'Formules usuelles : fais comme chez toi, installe-toi et qu’est-ce que je te sers.'),
        },
      ),
      ord(
        P.order,
        'Installez-vous à table pendant que j’apporte le plat.',
        {
          tr: 'Take your seats at the table while I bring the dish.',
          extra: ['partez'],
          explain: b('Imperative Installez-vous + pendant que + present tense.', 'Impératif Installez-vous suivi de pendant que et du présent.'),
        },
      ),
      pairs(
        P.match,
        [
          ['un convive', b('a dinner guest', 'personne invitée à table')],
          ['mettre à l’aise', b('to put at ease', 'rendre détendu')],
          ['passer à table', b('to sit down to eat', 's’asseoir pour le repas')],
          ['un point commun', b('something in common', 'sujet ou goût partagé')],
          ['donner un coup de main', b('to lend a hand', 'aider brièvement')],
        ],
      ),
    ],
    [
      b('Set the tone fast: Fais comme chez toi / Installe-toi / Qu’est-ce que je te sers ?', 'Mettre à l’aise vite : Fais comme chez toi / Installe-toi / Qu’est-ce que je te sers ?'),
      b('Introduce guests with a shared thread so conversation flows immediately.', 'Présenter les convives en glissant un point commun.'),
      b('Use l’apéro as a warm, relaxed social bridge before sitting down.', 'Profiter de l’apéritif pour créer une ambiance détendue.'),
    ],
    [
      ['les convives', b('dinner guests', 'personnes autour de la table')],
      ['mettre à l’aise', b('to put at ease', 'dissiper la gêne')],
      ['se servir', b('to help oneself', 'prendre dans le plat')],
      ['passer à table', b('to sit down for the meal', 'commencer le dîner')],
    ],
  ),

  lesson(
    C,
    2,
    ['cv-dinner-including', 'cv-table-inclure'],
    b('Including quieter guests & passing topics', 'Inclure chacun et relancer les sujets'),
    b('Bring shy guests into the flow kindly and shift subjects smoothly when a thread stalls.', 'Donner la parole avec douceur aux plus discrets et changer de sujet sans rupture brutale.'),
    [
      b('Invite quiet guests without putting them on the spot', 'Inviter les plus discrets sans les brusquer'),
      b('Bridge topics smoothly with Ça me fait penser à…', 'Enchaîner les sujets avec Ça me fait penser à…'),
      b('Conjugate connaître in the present to link shared experiences', 'Conjuguer connaître au présent pour relier les convives'),
    ],
    13,
    [
      card(
        b('Keeping the whole table in the circle', 'Faire circuler la parole autour de la table'),
        b(
          'A thoughtful host notices who hasn’t spoken for ten minutes. Invite them gently with something specific and low-pressure: **Au fait, Sam, toi qui as vécu à Nantes, tu connais ce quartier ?** · **Et toi, Claire, qu’est-ce que tu en penses ?** To pivot away from a heavy or stalled topic, bridge naturally: **D’ailleurs, en parlant de ça, ça me fait penser à…**',
          'Un bon hôte repère vite qui reste en retrait. Tendez-lui la perche sans pression : **Au fait, Sam, toi qui as vécu à Nantes, tu connais ce quartier ?** · **Et toi, Claire, qu’est-ce que tu en penses ?** Pour quitter un sujet lourd ou épuisé, glissez en douceur : **D’ailleurs, en parlant de ça, ça me fait penser à…**',
        ),
        {
          ex: [
            ['Dis-nous, Marc, tu ne nous as pas encore raconté ton week-end en vélo !', 'Tell us, Marc, you haven’t told us about your cycling weekend yet!'],
            ['D’ailleurs, ça me fait penser à un film qu’on a vu la semaine dernière…', 'By the way, that reminds me of a film we saw last week…'],
          ],
        },
      ),
      tip(
        b('Invite with an easy hook, never an interrogation', 'Tendre la perche, jamais interroger'),
        b(
          'Avoid abrupt questions like *« Pourquoi tu ne dis rien ? »* which embarrass quiet guests. Giving context first—**« Toi qui aimes cuisiner, tu as déjà essayé… ? »**—makes joining effortless.',
          'Évitez les remarques directes comme *« Pourquoi tu ne dis rien ? »* qui mettent mal à l’aise. Donner une petite accroche avant — **« Toi qui aimes cuisiner, tu as déjà testé… ? »** — permet de rebondir sans gêne.',
        ),
      ),
      flash(
        b('Bridges & gentle invitations', 'Passerelles et relances douces'),
        [
          ['tendez / tendre la perche', b('to give someone an opening', 'aider quelqu’un à prendre la parole')],
          ['En parlant de ça…', b('Speaking of which…', 'transition fluide vers un autre sujet')],
          ['Ça me fait penser à…', b('That reminds me of…', 'crée un lien naturel')],
          ['Pour revenir à ce que disait…', b('Going back to what … was saying', 'reprend un fil laissé de côté')],
          ['rester en retrait', b('to hang back / stay quiet', 'parler peu dans un groupe')],
        ],
      ),
      conj(
        'connaître',
        b('présent', 'présent'),
        [
          ['je', 'connais'],
          ['tu', 'connais'],
          ['il / elle', 'connaît'],
          ['nous', 'connaissons'],
          ['vous', 'connaissez'],
          ['ils / elles', 'connaissent'],
        ],
        {
          given: [0, 3],
          explain: b('Keep the circumflex î before t in il/elle connaît, and double ss in plural forms.', 'Gardez le î devant le t à il/elle connaît et les deux s au pluriel.'),
        },
      ),
      mc(
        P.best,
        [
          'Au fait, Nadia, toi qui connais bien l’Italie, tu nous conseilles plutôt Rome ou Bologne en automne ?',
          'Nadia, tu n’as pas dit un mot depuis vingt minutes, parle un peu !',
          'Bon, changeons de sujet tout de suite parce que celui-là est ennuyeux.',
          'Personne ne s’intéresse au travail alors parlons d’autre chose.',
        ],
        {
          fr: 'Nadia est restée silencieuse pendant que deux convives parlent de vacances :',
          explain: b('Linking the active topic to Nadia’s experience invites her in smoothly and warmly.', 'Relier le sujet en cours à l’expérience de Nadia lui tend la perche sans la gêner.'),
        },
      ),
      gap(
        P.completeText,
        'En ___ de voyages, ça me fait ___ à notre été en Corse ! D’ailleurs, tu ___ ce petit village près de Calvi, Alice ?',
        [['parlant'], ['penser'], ['connais']],
        {
          choices: [
            ['parlant', 'disant', 'racontant'],
            ['penser', 'croire', 'rêver'],
            ['connais', 'sais', 'vois'],
          ],
          explain: b('En parlant de (speaking of), ça me fait penser à (reminds me of), connaître + place (tu connais).', 'En parlant de, ça me fait penser à et connaître un lieu.'),
        },
      ),
      ord(
        P.order,
        'Pour revenir à ce que disait Paul, j’ai adoré ce livre.',
        {
          tr: 'Going back to what Paul was saying, I loved that book.',
          extra: ['jamais'],
          explain: b('Pour revenir à ce que disait… gracefully rescues an interrupted point.', 'Pour revenir à ce que disait… redonne de la place à une idée coupée.'),
        },
      ),
      dlg(
        b('At the middle of dinner', 'Au milieu du dîner'),
        b('Sophie keeps a four-person dinner lively when politics starts dragging on.', 'Sophie relance un dîner à quatre quand une discussion technique s’enlise.'),
        [['Sophie', 'f'], ['Lucas', 'm']],
        [
          [0, 'On pourrait parler des transports toute la nuit ! D’ailleurs, ça me fait penser à la grève dont parlait Karim tout à l’heure — tu es rentré comment hier, Karim ?', 'We could talk about transit all night! Actually, that reminds me of what Karim mentioned earlier—how did you get home yesterday, Karim?'],
          [1, {
            options: [
              'Bien vu d’avoir relancé Karim ! Moi aussi j’aimerais savoir s’il a pris le vélo sous la pluie.',
              'Pourquoi tu coupes notre débat sur les transports ?',
              'Karim n’a sûrement rien d’intéressant à dire là-dessus.',
            ],
            explain: b('Backing up the host’s bridge helps the quieter guest step right into the spotlight.', 'Appuyer la relance de l’hôte met aussitôt l’invité discret en confiance.'),
          }],
          [0, 'En plus, toi Lucas, tu connais ce nouveau quartier à vélo, non ?', 'Besides, Lucas, you know that new cycling route, don’t you?'],
          [1, {
            options: [
              'Oui, je le connais très bien ! La piste longe le canal, c’est super agréable le matin.',
              'Non, je sais ce quartier très bien.',
              'Je préfère qu’on reste sur les chiffres du budget.',
            ],
            explain: b('For places and areas, always use connaître (je le connais), never savoir.', 'Pour un lieu ou un quartier, on emploie connaître (je le connais), jamais savoir.'),
          }],
        ],
      ),
    ],
    [
      b('Give quiet guests an easy bridge: Toi qui connais / Toi qui aimes…', 'Tendre une perche précise aux plus discrets : Toi qui connais…'),
      b('Shift topics gently with En parlant de ça / Ça me fait penser à…', 'Changer de sujet en douceur : En parlant de ça / Ça me fait penser à…'),
      b('Rescue cut-off speakers using Pour revenir à ce que disait…', 'Redonner la parole à quelqu’un avec Pour revenir à ce que disait…'),
    ],
    [
      ['tendre la perche', b('to give an opening / lend a hand', 'aider à entrer dans la discussion')],
      ['en parlant de ça', b('speaking of which', 'pour rebondir sur un mot')],
      ['rester en retrait', b('to hang back', 'rester silencieux à l’écart')],
      ['revenir à', b('to go back to', 'reprendre un sujet')],
    ],
  ),

  lesson(
    C,
    3,
    ['cv-dinner-toasting', 'cv-table-trinquer'],
    b('Toasting, complimenting & wrapping up', 'Trinquer, complimenter et conclure'),
    b('Raise a natural toast, praise the food without overdoing it and wind down an evening warmly.', 'Porter un toast sincère, féliciter la cuisine avec goût et clore la soirée au bon moment.'),
    [
      b('Deliver a warm, brief toast in natural French', 'Porter un toast bref et chaleureux'),
      b('Compliment the meal and host authentically', 'Complimenter le repas et l’accueil avec naturel'),
      b('Signal the end of the evening politely as host or guest', 'Annoncer la fin de soirée avec tact'),
    ],
    13,
    [
      card(
        b('Toasts, compliments & warm goodbyes', 'Toasts, compliments et départs en douceur'),
        b(
          'Keep toasts warm and brief: **À votre santé !** · **Trinquons à nos retrouvailles !** · **Merci à tous d’être là ce soir.** At table, praise food warmly: **C’est un vrai délice, tu as la recette ?** · **Je me suis régalé !** And to wrap up naturally: **On passe au salon pour le café ?** or as a guest, **Il commence à se faire tard, on va vous laisser.**',
          'Gardez les toasts simples et sincères : **À votre santé !** · **Trinquons à nos retrouvailles !** · **Merci à tous d’être là ce soir.** Complimentez sans excès : **C’est un vrai délice, tu me donneras la recette ?** · **Je me suis régalé !** Et pour conclure : **On passe au salon pour la tisane ?** ou côté invité : **Il se fait tard, on va vous laisser.**',
        ),
        {
          ex: [
            ['À nos projets d’été et à cette belle soirée ensemble — santé !', 'To our summer plans and this lovely evening together—cheers!'],
            ['Merci encore pour ce festin, on a passé un moment génial.', 'Thanks again for this feast, we had a wonderful time.'],
          ],
        },
      ),
      trap(
        b('Eye contact & French toasting etiquette', 'Les yeux dans les yeux quand on trinque'),
        b(
          'When clinking glasses (**trinquer**), always look the other person in the eye—French superstition warns of bad luck otherwise! And avoid crossing arms over someone else’s clink. Say **Santé !** or **À la nôtre !** rather than *Chin-chin* in polite company.',
          'Quand on **trinque**, on regarde toujours son interlocuteur droit dans les yeux ! Évitez aussi de croiser les verres par-dessus les bras d’un autre convive. Préférez **Santé !** ou **À la nôtre !** plutôt que *Tchin-tchin* dans un cadre un peu soigné.',
        ),
      ),
      mc(
        P.best,
        [
          'Je me suis vraiment régalé ! Ta tarte aux poires est un délice, tu me donneras la recette ?',
          'La nourriture était mangeable, merci.',
          'Tu as dû travailler dix heures pour faire ça, non ?',
          'Bon, j’ai fini de manger, on peut partir maintenant ?',
        ],
        {
          fr: 'Vous voulez complimenter chaleureusement votre hôte après le dessert :',
          explain: b('« Je me suis régalé » and « un délice » sound genuine, warm and natural.', '« Je me suis régalé » et « un délice » sonnent sincères et enthousiastes.'),
        },
      ),
      pairs(
        P.match,
        [
          ['trinquer', b('to clink glasses / toast', 'lever son verre ensemble')],
          ['se régaler', b('to really enjoy a meal', 'trouver le repas délicieux')],
          ['un festin', b('a feast', 'repas généreux et savoureux')],
          ['À nos retrouvailles !', b('To getting together again!', 'Toast d’amitié')],
          ['Il se fait tard', b('It’s getting late', 'L’heure avance')],
        ],
      ),
      sort(
        b('Sort into Toasting / praising or Winding down the evening.', 'Classez : toast et compliments ou fin de soirée.'),
        [b('Toast & praise', 'Toast et compliments'), b('Winding down', 'Fin de soirée')],
        [
          ['Trinquons à cette belle année qui commence !', 0],
          ['Bon, il se fait tard, on va vous laisser.', 1],
          ['C’est un vrai délice, bravo au chef !', 0],
          ['On passe au salon pour une petite infusion ?', 1],
          ['À la tienne, et merci encore de l’accueil !', 0],
          ['On vous raccompagne jusqu’à la porte.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Levons nos verres ! ___ à nos projets et à cette soirée. Bravo pour le dîner, on s’est vraiment ___ ! Bon, il se fait ___, on va rentrer doucement.',
        [['Trinquons'], ['régalés'], ['tard']],
        {
          choices: [
            ['Trinquons', 'Buvons', 'Mangeons'],
            ['régalés', 'ennuyés', 'levés'],
            ['tard', 'tôt', 'vite'],
          ],
          explain: b('Trinquons (let’s toast), on s’est régalés (we loved the meal), il se fait tard (it’s getting late).', 'Trinquons, on s’est régalés (avec accord après on = nous ici) et il se fait tard.'),
        },
      ),
      dlg(
        b('Dessert and farewells', 'Le dessert et les au revoir'),
        b('Antoine raises a toast at dessert before guests head home.', 'Antoine porte un toast au dessert avant la fin du dîner.'),
        [['Antoine', 'm'], ['Chloé', 'f']],
        [
          [0, 'Avant de couper le gâteau, je voulais juste trinquer avec vous : merci d’avoir bravé la pluie pour venir ce soir !', 'Before we cut the cake, I just wanted to raise a glass with you: thanks for braving the rain to come tonight!'],
          [1, {
            options: [
              'À toi surtout, Antoine ! Merci de nous accueillir toujours aussi bien — santé !',
              'De rien, c’était le minimum vu la distance.',
              'Coupe vite le gâteau, on verra après.',
            ],
            explain: b('Echo the toast warmly by thanking the host back before clinking glasses.', 'Rendre la pareille à l’hôte avant de trinquer crée un beau moment.'),
          }],
          [0, 'Un café ou une tisane au salon pour digérer ?', 'A coffee or herbal tea in the living room to digest?'],
          [1, {
            options: [
              'Avec plaisir pour une petite tisane, et ensuite il se fera tard : on vous laissera dormir !',
              'Non, garde ton café, je pars sans rien dire.',
              'Oui, je compte rester jusqu’à trois heures du matin.',
            ],
            explain: b('Accepting briefly while signalling an upcoming departure helps everyone pace the goodbye.', 'Accepter une dernière boisson en annonçant le départ facilite la fin de soirée.'),
          }],
        ],
      ),
      write(
        b('Write a dinner toast or thank-you note', 'Écrire un toast ou un mot de remerciement'),
        b('Write a warm message (60–95 words) after hosting or attending a lively dinner with friends: mention the atmosphere, praise a dish or highlight with « se régaler » or « un délice », recall one fun table topic or toast, and close warmly on seeing everyone again soon.', 'Écrivez un message chaleureux (60–95 mots) après un dîner entre amis (en tant qu’hôte ou invité) : évoquez l’ambiance, complimentez un plat avec « se régaler » ou « un délice », rappelez un beau toast ou sujet de discussion et concluez sur l’envie de se revoir vite.'),
        60,
        95,
        [
          b('Warm mention of the table atmosphere', 'Évoquer l’ambiance conviviale de la table'),
          b('Praise the meal or hospitality naturally', 'Complimenter le repas ou l’accueil avec naturel'),
          b('Recall a toast or lively topic and invite a next time', 'Rappeler un toast ou sujet et proposer de se revoir'),
        ],
        'Merci encore pour cette magnifique soirée chez toi hier ! On s’est vraiment régalés du début à la fin — ton gratin était un vrai délice, il faudra absolument que tu me passes la recette. J’ai adoré la façon dont tout le monde a fini par rire autour du dessert quand on a trinqué aux projets d’été. À très vite chez nous la prochaine fois !',
        { phrases: ['On s’est vraiment régalés…', 'un vrai délice', 'on a trinqué à…', 'À très vite'] },
      ),
    ],
    [
      b('Raise genuine, brief toasts: Trinquons à… / Santé ! (with eye contact!).', 'Porter un toast simple et sincère : Trinquons à… / Santé ! (les yeux dans les yeux).'),
      b('Praise food effortlessly: Je me suis régalé / C’est un vrai délice.', 'Complimenter le repas : Je me suis régalé / C’est un vrai délice.'),
      b('Signal wrap-up smoothly: On passe au salon ? / Il se fait tard, on va vous laisser.', 'Clore avec douceur : On passe au salon ? / Il se fait tard, on va vous laisser.'),
    ],
    [
      ['trinquer', b('to clink glasses / toast', 'porter un toast')],
      ['se régaler', b('to enjoy a meal thoroughly', 'trouver le repas délicieux')],
      ['un délice', b('a treat / delicious dish', 'mets particulièrement réussi')],
      ['il se fait tard', b('it’s getting late', 'il est l’heure de partir')],
    ],
  ),
];

export default lessons;
