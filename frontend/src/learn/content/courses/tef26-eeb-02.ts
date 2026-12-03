import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'School smartphone bans, youth screen time, and classroom tablets are among the most frequent TEF Section B prompts at B1-B2. This course builds your exact French school-and-tech vocabulary without Anglicisms, trains concrete school and family vignettes, and guides you through two complete 205-260 word reader letters.',
    'L’interdiction du téléphone portable à l’école, les écrans chez les jeunes et les tablettes en classe figurent parmi les sujets les plus fréquents de la section B du TEF. Ce cours construit un lexique juste sans anglicismes, entraîne à rédiger des scènes scolaires réalistes et vous guide dans deux lettres complètes de 205 à 260 mots.',
  ),
  outcomes: [
    b('Replace awkward Anglicisms with idiomatic French education and digital vocabulary', 'Remplacer les anglicismes fréquents par le lexique scolaire et numérique juste'),
    b('Turn broad claims about screens into vivid, concrete classroom and family examples', 'Transformer des idées générales sur les écrans en exemples scolaires et familiaux précis'),
    b('Address parent-safety and digital-literacy objections calmly with practical school solutions', 'Répondre calmement aux objections sur la sécurité des parents et le numérique éducatif'),
    b('Write full 205-260 word reader letters on smartphone bans and school tablets', 'Rédiger deux lettres complètes de 205 à 260 mots sur les portables et les tablettes à l’école'),
  ],
};

const PROMPT_PHONES: Doc = {
  look: 'article',
  title: b('Courrier des lecteurs - Vie scolaire', 'Courrier des lecteurs - Vie scolaire'),
  text: 'Extrait d’un article récent : « Pour rétablir la concentration des élèves et stopper la cyberintimidation, les écoles secondaires devraient interdire complètement le téléphone portable dans l’établissement, y compris pendant les pauses et le déjeuner. »\nÉcrivez au journal pour exprimer et justifier votre position (200 mots minimum, trois arguments et une réfutation).',
};

const PROMPT_TABLETS: Doc = {
  look: 'article',
  title: b('Courrier des lecteurs - Éducation et numérique', 'Courrier des lecteurs - Éducation et numérique'),
  text: 'Extrait d’un article récent : « Pour alléger les cartables et moderniser la pédagogie, le ministère devrait remplacer tous les manuels scolaires papier par des tablettes individuelles dès l’école primaire. »\nÉcrivez au journal pour défendre votre avis (200 mots minimum, trois arguments et une concession).',
};

const C = 'tef26-eeb-02';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eeb-02-l1-phones-school-vocabulary', 'tef26-eeb-02-l1-telephones-et-lexique'],
    b('School & screen vocabulary without Anglicisms', 'Écrans à l’école : lexique sans anglicismes'),
    b('Master natural French school-and-screen terms and launch a focused B1 reader letter.', 'Maîtriser le vocabulaire scolaire et numérique français sans anglicismes et lancer une lettre B1 nette.'),
    [
      b('Swap English traps ("bullying", "texting", "laptop") for exact French school terms', 'Remplacer les calques de l’anglais par les termes scolaires français exacts'),
      b('Map three distinct angles on school phone bans (learning, social climate, mental health)', 'Définir trois angles complémentaires : concentration, climat scolaire et santé mentale'),
      b('Open a Section B letter clearly without copying the newspaper excerpt', 'Ouvrir une lettre de section B avec netteté sans recopier l’article'),
    ],
    12,
    [
      exam(
        b('Why education & screen topics dominate B1-B2 TEF prompts', 'Pourquoi l’école et les écrans dominent la section B'),
        b(
          'Education and screen debates appear constantly in TEF Section B because every candidate can draw on everyday scenes. Examiners check two things immediately: **idiomatic French terms** (no *bullying*, *scroll*, or *focus* in English) and **three clearly separated arguments** rather than repeating *"les écrans sont mauvais"* three times.',
          'Les débats sur l’école et les écrans reviennent très souvent en section B du TEF car chacun peut citer des scènes vécues. Le jury vérifie d’abord deux points : **un lexique français exact** (sans calques anglais) et **trois arguments vraiment distincts** au lieu de répéter trois fois *« les écrans sont mauvais »*.',
        ),
      ),
      card(
        b('French school & digital words: Canada vs France', 'Lexique scolaire et numérique : Canada et France'),
        b(
          'Both Canadian and European French are accepted at the TEF as long as your **register stays formal and consistent**:\n• *un téléphone portable* (FR) / *un téléphone cellulaire* (QC)\n• *la cyberintimidation* (QC) / *le cyberharcèlement* (FR)\n• *un élève du secondaire* (QC) / *un collégien ou lycéen* (FR)\n• *la cour de récréation* (schoolyard), *un casier* (locker), *un manuel papier* (paper textbook).',
          'Le français canadien comme le français européen sont pleinement acceptés au TEF si votre **registre reste formel et cohérent** :\n• *un téléphone portable* (FR) / *un téléphone cellulaire* (QC)\n• *la cyberintimidation* (QC) / *le cyberharcèlement* (FR)\n• *un élève du secondaire* (QC) / *un collégien ou lycéen* (FR)\n• *la cour de récréation*, *un casier*, *un manuel papier*.',
        ),
      ),
      flash(
        b('Essential B1 school & screen vocabulary', 'Vocabulaire essentiel : école et écrans B1'),
        [
          ['la concentration en classe', b('focus / attention in class', 'capacité à suivre le cours sans distraction')],
          ['le climat scolaire', b('school atmosphere / climate', 'qualité des relations entre élèves et enseignants')],
          ['la cyberintimidation', b('cyberbullying', 'moqueries ou menaces répétées en ligne')],
          ['une pochette verrouillée', b('a locked phone pouch', 'étui fermé empêchant d’utiliser le téléphone')],
          ['les notifications permanentes', b('constant alerts / notifications', 'messages qui interrompent sans cesse l’attention')],
          ['le secrétariat scolaire', b('school office / administration desk', 'bureau d’accueil joignable par les parents')],
        ],
      ),
      doc(
        PROMPT_PHONES,
        b('Which opening states a nuanced B1 position clearly without copying the prompt?', 'Quelle ouverture formule clairement une position nuancée sans recopier le sujet ?'),
        [
          b('Madame, Monsieur, Votre récent dossier sur le retrait des téléphones pendant toute la journée scolaire aborde un enjeu essentiel. À mon avis, cette pause numérique complète mérite d’être instaurée, à condition de rassurer les parents.', 'Madame, Monsieur, Votre récent dossier sur le retrait des téléphones pendant toute la journée scolaire aborde un enjeu essentiel. À mon avis, cette pause numérique complète mérite d’être instaurée, à condition de rassurer les parents.'),
          b('Madame, Monsieur, Pour rétablir la concentration des élèves et stopper la cyberintimidation, les écoles devraient interdire le téléphone même aux pauses et au déjeuner.', 'Madame, Monsieur, Pour rétablir la concentration des élèves et stopper la cyberintimidation, les écoles devraient interdire le téléphone même aux pauses et au déjeuner.'),
          b('Bonjour, les ados scrollent trop sur TikTok au lycée, c’est vraiment dommage pour leur focus.', 'Bonjour, les ados scrollent trop sur TikTok au lycée, c’est vraiment dommage pour leur focus.'),
          b('Depuis toujours, l’école est importante et la technologie change beaucoup le monde moderne.', 'Depuis toujours, l’école est importante et la technologie change beaucoup le monde moderne.'),
        ],
        {
          explain: b('Formal salutation, paraphrased topic ("retrait des téléphones", "pause numérique"), and clear conditional stance.', 'Appel formel, reformulation du thème (« pause numérique ») et thèse claire avec condition.'),
        },
      ),
      pairs(
        P.match,
        [
          ['décrocher des écrans', b('to unplug from screens', 'faire une pause loin du téléphone')],
          ['échanger face à face', b('to talk in person', 'discuter directement sans écran entre soi')],
          ['alléger le cartable', b('to lighten the schoolbag', 'réduire le poids du sac d’école')],
          ['une ligne directe', b('a direct phone line', 'numéro permettant de joindre le bureau rapidement')],
        ],
      ),
      sort(
        b('Sort each argument into Classroom Learning, School Climate, or Mental Health.', 'Classez chaque idée : apprentissage en classe, climat scolaire ou santé mentale.'),
        [b('Classroom learning', 'Apprentissage en classe'), b('School climate', 'Climat scolaire'), b('Mental health', 'Santé mentale')],
        [
          ['Sans vibrations dans la poche, les élèves suivent plus facilement les exercices complexes.', 0],
          ['Dans la cour, les adolescents discutent en groupe au lieu de filmer leurs camarades à leur insu.', 1],
          ['Passer sept heures sans réseau social réduit l’anxiété liée aux notifications permanentes.', 2],
          ['Moins de moqueries filmées dans les couloirs apaise les tensions entre classes.', 1],
          ['L’attention soutenue durant les travaux écrits progresse dès la première semaine.', 0],
        ],
      ),
      gap(
        P.completeText,
        'D’abord, cette règle favorise directement la ___ en classe. Lorsque chaque élève range son ___ dans un casier ou une pochette le matin, le cours avance sans ___ sonore ni regard caché sous la table.',
        [['concentration'], ['appareil'], ['interruption']],
        {
          choices: [
            ['concentration', 'récréation', 'note'],
            ['appareil', 'manuel', 'cartable'],
            ['interruption', 'vacance', 'écriture'],
          ],
          explain: b('la concentration en classe; range son appareil = puts away their device; sans interruption sonore = without sound interruptions.', 'Concentration en classe, ranger son appareil, sans interruption sonore.'),
        },
      ),
      ord(
        P.order,
        'Sans écrans dans la cour, les adolescents discutent davantage entre eux.',
        {
          tr: b('Without screens in the yard, teenagers talk more with one another.', 'Sans écrans dans la cour, les adolescents discutent davantage entre eux.'),
          extra: ['jamais'],
          explain: b('Sans écrans dans la cour, + les adolescents discutent davantage entre eux.', 'Phrase concise illustrant le bénéfice social pendant les pauses.'),
        },
      ),
      conj(
        'interdire',
        b('Present tense (school rules & regulations)', 'Présent (règlements scolaires)'),
        [
          ['j’', 'interdis'],
          ['tu', 'interdis'],
          ['il / elle', 'interdit'],
          ['nous', 'interdisons'],
          ['vous', 'interdisez'],
          ['ils / elles', 'interdisent'],
        ],
        {
          given: [0, 3],
          explain: b('Careful: like dire except for vous (vous interdisez, not *interdites) and nous interdisons.', 'Attention : vous interdisez (et non *interdites) et ils interdisent (un seul « s »).'),
        },
      ),
      mc(
        P.word,
        [
          b('le cyberharcèlement / la cyberintimidation', 'le cyberharcèlement / la cyberintimidation'),
          b('le cyber-bullying', 'le cyber-bullying'),
          b('le bad buzz sur Internet', 'le bad buzz sur Internet'),
          b('le focus négatif', 'le focus négatif'),
        ],
        {
          fr: 'Quel terme convient en registre formel pour désigner les moqueries répétées en ligne ?',
          explain: b('Both le cyberharcèlement (FR) and la cyberintimidation (QC) are standard formal French.', '« Cyberharcèlement » (FR) et « cyberintimidation » (QC) sont tous deux corrects et formels.'),
        },
      ),
    ],
    [
      b('Use standard French school-and-tech terms (appareil, cyberintimidation, concentration, casier) instead of English loans.', 'Employez des termes français exacts (appareil, cyberintimidation, casier) sans calques anglais.'),
      b('Separate screen arguments cleanly into three pillars: classroom focus, social climate, and mental well-being.', 'Séparez vos arguments en trois axes distincts : attention en classe, climat scolaire et santé mentale.'),
      b('Paraphrase the debate as "une pause numérique" or "le retrait des téléphones" instead of copying the prompt.', 'Reformulez le sujet (« pause numérique », « retrait des appareils ») au lieu de le recopier.'),
    ],
    [
      ['un appareil', b('a device', 'téléphone ou objet électronique')],
      ['la cour de récréation', b('schoolyard', 'espace extérieur des pauses scolaires')],
      ['à leur insu', b('without their knowledge', 'sans qu’ils le sachent')],
      ['apaiser les tensions', b('to ease tensions', 'rendre le climat plus calme')],
      ['une coupure numérique', b('a digital break / switch-off', 'période sans accès aux écrans')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eeb-02-l2-building-concrete-examples', 'tef26-eeb-02-l2-exemples-scolaires-concrets'],
    b('Concrete school & family vignettes', 'Exemples scolaires et familiaux concrets'),
    b('Replace thin generalities with vivid 2-sentence school and home vignettes that persuade examiners.', 'Remplacer les idées vagues par des scènes concrètes d’école et de famille qui convainquent le jury.'),
    [
      b('Convert generic screen claims into specific classroom, yard, or homework scenes', 'Transformer une remarque vague sur les écrans en scène précise de classe ou de maison'),
      b('Link causes and consequences clearly using faute de, dès que, and afin de', 'Enchaîner causes et effets avec faute de, dès que et afin de'),
      b('Avoid sweeping exaggerations like "tous les jeunes deviennent stupides à cause du portable"', 'Éviter les exagérations caricaturales qui nuisent à la crédibilité B1+'),
    ],
    12,
    [
      tip(
        b('Concrete beats dramatic every time', 'Le concret l’emporte toujours sur l’exagération'),
        b(
          'Examiners downgrade dramatic exaggerations like *« Les téléphones détruisent le cerveau de toute la jeunesse ! »*. Instead, describe **one ordinary, believable scene**:\n• *« Dans le lycée de ma fille à Sherbrooke, chaque élève glisse son appareil dans une pochette verrouillée à 8 h ; depuis, les cours de sciences avancent sans sonneries ni messages cachés. »*\nSpecificity sounds mature, authentic, and naturally adds 25-35 high-value words.',
          'Le jury pénalise les exagérations du type *« Le téléphone détruit le cerveau de toute la jeunesse ! »*. Décrivez plutôt **une scène ordinaire et crédible** :\n• *« Dans l’école de ma fille à Sherbrooke, chaque élève range son appareil dans une pochette verrouillée à 8 h ; depuis, les cours avancent sans sonneries ni distractions. »*\nCe ton réaliste paraît juste et ajoute 25 à 35 mots utiles.',
        ),
      ),
      trap(
        b('Three exaggeration traps to avoid in Section B', 'Trois excès à éviter en section B'),
        b(
          '1. **Absolutes**: *toujours, jamais, tous les jeunes, personne ne lit plus* -> replace with *de nombreux élèves, souvent, parfois*.\n2. **Invented statistics**: *« 98 % des adolescents ratent leurs examens »* -> avoid fake percentages; cite ordinary observations instead.\n3. **Blaming parents rudely**: keep a respectful civic tone toward families and teachers.',
          '1. **Les généralisations absolues** : *toujours, jamais, tous les jeunes* -> préférez *de nombreux élèves, souvent, chez certains jeunes*.\n2. **Les faux pourcentages** : *« 98 % des jeunes échouent »* -> évitez d’inventer des statistiques ; citez des constats concrets.\n3. **Les jugements secs sur les parents** : gardez un ton respectueux envers familles et enseignants.',
        ),
      ),
      flash(
        b('Nuance & cause-effect tools B1+', 'Outils de nuance et cause-effet B1+'),
        [
          ['de nombreux adolescents', b('many teenagers', 'plus nuancé que « tous les jeunes »')],
          ['depuis l’instauration de…', b('since the introduction of…', 'montre un résultat concret observé')],
          ['au lieu de + infinitif', b('instead of + -ing', 'oppose deux comportements concrets')],
          ['ce qui a réduit…', b('which has reduced…', 'relie l’action à son effet positif')],
          ['l’anxiété liée à…', b('anxiety linked to…', 'formule précise et mesurée')],
        ],
      ),
      mc(
        P.best,
        [
          'Dans la classe de mon fils à Ottawa, les élèves mémorisent mieux les leçons lorsqu’ils annotent un manuel papier sans alertes ni fenêtres ouvertes.',
          'Selon une étude de 2026, exactement 94,7 % des jeunes deviennent aveugles à cause des tablettes scolaires.',
          'Aujourd’hui, aucun enfant au monde ne sait lire un vrai livre parce que les écrans contrôlent leur esprit.',
          'Les professeurs sont trop paresseux pour surveiller les téléphones pendant la récréation.',
        ],
        {
          fr: 'Quel exemple appuie un argument sur le papier et les écrans avec un ton crédible ?',
          explain: b('Grounded personal observation, specific action (annotating without alerts), and respectful register.', 'Constat réaliste, geste concret (annoter sans alertes) et ton respectueux sans statistique inventée.'),
        },
      ),
      sort(
        b('Sort each phrasing into Measured & Credible or Exaggerated / Unsupported.', 'Classez chaque phrase : mesurée et crédible ou exagérée / invérifiable.'),
        [b('Measured & credible', 'Mesurée et crédible'), b('Exaggerated / unsupported', 'Exagérée / invérifiable')],
        [
          ['De nombreux collégiens vérifient leurs messages tard le soir, ce qui nuit à leur sommeil.', 0],
          ['Cent pour cent des adolescents passent douze heures par jour sur leur téléphone.', 1],
          ['Sans téléphone pendant la pause de midi, les élèves participent plus volontiers aux jeux collectifs.', 0],
          ['Les réseaux sociaux ont complètement détruit la parole humaine partout sur terre.', 1],
          ['Certains enseignants observent une baisse de l’attention dès qu’un élève garde son écran allumé.', 0],
        ],
      ),
      gap(
        P.completeText,
        'Sans écrans dans la cour, les adolescents ___ davantage face à face au lieu de ___ leurs camarades ou de publier des ___ en ligne.',
        [['discutent'], ['filmer'], ['moqueries']],
        {
          choices: [
            ['discutent', 'dorment', 'achètent'],
            ['filmer', 'filmé', 'filment'],
            ['moqueries', 'cahiers', 'bureaux'],
          ],
          explain: b('les adolescents discutent = plural present; au lieu de + infinitive filmer; des moqueries en ligne = online teasing/mockery.', 'Les adolescents discutent ; au lieu de + infinitif filmer ; des moqueries en ligne.'),
        },
      ),
      ord(
        P.order,
        'Éloigner les réseaux sociaux réduit nettement la fatigue mentale des élèves.',
        {
          tr: b('Keeping social media away clearly reduces students’ mental fatigue.', 'Éloigner les réseaux sociaux réduit nettement la fatigue mentale des élèves.'),
          extra: ['toutefois'],
          explain: b('Infinitive subject (Éloigner les réseaux sociaux) + verb (réduit nettement) + object.', 'Un sujet à l’infinitif donne de l’élégance à votre troisième argument.'),
        },
      ),
      conj(
        'apprendre',
        b('Present tense (school learning processes)', 'Présent (processus d’apprentissage)'),
        [
          ['j’', 'apprends'],
          ['tu', 'apprends'],
          ['il / elle', 'apprend'],
          ['nous', 'apprenons'],
          ['vous', 'apprenez'],
          ['ils / elles', 'apprennent'],
        ],
        {
          given: [0, 3],
          explain: b('Apprendre drops the d in plural (nous apprenons, vous apprenez) and doubles n before mute e (ils apprennent).', 'Au pluriel, apprendre perd le « d » (apprenons, apprenez) et prend « nn » avec ils/elles (apprennent).'),
        },
      ),
      pairs(
        P.match,
        [
          ['annoter une page', b('to write notes on a page', 'ajouter des remarques au crayon sur le texte')],
          ['une alerte permanente', b('a constant notification', 'signal sonore ou visuel répété')],
          ['un climat serein', b('a calm atmosphere', 'ambiance paisible propice au travail')],
          ['préserver la vue', b('to protect eyesight', 'éviter la fatigue des yeux')],
        ],
      ),
      mc(
        P.complete,
        [
          'ce qui permet',
          'ce qui permettent',
          'ce qui permets',
          'ce que permet',
        ],
        {
          fr: 'Chaque élève range son téléphone le matin, ___ aux cours de démarrer sans distraction.',
          explain: b('ce qui (subject of verb) always takes a 3rd-person singular verb: ce qui permet.', '« ce qui » suivi d’un fait global s’accorde toujours au singulier : ce qui permet.'),
        },
      ),
    ],
    [
      b('Replace "tous les jeunes" and fake percentages with realistic scenes from a school or household.', 'Remplacez « tous les jeunes » et les faux chiffres par une scène vécue crédible.'),
      b('Use "au lieu de + infinitif" and "ce qui + verbe au singulier" to contrast behaviours cleanly.', 'Employez « au lieu de + infinitif » et « ce qui + verbe au singulier » pour montrer des effets clairs.'),
      b('Keep your tone respectful toward parents, teachers, and students alike.', 'Gardez un ton constructif envers les parents, les enseignants et les élèves.'),
    ],
    [
      ['annoter', b('to annotate / mark up', 'écrire des notes dans la marge')],
      ['la fatigue mentale', b('mental fatigue', 'épuisement de l’attention')],
      ['le climat serein', b('peaceful environment', 'atmosphère calme sans conflit')],
      ['au lieu de', b('instead of', 'à la place de faire autre chose')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eeb-02-l3-weighing-safety-pedagogy', 'tef26-eeb-02-l3-securite-et-pedagogie'],
    b('Safety, parent contact & digital literacy', 'Sécurité, contact parental et numérique'),
    b('Respond persuasively to parent-emergency worries and digital-skills arguments in your Section B rebuttal.', 'Répondre avec tact aux inquiétudes de sécurité des parents et aux arguments sur l’éducation numérique.'),
    [
      b('Refute the "parents need emergency contact" objection using existing school office channels', 'Réfuter l’argument du contact d’urgence parental grâce aux canaux du secrétariat'),
      b('Distinguish personal smartphone distraction from supervised school-owned classroom tools', 'Distinguer le téléphone personnel distrayant des outils pédagogiques encadrés par l’école'),
      b('Handle live counter-arguments calmly before drafting your Section B reader letter', 'Répondre à des objections réalistes avant de passer à la rédaction complète'),
    ],
    13,
    [
      card(
        b('Answering the two strongest counter-arguments on school tech', 'Répondre aux deux plus fortes objections sur les écrans'),
        b(
          'In school-phone and tablet prompts, two valid objections always come up:\n1. **Emergency parent contact**: *« Comment prévenir mon enfant en cas d’urgence ? »*\n   -> **Answer**: The school office phone (*le secrétariat*) handles urgent messages immediately, just as schools did reliably before smartphones.\n2. **Digital education**: *« Les jeunes doivent maîtriser l’outil numérique ! »*\n   -> **Answer**: Use **shared school-owned tablets or computer labs** during supervised lessons rather than personal phones or replacing every paper textbook.',
          'Dans les sujets sur les écrans à l’école, deux objections reviennent toujours :\n1. **Le contact en cas d’urgence** : *« Comment joindre mon enfant rapidement ? »*\n   -> **Réponse** : Le *secrétariat* transmet tout appel urgent en quelques minutes, sans perturber la classe.\n2. **L’apprentissage numérique** : *« L’école doit préparer au monde digital ! »*\n   -> **Réponse** : Des *tablettes partagées* en salle informatique suffisent sous la conduite du professeur, sans téléphone individuel ni abandon total du papier.',
        ),
      ),
      doc(
        {
          look: 'letter',
          title: b('Courrier d’un parent opposé à l’interdiction totale', 'Courrier d’un parent opposé à l’interdiction totale'),
          text: 'Certes, les élèves doivent se concentrer en cours, mais j’ai besoin que mon fils garde son téléphone allumé dans son sac au cas où son bus serait annulé ou qu’un problème familial survienne à midi.',
        },
        b('Which rebuttal validates this parent’s worry while defending the full-day phone ban?', 'Quelle réponse reconnaît l’inquiétude de ce parent tout en défendant la règle ?'),
        [
          b('Je comprends votre souci d’être joignable en cas d’imprévu ; toutefois, le secrétariat reste disponible toute la journée pour transmettre un message urgent, et les élèves récupèrent leur appareil dès la sortie pour vérifier leur trajet.', 'Je comprends votre souci d’être joignable en cas d’imprévu ; toutefois, le secrétariat reste disponible toute la journée pour transmettre un message urgent, et les élèves récupèrent leur appareil dès la sortie pour vérifier leur trajet.'),
          b('Les parents s’inquiètent vraiment pour rien, les enfants n’ont jamais de problème de bus.', 'Les parents s’inquiètent vraiment pour rien, les enfants n’ont jamais de problème de bus.'),
          b('C’est vrai, alors finalement il vaut mieux laisser tous les élèves envoyer des messages pendant le déjeuner.', 'C’est vrai, alors finalement il vaut mieux laisser tous les élèves envoyer des messages pendant le déjeuner.'),
          b('Il suffit d’interdire les bus scolaires pour que les enfants rentrent tous à pied.', 'Il suffit d’interdire les bus scolaires pour que les enfants rentrent tous à pied.'),
        ],
        {
          explain: b('Accepts the real concern (bus cancellation/family emergency), reminds them of the school office line, and notes phones are returned at dismissal.', 'Valide le besoin légitime d’être joignable, rappelle le rôle du secrétariat et la restitution à la sortie.'),
        },
      ),
      mc(
        P.best,
        [
          'Bien que la maîtrise du numérique soit indispensable aujourd’hui, elle s’acquiert mieux lors d’ateliers encadrés sur des tablettes partagées que par la possession permanente d’un écran personnel.',
          'Malgré que l’informatique soit utile, il faut détruire toutes les tablettes de toutes les écoles primaires.',
          'Parce que les enfants jouent déjà sur les consoles à la maison, l’école n’a plus rien à enseigner.',
          'Finalement, les manuels papier sont trop lourds donc seul l’écran compte dès six ans.',
        ],
        {
          fr: 'Quelle concession défend le livre papier tout en reconnaissant la place du numérique ?',
          explain: b('Bien que + subjunctive (soit) + targeted distinction between supervised shared tablets and replacing all paper books.', 'Bien que + subjonctif, puis distinction claire entre ateliers encadrés et suppression totale du papier.'),
        },
      ),
      dlg(
        b('Debating school screen rules with a sceptical parent', 'Échange avec un parent sceptique sur la règle des téléphones'),
        b('At a parent-teacher forum, you persuade a hesitant father that locked phone pouches work better than allowing phones at lunch.', 'Lors d’une réunion de parents, vous convainquez un père hésitant que la pochette verrouillée vaut mieux que les téléphones autorisés à midi.'),
        [['Parent sceptique', 'm'], ['Vous (parent déléguée)', 'f']],
        [
          [0, 'En classe, je suis d’accord : pas de téléphone. Mais pendant la pause de midi, c’est leur temps libre ! Pourquoi le leur retirer ?', 'In class I agree: no phones. But during lunch break it is their free time! Why take it away then?'],
          [1, {
            options: [
              'Je comprends cette hésitation, mais c’est précisément à midi que les photos prises sans accord et les conflits en ligne commencent. Sans écran dans la cour, les élèves retrouvent de vraies discussions.',
              'Parce que les adolescents ne méritent aucun temps libre à l’école.',
              'Tu as peut-être raison, laissons-les filmer ce qu’ils veulent à la cantine.',
            ],
            explain: b('Acknowledge the instinct about free time, then point out where cyberbullying and isolation actually happen (during unsupervised lunch breaks).', 'Reconnaissez la logique du temps libre, puis montrez que les incidents et l’isolement surviennent justement à la pause.'),
          }],
          [0, 'Mais comment savoir si ma fille a bien son cours de sport ou si son train de 16 h est annulé ?', 'But how will I know if my daughter has gym class or if her 4 p.m. train is cancelled?'],
          [1, {
            options: [
              'Le secrétariat garde une ligne directe dédiée aux urgences, et les pochettes se déverrouillent automatiquement devant la grille dès la fin des cours à 16 h.',
              'Les trains ne sont presque jamais en retard, ne vous inquiétez pas.',
              'Elle n’a qu’à acheter un deuxième téléphone caché dans son sac.',
            ],
            explain: b('Practical solution: direct office line for mid-day emergencies + automatic unlock at the exit gate.', 'Solution concrète : ligne directe au secrétariat en journée et déverrouillage à la sortie.'),
          }],
        ],
      ),
      gap(
        P.completeText,
        '___, certains parents craignent de ne pas pouvoir ___ leur enfant en cas d’imprévu. ___, le secrétariat scolaire reste joignable à tout moment par téléphone fixe.',
        [['Certes'], ['joindre'], ['Toutefois']],
        {
          choices: [
            ['Certes', 'Jamais', 'Puisque'],
            ['joindre', 'quitter', 'vendre'],
            ['Toutefois', 'Aussi', 'Donc'],
          ],
          explain: b('Certes... Toutefois... frames the concession-rebuttal; joindre quelqu’un = to reach/contact someone.', 'Certes... Toutefois... encadrent l’objection, avec le verbe précis « joindre ».'),
        },
      ),
      ord(
        P.order,
        'Des tablettes partagées suffisent pour mener des activités numériques ciblées.',
        {
          tr: b('Shared tablets are enough to run targeted digital activities.', 'Des tablettes partagées suffisent pour mener des activités numériques ciblées.'),
          extra: ['jamais'],
          explain: b('Des tablettes partagées + suffisent pour mener + des activités numériques ciblées.', 'Proposition constructive évitant le tout-numérique individuel.'),
        },
      ),
      sort(
        b('Sort each argument by whether it defends Paper Textbooks + Targeted Tech or 100% Individual Tablets.', 'Classez chaque point : livres papier + numérique ciblé ou 100 % tablettes individuelles.'),
        [b('Keep paper textbooks + shared tablets', 'Garder le papier + tablettes partagées'), b('100% individual tablets', '100 % tablettes individuelles')],
        [
          ['Annoter une page imprimée facilite la mémorisation sans alertes ni distractions.', 0],
          ['Remplacer vingt manuels lourds soulage immédiatement le dos des plus jeunes.', 1],
          ['Une panne de batterie ou de connexion à la maison crée des inégalités entre familles.', 0],
          ['Des casiers en classe évitent déjà aux élèves de porter tous leurs livres chaque soir.', 0],
          ['Chaque élève peut lancer des exercices interactifs directement depuis son pupitre à toute heure.', 1],
        ],
      ),
      conj(
        'communiquer',
        b('Present & conditional (parent-school communication)', 'Présent et conditionnel (lien parents-école)'),
        [
          ['je', 'communique'],
          ['le secrétariat', 'communique'],
          ['nous', 'communiquons'],
          ['on', 'communiquerait'],
          ['les familles', 'communiquent'],
        ],
        {
          given: [0, 3],
          explain: b('Communiquer keeps regular -er endings; in conditional it uses communiquer- + -ait.', 'Communiquer reste régulier au présent et au conditionnel.'),
        },
      ),
      pairs(
        P.match,
        [
          ['en cas d’imprévu', b('in case of an unexpected event', 'si un changement soudain arrive')],
          ['à la sortie des cours', b('at school dismissal time', 'quand la journée de classe se termine')],
          ['des outils encadrés', b('supervised tools', 'équipement utilisé sous la direction du professeur')],
          ['des pannes matérielles', b('hardware breakdowns', 'problèmes techniques sur les appareils')],
        ],
      ),
      mc(
        P.choose,
        [
          b('Install classroom lockers for heavy paper textbooks while using shared tablets for specific weekly workshops.', 'Installer des casiers en classe pour les manuels papier lourds tout en utilisant des tablettes partagées lors d’ateliers hebdomadaires.'),
          b('Ban every single computer from schools forever so children only use chalk.', 'Bannir tous les ordinateurs des écoles pour revenir uniquement à la craie.'),
          b('Force seven-year-olds to buy expensive personal laptops with their own family budget.', 'Obliger les enfants de sept ans à acheter des ordinateurs personnels coûteux.'),
          b('Tell parents to complain less about heavy backpacks.', 'Dire aux parents d’arrêter de se plaindre du poids des cartables.'),
        ],
        {
          fr: 'Quelle solution finale concilie le mieux santé du dos, apprentissage sur papier et initiation numérique ?',
          explain: b('Lockers solve backpack weight directly; shared tablets provide digital skills without screen overload or family hardware cost.', 'Les casiers règlent le poids du sac et les tablettes partagées assurent l’éveil numérique sans surcharge d’écrans.'),
        },
      ),
    ],
    [
      b('Defuse the parent-emergency argument by citing the school office line and automatic pouch unlocking at dismissal.', 'Répondez à l’objection d’urgence par le téléphone du secrétariat et l’ouverture à la sortie.'),
      b('Counter the "all-digital" argument by proposing shared classroom tablets plus lockers for paper books.', 'Proposez des tablettes partagées et des casiers en classe plutôt que la suppression totale du papier.'),
      b('Always use "Bien que + subjonctif" accurately when linking digital needs with balanced limits.', 'Utilisez « Bien que + subjonctif » avec exactitude pour nuancer le rôle du numérique.'),
    ],
    [
      ['un imprévu', b('an unexpected event', 'événement soudain non prévu')],
      ['se déverrouiller', b('to unlock', 's’ouvrir grâce à un système sécurisé')],
      ['un atelier hebdomadaire', b('a weekly workshop', 'séance pratique organisée chaque semaine')],
      ['une panne matérielle', b('a hardware failure', 'dysfonctionnement d’un appareil')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eeb-02-l4-guided-letter-smartphones', 'tef26-eeb-02-l4-lettre-portables-ecole'],
    b('Guided workshop: Smartphone ban letter', 'Atelier guidé : lettre sur les téléphones'),
    b('Polish your grammar and build a complete 205-260 word reader letter on banning smartphones all school day.', 'Affiner la grammaire et rédiger votre lettre complète de 205 à 260 mots sur l’interdiction du portable au lycée.'),
    [
      b('Edit common B1 grammar slips around school nouns, infinitives, and relative pronouns', 'Corriger les fautes B1 typiques sur les pronoms relatifs, infinitifs et accords'),
      b('Sequence opening, three arguments, emergency concession, and proposal smoothly', 'Enchaîner ouverture, trois arguments, concession sur les urgences et solution finale'),
      b('Write and self-check a complete 205-260 word reader letter on PROMPT_PHONES', 'Rédiger et vérifier une lettre complète de 205 à 260 mots sur les téléphones à l’école'),
    ],
    13,
    [
      tip(
        b('Check three common B1 slips before drafting', 'Trois fautes fréquentes à éviter dans votre lettre'),
        b(
          '1. **ce qui vs ce que**: use *ce qui* before a verb (*ce qui a réduit les distractions*), *ce que* before a subject (*ce que les parents demandent*).\n2. **au lieu de + infinitif**: never conjugate after *au lieu de* -> write *au lieu de filmer*, not *au lieu de filment*.\n3. **Gender of school words**: *un lycée, un collège, un appareil, un casier, un manuel* (masculine) vs *une pochette, une alerte, une cour, une distraction* (feminine).',
          '1. **ce qui / ce que** : employez *ce qui* devant un verbe (*ce qui a réduit les distractions*), *ce que* devant un sujet (*ce que les familles demandent*).\n2. **au lieu de + infinitif** : jamais de verbe conjugué après *au lieu de* -> *au lieu de filmer*.\n3. **Genre des noms scolaires** : *un appareil, un casier, un manuel* (masculins) contre *une pochette, une alerte, une cour* (féminins).',
        ),
      ),
      doc(
        PROMPT_PHONES,
        b('Verify your stance and argument map before writing.', 'Validez votre position et vos trois axes avant de passer au brouillon.'),
        [
          b('Support the full-day phone ban (with locked pouches + school office line) across 3 arguments: classroom focus, break-time social climate, sleep/mental anxiety.', 'Soutenir l’interdiction toute la journée (avec pochettes et ligne au secrétariat) via 3 axes : attention en classe, climat pendant les pauses, sommeil et anxiété.'),
          b('Argue only about university laptops in 140 words.', 'Parler uniquement des ordinateurs à l’université en 140 mots.'),
          b('Repeat three times that teenagers should never use any technology anywhere.', 'Répéter trois fois que les jeunes ne doivent jamais toucher un écran chez eux.'),
          b('Skip the emergency-contact objection completely.', 'Ignorer totalement l’inquiétude des parents concernant les urgences.'),
        ],
        {
          explain: b('Three non-overlapping benefits + the parent-emergency concession give a balanced, persuasive structure.', 'Trois bénéfices distincts plus la réponse à l’urgence parentale forment un plan équilibré et persuasif.'),
        },
      ),
      mc(
        P.best,
        [
          'Chaque élève dépose son appareil dans une pochette verrouillée le matin, ce qui a nettement amélioré le calme en classe.',
          'Chaque élève dépose son appareil dans une pochette verrouillé le matin, ce que a nettement amélioré le calme en classe.',
          'Chaque élève déposent son appareil dans un pochette verrouillée le matin, ce qui a nettement amélioré le calme en classe.',
          'Chaque élève dépose sa appareil dans une pochette verrouillée le matin, ce qui a nettement améliorer le calme en classe.',
        ],
        {
          fr: 'Quelle phrase ne contient aucune faute d’accord ou de pronom ?',
          explain: b('chaque élève + singular verb (dépose), son appareil (masculine), une pochette verrouillée (-ée), ce qui + verb.', '« chaque élève » (singulier), « son appareil » (masculin), « une pochette verrouillée » (-ée), « ce qui » devant verbe.'),
        },
      ),
      sort(
        b('Match each building block to its paragraph in the smartphone-ban letter.', 'Assignez chaque extrait à son paragraphe dans la lettre.'),
        [b('Intro & Stance', 'Introduction et thèse'), b('Body (3 Arguments)', 'Corps (3 arguments)'), b('Concession & Solution', 'Concession et solution')],
        [
          ['À mon avis, cette coupure numérique complète mérite d’être appliquée avec des règles claires.', 0],
          ['Dans la cour sans écrans, les adolescents discutent davantage face à face au lieu de filmer leurs camarades.', 1],
          ['Éloigner les réseaux sociaux durant la journée scolaire allège la fatigue mentale des jeunes.', 1],
          ['Certes, certains parents craignent de ne pas pouvoir joindre leur enfant en cas d’imprévu.', 2],
          ['Généraliser les pochettes sécurisées dès l’entrée tout en maintenant une ligne directe offrirait un cadre serein.', 2],
        ],
      ),
      gap(
        P.completeText,
        'Dans le lycée de ma fille à Sherbrooke, chaque élève dépose désormais son appareil dans une pochette ___ le matin, ___ a réduit les distractions ___ les cours de sciences.',
        [['verrouillée'], ['ce qui'], ['pendant']],
        {
          choices: [
            ['verrouillée', 'verrouillé', 'verrouiller'],
            ['ce qui', 'ce que', 'qui'],
            ['pendant', 'pour', 'malgré'],
          ],
          explain: b('pochette is feminine -> verrouillée; ce qui replaces the preceding clause before a verb; pendant = during.', 'Une pochette verrouillée (féminin) ; « ce qui » devant le verbe « a réduit » ; pendant les cours.'),
        },
      ),
      ord(
        P.order,
        'Le secrétariat scolaire reste joignable à tout moment par téléphone fixe.',
        {
          tr: b('The school office remains reachable at any time by landline.', 'Le secrétariat scolaire reste joignable à tout moment par téléphone fixe.'),
          extra: ['jamais'],
          explain: b('Le secrétariat scolaire + reste joignable à tout moment + par téléphone fixe.', 'Réponse directe et rassurante à l’objection d’urgence.'),
        },
      ),
      conj(
        'favoriser',
        b('Present & conditional (stating educational benefits)', 'Présent et conditionnel (bénéfices éducatifs)'),
        [
          ['cette règle', 'favorise'],
          ['ces mesures', 'favorisent'],
          ['nous', 'favorisons'],
          ['le retrait des écrans', 'favoriserait'],
          ['ils', 'favoriseraient'],
        ],
        {
          given: [2, 3],
          explain: b('Regular -er verb: singular subject takes -e, plural -ent; conditional adds -ait/-aient.', 'Verbe régulier en -er : -e au singulier, -ent au pluriel, et -ait/-aient au conditionnel.'),
        },
      ),
      mc(
        P.word,
        [
          'une ligne directe',
          'un numéro personnel privé',
          'une application payante',
          'un message automatique',
        ],
        {
          fr: 'Dans la conclusion : « …tout en maintenant ___ au secrétariat offrirait un cadre sain, serein et rassurant pour tous. »',
          explain: b('une ligne directe au secrétariat = a direct line at the school office.', 'Maintenir une ligne directe au secrétariat répond exactement au besoin des familles.'),
        },
      ),
      pairs(
        P.match,
        [
          ['une attention soutenue', b('sustained attention', 'concentration durable sans coupure')],
          ['un cadre serein', b('a calm framework', 'environnement rassurant et apaisé')],
          ['une pochette sécurisée', b('a secure locked pouch', 'étui fermé à l’entrée de l’école')],
          ['joignable à tout moment', b('reachable at any time', 'disponible dès qu’on appelle')],
        ],
      ),
      write(
        b('Write your Section B reader letter (205-260 words)', 'Rédigez votre lettre complète (205-260 mots)'),
        b('Write a complete formal reader letter responding to PROMPT_PHONES (should secondary schools ban smartphones completely during the whole day, including breaks and lunch?). Include: Madame, Monsieur, + hook & clear stance, 3 distinct concrete arguments, 1 fair concession on parent emergencies + school-office rebuttal, a realistic implementation proposal, and formal closing.', 'Rédigez une lettre formelle complète en réponse au sujet sur l’interdiction du portable au secondaire : Madame, Monsieur, + accroche et position claire, trois arguments concrets distincts, une concession loyale sur les urgences parentales suivie d’une réfutation, une solution pratique et la formule finale.'),
        205,
        260,
        [
          b('Formal opening & closing with clear stance on full-day school phone rules', 'Appel et clôture formels, position claire sur le téléphone toute la journée'),
          b('Three distinct pillars (classroom focus, recess/lunch social climate, sleep/mental fatigue)', 'Trois axes distincts (classe, climat des pauses, fatigue mentale et sommeil)'),
          b('Fair emergency-contact concession + realistic pouch/office fix (205-260 words)', 'Concession sur les urgences, solution concrète (pochettes + secrétariat) et 205-260 mots'),
        ],
        'Madame, Monsieur,\n\nVotre récent article proposant d’interdire le téléphone portable toute la journée au secondaire, pauses comprises, répond à une inquiétude réelle. À mon avis, cette coupure numérique complète mérite d’être appliquée avec des règles claires pour rassurer les familles.\n\nD’abord, cette interdiction favorise directement la concentration en classe. Dans le lycée de ma fille à Sherbrooke, chaque élève dépose désormais son appareil dans une pochette verrouillée le matin, ce qui a réduit les distractions pendant les cours de sciences.\n\nEnsuite, retirer les téléphones pendant la récréation et le déjeuner protège le climat scolaire. Sans écrans dans la cour de récréation, les adolescents discutent bien davantage face à face au lieu de filmer leurs camarades à leur insu ou de publier des moqueries en ligne.\n\nEnfin, éloigner les réseaux sociaux durant la journée scolaire allège la fatigue mentale et prépare mieux les jeunes aux exercices d’écriture qui demandent une attention soutenue.\n\nCertes, certains parents craignent de ne pas pouvoir joindre leur enfant en cas d’imprévu ou d’urgence médicale. Toutefois, le secrétariat scolaire reste joignable à tout moment par téléphone fixe et peut prévenir immédiatement un élève en classe.\n\nAinsi, généraliser les pochettes sécurisées dès l’entrée tout en maintenant une ligne directe au secrétariat offrirait un cadre sain, serein et rassurant pour tous.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nSophie Pelletier',
        {
          phrases: ['Votre récent article proposant d’interdire…', 'D’abord, cette interdiction favorise…', 'Certes, certains parents craignent…', 'Ainsi, généraliser les pochettes sécurisées…'],
          modelNote: b('225 whitespace words (235 apostrophe-split): zero Anglicisms, vivid Sherbrooke school example, and calm resolution of parent safety worries.', '225 mots (235 avec apostrophes) : zéro anglicisme, exemple précis à Sherbrooke et réponse rassurante aux parents.'),
        },
      ),
    ],
    [
      b('Check gender and agreement carefully on key school nouns (un appareil, une pochette verrouillée).', 'Soignez le genre et les accords sur les noms clés (un appareil, une pochette verrouillée).'),
      b('Use "ce qui + verb" and "au lieu de + infinitif" accurately to explain school cause and effect.', 'Employez sans faute « ce qui + verbe » et « au lieu de + infinitif ».'),
      b('Back every concession with one realistic operational mechanism like locked pouches or a direct office line.', 'Appuyez chaque réfutation sur un dispositif concret comme les pochettes sécurisées ou la ligne du secrétariat.'),
    ],
    [
      ['verrouillé', b('locked', 'fermé à clé ou magnétiquement')],
      ['les distractions', b('distractions', 'ce qui détourne l’attention')],
      ['serein', b('serene / calm', 'paisible et sans tension')],
      ['rassurant', b('reassuring', 'qui enlève l’inquiétude')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eeb-02-l5-devoir-note-tablettes', 'tef26-eeb-02-l5-devoir-note-tablettes-fr'],
    b('Graded TEF Assignment: Tablets vs Textbooks', 'Devoir noté type TEF : tablettes ou manuels papier'),
    b('Pass the timed editorial check on primary-school digital policy and write a full 205-260 word reader letter.', 'Réussir l’évaluation chronométrée sur le numérique à l’école primaire et rédiger une lettre de 205 à 260 mots.'),
    [
      b('Assess prompt scope, vocabulary precision, and concession logic under timed exam conditions', 'Vérifier consigne, lexique exact et logique concessive sous contrainte de temps'),
      b('Apply accurate grammar in cause, concession, and plural noun phrases', 'Maîtriser grammaire de la cause, concession et accords nominaux dans vos phrases'),
      b('Produce a complete 205-260 word reader letter on replacing paper textbooks with tablets', 'Rédiger une lettre complète de 205 à 260 mots sur le remplacement des manuels papier par des tablettes'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: School Digital Policy (205-260 Words)', 'Devoir noté type TEF : numérique scolaire (205-260 mots)'),
        b(
          '**2026 TEF Exam Rules**: Allow **40 minutes** for Section B. You must cross **200 words** (aim for **205-260 words**), maintain a **formal reader-letter tone**, present **three distinct arguments with concrete examples**, and refute one major counter-argument. Complete the 8 graded editorial checks first, then draft your full letter.',
          '**Règles d’épreuve TEF 2026** : prévoyez **40 minutes** pour la section B. Dépasser **200 mots** est impératif (visez **205 à 260 mots**), avec un **ton épistolaire formel**, **trois arguments illustrés distincts** et **une réfutation**. Répondez d’abord aux 8 questions notées, puis rédigez la lettre complète.',
        ),
      ),
      doc(
        PROMPT_TABLETS,
        b('Task check: what specific age group and issue does PROMPT_TABLETS address?', 'Vérification du sujet : quel niveau scolaire et quelle mesure précise le sujet vise-t-il ?'),
        [
          b('Replacing all paper textbooks with individual tablets starting in primary school (école primaire).', 'Remplacer tous les manuels papier par des tablettes individuelles dès l’école primaire.'),
          b('Banning smartphones among high-school teachers during meetings.', 'Interdire les téléphones des professeurs au lycée pendant les réunions.'),
          b('Buying free home Wi-Fi routers for university students.', 'Offrir des routeurs Wi-Fi gratuits aux étudiants à l’université.'),
          b('Forcing primary pupils to stop learning reading and spelling completely.', 'Supprimer l’apprentissage de la lecture et de l’orthographe à l’école primaire.'),
        ],
        {
          timer: 40,
          explain: b('Stay strictly on-topic: primary school pupils ("école primaire") and replacing all paper books with personal tablets.', 'Restez strictement dans le sujet : l’école primaire et le remplacement total des manuels papier par des tablettes.'),
        },
      ),
      mc(
        P.best,
        [
          'Votre récent article recommandant de remplacer tous les manuels papier par des tablettes dès l’école primaire met en avant un objectif louable, alléger les sacs. Cependant, supprimer complètement le livre imprimé dès le plus jeune âge serait contre-productif.',
          'Salut ! Les tablettes pour les petits enfants de primaire, c’est nul parce que je n’aime pas les ordinateurs.',
          'Pour alléger les cartables et moderniser la pédagogie, le ministère devrait remplacer tous les manuels papier par des tablettes dès le primaire.',
          'Dans le monde actuel, tout change très vite et les élèves vont à l’école avec des cartables chaque matin.',
        ],
        {
          timer: 40,
          fr: 'Quelle ouverture de lettre répond le mieux au sujet sur les manuels papier ?',
          explain: b('Acknowledges the legitimate goal (lighter backpacks) before announcing a clear, nuanced counter-stance.', 'Elle reconnaît l’objectif légitime (alléger les sacs) avant d’annoncer une position nuancée et ferme.'),
        },
      ),
      gap(
        P.completeText,
        'Premièrement, l’apprentissage de la lecture et de l’orthographe ___ mieux sur papier. En classe de quatrième année à Ottawa, par exemple, l’enseignant de mon fils observe que les élèves ___ plus facilement une leçon lorsqu’ils ___ une vraie page sans fenêtres ni alertes.',
        [['progresse'], ['mémorisent'], ['annotent']],
        {
          choices: [
            ['progresse', 'progressent', 'progresser'],
            ['mémorisent', 'mémorise', 'mémorisé'],
            ['annotent', 'annote', 'annoter'],
          ],
          explain: b('l’apprentissage (singular) -> progresse; les élèves (plural) -> mémorisent, ils annotent.', '« l’apprentissage » (singulier) -> progresse ; « les élèves / ils » (pluriel) -> mémorisent, annotent.'),
        },
      ),
      gap(
        P.completeText,
        'Certes, un cartable trop lourd ___ au dos des écoliers. ___, laisser un jeu de manuels papier en classe ou installer des casiers à l’école règle ce problème ___ multiplier les appareils électroniques.',
        [['nuit'], ['Néanmoins'], ['sans']],
        {
          choices: [
            ['nuit', 'aide', 'protège'],
            ['Néanmoins', 'Aussi', 'Puisque'],
            ['sans', 'avec', 'pour'],
          ],
          explain: b('nuire à = to harm (un cartable nuit); Néanmoins = nevertheless; sans + infinitive multiplier.', 'Un cartable nuit au dos ; Néanmoins introduit la solution alternative ; sans + infinitif.'),
        },
      ),
      ord(
        P.order,
        'Les pédiatres conseillent déjà de limiter le temps d’écran des plus jeunes.',
        {
          tr: b('Paediatricians already advise limiting screen time for the youngest children.', 'Les pédiatres conseillent déjà de limiter le temps d’écran des plus jeunes.'),
          extra: ['jamais'],
          explain: b('Les pédiatres + conseillent déjà de limiter + le temps d’écran des plus jeunes.', 'Argument sanitaire mesuré s’appuyant sur les recommandations médicales connues.'),
        },
      ),
      conj(
        'protéger',
        b('Present & conditional (protecting eyesight and attention)', 'Présent et conditionnel (préserver vue et attention)'),
        [
          ['le livre papier', 'protège'],
          ['nous', 'protégeons'],
          ['vous', 'protégez'],
          ['des casiers', 'protégeraient'],
          ['ils', 'protègent'],
        ],
        {
          given: [1, 3],
          explain: b('Notice spelling shifts in -ger verbs: nous protégeons (keeps e before o), le livre protège, ils protègent.', 'Attention aux accents et au « e » de nous protégeons, mais ils protègent (è).'),
        },
      ),
      mc(
        P.best,
        [
          'Il serait donc préférable de conserver les livres papier comme support principal et de réserver des tablettes partagées en classe à quelques activités ciblées.',
          'Il faut donc jeter toutes les tablettes et tous les ordinateurs hors des écoles primaires dès demain matin.',
          'En conclusion, les parents n’ont qu’à porter le cartable de leurs enfants jusqu’à la salle de classe.',
          'Finalement, chacun fera bien ce qu’il préfère selon le prix des tablettes en magasin.',
        ],
        {
          timer: 40,
          fr: 'Quelle conclusion apporte une proposition constructive et équilibrée avant la politesse ?',
          explain: b('Keeps paper textbooks as core while welcoming shared tablets for targeted classroom activities.', 'Conserver le papier comme base tout en utilisant des tablettes partagées montre une vraie maturité.'),
        },
      ),
      mc(
        P.choose,
        [
          b('...lorsqu’ils annotent une vraie page sans fenêtres ni alertes.', '...lorsqu’ils annotent une vraie page sans fenêtres ni alertes.'),
          b('...lorsqu’ils annote une vraie page sans fenêtres ni alertes.', '...lorsqu’ils annote une vraie page sans fenêtres ni alertes.'),
          b('...lorsque ils annotent une vrai page sans fenêtres ni alertes.', '...lorsque ils annotent une vrai page sans fenêtres ni alertes.'),
          b('...lorsqu’ils annotent une vraie page sans fenêtre ni alerte.', '...lorsqu’ils annotent une vraie page sans fenêtre ni alerte.'),
        ],
        {
          timer: 35,
          fr: 'Vérifiez l’élision et les accords au pluriel avant de rédiger votre lettre.',
          explain: b('lorsqu’ils (elision mandatory before ils), annotent (3rd pl.), fenêtres et alertes (plural after sans).', 'Élision obligatoire (« lorsqu’ils »), verbe au pluriel (« annotent ») et noms au pluriel.'),
        },
      ),
      write(
        b('Graded TEF Assignment: Full 205-260 word reader letter', 'Devoir noté : lettre complète au journal (205-260 mots)'),
        b('Write your complete formal TEF Section B reader letter responding to PROMPT_TABLETS (should the ministry replace all paper textbooks with individual tablets starting in primary school?). Include: Madame, Monsieur, + hook & nuanced stance, 3 distinct arguments (reading/memory, screen time/health, technical failures/inequality), 1 fair concession on heavy schoolbags + lockers rebuttal, a balanced proposal, and formal closing.', 'Rédigez votre lettre formelle complète de section B en réponse au sujet sur les tablettes à l’école primaire : Madame, Monsieur, + rappel du débat et position nuancée, trois arguments distincts (lecture et mémoire, santé visuelle et écrans, pannes et inégalités), une concession sur le poids du cartable avec solution des casiers, proposition finale et politesse.'),
        205,
        260,
        [
          b('Clear formal opening & closing; stays strictly focused on primary schools and paper vs tablets', 'Ouverture et clôture formelles ; reste centré sur le primaire et le choix papier/tablettes'),
          b('Three distinct arguments with at least one concrete school/home example', 'Trois arguments distincts avec au moins un exemple scolaire ou familial précis'),
          b('Fair heavy-bag concession + classroom lockers compromise within 205-260 words', 'Concession sur le cartable lourd, solution des casiers et longueur entre 205 et 260 mots'),
        ],
        'Madame, Monsieur,\n\nVotre récent article recommandant de remplacer tous les manuels papier par des tablettes dès l’école primaire met en avant un objectif louable, alléger les sacs. Cependant, supprimer complètement le livre imprimé dès le plus jeune âge serait contre-productif.\n\nPremièrement, l’apprentissage de la lecture et de l’orthographe progresse mieux sur papier. En classe de quatrième année à Ottawa, par exemple, l’enseignant de mon fils observe que les élèves mémorisent plus facilement une leçon lorsqu’ils annotent une vraie page sans fenêtres ni alertes.\n\nDeuxièmement, généraliser les tablettes individuelles dès sept ans expose les enfants à des écrans supplémentaires alors que les pédiatres conseillent déjà de limiter le temps d’écran quotidien pour protéger la vue et le sommeil.\n\nTroisièmement, ce choix entraîne des pannes matérielles et des inégalités techniques à la maison lorsque des familles nombreuses ne disposent pas d’une connexion fiable ou doivent payer des réparations coûteuses en milieu d’année.\n\nCertes, un cartable trop lourd nuit réellement au dos des jeunes écoliers. Néanmoins, laisser un jeu de manuels papier en classe ou installer des casiers à l’école règle ce problème sans multiplier les appareils électroniques.\n\nEn somme, il serait donc préférable de conserver les livres papier comme support principal et de réserver des tablettes partagées en classe à quelques activités ciblées.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nMarc-Antoine Roy',
        {
          phrases: ['Votre récent article recommandant…', 'Premièrement, l’apprentissage de la lecture…', 'Certes, un cartable trop lourd…', 'En somme, il serait donc préférable…'],
          modelNote: b('223 whitespace words (233 apostrophe-split): 3 distinct angles, credible Ottawa classroom observation, balanced lockers compromise.', '223 mots (233 avec apostrophes) : trois angles distincts, exemple crédible à Ottawa et compromis réaliste des casiers.'),
        },
      ),
    ],
    [
      b('Keep primary-school debates focused on reading acquisition, eyesight/sleep, and technical equity at home.', 'Centre le débat sur l’apprentissage de la lecture, la santé visuelle et l’équité technique à la maison.'),
      b('Concede valid points (heavy backpacks) cleanly, then answer with a low-tech practical fix (classroom lockers).', 'Reconnaissez les vrais problèmes (cartable lourd) avant d’offrir une réponse simple (casiers en classe).'),
      b('Check every plural agreement and verb conjugation (-ger, -ire, -er) during your final 4-minute audit.', 'Vérifiez accords au pluriel et conjugaisons (-ger, -ire, -er) lors des 4 minutes finales.'),
    ],
    [
      ['un support principal', b('a primary learning medium', 'outil de base utilisé le plus souvent')],
      ['les inégalités techniques', b('digital access inequalities', 'écarts d’équipement entre familles')],
      ['des réparations coûteuses', b('expensive repairs', 'remises en état qui coûtent cher')],
      ['un jeu de manuels', b('a classroom set of textbooks', 'série de livres gardés dans la classe')],
    ],
  ),
];

export default lessons;
