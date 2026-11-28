import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'When interpersonal tension stalls a department or triggers an HR complaint, senior leaders must step in without taking sides prematurely. At C1, executive mediation requires establishing strict procedural fairness, separating verifiable facts from emotional attribution, reframing attacks constructively and drafting balanced written agreements. Practise real HR recentering calls, formal briefs and mediation minutes.',
    'Lorsque des tensions paralysent un service ou motivent un signalement RH, la direction doit intervenir avec impartialité et maîtrise. Au niveau C1, la médiation managériale exige de poser un cadre équitable, de dissocier faits observables et interprétations, de reformuler sans attiser le conflit et de consigner des engagements justes par écrit.',
  ),
  outcomes: [
    b('Open a sensitive mediation session with clear confidentiality and ground rules', 'Ouvrir une médiation avec un cadre clair de confidentialité et d’équité'),
    b('Separate verifiable workplace facts from personal blame and projection', 'Dissocier faits observables, ressentis légitimes et procès d’intention'),
    b('Lead a calm HR recentering conversation while documenting fair expectations', 'Mener un entretien de recadrage serein et objectiver les attentes'),
    b('Write neutral, legally sound mediation summaries and action commitments', 'Rédiger un relevé de conclusions neutre, précis et engageant'),
  ],
};

const C = 'bs-conflict-leadership';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['framing-sensitive-mediation', 'cadrer-une-mediation-sensible'],
    b('Setting the frame for executive mediation', 'Poser le cadre d’une médiation sensible'),
    b('Establish neutrality, ground rules and non-defensive paraphrasing before tackling grievances.', 'Instaurer neutralité, règles d’écoute et reformulation apaisante avant de traiter les griefs.'),
    [
      b('Set procedural neutrality and confidentiality clearly at the outset', 'Énoncer d’emblée neutralité, confidentialité et règles d’échange'),
      b('Separate observable facts from intent attribution (procès d’intention)', 'Distinguer faits vérifiables et procès d’intention'),
      b('Use neutral paraphrasing (reformulation miroir) to lower defensiveness', 'Pratiquer la reformulation neutre pour désamorcer l’escalade'),
    ],
    13,
    [
      card(
        b('The mediator’s opening discipline', 'La posture du tiers médiateur'),
        b(
          'A leader acting as mediator is neither judge nor prosecutor (**ni juge, ni procureur**). Open with three anchors: 1) **Confidentiality & parity** (*Chacun disposera du même temps de parole, dans un cadre confidentiel*) ; 2) **Objective** (*L’objectif n’est pas de désigner un coupable mais de rétablir un fonctionnement viable*) ; 3) **Ground rules** (*Nous parlerons de faits précis, sans interruption ni attaque personnelle*).',
          'Le manager médiateur n’est **ni juge, ni procureur**. Posez trois repères d’entrée : 1) **Parité et confidentialité** (*Chacun disposera d’un temps d’expression égal*) ; 2) **Finalité** (*Nous ne cherchons pas un coupable mais des modalités de coopération viables*) ; 3) **Règles** (*Nous nous en tenons aux faits observables, sans coupure de parole*).',
        ),
        {
          ex: [
            ['Je suspends mon jugement afin d’entendre vos deux lectures de la situation.', 'I am suspending judgement so as to hear both of your readings of the situation.'],
            ['Si je reformule fidèlement, vous estimez manquer de visibilité sur les validations ?', 'If I paraphrase accurately, you feel you lack visibility on sign-offs?'],
          ],
        },
      ),
      tip(
        b('Facts vs feelings vs assumptions', 'Faits, ressentis et interprétations'),
        b(
          'Validate the **emotion** (*Je comprends que ce flou ait généré de la tension*), keep the **fact** strictly dated (*trois validations transmises la veille au soir*), and gently strip out **inferred malice** (*« il veut me saboter » → « l’absence d’alerte vous a mis en difficulté »*).',
          'Validez le **ressenti** (*Je comprends que ce flou ait pesé sur vous*), datez le **fait** (*trois validations arrivées la veille au soir*), et retirez l’**intention prêtée** (*« il cherche à me nuire » → « le manque de délai vous a mis en difficulté »*).',
        ),
      ),
      flash(
        b('Mediation vocabulary C1', 'Lexique de la médiation C1'),
        [
          ['le procès d’intention', b('attributing bad motives without proof', 'prêter une intention malveillante à autrui')],
          ['la reformulation miroir', b('neutral paraphrasing of a party’s point', 'reprise fidèle et apaisée d’un propos')],
          ['l’équidistance', b('balanced impartiality toward both sides', 'neutralité égale envers les deux parties')],
          ['objectiver les faits', b('to turn grievances into verifiable facts', 'ramener un reproche à des éléments concrets')],
          ['apaiser le climat', b('to de-escalate the atmosphere', 'faire retomber la tension relationnelle')],
        ],
      ),
      mc(
        b('During mediation, Claire says: « Marc retient volontairement les infos pour me faire échouer ! » How should the mediator reframe this?', 'En médiation, Claire lance : « Marc retient volontairement les infos pour me faire échouer ! » Comment le médiateur doit-il recadrer ?'),
        [
          'Claire, je note que l’absence d’informations en amont vous a mise en difficulté sur le dossier ; revenons aux créneaux de transmission précis entre vous deux.',
          'Marc, pourquoi sabotez-vous volontairement le travail de Claire ?',
          'Claire, vous êtes paranoïaque, arrêtez d’accuser vos collègues.',
          'Restons-en là, je vais demander une sanction contre Marc dès demain.',
        ],
        {
          explain: b('Refocusing from alleged malice onto the actual transmission gap keeps Marc engaged and Claire heard.', 'Dissocier l’intention prêtée du manque de transmission concret préserve le dialogue.'),
        },
      ),
      sort(
        b('Sort into Verifiable fact or Interpretation / blame.', 'Classez : fait objectivé ou interprétation / jugement.'),
        [b('Verifiable fact', 'Fait objectivé'), b('Interpretation / blame', 'Interprétation / jugement')],
        [
          ['Les deux comptes rendus du mois dernier ont été envoyés après 19 h la veille du comité.', 0],
          ['Il fait exprès de m’envoyer ses fichiers trop tard.', 1],
          ['Lors de la réunion du 12, trois points de l’ordre du jour n’ont pas été abordés.', 0],
          ['Elle manque totalement de respect envers mon équipe.', 1],
          ['Les périmètres de validation entre Achat et Juridique n’ont jamais été écrits.', 0],
        ],
      ),
      gap(
        P.complete,
        'Un médiateur garantit l’___ entre les parties : il invite chacun à ___ les faits plutôt que de céder au procès d’___.',
        [['équidistance'], ['objectiver'], ['intention']],
        {
          choices: [
            ['équidistance', 'hostilité', 'urgence'],
            ['objectiver', 'aggraver', 'oublier'],
            ['intention', 'action', 'erreur'],
          ],
          explain: b('Équidistance = balanced neutrality; objectiver = ground in facts; procès d’intention = imputing malice.', 'L’équidistance exige d’objectiver les faits en écartant tout procès d’intention.'),
        },
      ),
      pairs(
        P.match,
        [
          ['désamorcer l’escalade', b('to stop conflict from spiralling', 'enrayer la montée de la tension')],
          ['la parité de parole', b('equal speaking time', 'équilibre d’expression entre parties')],
          ['suspendre son jugement', b('to withhold premature judgment', 'ne pas trancher avant d’avoir tout entendu')],
          ['le ressenti légitime', b('valid personal emotional impact', 'vécu affectif recevable sans être un fait brut')],
          ['le périmètre de responsabilité', b('defined scope of ownership', 'frontière claire des rôles')],
        ],
      ),
      dlg(
        b('Opening a two-person mediation', 'Ouverture d’une médiation bipartite'),
        b('Two team leads, Sonia and Karim, have stopped speaking after a tense client handover.', 'Sonia et Karim ne se parlent plus après une passation client conflictuelle.'),
        [['Karim', 'm'], ['Vous (DRH / médiateur)', 'f']],
        [
          [0, 'Je vous préviens, si elle recommence à tout rejeter sur mon équipe, je quitte la salle.', 'I am warning you, if she starts blaming everything on my team again, I am walking out.'],
          [1, {
            options: [
              'Karim, je mesure votre exaspération. Ici, chacun s’exprimera tour à tour sans interruption, uniquement sur des faits datés, pour définir une règle de passation claire.',
              'Si vous partez, ce sera considéré comme une faute grave immédiate.',
              'Ne vous inquiétez pas, tout le monde sait que Sonia a un caractère difficile.',
            ],
            explain: b('Validating irritation while immediately enforcing parity and fact-based rules reassures both parties.', 'Reconnaître l’exaspération tout en posant parité et règle factuelle sécurise la séance.'),
          }],
          [0, 'D’accord. Sur le dossier Alpha, mon équipe a reçu les specs finales vendredi à 18 h pour un envoi lundi matin.', 'Fine. On the Alpha file, my team received final specs Friday at 6 p.m. for a Monday morning delivery.'],
          [1, {
            options: [
              'Merci pour cet élément précis : un délai de réception le vendredi à 18 h pour le lundi matin. Sonia, comment ce calendrier s’est-il présenté de votre côté ?',
              'C’est donc entièrement la faute de Sonia, dossier clos.',
              'Vendredi 18 h, c’est tout à fait normal dans notre secteur.',
            ],
            explain: b('Logging the timestamp neutrally and inviting Sonia’s side maintains strict equidistance.', 'Noter le fait daté avec neutralité puis donner la parole à Sonia respecte la parité.'),
          }],
        ],
      ),
    ],
    [
      b('Establish confidentiality, equal speaking time and a solution-oriented goal before facts.', 'Posez confidentialité, parité et recherche de solution avant d’ouvrir le débat.'),
      b('Validate feelings without endorsing unproven accusations of bad faith.', 'Accueillez le ressenti sans valider de procès d’intention.'),
      b('Mirror back neutral timestamps and concrete process gaps.', 'Reformulez en faits datés et écarts d’organisation concrets.'),
    ],
    [
      ['l’équidistance', b('neutral impartiality', 'neutralité égale')],
      ['objectiver les faits', b('to ground in facts', 'ramener au concret')],
      ['le procès d’intention', b('attributing malice', 'prêter de mauvaises intentions')],
      ['la reformulation miroir', b('mirror paraphrasing', 'reprise fidèle et neutre')],
    ],
  ),

  lesson(
    C,
    2,
    ['recentering-and-hr-interviews', 'recadrage-et-entretien-rh'],
    b('Leading HR recentering & sensitive meetings', 'Entretien de recadrage et dossiers RH sensibles'),
    b('Conduct firm yet respectful HR recentering meetings and handle formal complaints factually.', 'Mener un recadrage ferme et respectueux et instruire un signalement RH avec rigueur.'),
    [
      b('Frame corrective HR standards firmly without personal humiliation', 'Rappeler un cadre disciplinaire ou managérial avec fermeté et dignité'),
      b('Read formal HR briefing notes and identify legal/procedural safeguards', 'Lire une note RH et identifier les garanties de procédure'),
      b('Handle denial, tears or deflection professionally in a one-to-one', 'Gérer déni, émotion ou esquive lors d’un entretien individuel'),
    ],
    13,
    [
      card(
        b('Firmness without humiliation: l’entretien de recadrage', 'L’entretien de recadrage serein'),
        b(
          'An **entretien de recadrage** addresses repeated breaches of professional norms (missing mandatory handovers, sharp remarks in public) before formal disciplinary steps. Structure it around four pillars: 1) **Rappel du cadre** (*Voici ce qui est attendu à ce poste*) ; 2) **Écart constaté** (*Trois incidents datés montrent…*) ; 3) **Écoute de l’explication** (*Comment analysez-vous ces situations ?*) ; 4) **Attendu clair et jalon de suivi** (*Point à J+30*).',
          'L’**entretien de recadrage** traite des manquements répétés avant toute sanction formelle. Appuyez-vous sur quatre piliers : 1) **Rappel du cadre attendu** ; 2) **Constat daté des écarts** ; 3) **Temps d’écoute réel** ; 4) **Engagement mesurable avec bilan à J+30**.',
        ),
        {
          ex: [
            ['Cet entretien vise à rectifier une dérive précise, non à remettre en cause votre expertise technique.', 'This meeting aims to correct a specific drift, not call your technical expertise into question.'],
            ['D’ici trente jours, j’attends une amélioration observable sur la communication en séance.', 'Within thirty days, I expect observable improvement in meeting communication.'],
          ],
        },
      ),
      trap(
        b('Avoid psychological labelling and unverified gossip', 'Évitez étiquettes psychologiques et ouï-dire'),
        b(
          'In French labour law and HR governance, never write or say *« vous êtes toxique / agressif par nature »* or rely on vague *« on m’a dit que… »*. Anchor every remark in **dated behaviour** (*propos tenus en réunion le 4 mars*) and preserve the **contradictoire** (letting the employee state their version before any decision).',
          'En droit du travail et gouvernance RH, bannissez les qualificatifs personnels (*« toxique », « impulsif »*) et les rumeurs (*« on m’a rapporté… »*). Ancrez chaque constat dans des **comportements datés** et respectez le principe du **contradictoire** en recueillant la version du salarié.',
        ),
      ),
      doc(
        {
          look: 'email',
          title: b('Confidential HR briefing note', 'Note RH confidentielle'),
          text: 'Objet : Préparation entretien de recadrage — Département Achats\n\nRappel des faits vérifiés : lors des comités des 11 et 25 mars, M. V. a interrompu à plusieurs reprises les chargées d’études en qualifiant leurs chiffrages d’« amateurs » devant un prestataire externe (trois témoins concordants).\n\nPosition retenue : rappel ferme de l’obligation de courtoisie professionnelle et de solidarité devant tiers ; recueil des éventuelles difficultés de charge de travail invoquées par M. V. ; point d’étape formel fixé à quatre semaines.',
        },
        b('Which safeguard in this HR note ensures procedural fairness?', 'Quelle garantie de cette note RH assure l’équité de la procédure ?'),
        [
          b('It relies on dated facts with corroborated witnesses and leaves room to hear M. V.’s workload issues', 'Elle s’appuie sur des faits datés et concordants tout en prévoyant d’entendre les difficultés de M. V.'),
          b('It pronounces immediate dismissal before meeting M. V.', 'Elle prononce un licenciement immédiat avant même de le rencontrer'),
          b('It invites the external vendor to join the disciplinary interview', 'Elle convie le prestataire externe à l’entretien disciplinaire'),
          b('It labels M. V. personally without mentioning specific meetings', 'Elle juge la personnalité de M. V. sans mentionner de date'),
        ],
      ),
      mc(
        P.best,
        [
          'Je comprends que la pression budgétaire soit forte ; toutefois, critiquer un collègue devant un prestataire reste inacceptable et doit cesser immédiatement.',
          'Tout le service se plaint de votre mauvais caractère depuis des mois.',
          'Si vos collègues étaient plus compétents, vous n’auriez pas à hausser le ton.',
          'Oublions cet incident, l’essentiel est que le contrat soit signé.',
        ],
        {
          fr: 'Comment recadrer un manager qui a humilié un collaborateur devant un client ?',
          explain: b('Acknowledge pressure briefly, then state an unambiguous boundary on behaviour.', 'Reconnaître la pression sans excuser le comportement pose une limite nette et juste.'),
        },
      ),
      sort(
        b('Sort into Legally & managerially sound or Risky / biased HR phrasing.', 'Classez : formulation RH rigoureuse ou formulation risquée / biaisée.'),
        [b('Sound & objective', 'Rigoureuse et factuelle'), b('Risky / biased', 'Risquée / biaisée')],
        [
          ['Trois témoins confirment les propos tenus lors du comité du 25 mars.', 0],
          ['Vous avez un tempérament incompatible avec le travail d’équipe.', 1],
          ['Quelles difficultés opérationnelles souhaitez-vous porter à ma connaissance ?', 0],
          ['On m’a murmuré dans les couloirs que vous bloquez les dossiers.', 1],
          ['Nous ferons un bilan factuel des indicateurs de coopération dans quatre semaines.', 0],
        ],
      ),
      gap(
        P.complete,
        'Le principe du ___ impose d’entendre la version du collaborateur sur des faits ___ avant d’arrêter toute ___ managériale.',
        [['contradictoire'], ['datés'], ['mesure']],
        {
          choices: [
            ['contradictoire', 'silence', 'hasard'],
            ['datés', 'flous', 'imaginés'],
            ['mesure', 'rumeur', 'faute'],
          ],
          explain: b('Principe du contradictoire = hearing both sides; faits datés = dated facts; mesure managériale = managerial measure.', 'Le contradictoire, les faits datés et la mesure proportionnée fondent la rigueur RH.'),
        },
      ),
      ord(
        P.order,
        'Votre expertise demeure précieuse, mais ces propos en public doivent cesser.',
        {
          tr: b('Your expertise remains valuable, but these remarks in public must stop.', 'Votre expertise demeure précieuse, mais ces propos en public doivent cesser.'),
          extra: ['toujours'],
          explain: b('Distinguishing professional skill from unacceptable public conduct preserves dignity while setting a hard limit.', 'Séparer compétence reconnue et comportement inacceptable préserve la dignité tout en recadrant.'),
        },
      ),
      dlg(
        b('Handling deflection during a recentering meeting', 'Gérer l’esquive lors d’un recadrage'),
        b('You are leading a one-to-one recentering meeting with Laurent after two client-facing outbursts.', 'Vous menez un entretien de recadrage avec Laurent après deux éclats de voix devant un prestataire.'),
        [['Laurent', 'm'], ['Vous (Directrice)', 'f']],
        [
          [0, 'Écoutez, tout ça c’est monté en épingle ! Si l’équipe me remettait des tableaux propres, je n’aurais pas à hausser le ton !', 'Listen, this is all blown out of proportion! If the team gave me clean spreadsheets, I would not have to raise my voice!'],
          [1, {
            options: [
              'Laurent, la qualité des tableaux est un sujet qu’on traitera sur le plan organisationnel ; sur le plan comportemental, vos propos devant un tiers le 25 mars ne sont pas conformes à notre cadre.',
              'Vous avez raison, les chargées d’études sont responsables de votre énervement.',
              'Arrêtez de crier dans mon bureau sinon vous sortez !',
            ],
            explain: b('Separating the workflow issue from the behavioural boundary prevents blame deflection cleanly.', 'Dissocier le sujet d’organisation de la règle de conduite empêche le déplacement de responsabilité.'),
          }],
          [0, 'Bon… Je reconnais que j’aurais dû attendre la fin de la réunion pour en parler en interne.', 'Well… I admit I should have waited until after the meeting to discuss it internally.'],
          [1, {
            options: [
              'Merci pour cette prise de recul. Convenons de deux règles : tout désaccord technique se règle en interne, et nous faisons un point d’étape le 30 du mois.',
              'C’est bien, n’en parlons plus jamais et pas besoin de suivi.',
              'Cette reconnaissance arrive trop tard, je transmets au service contentieux.',
            ],
            explain: b('Welcoming his acknowledgement and locking in concrete rules + a 30-day review ensures durable change.', 'Valider la prise de conscience puis fixer règle claire et suivi à 30 jours ancre le changement.'),
          }],
        ],
      ),
    ],
    [
      b('Anchor HR recentering in dated behaviour and corroborated facts, never personality labels.', 'Ancrez tout recadrage sur des faits datés, jamais sur des jugements de personne.'),
      b('Protect the « principe du contradictoire » by genuinely listening before concluding.', 'Respectez le principe du contradictoire en recueillant les explications du collaborateur.'),
      b('Separate operational causes from behavioural boundaries, and schedule a J+30 review.', 'Dissociez problème d’outil et limite comportementale, puis fixez un bilan à J+30.'),
    ],
    [
      ['l’entretien de recadrage', b('recentering HR interview', 'entretien formel de mise au point')],
      ['le principe du contradictoire', b('right to be heard / adversarial fairness', 'écoute des deux versions')],
      ['la dérive', b('behavioural drift', 'écart progressif au cadre')],
      ['le bilan à J+30', b('30-day follow-up review', 'point d’étape à trente jours')],
    ],
  ),

  lesson(
    C,
    3,
    ['formalising-mediation-agreements', 'formaliser-un-accord-de-mediation'],
    b('Recording fair agreements & mediation minutes', 'Protocoles d’accord et comptes rendus équitables'),
    b('Draft balanced written agreements, avoid hidden blame in HR minutes and lock in follow-up clauses.', 'Rédiger des accords écrits équilibrés, éviter les biais de compte rendu et prévoir les clauses de suivi.'),
    [
      b('Phrase mutual commitments in active, verifiable terms (qui fait quoi, d’ici quand)', 'Formuler des engagements réciproques vérifiables et datés'),
      b('Write neutral minutes free of loaded verbs or implicit blame', 'Rédiger un compte rendu neutre exempt de biais rédactionnel'),
      b('Draft a C1 written mediation summary and action protocol', 'Rédiger une synthèse écrite et un protocole d’accord de niveau C1'),
    ],
    13,
    [
      card(
        b('From oral truce to durable written protocol', 'De la trêve orale au protocole écrit durable'),
        b(
          'Verbal good intentions fade within two weeks. A strong C1 **protocole d’accord de médiation** (or **relevé d’engagements**) stays brief, symmetrical and operational: 1) **Objet** (neutral statement of what needed clarification, without assigning guilt); 2) **Engagements réciproques** (verifiable behaviours, SLA deadlines, escalation path); 3) **Clause de revoyure** (review date at J+30 / J+60) and **clause de confidentialité**.',
          'Les bonnes intentions s’effritent vite sans écrit. Un **protocole d’accord** solide reste bref, symétrique et opérationnel : 1) **Objet neutre** (clarification des modalités sans désigner de coupable) ; 2) **Engagements réciproques** datés et observables ; 3) **Clause de revoyure** (à J+30 / J+60) et **confidentialité**.',
        ),
        {
          ex: [
            ['Les parties conviennent de transmettre les éléments préparatoires au plus tard 48 heures ouvrées avant chaque comité.', 'The parties agree to submit preparatory inputs no later than 48 working hours before each committee.'],
            ['Un point d’évaluation conjoint se tiendra à trente jours en présence de la DRH.', 'A joint evaluation check-in will take place at thirty days with HR present.'],
          ],
        },
      ),
      tip(
        b('Neutral drafting verbs in HR records', 'Verbes neutres dans les écrits RH'),
        b(
          'In official minutes, prefer **« A indique que… ; B précise que… ; les parties conviennent de… »** over loaded verbs such as *« A se plaint de… »*, *« B reconnaît sa faute »* or *« C s’emporte »*. Neutral reporting preserves trust if the document is later shared with leadership.',
          'Dans un compte rendu, préférez **« A indique que… ; B précise que… ; les parties conviennent de… »** aux tournures orientées (*« A se plaint de… »*, *« B avoue… »*). La neutralité protège l’équité si le texte est relu ultérieurement.',
        ),
      ),
      flash(
        b('Written agreement terms', 'Termes du protocole écrit'),
        [
          ['le relevé d’engagements', b('written record of commitments', 'document actant les décisions prises')],
          ['la clause de revoyure', b('scheduled review / revisit clause', 'rendez-vous de vérification convenu')],
          ['la symétrie des engagements', b('balanced mutual obligations', 'équilibre des efforts entre parties')],
          ['la voie d’escalade', b('agreed escalation path', 'procédure prévue en cas de blocage')],
          ['en l’état', b('as things stand currently', 'dans la situation actuelle')],
        ],
      ),
      mc(
        P.best,
        [
          'Les deux responsables s’engagent à valider conjointement le rétroplanning chaque lundi matin avant 10 h et à signaler tout aléa sous 24 heures.',
          'Chacun fera de son mieux pour être plus gentil et communiquer davantage à l’avenir.',
          'Paul reconnaît son mauvais esprit et promet de ne plus déranger Lucie.',
          'En cas de nouveau conflit, le premier qui proteste sera muté d’office.',
        ],
        {
          fr: 'Quelle clause d’accord de médiation est opérationnelle, équitable et vérifiable ?',
          explain: b('Concrete times (Monday before 10 a.m., 24-hour alert) and balanced obligations make an agreement enforceable.', 'Des jalons vérifiables et réciproques rendent l’accord applicable.'),
        },
      ),
      pairs(
        P.match,
        [
          ['d’un commun accord', b('by mutual agreement', 'par entente partagée')],
          ['à titre transitoire', b('on an interim / transitional basis', 'provisoirement pour sécuriser la reprise')],
          ['sans préjudice de', b('without prejudice to', 'sans remettre en cause')],
          ['sous quarante-huit heures ouvrées', b('within 48 working hours', 'délai de deux jours ouvrés')],
          ['d’ici l’échéance convenue', b('by the agreed deadline', 'avant la date arrêtée ensemble')],
        ],
      ),
      gap(
        P.complete,
        'Pour éviter que les tensions ne resurgissent, le protocole fixe des engagements ___ et prévoit une ___ de revoyure à trente jours afin d’évaluer leur ___ effective.',
        [['réciproques'], ['clause'], ['application']],
        {
          choices: [
            ['réciproques', 'unilatéraux', 'secrets'],
            ['clause', 'sanction', 'rumeur'],
            ['application', 'annulation', 'disparition'],
          ],
          explain: b('Engagements réciproques = mutual commitments; clause de revoyure = review clause; application effective = effective implementation.', 'La réciprocité, la clause de revoyure et le suivi d’application pérennisent l’accord.'),
        },
      ),
      ord(
        P.order,
        'Les deux directions conviennent de formaliser toute demande urgente par courriel sous vingt-quatre heures.',
        {
          tr: b('Both departments agree to formalise any urgent request by email within 24 hours.', 'Les deux directions conviennent de formaliser toute demande urgente par courriel sous vingt-quatre heures.'),
          extra: ['jamais'],
          explain: b('Formalising urgent requests in writing removes ambiguity and creates an objective trace.', 'Écrire toute demande urgente évite l’oubli et l’interprétation.'),
        },
      ),
      write(
        b('Write a C1 mediation summary', 'Rédiger un relevé de conclusions de médiation C1'),
        b('Draft a neutral C1 mediation summary memo (85–125 words) following a meeting between the Product Lead (Sonia) and Tech Lead (Karim): state the neutral purpose (clarifying release handovers), list two balanced mutual commitments with clear 48-hour / Monday deadlines, define a calm escalation rule, and set a 30-day review clause.', 'Rédigez un relevé de conclusions de médiation C1 (85–125 mots) entre Sonia (Produit) et Karim (Technique) : rappelez l’objet neutre (sécuriser les passations), formulez deux engagements réciproques datés (délai de 48 h et point du lundi), précisez le recours en cas de blocage et fixez une clause de revoyure à 30 jours.'),
        85,
        125,
        [
          b('Neutral framing with zero blame assignment', 'Objet neutre sans désignation de coupable'),
          b('Symmetrical commitments with concrete deadlines (48h, Monday)', 'Engagements réciproques précis et datés (48 h, lundi)'),
          b('Escalation rule + 30-day review clause (clause de revoyure)', 'Voie d’escalade claire et clause de revoyure à J+30'),
        ],
        'Relevé de conclusions — Médiation Produit / Technique\n\nÀ l’issue de la rencontre du jour, Sonia et Karim ont clarifié d’un commun accord les modalités de passation des mises en production.\n\nLes parties conviennent des engagements réciproques suivants :\n1. L’équipe Produit transmet les spécifications gelées au moins quarante-huit heures ouvrées avant le déploiement.\n2. L’équipe Technique confirme la faisabilité ou signale tout point bloquant lors du point conjoint du lundi à 9 h.\n\nEn cas de désaccord persistant sur la priorité d’un correctif, l’arbitrage est soumis sous quatre heures à la direction des opérations.\n\nConformément à la clause de revoyure, un bilan d’application se tiendra dans trente jours.',
      ),
    ],
    [
      b('Write neutral HR minutes using balanced verbs (« indique », « précise », « conviennent »).', 'Rédigez des comptes rendus neutres à l’aide de verbes équilibrés.'),
      b('Anchor every agreement in mutual, timed actions rather than vague goodwill.', 'Traduisez l’accord en engagements symétriques et datés.'),
      b('Include a clear escalation path and a J+30 clause de revoyure.', 'Intégrez toujours une voie d’escalade et une clause de revoyure à J+30.'),
    ],
    [
      ['le relevé d’engagements', b('action commitment record', 'synthèse des engagements')],
      ['la clause de revoyure', b('review clause', 'rendez-vous de bilan prévu')],
      ['d’un commun accord', b('by mutual agreement', 'en pleine entente')],
      ['la symétrie', b('reciprocity, balance', 'équilibre entre parties')],
    ],
  ),
];

export default lessons;
