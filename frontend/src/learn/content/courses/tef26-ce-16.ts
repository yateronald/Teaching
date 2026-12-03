import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'In TEF Reading C1 (NCLC 9-10), polemical columns and satirical essays frequently invert literal meaning through antiphrasis, scare quotes, mock praise, and register clashes. Learn to spot the exact moment a columnist turns polite vocabulary into sharp critique and avoid literal-reading distractors under timed exam pressure.',
    'Au TEF Compréhension écrite C1 (NCLC 9-10), tribunes engagées et billets satiriques inversent souvent le sens littéral par l’antiphrase, les guillemets critiques, l’éloge ironique et la rupture de registre. Apprenez à repérer l’intention réelle du chroniqueur et à déjouer les pièges littéraux sous contrainte de temps.',
  ),
  outcomes: [
    b('Identify antiphrasis and mock praise in Francophone press columns within seconds', 'Repérer en quelques secondes antiphrases et faux éloges dans les chroniques francophones'),
    b('Decode distancing quotation marks, hyperbole, and mock-heroic register shifts', 'Décoder guillemets de distanciation, hyperboles et ruptures de registre burlesques'),
    b('Separate sincere self-deprecation from bitter institutional satire and polemical irony', 'Distinguer autodérision bienveillante, satire acerbe et polémique frontale'),
    b('Eliminate literal-meaning distractors rapidly across high-difficulty C1 TEF reading items', 'Éliminer sans hésiter les distracteurs littéraux dans les textes C1 les plus exigeants'),
  ],
};

const DOC_METRO_ELOGE: Doc = {
  look: 'article',
  title: b('Chronique urbaine : Le triomphe de l’escalier immobile', 'Chronique urbaine : Le triomphe de l’escalier immobile'),
  text: 'Saluons le génie pédagogique de notre régie de transport. En laissant l’escalier mécanique de la station centrale hors service pendant dix-huit mois, elle a transformé la correspondance du matin en véritable programme de mise en forme gratuit. Les voyageurs chargés de valises ou accompagnés de jeunes enfants apprécient sans doute cette sollicitude physique imposée sans préavis.',
};

const DOC_OPENSPACE_BIENFAIT: Doc = {
  look: 'article',
  title: b('Vie de bureau : Les merveilles du plateau ouvert', 'Vie de bureau : Les merveilles du plateau ouvert'),
  text: 'On nous vantait hier encore les vertus de l’espace ouvert pour stimuler la collaboration spontanée. Force est d’admirer le résultat : alignés coude à coude, trente salariés coiffés de casques antibruit s’envoient des courriels à deux mètres de distance afin de préserver un semblant de concentration. Jamais la communication n’aura été aussi fluide, ni aussi silencieusement solitaire.',
};

const DOC_GUILLEMETS_VILLE: Doc = {
  look: 'article',
  title: b('Éditorial : Une « concertation » sur mesure', 'Éditorial : Une « concertation » sur mesure'),
  text: 'La mairie se félicite d’avoir mené une « consultation citoyenne exemplaire » autour du réaménagement de la place du Marché. Précisons simplement que les habitants ont été conviés à choisir entre deux teintes de bancs verts, trois semaines après la signature du contrat de démolition des platanes centenaires. À ce niveau de participation, la démocratie locale confine au vertige.',
};

const DOC_HYPERBOLE_APPLI: Doc = {
  look: 'article',
  title: b('Test numérique : Une révolution hebdomadaire', 'Test numérique : Une révolution hebdomadaire'),
  text: 'La nouvelle version de l’application municipale de stationnement mérite assurément le prix Nobel d’ergonomie : elle ne se ferme plus de façon inopinée que deux fois par heure, contre cinq précédemment. Moyennant quatre écrans de confirmation et la saisie répétée de la plaque d’immatriculation, l’usager parvient parfois à régler son parcmètre avant l’arrivée de l’agent verbalisateur.',
};

const DOC_COURRIER_LECTEUR_POL: Doc = {
  look: 'letter',
  title: b('Courrier des lecteurs : Gratitude envers nos bâtisseurs', 'Courrier des lecteurs : Gratitude envers nos bâtisseurs'),
  text: 'Monsieur le rédacteur,\nNous devons une reconnaissance éternelle aux stratèges de la voirie qui, depuis quatre printemps, éventrent successivement chaque voie du boulevard René-Lévesque. Grâce à leurs chantiers perpétuels qui s’ignorent les uns les autres, notre quartier vit au rythme apaisant des marteaux-piqueurs et des détours imprévisibles. Ce chef-d’œuvre d’improvisation force le respect.',
};

const DOC_CHRONIQUE_RH_IA: Doc = {
  look: 'article',
  title: b('Tribune : L’algorithme au secours de l’humain', 'Tribune : L’algorithme au secours de l’humain'),
  text: 'Pour « réhumaniser » le recrutement, plusieurs grands groupes confient désormais le premier entretien à un assistant vocal automatique. Faut-il vraiment s’étonner qu’un logiciel programmé pour mesurer la fréquence des sourires et le débit de parole peine à saisir la singularité d’un parcours ? À force de vouloir rationaliser l’intuition, ne risque-t-on pas de sélectionner surtout d’excellents imitateurs de machines ?',
};

const DOC_TRIBUNE_TOURISME: Doc = {
  look: 'page',
  title: b('Extrait d’essai : L’authenticité sur catalogue', 'Extrait d’essai : L’authenticité sur catalogue'),
  text: 'Le voyageur moderne jure fuir les foules et rechercher le « vrai pays », celui des ruelles intactes et des artisans discrets. Dès qu’un blogue signale toutefois une boulangerie oubliée ou un sentier paisible, mille visiteurs s’y pressent le lendemain pour photographier la même solitude authentique. L’industrie touristique excelle ainsi à vendre l’illusion de l’exception à l’échelle de la production de masse.',
};

const DOC_LETTRE_SYNDICAT: Doc = {
  look: 'letter',
  title: b('Lettre ouverte du personnel soignant', 'Lettre ouverte du personnel soignant'),
  text: 'Madame la Ministre,\nNous vous remercions chaleureusement pour vos discours célébrant notre « dévouement héroïque » lors de chaque vague hivernale. Il est cependant malaisé de panser les urgences avec des adjectifs flatteurs lorsque trois postes sur dix demeurent vacants dans notre service. Plutôt que de nouvelles médailles symboliques, nos équipes attendent des embauches durables.',
};

const DOC_PASTICHE_GUIDE: Doc = {
  look: 'page',
  title: b('Extrait satirique : Bréviaire de la réunion improductive', 'Extrait satirique : Bréviaire de la réunion improductive'),
  text: 'Article 1 : Ne fixez jamais d’ordre du jour précis ; l’imprévu nourrit la créativité circulaire. Article 2 : Si quelqu’un propose une décision concrète avant cinquante minutes, réclamez aussitôt « une mise en perspective transversale ». Article 3 : Concluez impérativement en créant un sous-comité chargé de fixer la date de la prochaine réunion préparatoire.',
};

const DOC_BILLET_AUTODERISION: Doc = {
  look: 'article',
  title: b('Billet d’humeur : Mes grands classiques sur table de chevet', 'Billet d’humeur : Mes grands classiques sur table de chevet'),
  text: 'Chaque automne, j’achète avec gravité un roman de huit cents pages en me jurant d’élever mon esprit. Trois mois plus tard, le marque-page trône toujours à la page quatorze tandis que je maîtrise parfaitement, à minuit passé, la technique du feuilletage de brioche en vidéo courte. Au moins mon étagère affiche-t-elle une érudition irréprochable aux yeux de mes invités.',
};

const DOC_EXAM_VELO: Doc = {
  look: 'article',
  title: b('Chronique municipale : Des pistes cyclables imaginaires', 'Chronique municipale : Des pistes cyclables imaginaires'),
  text: 'La municipalité annonce fièrement avoir doublé son réseau cyclable en un seul été. En examinant la carte de plus près, on découvre qu’il suffit désormais d’un coup de pinceau blanc au milieu d’un boulevard fréquenté par les poids lourds pour baptiser un couloir « axe sécurisé ». Une audace sémantique qui protège nettement mieux les statistiques officielles que les épaules des cyclistes.',
};

const DOC_EXAM_CULTURE: Doc = {
  look: 'article',
  title: b('Éditorial : La sobriété culturelle selon le conseil', 'Éditorial : La sobriété culturelle selon le conseil'),
  text: 'En réduisant de trente pour cent le budget des bibliothèques de quartier, le rapporteur parle pudiquement d’une « rationalisation agile de l’offre de lecture ». On admire cette élégance de plume qui transforme une fermeture d’horaires en projet d’innovation. Gageons que les jeunes lecteurs du soir goûteront modérément la poésie de ce vocabulaire budgétaire.',
};

const DOC_EXAM_FESTIVAL: Doc = {
  look: 'letter',
  title: b('Lettre ouverte : Merci pour les bouchons d’oreilles', 'Lettre ouverte : Merci pour les bouchons d’oreilles'),
  text: 'Messieurs les organisateurs,\nL’ensemble de notre rue tient à saluer votre générosité : pour compenser quatre nuits de basses vibrant jusqu’à trois heures du matin malgré l’arrêté municipal, vous avez glissé deux bouchons en mousse dans chaque boîte aux lettres. Voilà sans doute ce qu’on nomme un dialogue de voisinage attentif et responsable.',
};

const DOC_EXAM_NUMERIQUE: Doc = {
  look: 'page',
  title: b('Essai : Le guichet simplifié', 'Essai : Le guichet simplifié'),
  text: 'Afin de réduire la file d’attente au guichet unique, l’administration a dématérialisé l’ensemble de la démarche : le citoyen n’a plus besoin que de trois mots de passe distincts, d’une application de validation biométrique et d’un code envoyé par courrier postal sous dix jours. Si l’usager s’égare en route, un serveur vocal l’invite cordialement à consulter la foire aux questions en ligne.',
};

const DOC_EXAM_CAPSTONE: Doc = {
  look: 'article',
  title: b('Chronique environnement : L’aviation verte en un clic', 'Chronique environnement : L’aviation verte en un clic'),
  text: 'Bonne nouvelle pour nos consciences pressées : telle compagnie aérienne propose désormais d’effacer l’empreinte carbone d’un vol transatlantique pour le prix d’un sandwich d’aéroport. En cochant une minuscule case « vol neutre » à l’étape du paiement, le passager financerait la plantation d’arbres censés absorber en trente ans le kérosène brûlé en sept heures.\n\nCertains chercheurs grincheux rappellent que nombre de ces parcelles forestières existaient déjà ou brûlent avant d’atteindre l’âge adulte. Mais pourquoi gâcher le confort moral du voyageur avec de si mesquins détails comptables ? L’écologie de vitrine a précisément ceci de précieux qu’elle permet de tout changer sur l’affiche sans rien modifier dans le réservoir.',
};

const C = 'tef26-ce-16';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-ce-16-l1-antiphrasis-false-praise', 'tef26-ce-16-l1-antiphrase-eloge-trompeur'],
    b('Antiphrasis & false praise', 'Antiphrase et éloge trompeur'),
    b('Spot when a C1 columnist praises an obvious failure to denounce negligence without stating anger explicitly.', 'Repérer quand un chroniqueur C1 vante un dysfonctionnement manifeste pour dénoncer sans colère explicite.'),
    [
      b('Recognize ironic praise verbs (saluer, admirer, apprécier) paired with absurd facts', 'Repérer les verbes d’éloge ironique (saluer, admirer, apprécier) associés à des faits absurdes'),
      b('Contrast literal sentence surface with the columnist’s real target', 'Opposer le sens littéral de surface à la cible réelle du chroniqueur'),
      b('Reject literal-reading distractors in TEF C1 press items', 'Écarter les distracteurs littéraux dans les chroniques du TEF C1'),
    ],
    12,
    [
      exam(
        b('How TEF C1 tests irony and antiphrasis', 'Comment le TEF C1 teste l’ironie et l’antiphrase'),
        b(
          'In the modernized **TEF Compréhension écrite** (40 questions, 60 minutes, zero negative penalty), upper-C1 articles rarely label an author’s anger directly. Expect **antiphrasis** (saying the exact opposite of what one thinks): praise verbs like **saluer**, **se féliciter**, or **admirer** paired with broken services, endless delays, or contradictions.',
          'Dans le **TEF Compréhension écrite** modernisé (40 questions en 60 minutes, aucun point négatif), les chroniques C1 nomment rarement l’indignation de front. Attendez-vous à l’**antiphrase** (dire l’inverse de sa pensée) : des verbes laudatifs comme **saluer**, **se féliciter** ou **admirer** accolés à des pannes, retards ou contradictions.',
        ),
      ),
      card(
        b('Three classic signals of antiphrasis', 'Trois signaux classiques de l’antiphrase'),
        b(
          'When praise collides with unpleasant facts, the meaning flips:',
          'Dès qu’un compliment heurte des faits désagréables ou absurdes, le sens s’inverse :',
        ),
        {
          ex: [
            ['Saluons le génie pédagogique… pendant dix-huit mois hors service.', b('Praise ("genius") + 18-month breakdown = sharp mockery of neglect.', 'Éloge (« génie ») + panne de 18 mois = critique vive de la négligence.')],
            ['Les voyageurs chargés de valises apprécient sans doute cette attention.', b('"Sans doute" + heavy luggage = ironic projection of commuter frustration.', '« Sans doute » + valises lourdes = ironie sur le calvaire des usagers.')],
            ['Jamais la communication n’aura été aussi fluide, ni aussi solitaire.', b('Oxymoron ("fluid yet solitary") exposes empty corporate slogans.', 'L’oxymore (« fluide et solitaire ») démonte le slogan managérial.')],
          ],
        },
      ),
      flash(
        b('C1 irony & antiphrasis markers', 'Marqueurs C1 d’ironie et d’antiphrase'),
        [
          ['saluer (ironique)', b('to "hail" / sarcastically applaud', 'louer par dérision ce qu’on critique')],
          ['sans doute (distancié)', b('presumably / "no doubt" (ironic)', 'marqueur feignant l’adhésion pour douter')],
          ['la sollicitude', b('attentive care (often sarcastic here)', 'soin ou attention, ici feint et ironique')],
          ['un semblant de', b('a semblance / mere appearance of', 'apparence trompeuse dépourvue de réalité')],
          ['à coup sûr / assurément', b('undoubtedly (ironic emphasis)', 'renfort ironique précédant une critique')],
          ['se féliciter de', b('to congratulate oneself on', 's’attribuer un mérite parfois contestable')],
        ],
      ),
      doc(
        DOC_METRO_ELOGE,
        b('What is the columnist’s genuine stance toward the transit authority?', 'Quelle est la position réelle du chroniqueur envers la régie de transport ?'),
        [
          b('He mocks its prolonged inaction over a broken escalator that inconveniences passengers.', 'Il raille son inaction prolongée face à un escalator en panne qui pénalise les usagers.'),
          b('He sincerely thanks the transit authority for promoting public health.', 'Il remercie sincèrement la régie pour son programme de santé publique.'),
          b('He recommends removing all escalators from central stations permanently.', 'Il propose de supprimer définitivement tous les escalators du réseau.'),
          b('He thinks travellers with suitcases prefer climbing stairs without warning.', 'Il estime que les voyageurs chargés préfèrent monter les marches sans préavis.'),
        ],
        {
          timer: 45,
          explain: b('"Saluons le génie pédagogique" paired with an 18-month outage and luggage-laden riders is pure antiphrasis condemning prolonged neglect.', '« Saluons le génie pédagogique » associé à dix-huit mois de panne relève d’une antiphrase nette dénonçant l’inertie.'),
        },
      ),
      doc(
        DOC_OPENSPACE_BIENFAIT,
        b('What contradiction does the columnist expose in open-plan offices?', 'Quelle contradiction le chroniqueur met-il en lumière dans les bureaux ouverts ?'),
        [
          b('Despite promises of spontaneous collaboration, workers isolate themselves behind headphones and email neighbours nearby.', 'Malgré la promesse d’échanges spontanés, les salariés s’isolent sous casque et s’écrivent à deux mètres.'),
          b('Open-plan offices have completely eliminated email exchanges between colleagues.', 'Les bureaux ouverts ont totalement supprimé les échanges par courriel.'),
          b('Employees refuse to wear headphones because offices are already silent.', 'Les salariés refusent les casques car les locaux sont parfaitement calmes.'),
          b('Thirty employees can concentrate effortlessly without any acoustic barriers.', 'Trente personnes se concentrent sans effort sans aucun casque antibruit.'),
        ],
        {
          timer: 45,
          explain: b('"Force est d’admirer le résultat" sets up the paradox: thirty neighbours wearing noise-cancelling headphones and emailing two metres apart.', '« Force est d’admirer » introduit le paradoxe : promiscuité physique mais isolement sonore total.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('The author sarcastically points out how unbearable and endless the delay felt.', 'L’auteur souligne avec sarcasme à quel point l’attente a paru interminable.'),
          b('The author praises the organizer for finishing well ahead of schedule.', 'L’auteur félicite l’organisateur pour son avance remarquable.'),
          b('The author confirms the ceremony strictly lasted ten minutes.', 'L’auteur confirme que la cérémonie a duré exactement dix minutes.'),
          b('The author regrets missing the opening speech.', 'L’auteur regrette d’avoir manqué le discours d’ouverture.'),
        ],
        {
          fr: 'Dans une chronique, que signifie : « On appréciera la fulgurance de ce projet livré avec à peine quatre ans de retard » ?',
          explain: b('"Fulgurance" (lightning speed) + "à peine quatre ans de retard" reverses literal praise into biting sarcasm.', '« Fulgurance » contredit « quatre ans de retard » : le terme « à peine » accentue l’antiphrase.'),
        },
      ),
      pairs(
        P.match,
        [
          ['saluer une prouesse', b('to mock a disaster sarcastically', 'railler un fiasco sous couvert d’éloge')],
          ['un semblant de calme', b('a mere illusion of peace', 'une apparence fragile de tranquillité')],
          ['sans préavis', b('without prior notice', 'sans avertissement préalable')],
          ['hors service', b('out of order / broken down', 'en panne, inutilisable')],
        ],
      ),
      sort(
        b('Sort each sentence into Literal endorsement or Ironic antiphrasis.', 'Classez chaque phrase : Adhésion littérale ou Antiphrase ironique.'),
        [b('Literal endorsement', 'Adhésion littérale'), b('Ironic antiphrasis', 'Antiphrase ironique')],
        [
          ['Ce service client répond en moins de deux minutes avec une rare précision.', 0],
          ['Bravo pour cette ponctualité exemplaire : seulement deux heures de retard.', 1],
          ['On admire l’efficacité d’un formulaire qui exige trois visites au guichet.', 1],
          ['Les travaux achevés dans les délais facilitent désormais la traversée du pont.', 0],
          ['Quelle magnifique économie que d’éteindre l’éclairage en plein tunnel.', 1],
        ],
      ),
      gap(
        P.completeText,
        'La direction ___ d’une réforme audacieuse : les usagers apprécient ___ cette attente doublée, qui garantit un ___ d’efficacité.',
        [['se félicite'], ['sans doute'], ['semblant']],
        {
          choices: [
            ['se félicite', 'se méfie', 'renonce'],
            ['sans doute', 'nullement', 'aussitôt'],
            ['semblant', 'bilan', 'recours'],
          ],
          explain: b('Se féliciter de (boast ironically), sans doute (ironic "no doubt"), un semblant de (mere appearance of).', '« Se féliciter », « sans doute » et « un semblant de » tissent le ton ironique.'),
        },
      ),
      ord(
        P.order,
        'On admire sans peine l’audace de ce calendrier constamment repoussé.',
        {
          tr: b('One can easily admire the boldness of this endlessly postponed schedule.', 'On admire sans peine l’audace de ce calendrier constamment repoussé.'),
          extra: ['jamais'],
          explain: b('On admire sans peine + l’audace de + ce calendrier constamment repoussé.', 'Sujet + verbe d’éloge ironique + complément contrastant avec « repoussé ».'),
        },
      ),
      conj(
        'feindre',
        b('Present tense (feigning agreement in ironic prose)', 'Présent (feindre l’approbation dans un texte ironique)'),
        [
          ['je', 'feins'],
          ['tu', 'feins'],
          ['il / elle', 'feint'],
          ['nous', 'feignons'],
          ['vous', 'feignez'],
          ['ils / elles', 'feignent'],
        ],
        {
          given: [0, 3],
          explain: b('Like peindre/craindre: -s, -s, -t in singular; -gnons, -gnez, -gnent in plural.', 'Sur le modèle de peindre : feins, feint, feignons, feignent.'),
        },
      ),
    ],
    [
      b('Antiphrasis always pairs positive vocabulary (génie, prouesse, admirer) with negative or absurd facts.', 'L’antiphrase associe toujours un lexique positif (génie, prouesse, admirer) à des faits négatifs ou absurdes.'),
      b('Adverbs like « sans doute », « assurément », or « à peine » often sharpen sarcastic understatement.', 'Des adverbes comme « sans doute », « assurément » ou « à peine » accentuent l’ironie.'),
      b('Never select a TEF option that takes ironic praise at face value.', 'N’élisez jamais une réponse TEF qui prend un compliment ironique au premier degré.'),
    ],
    [
      ['l’antiphrase (f.)', b('antiphrasis (saying the opposite ironically)', 'figure exprimant l’inverse de ce que l’on pense')],
      ['la sollicitude', b('solicitous care (often ironic)', 'attention bienveillante, parfois feinte')],
      ['un semblant de', b('a semblance / faint illusion of', 'apparence trompeuse sans substance')],
      ['se féliciter de', b('to congratulate oneself on', 's’attribuer publiquement le mérite de')],
      ['hors service', b('out of service', 'en panne, hors d’usage')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-ce-16-l2-scare-quotes-register-hyperbole', 'tef26-ce-16-l2-guillemets-registre-et-hyperbole'],
    b('Scare quotes, register & hyperbole', 'Guillemets critiques, registre et hyperbole'),
    b('Detect distancing quotation marks, deliberate exaggeration, and mock-heroic register clashes in editorials.', 'Repérer guillemets de distanciation, exagération volontaire et ruptures de registre dans les éditoriaux.'),
    [
      b('Interpret distancing « scare quotes » accurately instead of reading them as endorsement', 'Interpréter les « guillemets de distanciation » sans les confondre avec une approbation'),
      b('Spot hyperbole (prix Nobel, chef-d’œuvre, vertige) criticizing minor or chaotic reality', 'Repérer l’hyperbole (prix Nobel, chef-d’œuvre) qui ridiculise un bilan médiocre'),
      b('Identify mock-heroic register clashes in polemical reader letters', 'Identifier les ruptures de registre burlesques dans les courriers engagés'),
    ],
    12,
    [
      trap(
        b('Trap: Taking quoted buzzwords at face value', 'Piège : prendre les mots entre guillemets au sérieux'),
        b(
          'In French press columns, **« guillemets »** around an official slogan (**une « concertation exemplaire »**, **un « dialogue constructif »**, **une « réforme agile »**) do NOT mean the journalist agrees. They signal **distanciation critique**: the writer is quoting someone else’s spin while holding it at arm’s length.',
          'Dans la presse francophone, les **« guillemets »** autour d’une formule officielle (**une « concertation exemplaire »**, **une « réforme agile »**) ne valident jamais l’expression. Ils marquent une **distanciation critique** : l’auteur cite le discours d’autrui pour en souligner l’artifice.',
        ),
      ),
      tip(
        b('Hyperbole & register clash: check the gap', 'Hyperbole et rupture de registre : mesurez l’écart'),
        b(
          'When a columnist uses grandiose words (**prix Nobel**, **reconnaissance éternelle**, **chef-d’œuvre**) for potholes, crashing apps, or minor choices, measure the **gap between tone and reality**. The wider the gap, the sharper the criticism.',
          'Lorsqu’un billet emploie un registre solennel (**prix Nobel**, **reconnaissance éternelle**, **chef-d’œuvre**) pour décrire une panne ou des travaux chaotiques, mesurez l’**écart entre le ton et le réel** : plus il grandit, plus la critique est vive.',
        ),
      ),
      flash(
        b('Vocabulary of distancing & exaggeration', 'Lexique de la distanciation et de l’exagération'),
        [
          ['confiner à', b('to border on / come close to', 'toucher presque à un excès')],
          ['de façon inopinée', b('unexpectedly / suddenly', 'de manière brusque et imprévue')],
          ['les édiles (m. pl.)', b('municipal officials (literary/ironic)', 'élus municipaux, souvent dit sur un ton moqueur')],
          ['éventrer une rue', b('to tear / rip up a street', 'ouvrir brutalement la chaussée pour travaux')],
          ['moyennant', b('in return for / by means of', 'au prix de, à condition de')],
          ['perpétuel', b('perpetual / never-ending', 'qui dure sans fin apparente')],
        ],
      ),
      doc(
        DOC_GUILLEMETS_VILLE,
        b('Why does the editorialist place « consultation citoyenne exemplaire » in quotation marks?', 'Pourquoi l’éditorialiste met-il « consultation citoyenne exemplaire » entre guillemets ?'),
        [
          b('To mock a superficial vote held after the key decision had already been signed.', 'Pour dénoncer un vote cosmétique organisé après la signature de la décision majeure.'),
          b('To cite a praiseworthy model of direct democracy recommended by experts.', 'Pour citer un modèle réussi de démocratie directe salué par les experts.'),
          b('To show that residents enthusiastically chose to cut down the plane trees.', 'Pour montrer que les habitants ont voté avec enthousiasme l’abattage des arbres.'),
          b('To verify the exact date when new benches will be installed.', 'Pour préciser la date exacte de pose des nouveaux bancs.'),
        ],
        {
          timer: 45,
          explain: b('Citizens were only asked about bench paint three weeks AFTER the tree-felling contract was signed; « confine au vertige » underscores the parody of consultation.', 'Les habitants ne choisissent que la couleur des bancs après la signature de l’abattage : les guillemets soulignent la parodie de démocratie.'),
        },
      ),
      doc(
        DOC_HYPERBOLE_APPLI,
        b('What does the reviewer actually conclude about the updated parking app?', 'Que conclut réellement le chroniqueur au sujet de la nouvelle version de l’application ?'),
        [
          b('It remains frustrating, crash-prone, and needlessly complicated despite minor progress.', 'Elle reste peu fiable, sujette aux plantages et inutilement complexe malgré un léger progrès.'),
          b('It deserves a prestigious international award for flawless usability.', 'Elle mérite un prix prestigieux pour son ergonomie irréprochable.'),
          b('It prevents parking officers from issuing fines altogether.', 'Elle empêche désormais totalement les agents de dresser des contraventions.'),
          b('Drivers can now pay in a single tap without entering their licence plate.', 'Les conducteurs règlent désormais en un clic sans saisir leur plaque.'),
        ],
        {
          timer: 45,
          explain: b('"Prix Nobel d’ergonomie" is hyperbole mocking an app that still crashes twice an hour and demands four confirmation screens.', 'L’hyperbole « prix Nobel d’ergonomie » ridiculise une application qui plante encore deux fois par heure.'),
        },
      ),
      doc(
        DOC_COURRIER_LECTEUR_POL,
        b('What tone does this reader’s letter adopt toward the boulevard roadworks?', 'Quel ton cette lettre de lecteur adopte-t-elle face aux travaux du boulevard ?'),
        [
          b('Mock-solemn sarcasm criticising uncoordinated, endless construction.', 'Un sarcasme faussement solennel critiquant des chantiers interminables et mal coordonnés.'),
          b('Heartfelt gratitude for the soothing sound of jackhammers.', 'Une gratitude sincère pour le bruit apaisant des marteaux-piqueurs.'),
          b('Neutral administrative curiosity about street-lighting costs.', 'Une curiosité administrative neutre sur le budget de l’éclairage.'),
          b('Impatience to see even more streets torn up simultaneously.', 'L’impatience de voir encore plus de rues ouvertes en même temps.'),
        ],
        {
          timer: 45,
          explain: b('"Reconnaissance éternelle", "rythme apaisant des marteaux-piqueurs", and "chef-d’œuvre d’improvisation" use elevated praise to attack chaos.', '« Reconnaissance éternelle » et « chef-d’œuvre d’improvisation » dénoncent par le contraste burlesque l’absence de coordination.'),
        },
      ),
      sort(
        b('Classify each device by how the columnist creates irony: Distancing quotes or Hyperbole / Register clash.', 'Classez chaque procédé selon son mécanisme : Guillemets de distanciation ou Hyperbole / Rupture de registre.'),
        [b('Distancing quotation marks', 'Guillemets de distanciation'), b('Hyperbole / Register clash', 'Hyperbole / Rupture de registre')],
        [
          ['La mairie vante sa « transparence totale » dans un rapport confidentiel.', 0],
          ['Ce formulaire mérite sans conteste le prix Nobel de la complexité.', 1],
          ['Nous devons une gratitude infinie aux inventeurs de ce formulaire en douze pages.', 1],
          ['Ce projet « innovant » reprend mot pour mot le décret de 1998.', 0],
          ['Ce chef-d’œuvre d’improvisation plonge le quartier dans un calme olympien.', 1],
        ],
      ),
      gap(
        P.completeText,
        'L’application plante encore de façon ___, ce qui ___ à l’absurde ___ quatre écrans de saisie inutiles.',
        [['inopinée'], ['confine'], ['moyennant']],
        {
          choices: [
            ['inopinée', 'éternelle', 'exemplaire'],
            ['confine', 'félicite', 'renonce'],
            ['moyennant', 'malgré', 'depuis'],
          ],
          explain: b('De façon inopinée (unexpectedly), confiner à l’absurde (border on the absurd), moyennant (at the cost of).', '« De façon inopinée », « confine à l’absurde » et « moyennant » structurent l’évaluation critique.'),
        },
      ),
      ord(
        P.order,
        'Ce faux dialogue citoyen confine désormais à la caricature pure.',
        {
          tr: b('This fake citizen dialogue now borders on pure caricature.', 'Ce faux dialogue citoyen confine désormais à la caricature pure.'),
          extra: ['sincère'],
          explain: b('Ce faux dialogue citoyen + confine désormais + à la caricature pure.', 'Confiner à + nom féminin sans déterminant ou avec article selon le sens : ici « à la caricature pure ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['confiner au vertige', b('to border on the dizzying / absurd', 'atteindre presque un degré stupéfiant')],
          ['un agent verbalisateur', b('a parking / ticket enforcement officer', 'agent habilité à dresser une amende')],
          ['des chantiers qui s’ignorent', b('uncoordinated roadworks', 'travaux menés sans aucune concertation')],
          ['de façon inopinée', b('abruptly / without warning', 'brusquement, contre toute attente')],
        ],
      ),
      mc(
        P.best,
        [
          b('The writer rejects the official label "simplification" as deceptive spin.', 'L’auteur rejette le terme officiel « simplification » qu’il juge trompeur.'),
          b('The writer wishes to cite an award-winning dictionary definition.', 'L’auteur souhaite citer une définition officielle du dictionnaire.'),
          b('The writer agrees that filing takes half as long as before.', 'L’auteur reconnaît que la démarche dure deux fois moins longtemps.'),
          b('The writer did not understand the meaning of the noun.', 'L’auteur ignore le sens exact du mot employé.'),
        ],
        {
          fr: 'Dans une tribune, pourquoi écrire : « Cette prétendue « simplification » ajoute trois justificatifs supplémentaires » ?',
          explain: b('"Prétendue" + scare quotes double down on distancing the writer from the administration’s rosy term.', 'L’adjectif « prétendue » redouble l’effet de mise à distance des guillemets.'),
        },
      ),
    ],
    [
      b('Quotation marks around buzzwords (« concertation », « agile ») warn that the writer rejects the label.', 'Les guillemets autour d’un slogan (« concertation », « agile ») signalent une prise de distance critique.'),
      b('Look for « prétendue » or « soi-disant » reinforcing scare quotes.', 'Repérez « prétendue » ou « soi-disant » qui confirment le scepticisme de l’auteur.'),
      b('When grand vocabulary meets trivial chaos, read the tone as mock-heroic irony.', 'Quand un lexique pompeux décrit un fiasco banal, identifiez une ironie burlesque.'),
    ],
    [
      ['la distanciation', b('critical distancing (from cited words)', 'prise de recul critique vis-à-vis d’un propos cité')],
      ['confiner à', b('to border on / approach', 'toucher de très près à une limite')],
      ['de façon inopinée', b('unexpectedly / out of the blue', 'à l’improviste, sans prévenir')],
      ['un édile', b('a city councillor / magistrate', 'élu municipal')],
      ['moyennant', b('in exchange for / subject to', 'au prix de, contre')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-ce-16-l3-polemical-columns-rhetorical-questions', 'tef26-ce-16-l3-tribunes-et-questions-rhetoriques'],
    b('Polemical columns & rhetorical questions', 'Tribunes engagées et questions rhétoriques'),
    b('Track how columnists use rhetorical questions, ironic concessions, and pointed replies in C1 debates.', 'Comprendre comment les chroniqueurs manient questions rhétoriques, fausses concessions et répliques tranchantes.'),
    [
      b('Convert rhetorical questions (Faut-il s’étonner que… ?) into the author’s true assertion', 'Traduire une question rhétorique (Faut-il s’étonner que… ?) en thèse réelle de l’auteur'),
      b('Identify how polemical writers dismantle opponents’ slogans without raising their voice', 'Repérer comment une tribune démonte le slogan adverse sans éclats de voix'),
      b('Track subtle shifts inside editorial debates and reader open letters', 'Suivre les inflexions fines dans un débat éditorial et une lettre ouverte'),
    ],
    13,
    [
      card(
        b('Decoding rhetorical questions in C1 press', 'Décoder les questions rhétoriques dans la presse C1'),
        b(
          'A rhetorical question in a TEF C1 column never asks for information: it **asserts a verdict**. Watch three high-frequency stems:\n• **Faut-il s’étonner que + subj. ?** = It is completely unsurprising that…\n• **Ne risque-t-on pas de… ?** = This will almost certainly lead to…\n• **Comment croire encore que… ?** = Nobody serious can still believe that…',
          'Une question rhétorique dans un article C1 ne cherche jamais d’information : elle **affirme un jugement**. Repérez trois amorces clés :\n• **Faut-il s’étonner que + subj. ?** = Il n’y a rien d’étonnant à ce que…\n• **Ne risque-t-on pas de… ?** = On aboutit presque sûrement à…\n• **Comment croire encore que… ?** = Il est naïf de croire encore que…',
        ),
      ),
      doc(
        DOC_CHRONIQUE_RH_IA,
        b('What thesis is the columnist defending via the closing rhetorical questions?', 'Quelle thèse le chroniqueur défend-il à travers ses deux questions finales ?'),
        [
          b('Automated video screening fails to capture genuine individuality and rewards candidates who mimic algorithms.', 'Le filtrage automatisé manque la singularité humaine et favorise ceux qui imitent les attentes de la machine.'),
          b('Voice bots have made hiring much warmer and fairer than human interviews.', 'Les assistants vocaux ont rendu le recrutement plus chaleureux et juste.'),
          b('Candidates should smile less during video interviews to confuse the software.', 'Les candidats devraient moins sourire pour tromper le logiciel.'),
          b('Human recruiters rely purely on frequency of speech and never use intuition.', 'Les recruteurs humains se fient uniquement au débit de parole sans intuition.'),
        ],
        {
          timer: 45,
          explain: b('"Faut-il s’étonner…" = of course it fails; "ne risque-t-on pas de sélectionner des imitateurs de machines" states the columnist’s exact critique.', 'Les deux questions rhétoriques affirment que le tri automatisé uniformise les profils au détriment de l’originalité.'),
        },
      ),
      doc(
        DOC_TRIBUNE_TOURISME,
        b('Which paradox of modern travel does this essay excerpt highlight?', 'Quel paradoxe du tourisme contemporain cet extrait met-il en évidence ?'),
        [
          b('Tourists chase untouched authenticity, yet their collective arrival instantly turns rare places into mass attractions.', 'Les voyageurs cherchent l’authenticité intacte, mais leur afflux collectif la transforme aussitôt en produit de masse.'),
          b('Travel blogs refuse to publish photos of quiet bakeries or trails.', 'Les blogues de voyage refusent de montrer les rues calmes ou les boulangeries.'),
          b('Most modern tourists openly prefer crowded resorts over quiet neighbourhoods.', 'La majorité des touristes préfère ouvertement les grands complexes bondés.'),
          b('Artisans deliberately close their shops whenever a blog mentions them.', 'Les artisans ferment volontairement leur boutique dès qu’un blogue les cite.'),
        ],
        {
          timer: 50,
          explain: b('"Photographier la même solitude authentique" and "vendre l’illusion de l’exception à l’échelle de la production de masse" capture this self-defeating paradox.', 'L’oxymore « la même solitude authentique » résume l’illusion vendue à grande échelle.'),
        },
      ),
      doc(
        DOC_LETTRE_SYNDICAT,
        b('What is the core demand of the nurses’ open letter?', 'Quelle est la revendication centrale de cette lettre ouverte du personnel soignant ?'),
        [
          b('Filling vacant nursing positions permanently rather than receiving flattering speeches and symbolic praise.', 'Pourvoir durablement les postes vacants plutôt que recevoir discours élogieux et médailles symboliques.'),
          b('Obtaining official medals before the next winter wave.', 'Obtenir des médailles officielles avant la prochaine vague hivernale.'),
          b('Banning ministers from visiting emergency wards in winter.', 'Interdire aux ministres de visiter les urgences en hiver.'),
          b('Replacing flattering adjectives with shorter press releases.', 'Remplacer les adjectifs flatteurs par des communiqués plus courts.'),
        ],
        {
          timer: 45,
          explain: b('"Malaisé de panser les urgences avec des adjectifs flatteurs" contrasts hollow ministerial praise with the concrete demand for lasting hires ("embauches durables").', 'L’image « panser les urgences avec des adjectifs flatteurs » oppose la rhétorique politique au manque réel de postes.'),
        },
      ),
      dlg(
        b('Editorial desk: interpreting polemical subtext', 'Comité de rédaction : décoder le sous-texte'),
        b('Two trainee journalists review a polemical letter before publication.', 'Deux jeunes journalistes analysent le sens exact d’une tribune avant publication.'),
        [['Camille', 'f'], ['Nabil', 'm2']],
        [
          [0, 'Nabil, regarde cette phrase : « Faut-il vraiment s’étonner qu’un algorithme ignore la nuance ? » Tu penses qu’elle hésite ?', 'Nabil, look at this sentence: "Should we really be surprised an algorithm misses nuance?" Do you think she is hesitant?'],
          [1, 'Pas du tout. C’est une question rhétorique : elle affirme au contraire que l’échec était prévisible.', 'Not at all. It is a rhetorical question: she is asserting that failure was predictable.'],
          [0, {
            options: [
              'Exact, et quand les soignants disent « merci pour vos médailles », c’est une antiphrase qui exige des embauches.',
              'Oui, les soignants demandent justement davantage de décorations officielles cet hiver.',
              'D’ailleurs, l’auteur admire sincèrement l’algorithme de tri vocal.',
            ],
            explain: b('Both the rhetorical question and the nurses’ thank-you use irony to demand concrete reform rather than rhetoric.', 'Question rhétorique et remerciement ironique convergent vers une critique concrète.'),
          }],
          [1, 'Parfait. En examen C1, je traduis toujours la question rhétorique en phrase affirmative avant de lire les choix.', 'Perfect. In a C1 exam, I always turn the rhetorical question into a statement before reading the options.'],
        ],
      ),
      dict(
        'Il est malaisé de combler un manque de personnel avec de simples discours flatteurs.',
        {
          voice: 'f2',
          hint: b('Watch "malaisé" (e acute) and "manque de personnel" (singular).', 'Attention à « malaisé » et « manque de personnel ».'),
        },
      ),
      sort(
        b('Convert each rhetorical stem into its true implied stance: Predictable failure or Strong warning.', 'Classez chaque amorce rhétorique : Échec prévisible ou Mise en garde ferme.'),
        [b('Predictable failure / Disbelief', 'Échec prévisible / Incrédulité'), b('Strong warning of harm', 'Mise en garde contre un risque')],
        [
          ['Faut-il vraiment s’étonner de cette panne annoncée ?', 0],
          ['Ne risque-t-on pas de décourager les meilleurs candidats ?', 1],
          ['Comment croire encore qu’une affiche suffira à convaincre ?', 0],
          ['N’est-ce pas le plus sûr moyen de vider le centre-ville ?', 1],
          ['Qui pourrait sérieusement y voir un hasard ?', 0],
        ],
      ),
      gap(
        P.completeText,
        'À force de ___ la sélection humaine, on ___ la singularité des parcours ; il devient ___ de justifier ces promesses creuses.',
        [['rationaliser'], ['gomme'], ['malaisé']],
        {
          choices: [
            ['rationaliser', 'panser', 'embaucher'],
            ['gomme', 'célèbre', 'réclame'],
            ['malaisé', 'unanime', 'intact'],
          ],
          explain: b('Rationaliser (systematize/mechanize), gommer la singularité (erase individuality), malaisé de (difficult/awkward to).', 'Rationaliser, gommer la singularité, il devient malaisé de.'),
        },
      ),
      ord(
        P.order,
        'Comment croire encore qu’un discours suffise à remplacer de vraies embauches ?',
        {
          tr: b('How can anyone still believe a speech is enough to replace real hires?', 'Comment croire encore qu’un discours suffise à remplacer de vraies embauches ?'),
          extra: ['jamais'],
          explain: b('Comment croire encore + qu’un discours + suffise à remplacer + de vraies embauches + ? (keep space before ?).', 'Question rhétorique au subjonctif « suffise ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['la singularité d’un parcours', b('uniqueness of a career path', 'originalité propre à une trajectoire')],
          ['panser une plaie / crise', b('to treat / mend a wound or crisis', 'soigner, réparer concrètement')],
          ['malaisé', b('awkward / difficult', 'difficile, peu praticable')],
          ['une vague hivernale', b('a winter surge / wave', 'pic saisonnier d’hiver')],
        ],
      ),
      mc(
        P.best,
        [
          b('Overcrowding occurs precisely because too many people seek the same "hidden" spot.', 'L’affluence naît justement de la ruée simultanée vers le même lieu dit « secret ».'),
          b('Tourists hate photography and avoid bakeries.', 'Les touristes fuient la photographie et évitent les boulangeries.'),
          b('Mass tourism preserves quiet streets forever.', 'Le tourisme de masse préserve indéfiniment le calme des ruelles.'),
          b('Only locals are allowed on quiet trails.', 'Seuls les habitants ont accès aux sentiers tranquilles.'),
        ],
        {
          fr: 'Que résume l’expression oxymorique « photographier la même solitude authentique » ?',
          explain: b('Combining "la même" (shared by thousands) with "solitude authentique" captures the self-cancelling paradox of mass-marketed rarity.', 'Associer « la même » à « solitude authentique » souligne la contradiction interne du tourisme de masse.'),
        },
      ),
    ],
    [
      b('Rewrite every rhetorical question as an assertive sentence in your head before checking TEF options.', 'Reformulez mentalement toute question rhétorique en phrase affirmative avant de lire les choix.'),
      b('Notice metaphors exposing empty rhetoric (e.g. « panser les urgences avec des adjectifs »).', 'Repérez les métaphores qui opposent discours creux et moyens réels.'),
      b('Oxymorons like « solitude de masse » or « fluide et solitaire » compress a columnist’s entire critique.', 'Les oxymores (« fluide et solitaire ») concentrent souvent toute la thèse critique.'),
    ],
    [
      ['une question rhétorique', b('a rhetorical question', 'fausse question affirmant une évidence')],
      ['la singularité', b('uniqueness / distinctiveness', 'caractère original et non standard')],
      ['malaisé', b('difficult / awkward', 'malcommode, difficile à soutenir')],
      ['à force de', b('by dint of / through repeated…', 'en répétant excessivement une action')],
      ['panser', b('to bandage / heal', 'soigner une blessure')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-ce-16-l4-satire-parody-self-deprecation', 'tef26-ce-16-l4-satire-pastiche-et-autoderision'],
    b('Satire, parody & self-deprecation', 'Satire, pastiche et autodérision'),
    b('Distinguish institutional parody (pastiche) from light self-irony and diagnose tone accurately in C1 texts.', 'Distinguer pastiche institutionnel et autodérision légère pour caractériser exactement le ton d’un texte C1.'),
    [
      b('Recognize parody of official rules, manuals, and corporate jargon (le pastiche)', 'Reconnaître la parodie de règlements et le pastiche du jargon professionnel'),
      b('Differentiate gentle self-mockery (autodérision) from bitter indictment (satire mordante)', 'Différencier autodérision souriante et satire mordante des institutions'),
      b('Match precise French tone adjectives (caustique, badin, désabusé, polémique) to extracts', 'Associer les adjectifs de ton exacts (caustique, badin, désabusé, polémique) aux textes'),
    ],
    13,
    [
      tip(
        b('Tone adjectives tested in TEF C1 Reading', 'Les adjectifs de ton fréquents au TEF C1'),
        b(
          'Many C1 questions ask *"Quel est le ton de l’auteur ?"*. Know these exact shades:\n• **caustique / mordant** = biting, incisive satire targeting a flaw or institution.\n• **badin / plein d’autodérision** = playful, laughing gently at one’s own habits.\n• **polémique / engagé** = combative, taking a clear public stand.\n• **désabusé** = disillusioned, weary after repeated disappointment (NOT joyful or indifferent!).',
          'Nombreuses questions C1 demandent *« Quel est le ton de l’auteur ? »*. Maîtrisez ces nuances :\n• **caustique / mordant** = piquant, critique incisive d’une dérive.\n• **badin / plein d’autodérision** = léger, rieur envers ses propres travers.\n• **polémique / engagé** = combatif, prenant parti dans un débat public.\n• **désabusé** = lassé après des promesses déçues (ni enthousiaste ni neutre !).',
        ),
      ),
      doc(
        DOC_PASTICHE_GUIDE,
        b('What real workplace habit is this satirical « rulebook » mocking?', 'Quelle habitude professionnelle réelle ce « règlement » parodique tourne-t-il en dérision ?'),
        [
          b('Endless pointless meetings that multiply committees instead of reaching decisions.', 'Les réunions interminables qui multiplient les sous-comités au lieu de décider.'),
          b('Employees who finish meetings before fifty minutes with clear notes.', 'Les salariés qui concluent les réunions avant cinquante minutes.'),
          b('Teams that follow strict agendas to save company budget.', 'Les équipes qui respectent un ordre du jour rigoureux.'),
          b('Managers who ban preparatory committees in favour of quick action.', 'Les responsables qui interdisent les comités préparatoires.'),
        ],
        {
          timer: 45,
          explain: b('Fake imperatives ("Ne fixez jamais d’ordre du jour", "créer un sous-comité… de la prochaine réunion préparatoire") parody bureaucratic meeting culture.', 'Les faux articles parodient la réunionite et la dilution de responsabilité dans les comités.'),
        },
      ),
      doc(
        DOC_BILLET_AUTODERISION,
        b('How is the tone of this autumn reading column best described?', 'Quel adjectif décrit le mieux le ton de ce billet sur la lecture automnale ?'),
        [
          b('Playful and self-deprecating about his own lack of willpower.', 'Léger et plein d’autodérision face à son propre manque de persévérance.'),
          b('Bitterly hostile toward classical literature and publishers.', 'Féroce envers la littérature classique et les maisons d’édition.'),
          b('Strictly academic and devoid of personal humour.', 'Strictement universitaire et dépourvu d’humour personnel.'),
          b('Indignant against guests who inspect bookshelves.', 'Indigné contre les invités qui observent les étagères.'),
        ],
        {
          timer: 45,
          explain: b('The writer teases himself ("marque-page à la page quatorze", "érudition irréprochable" on his shelf) with warm self-irony rather than institutional bitterness.', 'L’auteur se moque gentiment de ses résolutions vite abandonnées : c’est de l’autodérision, non une satire agressive.'),
        },
      ),
      mc(
        P.best,
        [
          b('He is using playful parody to expose bureaucratic paralysis without advocating it literally.', 'Il recourt à la parodie pour dénoncer l’immobilisme administratif sans y adhérer littéralement.'),
          b('He offers serious HR advice to improve team productivity.', 'Il donne un conseil sérieux de gestion pour accroître la productivité.'),
          b('He regrets that agendas are too long in most companies.', 'Il déplore que les ordres du jour soient trop détaillés.'),
          b('He praises sub-committees as the fastest way to decide.', 'Il recommande les sous-comités comme méthode la plus rapide.'),
        ],
        {
          fr: 'Dans l’extrait satirique « Bréviaire de la réunion improductive », pourquoi l’auteur écrit-il à l’impératif (« Ne fixez jamais… réclamez aussitôt… ») ?',
          explain: b('Adopting the voice of an absurd rulebook is classic pastiche: prescribing the exact dysfunction being criticized.', 'Écrire un faux règlement absurde est le principe même du pastiche satirique.'),
        },
      ),
      sort(
        b('Match each excerpt with its exact register / tone: Caustic satire, Self-deprecation, or Neutral report.', 'Classez chaque phrase selon son ton : Satire caustique, Autodérision ou Constat neutre.'),
        [b('Caustic institutional satire', 'Satire caustique'), b('Gentle self-deprecation', 'Autodérision'), b('Neutral report', 'Constat neutre')],
        [
          ['J’ai encore couru cinq cents mètres avant de négocier la paix avec mon canapé.', 1],
          ['Le ministère répond à la pénurie par une brillante campagne d’affichage.', 0],
          ['La fréquentation des musées municipaux a progressé de quatre pour cent en mai.', 2],
          ['Nos réunions produisent surtout des comptes rendus expliquant la réunion suivante.', 0],
          ['Mon vélo neuf brille dans le couloir en attendant que je trouve le courage de pédaler.', 1],
        ],
      ),
      dict(
        'Le pastiche imite les codes d’un texte sérieux pour en souligner l’absurdité.',
        {
          voice: 'm',
          hint: b('Notice "codes d’un texte sérieux" and "l’absurdité".', 'Attention à « codes d’un texte sérieux » et « l’absurdité ».'),
        },
      ),
      gap(
        P.completeText,
        'Loin d’un ton ___, l’auteur pratique une ___ souriante sur ses résolutions, là où le pastiche adopte un trait plus ___ envers la bureaucratie.',
        [['neutre'], ['autodérision'], ['caustique']],
        {
          choices: [
            ['neutre', 'lyrique', 'admirable'],
            ['autodérision', 'polémique', 'sympathie'],
            ['caustique', 'badin', 'naïf'],
          ],
          explain: b('Neutre (neutral), autodérision (self-mockery), caustique (biting/caustic).', 'Opposition entre ton neutre, autodérision souriante et trait caustique.'),
        },
      ),
      ord(
        P.order,
        'Ce faux guide administratif tourne en dérision le jargon des réunions.',
        {
          tr: b('This mock administrative guide ridicules meeting jargon.', 'Ce faux guide administratif tourne en dérision le jargon des réunions.'),
          extra: ['valide'],
          explain: b('Ce faux guide administratif + tourne en dérision + le jargon des réunions.', 'Locution verbale clé : « tourner quelque chose en dérision ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['caustique / mordant', b('biting / incisively mocking', 'piquant et vivement critique')],
          ['l’autodérision (f.)', b('humorous self-mockery', 'moquerie souriante envers soi-même')],
          ['désabusé', b('disillusioned / cynical from weariness', 'lassé et revenu des illusions')],
          ['le pastiche', b('stylistic parody imitating a genre', 'imitation parodique d’un style officiel')],
        ],
      ),
      conj(
        'sous-entendre',
        b('Present tense (implying subtext in C1 analysis)', 'Présent (sous-entendre un sens caché)'),
        [
          ['je', 'sous-entends'],
          ['tu', 'sous-entends'],
          ['il / elle', 'sous-entend'],
          ['nous', 'sous-entendons'],
          ['vous', 'sous-entendez'],
          ['ils / elles', 'sous-entendent'],
        ],
        {
          given: [0, 3],
          explain: b('Follows entendre with hyphen: je sous-entends, il sous-entend, nous sous-entendons, ils sous-entendent.', 'Suit la conjugaison d’entendre avec trait d’union : il sous-entend (sans t final).'),
        },
      ),
      say(
        'Ce pastiche ne donne pas de véritable conseil ; il tourne en dérision la lourdeur administrative.',
        b('This parody gives no real advice; it mocks bureaucratic heaviness.', 'Ce pastiche ne donne pas de véritable conseil ; il tourne en dérision la lourdeur administrative.'),
        { tip: b('Deliver "ne donne pas de véritable conseil" crisply and emphasize "tourne en dérision".', 'Appuyez nettement la négation puis l’expression « tourne en dérision ».'), },
      ),
    ],
    [
      b('Distinguish who is mocked: oneself (autodérision, light tone) vs an institution or system (satire caustique).', 'Distinguez la cible : soi-même (autodérision légère) ou une institution (satire caustique).'),
      b('Pastiche imitates official codes (articles, memos, decrees) to expose empty jargon from within.', 'Le pastiche imite les codes officiels (articles, notes, décrets) pour en révéler le vide.'),
      b('Learn TEF tone vocabulary: caustique, badin, désabusé, polémique, complaisant, objectif.', 'Maîtrisez les adjectifs de ton : caustique, badin, désabusé, polémique, complaisant, objectif.'),
    ],
    [
      ['le pastiche', b('parodic imitation of a style', 'imitation satirique d’un genre ou d’un style')],
      ['l’autodérision (f.)', b('self-deprecation', 'humour dirigé contre ses propres travers')],
      ['caustique', b('biting / scathing', 'mordant, incisif')],
      ['tourner en dérision', b('to mock / hold up to ridicule', 'ridiculiser par l’humour ou la satire')],
      ['désabusé', b('disillusioned', 'revenu de ses illusions, sceptique')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-ce-16-l5-devoir-note-tef', 'tef26-ce-16-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Irony & Polemics', 'Devoir noté type TEF : ironie et presse polémique'),
    b('Complete a timed TEF C1 reading assignment across satirical columns, open letters, essays, and a multi-paragraph capstone.', 'Réussir un devoir noté chronométré C1 sur chroniques satiriques, lettres ouvertes, essais et synthèse finale.'),
    [
      b('Resolve 8 timed C1 irony, scare-quote, and polemical-tone items with zero literal mistakes', 'Résoudre 8 questions chronométrées C1 sans tomber dans le piège de la lecture littérale'),
      b('Handle mixed register and multi-paragraph argumentation within 60 seconds per item', 'Analyser mélanges de registres et tribunes longues en 60 secondes par question'),
      b('Identify subtle transitions from ironic opening to direct thesis in a capstone press chronicle', 'Repérer la bascule d’une ouverture ironique vers une critique directe dans le texte de synthèse'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: C1 Irony, Satire & Polemics', 'Devoir noté type TEF : ironie, satire et presse polémique C1'),
        b(
          '**TEF C1 Assignment Rules**: Treat each extract as a high-band item from the 40-question TEF CE (60 min total, zero penalty for wrong answers). Read the **question first**, check **scare quotes**, **praise-vs-reality clashes**, and **rhetorical questions**, then eliminate any literal distractor.',
          '**Consignes du devoir TEF C1** : traitez chaque extrait comme un item avancé des 40 questions du TEF CE (60 min au total, aucun point négatif). Lisez la **question d’abord**, repérez **guillemets**, **contrastes éloge/réalité** et **questions rhétoriques**, puis écartez tout sens littéral.',
        ),
      ),
      doc(
        DOC_EXAM_VELO,
        b('What criticism underlies the columnist’s phrase « une audace sémantique »?', 'Quelle critique se cache derrière l’expression « une audace sémantique » ?'),
        [
          b('The city claims to expand safe cycling lanes merely by painting lines on dangerous truck routes.', 'La ville prétend agrandir son réseau sécurisé en traçant de simples traits blancs sur des axes dangereux.'),
          b('Municipal painters used durable reflective paint along every heavy-truck boulevard.', 'Les services ont utilisé une peinture particulièrement résistante sur tout le boulevard.'),
          b('Cyclists’ shoulders are well protected by the new city statistics.', 'Les statistiques municipales protègent efficacement les cyclistes sur la chaussée.'),
          b('Heavy trucks have been banned from boulevards with white painted lanes.', 'Les poids lourds sont désormais interdits sur les boulevards dotés de lignes blanches.'),
        ],
        {
          timer: 45,
          explain: b('"Coup de pinceau blanc" vs "axe sécurisé" exposes cosmetic relabelling that embellishes statistics rather than protecting cyclists.', 'L’article dénonce une annonce purement verbale (peinture sur axe à poids lourds) qui flatte les chiffres sans sécuriser.'),
        },
      ),
      doc(
        DOC_EXAM_CULTURE,
        b('How does the editorialist view the phrase « rationalisation agile »?', 'Comment l’éditorialiste juge-t-il l’expression « rationalisation agile » ?'),
        [
          b('As euphemistic bureaucratic jargon disguising painful cuts to library hours.', 'Comme un jargon technocratique destiné à masquer une réduction d’accès aux bibliothèques.'),
          b('As an inspiring poetic slogan welcomed enthusiastically by young evening readers.', 'Comme un slogan poétique salué avec enthousiasme par les jeunes lecteurs du soir.'),
          b('As an effective innovation that expands library budgets by thirty percent.', 'Comme une innovation qui augmente de trente pour cent le budget des bibliothèques.'),
          b('As proof that library directors prefer agile project management over books.', 'Comme la preuve que les directeurs préfèrent la gestion agile aux livres.'),
        ],
        {
          timer: 45,
          explain: b('"Parle pudiquement", quotation marks, and "goûteront modérément la poésie de ce vocabulaire" expose hollow budget euphemism.', '« Pudiquement », les guillemets et la litote « goûteront modérément » dénoncent un euphémisme budgétaire.'),
        },
      ),
      doc(
        DOC_EXAM_FESTIVAL,
        b('Why do the residents thank the festival organizers for the foam earplugs?', 'Pourquoi les riverains remercient-ils les organisateurs pour les bouchons en mousse ?'),
        [
          b('They sarcastically denounce a derisory gesture that ignores repeated nighttime noise violations.', 'Ils dénoncent avec sarcasme un geste dérisoire face au non-respect répété de l’arrêté sur le bruit.'),
          b('They were genuinely touched by this thoughtful proof of attentive neighbourly dialogue.', 'Ils ont été touchés par cette attention délicate preuve d’un dialogue responsable.'),
          b('They wish the festival lasted until four in the morning next year.', 'Ils souhaitent que le festival dure jusqu’à quatre heures du matin l’an prochain.'),
          b('They had trouble finding earplugs in local pharmacies during the festival.', 'Ils peinaient à trouver des bouchons d’oreilles en pharmacie pendant le festival.'),
        ],
        {
          timer: 45,
          explain: b('Thumping bass until 3 a.m. violating a bylaw ("malgré l’arrêté") + two foam plugs = biting antiphrasis on "dialogue attentif".', 'Remercier pour deux bouchons après quatre nuits hors la loi relève d’une antiphrase mordante.'),
        },
      ),
      doc(
        DOC_EXAM_NUMERIQUE,
        b('What paradox is satirized in this essay extract about the « simplified » counter?', 'Quel paradoxe cet extrait d’essai raille-t-il au sujet du « guichet simplifié » ?'),
        [
          b('Digitalization replaced physical queues with an equally exhausting maze of passwords and automated loops.', 'La dématérialisation a remplacé la file d’attente par un parcours numérique tout aussi complexe et circulaire.'),
          b('Citizens now finish any administrative step in ten seconds using a single fingerprint.', 'Les citoyens terminent désormais toute démarche en dix secondes par empreinte.'),
          b('Postal codes arrive faster than SMS validation codes.', 'Les courriers postaux arrivent plus vite que les validations biométriques.'),
          b('Phone advisors solve password problems immediately without using online FAQs.', 'Les conseillers téléphoniques résolvent aussitôt les blocages sans renvoyer au site.'),
        ],
        {
          timer: 50,
          explain: b('"Simplifié" contrasts sharply with three passwords + biometric app + 10-day postal code + FAQ loop.', 'La promesse de simplification contraste avec l’empilement absurde des étapes et le renvoi final à la FAQ.'),
        },
      ),
      dict(
        'Derrière ces guillemets flatteurs se cache une critique particulièrement caustique.',
        {
          voice: 'f',
          hint: b('Watch subject-verb inversion "se cache une critique".', 'Attention à l’inversion « se cache une critique ».'),
        },
      ),
      gap(
        P.completeText,
        'Ce chroniqueur ___ l’innovation là où il dénonce un vernis ___ : sa prose ___ manie à la fois l’antiphrase et le pastiche.',
        [['feint'], ['sémantique'], ['caustique']],
        {
          choices: [
            ['feint', 'réfute', 'renonce'],
            ['sémantique', 'physique', 'innocent'],
            ['caustique', 'neutre', 'hésitante'],
          ],
          explain: b('Feindre (feign/pretend), vernis sémantique (cosmetic wording), prose caustique (biting prose).', 'Feindre l’admiration, vernis sémantique, prose caustique.'),
        },
      ),
      ord(
        P.order,
        'Les guillemets signalent souvent une nette réserve derrière l’apparente courtoisie.',
        {
          tr: b('Quotation marks often signal sharp reservation behind apparent politeness.', 'Les guillemets signalent souvent une nette réserve derrière l’apparente courtoisie.'),
          extra: ['toujours'],
          explain: b('Les guillemets signalent souvent + une nette réserve + derrière l’apparente courtoisie.', 'Accord de « signalent » au pluriel et place de l’adverbe « souvent ».'),
        },
      ),
      conj(
        'dénoncer',
        b('Present tense (remember cedilla ç before o!)', 'Présent (attention à la cédille devant o)'),
        [
          ['je', 'dénonce'],
          ['tu', 'dénonces'],
          ['il / elle', 'dénonce'],
          ['nous', 'dénonçons'],
          ['vous', 'dénoncez'],
          ['ils / elles', 'dénoncent'],
        ],
        {
          given: [0, 5],
          explain: b('Nous dénonçons takes a cedilla (ç) before -ons to keep the soft /s/ sound.', 'À la 1re personne du pluriel, le c prend une cédille : nous dénonçons.'),
        },
      ),
      doc(
        DOC_EXAM_CAPSTONE,
        b('Capstone synthesis: How does the columnist shift tone across these two paragraphs to judge airline carbon-offset clicks?', 'Synthèse : comment le chroniqueur fait-il évoluer son ton sur ces deux paragraphes pour juger la compensation carbone ?'),
        [
          b('He opens with ironic reassurance (« bonne nouvelle ») before citing sceptical researchers and indicting cosmetic « window-dressing » ecology.', 'Il ouvre par une fausse bonne nouvelle ironique avant de relayer le doute scientifique et condamner une écologie de façade.'),
          b('He starts sceptical and ends by enthusiastically recommending the airline offset option for hurried travellers.', 'Il commence sceptique puis recommande vivement l’option « vol neutre » aux voyageurs pressés.'),
          b('He proves mathematically that planting saplings neutralizes transatlantic kerosene within seven hours.', 'Il prouve que planter des arbres compense le kérosène transatlantique en sept heures.'),
          b('He blames climate researchers for ruining passengers’ holiday mood with inaccurate tree counts.', 'Il reproche aux chercheurs de gâcher les vacances des passagers par des calculs faux.'),
        ],
        {
          timer: 60,
          explain: b('Paragraph 1 uses mock praise ("Bonne nouvelle pour nos consciences pressées", "prix d’un sandwich"); Paragraph 2 pivots via "chercheurs grincheux" (ironic label for valid science) to a direct indictment of "l’écologie de vitrine".', 'Le premier paragraphe pratique l’antiphrase (« bonne nouvelle ») ; le second conclut fermement sur l’imposture de « l’écologie de vitrine ».'),
        },
      ),
    ],
    [
      b('In C1 satire, track BOTH paragraphs: an ironic opening often pivots to an explicit verdict at the end.', 'Dans une chronique C1, suivez la progression : l’ouverture ironique débouche souvent sur un verdict final net.'),
      b('Watch mock labels like « chercheurs grincheux »: the writer actually sides with those researchers.', 'Repérez les étiquettes feintes (« chercheurs grincheux ») : l’auteur soutient en réalité leur constat.'),
      b('Cross-check tone (caustique, badin, désabusé) alongside target (jargon, inaction, hypocrisy) before choosing.', 'Croisez toujours le ton exact et la cible réelle avant de valider votre réponse au TEF.'),
    ],
    [
      ['une audace sémantique', b('bold verbal spin / relabelling', 'tour de passe-passe verbal')],
      ['pudiquement', b('demurely / euphemistically', 'avec une réserve feinte pour adoucir un fait dur')],
      ['dématérialisé', b('digitized / moved online', 'transféré sur support numérique')],
      ['l’écologie de vitrine (f.)', b('cosmetic greenwashing', 'écologie d’apparence sans effet réel')],
      ['gageons que', b('let us wager that (ironic)', 'parions sans grand risque que')],
    ],
  ),
];

export default lessons;
