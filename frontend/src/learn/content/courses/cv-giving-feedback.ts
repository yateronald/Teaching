import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Honest feedback does not have to sting. At B2 level, learn how to ground critique in concrete strengths, voice reservations tactfully without attacking the person, invite dialogue and receive feedback with poise so a team moves forward together.',
    'Un retour honnête n’a pas besoin de blesser. Au niveau B2, apprenez à appuyer vos remarques sur des points forts précis, formuler vos réserves avec tact sans viser la personne, ouvrir le dialogue et accueillir la critique avec recul pour avancer ensemble.',
  ),
  outcomes: [
    b('Anchor feedback in concrete, credible praise', 'Ancrer son retour dans des points forts concrets'),
    b('Frame gaps diplomatically without putting people on the defensive', 'Formuler des réserves avec diplomatie sans braquer'),
    b('Use subjunctive pouvoir to suggest improvements constructively', 'Employer pouvoir au subjonctif pour ouvrir des pistes'),
    b('Receive feedback calmly and co-build concrete next steps', 'Accueillir un retour avec calme et co-construire la suite'),
  ],
};

const C = 'cv-giving-feedback';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['cv-feedback-praising', 'cv-retour-valoriser'],
    b('Praising strengths credibly', 'Valoriser les points forts avec justesse'),
    b('Move past empty compliments and name precisely what works before pointing out any gaps.', 'Dépasser les compliments vagues pour nommer précisément ce qui fonctionne avant toute réserve.'),
    [
      b('Replace generic praise with specific observations', 'Remplacer les compliments vagues par du concret'),
      b('Highlight structure and effort naturally', 'Souligner la clarté et le travail accompli'),
      b('Set a collaborative tone from the opening sentence', 'Installer un climat de confiance dès le départ'),
    ],
    13,
    [
      card(
        b('Why specific praise earns trust', 'Pourquoi l’éloge précis met en confiance'),
        b(
          'A rushed *« C’est super, mais… »* sounds like a trap—people brace for the *mais*. Credible B2 feedback names **exactly what worked and why**: **Ce qui fonctionne particulièrement bien, c’est…** · **J’ai été frappé par la clarté de…** · **On sent un vrai travail de fond sur…** · **L’ensemble tient vraiment la route.**',
          'Un *« C’est super, mais… »* expédié met aussitôt sur la défensive : chacun attend le *mais*. Un retour solide de niveau B2 nomme **ce qui fonctionne et pourquoi** : **Ce qui fonctionne particulièrement bien, c’est…** · **J’ai été frappé par la clarté de…** · **On sent un vrai travail de fond sur…** · **L’ensemble tient vraiment la route.**',
        ),
        {
          table: {
            head: [b('Angle', 'Angle'), b('Credible B2 phrase', 'Formule B2 crédible'), b('What it signals', 'Message envoyé')],
            rows: [
              [b('Effectiveness', 'Efficacité'), 'Ce qui fonctionne bien, c’est…', b('Notices concrete impact', 'Montre une lecture attentive')],
              [b('Clarity', 'Clarté'), 'J’ai été frappé par la fluidité de…', b('Pinpoints strong passage', 'Valorise la structure')],
              [b('Effort', 'Travail'), 'On sent un vrai travail de fond sur…', b('Recognises preparation', 'Reconnaît l’engagement')],
              [b('Overall', 'Ensemble'), 'La base est très solide.', b('Reassures before critique', 'Rassure sur l’essentiel')],
            ],
          },
          ex: [
            ['Ce qui fonctionne particulièrement bien dans ton dossier, c’est l’accroche chiffrée.', 'What works particularly well in your file is the data-backed opening.'],
            ['On sent un vrai travail de fond sur la comparaison des deux marchés.', 'You can tell real groundwork went into comparing the two markets.'],
          ],
        },
      ),
      tip(
        b('Replace « mais » with « et » or a pause', 'Remplacer « mais » par une vraie respiration'),
        b(
          'When you follow praise with **mais**, listeners mentally erase the compliment. Finish praising genuinely, pause, then introduce suggestions as a separate step: **Pour aller encore plus loin, on pourrait regarder deux points.**',
          'Enchaîner un compliment avec **mais** efface souvent tout ce qui précède. Terminez d’abord votre remarque positive, marquez une pause, puis ouvrez les pistes : **Pour aller encore plus loin, on pourrait regarder deux points.**',
        ),
      ),
      flash(
        b('Credible praise vocabulary', 'Vocabulaire de la valorisation'),
        [
          ['un travail de fond', b('thorough groundwork', 'recherche et préparation sérieuses')],
          ['tenir la route', b('to hold together well', 'être cohérent et convaincant')],
          ['être frappé par', b('to be struck by', 'remarquer vivement')],
          ['mettre en valeur', b('to highlight / showcase', 'rendre plus visible')],
          ['pour aller plus loin', b('to take it a step further', 'transition positive vers les pistes')],
        ],
      ),
      mc(
        P.best,
        [
          'J’ai été frappé par la clarté de ta présentation, et on sent un vrai travail de fond sur les exemples clients.',
          'C’est bien mais il y a pas mal de problèmes quand même.',
          'Tu as travaillé, c’est déjà ça de pris.',
          'Franchement ce n’est pas mal du tout pour un premier essai.',
        ],
        {
          fr: 'Vous ouvrez un débriefing avec une collègue sur son projet :',
          explain: b('Naming specific strengths (clarté, exemples) shows real attention and avoids patronising tone.', 'Nommer des points précis montre une écoute sérieuse et évite toute condescendance.'),
        },
      ),
      sort(
        b('Sort into Specific, grounded praise or Empty / patronising compliment.', 'Classez : compliment précis et crédible ou remarque vague / maladroite.'),
        [b('Grounded praise', 'Éloge précis'), b('Vague or clumsy', 'Vague ou maladroit')],
        [
          ['Ce qui accroche tout de suite, c’est ton exemple d’ouverture.', 0],
          ['Oui, c’est pas mal du tout, mais bon…', 1],
          ['On sent un vrai travail de fond sur les chiffres.', 0],
          ['Tu as bien essayé, bravo pour l’effort.', 1],
          ['La structure tient vraiment la route du début à la fin.', 0],
          ['C’est sympa, sans plus.', 1],
        ],
      ),
      gap(
        P.completeText,
        'La base est très ___. Ce qui ___ particulièrement bien, c’est la transition vers le bilan : on ___ un vrai travail de fond derrière chaque chiffre.',
        [['solide'], ['fonctionne'], ['sent']],
        {
          choices: [
            ['solide', 'fragile', 'floue'],
            ['fonctionne', 'travaille', 'roule'],
            ['sent', 'croit', 'pense'],
          ],
          explain: b('base solide, ce qui fonctionne bien, on sent un travail de fond.', 'Collocations naturelles : base solide, ce qui fonctionne bien, on sent un travail de fond.'),
        },
      ),
      ord(
        P.order,
        'J’ai été frappée par la clarté de ton argumentation.',
        {
          tr: 'I was struck by the clarity of your argument.',
          extra: ['doute'],
          explain: b('J’ai été frappé(e) par + noun phrase highlights a clear strength.', 'J’ai été frappé(e) par + groupe nominal met en valeur un point fort.'),
        },
      ),
      pairs(
        P.match,
        [
          ['tenir la route', b('to hold up well / be solid', 'être cohérent et fiable')],
          ['un travail de fond', b('in-depth groundwork', 'préparation rigoureuse')],
          ['mettre en lumière', b('to bring to light / highlight', 'rendre clair et visible')],
          ['aller plus loin', b('to take things further', 'approfondir une base déjà bonne')],
          ['la prise de recul', b('stepping back / perspective', 'capacité à analyser avec hauteur')],
        ],
      ),
    ],
    [
      b('Be specific: Ce qui fonctionne bien, c’est… / On sent un vrai travail de fond sur…', 'Être précis : Ce qui fonctionne bien, c’est… / On sent un vrai travail de fond sur…'),
      b('Pause instead of erasing praise with a rushed « mais ».', 'Éviter d’effacer l’éloge par un « mais » immédiat.'),
      b('Pivot toward improvements with Pour aller plus loin…', 'Introduire les ajustements avec Pour aller plus loin…'),
    ],
    [
      ['un travail de fond', b('thorough groundwork', 'travail approfondi en amont')],
      ['tenir la route', b('to hold together / be convincing', 'être solide et cohérent')],
      ['être frappé(e) par', b('to be impressed/struck by', 'remarquer fortement')],
      ['mettre en valeur', b('to highlight', 'valoriser un élément')],
    ],
  ),

  lesson(
    C,
    2,
    ['cv-feedback-critique', 'cv-retour-nuancer'],
    b('Voicing gaps diplomatically', 'Formuler des réserves avec tact'),
    b('Point out flaws in a draft or plan clearly without attacking the author’s competence.', 'Signaler les faiblesses d’un travail avec franchise et bienveillance, sans attaquer la personne.'),
    [
      b('Focus critique on the deliverable rather than the person', 'Cibler le document plutôt que la personne'),
      b('Use hedged B2 phrases (Là où ça coince, On gagnerait à…)', 'Employer des formules nuancées (Là où ça coince, On gagnerait à…)'),
      b('Conjugate pouvoir in the present subjunctive for tactful clauses', 'Maîtriser pouvoir au subjonctif présent pour nuancer'),
    ],
    13,
    [
      card(
        b('Targeting the work, never the ego', 'Viser le projet, jamais l’ego'),
        b(
          'Replacing *« Tu t’es trompé »* with impersonal or shared framing lowers tension instantly: **Là où ça coince encore un peu, à mon sens…** · **Ce passage prête peut-être à confusion.** · **On gagnerait à clarifier la conclusion.** · **Si je peux me permettre une réserve…** Notice how **on** includes you in the solution.',
          'Remplacer *« Tu t’es trompé »* par une tournure impersonnelle ou collective fait baisser la tension : **Là où ça coince encore un peu, à mon sens…** · **Ce passage prête peut-être à confusion.** · **On gagnerait à clarifier la conclusion.** · **Si je peux me permettre une réserve…** Le **on** vous associe à la solution.',
        ),
        {
          ex: [
            ['Là où ça coince encore un peu, c’est sur le calendrier du lancement.', 'Where things still snag a little is on the launch timeline.'],
            ['Pour que le client puisse s’y retrouver dès le début, on gagnerait à résumer les chiffres.', 'So that the client can find their bearings from the start, we’d gain by summarising the figures.'],
          ],
        },
      ),
      trap(
        b('Avoid « Tu aurais dû » and absolute labels', 'Bannissez « Tu aurais dû » et les jugements secs'),
        b(
          '**Tu aurais dû vérifier** sounds scolding because the past cannot be undone. Keep feedback forward-looking with **Ce serait plus lisible si…**, **Il manque peut-être un lien entre…**, or **Pour éviter qu’on puisse mal l’interpréter…**',
          '**Tu aurais dû vérifier** sonne comme un reproche sur le passé. Restez tourné vers l’amélioration : **Ce serait plus lisible si…**, **Il manque peut-être un lien entre…**, ou **Pour éviter qu’on puisse mal l’interpréter…**',
        ),
      ),
      flash(
        b('Diplomatic critique phrases', 'Formules de critique constructive'),
        [
          ['Là où ça coince encore…', b('Where it still snags…', 'désigne le point précis à revoir')],
          ['On gagnerait à…', b('We/one would benefit from…', 'suggestion collaborative')],
          ['prêter à confusion', b('to be misleading / ambiguous', 'pouvoir être mal compris')],
          ['Si je peux me permettre une réserve…', b('If I may raise one reservation…', 'atténue une objection')],
          ['à mon sens', b('in my view', 'marque une opinion personnelle')],
        ],
      ),
      conj(
        'pouvoir',
        b('subjonctif présent', 'subjonctif présent'),
        [
          ['que je', 'puisse'],
          ['que tu', 'puisses'],
          ['qu’il / elle', 'puisse'],
          ['que nous', 'puissions'],
          ['que vous', 'puissiez'],
          ['qu’ils / elles', 'puissent'],
        ],
        {
          given: [0, 3],
          explain: b('Use stem puiss- throughout the present subjunctive after pour que, bien que, afin que.', 'Radical puiss- à toutes les personnes après pour que, bien que, afin que.'),
        },
      ),
      mc(
        P.best,
        [
          'On gagnerait à simplifier la troisième diapositive : en l’état, elle prête un peu à confusion pour un lecteur extérieur.',
          'Ta troisième diapositive est illisible, tu aurais dû recommencer.',
          'Je n’aime pas ta façon de présenter les idées dans cette partie.',
          'C’est confus, débrouille-toi pour corriger tout ça.',
        ],
        {
          fr: 'Une diapositive contient trop de texte et embrouille le message :',
          explain: b('« On gagnerait à » + « en l’état, elle prête à confusion » diagnoses the slide objectively without blaming.', '« On gagnerait à » + « prête à confusion » vise la diapo avec justesse.'),
        },
      ),
      gap(
        P.completeText,
        'Si je peux me permettre une ___, ce paragraphe ___ un peu à confusion. On ___ à le raccourcir pour que tout le monde puisse suivre facilement.',
        [['réserve'], ['prête'], ['gagnerait']],
        {
          choices: [
            ['réserve', 'colère', 'faute'],
            ['prête', 'donne', 'met'],
            ['gagnerait', 'perdrait', 'devrait'],
          ],
          explain: b('permettre une réserve, prêter à confusion, on gagnerait à + infinitive.', 'Locutions : se permettre une réserve, prêter à confusion, on gagnerait à.'),
        },
      ),
      ord(
        P.order,
        'Il manque peut-être un lien pour que chacun puisse suivre.',
        {
          tr: 'There might be a missing link so that everyone can follow.',
          extra: ['peut'],
          explain: b('pour que takes the subjunctive puisse rather than indicative peut.', 'pour que exige le subjonctif puisse et non l’indicatif peut.'),
        },
      ),
      dlg(
        b('Reviewing a project pitch', 'Relire un dossier de présentation'),
        b('Claire gives tactful feedback on Marc’s draft proposal.', 'Claire fait un retour nuancé sur le projet rédigé par Marc.'),
        [['Claire', 'f'], ['Marc', 'm']],
        [
          [0, 'J’ai relu ton avant-projet : l’angle choisi est vraiment pertinent, surtout la partie sur les coûts. Là où ça coince encore un peu, à mon sens, c’est la transition vers le budget.', 'I read through your draft: the angle you picked is really sharp, especially the cost section. Where it still snags a little, in my view, is the transition into the budget.'],
          [1, {
            options: [
              'Ah oui ? Qu’est-ce qui te semble flou exactement dans cette transition ?',
              'De toute façon tu trouves toujours quelque chose à redire !',
              'Tant pis, je vais tout effacer alors.',
            ],
            explain: b('Asking a calm clarifying question turns critique into joint problem-solving.', 'Poser une question précise transforme la remarque en collaboration.'),
          }],
          [0, 'On dirait deux parties collées ensemble. On gagnerait à ajouter trois lignes de synthèse pour que la direction puisse voir le lien tout de suite.', 'It feels like two sections glued together. We’d benefit from adding three summary lines so management can see the link straight away.'],
          [1, {
            options: [
              'C’est vrai, j’avais la tête dedans et je ne l’ai pas vu. Bonne idée, je vais rédiger ce pont.',
              'Non, la direction n’a qu’à lire plus attentivement.',
              'Tu aurais dû me le dire la semaine dernière.',
            ],
            explain: b('Accepting blind spots constructively (« j’avais la tête dedans ») keeps partnership strong.', 'Reconnaître son manque de recul (« j’avais la tête dedans ») renforce l’équipe.'),
          }],
        ],
      ),
    ],
    [
      b('Describe the artifact, not the person: Ce passage prête à confusion / Là où ça coince…', 'Parler du contenu plutôt que de la personne : Ce passage prête à confusion.'),
      b('Suggest improvements collectively: On gagnerait à… / Ce serait plus clair si…', 'Suggérer ensemble : On gagnerait à… / Ce serait plus clair si…'),
      b('Use subjunctive puisse after pour que / afin que.', 'Employer le subjonctif puisse après pour que / afin que.'),
    ],
    [
      ['une réserve', b('a reservation / caveat', 'objection mesurée')],
      ['prêter à confusion', b('to cause confusion', 'risquer d’être mal compris')],
      ['on gagnerait à', b('it would help to / we’d benefit from', 'piste d’amélioration douce')],
      ['à mon sens', b('in my opinion / to my mind', 'selon mon avis')],
    ],
  ),

  lesson(
    C,
    3,
    ['cv-feedback-action', 'cv-retour-co-construire'],
    b('Co-building next steps & receiving critique', 'Co-construire la suite et recevoir un retour'),
    b('Turn feedback into clear action together and respond graciously when you are on the receiving end.', 'Transformer un retour en plan d’action commun et accueillir soi-même une critique avec sérénité.'),
    [
      b('Invite ownership with collaborative closing questions', 'Inviter à l’action sans imposer de solution'),
      b('Receive feedback calmly without defensiveness', 'Accueillir un retour sans se braquer'),
      b('Write balanced, structured B2 constructive feedback', 'Rédiger un retour constructif structuré de niveau B2'),
    ],
    13,
    [
      card(
        b('Closing the loop — giving and receiving', 'Boucler l’échange dans les deux sens'),
        b(
          'Great feedback ends in dialogue, not orders: **Comment vois-tu la suite ?** · **Qu’est-ce qui te semblerait le plus simple pour ajuster ?** And when you receive critique, avoid instant excuses (*« Oui mais j’avais pas le temps… »*). Instead, pause and validate: **Je vois tout à fait ce que tu veux dire.** · **C’est un point juste, je n’avais pas pris assez de recul.** · **Je prends note, je retravaille ça dès demain.**',
          'Un bon retour s’achève sur un échange, pas sur un ordre : **Comment vois-tu la suite ?** · **Qu’est-ce qui te semblerait le plus réaliste pour ajuster ?** Et quand vous recevez une critique, évitez de vous justifier aussitôt (*« Oui mais j’avais pas le temps… »*). Validez d’abord : **Je vois tout à fait ce que tu veux dire.** · **C’est un point juste, je manquais de recul.** · **Je prends le point, je retravaille ça dès demain.**',
        ),
        {
          ex: [
            ['Je prends le point sur l’introduction : je vais la resserrer en cinq lignes.', 'I take the point on the introduction: I’ll tighten it to five lines.'],
            ['Dis-moi comment tu veux procéder pour la suite : on fait un point jeudi ?', 'Tell me how you’d like to proceed next: shall we check in Thursday?'],
          ],
        },
      ),
      culture(
        b('Directness on ideas, warmth toward people', 'Exigence sur les idées, respect des personnes'),
        b(
          'In French workplaces and universities, critical discussion of ideas is seen as a sign of engagement—not hostility. What hurts rapport is either vague flattery or personal sarcasm. Keeping focus firmly on shared quality (**pour que le projet tienne la route**) earns lasting respect.',
          'Dans le monde professionnel ou universitaire francophone, discuter les idées avec exigence marque l’intérêt, pas l’hostilité. Ce qui nuit, c’est la flatterie creuse ou l’ironie personnelle. Rester centré sur l’objectif commun (**pour que le projet tienne la route**) inspire confiance.',
        ),
      ),
      mc(
        P.best,
        [
          'Je vois tout à fait ce que tu veux dire : je manquais un peu de recul sur cette partie, je vais la retravailler.',
          'Oui mais tu ne sais pas à quel point j’ai manqué de temps cette semaine.',
          'De toute façon personne ne lit jamais les introductions.',
          'Si tu trouves ça mauvais, tu n’as qu’à l’écrire toi-même.',
        ],
        {
          fr: 'Un collègue vous fait remarquer avec tact que votre conclusion arrive trop brusquement :',
          explain: b('Acknowledging the point calmly without getting defensive shows B2 maturity and openness.', 'Accueillir la remarque avec recul sans se justifier montre une vraie maturité.'),
        },
      ),
      pairs(
        P.match,
        [
          ['prendre le point', b('to take the point on board', 'noter et accepter une remarque')],
          ['manquer de recul', b('to lack distance / perspective', 'être trop plongé dans son sujet')],
          ['resserrer un texte', b('to tighten a text', 'rendre plus court et percutant')],
          ['faire un point', b('to check in / touch base', 'revoir l’avancement ensemble')],
          ['se braquer', b('to dig one’s heels in / bristle', 'se fermer sur la défensive')],
        ],
      ),
      sort(
        b('Sort into Open, constructive response or Defensive / closed reaction.', 'Classez : réaction ouverte ou réaction défensive.'),
        [b('Open & constructive', 'Réaction ouverte'), b('Defensive / closed', 'Réaction défensive')],
        [
          ['Je vois ce que tu veux dire, c’est un point juste.', 0],
          ['Oui mais ce n’est pas ma faute si le brief était nul !', 1],
          ['Tu as une suggestion pour que ce soit plus fluide ?', 0],
          ['Tu critiques toujours juste pour le plaisir.', 1],
          ['Je prends note et je te renvoie une version jeudi.', 0],
          ['Tant pis, je laisse comme ça, ça ira bien.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Je ___ tout à fait ce que tu veux dire : j’ai manqué de ___ sur la fin. Je ___ le point et je resserre ça avant notre point de jeudi.',
        [['vois'], ['recul'], ['prends']],
        {
          choices: [
            ['vois', 'regarde', 'crois'],
            ['recul', 'temps', 'force'],
            ['prends', 'laisse', 'donne'],
          ],
          explain: b('Je vois ce que tu veux dire, manquer de recul, prendre le point.', 'Formules clés : je vois ce que tu veux dire, manquer de recul, prendre le point.'),
        },
      ),
      dlg(
        b('Closing a feedback check-in', 'Clore un échange de retour'),
        b('Léa checks in after sharing notes on Karim’s rehearsal talk.', 'Léa conclut son débriefing après la répétition de la présentation de Karim.'),
        [['Léa', 'f'], ['Karim', 'm']],
        [
          [0, 'Globalement ton rythme est très bon. Si tu resserres juste la partie technique, le message passera deux fois mieux. Comment vois-tu la suite ?', 'Overall your pacing is really strong. If you just tighten the technical bit, the message will land twice as well. How do you see the next step?'],
          [1, {
            options: [
              'Je prends le point ! Je vais couper deux graphiques superflus ce soir et on se refait un test rapide demain si tu peux ?',
              'Je ne vois pas pourquoi couper quoi que ce soit, tout est utile.',
              'Dis-moi exactement chaque phrase à changer.',
            ],
            explain: b('Owning the revision and proposing a brief follow-up makes collaboration effortless.', 'S’approprier l’ajustement et proposer un rapide retour valide la démarche.'),
          }],
          [0, 'Avec plaisir, dix minutes demain matin à neuf heures ?', 'Gladly—ten minutes tomorrow morning at nine?'],
          [1, {
            options: [
              'Parfait pour neuf heures, merci pour ton regard honnête !',
              'D’accord, même si je trouve que tu es trop exigeante.',
              'Oui, si j’ai le courage de tout refaire.',
            ],
            explain: b('Thanking someone for an honest look reinforces trust for future feedback.', 'Remercier pour un regard honnête entretient la confiance.'),
          }],
        ],
      ),
      write(
        b('Write structured constructive feedback', 'Rédiger un retour constructif structuré'),
        b('Write a B2 message (85–120 words) giving feedback to a colleague or classmate on a presentation or report draft: highlight two specific strengths using « Ce qui fonctionne bien… » or « travail de fond », voice one diplomatic reservation with « Là où ça coince… » or « On gagnerait à… » (without « Tu aurais dû »), and invite collaboration at the end.', 'Rédigez un message de niveau B2 (85–120 mots) pour faire un retour à un collègue ou camarade sur un dossier ou une présentation : valorisez deux points forts précis (« Ce qui fonctionne bien… », « travail de fond »), formulez une réserve avec tact (« Là où ça coince… », « On gagnerait à… » sans « Tu aurais dû »), puis ouvrez sur la suite.'),
        85,
        120,
        [
          b('Praise two concrete elements credibly', 'Valoriser deux éléments précis de façon crédible'),
          b('Frame the gap diplomatically without blaming', 'Formuler une réserve avec tact sans reproche personnel'),
          b('Propose a constructive improvement and invite dialogue', 'Proposer une piste et ouvrir la discussion'),
        ],
        'Salut Camille ! J’ai lu avec attention ton projet pour le forum d’automne : l’ensemble tient vraiment la route. Ce qui fonctionne particulièrement bien, c’est le choix des intervenants, et on sent un vrai travail de fond sur le budget prévisionnel. Là où ça coince encore un peu, à mon sens, c’est sur l’introduction, qui reste dense pour un premier lecteur. On gagnerait à la resserrer en quatre lignes pour que chacun puisse saisir l’enjeu dès le départ. Qu’est-ce qui te semblerait le plus simple pour ajuster ça ? On en parle demain ?',
        { phrases: ['Ce qui fonctionne particulièrement bien…', 'un vrai travail de fond', 'Là où ça coince…', 'On gagnerait à…'] },
      ),
    ],
    [
      b('Close feedback with open questions: Comment vois-tu la suite ?', 'Conclure un retour par une question ouverte : Comment vois-tu la suite ?'),
      b('Receive critique calmly: Je vois ce que tu veux dire / Je prends le point.', 'Accueillir un retour avec recul : Je vois ce que tu veux dire / Je prends le point.'),
      b('Thank honest reviewers rather than defending out of reflex.', 'Remercier un regard honnête plutôt que se justifier par réflexe.'),
    ],
    [
      ['prendre le point', b('to take a point on board', 'retenir une remarque utile')],
      ['se braquer', b('to get defensive / dig in', 'se fermer face à une critique')],
      ['manquer de recul', b('to lack perspective', 'ne pas voir avec distance')],
      ['resserrer', b('to tighten / condense', 'rendre plus concis et net')],
    ],
  ),
];

export default lessons;
