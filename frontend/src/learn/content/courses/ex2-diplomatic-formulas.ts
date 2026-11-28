import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At C1, persuading people gracefully matters more than winning bluntly. Master French diplomatic hedging, balanced concessions and refined compromise formulas—from sauf erreur de ma part and il n’en reste pas moins que to ménager la chèvre et le chou.',
    'Au niveau C1, convaincre avec élégance compte autant que l’argument lui-même. Maîtrisez l’art français de la nuance, de la concession et du compromis : sauf erreur de ma part, il n’en reste pas moins que, ménager la chèvre et le chou…',
  ),
  outcomes: [
    b('Soften corrections and objections tactfully using sauf erreur de ma part, si je ne m’abuse and loin de moi l’idée de', 'Formuler une rectification ou réserve avec tact grâce à sauf erreur de ma part, si je ne m’abuse et loin de moi l’idée de'),
    b('Structure balanced C1 concessions with il n’en reste pas moins que, force est de constater que and sous réserve que', 'Structurer des concessions nuancées avec il n’en reste pas moins que, force est de constater et sous réserve que'),
    b('Manage delicate negotiations cleanly using ménager la chèvre et le chou, faire preuve de doigté and mettre de l’eau dans son vin', 'Gérer les équilibres sensibles avec ménager la chèvre et le chou, faire preuve de doigté et mettre de l’eau dans son vin'),
    b('Draft a polished C1 diplomatic memo mediating conflicting priorities without offending stakeholders', 'Rédiger une note diplomatique C1 conciliant des positions opposées sans heurter les interlocuteurs'),
  ],
};

const C = 'ex2-diplomatic-formulas';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['ex2-diplomatic-hedged-corrections', 'ex2-diplomatie-tact-et-reserves'],
    b('Tactful objections & hedged corrections', 'Rectifications feutrées et réserves courtoises'),
    b('Correct an error politely, express cautious disagreement and distance yourself from harsh assumptions.', 'Signaler une erreur avec délicatesse, émettre une réserve mesurée et désamorcer tout malentendu.'),
    [
      b('Use sauf erreur de ma part and si je ne m’abuse to correct facts without humiliating someone', 'Employer sauf erreur de ma part et si je ne m’abuse pour rectifier un point sans brusquer'),
      b('Introduce polite reservations with permettez-moi d’émettre une réserve and à bien des égards', 'Nuancer avec permettez-moi d’émettre une réserve et à bien des égards'),
      b('Disarm defensive reactions cleanly with loin de moi l’idée de + infinitive', 'Désamorcer une crispation avec loin de moi l’idée de + infinitif'),
    ],
    13,
    [
      card(
        b('Five C1 formulas for gracious disagreement', 'Cinq formules C1 pour contredire sans heurter'),
        b(
          'In high-register French meetings, diplomacy relies on **atténuation** (strategic softening): **sauf erreur de ma part** (unless I am mistaken — polite way to correct a colleague’s date or figure), **si je ne m’abuse** (if I am not mistaken — slightly more literary/oratorical), **permettez-moi d’émettre une réserve** (allow me to express a reservation), **à bien des égards** (in many respects — avoids sweeping generalizations), and **loin de moi l’idée de (+ infinitif)** (far be it from me to… — clears away any hostile intent before a critique).',
          'Dans les échanges professionnels et institutionnels, le tact repose sur l’**atténuation** : **sauf erreur de ma part** (pour corriger une donnée sans froisser), **si je ne m’abuse** (légèrement plus oratoire ou littéraire), **permettez-moi d’émettre une réserve** (marquer un désaccord mesuré), **à bien des égards** (éviter les jugements absolus) et **loin de moi l’idée de (+ infinitif)** (écarter d’emblée toute intention agressive avant une critique).',
        ),
        {
          table: {
            head: [b('Formula', 'Formule'), b('Diplomatic function', 'Fonction diplomatique')],
            rows: [
              ['sauf erreur de ma part', b('softens a factual correction', 'adoucit une correction factuelle')],
              ['si je ne m’abuse', b('polished way to query a detail', 'interroge ou corrige avec élégance')],
              ['permettez-moi d’émettre une réserve', b('flags polite disagreement', 'introduit une objection courtoise')],
              ['à bien des égards', b('qualifies an assessment ("in many ways")', 'nuance un jugement (« sous divers aspects »)')],
              ['loin de moi l’idée de + inf.', b('disarms perceived criticism', 'écarte d’avance un procès d’intention')],
            ],
          },
          ex: [
            ['Sauf erreur de ma part, la clause de révision prévoit un préavis de trois mois.', 'Unless I am mistaken, the revision clause requires three months’ notice.'],
            ['Loin de moi l’idée de minimiser vos efforts, mais ce calendrier me paraît irréaliste.', 'Far be it from me to downplay your efforts, yet this schedule strikes me as unrealistic.'],
            ['Votre proposition est séduisante à bien des égards ; permettez-moi toutefois d’émettre une réserve sur son financement.', 'Your proposal is attractive in many respects; allow me, however, to voice a reservation about its funding.'],
          ],
        },
      ),
      tip(
        b('Notice the preposition in « à bien des égards » & syntax of « loin de moi »', 'Syntaxe fine : « à bien des égards » et « loin de moi »'),
        b(
          '1) Write **à bien des égards** (always plural *égards* and preposition **à**, never *en* or singular). 2) **Loin de moi l’idée de** requires an **infinitive** (*Loin de moi l’idée de vous contredire*)—or **que + subjonctif** if introducing a different subject (*Loin de moi l’idée que vous ayez négligé ce point*). 3) Never pair **sauf erreur de ma part** with an aggressive *Vous avez tort !*—let the facts speak calmly.',
          '1) On écrit toujours **à bien des égards** (préposition **à**, nom pluriel). 2) **Loin de moi l’idée de** se construit avec l’**infinitif** (*de remettre en cause*), ou **l’idée que + subjonctif** si le sujet change. 3) Évitez de faire suivre **sauf erreur de ma part** d’un reproche direct : la formule suffit à rectifier avec élégance.',
        ),
      ),
      flash(
        b('Hedged corrections', 'Rectifications nuancées'),
        [
          ['sauf erreur de ma part', b('unless I am mistaken', 'sauf omission ou erreur de ma part')],
          ['si je ne m’abuse', b('if I am not mistaken', 'si mes souvenirs sont exacts')],
          ['émettre une réserve', b('to express a reservation', 'formuler une objection mesurée')],
          ['à bien des égards', b('in many respects', 'à plusieurs points de vue')],
          ['loin de moi l’idée de', b('far be it from me to', 'je n’ai nullement l’intention de')],
        ],
      ),
      mc(
        P.best,
        [
          'Sauf erreur de ma part',
          'À bien des égards',
          'Loin de moi l’idée de',
          'Ménager la chèvre et le chou',
        ],
        {
          fr: '___, le décret d’application n’a pas encore été publié au Journal officiel.',
          explain: b('Sauf erreur de ma part introduces a courteous factual correction about the decree’s publication.', 'Sauf erreur de ma part introduit avec tact une précision juridique ou factuelle.'),
        },
      ),
      pairs(
        P.match,
        [
          ['sauf erreur de ma part', b('courteous correction of a figure/fact', 'rectification factuelle courtoise')],
          ['si je ne m’abuse', b('refined "if I recall correctly"', 'rappel poli et soutenu')],
          ['permettez-moi d’émettre une réserve', b('tactful signal of disagreement', 'désaccord exprimé avec mesure')],
          ['à bien des égards', b('qualifies praise or critique ("in many ways")', 'nuance une appréciation générale')],
          ['loin de moi l’idée de', b('clears hostile intent before critiquing', 'écarte tout soupçon d’attaque')],
        ],
      ),
      gap(
        P.complete,
        'Loin de moi l’___ de contester la qualité de votre rapport, qui est remarquable à bien des ___ ; permettez-moi néanmoins d’___ une réserve sur les chiffres d’avril qui, si je ne m’___, datent de l’exercice précédent.',
        [['idée'], ['égards'], ['émettre'], ['abuse']],
        {
          choices: [
            ['idée', 'erreur', 'envie'],
            ['égards', 'points', 'termes'],
            ['émettre', 'jeter', 'prendre'],
            ['abuse', 'égare', 'oublie'],
          ],
          explain: b('Loin de moi l’idée de, à bien des égards, émettre une réserve, and si je ne m’abuse form a seamless C1 critique.', 'Loin de moi l’idée de, à bien des égards, émettre une réserve et si je ne m’abuse.'),
        },
      ),
      ord(
        P.order,
        'Sauf erreur de ma part, cette clause a déjà été amendée en séance.',
        {
          tr: b('Unless I am mistaken, this clause was already amended during the session.', 'Sauf erreur de ma part, cette clause a déjà été amendée en séance.'),
          extra: ['égards'],
          explain: b('Opening diplomatic hedge separated by a comma before the passive clause.', 'La formule d’atténuation ouvre la phrase devant la proposition passive.'),
        },
      ),
      dlg(
        b('During an executive committee review', 'En comité de direction'),
        b('Delphine gently corrects an inaccurate budget figure presented by Henri.', 'Delphine rectifie avec tact un chiffre inexact avancé par Henri.'),
        [['Henri', 'm'], ['Delphine', 'f']],
        [
          [0, 'Comme vous le voyez sur ce tableau, les frais logistiques ont doublé en un trimestre, ce qui condamne notre antenne régionale.', 'As you can see on this table, logistics costs doubled in one quarter, which dooms our regional branch.'],
          [1, {
            options: [
              'Sauf erreur de ma part, Henri, le chiffre d’octobre incluait une dépense exceptionnelle d’équipement qui ne se renouvellera pas.',
              'Tu dis n’importe quoi, Henri : ces chiffres sont totalement faux.',
              'Loin de moi l’idée des frais logistiques, l’antenne régionale est condamnée.',
            ],
            explain: b('Sauf erreur de ma part corrects the calculation smoothly without putting Henri on the defensive.', '« Sauf erreur de ma part » corrige le calcul sans brusquer l’interlocuteur.'),
          }],
          [0, 'Ah, en effet, la note de bas de page m’avait échappé… Mais le modèle reste fragile, non ?', 'Ah, indeed, the footnote slipped past me… Still, the model remains fragile, does it not?'],
          [1, {
            options: [
              'À bien des égards, oui ; loin de moi l’idée de minimiser le risque, permettez-moi toutefois de proposer un audit avant toute fermeture.',
              'Non, si je ne m’abuse, vous devez fermer l’antenne sans audit.',
              'Loin de moi l’idée, à bien des égards vous avez complètement tort.',
            ],
            explain: b('Combining à bien des égards + loin de moi l’idée de + permettez-moi models exemplary C1 diplomacy.', 'L’enchaînement de ces trois formules illustre une diplomatie C1 irréprochable.'),
          }],
        ],
      ),
    ],
    [
      b('Sauf erreur de ma part & si je ne m’abuse soften factual corrections.', 'Sauf erreur de ma part et si je ne m’abuse adoucissent une rectification.'),
      b('Loin de moi l’idée de + infinitive removes perceived hostility before an objection.', 'Loin de moi l’idée de + infinitif désamorce les susceptibilités avant une objection.'),
      b('À bien des égards (always plural) and permettez-moi d’émettre une réserve qualify judgements cleanly.', 'À bien des égards (pluriel) et permettez-moi d’émettre une réserve nuancent le propos.'),
    ],
    [
      ['sauf erreur de ma part', b('unless I am mistaken', 'sauf erreur de ma part')],
      ['si je ne m’abuse', b('if I am not mistaken', 'si je ne me trompe pas')],
      ['permettez-moi d’émettre une réserve', b('allow me to voice a reservation', 'j’aimerais nuancer ce point')],
      ['à bien des égards', b('in many respects', 'sur bien des plans')],
      ['loin de moi l’idée de', b('far be it from me to', 'je ne cherche nullement à')],
    ],
  ),

  lesson(
    C,
    2,
    ['ex2-diplomatic-concession-nuance', 'ex2-diplomatie-concession-et-constat'],
    b('Concession, nuance & undeniable facts', 'Concession, nuance et force du constat'),
    b('Acknowledge opposing arguments gracefully before pivoting to an inescapable conclusion.', 'Reconnaître la part de vérité adverse avant de poser un constat ferme ou une condition.'),
    [
      b('Use il n’en reste pas moins que and force est de constater que with exact indicative mood', 'Employer il n’en reste pas moins que et force est de constater que avec l’indicatif'),
      b('Qualify sweeping claims using il convient de nuancer and tout bien pesé', 'Modérer une thèse tranchée grâce à il convient de nuancer et tout bien pesé'),
      b('Introduce formal conditions accurately with sous réserve que + subjunctive', 'Poser une condition formelle avec sous réserve que + subjonctif'),
    ],
    13,
    [
      card(
        b('Five C1 structures for nuance & concession', 'Cinq charnières C1 pour nuancer et conclure'),
        b(
          'C1 synthesis thrives on balanced pivots: **il n’en reste pas moins que (+ indicatif)** (nevertheless / the fact remains that — strong pivot after conceding a point), **force est de constater que (+ indicatif)** (one cannot help noticing / we must acknowledge that), **il convient de nuancer** (it is worth qualifying / adding nuance to), **tout bien pesé** (all things considered — placed at the opening or middle before a verdict), and **sous réserve que (+ subjonctif)** (subject to / on condition that).',
          'La synthèse C1 excelle dans l’équilibre : **il n’en reste pas moins que (+ indicatif)** (malgré ce qui précède, un fait demeure incontestable), **force est de constater que (+ indicatif)** (les faits obligent à reconnaître que), **il convient de nuancer** (on doit éviter les jugements binaires), **tout bien pesé** (après mûre réflexion, bilan fait) et **sous réserve que (+ subjonctif)** (à condition expresse que).',
        ),
        {
          table: {
            head: [b('Formula', 'Formule'), b('Mood & role', 'Mode et rôle')],
            rows: [
              ['il n’en reste pas moins que', b('indicative — firm pivot after concession', 'indicatif — maintien ferme après concession')],
              ['force est de constater que', b('indicative — inescapable fact', 'indicatif — constat objectif incontournable')],
              ['il convient de nuancer', b('infinitive — cautions against absolutes', 'appelle la mesure face au manichéisme')],
              ['tout bien pesé', b('parenthetical — "all things considered"', 'bilan global après examen')],
              ['sous réserve que', b('subjunctive — strict condition', 'subjonctif — condition préalable formelle')],
            ],
          },
          ex: [
            ['Cette réforme comporte des avancées ; il n’en reste pas moins qu’elle oublie les zones rurales.', 'This reform includes progress; the fact remains that it overlooks rural areas.'],
            ['Tout bien pesé, la solution hybride offre le meilleur compromis budgétaire.', 'All things considered, the hybrid solution offers the best budget compromise.'],
            ['Nous validons l’accord, sous réserve que les délais soient garantis par écrit.', 'We approve the agreement, provided that the deadlines are guaranteed in writing.'],
          ],
        },
      ),
      trap(
        b('Mood trap: indicative after « force est de constater », subjunctive after « sous réserve que »', 'Piège des modes : indicatif contre subjonctif !'),
        b(
          'Even when conceding a clash, **il n’en reste pas moins que** and **force est de constater que** assert a **real fact**, so they take the **indicative**: *Force est de constater que les coûts **ont** augmenté* (never *aient*). Conversely, **sous réserve que** introduces a **hypothetical condition**, so it demands the **subjunctive**: *sous réserve qu’il **soit** signé avant vendredi*!',
          'Même après une concession, **il n’en reste pas moins que** et **force est de constater que** posent un fait avéré et exigent l’**indicatif** (*que les résultats **sont** insuffisants*). À l’inverse, **sous réserve que** exprime une condition non encore acquise et commande le **subjonctif** (*sous réserve que vous **puissiez** confirmer*).',
        ),
      ),
      flash(
        b('Concession & nuance', 'Concession et bilan'),
        [
          ['il n’en reste pas moins que', b('nevertheless / the fact remains that', 'malgré tout, il demeure vrai que')],
          ['force est de constater que', b('we must acknowledge that', 'les faits imposent de reconnaître que')],
          ['il convient de nuancer', b('one must qualify / add nuance', 'il faut éviter tout jugement simpliste')],
          ['tout bien pesé', b('all things considered', 'après examen de tous les aspects')],
          ['sous réserve que (+ subj.)', b('provided that / subject to', 'à la condition expresse que')],
        ],
      ),
      mc(
        P.form,
        [
          'soit ratifié',
          'est ratifié',
          'sera ratifié',
          'était ratifié',
        ],
        {
          fr: 'Ce protocole entrera en vigueur dès le 1er juillet, sous réserve qu’il ___ par les deux conseils d’administration.',
          explain: b('Sous réserve que always governs the subjunctive: soit ratifié.', 'La locution conjonctive sous réserve que impose le subjonctif : soit ratifié.'),
        },
      ),
      sort(
        b('Sort by grammatical requirement: Takes Indicative vs Takes Subjunctive (or Infinitive).', 'Classez : Appelle l’indicatif ou Appelle le subjonctif / l’infinitif.'),
        [b('Takes indicative (established fact)', 'Suivi de l’indicatif (constat)'), b('Takes subjunctive / infinitive', 'Suivi du subjonctif ou de l’infinitif')],
        [
          ['il n’en reste pas moins que', 0],
          ['sous réserve que', 1],
          ['force est de constater que', 0],
          ['il convient de nuancer', 1],
        ],
      ),
      gap(
        P.complete,
        'Si l’automatisation accélère le tri, force est de ___ que les erreurs restent fréquentes : il ___ donc de nuancer ce bilan et, tout bien ___, de maintenir un contrôle humain.',
        [['constater'], ['convient'], ['pesé']],
        {
          choices: [
            ['constater', 'nuancer', 'peser'],
            ['convient', 'reste', 'abuse'],
            ['pesé', 'constaté', 'réservé'],
          ],
          explain: b('Force est de constater que, il convient de nuancer, and tout bien pesé build a textbook C1 paragraph.', 'Force est de constater que, il convient de nuancer et tout bien pesé.'),
        },
      ),
      mc(
        P.best,
        [
          'il n’en reste pas moins que',
          'sous réserve que',
          'à bien des égards',
          'sauf erreur de ma part',
        ],
        {
          fr: 'Certes, ce projet pilote n’a duré que six semaines ; ___, ses enseignements sont déjà précieux.',
          explain: b('After Certes + concession, il n’en reste pas moins que introduces the strong counter-point cleanly.', 'Après « Certes… », il n’en reste pas moins que pose le constat décisif.'),
        },
      ),
      ord(
        P.order,
        'Tout bien pesé, il convient de nuancer cette conclusion trop hâtive.',
        {
          tr: b('All things considered, we ought to qualify this overly hasty conclusion.', 'Tout bien pesé, il convient de nuancer cette conclusion trop hâtive.'),
          extra: ['force'],
          explain: b('Begin with Tout bien pesé, followed by il convient de nuancer + object.', 'On ouvre par « Tout bien pesé, » suivi de « il convient de nuancer… ».'),
        },
      ),
      dlg(
        b('Drafting a joint board resolution', 'Rédiger un avis commun en commission'),
        b('Chloé and Mathieu prepare the wording of a committee conclusion.', 'Chloé et Mathieu affinent les conclusions d’un rapport d’évaluation.'),
        [['Mathieu', 'm'], ['Chloé', 'f']],
        [
          [0, 'Je trouve le rapport très dur avec le service informatique : ne faudrait-il pas adoucir le ton ?', 'I find the report very harsh on the IT department: should we not soften the tone?'],
          [1, {
            options: [
              'Oui, il convient de nuancer nos critiques sur les délais, même si force est de constater que la panne a coûté cher.',
              'Oui, sous réserve que la panne soit un constat tout bien pesé.',
              'Non, il n’en reste pas moins de nuancer sans rien constater.',
            ],
            explain: b('Il convient de nuancer + force est de constater que balances empathy for IT with objective accountability.', '« Il convient de nuancer » et « force est de constater que » équilibrent fermeté et justice.'),
          }],
          [0, 'Et nous validons le budget de modernisation pour l’an prochain ?', 'And do we approve next year’s modernisation budget?'],
          [1, {
            options: [
              'Tout bien pesé, oui — sous réserve que l’équipe fournisse un calendrier détaillé d’ici mars.',
              'Tout bien pesé, oui — sous réserve que l’équipe fournit un calendrier en mars.',
              'Force est de constater sous réserve de l’an prochain.',
            ],
            explain: b('Tout bien pesé + sous réserve que + subjunctive (fournisse) nails C1 precision.', '« Tout bien pesé » + « sous réserve que l’équipe fournisse » respecte le subjonctif obligatoire.'),
          }],
        ],
      ),
    ],
    [
      b('Il n’en reste pas moins que & force est de constater que state firm facts in the indicative.', 'Il n’en reste pas moins que et force est de constater que prennent l’indicatif.'),
      b('Sous réserve que always requires the subjunctive.', 'Sous réserve que exige toujours le subjonctif.'),
      b('Il convient de nuancer and tout bien pesé give C1 arguments measured authority.', 'Il convient de nuancer et tout bien pesé apportent mesure et poids à l’argumentation.'),
    ],
    [
      ['il n’en reste pas moins que', b('nonetheless / the fact remains that', 'malgré cela, il demeure établi que')],
      ['force est de constater que', b('one cannot help noting that', 'il faut bien reconnaître que')],
      ['il convient de nuancer', b('it is necessary to qualify', 'il importe d’éviter les excès')],
      ['tout bien pesé', b('all things considered', 'tout bien réfléchi')],
      ['sous réserve que', b('subject to / provided that (+ subj.)', 'à condition expresse que (+ subj.)')],
    ],
  ),

  lesson(
    C,
    3,
    ['ex2-diplomatic-compromise-tact', 'ex2-diplomatie-compromis-et-doigte'],
    b('Compromise, tact & walking the tightrope', 'Compromis, doigté et chèvre à ménager'),
    b('Navigate competing interests delicately without bruising egos—and draft a diplomatic C1 memo.', 'Concilier des intérêts rivaux sans froisser les susceptibilités et rédiger une note diplomatique C1.'),
    [
      b('Use ménager la chèvre et le chou and ménager les susceptibilités accurately in political and workplace contexts', 'Employer ménager la chèvre et le chou et ménager les susceptibilités avec justesse'),
      b('Distinguish personal flexibility (mettre de l’eau dans son vin) from shared compromise (couper la poire en deux)', 'Distinguer souplesse personnelle (mettre de l’eau dans son vin) et accord partagé (couper la poire en deux)'),
      b('Write a C1 diplomatic email or memorandum balancing dissent, nuance and compromise', 'Rédiger un courriel ou mémo diplomatique C1 mêlant réserve, concession et compromis'),
    ],
    13,
    [
      card(
        b('Five C1 formulas for compromise & finesse', 'Cinq expressions de compromis et de tact'),
        b(
          'Reconciling rival camps has rich idioms: **ménager la chèvre et le chou** (to keep both sides happy / tread a delicate middle path — literally protect both the goat and the cabbage it wants to eat), **ménager les susceptibilités** (to avoid ruffling feathers / spare egos), **faire preuve de doigté** (to show finesse / delicate touch — *doigté* literally means fingertip sensitivity), **mettre de l’eau dans son vin** (to tone down one’s demands / compromise), and **couper la poire en deux** (to split the difference halfway).',
          'Réconcilier des intérêts contraires s’appuie sur des images précises : **ménager la chèvre et le chou** (satisfaire deux parties opposées par un équilibre délicat), **ménager les susceptibilités** (éviter de vexer les personnes concernées), **faire preuve de doigté** (agir avec tact et habileté psychologique), **mettre de l’eau dans son vin** (modérer ses exigences par souci d’apaisement) et **couper la poire en deux** (trouver un compromis à mi-chemin).',
        ),
        {
          ex: [
            ['La médiatrice doit ménager la chèvre et le chou entre syndicats et actionnaires.', 'The mediator has to keep both unions and shareholders happy.'],
            ['Pour éviter tout blocage, chacun devra mettre un peu d’eau dans son vin.', 'To avoid deadlock, everyone will have to tone down their demands a little.'],
            ['Cette restructuration exigera de faire preuve d’un grand doigté auprès des équipes.', 'This restructuring will require handling teams with great tact.'],
          ],
        },
      ),
      culture(
        b('The riddle behind « ménager la chèvre et le chou »', 'L’énigme de la chèvre, du chou et du loup'),
        b(
          'The idiom echoes the ancient river-crossing riddle: how do you ferry a wolf, a goat and a cabbage across a river one by one so neither the wolf eats the goat nor the goat eats the cabbage? Careful! In modern French, **ménager la chèvre et le chou** can praise smart diplomacy—or gently critique someone overly eager to please everyone without taking a clear stand!',
          'L’expression renvoie à la célèbre énigme du passeur : comment faire traverser un loup, une chèvre et un chou sans que l’un ne dévore l’autre ? Subtilité C1 : **ménager la chèvre et le chou** salue parfois une habileté politique, mais peut aussi ironiser sur une prudence excessive qui refuse de trancher.',
        ),
      ),
      flash(
        b('Compromise & tact', 'Compromis et doigté'),
        [
          ['ménager la chèvre et le chou', b('to keep both sides happy', 'concilier deux intérêts opposés')],
          ['ménager les susceptibilités', b('to avoid hurting egos', 'éviter de vexer quiconque')],
          ['faire preuve de doigté', b('to act with tact and finesse', 'manier un sujet sensible avec délicatesse')],
          ['mettre de l’eau dans son vin', b('to compromise / tone down demands', 'modérer ses prétentions')],
          ['couper la poire en deux', b('to split the difference', 'trouver un accord à mi-chemin')],
        ],
      ),
      mc(
        P.best,
        [
          'faire preuve de doigté',
          'couper la poire en deux',
          'si je ne m’abuse',
          'tout bien pesé',
        ],
        {
          fr: 'Ce dossier touche aux prérogatives de trois ministères : il faudra ___ pour obtenir un accord sans incident.',
          explain: b('Handling delicate institutional egos calls for faire preuve de doigté.', 'Gérer un sujet institutionnel sensible sans heurt demande de faire preuve de doigté.'),
        },
      ),
      pairs(
        P.match,
        [
          ['ménager la chèvre et le chou', b('to reconcile conflicting sides cautiously', 'satisfaire deux camps rivaux')],
          ['ménager les susceptibilités', b('to spare sensitive egos', 'éviter de froisser les fiertés')],
          ['faire preuve de doigté', b('to handle delicately and tactfully', 'agir avec tact et finesse')],
          ['mettre de l’eau dans son vin', b('to moderate one’s rigid stance', 'assouplir ses exigences')],
          ['couper la poire en deux', b('to meet halfway on numbers/terms', 'partager les concessions à égalité')],
        ],
      ),
      gap(
        P.complete,
        'Vous demandez six semaines et ils en proposent deux : pour ménager les ___ et ne pas tout bloquer, chacun pourrait mettre de l’___ dans son vin et ___ la poire en deux à quatre semaines.',
        [['susceptibilités'], ['eau'], ['couper']],
        {
          choices: [
            ['susceptibilités', 'réserves', 'chèvres'],
            ['eau', 'huile', 'vin'],
            ['couper', 'ménager', 'peser'],
          ],
          explain: b('Ménager les susceptibilités, mettre de l’eau dans son vin, and couper la poire en deux resolve the impasse.', 'Ménager les susceptibilités, mettre de l’eau dans son vin et couper la poire en deux.'),
        },
      ),
      dlg(
        b('Mediating a dispute between editorial and sales', 'Médiation entre rédaction et service commercial'),
        b('Agnès and Marc prepare a joint proposal before a tense meeting.', 'Agnès et Marc préparent une proposition d’apaisement avant une réunion sensible.'),
        [['Marc', 'm'], ['Agnès', 'f']],
        [
          [0, 'Le rédacteur en chef refuse toute bannière sponsorisée, et la régie réclame trois encarts par page. Comment sortir de l’impasse ?', 'The editor-in-chief refuses any sponsored banner, and ad sales wants three slots per page. How do we break the deadlock?'],
          [1, {
            options: [
              'Il va falloir faire preuve de doigté pour ménager les susceptibilités : proposons un seul encart discret en bas d’article pour couper la poire en deux.',
              'Il va falloir couper les susceptibilités en deux sans aucun doigté.',
              'Sauf erreur de ma part, il faut jeter le chou à la chèvre dès maintenant.',
            ],
            explain: b('Faire preuve de doigté + ménager les susceptibilités + couper la poire en deux lays out a smart compromise.', '« Faire preuve de doigté », « ménager les susceptibilités » et « couper la poire en deux » proposent une issue réaliste.'),
          }],
          [0, 'Tu penses que le rédacteur acceptera ? Il est très attaché à son indépendance.', 'Do you think the editor will accept? He cares deeply about editorial independence.'],
          [1, {
            options: [
              'Si la régie met aussi un peu d’eau dans son vin sur le format, nous parviendrons à ménager la chèvre et le chou.',
              'Oui, il mettra la chèvre dans son vin dès ce soir.',
              'Non, force est de constater qu’il coupera son vin en deux.',
            ],
            explain: b('Mettre de l’eau dans son vin + ménager la chèvre et le chou expresses mutual concession clearly.', '« Mettre de l’eau dans son vin » et « ménager la chèvre et le chou » concluent avec justesse.'),
          }],
        ],
      ),
      write(
        b('Write a C1 diplomatic mediation email', 'Rédiger un courriel diplomatique C1'),
        b('Write a tactful C1 email (110–160 words) to two senior colleagues or partner teams who disagree on a deadline or budget. Use at least four diplomatic formulas or idioms from this course (for example: sauf erreur de ma part, loin de moi l’idée de, à bien des égards, il convient de nuancer, il n’en reste pas moins que, sous réserve que, mettre de l’eau dans son vin, couper la poire en deux, ménager les susceptibilités).', 'Rédigez un courriel diplomatique de niveau C1 (110–160 mots) adressé à deux parties en désaccord sur un calendrier ou un budget. Intégrez avec justesse au moins quatre formules du cours (loin de moi l’idée de, à bien des égards, il n’en reste pas moins que, sous réserve que, mettre de l’eau dans son vin, couper la poire en deux, ménager les susceptibilités…).'),
        110,
        160,
        [
          b('Validate both perspectives courteously using hedging (à bien des égards, loin de moi l’idée de, il convient de nuancer)', 'Reconnaître les mérites de chaque position avec nuance (à bien des égards, loin de moi l’idée de…)'),
          b('Pivot to an essential constraint or condition (il n’en reste pas moins que, force est de constater que, sous réserve que + subjonctif)', 'Poser le constat ou la condition clé (il n’en reste pas moins que, sous réserve que + subjonctif…)'),
          b('Propose a graceful compromise (couper la poire en deux, mettre de l’eau dans son vin, faire preuve de doigté)', 'Formuler une issue équilibrée en français C1 soigné'),
        ],
        'Chers collègues,\n\nLoin de moi l’idée de minimiser les contraintes propres à chacun de vos pôles, dont les arguments sont légitimes à bien des égards. Il n’en reste pas moins que la livraison du portail au 15 mai demeure impérative pour nos partenaires. Tout bien pesé, afin de ménager les susceptibilités tout en tenant nos engagements, je vous propose de couper la poire en deux : le volet technique serait livré le 5 mai, sous réserve que le pôle éditorial puisse finaliser ses validations d’ici le 12. Si chacun accepte de mettre un peu d’eau dans son vin sur les options secondaires, cet équilibre satisfera l’ensemble des équipes.\n\nBien cordialement,',
      ),
    ],
    [
      b('Ménager la chèvre et le chou = keep opposing parties happy; ménager les susceptibilités = spare egos.', 'Ménager la chèvre et le chou = concilier des intérêts contraires ; ménager les susceptibilités = éviter de vexer.'),
      b('Faire preuve de doigté = act with tact and finesse in sensitive matters.', 'Faire preuve de doigté = manier une situation délicate avec tact.'),
      b('Mettre de l’eau dans son vin = soften demands; couper la poire en deux = split the difference.', 'Mettre de l’eau dans son vin = modérer ses exigences ; couper la poire en deux = partager le compromis.'),
    ],
    [
      ['ménager la chèvre et le chou', b('to keep both opposing sides happy', 'concilier deux partis rivaux')],
      ['ménager les susceptibilités', b('to avoid offending sensitive egos', 'épargner les fiertés')],
      ['faire preuve de doigté', b('to show tact and finesse', 'agir avec délicatesse et adresse')],
      ['mettre de l’eau dans son vin', b('to moderate one’s demands', 'assouplir sa position')],
      ['couper la poire en deux', b('to split the difference', 'trouver un compromis médian')],
    ],
  ),
];

export default lessons;
