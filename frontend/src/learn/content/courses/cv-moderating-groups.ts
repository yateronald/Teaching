import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Leading a panel, roundtable or high-stakes group discussion in French demands authority wrapped in finesse. At C1 level, master how to frame complex issues cleanly at the opening, balance speaking time across assertive and quiet voices, interrupt without bruising egos and synthesise opposing viewpoints memorably.',
    'Animer une table ronde ou modérer une discussion exigeante en français réclame autorité et doigté. Au niveau C1, maîtrisez l’art de poser les enjeux dès l’ouverture, d’équilibrer les temps de parole, d’interrompre sans froisser et de synthétiser les divergences avec hauteur.',
  ),
  outcomes: [
    b('Open a panel cleanly by framing the issue and ground rules', 'Ouvrir un débat en posant les enjeux et le cadre'),
    b('Balance speaking time and interrupt gracefully when speakers run long', 'Équilibrer la parole et interrompre avec élégance'),
    b('Use subjunctive intervenir accurately to manage turn-taking', 'Maîtriser intervenir au subjonctif pour réguler les tours de parole'),
    b('Synthesise contrasting positions cleanly at the close', 'Synthétiser les points de vue divergents en clôture'),
  ],
};

const C = 'cv-moderating-groups';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['cv-mod-opening', 'cv-moderer-ouvrir'],
    b('Framing & launching a panel', 'Cadrer et lancer une table ronde'),
    b('Set the intellectual stakes concisely, introduce speakers crisply and hand over the first turn effortlessly.', 'Poser les enjeux avec précision, présenter les intervenants sans lourdeur et lancer le premier échange.'),
    [
      b('State the core tension clearly at the outset', 'Poser la problématique et les tensions dès l’ouverture'),
      b('Introduce panellists by relevance rather than full CV', 'Présenter les intervenants par leur angle plutôt que par un CV complet'),
      b('Hand the floor over smoothly with targeted opening prompts', 'Céder la parole sur une question précise et ouverte'),
    ],
    13,
    [
      card(
        b('Setting the stage with C1 precision', 'Poser le cadre dès les premières secondes'),
        b(
          'A strong moderator does not steal the spotlight—they frame the tension clearly so speakers shine: **La question qui nous réunit ce soir touche à un paradoxe central…** · **Pour éclairer ce débat, nous avons réuni trois regards complémentaires.** · **Je vous cède d’emblée la parole sur un point précis…** Keep bios sharp and tied to today’s debate.',
          'Un bon modérateur ne monopolise pas la scène : il éclaire la tension du débat pour mettre en valeur les voix réunies : **La question qui nous réunit touche à un paradoxe central…** · **Pour croiser les regards, nous accueillons trois voix complémentaires.** · **Je vous cède d’emblée la parole sur un point précis…** Évitez les biographies interminables.',
        ),
        {
          table: {
            head: [b('Phase', 'Temps'), b('Moderator phrasing', 'Formule du modérateur'), b('Strategic aim', 'Objectif')],
            rows: [
              [b('Hook', 'Accroche'), 'La question qui nous réunit soulève un vrai dilemme…', b('Signals stakes immediately', 'Pose l’enjeu dès le départ')],
              [b('Rules', 'Cadre'), 'Nous fonctionnerons par échanges courts pour croiser les vues.', b('Sets brisk tempo', 'Installe un rythme vif')],
              [b('Intro', 'Présentation'), 'À ma droite, Clara, qui suit ce dossier depuis dix ans.', b('Ties speaker to topic', 'Relie l’invité au thème')],
              [b('Launch', 'Lancement'), 'Pour ouvrir le bal, quel constat tirez-vous ?', b('Triggers focused reply', 'Évite les longs monologues')],
            ],
          },
          ex: [
            ['Pour ouvrir nos échanges sans détour : cette transition est-elle tenable socialement ?', 'To open our exchange directly: is this transition socially sustainable?'],
            ['Nous avons quarante minutes pour confronter deux visions très contrastées — à vous !', 'We have forty minutes to test two sharply contrasting views—over to you!'],
          ],
        },
      ),
      tip(
        b('Ask a concrete opening question, never « Présentez-vous »', 'Lancez sur un enjeu, jamais sur « Présentez-vous »'),
        b(
          'Opening with *« Racontez-nous votre parcours »* invites a ten-minute monologue. Instead, hand the mic with a clear angle: **« Avant d’entrer dans les solutions, quel point de blocage vous frappe le plus aujourd’hui ? »**',
          'Ouvrir par *« Racontez-nous votre parcours »* déclenche aussitôt dix minutes de monologue. Cédez plutôt la parole sur un angle vif : **« Avant d’envisager des solutions, quel point de blocage vous semble le plus critique ? »**',
        ),
      ),
      flash(
        b('Panel-opening vocabulary', 'Lexique d’ouverture de débat'),
        [
          ['croiser les regards', b('to bring perspectives together', 'confronter plusieurs points de vue')],
          ['sans détour', b('straight away / directly', 'sans préambule inutile')],
          ['céder la parole à', b('to hand the floor to', 'donner le tour de parole')],
          ['un point de blocage', b('a sticking point / bottleneck', 'ce qui freine ou divise')],
          ['ouvrir le bal', b('to kick things off', 'lancer la première intervention')],
        ],
      ),
      mc(
        P.best,
        [
          'Pour croiser les regards sans détour : quel constat tirez-vous de ces deux années sur le terrain ?',
          'Je vais d’abord lire vos biographies pendant dix minutes, ensuite vous parlerez de ce que vous voulez.',
          'Parlez librement de votre parcours depuis vos études universitaires.',
          'Nous sommes tous d’accord sur le sujet, alors confirmons simplement nos idées.',
        ],
        {
          fr: 'Vous lancez une table ronde sur la réforme urbaine devant un public attentif :',
          explain: b('« Croiser les regards sans détour » plus a targeted prompt sets a crisp, substantive tone immediately.', '« Croiser les regards sans détour » suivi d’une question ciblée lance un débat dynamique.'),
        },
      ),
      sort(
        b('Sort into Effective C1 moderation or Weak / unfocused chairing.', 'Classez : animation C1 maîtrisée ou cadrage flou / lourd.'),
        [b('Crisp C1 framing', 'Cadrage C1 précis'), b('Weak chairing', 'Animation floue')],
        [
          ['Voici le paradoxe sur lequel j’aimerais vous entendre.', 0],
          ['Bon, chacun parle un peu de ce qu’il veut ce soir.', 1],
          ['Nous privilégierons des réponses courtes pour favoriser le rebond.', 0],
          ['Je vais d’abord vous résumer toute mon opinion personnelle.', 1],
          ['À ma gauche, Malik, qui apporte le regard des usagers.', 0],
          ['Racontez-nous toute votre carrière en détail.', 1],
        ],
      ),
      gap(
        P.completeText,
        'La question qui nous ___ touche à un véritable paradoxe. Pour ___ les regards, je vous ___ d’emblée la parole sur un point précis.',
        [['réunit'], ['croiser'], ['cède']],
        {
          choices: [
            ['réunit', 'sépare', 'divise'],
            ['croiser', 'cacher', 'fermer'],
            ['cède', 'prends', 'garde'],
          ],
          explain: b('la question qui nous réunit, croiser les regards, céder la parole.', 'Tournures C1 de modération : la question qui nous réunit, croiser les regards, céder la parole.'),
        },
      ),
      ord(
        P.order,
        'Pour ouvrir nos échanges, quel constat vous frappe le plus ?',
        {
          tr: 'To open our exchange, what observation strikes you most?',
          extra: ['frappait'],
          explain: b('Pour ouvrir nos échanges + focused present-tense prompt keeps the opener crisp.', 'Pour ouvrir nos échanges + question directe au présent donne du nerf au début.'),
        },
      ),
      pairs(
        P.match,
        [
          ['poser les enjeux', b('to lay out the stakes', 'définir ce qui est en jeu')],
          ['donner d’emblée la parole', b('to give the floor right away', 'lancer aussitôt un intervenant')],
          ['favoriser le rebond', b('to encourage back-and-forth', 'permettre les réactions croisées')],
          ['monopoliser le micro', b('to hog the mic', 'parler trop longtemps seul')],
          ['en filigrane', b('implicitly / beneath the surface', 'en arrière-plan du propos')],
        ],
      ),
    ],
    [
      b('Frame a clear tension or paradox rather than giving personal speeches.', 'Poser un paradoxe ou un enjeu net plutôt que monopoliser le début.'),
      b('Introduce speakers through their relevance to today’s debate.', 'Présenter les intervenants par leur angle utile au débat.'),
      b('Ask pointed opening questions that prevent 10-minute CVs.', 'Lancer avec une question précise pour éviter les longs monologues.'),
    ],
    [
      ['croiser les regards', b('to bring viewpoints together', 'confronter des perspectives')],
      ['céder la parole', b('to yield / hand over the floor', 'passer le tour de parole')],
      ['sans détour', b('straight to the point', 'sans fioriture inutile')],
      ['un point de blocage', b('a sticking point', 'nœud du problème')],
    ],
  ),

  lesson(
    C,
    2,
    ['cv-mod-steering', 'cv-moderer-recadrer'],
    b('Balancing voices & interrupting with grace', 'Équilibrer les voix et interrompre avec tact'),
    b('Cut off long-winded speakers diplomatically, bring in quieter participants and refocus drifting tangents.', 'Couper un orateur prolixe sans le froisser, relancer les plus discrets et recentrer les digressions.'),
    [
      b('Interrupt gracefully by praising the point just made', 'Interrompre avec tact en valorisant l’idée lancée'),
      b('Conjugate intervenir in the present subjunctive for balanced turn-taking', 'Conjuguer intervenir au subjonctif présent pour réguler les tours'),
      b('Bridge smoothly between opposing panellists', 'Relier deux intervenants aux avis opposés'),
    ],
    13,
    [
      card(
        b('Stepping in without bruising egos', 'Couper la parole sans froisser'),
        b(
          'Interrupting someone smoothly requires validating their point in the same breath: **Je me permets de vous interrompre sur ce point très fort, afin que chacun puisse intervenir.** · **Gardons cet argument précieux pour la suite ; j’aimerais entendre la réaction de Claire.** · **Si vous le voulez bien, revenons au cœur de notre question.**',
          'Interrompre avec grâce consiste à valoriser l’idée au moment même où l’on reprend la main : **Je me permets de vous interrompre sur cette idée forte, afin que chacun puisse intervenir.** · **Gardons ce point précieux ; j’aimerais maintenant entendre la réaction de Claire.** · **Si vous le permettez, recentrons un instant sur l’enjeu initial.**',
        ),
        {
          ex: [
            ['Avant que vous n’interveniez sur le budget, laissons Marc répondre sur le calendrier.', 'Before you jump in on the budget, let’s let Marc respond on the timeline.'],
            ['C’est un point essentiel — et il appelle justement une réponse de l’autre côté de la table !', 'That’s a key point—and it specifically calls for a reply from the other side of the table!'],
          ],
        },
      ),
      trap(
        b('Never say « Taisez-vous » or « C’est hors sujet ! »', 'Évitez le rappel à l’ordre sec'),
        b(
          'Saying *« Vous débordez »* or *« Ce n’est pas le sujet »* puts panellists on the defensive in front of an audience. Pivot through **time stewardship** and **curiosity**: **Le temps file et j’aimerais qu’on puisse croiser ce point avec l’avis d’Inès.**',
          'Dire *« Vous débordez »* ou *« C’est hors sujet »* humilie un intervenant devant la salle. Appuyez-vous plutôt sur le **temps partagé** et la **curiosité** : **Le temps avance vite et j’aimerais croiser votre remarque avec le regard d’Inès.**',
        ),
      ),
      flash(
        b('Graceful interruption & steering tools', 'Outils d’interruption et de recentrage'),
        [
          ['Je me permets de rebondir…', b('If I may jump in on that…', 'interruption douce et positive')],
          ['recentrer le débat', b('to refocus the debate', 'ramener au sujet principal')],
          ['donner la réplique à', b('to give the right of reply to', 'passer la balle en réaction')],
          ['le temps nous est compté', b('we are short on time', 'excuse diplomatique imparable')],
          ['faire entendre une autre voix', b('to bring in another voice', 'équilibrer la table')],
        ],
      ),
      conj(
        'intervenir',
        b('subjonctif présent', 'subjonctif présent'),
        [
          ['que j’', 'intervienne'],
          ['que tu', 'interviennes'],
          ['qu’il / elle', 'intervienne'],
          ['que nous', 'intervenions'],
          ['que vous', 'interveniez'],
          ['qu’ils / elles', 'interviennent'],
        ],
        {
          given: [0, 3],
          explain: b('Two stems like venir: intervienn- (with double n) vs interven- (nous/vous).', 'Deux radicaux comme venir : intervienn- (double n) contre interven- (nous/vous).'),
        },
      ),
      mc(
        P.best,
        [
          'Je me permets de vous interrompre sur cette formule très juste : le temps file et j’aimerais que chacun puisse intervenir sur ce point.',
          'Excusez-moi, vous parlez depuis beaucoup trop longtemps, passez le micro.',
          'Ce que vous dites n’a plus aucun rapport avec notre thème.',
          'Silence s’il vous plaît, c’est au tour du suivant maintenant.',
        ],
        {
          fr: 'Un intervenant parle depuis huit minutes sans s’arrêter et vous devez rééquilibrer la table ronde :',
          explain: b('Validating a phrase (« formule très juste ») while invoking collective time makes the cut feel fair.', 'Saluer un passage tout en invoquant le temps partagé rend la coupure élégante.'),
        },
      ),
      gap(
        P.completeText,
        'Je me ___ de vous arrêter un instant sur cette idée forte, afin que votre voisin ___ à son tour. Revenons ensuite, si vous le voulez ___, au cœur du sujet.',
        [['permets'], ['intervienne'], ['bien']],
        {
          choices: [
            ['permets', 'laisse', 'force'],
            ['intervienne', 'intervient', 'interviendra'],
            ['bien', 'bon', 'vrai'],
          ],
          explain: b('je me permets de, afin que + subjunctive intervienne, si vous le voulez bien.', 'Formules C1 : je me permets de, afin que + subjonctif intervienne, si vous le voulez bien.'),
        },
      ),
      ord(
        P.order,
        'Le temps nous est compté pour que chacun intervienne.',
        {
          tr: 'Our time is limited so that everyone can weigh in.',
          extra: ['intervient'],
          explain: b('pour que takes the subjunctive intervienne rather than indicative intervient.', 'pour que appelle le subjonctif intervienne.'),
        },
      ),
      dlg(
        b('Managing a heated exchange', 'Réguler un échange vif'),
        b('On a panel, Antoine keeps talking over Nadia while drifting into technical jargon.', 'En table ronde, Antoine coupe la parole à Nadia et s’éloigne du cœur du sujet.'),
        [['Vous (Modérateur)', 'f'], ['Antoine', 'm']],
        [
          [0, 'Antoine, je me permets de vous interrompre une seconde sur cette remarque : vous venez de pointer un vrai dilemme, mais j’aimerais d’abord laisser Nadia achever son idée.', 'Antoine, allow me to step in for a second on that remark: you’ve just pointed to a real dilemma, yet I’d first like to let Nadia finish her point.'],
          [1, {
            options: [
              'Bien sûr, pardon Nadia — je reprendrai sur le volet économique juste après.',
              'Non, c’est urgent, il faut que je corrige son chiffre tout de suite !',
              'Bon, je ne dis plus rien jusqu’à la fin alors.',
            ],
            explain: b('A well-moderated interruption makes it easy for the speaker to yield gracefully.', 'Une coupure respectueuse permet à l’orateur de céder le tour avec élégance.'),
          }],
          [0, 'Merci Antoine. Nadia, en trente secondes avant que nous n’élargissions à la salle : comment répondez-vous à cet argument ?', 'Thanks Antoine. Nadia, in thirty seconds before we open to the floor: how do you answer that point?'],
          [1, {
            options: [
              'Très volontiers — je trouve d’ailleurs le recadrage utile pour clarifier la suite.',
              'Ce débat est beaucoup trop dirigé.',
              'Il va falloir au moins dix minutes de plus.',
            ],
            explain: b('Setting a gentle frame (« en trente secondes ») keeps momentum crisp without tension.', 'Poser un repère de temps (« en trente secondes ») dynamise la fin du tour.'),
          }],
        ],
      ),
    ],
    [
      b('Interrupt by validating first: Je me permets de vous interrompre sur ce point fort…', 'Interrompre en valorisant d’abord : Je me permets de vous interrompre sur ce point fort…'),
      b('Invoke shared time rather than blame: Le temps nous est compté afin que chacun intervienne.', 'Invoquer le temps collectif plutôt que reprocher : Le temps nous est compté…'),
      b('Use the subjunctive of intervenir (qu’il intervienne, que nous intervenions).', 'Maîtriser le subjonctif de intervenir (qu’il intervienne, que nous intervenions).'),
    ],
    [
      ['recentrer', b('to bring back into focus', 'ramener au sujet central')],
      ['donner la réplique', b('to invite a counter-response', 'proposer de répondre')],
      ['le temps est compté', b('time is tight / limited', 'contrainte horaire')],
      ['rebondir sur', b('to build/follow up on', 'reprendre un propos pour enchaîner')],
    ],
  ),

  lesson(
    C,
    3,
    ['cv-mod-synthesising', 'cv-moderer-synthetiser'],
    b('Synthesising divergent views & closing', 'Synthétiser les divergences et conclure'),
    b('Distil a complex debate into clear points of convergence and open questions without taking sides.', 'Dégager avec impartialité les points d’accord, les lignes de fracture et l’ouverture finale.'),
    [
      b('Map consensus and disagreement neutrally (points de convergence / ligne de fracture)', 'Cartographier accords et divergences avec neutralité'),
      b('Avoid picking a winner while still sounding decisive', 'Conclure avec hauteur sans prendre parti'),
      b('Write a crisp C1 moderator synthesis and closing', 'Rédiger une synthèse et clôture de modération C1'),
    ],
    13,
    [
      card(
        b('Neutral, incisive C1 synthesis', 'Une synthèse neutre et percutante'),
        b(
          'At the end of a rich discussion, audiences remember clarity, not a transcript. Group what emerged into **convergences** and **tensions**: **Si un point fait consensus ce soir, c’est…** · **La véritable ligne de fracture porte plutôt sur…** · **Au-delà de nos désaccords, trois pistes émergent.** Leave the audience with a sharp takeaway.',
          'En fin de débat, le public retient la clarté d’ensemble, pas un compte rendu exhaustif. Organisez l’échange autour des **convergences** et des **tensions** : **S’il est un point qui rassemble ce soir, c’est…** · **La véritable ligne de fracture porte plutôt sur…** · **Au-delà des nuances, trois pistes se dégagent.**',
        ),
        {
          ex: [
            ['On observe un large consensus sur l’urgence d’agir, mais une vraie divergence sur la méthode.', 'We see broad consensus on the urgency to act, yet a real split on the method.'],
            ['Je retiens surtout cette formule lancée tout à l’heure : innover sans exclure.', 'Above all I take away the phrase dropped earlier: innovate without excluding.'],
          ],
        },
      ),
      culture(
        b('La hauteur de vue in French public debate', 'La « hauteur de vue » dans l’animation française'),
        b(
          'French audiences prize a moderator’s **hauteur de vue**—the ability to rise above small clashes, extract the deeper philosophical or practical question at stake, and close on a thoughtful formula without dictating who was “right”.',
          'Le public francophone apprécie tout particulièrement la **hauteur de vue** d’un modérateur : savoir s’élever au-dessus des piques, dégager l’enjeu de fond et clore sur une formule juste sans désigner de vainqueur.',
        ),
      ),
      mc(
        P.best,
        [
          'S’il est un point de convergence entre vous, c’est l’objectif final ; la ligne de fracture reste sur le rythme de mise en œuvre.',
          'En conclusion, je pense que Madame Martin a raison sur toute la ligne et que Monsieur Petit s’est trompé.',
          'Nous avons dit beaucoup de choses très différentes, merci et bonne soirée.',
          'Personne n’a réussi à se mettre d’accord, donc le débat n’a servi à rien.',
        ],
        {
          fr: 'Vous prononcez les deux phrases de synthèse finales d’une table ronde animée :',
          explain: b('Identifying shared ground plus the exact fault line demonstrates impartial C1 synthesis.', 'Dégager le socle commun et la ligne de fracture montre une synthèse impartiale de niveau C1.'),
        },
      ),
      pairs(
        P.match,
        [
          ['un point de convergence', b('an area of agreement', 'ce qui rapproche les avis')],
          ['une ligne de fracture', b('a fault line / core divide', 'point central de désaccord')],
          ['la hauteur de vue', b('broad perspective / big-picture poise', 'capacité à prendre du recul')],
          ['dégager des pistes', b('to draw out paths forward', 'identifier des solutions')],
          ['en guise de conclusion', b('by way of conclusion', 'pour clore le propos')],
        ],
      ),
      sort(
        b('Sort into Highlighting agreement or Framing divergence neutrally.', 'Classez : dégager une convergence ou formuler une divergence avec neutralité.'),
        [b('Convergence', 'Accord dégagé'), b('Neutral divergence', 'Divergence cadrée')],
        [
          ['Un socle commun se dessine nettement sur la priorité.', 0],
          ['Le clivage porte davantage sur le financement.', 1],
          ['Tous les intervenants s’accordent sur ce diagnostic.', 0],
          ['Deux approches très contrastées subsistent sur la méthode.', 1],
          ['Sur le constat, vos analyses se rejoignent largement.', 0],
          ['Reste une question ouverte quant à l’échelle d’action.', 1],
        ],
      ),
      gap(
        P.completeText,
        'En ___ de conclusion, si nos échanges ___ un large accord sur l’urgence, la vraie ___ de fracture demeure sur la gouvernance.',
        [['guise'], ['dégagent'], ['ligne']],
        {
          choices: [
            ['guise', 'forme', 'fin'],
            ['dégagent', 'cachent', 'brisent'],
            ['ligne', 'route', 'pente'],
          ],
          explain: b('en guise de conclusion, dégager un accord, ligne de fracture.', 'Tournures C1 : en guise de conclusion, dégager un accord, ligne de fracture.'),
        },
      ),
      dlg(
        b('Wrapping up a lively roundtable', 'Clôturer une table ronde animée'),
        b('After a lively panel on remote work, the moderator wraps up with one panellist.', 'Après un débat vif sur le télétravail, la modératrice conclut avec l’un des intervenants.'),
        [['Modératrice', 'f'], ['Intervenant', 'm']],
        [
          [0, 'Nous arrivons au terme de notre heure : avant la synthèse finale, un dernier mot en vingt secondes sur ce qui vous semble non négociable ?', 'We’re reaching the end of our hour: before the final wrap-up, one last word in twenty seconds on what feels non-negotiable to you?'],
          [1, {
            options: [
              'Préserver des temps de rencontre réels — le lien collectif ne survit pas au tout-écran.',
              'J’ai besoin de cinq minutes pour relire toutes mes statistiques.',
              'Je n’ai rien d’autre à ajouter, j’ai déjà tout dit.',
            ],
            explain: b('A sharp, quotable final formula gives the moderator great material for closing.', 'Une formule nette et marquante facilite la synthèse de clôture.'),
          }],
          [0, 'Merci pour cette formule claire ! En guise de conclusion, je retiens que l’enjeu n’est plus pour ou contre le télétravail, mais comment concilier souplesse et lien humain.', 'Thank you for that crisp line! To close, what stands out is that the issue is no longer for or against remote work, but how to reconcile flexibility with human connection.'],
          [1, {
            options: [
              'C’est exactement le fil rouge de nos échanges — merci pour la qualité de la modération !',
              'Vous n’avez pas mentionné mon entreprise dans votre conclusion.',
              'Il aurait fallu trancher plus nettement en ma faveur.',
            ],
            explain: b('Reframing a binary debate into a synthesis question is hallmark C1 moderation.', 'Dépasser le pour/contre vers une vraie question de synthèse signe une modération C1.'),
          }],
        ],
      ),
      write(
        b('Synthesise and close a panel discussion', 'Synthétiser et clore un débat'),
        b('Write a C1 moderator closing statement (100–145 words) after a lively group discussion on cities banning cars from historic centres: thank the speakers, map out one area of consensus (« point de convergence / socle commun »), identify the main divide impartially (« ligne de fracture / clivage »), echo a memorable phrase from the exchange, and close with an open question for the room.', 'Rédigez le mot de clôture d’un modérateur de niveau C1 (100–145 mots) après un débat sur la piétonnisation des centres historiques : remerciez les intervenants, dégagez un point de convergence, situez la ligne de fracture avec impartialité, reprenez une formule marquante entendue en séance et concluez sur une ouverture pour le public.'),
        100,
        145,
        [
          b('Highlight shared ground neutrally without favouring one side', 'Dégager un socle commun avec neutralité'),
          b('Articulate the core fault line crisply (ligne de fracture)', 'Formuler la ligne de fracture avec précision'),
          b('Close with hauteur de vue and an open takeaway question', 'Conclure avec hauteur de vue et une question d’ouverture'),
        ],
        'Merci à tous les quatre pour la franchise et la tenue de nos échanges. En guise de conclusion, un premier point de convergence se dégage nettement : chacun reconnaît l’urgence d’apaiser des centres anciens aujourd’hui saturés. La véritable ligne de fracture porte davantage sur le calendrier et l’accompagnement des commerces de proximité : faut-il un basculement rapide ou des étapes progressives ? Comme le résumait justement l’un de vous à l’instant, l’enjeu n’est pas de fermer la ville, mais d’en réinventer l’accès. Au-delà de nos désaccords de méthode, trois pistes concrètes restent sur la table — et c’est peut-être à vous, dans la salle, de nous dire dès demain laquelle mérite d’être testée en premier.',
        { phrases: ['En guise de conclusion…', 'point de convergence', 'La véritable ligne de fracture…', 'Au-delà de nos désaccords…'] },
      ),
    ],
    [
      b('Structure closings cleanly: points de convergence + ligne de fracture + pistes.', 'Structurer la fin : points de convergence + ligne de fracture + pistes.'),
      b('Quote a sharp phrase from the panel to tie the room together.', 'Reprendre une formule forte entendue en séance pour unifier la clôture.'),
      b('Maintain hauteur de vue without declaring a personal winner.', 'Garder une hauteur de vue impartiale sans désigner de gagnant.'),
    ],
    [
      ['un point de convergence', b('a point of agreement', 'terrain d’entente')],
      ['une ligne de fracture', b('a core divide', 'axe principal de désaccord')],
      ['en guise de conclusion', b('by way of conclusion', 'pour conclure')],
      ['la hauteur de vue', b('big-picture perspective', 'recul analytique')],
    ],
  ),
];

export default lessons;
