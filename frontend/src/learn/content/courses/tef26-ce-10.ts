import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At B2 level, TEF "textes lacunaires" move from single missing words to full missing sentences and paragraph-logic reconstruction ("réinsertion de phrases"). Master the three cohesion anchors used by native editors: backward demonstratives and pronouns (cette mesure, celui-ci, y, en), forward trigger words right after the blank (En effet, Ainsi, C’est pourquoi), and concession-rebuttal pivots across press, policy, and workplace passages.',
    'Au niveau B2, les textes lacunaires du TEF passent du mot isolé à la phrase entière manquante et à la cohérence du paragraphe (« réinsertion de phrases »). Maîtrisez les trois ancres de cohésion : rappels démonstratifs et pronominaux avant le trou (cette mesure, celui-ci, y, en), mots d’appui juste après le trou (En effet, Ainsi, C’est pourquoi) et pivots concessifs dans la presse et les rapports.',
  ),
  outcomes: [
    b('Insert missing sentences accurately by linking demonstratives and pronouns to their exact antecedent', 'Replacer une phrase manquante en reliant démonstratifs et pronoms à leur antécédent exact'),
    b('Verify both sides of a blank, especially forward triggers like "En effet", "Ainsi", and "Dès lors"', 'Contrôler l’avant ET l’après du trou, notamment les suites lancées par « En effet », « Ainsi » ou « Dès lors »'),
    b('Distinguish explanation, consequence, addition, and concession pivots in B2 press editorials', 'Distinguer explication, conséquence, ajout et concession dans les articles B2'),
    b('Solve timed 200-word B2 sentence-insertion and text-cohesion passages systematically', 'Résoudre avec méthode les textes lacunaires et réinsertions B2 en temps limité'),
  ],
};

const DOC_INS_FERMES_MTL: Doc = {
  look: 'article',
  title: b('Chronique urbaine - Des fermes sur les toits de Montréal', 'Chronique urbaine - Des fermes sur les toits de Montréal'),
  text: 'AGRICULTURE URBAINE\nPlusieurs supermarchés montréalais installent désormais des serres hydroponiques sur leurs toits plats afin de vendre des laitues et des herbes récoltées le matin même. [ ___ ] En effet, les coûts d’éclairage artificiel et de chauffage durant l’hiver québécois pèsent lourdement sur le prix final en rayon.',
};

const DOC_INS_BANQUE_OTTAWA: Doc = {
  look: 'email',
  title: b('Note aux conseillers - Automatisation du tri des dossiers', 'Note aux conseillers - Automatisation du tri des dossiers'),
  text: 'De : Direction des opérations (Ottawa)\n\nChers collègues,\nDepuis janvier, notre nouveau logiciel vérifie automatiquement la présence des pièces d’identité dans chaque demande de prêt en ligne. [ ___ ] Par conséquent, nos agents peuvent consacrer davantage de temps à l’accompagnement personnalisé des dossiers complexes.',
};

const DOC_INS_COOP_LYON: Doc = {
  look: 'article',
  title: b('Le Progrès - L’essor de l’habitat participatif en ville', 'Le Progrès - L’essor de l’habitat participatif en ville'),
  text: 'LOGEMENT\nÀ Lyon comme à Nantes, les coopératives d’habitants séduisent des ménages désireux de mutualiser buanderie, atelier et chambre d’amis pour réduire la surface de chaque appartement. [ ___ ] Les banques hésitent encore à financer des montages juridiques collectifs qu’elles jugent plus lents à instruire qu’un achat classique.',
};

const DOC_INS_IA_RECRUTEMENT: Doc = {
  look: 'page',
  title: b('Dossier RH - Algorithmes et présélection des candidatures', 'Dossier RH - Algorithmes et présélection des candidatures'),
  text: 'EMPLOI ET NUMÉRIQUE\nFace à l’afflux de curriculum vitae reçus pour chaque poste affiché, de grandes entreprises confient le premier tri à des outils d’analyse sémantique. [ ___ ] C’est pourquoi plusieurs ordres professionnels recommandent désormais un double regard humain sur les candidatures écartées automatiquement.',
};

const DOC_INS_PORT_MTL: Doc = {
  look: 'article',
  title: b('Économie - Branchement électrique des navires au port de Montréal', 'Économie - Branchement électrique des navires au port de Montréal'),
  text: 'TRANSITION PORTUAIRE\nPour réduire les émissions de soufre et le bruit près des quartiers riverains, le port de Montréal déploie progressivement des bornes électriques à quai pour les paquebots et cargos. [ ___ ] Ainsi, lorsque ceux-ci coupent leurs moteurs auxiliaires durant l’escale, la qualité de l’air s’améliore sensiblement dans le secteur est.',
};

const DOC_INS_BATTERIES_GRENOBLE: Doc = {
  look: 'article',
  title: b('Innovation - Deuxième vie pour les batteries en Isère', 'Innovation - Deuxième vie pour les batteries en Isère'),
  text: 'INDUSTRIE VERTE\nEn Isère, une usine pilote récupère les batteries usagées des autobus urbains qui n’offrent plus assez d’autonomie sur la route. Plutôt que de les broyer immédiatement, les ingénieurs les assemblent dans des armoires de stockage stationnaire destinées aux bâtiments publics. [ ___ ] Ce réemploi permet d’abaisser de 30 % le coût de l’énergie de secours pour les hôpitaux locaux.',
};

const DOC_INS_SANTE_ABITIBI: Doc = {
  look: 'article',
  title: b('Dossier santé - La télémédecine en Abitibi-Témiscamingue', 'Dossier santé - La télémédecine en Abitibi-Témiscamingue'),
  text: 'SANTÉ EN RÉGION\nDans les municipalités éloignées d’Abitibi, les consultations spécialisées à distance évitent aux patients des trajets routiers de plus de quatre heures en plein hiver. [ ___ ] Il n’en demeure pas moins que certains examens cliniques exigent encore un déplacement vers le centre hospitalier régional.',
};

const DOC_INS_CONSIGNE_FRANCE: Doc = {
  look: 'notice',
  title: b('Note sectorielle - Généralisation du réemploi des emballages', 'Note sectorielle - Généralisation du réemploi des emballages'),
  text: 'DISTRIBUTION ALIMENTAIRE\nCertes, le retour des bocaux en verre consignés dans les supermarchés réduit nettement le volume des déchets ménagers à usage unique. [ ___ ] De surcroît, les petits commerçants manquent souvent d’espace en arrière-boutique pour trier et stocker les contenants vides avant leur lavage.',
};

const C = 'tef26-ce-10';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-ce-10-l1-three-anchor-sentence-insertion', 'tef26-ce-10-l1-methode-des-trois-ancres'],
    b('The 3-anchor method for sentence insertion', 'La méthode des trois ancres en réinsertion'),
    b('Place missing sentences cleanly by matching backward noun-pronoun links and forward "En effet / Par conséquent" triggers.', 'Replacer une phrase manquante avec méthode grâce aux rappels nominaux avant le trou et aux déclencheurs juste après.'),
    [
      b('Check backward anchors (ce dispositif, cette pratique, y, en) to ensure the missing sentence connects smoothly', 'Relier démonstratifs et pronoms de la phrase manquante au mot exact qui précède'),
      b('Read the word IMMEDIATELY AFTER [ ___ ] (En effet, Par conséquent, Ainsi) to predict what the gap must express', 'Analyser le mot juste après le trou (« En effet », « Par conséquent ») pour anticiper le sens exact'),
      b('Distinguish paragraph-opening sentences from follow-up sentences that cannot stand first', 'Distinguer une phrase d’ouverture autonome d’une reprise anaphorique dépendante'),
    ],
    12,
    [
      exam(
        b('TEF B2 Sentence Insertion ("Phrases manquantes")', 'La réinsertion de phrases au niveau B2'),
        b(
          'In TEF Reading B2, **réinsertion de phrases** asks you to slot one full sentence into `[ ___ ]`. Never pick purely by topic match! All 4 options share the same topic. Instead, test **both edges of the gap**: (1) **Left edge**: does the candidate’s demonstrative (*ce modèle, cette avancée*) clearly refer to the preceding sentence? (2) **Right edge**: does the next sentence (*En effet…*, *Par conséquent…*) logically explain or result from your chosen sentence?',
          'Au TEF B2, la **réinsertion de phrases** demande de replacer une phrase complète dans `[ ___ ]`. Ne choisissez jamais sur le seul thème, car les 4 phrases parlent du même sujet ! Testez **les deux bords du trou** : (1) **À gauche**, le démonstratif (*ce modèle, cette pratique*) reprend-il bien la phrase précédente ? (2) **À droite**, le connecteur suivant (*En effet…*, *Par conséquent…*) s’enchaîne-t-il logiquement ?',
        ),
      ),
      card(
        b('How left and right anchors lock the right sentence', 'Comment les deux bords verrouillent l’unique réponse'),
        b(
          'Trace both arrows around `[ ___ ]` before comparing options:',
          'Tracez toujours les deux flèches autour du trou avant de comparer :',
        ),
        {
          ex: [
            ['…des serres sur leurs toits. [ ___ ] En effet, les coûts d’éclairage pèsent…', b('Right anchor "En effet" explains a problem/limit -> gap MUST state a reservation/high cost!', '« En effet » justifie un problème -> le trou doit annoncer une limite !')],
            ['…vérifie automatiquement les pièces. [ ___ ] Par conséquent, nos agents consacrent…', b('Right anchor "Par conséquent" states saved time -> gap MUST state fewer manual delays!', '« Par conséquent » donne la suite -> le trou décrit la baisse du tri manuel !')],
            ['Cette démarche reste toutefois coûteuse.', b('Left anchor "Cette démarche" refers cleanly back to rooftop greenhouses.', '« Cette démarche » reprend exactement l’installation des serres.')],
          ],
        },
      ),
      flash(
        b('B2 cohesion anchors & discourse signals', 'Ancres de cohésion et signaux logiques B2'),
        [
          ['en effet', b('indeed / in fact (confirms or explains what precedes)', 'confirme ou explique la phrase juste avant')],
          ['par conséquent', b('consequently / therefore', 'introduit la conséquence logique directe')],
          ['cette démarche', b('this approach / initiative (anaphoric)', 'reprend une action déjà nommée plus haut')],
          ['un gain de temps', b('a time saving', 'temps économisé grâce à une méthode')],
          ['peser sur', b('to weigh heavily on / drive up', 'alourdir un budget ou un prix')],
          ['un antécédent', b('a referent noun previously named', 'mot ou groupe déjà cité et repris ensuite')],
        ],
      ),
      doc(
        DOC_INS_FERMES_MTL,
        b('Which sentence fits cleanly into [ ___ ] in the Montreal rooftop-farm brief?', 'Quelle phrase s’insère logiquement et grammaticalement dans [ ___ ] ?'),
        [
          b('Pourtant, ce circuit ultra-court reste encore difficile à rentabiliser toute l’année.', 'Pourtant, ce circuit ultra-court reste encore difficile à rentabiliser toute l’année.'),
          b('Dès lors, ces légumes se vendent systématiquement deux fois moins cher qu’en serre rurale.', 'Dès lors, ces légumes se vendent systématiquement deux fois moins cher qu’en serre rurale.'),
          b('En effet, chaque supermarché possède déjà un grand stationnement souterrain gratuit.', 'En effet, chaque supermarché possède déjà un grand stationnement souterrain gratuit.'),
          b('De plus, la majorité des consommateurs préfèrent acheter leurs herbes fraîches par courriel.', 'De plus, la majorité des consommateurs préfèrent acheter leurs herbes fraîches par courriel.'),
        ],
        {
          explain: b('After the gap, "En effet, les coûts… pèsent lourdement sur le prix final" explains WHY profitability is still hard ("difficile à rentabiliser") despite local appeal ("Pourtant, ce circuit ultra-court…").', '« En effet, les coûts… pèsent lourdement » justifie une difficulté économique : seule la phrase annonçant avec « Pourtant » qu’il reste difficile à rentabiliser colle aux deux bords.'),
        },
      ),
      doc(
        DOC_INS_BANQUE_OTTAWA,
        b('Which sentence fits cleanly into [ ___ ] in this Ottawa banking memo?', 'Quelle phrase complète exactement [ ___ ] dans cette note d’Ottawa ?'),
        [
          b('Cette étape automatisée réduit de moitié les délais de contrôle manuel des dossiers simples.', 'Cette étape automatisée réduit de moitié les délais de contrôle manuel des dossiers simples.'),
          b('Toutefois, l’outil informatique tombe en panne chaque matin et bloque toutes les demandes.', 'Toutefois, l’outil informatique tombe en panne chaque matin et bloque toutes les demandes.'),
          b('En revanche, la banque a décidé de fermer son portail en ligne dès le mois prochain.', 'En revanche, la banque a décidé de fermer son portail en ligne dès le mois prochain.'),
          b('Pour cette raison, les clients doivent désormais envoyer leurs passeports par fax uniquement.', 'Pour cette raison, les clients doivent désormais envoyer leurs passeports par fax uniquement.'),
        ],
        {
          explain: b('"Cette étape automatisée" refers back to the new verification software, and reducing manual delays directly triggers "Par conséquent, nos agents consacrent davantage de temps…".', '« Cette étape automatisée » reprend le tri par logiciel, et la réduction des délais explique la conséquence positive (« Par conséquent, nos agents… »).'),
        },
      ),
      sort(
        b('Sort each sentence into Can open a paragraph or Must follow an earlier sentence.', 'Classez : Peut ouvrir un paragraphe ou Doit suivre une phrase précédente.'),
        [b('Can open a paragraph', 'Peut ouvrir un paragraphe'), b('Must follow an earlier sentence', 'Doit suivre une phrase précédente')],
        [
          ['De nombreuses villes encouragent aujourd’hui le compostage de quartier.', 0],
          ['Cette initiative permet en effet de détourner trente pour cent des déchets.', 1],
          ['Depuis cinq ans, le télétravail modifie l’occupation des tours de bureaux.', 0],
          ['Ce constat explique pourquoi certaines municipalités convertissent ces étages.', 1],
          ['Pourtant, celui-ci demeure encore peu connu du grand public.', 1],
          ['En 2026, plusieurs universités canadiennes élargissent leurs programmes bilingues.', 0],
        ],
      ),
      pairs(
        P.match,
        [
          ['ce dispositif', b('this mechanism / system (refers backward)', 'reprend un outil ou programme déjà présenté')],
          ['en effet,', b('indeed / this is because (explains gap)', 'annonce la preuve ou cause de la phrase précédente')],
          ['par conséquent,', b('consequently (states result of gap)', 'tire la conséquence directe de la phrase précédente')],
          ['pourtant,', b('yet / however (reverses prior expectation)', 'oppose une réalité inattendue à ce qui précède')],
          ['à rentabiliser', b('to make financially viable', 'rendre rentable malgré les coûts')],
        ],
      ),
      gap(
        P.completeText,
        'Plusieurs hôpitaux testent des bornes d’accueil numériques. ___ outil réduit la file d’attente ; ___ , les personnes âgées préfèrent encore parler à un agent. En ___ , la lecture sur écran reste parfois difficile.',
        [['Cet'], ['toutefois'], ['effet']],
        {
          choices: [
            ['Cet', 'Cette', 'Ces'],
            ['toutefois', 'donc', 'ainsi'],
            ['effet', 'revanche', 'conséquence'],
          ],
          explain: b('"Cet outil" (masculine vowel start), "toutefois" (contrast before preference for human staff), "En effet" (explanation of why seniors prefer human help).', '« Cet outil » (masculin devant voyelle), « toutefois » (opposition), « En effet » (justification).'),
        },
      ),
      ord(
        P.order,
        'Cette mesure permet en effet de réduire fortement les délais d’attente.',
        {
          tr: b('This measure indeed makes it possible to sharply cut waiting times.', 'Cette mesure permet en effet de réduire fortement les délais d’attente.'),
          extra: ['pourtant'],
          explain: b('Anaphoric subject (Cette mesure) + permet + en effet + de réduire fortement les délais d’attente.', '« En effet » peut se placer juste après le verbe conjugué (« permet en effet de… »).'),
        },
      ),
      mc(
        P.best,
        [
          b('Pourtant, les inscriptions demeurent inférieures de moitié aux prévisions de la mairie.', 'Pourtant, les inscriptions demeurent inférieures de moitié aux prévisions de la mairie.'),
          b('En effet, les guichets ont dû ouvrir deux heures plus tôt pour accueillir la foule.', 'En effet, les guichets ont dû ouvrir deux heures plus tôt pour accueillir la foule.'),
          b('Ainsi, tous les créneaux disponibles ont été réservés en moins de dix minutes.', 'Ainsi, tous les créneaux disponibles ont été réservés en moins de dix minutes.'),
          b('De ce fait, la municipalité prévoit déjà de doubler le nombre de places en juin.', 'De ce fait, la municipalité prévoit déjà de doubler le nombre de places en juin.'),
        ],
        {
          fr: 'Quelle phrase peut précéder : « En effet, de nombreux usagers ignorent encore l’existence de cette navette gratuite. » ?',
          explain: b('"En effet" explains why sign-ups stayed low; only the option reporting low enrollment ("inférieures de moitié") matches that explanation!', '« En effet, beaucoup l’ignorent encore » justifie un faible taux de participation ; seule l’option 1 annonce ce résultat décevant.'),
        },
      ),
      conj(
        'suivre',
        b('Present tense (following logically in an argument)', 'Présent (suivre une idée / un raisonnement)'),
        [
          ['je', 'suis'],
          ['tu', 'suis'],
          ['il / elle', 'suit'],
          ['nous', 'suivons'],
          ['vous', 'suivez'],
          ['ils / elles', 'suivent'],
        ],
        {
          given: [0, 3],
          explain: b('Note: "je suis" is both être and suivre! Distinguish by context: "cette phrase suit logiquement la précédente".', 'Attention : « je suis » vient aussi de suivre ; « cette phrase suit logiquement l’autre ».'),
        },
      ),
    ],
    [
      b('Test BOTH sides of every sentence-insertion gap: left antecedent + right logical trigger.', 'Vérifiez toujours les deux bords du trou : antécédent à gauche ET connecteur à droite.'),
      b('Whenever the sentence AFTER the gap starts with "En effet,", the missing sentence MUST state the claim/problem being explained.', 'Quand la phrase suivante commence par « En effet, », le trou contient l’idée ou le problème justifié ensuite.'),
      b('Whenever the next sentence starts with "Par conséquent,", the missing sentence MUST present its direct cause.', 'Quand la phrase suivante commence par « Par conséquent, », le trou apporte sa cause immédiate.'),
      b('Sentences starting with "Ce/Cette/Ces + noun" cannot stand at the start of a paragraph without a clear prior referent.', 'Une phrase ouverte par « Ce/Cette/Ces + nom » exige un antécédent précis juste avant.'),
    ],
    [
      ['un antécédent', b('an antecedent noun', 'nom déjà exprimé et repris ensuite')],
      ['en effet', b('indeed / for (explains claim)', 'confirme et explique ce qui précède')],
      ['par conséquent', b('consequently / therefore', 'introduit un résultat logique')],
      ['rentabiliser', b('to make profitable / break even', 'obtenir des revenus supérieurs aux coûts')],
      ['un circuit court', b('short local supply chain', 'vente directe ou à très peu d’intermédiaires')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-ce-10-l2-logical-pivots-connector-traps', 'tef26-ce-10-l2-pivots-et-pieges-connecteurs'],
    b('Logical pivots & connector traps', 'Pivots logiques et pièges des connecteurs'),
    b('Distinguish contrast, causal chains, and reinforcement pivots (En revanche, C’est pourquoi, De surcroît) cleanly inside B2 gaps.', 'Maîtriser les pivots d’opposition, de causalité et de renforcement dans les textes lacunaires B2.'),
    [
      b('Catch connector contradictions (why "En effet" cannot follow a contrast and "En revanche" requires two opposing poles)', 'Repérer les contresens logiques entre connecteurs d’explication, d’opposition et d’ajout'),
      b('Reconstruct broken two-sentence cause-and-consequence chains leading into "C’est pourquoi"', 'Reconstruire les enchaînements aboutissant à « C’est pourquoi »'),
      b('Tell apart parallel additions ("De surcroît / Par ailleurs") from reversals ("Toutefois / Néanmoins")', 'Distinguer ajout dans le même sens (« De surcroît ») et bascule logique (« Néanmoins »)'),
    ],
    12,
    [
      trap(
        b('The "Right topic, wrong pivot direction" trap', 'Le piège du bon sujet avec mauvais connecteur'),
        b(
          'At B2, three wrong options often repeat exact vocabulary from the paragraph while sneaking in the **wrong logical direction**!\n• **En revanche** / **Toutefois** / **Néanmoins** MUST reverse polarity (+ -> - or - -> +).\n• **En effet** / **Car** MUST stay in the SAME polarity to justify or prove the prior line.\n• **C’est pourquoi** / **Dès lors** MUST state an effect resulting directly from the gap.',
          'Au niveau B2, les pièges reprennent les mêmes mots que le texte tout en glissant un **connecteur contradictoire** !\n• **En revanche / Toutefois / Néanmoins** inversent la polarité (+ -> - ou - -> +).\n• **En effet / Car** gardent la MÊME polarité pour prouver ou expliquer.\n• **C’est pourquoi / Dès lors** annoncent la conséquence directe de la phrase insérée.',
        ),
      ),
      tip(
        b('B2 Four-Family Pivot Compass', 'La boussole B2 des quatre familles de pivots'),
        b(
          '1. **Opposition / Nuance**: *Toutefois, En revanche, Néanmoins, Pour autant*.\n2. **Cause / Preuve**: *En effet, Effectivement, Car, Faute de*.\n3. **Conséquence**: *C’est pourquoi, Par conséquent, Dès lors, De ce fait*.\n4. **Ajout / Renfort**: *De surcroît, Par ailleurs, Qui plus est*.',
          '1. **Opposition / Nuance** : *Toutefois, En revanche, Néanmoins, Pour autant*.\n2. **Cause / Justification** : *En effet, Effectivement, Car*.\n3. **Conséquence** : *C’est pourquoi, Par conséquent, Dès lors, De ce fait*.\n4. **Ajout / Renfort** : *De surcroît, Par ailleurs, Qui plus est*.',
        ),
      ),
      flash(
        b('B2 logical pivots & academic connectors', 'Pivots logiques essentiels du niveau B2'),
        [
          ['dès lors', b('from then on / consequently', 'à partir de ce fait, par voie de conséquence')],
          ['de ce fait', b('because of this / as a result', 'par cette raison même, en conséquence')],
          ['de surcroît', b('moreover / on top of that', 'en plus, argument supplémentaire du même côté')],
          ['pour autant', b('yet / even so (often negative)', 'malgré cela, néanmoins')],
          ['c’est pourquoi', b('that is why / therefore', 'voilà la raison pour laquelle')],
          ['un écueil / un frein', b('a pitfall / an obstacle', 'difficulté qui ralentit un projet')],
        ],
      ),
      doc(
        DOC_INS_COOP_LYON,
        b('Which missing sentence bridges household enthusiasm and bank reluctance in DOC_INS_COOP_LYON?', 'Quelle phrase manquante fait le lien entre l’engouement des ménages et la réticence des banques ?'),
        [
          b('Ce modèle solidaire se heurte néanmoins à plusieurs freins administratifs et financiers.', 'Ce modèle solidaire se heurte néanmoins à plusieurs freins administratifs et financiers.'),
          b('En effet, tous les établissements de crédit financent ces projets en moins de quarante-huit heures.', 'En effet, tous les établissements de crédit financent ces projets en moins de quarante-huit heures.'),
          b('Par conséquent, les loyers dans ces immeubles dépassent de loin les prix du marché privé.', 'Par conséquent, les loyers dans ces immeubles dépassent de loin les prix du marché privé.'),
          b('De surcroît, aucune ville française n’autorise ce type d’habitat collectif avant 2030.', 'De surcroît, aucune ville française n’autorise ce type d’habitat collectif avant 2030.'),
        ],
        {
          explain: b('Sentence 1 is positive ("séduisent des ménages"), sentence 3 details a banking obstacle ("hésitent encore"). Only "Ce modèle solidaire se heurte néanmoins à plusieurs freins…" pivots from enthusiasm to specific obstacles!', 'La phrase 1 est positive et la phrase 3 détaille un frein bancaire : il faut une phrase pivot avec « néanmoins » annonçant les freins financiers.'),
        },
      ),
      doc(
        DOC_INS_IA_RECRUTEMENT,
        b('Which sentence best completes [ ___ ] before "C’est pourquoi plusieurs ordres professionnels recommandent…"?', 'Quelle phrase complète au mieux [ ___ ] juste avant « C’est pourquoi plusieurs ordres professionnels recommandent… » ?'),
        [
          b('Or, ces systèmes peuvent reproduire des biais invisibles et écarter à tort des profils atypiques.', 'Or, ces systèmes peuvent reproduire des biais invisibles et écarter à tort des profils atypiques.'),
          b('Ainsi, aucun candidat qualifié n’est jamais oublié lors des phases de recrutement.', 'Ainsi, aucun candidat qualifié n’est jamais oublié lors des phases de recrutement.'),
          b('En outre, le coût de ces logiciels reste gratuit pour toutes les petites entreprises.', 'En outre, le coût de ces logiciels reste gratuit pour toutes les petites entreprises.'),
          b('C’est pourquoi les candidats n’ont plus besoin d’envoyer de lettre ni de CV.', 'C’est pourquoi les candidats n’ont plus besoin d’envoyer de lettre ni de CV.'),
        ],
        {
          explain: b('"Or" introduces a flaw ("biais invisibles", "écarter à tort"), which directly justifies the consequence "C’est pourquoi… recommandent un double regard humain".', '« Or » introduit un défaut (risque d’écarter à tort des profils) qui appelle directement « C’est pourquoi… recommandent un double regard humain ».'),
        },
      ),
      mc(
        P.best,
        [
          b('De surcroît,', 'De surcroît,'),
          b('En revanche,', 'En revanche,'),
          b('Toutefois,', 'Toutefois,'),
          b('Faute de quoi,', 'Faute de quoi,'),
        ],
        {
          fr: 'Complétez : « Le télétravail réduit les déplacements quotidiens et limite la fatigue liée aux embouteillages. [ ___ ] il facilite parfois le recrutement de spécialistes installés en région. »',
          explain: b('Both sentences list positive advantages of remote work, requiring an additive connector ("De surcroît,"), never a contrast ("En revanche / Toutefois").', 'Les deux phrases citent des avantages : il faut un connecteur d’ajout (« De surcroît, »), jamais d’opposition.'),
        },
      ),
      gap(
        P.completeText,
        'Ce quartier manque de lignes de bus directes le soir. ___ , les travailleurs de nuit prennent leur voiture. ___ , le trafic reste dense, ___ des tarifs d’essence élevés.',
        [['C’est pourquoi'], ['De ce fait'], ['en dépit']],
        {
          choices: [
            ['C’est pourquoi', 'En revanche', 'De surcroît'],
            ['De ce fait', 'Toutefois', 'Car'],
            ['en dépit', 'grâce à', 'faute'],
          ],
          explain: b('Cause -> "C’est pourquoi" (result 1) -> "De ce fait" (result 2) -> "en dépit des tarifs" (contrast despite high gas prices).', 'Enchaînement causal (« C’est pourquoi », « De ce fait ») suivi de la concession « en dépit des tarifs ».'),
        },
      ),
      sort(
        b('Sort each connector into Same direction (Cause / Result / Addition) or Opposite direction (Contrast / Concession).', 'Classez : Même sens (Cause / Conséquence / Ajout) ou Changement de direction (Opposition / Concession).'),
        [b('Same direction', 'Même sens (Cause / Suite / Ajout)'), b('Opposite direction', 'Direction opposée (Opposition)')],
        [
          ['En effet,', 0],
          ['En revanche,', 1],
          ['De surcroît,', 0],
          ['Néanmoins,', 1],
          ['C’est pourquoi', 0],
          ['Pour autant,', 1],
        ],
      ),
      ord(
        P.order,
        'Ce dispositif se heurte toutefois à plusieurs freins juridiques.',
        {
          tr: b('However, this scheme runs into several legal obstacles.', 'Ce dispositif se heurte toutefois à plusieurs freins juridiques.'),
          extra: ['donc'],
          explain: b('Subject (Ce dispositif) + reflexive verb (se heurte) + toutefois + à plusieurs freins juridiques.', 'Verbe pronominal « se heurter à » + connecteur « toutefois » placé après le verbe.'),
        },
      ),
      pairs(
        P.match,
        [
          ['or,', b('now / yet (introduces decisive contrast)', 'introduit un fait nouveau qui freine ou nuance')],
          ['de surcroît,', b('moreover / furthermore', 'ajoute un argument allant dans le même sens')],
          ['pour autant,', b('even so / nevertheless', 'malgré ce qui vient d’être dit')],
          ['se heurter à', b('to run into / come up against', 'rencontrer un obstacle sérieux')],
          ['écarter à tort', b('to wrongly screen out / reject', 'éliminer injustement')],
        ],
      ),
      dict(
        'Ces outils écartent parfois à tort des profils atypiques ; c’est pourquoi un regard humain reste utile.',
        {
          voice: 'f',
          hint: b('Watch semicolon before "c’est pourquoi" and -s on "profils atypiques".', 'Point-virgule avant « c’est pourquoi » ; pluriel sur « profils atypiques ».'),
        },
      ),
    ],
    [
      b('Check connector polarity first: "De surcroît" continues the same side, while "En revanche" and "Or" pivot to the other side.', 'Vérifiez d’abord le sens du connecteur : « De surcroît » reste du même côté, tandis que « En revanche » ou « Or » basculent.'),
      b('Remember "C’est pourquoi" right AFTER a blank means the missing sentence must explain the PROBLEM or CAUSE.', 'Si « C’est pourquoi » suit le trou, la phrase manquante doit en donner la cause précise.'),
      b('Beware "Or," in B2 texts: it is a formal logical pivot ("yet/now"), not English "or" ("ou")!', 'Attention au piège B2 : en français soutenu, « Or, » signifie « Mais / Cependant », jamais « ou » !'),
      b('When two ideas conflict across sentences ("appealing model" vs "banks hesitate"), the gap needs a transition announcing obstacles.', 'Entre un succès initial et un blocage détaillé ensuite, insérez une phrase charnière annonçant les freins.'),
    ],
    [
      ['or,', b('yet / now (logical pivot)', 'connecteur d’opposition ou fait décisif')],
      ['de surcroît', b('moreover / in addition', 'en plus, argument supplémentaire')],
      ['se heurter à', b('to run up against (an obstacle)', 'rencontrer une résistance ou difficulté')],
      ['un biais', b('a bias / skew', 'distorsion systématique dans un tri ou jugement')],
      ['dès lors', b('consequently / from then on', 'à partir de cet élément, donc')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-ce-10-l3-pronoun-chains-chronology', 'tef26-ce-10-l3-chaines-pronominales-et-chronologie'],
    b('Pronoun chains & chronology under timing', 'Chaînes pronominales et chronologie B2'),
    b('Track "celui-ci / ceux-ci / ce dernier / y / en" across sentence boundaries in timed B2 port and recycling passages.', 'Suivre « celui-ci / ceux-ci / ce dernier / y / en » d’une phrase à l’autre dans des articles B2 chronométrés.'),
    [
      b('Match singular vs plural and masculine vs feminine pronouns across the insertion border', 'Contrôler genre et nombre des pronoms (« celui-ci / ceux-ci / ce dernier ») à la frontière du trou'),
      b('Use "y" (place/à + noun) and "en" (de + noun/quantity) to lock missing sentences seamlessly', 'Utiliser les pronoms « y » et « en » pour verrouiller l’insertion exacte'),
      b('Explain why three grammatically plausible distractors fail cohesion in an exam debrief', 'Justifier pourquoi trois distracteurs plausibles brisent la cohésion pronominale'),
    ],
    13,
    [
      exam(
        b('Timed B2 pronoun-chain clinic (50 seconds per item)', 'Clinique chronométrée sur les reprises pronominales B2'),
        b(
          'When the sentence AFTER `[ ___ ]` opens with **ceux-ci**, **celle-ci**, **ce réemploi**, or **y**, you hold a mathematical clue! In `DOC_INS_PORT_MTL`, the sentence after the gap says `lorsque ceux-ci coupent leurs moteurs auxiliaires` (*masculine plural*!). Your missing sentence MUST place a **masculine plural noun for ships/vessels** (*les navires / ces bâtiments*) right where `ceux-ci` points!',
          'Lorsque la phrase APRÈS `[ ___ ]` contient **ceux-ci**, **celle-ci**, **ce réemploi** ou **y**, vous tenez un indice mathématique ! Dans `DOC_INS_PORT_MTL`, la suite dit `lorsque ceux-ci coupent leurs moteurs` (*masculin pluriel* !). La phrase insérée doit donc mettre en avant un **nom masculin pluriel désignant les navires** juste avant !',
        ),
      ),
      doc(
        DOC_INS_PORT_MTL,
        b('Which sentence fits [ ___ ] so that "lorsque ceux-ci coupent leurs moteurs" makes exact grammatical and logical sense?', 'Quelle phrase s’insère dans [ ___ ] pour que « lorsque ceux-ci coupent leurs moteurs » soit parfaitement cohérent ?'),
        [
          b('En se raccordant au réseau hydroélectrique, les navires à quai évitent de brûler du diesel pendant le chargement.', 'En se raccordant au réseau hydroélectrique, les navires à quai évitent de brûler du diesel pendant le chargement.'),
          b('Toutefois, aucune compagnie maritime n’a accepté d’utiliser ces bornes avant 2028.', 'Toutefois, aucune compagnie maritime n’a accepté d’utiliser ces bornes avant 2028.'),
          b('Cette technologie coûteuse oblige en effet le port à fermer deux terminaux cet été.', 'Cette technologie coûteuse oblige en effet le port à fermer deux terminaux cet été.'),
          b('Les riveraines de l’est de l’île organisent donc des manifestations contre les cargos.', 'Les riveraines de l’est de l’île organisent donc des manifestations contre les cargos.'),
        ],
        {
          timer: 50,
          explain: b('"Les navires à quai" (masculine plural) gives "ceux-ci" its clear subject, and plugging into hydro power directly leads into "Ainsi, lorsque ceux-ci coupent leurs moteurs… la qualité de l’air s’améliore".', '« Les navires à quai » (masculin pluriel) fournit l’antécédent exact à « ceux-ci », et l’évitement du diesel mène logiquement à l’amélioration de l’air.'),
        },
      ),
      doc(
        DOC_INS_BATTERIES_GRENOBLE,
        b('Which sentence fits [ ___ ] just before "Ce réemploi permet d’abaisser de 30 % le coût…"?', 'Quelle phrase complète [ ___ ] juste avant « Ce réemploi permet d’abaisser de 30 % le coût… » ?'),
        [
          b('Encore dotés de 75 % de leur capacité initiale, ces modules suffisent amplement à alimenter un bâtiment fixe pendant des années.', 'Encore dotés de 75 % de leur capacité initiale, ces modules suffisent amplement à alimenter un bâtiment fixe pendant des années.'),
          b('Ces armoires doivent malheureusement être remplacées tous les trois mois faute de fiabilité.', 'Ces armoires doivent malheureusement être remplacées tous les trois mois faute de fiabilité.'),
          b('Le broyage complet reste pourtant la seule filière autorisée par les hôpitaux français.', 'Le broyage complet reste pourtant la seule filière autorisée par les hôpitaux français.'),
          b('Aucune entreprise de la région n’a encore réussi à stocker de l’électricité verte.', 'Aucune entreprise de la région n’a encore réussi à stocker de l’électricité verte.'),
        ],
        {
          timer: 50,
          explain: b('The gap sits between stationary cabinets for public buildings and "Ce réemploi permet d’abaisser de 30 %…": explaining that modules keep 75 % capacity and work for years bridges both smoothly!', 'Entre les armoires pour bâtiments publics et le gain économique de « Ce réemploi », il faut montrer que les batteries gardent une capacité largement suffisante (75 %).'),
        },
      ),
      mc(
        P.best,
        [
          b('Ce dernier a annoncé que trois nouveaux guichets y ouvriront dès septembre.', 'Ce dernier a annoncé que trois nouveaux guichets y ouvriront dès septembre.'),
          b('Celle-ci a expliqué qu’il n’en restait plus un seul à vendre depuis mardi.', 'Celle-ci a expliqué qu’il n’en restait plus un seul à vendre depuis mardi.'),
          b('Ces dernières ont décidé d’en acheter deux cents exemplaires dès l’hiver.', 'Ces dernières ont décidé d’en acheter deux cents exemplaires dès l’hiver.'),
          b('Celles-ci y ont renoncé faute de financement provincial suffisant.', 'Celles-ci y ont renoncé faute de financement provincial suffisant.'),
        ],
        {
          fr: 'Quelle phrase poursuit correctement : « Le maire de Gatineau a visité le nouveau centre multiservices lundi matin. [ ___ ] » ?',
          explain: b('"Le maire" is masculine singular -> "Ce dernier" (the latter); "le nouveau centre multiservices" is a place -> "y" (there)! All 3 distractors use feminine pronouns ("Celle-ci / Ces dernières / Celles-ci").', '« Le maire » (masculin singulier) appelle « Ce dernier », et « le nouveau centre » appelle le pronom de lieu « y ». Les trois autres options emploient le féminin.'),
        },
      ),
      dlg(
        b('B2 cohesion debrief after a timed trial', 'Débriefing cohésion B2 après chronomètre'),
        b('You verify a tricky pronoun-reference question with your TEF coach after a mock test.', 'Vous analysez une question de pronom anaphorique avec votre coach TEF.'),
        [['Coach', 'm'], ['Candidate', 'f']],
        [
          [0, 'Dans « Les deux chercheuses ont présenté un rapport sur l’eau potable ; celui-ci propose quatre réformes », pourquoi « celui-ci » ne désigne-t-il pas les chercheuses ?', 'In "The two female researchers presented a report on drinking water; celui-ci proposes four reforms", why does "celui-ci" not refer to the researchers?'],
          [1, 'Parce que « les chercheuses » est féminin pluriel, alors que « celui-ci » est masculin singulier : il reprend forcément « un rapport » !', 'Because "les chercheuses" is feminine plural, whereas "celui-ci" is masculine singular: it necessarily refers back to "un rapport"!'],
          [0, {
            options: [
              'Bravo ! Et si le texte disait « ces dernières proposent quatre réformes », quel serait l’antécédent ?',
              'Non, « celui-ci » désigne toujours les personnes mentionnées au tout début.',
              'Si le texte disait « ces dernières », cela reprendrait encore « un rapport ».',
            ],
            explain: b('"Ces dernières" is feminine plural, matching "les deux chercheuses", whereas "celui-ci" is masculine singular matching "un rapport".', '« Ces dernières » (féminin pluriel) reprend « les deux chercheuses », tandis que « celui-ci » (masculin singulier) reprend « un rapport ».'),
          }],
          [1, 'Genre et nombre des pronoms enlèvent tout doute même quand le texte va vite !', 'Gender and number of pronouns remove any doubt even under exam speed!'],
        ],
      ),
      dict(
        'Lorsque ceux-ci coupent leurs moteurs à quai, la qualité de l’air s’améliore sensiblement.',
        {
          voice: 'f2',
          hint: b('Watch hyphen in "ceux-ci", plural "leurs moteurs", and "sensiblement".', 'Trait d’union à « ceux-ci » et accord pluriel sur « leurs moteurs ».'),
        },
      ),
      gap(
        P.completeText,
        'La Ville a inauguré deux écoquartiers au nord. Les familles ___ emménagent dès juillet ; la mairie ___ prévoit déjà une école primaire. Quant aux architectes, ___ proposent aussi un parc ombragé.',
        [['y'], ['y'], ['ces derniers']],
        {
          choices: [
            ['y', 'en', 'lui'],
            ['y', 'en', 'les'],
            ['ces derniers', 'celui-ci', 'celle-ci'],
          ],
          explain: b('"y" replaces "dans ces deux écoquartiers" (place) in both slots; "ces derniers" (masculine plural) refers back to "les architectes".', 'Le pronom « y » remplace le lieu (dans ces écoquartiers), et « ces derniers » (masculin pluriel) reprend « les architectes ».'),
        },
      ),
      sort(
        b('Match each pronoun to what gender/number or function it must refer back to.', 'Classez chaque pronom selon l’antécédent exigé.'),
        [b('Masculine (sg/pl)', 'Masculin (sg/pl)'), b('Feminine (sg/pl)', 'Féminin (sg/pl)')],
        [
          ['celui-ci', 0],
          ['celle-ci', 1],
          ['ces derniers', 0],
          ['ces dernières', 1],
          ['ceux-ci', 0],
          ['celles-ci', 1],
        ],
      ),
      ord(
        P.order,
        'Ce réemploi permet d’abaisser durablement le coût pour les hôpitaux locaux.',
        {
          tr: b('This reuse makes it possible to sustainably lower the cost for local hospitals.', 'Ce réemploi permet d’abaisser durablement le coût pour les hôpitaux locaux.'),
          extra: ['celle-ci'],
          explain: b('Subject (Ce réemploi) + permet d’abaisser durablement + le coût + pour les hôpitaux locaux.', 'Adverbe « durablement » placé juste après l’infinitif « abaisser ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['ce dernier / cette dernière', b('the latter (most recent named item)', 'la dernière personne ou chose citée')],
          ['y (pronom)', b('there / in it / to it', 'remplace un lieu ou « à + chose »')],
          ['en (pronom)', b('of it / some / from there', 'remplace « de + chose » ou une quantité')],
          ['un réemploi', b('reuse (second life without destruction)', 'nouvel usage d’un objet sans le détruire')],
          ['sensiblement', b('noticeably / significantly', 'de façon nette et mesurable')],
        ],
      ),
      say(
        'Ces armoires électriques permettent d’abaisser sensiblement le coût énergétique des hôpitaux.',
        b('These electrical cabinets noticeably lower hospitals’ energy costs.', 'Ces armoires électriques permettent d’abaisser sensiblement le coût énergétique des hôpitaux.'),
        { tip: b('Pronounce liaison in "Ces_armoires" (z) and keep the nasal vowel clean in "sensiblement".', 'Liaison sonore en z dans « Ces_armoires ». ') },
      ),
    ],
    [
      b('Track gender and number of demonstrative pronouns ("celui-ci", "celle-ci", "ceux-ci", "ces dernières") to spot the exact antecedent.', 'Vérifiez genre et nombre de « celui-ci / celle-ci / ceux-ci / ces dernières » pour identifier l’antécédent exact.'),
      b('"Ce dernier / cette dernière" always points to the LAST matching noun mentioned just before it.', '« Ce dernier / cette dernière » renvoie au dernier élément compatible cité juste avant.'),
      b('Use "y" (places or à + thing) and "en" (quantities or de + thing) as quick sanity checks around every gap.', 'Vérifiez les pronoms « y » (lieu / à) et « en » (quantité / de) de part et d’autre du trou.'),
      b('Watch chronology adverbs ("dès lors", "auparavant", "entre-temps") to make sure events unfold in real time order.', 'Contrôlez la chronologie (« auparavant », « entre-temps », « dès lors ») pour éviter les inversions de temps.'),
    ],
    [
      ['celui-ci / ceux-ci', b('this one / these ones (masculine)', 'reprise masculine singulière ou plurielle')],
      ['ce dernier', b('the latter (masculine)', 'le dernier élément nommé')],
      ['un réemploi', b('reuse / second-life repurposing', 'réutilisation d’un équipement en l’état')],
      ['à quai', b('docked / at the berth', 'amarré le long du quai')],
      ['sensiblement', b('noticeably / markedly', 'd’une manière clairement perceptible')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-ce-10-l4-concession-rebuttal-multi-gap', 'tef26-ce-10-l4-concession-et-cohesion-b2'],
    b('Concession-rebuttal arcs & double-gap logic', 'Arcs concessifs et doubles trous B2'),
    b('Master formal B2 concession patterns ("Certes…, il n’en demeure pas moins que…") and double-gap paragraph logic across telemedicine and packaging policy.', 'Maîtriser les arcs concessifs B2 (« Certes…, il n’en demeure pas moins que… ») en télémédecine et politique environnementale.'),
    [
      b('Connect "Certes…" to its balancing counterweight ("Il n’en demeure pas moins que… / Pourtant…")', 'Relier une concession (« Certes… ») à sa contrepartie logique (« Il n’en demeure pas moins que… »)'),
      b('Solve stacked "De surcroît" and "Cependant" transitions when two hurdles follow one benefit', 'Enchaîner plusieurs limites (« Cependant… », « De surcroît… ») après un acquis initial'),
      b('Spot subtle false concessions where an option reverses the wrong side of the argument', 'Écarter les fausses concessions qui contredisent la phrase d’après'),
    ],
    13,
    [
      tip(
        b('The Classic B2 Three-Step Concession Arc', 'L’arc concessif classique du niveau B2 en trois temps'),
        b(
          'In B2 editorials and policy reports, writers follow a disciplined 3-move rhythm:\n1. **Concession (`Certes / S’il est vrai que`)**: admit one genuine advantage (*reusable glass cuts waste*).\n2. **Pivot (`Toutefois / Il n’en demeure pas moins que`)**: state the core difficulty (*consumers forget jars or wash stations cost a lot*).\n3. **Reinforcement (`De surcroît / Par ailleurs`)**: add a second obstacle on the same negative side (*small shops lack storage space*)!',
          'Dans les éditoriaux et rapports B2, les auteurs suivent souvent ce rythme en 3 temps :\n1. **Concession (`Certes / S’il est vrai que`)** : admettre un avantage réel (*la consigne réduit les déchets*).\n2. **Pivot (`Toutefois / Il n’en demeure pas moins que`)** : poser la limite principale (*coût logistique élevé*).\n3. **Renfort (`De surcroît / Par ailleurs`)** : ajouter un second obstacle du même côté (*manque de place en boutique*) !',
        ),
      ),
      flash(
        b('B2 concession & rebuttal vocabulary', 'Vocabulaire B2 de concession et nuance'),
        [
          ['certes', b('admittedly / certainly (sets up a « mais »)', 'reconnaît un fait avant de nuancer')],
          ['il n’en demeure pas moins que', b('nevertheless / the fact remains that', 'malgré tout, il reste vrai que')],
          ['de surcroît', b('moreover / furthermore', 'en plus, argument supplémentaire dans le même sens')],
          ['à usage unique', b('single-use / disposable', 'jeté après une seule utilisation')],
          ['consigné', b('deposit-return (bottle/jar)', 'emballage rapporté contre remboursement de la consigne')],
          ['un centre hospitalier', b('a regional hospital centre', 'grand hôpital équipé pour examens spécialisés')],
        ],
      ),
      doc(
        DOC_INS_SANTE_ABITIBI,
        b('Which sentence best fills [ ___ ] between the telemedicine benefit and "Il n’en demeure pas moins que…"?', 'Quelle phrase complète le mieux [ ___ ] entre l’avantage de la télémédecine et « Il n’en demeure pas moins que… » ?'),
        [
          b('Ces échanges vidéo facilitent aussi le suivi régulier des ordonnances entre deux rendez-vous en personne.', 'Ces échanges vidéo facilitent aussi le suivi régulier des ordonnances entre deux rendez-vous en personne.'),
          b('Cependant, aucun médecin spécialiste n’accepte aujourd’hui de participer aux appels vidéo.', 'Cependant, aucun médecin spécialiste n’accepte aujourd’hui de participer aux appels vidéo.'),
          b('Par conséquent, tous les hôpitaux régionaux d’Abitibi ont définitivement fermé leurs portes.', 'Par conséquent, tous les hôpitaux régionaux d’Abitibi ont définitivement fermé leurs portes.'),
          b('C’est pourquoi les patients préfèrent conduire quatre heures sous la neige chaque matin.', 'C’est pourquoi les patients préfèrent conduire quatre heures sous la neige chaque matin.'),
        ],
        {
          timer: 50,
          explain: b('"Il n’en demeure pas moins que certains examens exigent encore un déplacement" is a concession-rebuttal pivot: therefore the preceding sentence MUST still reinforce the benefits of video consultations ("Ces échanges vidéo facilitent aussi…")!', 'Puisque « Il n’en demeure pas moins que… » introduit la limite juste APRÈS le trou, le trou doit encore rester du côté positif de la télémédecine (« Ces échanges vidéo facilitent aussi… »).'),
        },
      ),
      doc(
        DOC_INS_CONSIGNE_FRANCE,
        b('Which sentence connects "Certes, le retour des bocaux…" to "De surcroît, les petits commerçants manquent souvent d’espace…"?', 'Quelle phrase relie « Certes, le retour des bocaux… » à « De surcroît, les petits commerçants manquent souvent d’espace… » ?'),
        [
          b('Toutefois, l’organisation des tournées de collecte et de nettoyage pèse lourdement sur les budgets logistiques.', 'Toutefois, l’organisation des tournées de collecte et de nettoyage pèse lourdement sur les budgets logistiques.'),
          b('En effet, le lavage industriel des bocaux ne coûte absolument rien aux distributeurs.', 'En effet, le lavage industriel des bocaux ne coûte absolument rien aux distributeurs.'),
          b('De ce fait, toutes les épiceries de centre-ville disposent déjà d’immenses réserves vides.', 'De ce fait, toutes les épiceries de centre-ville disposent déjà d’immenses réserves vides.'),
          b('Par conséquent, le verre consigné a totalement remplacé les sacs en papier dès janvier.', 'Par conséquent, le verre consigné a totalement remplacé les sacs en papier dès janvier.'),
        ],
        {
          timer: 50,
          explain: b('"Certes" opens a concession (positive waste drop) and "De surcroît" adds a SECOND obstacle (lack of back-room space). The missing sentence MUST therefore introduce the FIRST obstacle with a contrast pivot ("Toutefois… pèse lourdement…")!', 'Après « Certes » (avantage), et avant « De surcroît » (second obstacle : manque de place), la phrase manquante doit poser le PREMIER obstacle avec « Toutefois » !'),
        },
      ),
      mc(
        P.meaning,
        [
          b('Admittedly [X is true], yet [Y remains an important problem].', 'On reconnaît que [X est vrai], mais [Y reste malgré tout un obstacle réel].'),
          b('Because [X is completely false], [Y] can never happen.', 'Comme [X est entièrement faux], [Y] devient impossible.'),
          b('First [X happened], and immediately afterwards [Y disappeared].', 'D’abord [X s’est produit], puis [Y a aussitôt disparu].'),
          b('[X] and [Y] express two identical synonyms with zero nuance.', '[X] et [Y] disent exactement la même chose sans aucune nuance.'),
        ],
        {
          fr: 'Dans un article d’analyse B2, quelle structure logique annonce le duo « Certes [X]. Il n’en demeure pas moins que [Y]. » ?',
          explain: b('"Certes… Il n’en demeure pas moins que…" is the standard B2 French frame for conceding a positive point before asserting a stubborn counter-fact.', '« Certes… Il n’en demeure pas moins que… » concède un premier point avant de maintenir une objection forte.'),
        },
      ),
      dict(
        'Il n’en demeure pas moins que certains examens exigent encore un déplacement.',
        {
          voice: 'm',
          hint: b('Notice invariant formula "Il n’en demeure pas moins que" and plural "certains examens exigent".', 'Formule figée : « Il n’en demeure pas moins que » ; accord pluriel « examens exigent ».'),
        },
      ),
      gap(
        P.completeText,
        '___ , la télémédecine évite de longs trajets en hiver. Il n’en ___ pas moins que certains soins exigent une visite sur place. De ___ , la connexion internet reste parfois instable en zone rurale.',
        [['Certes'], ['demeure'], ['surcroît']],
        {
          choices: [
            ['Certes', 'Or', 'Puisque'],
            ['demeure', 'heurte', 'pèse'],
            ['surcroît', 'ce fait', 'revanche'],
          ],
          explain: b('Certes (admittedly), Il n’en demeure pas moins que (nonetheless), De surcroît (moreover / second hurdle).', '« Certes », « Il n’en demeure pas moins que », « De surcroît ».'),
        },
      ),
      ord(
        P.order,
        'Certes ce dispositif réduit les déchets mais son coût reste élevé.',
        {
          tr: b('Admittedly this system cuts waste, yet its cost remains high.', 'Certes ce dispositif réduit les déchets mais son coût reste élevé.'),
          extra: ['car'],
          explain: b('Concession (Certes ce dispositif réduit les déchets) + rebuttal (mais son coût reste élevé).', 'Structure concessive directe : « Certes…, mais… ».'),
        },
      ),
      conj(
        'demeurer',
        b('Present tense (remaining true / staying in place)', 'Présent (demeurer vrai / en place)'),
        [
          ['je', 'demeure'],
          ['tu', 'demeures'],
          ['il / elle', 'demeure'],
          ['nous', 'demeurons'],
          ['vous', 'demeurez'],
          ['ils / elles', 'demeurent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er verb: il n’en demeure pas moins que… ; ces défis demeurent réels.', 'Verbe régulier du 1er groupe : il demeure, ces défis demeurent.'),
        },
      ),
      trap(
        b('Count the sides around "De surcroît"!', 'Comptez les deux côtés autour de « De surcroît » !'),
        b(
          'Whenever the sentence AFTER the gap opens with **De surcroît**, the blank MUST already sit on the **same side of the debate**! If sentence 1 is positive (*Certes, les bocaux réduisent les déchets*) and sentence 3 is negative (*De surcroît, les commerçants manquent d’espace*), the missing sentence 2 CANNOT be positive: it MUST be the **first negative obstacle**!',
          'Dès que la phrase APRÈS le trou commence par **De surcroît**, la phrase du trou se trouve obligatoirement du **même côté de l’argument** ! Si la phrase 1 est positive (*Certes…*) et la phrase 3 négative (*De surcroît, manque d’espace*), la phrase manquante doit absolument lancer le **premier obstacle négatif** !',
        ),
      ),
    ],
    [
      b('Map polarity (+ / -) on EVERY sentence before choosing: Certes (+) -> Toutefois (-) -> De surcroît (-).', 'Notez la polarité (+ / -) de chaque phrase : Certes (+) -> Toutefois (-) -> De surcroît (-).'),
      b('"Il n’en demeure pas moins que" sits AFTER positive arguments to introduce the remaining reservation.', '« Il n’en demeure pas moins que » se place après des arguments positifs pour poser la réserve qui subsiste.'),
      b('"De surcroît" adds a SECOND item on the SAME side as the sentence just before it.', '« De surcroît » ajoute un deuxième élément du même signe (+ ou -) que la phrase précédente.'),
      b('Do not place a contrast sentence in a gap when the sentence after it starts with "Il n’en demeure pas moins que" (that would double-pivot!).', 'N’insérez pas déjà une opposition si la phrase suivante commence elle-même par « Il n’en demeure pas moins que » (double pivot illogique !).'),
    ],
    [
      ['certes', b('admittedly / to be sure', 'reconnaît un point avant d’introduire « mais »')],
      ['il n’en demeure pas moins que', b('nevertheless / the fact remains that', 'malgré cela, ce point reste vrai')],
      ['un bocal (des bocaux)', b('a glass jar', 'récipient en verre réutilisable')],
      ['consigné', b('subject to a returnable deposit', 'emballage rapporté contre remboursement')],
      ['une arrière-boutique', b('back-of-shop storage room', 'espace de réserve derrière le magasin')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-ce-10-l5-devoir-note-tef', 'tef26-ce-10-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Textes Lacunaires II', 'Devoir noté type TEF : réinsertion de phrases B2'),
    b('Pass a timed B2 TEF assessment on sentence insertion, pronoun tracking, logical pivots, and a two-gap 210-word capstone article.', 'Réussir un devoir noté chronométré B2 sur réinsertion de phrases, reprises pronominales, pivots logiques et un dossier de synthèse à deux lacunes.'),
    [
      b('Solve 8 timed B2 sentence-insertion and cohesion items within 50 to 60 seconds each', 'Résoudre 8 questions chronométrées B2 en 50 à 60 secondes chacune'),
      b('Verify backward antecedents and forward connectors ("En effet", "Or", "Dès lors", "De surcroît") simultaneously', 'Croiser antécédents à gauche et connecteurs à droite simultanément'),
      b('Complete a 210-word two-gap B2 capstone text on urban housing and office conversion', 'Compléter un article de synthèse B2 à deux trous sur la conversion de bureaux en logements'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Sentence Insertion & Logic (B2)', 'Devoir noté type TEF : réinsertion de phrases et logique B2'),
        b(
          '**TEF B2 Assignment Rules**: For every `[ ___ ]`, check (1) **Pronoun / demonstrative match** with the sentence before, (2) **Logical polarity (+ / -)**, and (3) **Right-edge trigger** (*En effet, Ainsi, C’est pourquoi, Il n’en demeure pas moins que*). Zero penalty on TEF CE: verify both sides and answer every question!',
          '**Règles du devoir TEF B2** : pour chaque `[ ___ ]`, contrôlez (1) **Pronom / démonstratif** avec l’avant, (2) **Polarité (+ / -)** et (3) **Déclencheur à droite** (*En effet, Ainsi, C’est pourquoi, Il n’en demeure pas moins que*). Aucun point négatif au TEF CE : répondez à chaque question.',
        ),
      ),
      doc(
        {
          look: 'article',
          title: b('Insertion 1 - Vélo-partage d’hiver (Montréal)', 'Insertion 1 - Vélo-partage d’hiver (Montréal)'),
          text: 'MOBILITÉ HIVERNALE\nDepuis deux hivers, le réseau de vélos en libre-service maintient plusieurs centaines de vélos équipés de pneus cloutés sur les artères principales de Montréal. [ ___ ] En effet, la Ville déneige désormais les axes cyclables stratégiques avant même l’heure de pointe matinale.',
        },
        b('Which sentence fits [ ___ ] cleanly before "En effet, la Ville déneige…"?', 'Quelle phrase complète exactement [ ___ ] avant « En effet, la Ville déneige… » ?'),
        [
          b('Loin de décourager les usagers, la neige n’empêche plus des milliers de trajets quotidiens entre novembre et mars.', 'Loin de décourager les usagers, la neige n’empêche plus des milliers de trajets quotidiens entre novembre et mars.'),
          b('Pourtant, presque personne n’ose emprunter ces pistes glacées avant le retour du printemps en avril.', 'Pourtant, presque personne n’ose emprunter ces pistes glacées avant le retour du printemps en avril.'),
          b('C’est pourquoi les vélos restent entièrement rangés au garage pendant quatre mois d’hiver.', 'C’est pourquoi les vélos restent entièrement rangés au garage pendant quatre mois d’hiver.'),
          b('Toutefois, les pistes cyclables demeurent fermées au public dès la première bordée de neige.', 'Toutefois, les pistes cyclables demeurent fermées au public dès la première bordée de neige.'),
        ],
        {
          timer: 50,
          explain: b('"En effet, la Ville déneige… avant l’heure de pointe" explains WHY winter riders can still make thousands of trips despite snow! The 3 distractors claim riders avoid snow or lanes stay closed, which contradicts proactive morning snow clearing.', '« En effet, la Ville déneige avant l’heure de pointe » explique pourquoi des milliers de trajets restent possibles malgré la neige ; les trois autres choix disent le contraire.'),
        },
      ),
      doc(
        {
          look: 'email',
          title: b('Insertion 2 - Politique bilingue (Administration fédérale, Ottawa)', 'Insertion 2 - Politique bilingue (Administration fédérale, Ottawa)'),
          text: 'NOTE INTERNE - DIRECTION DES RESSOURCES HUMAINES\nÀ compter de l’automne, les réunions de coordination entre équipes d’Ottawa et de Québec proposeront systématiquement un résumé écrit bilingue dès la clôture de la séance. [ ___ ] Ces derniers disposeront ainsi des décisions clés sans devoir relire deux heures de comptes rendus techniques.',
        },
        b('Which sentence fits [ ___ ] so that "Ces derniers disposeront ainsi…" has a clear masculine plural antecedent?', 'Quelle phrase complète [ ___ ] pour donner un antécédent exact à « Ces derniers disposeront ainsi… » ?'),
        [
          b('Cette synthèse rapide profite tout particulièrement aux responsables d’équipe absents lors des échanges en direct.', 'Cette synthèse rapide profite tout particulièrement aux responsables d’équipe absents lors des échanges en direct.'),
          b('Cette mesure oblige toutefois les employées du secrétariat à rédiger deux rapports séparés le vendredi.', 'Cette mesure oblige toutefois les employées du secrétariat à rédiger deux rapports séparés le vendredi.'),
          b('Celle-ci s’ajoute à la nouvelle plateforme informatique déployée par les ministères provinciaux en mai.', 'Celle-ci s’ajoute à la nouvelle plateforme informatique déployée par les ministères provinciaux en mai.'),
          b('Pour autant, aucune décision prise en réunion ne sera plus archivée par écrit à l’avenir.', 'Pour autant, aucune décision prise en réunion ne sera plus archivée par écrit à l’avenir.'),
        ],
        {
          timer: 50,
          explain: b('"Ces derniers" (masculine plural) refers back to "les responsables d’équipe absents" (masculine plural!), and receiving a brief summary explains why they won’t need to read two-hour minutes.', '« Ces derniers » (masculin pluriel) reprend « aux responsables d’équipe absents » ; les options féminines (« employées », « plateforme ») ou contradictoires échouent.'),
        },
      ),
      doc(
        {
          look: 'article',
          title: b('Insertion 3 - Sobriété lumineuse dans les commerces (Nantes)', 'Insertion 3 - Sobriété lumineuse dans les commerces (Nantes)'),
          text: 'ÉNERGIE LOCALE\nDe plus en plus de boutiques nantaises éteignent leurs vitrines entre 23 h et 6 h du matin conformément au décret municipal sur la sobriété énergétique. [ ___ ] Certaines enseignes craignent en effet qu’une rue trop sombre ne réduise la visibilité de leurs produits auprès des passants du soir.',
        },
        b('Which sentence best fills [ ___ ] between compliance with the decree and "Certaines enseignes craignent en effet…"?', 'Quelle phrase s’insère dans [ ___ ] juste avant « Certaines enseignes craignent en effet… » ?'),
        [
          b('Néanmoins, la mise en œuvre de cette règle suscite encore des réserves chez plusieurs commerçants du centre-ville.', 'Néanmoins, la mise en œuvre de cette règle suscite encore des réserves chez plusieurs commerçants du centre-ville.'),
          b('En conséquence, la totalité des boutiques laisse désormais ses néons allumés jusqu’à l’aube.', 'En conséquence, la totalité des boutiques laisse désormais ses néons allumés jusqu’à l’aube.'),
          b('De surcroît, les factures d’électricité des cafés de la place ont triplé depuis janvier.', 'De surcroît, les factures d’électricité des cafés de la place ont triplé depuis janvier.'),
          b('Ainsi, les passants du soir se disent tous ravis de l’absence totale d’éclairage commercial.', 'Ainsi, les passants du soir se disent tous ravis de l’absence totale d’éclairage commercial.'),
        ],
        {
          timer: 50,
          explain: b('"Certaines enseignes craignent en effet qu’une rue trop sombre…" explains a reservation ("suscite encore des réserves chez plusieurs commerçants") introduced by "Néanmoins,".', '« Certaines enseignes craignent en effet… » justifie la phrase de réserve ouverte par « Néanmoins, » (« suscite encore des réserves »).'),
        },
      ),
      doc(
        {
          look: 'article',
          title: b('Insertion 4 - Formation continue en alternance (Québec)', 'Insertion 4 - Formation continue en alternance (Québec)'),
          text: 'MARCHÉ DU TRAVAIL\nPour pallier le manque de main-d’œuvre dans les métiers techniques, plusieurs cégeps québécois proposent des parcours rémunérés mêlant cours en classe et stage immédiat en atelier. [ ___ ] Dès lors, le taux d’abandon en première année a chuté de moitié par rapport aux cursus purement théoriques.',
        },
        b('Which sentence connects the work-study setup to "Dès lors, le taux d’abandon… a chuté de moitié"?', 'Quelle phrase relie l’alternance à la baisse de moitié du taux d’abandon après « Dès lors » ?'),
        [
          b('Cette formule concrète permet aux apprentis de percevoir un salaire tout en appliquant chaque semaine les notions apprises.', 'Cette formule concrète permet aux apprentis de percevoir un salaire tout en appliquant chaque semaine les notions apprises.'),
          b('Malgré tout, les entreprises refusent d’accueillir les étudiants en atelier avant l’obtention du diplôme final.', 'Malgré tout, les entreprises refusent d’accueillir les étudiants en atelier avant l’obtention du diplôme final.'),
          b('Or, le coût des manuels scolaires oblige près de soixante pour cent des inscrits à quitter la formation.', 'Or, le coût des manuels scolaires oblige près de soixante pour cent des inscrits à quitter la formation.'),
          b('Inversement, les cours théoriques sans aucun stage attirent trois fois plus d’élèves motivés.', 'Inversement, les cours théoriques sans aucun stage attirent trois fois plus d’élèves motivés.'),
        ],
        {
          timer: 50,
          explain: b('"Dès lors, le taux d’abandon a chuté de moitié" is a positive result triggered by "Cette formule concrète" giving apprentices both pay and weekly hands-on practice.', '« Dès lors, le taux d’abandon a chuté » découle d’un avantage motivant de l’alternance (salaire + mise en pratique hebdomadaire).'),
        },
      ),
      doc(
        {
          look: 'page',
          title: b('Insertion 5 - Lutte contre les îlots de chaleur (Lyon)', 'Insertion 5 - Lutte contre les îlots de chaleur (Lyon)'),
          text: 'AMÉNAGEMENT URBAIN\nCertes, la plantation massive d’arbres le long des boulevards permet d’abaisser de plusieurs degrés la température ressentie par les piétons en été. [ ___ ] Par conséquent, les urbanistes doivent parfois privilégier des plantes grimpantes sur façades dans les rues les plus étroites.',
        },
        b('Which sentence fits between the "Certes" benefit and "Par conséquent… privilégier des plantes grimpantes"?', 'Quelle phrase relie l’atout « Certes » à la solution alternative après « Par conséquent » ?'),
        [
          b('Toutefois, les réseaux souterrains denses d’eau et de fibre empêchent souvent de creuser des fosses assez profondes pour leurs racines.', 'Toutefois, les réseaux souterrains denses d’eau et de fibre empêchent souvent de creuser des fosses assez profondes pour leurs racines.'),
          b('En effet, chaque trottoir du centre historique offre largement assez d’espace pour planter deux rangées de chênes.', 'En effet, chaque trottoir du centre historique offre largement assez d’espace pour planter deux rangées de chênes.'),
          b('De plus, les racines d’arbres ne rencontrent jamais de canalisations ni de câbles sous la chaussée.', 'De plus, les racines d’arbres ne rencontrent jamais de canalisations ni de câbles sous la chaussée.'),
          b('Ainsi, la métropole a interdit toutes les plantes grimpantes sur l’ensemble des façades publiques.', 'Ainsi, la métropole a interdit toutes les plantes grimpantes sur l’ensemble des façades publiques.'),
        ],
        {
          timer: 55,
          explain: b('"Certes" opens a concession; "Par conséquent" shifts to wall-climbing plants in narrow streets -> the gap MUST state why street trees cannot always be planted underground ("réseaux souterrains empêchent… leurs racines").', 'Entre « Certes » (atout des arbres) et « Par conséquent » (plantes sur façades), la phrase manquante doit poser l’obstacle souterrain avec « Toutefois » (« leurs racines » reprend « arbres »).'),
        },
      ),
      gap(
        P.completeText,
        '___ , ce projet réduit la facture énergétique. Il n’en ___ pas moins que le coût initial reste élevé. ___ , certaines subventions provinciales permettent d’___ une partie de cet écart.',
        [['Certes'], ['demeure'], ['Néanmoins'], ['atténuer']],
        {
          choices: [
            ['Certes', 'Or', 'Dès lors'],
            ['demeure', 'heurte', 'profite'],
            ['Néanmoins', 'Faute de', 'Car'],
            ['atténuer', 'aggraver', 'compromettre'],
          ],
          explain: b('Certes (+) -> Il n’en demeure pas moins que (-) -> Néanmoins (+ counter-relief) -> atténuer cet écart (soften the cost gap).', 'Arc argumentatif complet : Certes (+) -> Il n’en demeure pas moins que (-) -> Néanmoins (+ solution) -> atténuer cet écart.'),
        },
      ),
      ord(
        P.order,
        'De surcroît, ces mesures facilitent l’insertion professionnelle des jeunes diplômés.',
        {
          tr: b('Moreover, these measures make it easier for young graduates to enter the workforce.', 'De surcroît, ces mesures facilitent l’insertion professionnelle des jeunes diplômés.'),
          extra: ['certes'],
          explain: b('Additive opener (De surcroît,) + anaphoric subject (ces mesures) + facilitent + object.', 'Note : « ces mesures » s’accorde au féminin pluriel.'),
        },
      ),
      conj(
        'atténuer',
        b('Present tense (reducing / softening an impact in B2 essays)', 'Présent (atténuer un coût / un écart)'),
        [
          ['je', 'atténue'],
          ['tu', 'atténues'],
          ['il / elle', 'atténue'],
          ['nous', 'atténuons'],
          ['vous', 'atténuez'],
          ['ils / elles', 'atténuent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er verb in -uer: cette subvention atténue le surcoût ; ces aides atténuent la hausse.', 'Verbe régulier en -uer : « elle atténue », « elles atténuent ».'),
        },
      ),
      doc(
        {
          look: 'article',
          title: b('Synthèse B2 : Reconversion des tours de bureaux en logements (Montréal / Paris)', 'Synthèse B2 : Reconversion des tours de bureaux en logements'),
          text: 'POLITIQUE DU LOGEMENT\nAvec la stabilisation du travail hybride à trois jours par semaine, de nombreux quartiers d’affaires affichent des taux d’inoccupation records dépassant 18 %. Face à la crise du logement qui touche simultanément les grandes métropoles, plusieurs municipalités encouragent la transformation de ces immeubles tertiaires vacants en appartements familiaux. [1] Ainsi, la lumière naturelle n’atteint pas le centre des plateaux très profonds, souvent pensés pour des salles de réunion sans fenêtres. [2] Pour surmonter ces contraintes techniques sans décourager les promoteurs, quelques villes expérimentent déjà des dérogations de hauteur et des subventions ciblées pour les étages convertis en logements abordables.',
        },
        b('Capstone synthesis: Which pair of sentences logically completes BOTH [1] and [2] across this 210-word B2 passage?', 'Synthèse B2 : quelle paire de phrases complète logiquement à la fois [1] et [2] ?'),
        [
          b('[1] Or, l’architecture même des tours de bureaux complique fortement leur réaménagement en habitations. / [2] De surcroît, le déplacement des conduites d’eau et de ventilation représente un chantier coûteux.', '[1] Or, l’architecture même des tours de bureaux complique fortement leur réaménagement en habitations. / [2] De surcroît, le déplacement des conduites d’eau et de ventilation représente un chantier coûteux.'),
          b('[1] En effet, chaque bureau moderne dispose déjà de cuisines et de salles de bain familiales. / [2] C’est pourquoi aucun soutien public n’est nécessaire pour les promoteurs.', '[1] En effet, chaque bureau moderne dispose déjà de cuisines et de salles de bain familiales. / [2] C’est pourquoi aucun soutien public n’est nécessaire pour les promoteurs.'),
          b('[1] Par conséquent, les loyers y chutent automatiquement de moitié en moins de six semaines. / [2] En revanche, les immeubles de bureaux n’ont besoin ni d’eau ni de fenêtres.', '[1] Par conséquent, les loyers y chutent automatiquement de moitié en moins de six semaines. / [2] En revanche, les immeubles de bureaux n’ont besoin ni d’eau ni de fenêtres.'),
          b('[1] Certes, ces tours sont toutes situées en pleine campagne loin des métros. / [2] Néanmoins, la ville interdit formellement tout logement abordable dans ces quartiers.', '[1] Certes, ces tours sont toutes situées en pleine campagne loin des métros. / [2] Néanmoins, la ville interdit formellement tout logement abordable dans ces quartiers.'),
        ],
        {
          timer: 65,
          explain: b('[1] opens with "Or" to pivot from municipal encouragement to architectural obstacles, immediately illustrated by "Ainsi, la lumière naturelle…" (deep windowless floorplates). [2] adds a second technical obstacle with "De surcroît" (plumbing & ventilation), directly preceding "Pour surmonter ces contraintes techniques" (plural!).', '[1] introduit l’obstacle architectural avec « Or, » que l’exemple juste après (« Ainsi, la lumière naturelle… ») illustre immédiatement ; [2] ajoute la seconde contrainte technique (« De surcroît, conduites d’eau… »), ce qui déclenche exactement le pluriel « Pour surmonter ces contraintes techniques ».'),
        },
      ),
    ],
    [
      b('In two-gap B2 texts, track plural nouns like "ces contraintes techniques" right after gap [2]: they prove gap [1] + [2] listed multiple obstacles!', 'Dans un texte à deux trous, repérez les reprises au pluriel juste après (« ces contraintes techniques ») : elles prouvent qu’il y avait au moins deux freins !'),
      b('Always match pronoun gender and number across the border ("responsables d’équipe absents" -> "Ces derniers").', 'Contrôlez l’accord exact des pronoms (« responsables d’équipe absents » -> « Ces derniers »).'),
      b('Never let a topic-matching distractor fool you if its connector ("En effet" vs "Néanmoins") points the wrong logical way.', 'Ne vous laissez jamais séduire par le vocabulaire du texte si le connecteur (« En effet » contre « Néanmoins ») inverse le sens logique.'),
      b('Verify every step in order: Left antecedent -> Missing sentence -> Right trigger ("En effet / Ainsi / Par conséquent / Pour surmonter…").', 'Enchaînez systématiquement : Antécédent à gauche -> Phrase insérée -> Déclencheur à droite.'),
    ],
    [
      ['un taux d’inoccupation', b('a vacancy rate', 'part des locaux vides ou non loués')],
      ['un immeuble tertiaire', b('an office / commercial building', 'bâtiment consacré aux bureaux et services')],
      ['surmonter une contrainte', b('to overcome a constraint', 'résoudre une difficulté technique ou légale')],
      ['une dérogation de hauteur', b('a building-height zoning exemption', 'autorisation spéciale dépassant la limite habituelle')],
      ['un promoteur', b('a real estate developer', 'entreprise qui finance et lance des chantiers')],
    ],
  ),
];

export default lessons;
