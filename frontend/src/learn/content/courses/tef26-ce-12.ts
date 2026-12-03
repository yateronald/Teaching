import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Modernized TEF Compréhension écrite B2 features press editorials and paired opinion columns where two commentators debate urban transit, housing policy, work rhythms, or education. This course trains you to isolate an editorial’s core thesis from its opening concession, map where Columnist A and Columnist B agree or diverge, and avoid attribution traps under the 60-minute exam clock.',
    'Le niveau B2 du TEF Compréhension écrite modernisé propose régulièrement des éditoriaux de presse et des tribunes croisées sur le transport, le logement, le travail ou l’école. Ce cours vous apprend à isoler la thèse centrale d’une simple concession, à tracer convergences et divergences entre deux auteurs et à éviter les pièges d’attribution en temps limité.',
  ),
  outcomes: [
    b('Separate a columnist’s central thesis from concessive openings (certes, il est vrai que, force est d’admettre)', 'Distinguer la thèse centrale d’une concession d’ouverture (certes, il est vrai que, force est d’admettre)'),
    b('Build a rapid comparison grid showing shared premises vs core disagreements between two writers', 'Repérer vite terrain d’entente et ligne de fracture entre deux tribunes opposées'),
    b('Avoid blending Columnist A’s concessions or solutions into Columnist B’s position', 'Éviter d’attribuer à l’auteur A une réserve ou une solution défendue par l’auteur B'),
    b('Decode qualified approval, pragmatic skepticism, and conditional support in reader letters and press dossiers', 'Identifier soutien conditionnel, scepticisme pragmatique et critique constructive dans les courriers de lecteurs'),
  ],
};

const DOC_EDITO_SEMAINE_4J: Doc = {
  look: 'article',
  title: b('Éditorial - La semaine de quatre jours à l’essai', 'Éditorial - La semaine de quatre jours à l’essai'),
  source: b('La Tribune du Mardi', 'La Tribune du Mardi'),
  text: 'Certes, condenser trente-cinq heures de travail sur quatre journées complique l’organisation des garderies et exige une refonte des plannings dans les services d’urgence.\n\nIl n’en demeure pas moins que les premiers projets pilotes menés en Ontario et dans le Grand Lyon montrent une baisse nette de l’absentéisme de courte durée sans perte de productivité. Plutôt que d’imposer une réforme uniforme par décret, les pouvoirs publics gagneraient à financer des expérimentations volontaires négociées branche par branche.',
};

const DOC_EDITO_VOITURE_CENTRE: Doc = {
  look: 'article',
  title: b('Chronique urbaine - Bannir les véhicules anciens dès janvier ?', 'Chronique urbaine - Bannir les véhicules anciens dès janvier ?'),
  source: b('Courrier Métropolitain', 'Courrier Métropolitain'),
  text: 'Personne ne conteste l’urgence de réduire les émissions polluantes aux abords des écoles et des artères commerçantes. Toutefois, interdire du jour au lendemain l’accès au centre-ville aux voitures immatriculées avant 2014 revient à pénaliser en priorité les ménages de banlieue qui n’ont ni l’épargne pour changer de véhicule ni de liaison ferroviaire fiable après 20 h.\n\nUne transition écologiquement crédible suppose d’abord de doubler la fréquence des autobus régionaux avant d’appliquer toute sanction financière.',
};

const DOC_DUAL_TELEPHONE_ECOLE: Doc = {
  look: 'article',
  title: b('Débat - Faut-il verrouiller les téléphones au lycée ?', 'Débat - Faut-il verrouiller les téléphones au lycée ?'),
  source: b('Cahier Éducation et Société', 'Cahier Éducation et Société'),
  text: 'Point de vue A (Claire Moreau) : Si personne ne nie l’intérêt pédagogique ponctuel du numérique, laisser les téléphones dans les poches fragmente l’attention entre deux cours. Les casiers verrouillés dès l’entrée restaurent les échanges réels dans la cour.\n\nPoint de vue B (Tariq Benali) : Tout comme Mme Moreau, je souhaite des salles de classe libérées des notifications incessantes. En revanche, la confiscation systématique décourage la responsabilisation : mieux vaut former les élèves à gérer ces outils en autonomie plutôt que d’interdire sans éduquer.',
};

const DOC_DUAL_TOURISME_QUOTAS: Doc = {
  look: 'page',
  title: b('Regards croisés - Réguler la fréquentation des centres historiques', 'Regards croisés - Réguler la fréquentation des centres historiques'),
  source: b('Revue Territoires 2026', 'Revue Territoires 2026'),
  text: 'Tribune 1 (Élodie Gagnon) : Dans le Vieux-Québec comme au Mont-Saint-Michel, la flambée des locations touristiques chasse les habitants permanents. Seul un plafond quotidien d’arrivées de groupes préservera l’âme du quartier.\n\nTribune 2 (Marc-Antoine Lefèvre) : S’il est indéniable que les résidents subissent une hausse insoutenable des loyers, instaurer des quotas rigides pénaliserait les petits commerces hors saison. Une tarification modulée selon les mois étalerait plus justement l’afflux sans fermer la porte aux visiteurs.',
};

const DOC_DUAL_GRATUIT_TRANSPORT: Doc = {
  look: 'article',
  title: b('Forum urbain - Gratuité des transports collectifs : pour ou contre ?', 'Forum urbain - Gratuité des transports collectifs : pour ou contre ?'),
  source: b('Journal des Villes', 'Journal des Villes'),
  text: 'Texte A : Supprimer le prix du billet soutient immédiatement le pouvoir d’achat des travailleurs précaires et simplifie les contrôles à bord, tout en rendant les lignes de quartier plus visibles.\n\nTexte B : Certes, la gratuité allège le budget des usagers déjà convaincus, mais elle prive le réseau de recettes indispensables à la maintenance des rames. Pour faire descendre les automobilistes de leur voiture, la ponctualité et l’amplitude horaire pèsent bien plus lourd que la gratuité.',
};

const DOC_DUAL_ENCADREMENT_LOYERS: Doc = {
  look: 'article',
  title: b('Dossier logement - Plafonner les loyers en zone tendue', 'Dossier logement - Plafonner les loyers en zone tendue'),
  source: b('Le Quotidien Économique', 'Le Quotidien Économique'),
  text: 'Auteur A : Sans mécanisme de plafonnement à la relocation, les quartiers centraux deviennent inaccessibles aux enseignants, infirmiers et employés de commerce dont la ville a vitalement besoin.\n\nAuteur B : Reconnaissons que la flambée locative fragilise les travailleurs essentiels. Néanmoins, geler les loyers sans accompagner la mesure d’incitations à la rénovation risque de tarir l’offre privée et d’allonger encore les files d’attente pour chaque appartement disponible.',
};

const DOC_COURRIER_LECTEUR_SOLAIRE: Doc = {
  look: 'letter',
  title: b('Courrier des lecteurs - Agrivoltaïsme en milieu rural', 'Courrier des lecteurs - Agrivoltaïsme en milieu rural'),
  source: b('Rubrique Opinions', 'Rubrique Opinions'),
  text: 'Monsieur le Rédacteur,\nDans votre édition de jeudi, vous présentiez les panneaux solaires sur parcelles agricoles comme une solution miraculeuse. Je comprends parfaitement la nécessité d’offrir aux éleveurs un complément de revenu face aux sécheresses répétées.\n\nToutefois, couvrir des pâturages visibles depuis des sentiers patrimoniaux sans consultation locale préalable risque de braquer les riverains contre la transition énergétique. Encadrons d’abord les zones d’implantation plutôt que de laisser les promoteurs choisir les meilleures terres.',
};

const DOC_DUAL_RETRAITE_FLEXIBLE: Doc = {
  look: 'article',
  title: b('Débat social - La sortie progressive vers la retraite', 'Débat social - La sortie progressive vers la retraite'),
  source: b('Horizons Sociaux', 'Horizons Sociaux'),
  text: 'Chronique 1 : Permettre aux salariés de soixante ans de passer à temps partiel tout en touchant une fraction de leur pension facilite la transmission des savoirs aux recrues et prévient l’épuisement.\n\nChronique 2 : L’idée séduit sur le papier, mais omet une fracture réelle : si les cadres négocient aisément un quatre-cinquièmes, les ouvriers du bâtiment et les aides-soignantes se heurtent souvent à des postes incompatibles avec des horaires allégés et subissent une décote financière durable.',
};

const DOC_DUAL_LANGUE_AFFICHAGE: Doc = {
  look: 'page',
  title: b('Points de vue - Signalétique municipale et accueil des nouveaux arrivants', 'Points de vue - Signalétique municipale et accueil des nouveaux arrivants'),
  source: b('Cahier Citoyenneté 2026', 'Cahier Citoyenneté 2026'),
  text: 'Avis A : Dans les gares et cliniques, maintenir une signalétique publique exclusivement en français rappelle clairement le cadre civique commun et encourage l’immersion linguistique dès les premiers mois.\n\nAvis B : Tout en partageant l’objectif d’une intégration rapide en français grâce à des cours accessibles, j’estime que des pictogrammes universels et des consignes de sécurité traduites dans les centres d’urgence évitent des erreurs médicales graves durant la période d’apprentissage.',
};

const C = 'tef26-ce-12';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-ce-12-l1-editorial-thesis-structure', 'tef26-ce-12-l1-these-et-structure-editorial'],
    b('Spotting thesis, stance & rhetorical structure', 'Identifier la thèse, la posture et le plan d’un éditorial'),
    b('Locate a columnist’s central argument rapidly by separating the opening hook or concession from the actual policy proposal.', 'Repérer rapidement la thèse d’un éditorialiste en distinguant l’accroche ou la concession de la proposition centrale.'),
    [
      b('Distinguish diagnostic opening from normative thesis ("plutôt que de...", "il conviendrait de...")', 'Distinguer le constat d’ouverture de la thèse normative (« plutôt que de… », « il conviendrait de… »)'),
      b('Tell conditional or gradual opposition from outright rejection of a goal', 'Différencier une opposition sur le calendrier ou les moyens d’un rejet du principe même'),
      b('Recognize core French editorial stance verbs (plaider pour, mettre en garde contre, nuancer)', 'Maîtriser les verbes de prise de position dans la presse francophone'),
    ],
    12,
    [
      exam(
        b('Press editorials in TEF B2 (40 questions, 60 min)', 'Éditoriaux de presse au TEF B2 (40 questions, 60 min)'),
        b(
          'B2 press items on the **2026 TEF Compréhension écrite** rarely announce *"Je suis pour"* in line 1. A columnist almost always starts by **acknowledging an obvious fact or counter-argument**, then pivots with **toutefois / il n’en demeure pas moins / plutôt que**, and states the real thesis at the end of paragraph 2.',
          'Dans la presse B2 du **TEF Compréhension écrite 2026**, un éditorialiste écrit rarement *« Je suis pour »* dès la première ligne. Il commence souvent par **reconnaître un fait ou un argument adverse**, puis pivote avec **toutefois / il n’en demeure pas moins / plutôt que** pour formuler sa vraie thèse en fin de texte.',
        ),
      ),
      card(
        b('The 4-part anatomy of a TEF editorial', 'Le plan en 4 temps d’un éditorial au TEF'),
        b(
          'Scan paragraphs rapidly by spotting the logical function of each block:',
          'Repérez d’un coup d’œil le rôle argumentatif de chaque phrase :',
        ),
        {
          ex: [
            ['Personne ne conteste l’urgence de…', b('Shared premise: agrees on the broad goal before objecting.', 'Prémisse partagée : l’auteur valide l’objectif général avant de critiquer la méthode.')],
            ['Certes, condenser… complique…', b('Concession: admits a drawback upfront to sound fair.', 'Concession : reconnaît une difficulté pour crédibiliser sa thèse.')],
            ['Il n’en demeure pas moins que… / Toutefois…', b('Pivot: signals where the author’s real argument begins!', 'Pivot : indique le basculement vers la thèse réelle de l’auteur.')],
            ['Les pouvoirs publics gagneraient à…', b('Proposal: reveals the exact policy recommended.', 'Recommandation : exprime clairement ce que préconise l’éditorialiste.')],
          ],
        },
      ),
      flash(
        b('Editorial stance & argument markers', 'Vocabulaire de la posture éditoriale'),
        [
          ['plaider en faveur de', b('to argue strongly in support of', 'défendre activement une idée ou une réforme')],
          ['mettre en garde contre', b('to warn against a risk or mistake', 'prévenir d’un danger ou d’un effet pervers')],
          ['dresser un constat', b('to lay out an assessment / state of play', 'présenter une analyse claire de la situation')],
          ['nuancer son propos', b('to qualify / add nuance to a claim', 'éviter une position extrême en ajoutant des réserves')],
          ['une mesure contre-productive', b('a counterproductive policy', 'décision qui aggrave le problème qu’elle veut résoudre')],
          ['prendre le contre-pied de', b('to argue the exact opposite of', 'soutenir une thèse opposée à l’opinion dominante')],
        ],
      ),
      doc(
        DOC_EDITO_SEMAINE_4J,
        b('What solution does the editorialist propose regarding the four-day workweek?', 'Quelle démarche l’éditorialiste préconise-t-il au sujet de la semaine de quatre jours ?'),
        [
          b('Funding voluntary pilot trials negotiated sector by sector rather than imposing a uniform decree.', 'Financer des expérimentations volontaires négociées par branche plutôt qu’imposer un décret uniforme.'),
          b('Mandating four-day schedules immediately in all hospital emergency departments.', 'Rendre la semaine de quatre jours obligatoire immédiatement aux urgences hospitalières.'),
          b('Abandoning the four-day week completely because childcare scheduling is too difficult.', 'Abandonner l’idée en raison de l’organisation complexe des garderies.'),
          b('Cutting weekly working hours while accepting lower overall productivity.', 'Réduire les heures tout en acceptant une baisse de productivité.'),
        ],
        {
          explain: b('After conceding scheduling hurdles ("Certes..."), the writer cites pilot gains and concludes: "plutôt que d’imposer une réforme uniforme par décret... financer des expérimentations volontaires".', 'Après la concession initiale (« Certes… »), l’auteur recommande de financer des expérimentations volontaires par branche au lieu d’un décret uniforme.'),
        },
      ),
      doc(
        DOC_EDITO_VOITURE_CENTRE,
        b('Why does the columnist criticize an immediate downtown ban on older cars?', 'Pourquoi le chroniqueur critique-t-il l’interdiction immédiate des véhicules anciens en centre-ville ?'),
        [
          b('It unfairly penalizes outer-suburb households lacking affordable alternatives until regional bus frequency doubles.', 'Elle pénalise les ménages de banlieue sans alternative fiable tant que la fréquence des bus régionaux n’est pas doublée.'),
          b('He denies that air pollution near schools and shops poses any problem.', 'Il nie que la pollution près des écoles et commerces soit préoccupante.'),
          b('He believes cars built before 2014 emit less pollution than modern regional buses.', 'Il estime que les voitures d’avant 2014 polluent moins que les bus récents.'),
          b('He opposes any environmental measure in metropolitan centers under all circumstances.', 'Il rejette par principe toute mesure écologique en milieu urbain.'),
        ],
        {
          explain: b('Notice sentence 1 ("Personne ne conteste l’urgence de réduire les émissions"): he shares the environmental goal, yet opposes punishing suburban drivers before doubling regional bus service.', 'L’auteur partage l’objectif écologique (« Personne ne conteste l’urgence… »), mais s’oppose à une sanction avant le doublement des bus régionaux.'),
        },
      ),
      mc(
        P.best,
        [
          b('Conditional support favoring gradual sector-by-sector experimentation over top-down imposition.', 'Un soutien mesuré favorable à des essais graduels par branche plutôt qu’à une obligation uniforme.'),
          b('Total hostility toward any workplace schedule change.', 'Une hostilité totale envers toute modification des horaires.'),
          b('Unconditional enthusiasm demanding instant nationwide legislation.', 'Un enthousiasme sans réserve réclamant une loi immédiate pour tous.'),
          b('Indifference toward childcare logistics and absenteeism rates.', 'Une indifférence complète aux garderies et à l’absentéisme.'),
        ],
        {
          fr: 'Dans DOC_EDITO_SEMAINE_4J, quelle expression décrit le mieux l’attitude de l’éditorialiste ?',
          explain: b('The writer supports the pilots’ results while acknowledging childcare challenges and rejecting top-down uniformity.', 'L’auteur approuve les résultats pilotes mais reste prudent et refuse l’imposition uniforme.'),
        },
      ),
      sort(
        b('Sort each phrase into Supportive / Advocacy stance or Cautionary / Critical stance.', 'Classez : Posture de soutien / plaidoyer ou Posture critique / mise en garde.'),
        [b('Supportive / Advocacy stance', 'Soutien / Plaidoyer'), b('Cautionary / Critical stance', 'Critique / Mise en garde')],
        [
          ['Plaider en faveur d’une réforme négociée', 0],
          ['Mettre en garde contre une pénalisation injuste', 1],
          ['Saluer une baisse nette de l’absentéisme', 0],
          ['Dénoncer une mesure prise du jour au lendemain', 1],
          ['Encourager des expérimentations volontaires', 0],
          ['Rejeter une application uniforme sans alternative', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['du jour au lendemain', b('overnight / abruptly without transition', 'brutalement sans période de transition')],
          ['pénaliser en priorité', b('to hit / disadvantage above all', 'désavantager avant tout une catégorie')],
          ['sans perte de productivité', b('with no drop in output', 'en maintenant le niveau de production')],
          ['par décret uniforme', b('by blanket government decree', 'par règle nationale identique pour tous')],
          ['contester l’urgence', b('to dispute how urgent something is', 'remettre en cause le caractère prioritaire')],
        ],
      ),
      gap(
        P.completeText,
        'Si l’auteur ne ___ pas l’objectif écologique, il met en ___ contre une interdiction brutale qui ___ avant tout les travailleurs de banlieue.',
        [['conteste'], ['garde'], ['pénalise']],
        {
          choices: [
            ['conteste', 'plaide', 'gagne'],
            ['garde', 'voiture', 'fréquence'],
            ['pénalise', 'double', 'condense'],
          ],
          explain: b('Ne conteste pas (does not dispute), met en garde contre (warns against), pénalise (penalizes).', 'Ne conteste pas l’objectif, met en garde contre, pénalise les banlieusards.'),
        },
      ),
      ord(
        P.order,
        'Les autorités devraient doubler la fréquence des bus avant toute interdiction.',
        {
          tr: b('Authorities should double bus frequency before any ban.', 'Les autorités devraient doubler la fréquence des bus avant toute interdiction.'),
          extra: ['jamais'],
          explain: b('Subject (Les autorités) + conditional verb (devraient) + infinitive (doubler la fréquence des bus) + time limit (avant toute interdiction).', 'Proposition normative au conditionnel : « devraient + infinitif + avant toute… ».'),
        },
      ),
      conj(
        'soutenir',
        b('Present tense (supporting or arguing a viewpoint)', 'Présent (soutenir une thèse ou un projet)'),
        [
          ['je', 'soutiens'],
          ['tu', 'soutiens'],
          ['il / elle', 'soutient'],
          ['nous', 'soutenons'],
          ['vous', 'soutenez'],
          ['ils / elles', 'soutiennent'],
        ],
        {
          given: [0, 3],
          explain: b('Like tenir: je soutiens, il soutient, nous soutenons, ils soutiennent.', 'Comme tenir : je soutiens, nous soutenons, ils soutiennent.'),
        },
      ),
    ],
    [
      b('Never confuse the opening concession ("Certes…") with the editorialist’s actual recommendation.', 'Ne confondez jamais la concession d’ouverture (« Certes… ») avec la recommandation réelle.'),
      b('Watch "Personne ne conteste X. Toutefois Y": the writer accepts the goal X yet rejects the method Y.', 'Dans « Personne ne conteste X. Toutefois Y », l’auteur accepte l’objectif mais rejette la méthode.'),
      b('Read the final sentence closely: French columnists regularly place their concrete alternative there.', 'Lisez avec attention la dernière phrase : elle contient souvent la solution alternative proposée.'),
      b('Look for contrast anchors ("plutôt que de", "avant d’appliquer") to locate policy nuances.', 'Repérez « plutôt que de » et « avant d’appliquer » pour cerner les conditions posées par l’auteur.'),
    ],
    [
      ['plaider en faveur de', b('to advocate for', 'défendre activement une mesure')],
      ['mettre en garde contre', b('to warn against', 'alerter sur un risque ou un effet négatif')],
      ['du jour au lendemain', b('overnight / abruptly', 'sans délai ni préparation progressive')],
      ['il n’en demeure pas moins', b('the fact remains nonetheless', 'malgré cela, il reste vrai que')],
      ['prendre le contre-pied', b('to take the opposite stance', 'soutenir l’avis contraire')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-ce-12-l2-concession-pivot-markers', 'tef26-ce-12-l2-concession-et-pivots-argumentatifs'],
    b('Concessions, pivots & attribution traps', 'Concessions, pivots et pièges d’attribution'),
    b('Compare two opposing press columns without mixing up shared premises, concessions, and conflicting remedies.', 'Comparer deux tribunes de presse opposées sans confondre points d’accord, concessions et remèdes divergents.'),
    [
      b('Locate exact points of agreement ("tout comme", "s’il est indéniable que") in dual-column items', 'Repérer les points d’accord exacts dans une confrontation de deux auteurs'),
      b('Avoid attributing Author A’s remedy to Author B or misreading a tactical concession as full agreement', 'Éviter les pièges d’attribution entre chroniqueur A et chroniqueur B'),
      b('Decode French concessive linkers (en revanche, force est d’admettre, s’il est indéniable que)', 'Maîtriser les charnières de concession et d’opposition en B2'),
    ],
    12,
    [
      trap(
        b('The Dual-Viewpoint Attribution Trap', 'Le piège d’attribution entre deux tribunes'),
        b(
          'In TEF dual-opinion questions, two options often sound **true** because they paraphrase something in the text, **yet belong to the wrong writer**! Author B often begins by agreeing with Author A’s **diagnosis** (*"Tout comme Mme Moreau..."* or *"S’il est indéniable que..."*), then proposes the **opposite remedy**. Always check **who proposes what**!',
          'Dans les textes à deux opinions du TEF, deux options paraissent souvent **vraies** parce qu’elles figurent bien dans le texte, **mais chez le mauvais auteur** ! L’auteur B commence souvent par valider le **constat** de A (*« Tout comme Mme Moreau… »*, *« S’il est indéniable que… »*), puis défend un **remède opposé**.',
        ),
      ),
      tip(
        b('Build a 10-second comparison grid', 'Tracer une grille rapide en 10 secondes'),
        b(
          'Split every dual editorial into 3 tiny slots:\n• **Accord (Shared ground)**: what BOTH writers accept (e.g. class distractions hurt learning / rising rents squeeze locals).\n• **Désaccord (Divergence)**: where they split (lockers vs digital literacy; arrival quotas vs seasonal pricing).\n• **Concession interne**: what A or B admits against their own side (`si personne ne nie...`).',
          'Découpez toute confrontation en 3 cases rapides :\n• **Accord commun** : ce que les DEUX auteurs admettent (ex. distraction en classe / hausse des loyers).\n• **Ligne de fracture** : le point de rupture (casiers contre éducation ; quotas contre tarification modulée).\n• **Concession interne** : ce qu’un auteur reconnaît à l’autre camp (`si personne ne nie…`).',
        ),
      ),
      flash(
        b('Concession & contrast linkers', 'Connecteurs de concession et de contraste'),
        [
          ['certes… mais', b('admittedly… yet', 'reconnaît un fait avant d’apporter une limite')],
          ['en revanche', b('on the other hand / by contrast', 'introduit une différence nette avec ce qui précède')],
          ['s’il est indéniable que', b('while it cannot be denied that', 'admet un constat fort avant de nuancer la suite')],
          ['force est d’admettre', b('one must acknowledge / it must be admitted', 'constate une évidence même si elle gêne sa thèse')],
          ['tout comme', b('just like / in agreement with', 'marque une convergence directe avec l’autre auteur')],
          ['en dépit de', b('in spite of / despite', 'malgré un obstacle pourtant bien réel')],
        ],
      ),
      doc(
        DOC_DUAL_TELEPHONE_ECOLE,
        b('On what point do Claire Moreau and Tariq Benali explicitly agree?', 'Sur quel point précis Claire Moreau et Tariq Benali se déclarent-ils explicitement d’accord ?'),
        [
          b('Classrooms need to stay free from constant phone distractions and notifications.', 'Les salles de classe doivent rester préservées des distractions et notifications continuelles.'),
          b('Locked lockers at the school gate are the single best long-term rule.', 'Les casiers verrouillés à l’entrée constituent la meilleure règle durable.'),
          b('Phones should never be used even occasionally for teaching activities.', 'Le téléphone ne présente jamais le moindre intérêt pédagogique.'),
          b('Confiscation teaches teenagers strong personal self-regulation.', 'La confiscation systématique responsabilise efficacement les élèves.'),
        ],
        {
          explain: b('Benali says "Tout comme Mme Moreau, je souhaite des salles de classe libérées des notifications incessantes", while diverging on lockers vs education.', 'Benali reprend explicitement l’objectif de classe sans notifications (« Tout comme Mme Moreau… »), mais diverge sur le moyen (casiers contre éducation).'),
        },
      ),
      doc(
        DOC_DUAL_TOURISME_QUOTAS,
        b('Why does Marc-Antoine Lefèvre reject Élodie Gagnon’s daily arrival cap?', 'Pourquoi Marc-Antoine Lefèvre rejette-t-il le plafond quotidien proposé par Élodie Gagnon ?'),
        [
          b('He fears rigid quotas would hurt small local shops off-season, preferring seasonal price modulation.', 'Il craint que des quotas rigides pénalisent les petits commerces hors saison et préfère une tarification modulée selon les mois.'),
          b('He believes rising rents have no impact on permanent neighborhood residents.', 'Il estime que la hausse des loyers n’affecte pas les habitants permanents.'),
          b('He wants to ban all tourist visits to historic districts permanently.', 'Il propose d’interdire toute visite touristique dans les centres historiques.'),
          b('He denies that short-term rentals have increased in Vieux-Québec.', 'Il nie l’augmentation des locations touristiques dans le Vieux-Québec.'),
        ],
        {
          explain: b('Lefèvre concedes rent pressure on locals ("S’il est indéniable que..."), yet rejects rigid quotas as harmful to small shops off-season, advocating seasonal pricing.', 'Lefèvre valide le constat sur les loyers, mais refuse les quotas rigides pour protéger les commerces hors saison grâce à des tarifs modulés.'),
        },
      ),
      mc(
        P.best,
        [
          b('Benali supports digital-use training rather than systematic locker confiscation.', 'Benali privilégie l’éducation à la gestion des écrans plutôt que la confiscation systématique.'),
          b('Moreau argues that digital literacy training makes lockers unnecessary.', 'Moreau soutient que l’éducation numérique rend les casiers inutiles.'),
          b('Both writers advocate banning smartphones on campus by national law.', 'Les deux auteurs réclament une loi nationale interdisant tout téléphone.'),
          b('Benali claims constant notifications help high-school students concentrate.', 'Benali affirme que les notifications améliorent la concentration des lycéens.'),
        ],
        {
          fr: 'Dans DOC_DUAL_TELEPHONE_ECOLE, quelle proposition attribue correctement l’argument à son véritable auteur ?',
          explain: b('Only Option 1 matches Benali accurately; Option 2 reverses Moreau’s view, and Options 3-4 invent claims neither writer makes.', 'Seule la première option respecte exactement la position de Benali sans inverser ni exagérer les textes.'),
        },
      ),
      gap(
        P.completeText,
        '___ M. Lefèvre admet que les loyers pèsent sur les habitants, il privilégie une tarification modulée ___ un plafond rigide, ___ que Mme Gagnon réclame des quotas.',
        [['Si'], ['plutôt qu’'], ['tandis']],
        {
          choices: [
            ['Si', 'En revanche', 'Certes'],
            ['plutôt qu’', 'en dépit d’', 'tout comme'],
            ['tandis', 'parce', 'puis'],
          ],
          explain: b('Si (+ clause = although), plutôt qu’ (rather than), tandis que (whereas).', '« Si » concessif en tête de phrase, suivi de « plutôt qu’ » et de « tandis que ».'),
        },
      ),
      sort(
        b('Sort each phrase into Signals agreement / concession or Signals divergence / rebuttal.', 'Classez : Marque un accord / une concession ou Marque une divergence / réfutation.'),
        [b('Signals agreement / concession', 'Accord / Concession'), b('Signals divergence / rebuttal', 'Divergence / Réfutation')],
        [
          ['Tout comme Mme Moreau, je souhaite…', 0],
          ['En revanche, la confiscation décourage…', 1],
          ['S’il est indéniable que les loyers montent', 0],
          ['À l’inverse, imposer un plafond rigide nuit…', 1],
          ['Force est d’admettre ce constat', 0],
          ['Mieux vaut former plutôt que d’interdire', 1],
        ],
      ),
      ord(
        P.order,
        'S’il partage ce constat, le second chroniqueur rejette la solution proposée.',
        {
          tr: b('While he shares this observation, the second columnist rejects the proposed solution.', 'S’il partage ce constat, le second chroniqueur rejette la solution proposée.'),
          extra: ['toujours'],
          explain: b('Concessive clause (S’il partage ce constat,) + main subject & verb (le second chroniqueur rejette) + object (la solution proposée).', 'Structure concessive avec « Si + présent » suivie de la proposition principale.'),
        },
      ),
      pairs(
        P.match,
        [
          ['une tarification modulée', b('prices adjusted by season or demand', 'tarifs variables selon la période de l’année')],
          ['hors saison', b('during the off-peak season', 'en dehors des mois de forte affluence')],
          ['un plafond quotidien', b('a daily maximum cap', 'limite maximale autorisée par jour')],
          ['la responsabilisation', b('fostering personal responsibility', 'apprentissage de l’autonomie et des choix')],
          ['en dépit de', b('despite / notwithstanding', 'malgré l’existence de')],
        ],
      ),
      dict(
        'S’il est indéniable que le problème existe, les deux auteurs divergent sur la méthode.',
        {
          voice: 'm',
          hint: b('Watch "S’il", "indéniable", and plural verb "divergent".', 'Attention à « S’il », à l’orthographe de « indéniable » et au pluriel « divergent ».'),
        },
      ),
    ],
    [
      b('In paired columns, isolate BOTH writers’ shared premise first before looking at where they clash.', 'Dans deux tribunes opposées, identifiez d’abord le constat partagé avant la ligne de fracture.'),
      b('Track attribution strictly: "Tout comme A" introduces shared ground, whereas "En revanche" starts B’s counter-remedy.', 'Suivez l’attribution mot à mot : « Tout comme A » pose l’accord, « En revanche » lance la divergence.'),
      b('Concessive "Si + clause" in French formal prose usually means "Although / Granted that…", not "If".', 'En tête de phrase d’opinion, « Si + indicatif » a souvent une valeur concessive (« Bien que… »).'),
      b('Eliminate distractors that exaggerate a writer’s nuanced objection into an extreme blanket denial.', 'Éliminez les options qui transforment une critique ciblée sur la méthode en refus absolu.'),
    ],
    [
      ['s’il est indéniable que', b('while it is undeniable that', 'bien qu’il soit impossible de nier que')],
      ['en revanche', b('by contrast / however', 'par opposition à l’idée précédente')],
      ['un plafond', b('an upper limit / cap', 'seuil maximal à ne pas dépasser')],
      ['hors saison', b('off-peak / off-season', 'en période creuse touristique')],
      ['diverger sur', b('to disagree / split over', 'avoir des avis opposés au sujet de')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-ce-12-l3-press-debates-public-policy', 'tef26-ce-12-l3-debats-presse-politiques-publiques'],
    b('Press debates on transit, housing & civic policy', 'Débats de presse sur transport, logement et vie publique'),
    b('Analyze timed press debates on free transit, rent caps, and rural solar panels, then compare viewpoints in a newsroom dialogue.', 'Analyser sous chrono des débats de presse sur gratuité des transports, loyers et agrivoltaïsme, puis synthétiser à l’oral.'),
    [
      b('Distinguish fiscal/operational objections from social goals in public-policy debates', 'Séparer objections budgétaires ou pratiques et objectifs sociaux dans un débat public'),
      b('Spot hidden tradeoffs ("tarir l’offre", "priver le réseau de recettes", "braquer les riverains")', 'Repérer les effets pervers craints par un chroniqueur (« tarir l’offre », « braquer les riverains »)'),
      b('Synthesize dual viewpoints accurately in a newsroom press-review dialogue', 'Restituer fidèlement deux points de vue dans une revue de presse dialoguée'),
    ],
    13,
    [
      exam(
        b('50-second dual-editorial scan method', 'Méthode de balayage en 50 secondes sur double tribune'),
        b(
          'When facing **Texte A vs Texte B**, do not read Texte A twice before touching Texte B. Read the **question stem first** (e.g., *Who prefers service reliability over fare cuts?* or *What risk does Author B warn against?*), scan A in 20s, scan B in 20s, and verify the contrast word (`mais`, `néanmoins`, `toutefois`)!',
          'Devant **Texte A contre Texte B**, ne relisez pas A deux fois avant de passer à B. Lisez d’abord **la question** (*Qui privilégie la fiabilité sur la gratuité ?* ou *Quel risque craint B ?*), lisez A en 20 s, B en 20 s, puis vérifiez le pivot (`mais`, `néanmoins`, `toutefois`) !',
        ),
      ),
      doc(
        DOC_DUAL_GRATUIT_TRANSPORT,
        b('According to Texte B, what matters most for persuading drivers to leave their cars behind?', 'Selon le Texte B, qu’est-ce qui pèse le plus pour convaincre les automobilistes d’abandonner la voiture ?'),
        [
          b('Service punctuality and longer operating hours, funded by fare revenues needed for maintenance.', 'La ponctualité et l’amplitude horaire, financées grâce aux recettes indispensables à la maintenance.'),
          b('Making every neighborhood bus route completely free of charge overnight.', 'Rendre immédiatement toutes les lignes de quartier gratuites.'),
          b('Simplifying ticket inspections so riders board buses faster.', 'Simplifier le contrôle des titres de transport à la montée.'),
          b('Lowering ticket prices solely for precarious workers on weekends.', 'Baisser les tarifs uniquement le week-end pour les travailleurs précaires.'),
        ],
        {
          timer: 50,
          explain: b('Texte B acknowledges free fares help existing riders ("allège le budget des usagers déjà convaincus"), yet states drivers prioritize punctuality and schedule span ("ponctualité et amplitude horaire"), threatened if maintenance funds vanish.', 'Le Texte B explique que la gratuité prive le réseau de recettes de maintenance et que les automobilistes attendent surtout ponctualité et amplitude horaire.'),
        },
      ),
      doc(
        DOC_DUAL_ENCADREMENT_LOYERS,
        b('What unintended side effect does Author B warn might follow a strict rent freeze without renovation incentives?', 'Quel effet secondaire négatif l’auteur B redoute-t-il si l’on gèle les loyers sans aide à la rénovation ?'),
        [
          b('Private landlords may pull units off the market, lengthening waiting lines for apartments.', 'L’offre locative privée risque de diminuer et d’allonger les files d’attente pour chaque logement.'),
          b('Essential workers such as nurses and teachers will see their wages drop.', 'Les salaires des infirmiers et enseignants vont baisser dans les quartiers centraux.'),
          b('Tenants will stop renovating publicly owned apartment blocks.', 'Les locataires cesseront d’entretenir les immeubles publics.'),
          b('Rents in downtown neighborhoods will double overnight despite the cap.', 'Les loyers du centre vont doubler malgré le plafonnement.'),
        ],
        {
          timer: 55,
          explain: b('After conceding essential workers suffer from high rents, Author B warns freezing rents without renovation incentives risks drying up supply ("tarir l’offre privée") and lengthening queues.', 'L’auteur B craint que le gel sans incitations à la rénovation ne tarisse l’offre privée et n’allonge les files d’attente.'),
        },
      ),
      doc(
        DOC_COURRIER_LECTEUR_SOLAIRE,
        b('What is the reader’s stance in this letter regarding solar panels on farmland?', 'Quelle est la position de l’auteur de ce courrier au sujet des panneaux solaires sur terres agricoles ?'),
        [
          b('He supports extra farm income yet opposes unconsulted installations on prime pastureland near heritage trails.', 'Il approuve le soutien financier aux éleveurs mais critique les installations sans concertation sur de bonnes pâtures près de sites patrimoniaux.'),
          b('He rejects solar power entirely because droughts do not affect livestock breeders.', 'Il rejette totalement l’énergie solaire car les sécheresses épargnent les éleveurs.'),
          b('He agrees with the newspaper that agrivoltaics is a flawless miracle cure.', 'Il partage l’enthousiasme du journal qui parlait d’une solution miraculeuse.'),
          b('He asks private developers to select the most fertile valleys without consulting residents.', 'Il invite les promoteurs à choisir librement les meilleures terres sans consulter les habitants.'),
        ],
        {
          timer: 45,
          explain: b('He understands breeders’ income needs during droughts ("Je comprends parfaitement...") yet warns against alienating locals ("braquer les riverains") and demands zoning/consultation first.', 'Le lecteur comprend le besoin de revenu des éleveurs, mais refuse l’absence de consultation locale et le choix des meilleures terres par les promoteurs.'),
        },
      ),
      dlg(
        b('Preparing a morning radio press review', 'Préparation d’une revue de presse matinale'),
        b('You and co-host Camille summarize the rent-cap debate (DOC_DUAL_ENCADREMENT_LOYERS) cleanly for listeners.', 'Vous préparez avec votre co-animatrice Camille le résumé du débat sur l’encadrement des loyers.'),
        [['Camille', 'f'], ['Chroniqueur', 'm2']],
        [
          [0, 'En trente secondes pour l’antenne : les deux auteurs sont-ils en désaccord total sur le diagnostic du logement ?', 'In thirty seconds for the broadcast: do both writers completely disagree on the housing diagnosis?'],
          [1, {
            options: [
              'Non : tous deux reconnaissent que la hausse des loyers fragilise les travailleurs essentiels en centre-ville.',
              'Oui : le second auteur affirme que les loyers sont déjà très abordables pour les infirmiers.',
              'Oui : le premier auteur demande l’arrêt immédiat de toute rénovation immobilière.',
            ],
            explain: b('Author B opens by conceding ("Reconnaissons que la flambée locative fragilise les travailleurs essentiels"), matching Author A’s social concern.', 'L’auteur B reconnaît explicitement dès le départ que la hausse fragilise les travailleurs essentiels.'),
          }],
          [0, 'Très clair ! Et où se situe précisément la fracture entre les deux tribunes ?', 'Very clear! And where exactly does the split sit between the two columns?'],
          [1, {
            options: [
              'Le second craint qu’un plafonnement isolé ne décourage l’offre privée faute d’aides à la rénovation.',
              'Le premier veut réserver le plafonnement uniquement aux commerces de luxe.',
              'Le second réclame la gratuité totale des transports à la place du logement.',
            ],
            explain: b('Author B focuses on supply contraction ("tarir l’offre privée") unless paired with renovation incentives.', 'Le second auteur s’inquiète du retrait de l’offre privée si le gel n’est pas accompagné d’incitations à la rénovation.'),
          }],
        ],
      ),
      dict(
        'Le plafonnement des loyers risque de tarir l’offre privée sans aides à la rénovation.',
        {
          voice: 'f2',
          hint: b('Check spelling of "plafonnement" (-nn-), "tarir", and "aides" (plural).', 'Vérifiez « plafonnement » (-nn-), « tarir » et le pluriel « aides ».'),
        },
      ),
      gap(
        P.completeText,
        'Si la gratuité allège le budget des ___ habituels, elle risque de priver le réseau des ___ utiles à la maintenance et de ___ les conducteurs attachés à la ponctualité.',
        [['usagers'], ['recettes'], ['décevoir']],
        {
          choices: [
            ['usagers', 'riverains', 'éleveurs'],
            ['recettes', 'files', 'amplitudes'],
            ['décevoir', 'doubler', 'tarir'],
          ],
          explain: b('Usagers habituels (regular transit riders), recettes (fare revenues), décevoir (disappoint/fail to win over).', 'Usagers habituels, recettes de maintenance, décevoir les automobilistes.'),
        },
      ),
      sort(
        b('Sort each argument into Shared premise / concession or Point of divergence / warning.', 'Classez : Constat partagé / concession ou Divergence / mise en garde.'),
        [b('Shared premise / concession', 'Constat partagé / concession'), b('Point of divergence / warning', 'Divergence / mise en garde')],
        [
          ['La hausse des loyers pèse sur les métiers essentiels', 0],
          ['Geler les loyers risque de tarir l’offre privée', 1],
          ['Les éleveurs ont besoin d’un revenu face aux sécheresses', 0],
          ['Implanter des panneaux sans dialogue braque les riverains', 1],
          ['La gratuité soulage le budget des voyageurs précaires', 0],
          ['L’amplitude horaire attire plus les automobilistes que le billet gratuit', 1],
        ],
      ),
      ord(
        P.order,
        'Les usagers attendent surtout une meilleure ponctualité plutôt que la gratuité.',
        {
          tr: b('Riders expect better punctuality above all rather than free fares.', 'Les usagers attendent surtout une meilleure ponctualité plutôt que la gratuité.'),
          extra: ['jamais'],
          explain: b('Subject (Les usagers) + verb + adverb (attendent surtout) + preferred item (une meilleure ponctualité) + contrast (plutôt que la gratuité).', 'Structure comparative : « attendre surtout A plutôt que B ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['tarir l’offre', b('to dry up / shrink housing supply', 'réduire fortement le nombre de biens proposés')],
          ['l’amplitude horaire', b('daily service span (first to last bus)', 'plage horaire d’ouverture d’un réseau')],
          ['braquer les riverains', b('to alienate / antagonize local residents', 'provoquer l’hostilité des habitants voisins')],
          ['une zone tendue', b('high-demand tight housing market', 'secteur où la demande de logements dépasse l’offre')],
          ['une concertation préalable', b('advance public consultation', 'dialogue organisé avant de décider d’un projet')],
        ],
      ),
      say(
        'Encadrons les implantations avant de laisser les promoteurs choisir les meilleures terres.',
        b('Let us regulate site selection before letting developers pick the best land.', 'Encadrons les implantations avant de laisser les promoteurs choisir les meilleures terres.'),
        { tip: b('Deliver the imperative "Encadrons" firmly and link "les_implantations" smoothly with /z/.', 'Faites bien la liaison en /z/ dans « les_implantations ».'), },
      ),
    ],
    [
      b('Trace cause-and-effect warnings in opposing columns: "priver de recettes -> nuire à la maintenance", "geler -> tarir l’offre".', 'Repérez les chaînes de risque dans les réfutations (« priver de recettes -> nuire à la maintenance »).'),
      b('In reader letters ("Monsieur le Rédacteur"), expect an opening acknowledgment followed by a firm "Toutefois".', 'Dans un courrier des lecteurs, repérez l’approbation partielle initiale suivie d’un « Toutefois » net.'),
      b('Never mistake a columnist’s description of another view ("vous présentiez…") for their own stance.', 'Ne confondez jamais la thèse citée par l’auteur (« vous présentiez… ») avec sa propre opinion.'),
      b('Pay attention to comparative priorities ("pèse bien plus lourd que", "plutôt que de").', 'Observez les hiérarchies d’arguments (« pèse bien plus lourd que », « plutôt que de »).'),
    ],
    [
      ['tarir', b('to dry up / deplete', 'faire disparaître peu à peu une ressource ou une offre')],
      ['l’amplitude horaire', b('operating hours span', 'durée quotidienne entre premier et dernier départ')],
      ['braquer', b('to antagonize / put off', 'irriter et pousser à l’opposition')],
      ['une flambée', b('a sudden surge / spike', 'hausse très rapide des prix')],
      ['une concertation', b('stakeholder consultation', 'discussion collective avant une décision')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-ce-12-l4-nuanced-disagreement-synthesis', 'tef26-ce-12-l4-nuances-et-synthese-opinions'],
    b('Qualified agreement, tone shifts & reader tribunes', 'Accords nuancés, changements de ton et tribunes'),
    b('Separate practical implementation skepticism from principled hostility across complex social and linguistic policy debates.', 'Distinguer scepticisme sur la mise en œuvre et rejet de principe dans des débats sociaux et linguistiques exigeants.'),
    [
      b('Distinguish "séduit sur le papier" (theory praised, practice doubted) from outright condemnation', 'Distinguer « séduit sur le papier » (principe accepté, pratique doutée) d’une condamnation totale'),
      b('Keep distinct policy levers apart (e.g. mandatory French courses vs emergency multilingual safety signs)', 'Séparer clairement deux volets d’une même politique (intégration linguistique contre sécurité d’urgence)'),
      b('Master B2 concession conjugation and precise attitude labeling', 'Maîtriser les nuances d’attitude et les verbes de concession'),
    ],
    13,
    [
      tip(
        b('4 Attitude Labels Tested in TEF B2 Editorials', '4 étiquettes d’attitude fréquentes au TEF B2'),
        b(
          '• **Adhésion nuancée / soutien conditionnel**: likes the goal, adds conditions (`encore faut-il`, `sous réserve de`).\n• **Scepticisme pragmatique**: finds the theory appealing (`séduit sur le papier`) yet doubts real-world feasibility for manual or vulnerable workers.\n• **Mise en garde ciblée**: opposes one specific mechanism, not the overarching principle.\n• **Compromis équilibré**: reconciles two competing values (`tout en partageant X, j’estime Y`).',
          '• **Soutien conditionnel** : approuve le but mais fixe des conditions (`encore faut-il`, `sous réserve de`).\n• **Scepticisme pragmatique** : juge l’idée séduisante en théorie (`séduit sur le papier`) mais doute de son application pour tous.\n• **Mise en garde ciblée** : critique un outil précis sans rejeter l’objectif.\n• **Compromis équilibré** : concilie deux priorités (`tout en partageant X, j’estime Y`).',
        ),
      ),
      doc(
        DOC_DUAL_RETRAITE_FLEXIBLE,
        b('What hidden inequality does Chronique 2 point out in gradual retirement plans?', 'Quelle inégalité cachée la Chronique 2 reproche-t-elle aux dispositifs de retraite progressive ?'),
        [
          b('Manual and care workers often hold jobs incompatible with part-time schedules and suffer lasting pension reductions.', 'Ouvriers et aides-soignantes occupent souvent des postes incompatibles avec un temps réduit et subissent une décote durable.'),
          b('Executives are legally excluded from negotiating four-day weeks near retirement.', 'Les cadres n’ont pas le droit de négocier un quatre-cinquièmes en fin de carrière.'),
          b('Knowledge transfer to new recruits slows down whenever seniors work part-time.', 'La transmission des savoirs aux recrues diminue dès que les seniors passent à temps partiel.'),
          b('Gradual retirement eliminates burnout only in the construction sector.', 'La retraite progressive supprime l’épuisement uniquement dans le bâtiment.'),
        ],
        {
          timer: 55,
          explain: b('Chronique 2 acknowledges the concept looks good on paper ("séduit sur le papier"), yet shows construction workers and care aides cannot easily cut hours and face permanent pension cuts ("décote financière durable").', 'La Chronique 2 trouve l’idée séduisante en théorie, mais montre qu’ouvriers et aides-soignantes se heurtent à l’organisation de leurs postes et à une décote durable.'),
        },
      ),
      doc(
        DOC_DUAL_LANGUE_AFFICHAGE,
        b('How does Avis B balance French integration with emergency multilingual notices?', 'Comment l’Avis B concilie-t-il l’intégration en français et la signalétique d’urgence multilingue ?'),
        [
          b('It supports rapid French integration via accessible courses while backing universal pictograms and translated urgent instructions to prevent medical errors.', 'Il défend l’intégration en français par des cours accessibles tout en recommandant pictogrammes et consignes d’urgence traduites pour éviter des erreurs médicales.'),
          b('It rejects French language instruction for newcomers during their first five years.', 'Il s’oppose aux cours de français destinés aux nouveaux arrivants durant cinq ans.'),
          b('It claims monolingual signage never creates misunderstandings in clinics.', 'Il affirme qu’un affichage unilingue ne pose aucun problème dans les cliniques.'),
          b('It proposes replacing French entirely in train stations and municipal offices.', 'Il propose de supprimer l’affichage en français dans les gares et mairies.'),
        ],
        {
          timer: 55,
          explain: b('"Tout en partageant l’objectif d’une intégration rapide en français grâce à des cours accessibles..." shows agreement on French integration, paired with safety-targeted emergency translations.', 'L’Avis B partage l’objectif d’intégration en français (via des cours), tout en réservant la traduction et les pictogrammes aux situations d’urgence et de sécurité.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('The proposal sounds attractive in theory, yet runs into practical barriers on the ground.', 'La proposition paraît séduisante en théorie, mais se heurte à des obstacles concrets sur le terrain.'),
          b('The proposal has only been printed in paper newspapers so far.', 'La proposition n’a été imprimée jusqu’ici que dans la presse papier.'),
          b('The author enthusiastically endorses implementing the policy tomorrow.', 'L’auteur approuve avec enthousiasme la mise en œuvre immédiate de la réforme.'),
          b('The reform has already succeeded in every industrial sector.', 'La réforme a déjà réussi dans l’ensemble des secteurs industriels.'),
        ],
        {
          fr: 'Dans DOC_DUAL_RETRAITE_FLEXIBLE, que signifie l’expression : « L’idée séduit sur le papier, mais omet une fracture réelle » ?',
          explain: b('"Séduire sur le papier" is an idiomatic French evaluation meaning appealing in principle/theory, immediately followed by "mais" introducing real-world flaws.', '« Séduire sur le papier » désigne une idée attrayante en théorie dont on va aussitôt montrer les limites pratiques.'),
        },
      ),
      mc(
        P.best,
        [
          b('Neither columnist rejects learning French; they differ only on translating urgent safety instructions during arrival.', 'Aucun des deux auteurs ne rejette l’apprentissage du français ; ils divergent uniquement sur la traduction d’urgence à l’arrivée.'),
          b('Author A wants multilingual hospital emergency signs expanded immediately.', 'L’auteur A souhaite multiplier les panneaux multilingues aux urgences hospitalières.'),
          b('Author B thinks French-language courses hinder newcomers’ civic integration.', 'L’auteur B estime que les cours de français freinent l’intégration civique.'),
          b('Both authors agree that stations should remove all safety pictograms.', 'Les deux auteurs veulent supprimer tous les pictogrammes dans les gares.'),
        ],
        {
          fr: 'En comparant Avis A et Avis B dans DOC_DUAL_LANGUE_AFFICHAGE, quelle synthèse est fidèle aux deux textes ?',
          explain: b('Both value French civic integration; A prioritizes strict French-only public signage, whereas B adds pictograms and emergency translations specifically to avoid medical errors.', 'Les deux valorisent l’intégration en français ; l’écart porte strictement sur l’usage de pictogrammes et de traductions en contexte d’urgence.'),
        },
      ),
      gap(
        P.completeText,
        'Tout en ___ l’objectif d’une intégration linguistique rapide, l’auteur estime que des pictogrammes universels ___ les malentendus graves et ___ la sécurité clinique.',
        [['partageant'], ['évitent'], ['renforcent']],
        {
          choices: [
            ['partageant', 'contestant', 'allégeant'],
            ['évitent', 'pénalisent', 'séduisent'],
            ['renforcent', 'omettent', 'divisent'],
          ],
          explain: b('Tout en partageant (while sharing), évitent (avoid/prevent), renforcent (strengthen).', 'Tout en partageant l’objectif, évitent les malentendus, renforcent la sécurité.'),
        },
      ),
      sort(
        b('Sort each expression into Practical / Equity objection or Principled goal rejection.', 'Classez : Objection pratique / d’équité ou Rejet de principe de l’objectif.'),
        [b('Practical / Equity objection', 'Objection pratique / d’équité'), b('Principled goal rejection', 'Rejet de principe de l’objectif')],
        [
          ['L’idée séduit sur le papier mais omet les métiers pénibles', 0],
          ['Cet objectif même est fondamentalement nuisible et inutile', 1],
          ['Cette réforme oublie une fracture selon la catégorie d’emploi', 0],
          ['Il faut renoncer définitivement à toute politique d’intégration', 1],
          ['Un aménagement exige d’abord des postes compatibles', 0],
          ['Le principe de solidarité mérite d’être abrogé sans délai', 1],
        ],
      ),
      ord(
        P.order,
        'Tout en saluant l’intention, la chronique relève une fracture professionnelle majeure.',
        {
          tr: b('While praising the intent, the column highlights a major occupational divide.', 'Tout en saluant l’intention, la chronique relève une fracture professionnelle majeure.'),
          extra: ['jamais'],
          explain: b('Concessive participle phrase (Tout en saluant l’intention,) + subject + verb (la chronique relève) + object (une fracture professionnelle majeure).', 'Le gérondif précédé de « Tout en » exprime une concession simultanée.'),
        },
      ),
      conj(
        'admettre',
        b('Present tense (conceding a valid counter-point)', 'Présent (admettre un fait ou une objection)'),
        [
          ['j’', 'admets'],
          ['tu', 'admets'],
          ['il / elle', 'admet'],
          ['nous', 'admettons'],
          ['vous', 'admettez'],
          ['ils / elles', 'admettent'],
        ],
        {
          given: [0, 3],
          explain: b('Like mettre: j’admets, il admet (no -t added after d? Wait: single t -> admet!), nous admettons, ils admettent.', 'Comme mettre : un seul t au singulier (il admet) et deux t au pluriel (nous admettons, ils admettent).'),
        },
      ),
      dict(
        'Tout en partageant l’objectif commun, l’auteur relève une fracture sociale persistante.',
        {
          voice: 'f',
          hint: b('Watch "Tout en partageant" (invariable present participle) and feminine "persistante".', 'Attention à « Tout en partageant » et au féminin « persistante ».'),
        },
      ),
      say(
        'L’idée séduit sur le papier, mais se heurte à des contraintes matérielles bien réelles.',
        b('The idea appeals on paper, yet runs up against very real material constraints.', 'L’idée séduit sur le papier, mais se heurte à des contraintes matérielles bien réelles.'),
        { tip: b('Pause lightly at the comma before "mais" and stress "bien réelles" cleanly.', 'Marquez une courte pause sur la virgule devant « mais ».'), },
      ),
    ],
    [
      b('"Séduire sur le papier" signals polite praise of the concept before exposing practical gaps.', '« Séduire sur le papier » annonce toujours une réserve pratique après un compliment de principe.'),
      b('"Tout en + present participle" pairs an admitted value with a distinct recommendation in the main clause.', '« Tout en + participe présent » unit un point d’accord à une nuance critique dans la principale.'),
      b('Check equity objections ("pour les cadres mais pas les ouvriers") carefully: the critic often wants the benefit broadened, not scrapped.', 'Repérez les critiques d’équité : l’auteur regrette souvent une application inégale plutôt que le principe lui-même.'),
      b('In dual viewpoints, look for areas where both writers want the exact same civic goal via different tools.', 'Dans deux avis opposés, repérez le but commun poursuivi par des outils différents.'),
    ],
    [
      ['séduire sur le papier', b('to look appealing in theory', 'paraître convaincant en théorie avant l’épreuve du réel')],
      ['une décote', b('a permanent pension reduction', 'baisse définitive appliquée à une pension')],
      ['se heurter à', b('to run up against (an obstacle)', 'rencontrer une résistance ou difficulté concrète')],
      ['tout en partageant', b('while sharing (simultaneously)', 'en reconnaissant dans le même temps')],
      ['une fracture', b('a structural divide / gap', 'écart profond entre deux groupes sociaux')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-ce-12-l5-tef-assignment', 'tef26-ce-12-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Press Editorials & Dual Viewpoints', 'Devoir noté type TEF : éditoriaux et opinions opposées'),
    b('Pass a timed B2 TEF Reading assessment comparing two editorial stances across urban tolls, Sunday retail, composting, rail policy, blind CVs, museums, and civic service.', 'Réussir un devoir noté type TEF B2 chronométré comparant éditoriaux sur péage urbain, commerces, compostage, train de nuit, CV anonyme, musées et service civique.'),
    [
      b('Solve 7 timed B2 editorial and dual-viewpoint items in 50-65 seconds each', 'Résoudre 7 questions chronométrées B2 sur éditoriaux et points de vue croisés'),
      b('Identify shared ground, exact concessions, and opposing solutions without attribution errors', 'Distinguer terrain d’entente, concessions et solutions adverses sans confusion d’auteur'),
      b('Pass a multi-angle dual-column capstone synthesis with zero penalty strategy', 'Réussir une synthèse finale croisée à deux tribunes dans les conditions du TEF 2026'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Editorials & Comparing Viewpoints (B2)', 'Devoir noté type TEF : éditoriaux et comparaison d’opinions (B2)'),
        b(
          '**TEF B2 Exam Rules**: In the modernized 2026 TEF CE (40 questions, 60 min, free navigation, zero penalty), dual-opinion passages appear in the **upper B2/C1 zone**. Check **who speaks**, isolate **concessions (`certes`, `si`)**, and never pick a distractor that swaps Author A and Author B.',
          '**Règles du devoir TEF B2** : au TEF CE 2026 (40 questions, 60 min, navigation libre, sans point négatif), les tribunes doubles se situent dans la **zone B2/C1**. Contrôlez **qui parle**, isolez les **concessions (`certes`, `si`)** et refusez tout mélange entre A et B.',
        ),
      ),
      doc(
        {
          look: 'article',
          title: b('Tribune croisée - Instaurer un péage urbain ?', 'Tribune croisée - Instaurer un péage urbain ?'),
          text: 'Auteur A : Faire payer l’entrée automobile aux heures de pointe a démontré à Stockholm son efficacité pour fluidifier les autobus et financer des lignes express périphériques.\n\nAuteur B : Si l’exemple nordique prouve une baisse du trafic central, l’importer sans métro circulaire complet transformerait le péage en impôt régressif pour les travailleurs d’équipes matinales que les transports en commun ne desservent pas à 5 h.',
        },
        b('What distinguishes Author B’s position from Author A’s regarding urban congestion pricing?', 'Qu’est-ce qui sépare la position de l’auteur B de celle de l’auteur A sur le péage urbain ?'),
        [
          b('Author B acknowledges traffic drops yet argues it is unfair without early-morning transit links for shift workers.', 'B reconnaît la baisse du trafic mais juge la mesure injuste sans desserte matinale pour les travailleurs d’équipes.'),
          b('Author B denies that Stockholm ever saw lower central traffic.', 'B nie que le péage ait jamais réduit la circulation au centre de Stockholm.'),
          b('Author A opposes spending toll revenues on peripheral express buses.', 'A s’oppose à l’affectation des recettes aux lignes express de périphérie.'),
          b('Both authors agree that 5 a.m. bus routes already serve all suburban workers.', 'Les deux auteurs s’accordent à dire que des bus circulent déjà partout à 5 h du matin.'),
        ],
        {
          timer: 50,
          explain: b('Author B explicitly accepts the Nordic traffic drop ("Si l’exemple nordique prouve...") yet calls it a regressive tax until 5 a.m. shift transit exists.', 'L’auteur B admet l’effet sur la fluidité (« Si l’exemple nordique prouve… »), mais dénonce un impôt régressif faute de desserte à 5 h.'),
        },
      ),
      doc(
        {
          look: 'article',
          title: b('Chronique - Ouverture dominicale des grandes surfaces', 'Chronique - Ouverture dominicale des grandes surfaces'),
          text: 'Les partisans d’une généralisation de l’ouverture le dimanche vantent une commodité accrue pour les actifs pressés. Ce calcul à court terme oublie toutefois que les ménages n’augmentent pas leur budget alimentaire d’un euro parce qu’un hypermarché ouvre sept jours sur sept : la mesure déplace simplement les achats au détriment des épiceries de quartier tout en fragmentant le seul jour de repos collectif restant.',
        },
        b('What is the columnist’s central argument against expanding Sunday supermarket openings?', 'Quel est l’argument central du chroniqueur contre la généralisation de l’ouverture le dimanche ?'),
        [
          b('Household food spending stays flat, so extended hours merely shift sales away from neighborhood shops and erode shared weekly rest.', 'Le budget des ménages n’augmente pas : l’ouverture déplace les achats aux dépens des petits commerces et fragmente le repos collectif.'),
          b('Working shoppers refuse to enter supermarkets on Sundays.', 'Les actifs refusent de faire leurs courses le dimanche.'),
          b('Opening seven days a week doubles every family’s weekly grocery spending.', 'Ouvrir sept jours sur sept double les dépenses alimentaires des ménages.'),
          b('Neighborhood grocers gain more customers when hypermarkets stay open on Sundays.', 'Les épiceries de quartier gagnent des clients grâce à l’ouverture des hypermarchés.'),
        ],
        {
          timer: 50,
          explain: b('The writer argues total household food budgets do not grow: it redistributes sales away from local grocers ("au détriment des épiceries") while fragmenting collective rest.', 'Le chroniqueur souligne un jeu à somme nulle sur le budget alimentaire, nuisant aux épiceries de quartier et au jour de repos collectif.'),
        },
      ),
      doc(
        {
          look: 'page',
          title: b('Débat municipal - Compostage obligatoire ou prime incitative ?', 'Débat municipal - Compostage obligatoire ou prime incitative ?'),
          text: 'Position 1 (Nadia Ouellet) : Sans obligation assortie de bornes de collecte à chaque coin de rue, le tri des biodéchets plafonne sous 30 % dans les immeubles denses.\n\nPosition 2 (Luc Mercier) : Je partage l’objectif de réduire de moitié les ordures enfouies, mais les amendes suscitent de la fraude par rejet sauvage ; une réduction de taxe pour les copropriétés atteignant leurs objectifs mobilise bien plus durablement.',
        },
        b('Where do Nadia Ouellet and Luc Mercier agree, and where do they diverge?', 'Sur quoi Nadia Ouellet et Luc Mercier s’accordent-ils, et sur quoi divergent-ils ?'),
        [
          b('Both want organic waste diverted from landfills; Ouellet backs mandatory rules with street bins, whereas Mercier prefers tax rebates over fines.', 'Tous deux veulent réduire les déchets enfouis ; Ouellet défend l’obligation avec bornes de rue tandis que Mercier préfère une incitation fiscale aux amendes.'),
          b('Mercier doubts that reducing landfill waste is a worthwhile municipal target.', 'Mercier juge inutile de chercher à réduire les ordures enfouies.'),
          b('Ouellet opposes placing shared composting bins in dense apartment blocks.', 'Ouellet s’oppose à l’installation de bornes de tri en zone dense.'),
          b('Both writers warn that tax rebates trigger illegal dumping in apartment courtyards.', 'Les deux auteurs affirment que les primes fiscales provoquent des dépôts sauvages.'),
        ],
        {
          timer: 55,
          explain: b('Mercier explicitly agrees on the goal ("Je partage l’objectif de réduire de moitié les ordures enfouies"), yet swaps Ouellet’s mandate/fines for cooperative tax rebates.', 'Accord clair sur l’objectif de réduction de l’enfouissement ; désaccord sur l’outil (obligation contre prime fiscale).'),
        },
      ),
      doc(
        {
          look: 'letter',
          title: b('Tribune de lecteur - Train de nuit contre ligne à grande vitesse', 'Tribune de lecteur - Train de nuit contre ligne à grande vitesse'),
          text: 'Madame la Directrice,\nVotre dossier de lundi oppose systématiquement les trains de nuit aux lignes à grande vitesse. Pourquoi choisir un seul modèle ? Si la grande vitesse reste imbattable sur les liaisons d’affaires de moins de trois heures entre métropoles, réhabiliter des rames de nuit fiables sur les axes transversaux éviterait de bétonner de nouvelles vallées tout en reliant à coût modéré des villes moyennes aujourd’hui enclavées.',
        },
        b('What misconception in the newspaper’s Monday feature does this reader challenge?', 'Quelle fausse opposition du dossier publié lundi ce lecteur remet-il en cause ?'),
        [
          b('Treating high-speed rail and night trains as mutually exclusive, since each serves distinct distances and regional needs.', 'Le fait d’opposer trains de nuit et grande vitesse comme incompatibles, alors qu’ils répondent à des besoins complémentaires.'),
          b('Claiming that high-speed lines run faster than regional night trains on short corridors.', 'L’idée que la grande vitesse soit plus rapide sur les trajets de moins de trois heures.'),
          b('Suggesting that night trains require pouring vast concrete infrastructure across valleys.', 'L’affirmation selon laquelle les trains de nuit bétonnent de nouvelles vallées.'),
          b('Calling medium-sized towns already over-connected by frequent express rail.', 'Le constat que les villes moyennes sont déjà trop bien desservies.'),
        ],
        {
          timer: 55,
          explain: b('"Pourquoi choisir un seul modèle ?" challenges the binary opposition: HSR fits <3h intercity business links, whereas night trains connect mid-sized inland towns without new concrete corridors.', 'Le lecteur refuse l’opposition binaire : grande vitesse pour les axes métropolitains courts et trains de nuit pour désenclaver les villes moyennes sans nouveaux chantiers.'),
        },
      ),
      doc(
        {
          look: 'article',
          title: b('Pour ou contre le CV anonyme dans la fonction publique ?', 'Pour ou contre le CV anonyme dans la fonction publique ?'),
          text: 'Plaidoyer A : Masquer nom, âge et adresse lors de la première sélection neutralise les biais inconscients et garantit un accès équitable à l’entretien oral.\n\nPlaidoyer B : Bien que la lutte contre les discriminations soit impérative, effacer tout repère géographique ou de parcours empêche parfois les recruteurs de repérer le mérite exceptionnel de candidats ayant surmonté des contextes défavorisés ; l’anonymat seul ne dispense pas de former les jurys.',
        },
        b('According to Plaidoyer B, why is CV anonymization insufficient on its own?', 'Selon le Plaidoyer B, pourquoi le CV anonyme est-il insuffisant à lui seul ?'),
        [
          b('It can hide contextual merit from disadvantaged backgrounds and cannot replace anti-bias training for hiring panels.', 'Il peut masquer le mérite de parcours issus de milieux défavorisés et ne dispense pas de former les jurys.'),
          b('It proves that unconscious bias has completely vanished from oral interviews.', 'Il prouve que tout biais inconscient a disparu lors des entretiens oraux.'),
          b('It slows down jury selection because panels refuse to read candidate ages.', 'Il ralentit le tri parce que les jurys exigent de connaître l’âge des candidats.'),
          b('It places anti-discrimination efforts above fair public hiring.', 'Il donne trop d’importance à la lutte contre les discriminations.'),
        ],
        {
          timer: 55,
          explain: b('B concedes discrimination must be fought ("Bien que..."), yet notes hiding background erases context of overcoming hardship and does not substitute for training panels ("ne dispense pas de former les jurys").', 'B valide l’impératif d’égalité mais craint l’effacement du mérite contextuel et rappelle la nécessité de former les jurys.'),
        },
      ),
      doc(
        {
          look: 'article',
          title: b('Chronique culturelle - Les dimanches gratuits au musée', 'Chronique culturelle - Les dimanches gratuits au musée'),
          text: 'Certes, l’entrée libre le premier dimanche du mois remplit les salles de familles qui n’oseraient pas franchir les portes au tarif plein. Néanmoins, la saturation extrême des couloirs entre 14 h et 17 h transforme parfois la visite en file d’attente pénible : instituer une réservation horodatée gratuite et élargir les nocturnes en semaine préserverait mieux la qualité de découverte sans fermer l’accès populaire.',
        },
        b('How does the arts critic suggest improving free museum access without losing new visitors?', 'Comment le chroniqueur propose-t-il d’améliorer l’accès gratuit sans écarter le public populaire ?'),
        [
          b('By introducing free timed-entry reservations and adding weekday evening free hours to ease Sunday afternoon crowds.', 'Par des réservations gratuites à créneau horaire et l’élargissement des nocturnes gratuites en semaine pour éviter la cohue.'),
          b('By abolishing all free museum access and raising ticket prices on Sundays.', 'En supprimant toute gratuité et en augmentant les tarifs du dimanche.'),
          b('By limiting museum attendance exclusively to art historians between 2 p.m. and 5 p.m.', 'En réservant l’entrée entre 14 h et 17 h aux seuls spécialistes.'),
          b('By closing museums every first Sunday of the month.', 'En fermant les musées le premier dimanche de chaque mois.'),
        ],
        {
          timer: 55,
          explain: b('He approves the broadening audience ("Certes, l’entrée libre...") yet fixes congestion via free timed slots ("réservation horodatée gratuite") and weekday late evenings ("nocturnes en semaine").', 'Il salue l’ouverture sociale mais propose des réservations gratuites horodatées et des nocturnes en semaine pour éviter l’engorgement.'),
        },
      ),
      gap(
        P.completeText,
        '___ le chroniqueur reconnaisse l’utilité de l’entrée libre, il déplore une saturation ___ et ___ la mise en place de créneaux gratuits pour ___ le public.',
        [['Bien que'], ['pénible'], ['préconise'], ['répartir']],
        {
          choices: [
            ['Bien que', 'Toutefois', 'Puisque'],
            ['pénible', 'fiscale', 'horodatée'],
            ['préconise', 'omet', 'tarit'],
            ['répartir', 'fermer', 'augmenter'],
          ],
          explain: b('Bien que (+ subjunctive "reconnaisse"), saturation pénible (unpleasant overcrowding), préconise (recommends), répartir (spread out).', 'Bien que + subjonctif, saturation pénible, préconise, répartir le public.'),
        },
      ),
      ord(
        P.order,
        'Si les deux auteurs partagent cet objectif, ils divergent sur les moyens.',
        {
          tr: b('While both writers share this goal, they disagree on the means.', 'Si les deux auteurs partagent cet objectif, ils divergent sur les moyens.'),
          extra: ['jamais'],
          explain: b('Concessive clause (Si les deux auteurs partagent cet objectif,) + main clause (ils divergent sur les moyens.).', 'Formule de synthèse idéale entre deux points de vue : « Si…, ils divergent sur les moyens ».'),
        },
      ),
      conj(
        'concéder',
        b('Present tense (conceding an opponent’s point)', 'Présent (concéder un argument à l’autre camp)'),
        [
          ['je', 'concède'],
          ['tu', 'concèdes'],
          ['il / elle', 'concède'],
          ['nous', 'concédons'],
          ['vous', 'concédez'],
          ['ils / elles', 'concèdent'],
        ],
        {
          given: [0, 3],
          explain: b('Stem é shifts to è before silent endings (je concède, ils concèdent), but stays é in nous concédons / vous concédez.', 'Alternance é -> è devant terminaison muette (il concède, ils concèdent), mais nous concédons.'),
        },
      ),
      doc(
        {
          look: 'page',
          title: b('Synthèse finale - Service citoyen rémunéré : émancipation ou main-d’œuvre bon marché ?', 'Synthèse finale - Service citoyen rémunéré : émancipation ou main-d’œuvre bon marché ?'),
          text: 'Tribune A (Hélène Deschamps) : Créer un service civique indemnisé de six mois dans les parcs naturels et les bibliothèques rurales forge le brassage social des jeunes de 18 à 25 ans tout en soutenant des associations à bout de souffle.\n\nTribune B (Samir Khelifi) : Nul ne doute que le brassage social et l’appui au secteur associatif répondent à un besoin criant. Toutefois, si ces missions remplacent peu à peu des postes salariés permanents par une main-d’œuvre précaire sous-payée, le remède fragilisera l’emploi local. Seule une charte stricte interdisant toute substitution de poste et offrant une vraie validation d’acquis professionnels rendrait le dispositif acceptable.',
        },
        b('Capstone synthesis: Which option accurately summarizes both the shared premise AND Samir Khelifi’s exact condition?', 'Synthèse finale : quelle option restitue fidèlement le terrain d’entente ET la condition posée par Samir Khelifi ?'),
        [
          b('Both support social mixing and aiding local nonprofits; Khelifi accepts the scheme only if strict rules bar replacing paid staff and grant recognized job credentials.', 'Tous deux soutiennent le brassage social et l’aide aux associations ; Khelifi n’accepte le dispositif que si une charte interdit tout remplacement de poste salarié et valide des acquis professionnels.'),
          b('Khelifi rejects any collaboration between young adults and rural libraries under all circumstances.', 'Khelifi refuse absolument toute présence de jeunes adultes dans les bibliothèques rurales.'),
          b('Deschamps proposes eliminating permanent nonprofit salaries in favor of unpaid volunteers.', 'Deschamps propose de supprimer les emplois permanents des associations au profit de bénévoles.'),
          b('Both writers warn that social mixing harms young adults aged 18 to 25.', 'Les deux auteurs affirment que le brassage social nuit aux jeunes de 18 à 25 ans.'),
        ],
        {
          timer: 65,
          explain: b('Khelifi concedes the social-mixing and nonprofit-aid need ("Nul ne doute que..."), then attaches two strict conditions: no job substitution and real credentialing ("validation d’acquis professionnels").', 'Khelifi reconnaît le besoin de brassage et d’appui associatif, mais pose deux verrous : aucune substitution d’emploi et une vraie validation d’acquis.'),
        },
      ),
    ],
    [
      b('In dual-column debates, map "Shared premise -> Core split -> Condition/Remedy" before touching the choices.', 'Devant deux tribunes, tracez d’abord « Accord -> Fracture -> Condition/Remède » avant d’ouvrir les options.'),
      b('Catch zero-sum or substitution arguments ("au détriment de", "remplacent des postes permanents") in policy critiques.', 'Repérez les arguments de déplacement ou de substitution (« au détriment de », « remplacent des postes »).'),
      b('Watch negative universal openers ("Nul ne doute que", "Personne ne conteste") that concede common ground.', 'Les formules « Nul ne doute que » ou « Personne ne conteste » marquent un terrain d’entente initial.'),
      b('Distinguish unconditional rejection from conditional acceptance ("Seule une charte stricte rendrait… acceptable").', 'Distinguez refus absolu et acceptation conditionnelle (« Seule une charte stricte rendrait… acceptable »).'),
    ],
    [
      ['un impôt régressif', b('a tax hitting lower incomes harder', 'prélèvement qui pèse proportionnellement plus sur les ménages modestes')],
      ['au détriment de', b('at the expense of', 'en nuisant aux intérêts de')],
      ['désenclaver', b('to end geographic isolation of', 'relier efficacement une zone isolée')],
      ['horodaté', b('timed / scheduled by time slot', 'attribué pour une plage horaire précise')],
      ['une validation d’acquis', b('formal recognition of skills gained', 'reconnaissance officielle d’une expérience professionnelle')],
    ],
  ),
];

export default lessons;
