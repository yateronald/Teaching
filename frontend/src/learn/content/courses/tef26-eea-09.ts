import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Reaching C1 on TEF Expression Écrite Section A requires both stylistic authority and strict clock discipline. Master appositive participial openings, nominal compression, vivid exact verbs (déceler, circonscrire, démentir), conditionnel journalistique, flawless past-participle agreements, and a crisp 20-minute workflow (3 min plan, 14 min draft, 3 min audit) so 40 full minutes stay banked for Section B.',
    'Atteindre le niveau C1 en section A du TEF exige autant de maîtrise stylistique que de discipline horaire. Maîtrisez propositions participiales apposées, nominalisation dense, verbes exacts (déceler, circonscrire, démentir), conditionnel journalistique, accords impeccables et exécution complète en 20 minutes (3 min de plan, 14 min de rédaction, 3 min de relecture) afin de réserver 40 minutes pleines à la section B.',
  ),
  outcomes: [
    b('Open and compress Section A narratives with flawless appositive participial clauses', 'Ouvrir et densifier la prose journalistique grâce aux participes apposés sans rupture de sujet'),
    b('Swap wordy verb-adverb pairs for exact C1 press verbs and tight nominalizations', 'Remplacer périphrases et verbes faibles par des verbes C1 exacts et des nominalisations nettes'),
    b('Combine conditionnel journalistique, quotes, and reported speech cleanly inside 105-125 words', 'Allier conditionnel d’information, citations brèves et discours rapporté en 105 à 125 mots'),
    b('Execute, audit, and proofread Section A in 20 minutes flat to protect 40 minutes for Section B', 'Rédiger et relire la section A en 20 minutes exactes pour préserver 40 minutes à la section B'),
  ],
};

const LEAD_AQUEDUC_NIMES: Doc = {
  look: 'article',
  title: b('Midi Libre - Une mosaïque romaine sous une conduite d’eau à Nîmes', 'Midi Libre - Une mosaïque romaine sous une conduite d’eau à Nîmes'),
  text: 'Mercredi matin, alors qu’une équipe technique ouvrait une tranchée routinière sous une petite place calme de Nîmes pour remplacer une canalisation vétuste, la pelleteuse a heurté une dalle résistante à deux mètres de profondeur. En brossant la terre, le chef de chantier a distingué des tesselles polychromes intactes...',
};

const LEAD_TABLEAU_GRENIER: Doc = {
  look: 'article',
  title: b('Le Devoir Local - Une toile non signée derrière un chauffe-eau à Québec', 'Le Devoir Local - Une toile non signée derrière un chauffe-eau à Québec'),
  text: 'Mandaté pour évaluer un léger dégât des eaux sous les combles d’une maison ancienne du quartier Saint-Jean à Québec, un expert en assurance a remarqué une toile poussiéreuse appuyée contre un tuyau derrière le chauffe-eau. Intrigué par la finesse du coup de pinceau malgré le cadre abîmé, il a averti la propriétaire...',
};

const LEAD_DRONE_PHARE: Doc = {
  look: 'article',
  title: b('Presse de Gaspésie - Un drone révèle une épave enfouie près de Gaspé', 'Presse de Gaspésie - Un drone révèle une épave enfouie près de Gaspé'),
  text: 'Jeudi à l’aube, lors d’une campagne de cartographie côtière dédiée à l’érosion des falaises près de Gaspé, le drone d’un institut océanographique a capté à marée basse la silhouette d’une coque en bois à demi enfouie dans les galets. D’après les premières mesures, le navire dépasserait vingt mètres de long...',
};

const LEAD_CYBER_HOPITAL: Doc = {
  look: 'article',
  title: b('Tribune Romande - Bascule papier éclair dans une clinique près de Genève', 'Tribune Romande - Bascule papier éclair dans une clinique près de Genève'),
  text: 'Lundi à 6 h 15, dans une clinique régionale de la périphérie de Genève, le pare-feu central a automatiquement isolé le réseau informatique après avoir détecté une série de connexions inhabituelles. En moins de douze minutes, le personnel soignant a activé la procédure de secours sur registres papier...',
};

const LEAD_MONUMENT_SABLE: Doc = {
  look: 'article',
  title: b('Ouest-France - Des pieux médiévaux dégagés face au Mont-Saint-Michel', 'Ouest-France - Des pieux médiévaux dégagés face au Mont-Saint-Michel'),
  text: 'Lundi matin, à la faveur d’une marée d’équinoxe exceptionnellement basse au large du Mont-Saint-Michel, deux promeneurs ont repéré des pieux de chêne noirci émergeant d’un banc de sable habituellement submergé. Prévenus sur-le-champ, les archéologues du littoral se sont rendus sur place avant la remontée des eaux...',
};

const LEAD_EXAM_CHRONOMETRE: Doc = {
  look: 'article',
  title: b('Est Républicain - Un chronomètre de 1898 toujours actif à Besançon', 'Est Républicain - Un chronomètre de 1898 toujours actif à Besançon'),
  text: 'Lors d’un inventaire technique mené dans les caves de l’ancien observatoire municipal de Besançon, un agent a repéré une trappe dissimulée derrière une boiserie. En l’ouvrant, il a découvert un chronomètre de marine en laiton daté de 1898 dont le balancier oscillait encore régulièrement...',
};

const LEAD_EXAM_MANUSCRIT: Doc = {
  look: 'article',
  title: b('Culture Montréal - Un poème inédit glissé dans un dictionnaire de 1920', 'Culture Montréal - Un poème inédit glissé dans un dictionnaire de 1920'),
  text: 'En restaurant la reliure fatiguée d’un dictionnaire offert par un particulier à une bibliothèque montréalaise, une relieuse a extrait deux feuillets pliés datant des années 1920. L’écriture nerveuse à l’encre violette portait en bas de page la signature d’un célèbre poète québécois...',
};

const C = 'tef26-eea-09';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eea-09-l1-participial-clauses-compression', 'tef26-eea-09-l1-participes-et-densite-c1'],
    b('Participial openings & C1 sentence density', 'Participes apposés et densité syntaxique C1'),
    b('Replace wordy clauses with crisp C1 participial hooks, avoid dangling-subject errors, and compress 5W facts cleanly.', 'Remplacer les subordonnées lourdes par des participes apposés C1 sans faute d’anacoluthe et densifier l’ouverture.'),
    [
      b('Open paragraphs cleanly with appositive past participles, present participles, and gerunds', 'Ouvrir avec maîtrise par participe passé apposé, participe présent ou gérondif'),
      b('Guarantee strict subject identity between the participial clause and the main subject', 'Respecter l’identité stricte de sujet entre la participiale et la principale'),
      b('Structure the 20-minute C1 execution budget to keep 40 full minutes for Section B', 'Organiser le budget exact de 20 minutes pour réserver 40 minutes à la section B'),
    ],
    12,
    [
      exam(
        b('C1 Press Prose: Style & 20-Minute Discipline', 'Niveau C1 en section A : densité et chrono de 20 minutes'),
        b(
          'At C1, Section A cannot sound like translated prose padded with *« et puis », « parce que », « qui était »*. Examiners reward **syntactic compression** (appositive participles, nominalizations), **exact action verbs**, **conditionnel journalistique**, and **near-zero grammar slips**. Execute Section A in **20 minutes flat** (**3 min plan + 14 min draft + 3 min audit**) targeting **105-125 words**, protecting **40 full minutes** for Section B.',
          'Au niveau C1, la section A doit bannir le remplissage (*« et puis », « qui était »*). Le jury attend une **compression syntaxique** élégante (participiales apposées, nominalisations), des **verbes d’action exacts**, le **conditionnel journalistique** et une **langue irréprochable**. Bouclez la section A en **20 minutes** (**3 min de plan + 14 min de rédaction + 3 min d’audit**) autour de **105 à 125 mots** pour garder **40 minutes** à la section B.',
        ),
      ),
      card(
        b('Three High-Impact C1 Participial Openings', 'Trois ouvertures participiales de haut niveau C1'),
        b(
          'Compress cause, timing, and simultaneous action into the first words of your sentence, while ensuring the **main-clause subject performed that action**:',
          'Condensez cause, simultanéité ou réaction en début de phrase en vérifiant que le **sujet principal est bien l’agent du participe** :',
        ),
        {
          ex: [
            ['Participe passé apposé : Interrompus dans leur forage par un éclat de marbre, les ouvriers ont suspendu le chantier.', b('Passive/result lead directly tied to the main subject (les ouvriers).', 'Cause subie ou réaction immédiate liée directement aux ouvriers.')],
            ['Participe présent : Redoutant d’endommager le vestige, le chef de chantier a alerté les archéologues.', b('Active ongoing motive (fearing damage) replacing « Parce qu’il redoutait… ».', 'Motif actif remplaçant élégamment « Parce qu’il redoutait… ».')],
            ['Gérondif : En dégageant prudemment la bordure, l’équipe a mis au jour deux fragments intacts.', b('Manner/means action performed by l’équipe.', 'Moyen ou action simultanée accomplie par le même sujet.')],
          ],
        },
      ),
      flash(
        b('C1 excavation & press precision lexicon', 'Lexique C1 des découvertes et de la presse'),
        [
          ['fortuit(e)', b('accidental / by pure chance', 'imprévu, survenu par hasard')],
          ['mettre au jour', b('to unearth / bring to light (archeology)', 'découvrir et révéler un vestige enfoui')],
          ['diligenter une expertise', b('to commission an expert assessment', 'lancer rapidement une analyse officielle')],
          ['circonscrire', b('to contain / demarcate tightly', 'limiter précisément dans l’espace (un sinistre, site)')],
          ['sans heurt', b('smoothly / without incident', 'sans difficulté ni conflit')],
          ['un affaissement', b('a subsidence / ground collapse', 'tassement du sol ou d’une structure')],
        ],
      ),
      doc(
        LEAD_AQUEDUC_NIMES,
        b('Which C1 opening links most crisply onto LEAD_AQUEDUC_NIMES without any subject mismatch?', 'Quelle ouverture C1 prolonge LEAD_AQUEDUC_NIMES avec le plus de densité et sans faute de sujet ?'),
        [
          b('Interrompus dans leur forage par cette découverte fortuite, les ouvriers ont aussitôt circonscrit le périmètre et alerté la direction archéologique.', 'Interrompus dans leur forage par cette découverte fortuite, les ouvriers ont aussitôt circonscrit le périmètre et alerté la direction archéologique.'),
          b('En brossant la terre avec soin, la mosaïque romaine est soudain apparue devant les caméras.', 'En brossant la terre avec soin, la mosaïque romaine est soudain apparue devant les caméras.'),
          b('Parce qu’ils étaient très surpris par la pierre, les travailleurs ont arrêté la machine qui creusait.', 'Parce qu’ils étaient très surpris par la pierre, les travailleurs ont arrêté la machine qui creusait.'),
          b('L’équipe technique de Nîmes a heurté une dalle résistante à deux mètres de profondeur ce matin.', 'L’équipe technique de Nîmes a heurté une dalle résistante à deux mètres de profondeur ce matin.'),
        ],
        {
          explain: b('Uses an exact appositive past participle (Interrompus) sharing the main subject (les ouvriers) and precise C1 verbs (circonscrit); eliminates the dangling gerund in option 2.', 'Participe apposé « Interrompus » parfaitement rattaché à « les ouvriers » + lexique C1 exact, sans l’anacoluthe du choix 2.'),
        },
      ),
      mc(
        P.best,
        [
          'En soulevant prudemment la couche de gravats, les chercheurs ont dégagé une frise géométrique quasi intacte.',
          'En soulevant prudemment la couche de gravats, la frise géométrique s’est dévoilée aux regards.',
          'Soulevant la couche de gravats, le sol de Nîmes a révélé deux mille ans d’histoire.',
          'En ayant brossé le sable, les motifs colorés ont aussitôt brillé sous le soleil.',
        ],
        {
          fr: 'Dans quelle phrase la règle d’identité du sujet après gérondif / participe est-elle strictement respectée ?',
          explain: b('Who lifted the rubble? « les chercheurs »! Options 2-4 make the mosaic, ground, or patterns lift the rubble (dangling participle trap).', 'Ce sont « les chercheurs » qui soulèvent les gravats ; dans les autres choix, le sujet grammatical crée une anacoluthe.'),
        },
      ),
      mc(
        P.best,
        [
          'Redoutant qu’une pluie annoncée ne fragilise les tesselles, la municipalité a diligenté la pose d’un abri provisoire dès la fin de matinée.',
          'Comme elle avait très peur qu’il pleuve sur les petits carrés, la mairie a demandé de mettre vite un toit.',
          'La municipalité, ayant peur de l’eau qui allait tomber, a posé une grande tente sur la place.',
          'Il faut protéger la mosaïque de la pluie parce qu’elle est très ancienne et belle.',
        ],
        {
          fr: 'Quelle phrase exprime la précaution municipale dans le registre C1 le plus tendu et exact ?',
          explain: b('Redoutant que + ne explétif + subjonctif (ne fragilise) + diligenté + abri provisoire exemplifies C1 press economy.', '« Redoutant que… ne fragilise » + « diligenté » offre une économie syntaxique typiquement C1.'),
        },
      ),
      gap(
        P.completeText,
        '___ par le signalement du chantier, l’archéologue en chef s’est rendue sur place. ___ un effondrement des bords, elle a ordonné l’étaiement. ___ les archives cadastrales, elle a identifié une ancienne villa thermale.',
        [['Alertée'], ['Redoutant'], ['En vérifiant']],
        {
          choices: [
            ['Alertée', 'Alertant', 'Alerter'],
            ['Redoutant', 'Redouté', 'Ayant redoutée'],
            ['En vérifiant', 'Vérifiée', 'Pour vérifié'],
          ],
          explain: b('Alertée (feminine singular agreement for l’archéologue), Redoutant (active fear), En vérifiant (simultaneous action by the same subject).', 'Accord féminin « Alertée », motif actif « Redoutant » et moyen « En vérifiant ».'),
        },
      ),
      ord(
        P.order,
        'Interrompus par cette découverte fortuite, les techniciens ont aussitôt préservé le périmètre.',
        {
          tr: b('Interrupted by this chance discovery, the technicians immediately preserved the perimeter.', 'Interrompus par cette découverte fortuite, les techniciens ont aussitôt préservé le périmètre.'),
          extra: ['pendant'],
          explain: b('Interrompus par cette découverte fortuite, + les techniciens + ont aussitôt préservé + le périmètre.', 'Accord masculin pluriel du participe apposé en tête avec « les techniciens ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['mettre au jour', b('to unearth / uncover', 'révéler un objet ou site jusque-là enfoui')],
          ['une découverte fortuite', b('an accidental / chance find', 'trouvaille due au pur hasard')],
          ['circonscrire un site', b('to cordon off / contain a site', 'délimiter strictement une zone')],
          ['diligenter une expertise', b('to order an urgent expert review', 'faire réaliser rapidement une analyse technique')],
        ],
      ),
      conj(
        'suspendre',
        b('Passé composé (halting work / operations cleanly)', 'Passé composé (suspendre un chantier ou paiement)'),
        [
          ['j’', 'ai suspendu'],
          ['tu', 'as suspendu'],
          ['il / elle', 'a suspendu'],
          ['nous', 'avons suspendu'],
          ['vous', 'avez suspendu'],
          ['ils / elles', 'ont suspendu'],
        ],
        {
          given: [0, 3],
          explain: b('Irregular -re verb like attendre/rendre: avoir + suspendu (ends in -u, never -t).', 'Comme rendre : avoir + suspendu (terminaison en -u).'),
        },
      ),
    ],
    [
      b('Verify that any opening participle or gerund shares the EXACT grammatical subject of the main clause.', 'Vérifiez toujours que le sujet du participe apposé ou du gérondif est identique à celui de la principale.'),
      b('Match appositive participle gender and number strictly to that subject (Alertée -> l’archéologue; Interrompus -> les ouvriers).', 'Accordez avec précision le participe apposé en tête de phrase (Alertée / Interrompus).'),
      b('Adopt the 20-minute split (3 min plan, 14 min draft, 3 min audit) so 40 minutes remain untouched for Section B.', 'Respectez la règle des 20 minutes (3 + 14 + 3 min) pour conserver 40 minutes pleines à la section B.'),
    ],
    [
      ['fortuit(e)', b('fortuitous / accidental', 'imprévu, dû au hasard')],
      ['mettre au jour', b('to bring to light / excavate', 'dégager et révéler au public')],
      ['diligenter', b('to dispatch / expedite urgently', 'lancer et accélérer une procédure')],
      ['une tesselle', b('a mosaic tile piece', 'petit cube composant une mosaïque')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eea-09-l2-exact-verbs-nominalization', 'tef26-eea-09-l2-verbes-precis-et-nominalisation'],
    b('Vivid exact verbs & nominal compression', 'Verbes justes et nominalisation journalistique'),
    b('Replace diffuse verb-adverb chains with exact C1 verbs (déceler, démentir, susciter) and dense nominal phrases.', 'Remplacer verbes passe-partout et adverbes par des verbes C1 justes et des groupes nominaux denses.'),
    [
      b('Eliminate generic verbs (faire, voir, dire, avoir peur) using precise C1 verbs', 'Supprimer les verbes faibles grâce au lexique C1 (déceler, susciter, démentir, redouter)'),
      b('Pack background steps into crisp nominalizations (l’authentification, la restitution, l’interruption)', 'Condenser les rappels d’événements par la nominalisation journalistique'),
      b('Combine C1 precision with conditionnel journalistique in art and heritage leads', 'Associer précision lexicale C1 et conditionnel journalistique dans les brèves culturelles'),
    ],
    12,
    [
      trap(
        b('Cut weak verb + adverb padding!', 'Éliminez les couples « verbe faible + adverbe » !'),
        b(
          'At B1/B2, students often pad verbs with adverbs: *voir attentivement, marcher vite, dire publiquement que c’est faux*. At C1, one exact verb replaces three weak words and lifts lexical precision instantly: **déceler**, **se hâter**, **démentir formellement**.',
          'Au niveau C1, évitez d’empiler *voir attentivement, marcher vite, dire que c’est faux*. Un seul verbe exact remplace trois mots mous et économise de précieuses secondes : **déceler**, **se hâter**, **démentir formellement**.',
        ),
      ),
      tip(
        b('Nominalization: Linking Beats in Half the Words', 'Nominalisation : résumer l’étape précédente en 3 mots'),
        b(
          'When transitioning to your next paragraph, convert the previous verb into a noun phrase to avoid clunky repetition:\n• *On a authentifié la toile rapidement* -> **L’authentification rapide de l’œuvre a suscité un vif engouement.**\n• *La route a été fermée pendant trois heures* -> **Après une brève interruption du trafic, la place a rouvert.**',
          'Pour enchaîner deux paragraphes sans lourdeur, transformez l’action précédente en nom :\n• *On a vite authentifié le tableau* -> **L’authentification rapide de l’œuvre a suscité un vif engouement.**\n• *On a coupé la rue trois heures* -> **À l’issue d’une brève interruption du trafic, la circulation a repris.**',
        ),
      ),
      flash(
        b('C1 exact press verbs & nominalizations', 'Verbes justes et nominalisations C1'),
        [
          ['déceler', b('to detect / spot a subtle trace', 'repérer un indice discret ou caché')],
          ['démentir', b('to deny / refute officially', 'affirmer publiquement la fausseté d’un bruit')],
          ['susciter l’engouement', b('to spark widespread enthusiasm', 'provoquer un vif intérêt du public')],
          ['un dénouement inespéré', b('an unexpected happy outcome', 'fin heureuse qu’on n’osait pas espérer')],
          ['relater', b('to recount / report accurately', 'raconter avec précision et fidélité')],
          ['esquiver', b('to dodge / sidestep cleanly', 'éviter habilement un choc ou une question')],
        ],
      ),
      doc(
        LEAD_TABLEAU_GRENIER,
        b('Which sentence upgrades the opening of LEAD_TABLEAU_GRENIER into tight C1 press prose?', 'Quelle phrase transpose la découverte de Québec dans le style C1 le plus net ?'),
        [
          b('Examinant la toile à la loupe, un conservateur sollicité dès le lendemain a décelé une signature dissimulée sous le vernis jauni.', 'Examinant la toile à la loupe, un conservateur sollicité dès le lendemain a décelé une signature dissimulée sous le vernis jauni.'),
          b('Un monsieur des musées est venu vite voir le tableau très sale et il a trouvé un petit nom caché.', 'Un monsieur des musées est venu vite voir le tableau très sale et il a trouvé un petit nom caché.'),
          b('Parce qu’il regardait bien, le vieux tableau avait écrit un nom sous la poussière de la maison.', 'Parce qu’il regardait bien, le vieux tableau avait écrit un nom sous la poussière de la maison.'),
          b('L’expert d’assurance a acheté le tableau pour dix dollars et l’a gardé dans sa cuisine.', 'L’expert d’assurance a acheté le tableau pour dix dollars et l’a gardé dans sa cuisine.'),
        ],
        {
          explain: b('Participial opening (Examinant), concise passive qualifier (sollicité dès le lendemain), and exact verb (décelé) deliver textbook C1 economy.', 'Ouverture participiale, participe épithète (« sollicité ») et verbe précis (« décelé ») signent un style C1 accompli.'),
        },
      ),
      mc(
        P.best,
        [
          'Selon les premiers examens en atelier, l’œuvre appartiendrait à la période de jeunesse d’un paysagiste québécois du début du XXe siècle.',
          'Les gens pensent sûrement que le peintre très célèbre a peint ce tableau en 1910 à Montréal.',
          'D’après l’expert, il est certain à cent pour cent que la toile vaut cinq millions sans aucun doute.',
          'Le conservateur a dit que peut-être un artiste vieux a oublié son cadre chez lui.',
        ],
        {
          fr: 'Quelle phrase rapporte l’attribution provisoire de la toile avec nuance C1 et conditionnel journalistique ?',
          explain: b('Combines formal attribution ("Selon les premiers examens en atelier") with cautious conditional ("appartiendrait à la période de jeunesse").', 'Allie source spécialisée et conditionnel journalistique prudent (« appartiendrait à… »).'),
        },
      ),
      gap(
        P.completeText,
        'Dès les premiers tests, la restauratrice a ___ des pigments anciens. L’œuvre a ensuite été ___ par le musée national, qui a ___ les rumeurs d’une vente privée.',
        [['décelé'], ['authentifiée'], ['démenti']],
        {
          choices: [
            ['décelé', 'démenti', 'esquivé'],
            ['authentifiée', 'dissimulée', 'interrompue'],
            ['démenti', 'suscité', 'authentifié'],
          ],
          explain: b('Décelé (detected pigments), authentifiée (feminine agreement with l’œuvre), démenti (formally denied rumors).', '« A décelé », « a été authentifiée » (accord féminin avec l’œuvre) et « a démenti les rumeurs ».'),
        },
      ),
      sort(
        b('Sort into C1 press precision or Wordy / informal phrasing.', 'Classez : Précision journalistique C1 ou Périphrase lourde / familière.'),
        [b('C1 press precision', 'Précision C1'), b('Wordy / informal phrasing', 'Périphrase lourde')],
        [
          ['L’authentification rapide de la toile a suscité un vif engouement.', 0],
          ['Le fait que tout le monde ait vérifié vite le tableau a rendu les gens super contents.', 1],
          ['Le porte-parole a formellement démenti toute transaction imminente.', 0],
          ['Le chef a dit fermement devant tout le monde que ce n’était pas vrai qu’on vendait.', 1],
          ['Un dénouement inespéré a clôturé dix années de recherches familiales.', 0],
          ['À la fin, une belle chance à laquelle on ne pensait pas est arrivée.', 1],
        ],
      ),
      ord(
        P.order,
        'L’authentification rapide de l’œuvre a suscité un vif engouement parmi les historiens.',
        {
          tr: b('The swift authentication of the artwork sparked keen enthusiasm among historians.', 'L’authentification rapide de l’œuvre a suscité un vif engouement parmi les historiens.'),
          extra: ['très'],
          explain: b('L’authentification rapide de l’œuvre + a suscité + un vif engouement + parmi les historiens.', 'Nominalisation initiale + collocation exacte « susciter un vif engouement ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['déceler une trace', b('to detect a subtle clue', 'repérer un indice peu visible')],
          ['démentir une rumeur', b('to refute / deny a rumor', 'déclarer fausse une information qui circule')],
          ['susciter l’engouement', b('to spark widespread enthusiasm', 'provoquer un intérêt passionné')],
          ['un dénouement inespéré', b('an unhoped-for resolution', 'issue heureuse inattendue')],
        ],
      ),
      conj(
        'entreprendre',
        b('Conditionnel passé (hypothetically launching an inquiry or restoration)', 'Conditionnel passé (entreprendre une expertise présumée)'),
        [
          ['j’', 'aurais entrepris'],
          ['tu', 'aurais entrepris'],
          ['il / elle', 'aurait entrepris'],
          ['nous', 'aurions entrepris'],
          ['vous', 'auriez entrepris'],
          ['ils / elles', 'auraient entrepris'],
        ],
        {
          given: [0, 3],
          explain: b('Entreprendre follows prendre: conditionnel of avoir + entrepris.', 'Entreprendre suit prendre : auxiliaire avoir au conditionnel + entrepris.'),
        },
      ),
      mc(
        P.best,
        [
          'Après la restauration complète du châssis, le tableau intégrera dès l’automne les collections permanentes du musée régional, pour le plus grand bonheur de son ancienne propriétaire.',
          'Après que les gens ont réparé le bois autour de la peinture, elle ira au musée bientôt.',
          'Et voilà comment un vieux chauffage a permis de découvrir un trésor magnifique au Québec.',
          'La propriétaire est devenue très riche et a acheté trois nouvelles maisons dans le quartier Saint-Jean.',
        ],
        {
          fr: 'Quelle phrase conclut la brève de Québec grâce à la nominalisation et au ton juste ?',
          explain: b('Nominalization ("Après la restauration complète du châssis") + future consequence ("intégrera... les collections permanentes") creates an effortless C1 closing.', 'Nominalisation initiale et verbe précis (« intégrera les collections permanentes ») pour une clôture C1 nette.'),
        },
      ),
    ],
    [
      b('Swap verbose verb+adverb structures for single exact C1 verbs: déceler, démentir, relater, susciter.', 'Remplacez les périphrases lourdes par un verbe C1 unique : déceler, démentir, relater, susciter.'),
      b('Open follow-up sentences with crisp nominalizations (L’authentification rapide..., Après la restauration...).', 'Enchaînez vos paragraphes grâce aux nominalisations (L’authentification, Après la restauration…).'),
      b('Maintain journalistic caution during ongoing appraisals via conditionnel (appartiendrait à, aurait appartenu).', 'Conservez le conditionnel journalistique tant que l’expertise reste provisoire.'),
    ],
    [
      ['déceler', b('to detect / discern', 'repérer quelque chose de discret ou dissimulé')],
      ['démentir', b('to deny officially / refute', 'infirmer publiquement une information')],
      ['susciter', b('to spark / provoke (interest, debate)', 'faire naître une réaction ou un sentiment')],
      ['un engouement', b('a surge of enthusiasm / craze', 'intérêt soudain et très vif du public')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eea-09-l3-20-min-sprint-architecture', 'tef26-eea-09-l3-sprint-20-minutes-et-nuance'],
    b('20-minute execution & multi-voice nuance', 'Exécution en 20 minutes et polyphonie C1'),
    b('Execute high-stakes C1 news briefs under a 20-minute stopwatch, blending conditional caveats (sous réserve de) and editorial precision.', 'Rédiger sous chrono strict de 20 minutes en intégrant nuances conditionnelles (sous réserve de), citations serrées et arbitrages rédactionnels.'),
    [
      b('Apply the 3 + 14 + 3 minute stopwatch rhythm on any C1 Section A topic', 'Respecter le rythme 3 + 14 + 3 minutes sur n’importe quel fait divers C1'),
      b('Add nuanced C1 qualifications (néanmoins, sous réserve de, toutefois) without word bloat', 'Insérer des nuances C1 (néanmoins, sous réserve de, toutefois) sans allonger le texte'),
      b('Cut editorial fluff ruthlessly during a newsroom desk review', 'Supprimer impitoyablement le remplissage lors d’une relecture de rédaction'),
    ],
    13,
    [
      card(
        b('The 20-Minute Section A Stopwatch (Banking 40 Min for Sec B)', 'Chrono 20 minutes en section A (40 min gardées pour la section B)'),
        b(
          'On exam day, every extra minute spent polishing Section A steals planning time from the 200+ word argumentative letter in Section B. Follow this strict split:\n• **0:00 - 0:03**: Lock in all 5W prompt facts + sketch 3 tight beats.\n• **0:03 - 0:17**: Write **105-125 words** (1 participial opening + 1 conditional caveat + 1 sharp quote or indirect statement + 1 crisp chute).\n• **0:17 - 0:20**: Surgical 4-check audit -> hit **Section B** at minute 20:00!',
          'Le jour du TEF, chaque minute perdue en section A manque ensuite à la lettre argumentative (200+ mots). Tenez ce découpage :\n• **0:00 - 0:03** : relever les faits de l’amorce + plan en 3 temps.\n• **0:03 - 0:17** : rédiger **105 à 125 mots** (1 ouverture participiale + 1 nuance au conditionnel + 1 citation ou discours rapporté + 1 chute).\n• **0:17 - 0:20** : audit en 4 points -> passer à la **section B** à 20:00 !',
        ),
      ),
      doc(
        LEAD_DRONE_PHARE,
        b('Which 3-beat plan executes LEAD_DRONE_PHARE (Gaspé cliff drone, 20-meter wooden hull) cleanest inside 20 minutes?', 'Quel plan en 3 temps traite LEAD_DRONE_PHARE (drone près de Gaspé, coque de 20 mètres) avec le plus de rigueur C1 ?'),
        [
          b('1. Emergency site perimeter + low-tide survey; 2. Conditional 19th-century hypothesis pending wood dating; 3. Brief archaeologist quote + preservation closing.', '1. Périmètre et relevés à marée basse ; 2. Hypothèse historique au conditionnel sous réserve d’expertise ; 3. Citation brève d’archéologue et suite patrimoniale.'),
          b('1. History of navigation since Antiquity; 2. Personal opinion on climate erosion; 3. Selling ship wood to tourists.', '1. Histoire générale de la navigation ; 2. Avis personnel sur le climat ; 3. Vente du bois aux touristes.'),
          b('1. Drone battery malfunction; 2. Calling police to arrest fishermen; 3. Moving the 20-meter hull to Montréal by car.', '1. Panne de drone ; 2. Arrestation de pêcheurs ; 3. Transport de la coque de 20 m en voiture vers Montréal.'),
          b('1. Repeating the entire drone flight; 2. Listing ten random types of fish; 3. Wishing everyone a pleasant summer.', '1. Répéter tout le vol du drone ; 2. Décrire les poissons ; 3. Souhaiter un bon été.'),
        ],
        {
          timer: 35,
          explain: b('Three tight beats stay inside 115 words, preserve every Gaspé lead detail, and showcase C1 hypothesis + attribution.', 'Trois temps serrés tiennent en 115 mots, respectent Gaspé et valorisent hypothèse prudente + citation.'),
        },
      ),
      doc(
        LEAD_CYBER_HOPITAL,
        b('Which sentence continues LEAD_CYBER_HOPITAL (Geneva clinic, 12-minute switch to paper backups) with C1 density?', 'Quelle phrase prolonge LEAD_CYBER_HOPITAL (clinique genevoise, bascule papier en 12 min) au niveau C1 ?'),
        [
          b('Loin de paralyser les soins, cette bascule maîtrisée a permis de maintenir l’ensemble des consultations programmées sans incident majeur.', 'Loin de paralyser les soins, cette bascule maîtrisée a permis de maintenir l’ensemble des consultations programmées sans incident majeur.'),
          b('Les médecins ont donc arrêté de travailler pendant trois jours et ont renvoyé tous les malades chez eux.', 'Les médecins ont donc arrêté de travailler pendant trois jours et ont renvoyé tous les malades chez eux.'),
          b('Moi, je trouve très dangereux que les cliniques utilisent encore des ordinateurs de nos jours.', 'Moi, je trouve très dangereux que les cliniques utilisent encore des ordinateurs de nos jours.'),
          b('À Genève, les ordinateurs se sont réparés tout seuls cinq minutes plus tard sans intervention humaine.', 'À Genève, les ordinateurs se sont réparés tout seuls cinq minutes plus tard sans intervention humaine.'),
        ],
        {
          timer: 35,
          explain: b('"Loin de paralyser les soins, cette bascule maîtrisée..." delivers C1 contrast + nominalization + zero continuity contradiction.', '« Loin de paralyser les soins, cette bascule maîtrisée… » allie contraste C1, nominalisation et cohérence parfaite.'),
        },
      ),
      mc(
        P.best,
        [
          'D’après les archivistes maritimes, le bâtiment aurait sombré lors d’une tempête automnale au XIXe siècle, sous réserve d’une datation dendrochronologique.',
          'Les historiens ont prouvé hier sans aucune analyse que le navire a coulé exactement le 12 octobre 1842.',
          'Le navire aurait peut-être éventuellement sombré un jour dans le passé autrefois.',
          'Selon un promeneur, le bateau venait probablement d’une autre planète.',
        ],
        {
          fr: 'Quelle phrase exprime la datation provisoire de l’épave avec une précision scientifique C1 ?',
          explain: b('Pairs conditionnel passé (aurait sombré) with the exact caveat « sous réserve de » ("subject to / pending").', 'Associe conditionnel passé et réserve méthodologique précise (« sous réserve d’une datation »).'),
        },
      ),
      dlg(
        b('Editorial desk check: cutting fluff on a 20-minute deadline', 'Comité de rédaction : élaguer sous contrainte de 20 minutes'),
        b('Chief Editor Claire reviews your Section A draft in the newsroom three minutes before deadline.', 'La rédactrice en chef Claire relit votre copie trois minutes avant le bouclage.'),
        [['Claire', 'f'], ['Rédacteur', 'm2']],
        [
          [0, 'Tu as écrit « Les chercheurs pensent que le bateau a peut-être coulé vers 1860 » en 14 mots. Resserre cela en style C1 !', 'You wrote “Researchers think the boat maybe sank around 1860” in 14 words. Tighten that into C1 style!'],
          [1, {
            options: [
              'Selon les chercheurs, le navire aurait sombré vers 1860, sous réserve d’expertise.',
              'Les chercheurs croient vraiment que le vieux bateau est allé sous l’eau il y a longtemps.',
              'Peut-être bien que ce navire en bois a fini par couler environ vers 1860 selon eux.',
            ],
            explain: b('Replaces weak « pensent que... peut-être » with conditionnel passé (« aurait sombré ») + caveat (« sous réserve d’expertise »).', 'Remplace « pensent que… peut-être » par le conditionnel passé et « sous réserve d’expertise ».'),
          }],
          [0, 'Parfait. Maintenant remplace la chute « Tout le monde espère que l’épave sera protégée ».', 'Great. Now replace the closing “Everyone hopes the wreck will be protected.”'],
          [1, {
            options: [
              'À l’issue d’un relevé complet, le site fera l’objet d’une protection immédiate avant les grandes marées.',
              'Il faut espérer que tout le monde protège ce joli bateau dans le futur.',
              'Voilà pourquoi il est nécessaire d’aider nos musées maritimes de Gaspésie.',
            ],
            explain: b('Concrete institutional follow-up (« fera l’objet d’une protection immédiate ») beats vague « tout le monde espère ».', 'Une mesure concrète et datée surpasse toute généralité en « il faut espérer ».'),
          }],
        ],
      ),
      dict(
        'Redoutant une dégradation rapide de la coque, les archéologues ont sollicité un relevé d’urgence.',
        {
          voice: 'f2',
          hint: b('Watch silent -s on « les archéologues » and apostrophe « d’urgence ».', 'Attention au pluriel « les archéologues » et à « d’urgence ».'),
        },
      ),
      gap(
        P.completeText,
        'D’après les archives portuaires, le bâtiment ___ au large de Gaspé en 1874. L’équipe reste ___ prudente et n’avance aucune conclusion définitive ___ confirmations scientifiques.',
        [['aurait sombré'], ['néanmoins'], ['sous réserve de']],
        {
          choices: [
            ['aurait sombré', 'sombrera', 'sombre'],
            ['néanmoins', 'par conséquent', 'aussitôt'],
            ['sous réserve de', 'grâce à', 'en raison de'],
          ],
          explain: b('Aurait sombré (conditional allegation), néanmoins (concessive pivot: nevertheless), sous réserve de (pending / subject to).', 'Conditionnel passé (« aurait sombré »), nuance (« néanmoins ») et réserve (« sous réserve de »).'),
        },
      ),
      sort(
        b('Sort each phrasing: Lean C1 compression or Filler to cut under 20-min timer.', 'Classez : Formule C1 dense ou Remplissage à couper sous chrono.'),
        [b('Lean C1 compression', 'Formule C1 dense'), b('Filler to cut', 'Remplissage à couper')],
        [
          ['Loin de céder à la panique, l’équipe a activé la procédure de secours.', 0],
          ['À vrai dire, tout le monde a fait de son mieux pour ne pas paniquer du tout.', 1],
          ['Faute d’authentification immédiate, le tableau reste sous scellés.', 0],
          ['Comme personne n’a encore pu dire si c’est vrai maintenant, on attend.', 1],
          ['Sous réserve de validation, l’exposition ouvrira en novembre.', 0],
          ['En conclusion, cette affaire intéressante montre combien la prudence compte.', 1],
        ],
      ),
      ord(
        P.order,
        'À l’issue d’une expertise minutieuse, le site a été classé sans délai.',
        {
          tr: b('Following a meticulous expert assessment, the site was listed without delay.', 'À l’issue d’une expertise minutieuse, le site a été classé sans délai.'),
          extra: ['beaucoup'],
          explain: b('À l’issue d’une expertise minutieuse, + le site + a été classé + sans délai.', 'Nominalisation temporelle d’ouverture suivie d’un passif bref et précis.'),
        },
      ),
      conj(
        'obtenir',
        b('Conditionnel passé (achieving or securing something conditionally/allegedly)', 'Conditionnel passé (obtenir sous réserve ou selon une source)'),
        [
          ['j’', 'aurais obtenu'],
          ['tu', 'aurais obtenu'],
          ['il / elle', 'aurait obtenu'],
          ['nous', 'aurions obtenu'],
          ['vous', 'auriez obtenu'],
          ['ils / elles', 'auraient obtenu'],
        ],
        {
          given: [0, 3],
          explain: b('Obtenir follows tenir: conditionnel of avoir + obtenu.', 'Obtenir suit tenir : auxiliaire avoir au conditionnel + obtenu.'),
        },
      ),
    ],
    [
      b('Follow the 3 + 14 + 3 stopwatch strictly so Section A never eats into your 40 minutes for Section B.', 'Tenez le rythme 3 + 14 + 3 min pour ne jamais entamer vos 40 minutes de section B.'),
      b('Use « sous réserve de » and « néanmoins » to temper hypotheses with C1 scientific precision.', 'Utilisez « sous réserve de » et « néanmoins » pour nuancer vos hypothèses comme dans la grande presse.'),
      b('Replace « loin de… » + infinitive for brisk contrasts (« Loin de paralyser les soins, cette bascule… »).', 'Exploitez « Loin de + infinitif » pour créer des contrastes nets en peu de mots.'),
    ],
    [
      ['sous réserve de', b('subject to / pending confirmation of', 'à condition que cela soit ensuite confirmé')],
      ['à l’issue de', b('at the conclusion / end of', 'juste après la fin d’une opération')],
      ['un pare-feu', b('a network firewall', 'système informatique protégeant contre les intrusions')],
      ['une coque', b('a ship’s hull', 'carcasse extérieure d’un navire')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eea-09-l4-proofreading-and-c1-drafting', 'tef26-eea-09-l4-relecture-chirurgicale-et-redaction'],
    b('3-minute proofreading & C1 workshop', 'Relecture chirurgicale en 3 min et atelier C1'),
    b('Run a surgical 3-minute C1 proofreading pass over past-participle agreements and dangling participles, then draft a 95-135 word Mont-Saint-Michel continuation.', 'Appliquer la relecture chirurgicale de 3 minutes (accords du participe, anacoluthes) et rédiger une suite de 95 à 135 mots au Mont-Saint-Michel.'),
    [
      b('Catch C1 direct-object participle agreements (les pièces qu’ils avaient enfouies) in 10 seconds', 'Repérer aussitôt l’accord du participe avec COD antéposé (qu’ils avaient enfouies)'),
      b('Audit quotes, subjonctif after craindre/redouter, and conditional accuracy in 3 minutes', 'Vérifier incises, subjonctif après craindre/redouter et conditionnels en 3 minutes'),
      b('Write a press-grade 95-135 word continuation of the Mont-Saint-Michel discovery', 'Rédiger une suite de presse C1 de 95 à 135 mots sur la découverte au Mont-Saint-Michel'),
    ],
    13,
    [
      tip(
        b('The 3-Minute C1 Surgical Proofreading Pass', 'La relecture chirurgicale C1 en 3 minutes'),
        b(
          'Dedicate minutes 17-20 of Section A solely to hunting **four C1 score killers**:\n1. **COD placed before avoir**: *les traces que la mer avait **recouvertes*** (never *recouvert*).\n2. **Subjonctif after verbs of fear**: *Craignant que la marée **n’efface** les marques* (with optional *ne explétif*).\n3. **Dangling participles**: verify the subject right after any comma matches the opening participle.\n4. **Quote punctuation**: `« … », a souligné X.`',
          'Consacrez les minutes 17 à 20 de la section A à traquer **quatre fautes pénalisantes au C1** :\n1. **COD placé avant avoir** : *les traces que la mer avait **recouvertes*** (et non *recouvert*).\n2. **Subjonctif après craindre / redouter** : *Craignant que la marée **n’efface** ces marques*.\n3. **Anacoluthe participiale** : même sujet avant et après la virgule.\n4. **Ponctuation des guillemets** : `« … », a souligné X.`',
        ),
      ),
      doc(
        LEAD_MONUMENT_SABLE,
        b('Which constraints in LEAD_MONUMENT_SABLE must appear accurately in your continuation?', 'Quelles contraintes de LEAD_MONUMENT_SABLE doivent rester intactes dans votre récit ?'),
        [
          b('Equinox low tide off Mont-Saint-Michel, blackened oak stakes emerging from a sandbank, and coastal archaeologists arriving before the rising tide.', 'Marée basse d’équinoxe au Mont-Saint-Michel, pieux de chêne noirci sur un banc de sable et intervention avant la remontée des eaux.'),
          b('A wooden bridge built last year across a river near Bordeaux.', 'Un pont en bois construit l’an dernier sur un fleuve près de Bordeaux.'),
          b('A sunken modern fishing boat recovered by crane in winter.', 'Un chalutier moderne renfloué par grue en plein hiver.'),
          b('An excavation under a Roman street in downtown Nîmes.', 'Une fouille sous une rue romaine au centre de Nîmes.'),
        ],
      ),
      mc(
        P.best,
        [
          'L’équipe a mis au jour une borne délimitant d’anciens marais salants médiévaux que la baie avait enfouis depuis des siècles.',
          'L’équipe a mis au jour une borne délimitant d’anciens marais salants médiévaux que la baie avait enfoui depuis des siècles.',
          'En brossant les sédiments humides, une ancienne borne médiévale a soudain émergé avec précision.',
          'Craignant que la marée montante effacera les traces, ils ont pris une photo rapide.',
        ],
        {
          fr: 'Quelle phrase ne contient ni faute d’accord du participe, ni anacoluthe, ni faute de mode après « craignant que » ?',
          explain: b('Enfouis agrees masculine plural with « d’anciens marais salants » placed before avait via que; option 2 drops the -s, option 3 dangles the gerund, option 4 uses future after craignant que.', '« Enfouis » s’accorde au masculin pluriel avec « marais salants » ; les autres choix contiennent accord manqué, anacoluthe ou futur fautif.'),
        },
      ),
      mc(
        P.best,
        [
          'Dès le milieu de l’après-midi, la mer avait déjà recouvert le vestige désormais archivé numériquement en trois dimensions par l’institut régional.',
          'Et puis la mer est revenue l’après-midi et on n’a plus jamais rien vu de ces morceaux de bois.',
          'Les archéologues ont dit que la marée a pris les pieux mais tout le monde était content.',
          'Finalement, cette découverte incroyable montre que les plages cachent plein de secrets anciens.',
        ],
        {
          fr: 'Quelle chute C1 conclut la course contre la marée montante avec densité et élégance ?',
          explain: b('Plus-que-parfait rapidity (avait déjà recouvert) paired with appositive archival precision (archivé numériquement en trois dimensions) provides a sleek C1 ending.', 'Rapidité du plus-que-parfait et précision technique (« archivé numériquement en trois dimensions ») signent une chute C1 élégante.'),
        },
      ),
      gap(
        P.completeText,
        'En dégageant le sable, l’équipe a ___ une ancienne limite portuaire que la mer ___ pendant cinq siècles, et dont l’origine ___ antérieure à 1500.',
        [['mis au jour'], ['avait enfouie'], ['serait']],
        {
          choices: [
            ['mis au jour', 'mise au jour', 'mises au jour'],
            ['avait enfouie', 'avait enfoui', 'avait enfouis'],
            ['serait', 'sera', 'a été'],
          ],
          explain: b('After avoir, a direct object placed AFTER the verb (« une ancienne limite ») leaves the participle invariable (« mis au jour »). When placed BEFORE via « que », it agrees (« avait enfouie »). Estimate uses conditionnel (« serait »).', 'COD placé après avoir : invariable (« mis au jour une limite »). COD placé avant par « que » : accord féminin (« avait enfouie »). Estimation prudente au conditionnel (« serait »).'),
        },
      ),
      sort(
        b('Sort each sentence: Spotless C1 grammar or Contains an agreement / subjunctive trap.', 'Classez : Grammaire C1 irréprochable ou Contient un piège d’accord / subjonctif.'),
        [b('Spotless C1 grammar', 'Grammaire C1 irréprochable'), b('Contains a C1 trap', 'Piège grammatical C1')],
        [
          ['Les pièces de chêne que les chercheurs avaient prélevées partent au laboratoire.', 0],
          ['Les pièces de chêne que les chercheurs avaient prélevé partent au laboratoire.', 1],
          ['Redoutant que le courant n’emporte les relevés, ils ont travaillé sans relâche.', 0],
          ['Redoutant que le courant emportera les relevés, ils ont travaillé sans relâche.', 1],
        ],
      ),
      ord(
        P.order,
        'Une fois les relevés achevés, la mer a rapidement recouvert le vestige.',
        {
          tr: b('Once the surveys were completed, the sea quickly covered the relic again.', 'Une fois les relevés achevés, la mer a rapidement recouvert le vestige.'),
          extra: ['pendant'],
          explain: b('Une fois les relevés achevés, + la mer + a rapidement recouvert + le vestige.', 'Tournure elliptique dense « Une fois + participe passé » pour compresser le récit.'),
        },
      ),
      conj(
        'préserver',
        b('Plus-que-parfait (what mud or silence had preserved earlier)', 'Plus-que-parfait (ce qui avait été préservé antérieurement)'),
        [
          ['j’', 'avais préservé'],
          ['tu', 'avais préservé'],
          ['il / elle', 'avait préservé'],
          ['nous', 'avions préservé'],
          ['vous', 'aviez préservé'],
          ['ils / elles', 'avaient préservé'],
        ],
        {
          given: [0, 3],
          explain: b('Imparfait of avoir + préservé (watch the two acute accents é-é).', 'Imparfait d’avoir + participe préservé.'),
        },
      ),
      say(
        '« Ce témoin fugace nous renseigne avec une rare précision sur le tracé côtier d’autrefois », a souligné la chercheuse responsable.',
        b('“This fleeting witness informs us with rare precision about the coastal layout of bygone times,” underlined the lead researcher.', '« Ce témoin fugace nous renseigne avec une rare précision sur le tracé côtier d’autrefois », a souligné la chercheuse responsable.'),
        { tip: b('Keep a crisp pace through « rare précision » and pause lightly at the closing guillemet.', 'Articulez nettement « rare précision » avant la courte pause sur le guillemet fermant.') },
      ),
      write(
        b('Workshop: Continue the Mont-Saint-Michel discovery (95-135 words)', 'Atelier : poursuivre la brève du Mont-Saint-Michel (95-135 mots)'),
        b('Continue LEAD_MONUMENT_SABLE in C1 style: during an unusually low equinox tide off Mont-Saint-Michel, two walkers spot blackened oak stakes emerging from a sandbank and coastal archaeologists rush out before the tide returns. Write 95-135 words with participial compression, clean COD agreements, conditionnel journalistique, one quote, and a sharp closing.', 'Poursuivez LEAD_MONUMENT_SABLE au niveau C1 : lors d’une grande marée au large du Mont-Saint-Michel, des pieux de chêne noirci apparaissent et les archéologues interviennent avant la remontée des eaux. Rédigez 95 à 135 mots : participiale en tête, accord irréprochable, conditionnel d’estimation, citation brève et chute nette.'),
        95,
        135,
        [
          b('Respects Mont-Saint-Michel, low equinox tide, oak stakes, and rising-water deadline', 'Fidèle au Mont-Saint-Michel, à la marée basse, aux pieux de chêne et à la remontée des eaux'),
          b('Includes 1 participial clause, 1 COD-before-avoir agreement, and conditionnel caveat', 'Intègre 1 participiale, 1 accord COD antéposé et 1 estimation au conditionnel'),
          b('95-135 words audited in 3 minutes with zero dangling participles', 'Longueur de 95 à 135 mots vérifiée sans aucune anacoluthe ni faute d’accord'),
        ],
        'En dégageant prudemment les sédiments humides, l’équipe a mis au jour une borne délimitant d’anciens marais salants médiévaux que la baie avait enfouis depuis des siècles. Craignant que la marée montante n’efface rapidement ces traces fragiles, les spécialistes ont réalisé en moins d’une heure des relevés photographiques complets et prélevé deux échantillons de bois. Selon les premières estimations, l’installation remonterait à la fin du XVe siècle, sous réserve d’une datation en laboratoire. « Ce témoin fugace nous renseigne avec une rare précision sur le tracé côtier d’autrefois », a souligné la chercheuse responsable. Dès le milieu de l’après-midi, la mer avait déjà recouvert le vestige désormais archivé numériquement en trois dimensions par l’institut régional.',
        {
          phrases: ['En dégageant prudemment...', 'que la baie avait enfouis', 'Craignant que la marée montante n’efface', 'remonterait à', 'sous réserve d’une datation'],
          modelNote: b('113 words: participial compression, exact masculine plural COD agreement (enfouis), subjunctive + ne explétif (n’efface), conditional estimate, quote, and 3D archival closing.', '113 mots : gérondif sans anacoluthe, accord « enfouis », subjonctif après « craignant que », conditionnel, citation et chute technologique.'),
        },
      ),
    ],
    [
      b('When the object follows avoir (« l’équipe a mis au jour une borne »), the participle stays invariable; when it precedes via que (« les marais qu’elle avait enfouis »), it agrees!', 'Accord avec avoir uniquement si le COD précède (« les marais qu’elle avait enfouis »), jamais s’il suit (« a mis au jour une borne »).'),
      b('Use craindre que / redouter que + (ne) + subjonctif to report urgent field precautions with C1 flair.', 'Employez craindre que / redouter que + ne + subjonctif pour exprimer l’urgence technique.'),
      b('Reserve the final 3 minutes of your 20-minute Section A slot strictly for agreement, subjunctive, and quote auditing.', 'Gardez 3 minutes finales uniquement pour relire accords, subjonctifs et ponctuation des incises.'),
    ],
    [
      ['une marée d’équinoxe', b('an equinoctial tide (extreme high/low)', 'grande marée d’amplitude exceptionnelle')],
      ['des marais salants', b('salt pans / salt-harvesting marshes', 'bassins côtiers servant à récolter le sel')],
      ['fugace', b('fleeting / short-lived', 'qui ne dure que très peu de temps')],
      ['un vestige', b('an ancient trace / relic', 'trace matérielle ancienne du passé')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eea-09-l5-graded-assignment', 'tef26-eea-09-l5-devoir-note-tef'],
    b('Graded TEF Assignment: C1 Press Sprint', 'Devoir noté type TEF : sprint de presse C1'),
    b('Complete a timed C1 TEF assessment across Besançon observatory and Montreal poetry-manuscript leads, surgical grammar checks, and a 20-minute 95-135 word capstone.', 'Réussir un devoir noté type TEF C1 sur chronomètre à Besançon, poème inédit à Montréal, syntaxe d’élite et sprint rédactionnel final de 95 à 135 mots en 20 minutes.'),
    [
      b('Resolve 8 timed C1 editorial, agreement, and synthesis drills under 35-second timers', 'Réussir 8 items C1 chronométrés (35 secondes) sur style de presse et accords'),
      b('Synthesize participial hooks, conditionnel caveats, and exact C1 verbs seamlessly', 'Combiner participiales, réserves au conditionnel et verbes C1 exacts'),
      b('Produce a polished 95-135 word Besançon observatory continuation in 20 minutes flat', 'Rédiger en 20 minutes une suite de presse C1 irréprochable de 95 à 135 mots sur Besançon'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: C1 Press-Grade Prose in 20 Minutes', 'Devoir noté type TEF : sprint de presse C1 en 20 minutes'),
        b(
          '**Exam Conditions**: Answer the 8 timed C1 items cleanly (35 seconds per diagnostic item, zero penalty on TEF), then write your **95-135 word** capstone article inside **20 minutes total** (**3 min plan + 14 min draft + 3 min audit**) so **40 minutes remain** for Section B. Showcase appositive participles, exact action verbs, *conditionnel journalistique*, one tight quote, and spotless agreement.',
          '**Conditions d’examen** : répondez aux 8 items C1 sous chrono de 35 s (zéro point négatif au TEF), puis rédigez votre article final (**95 à 135 mots**) en **20 minutes** (**3 min plan + 14 min rédaction + 3 min audit**) afin de garder **40 minutes** pour la section B. Exigez participiales, verbes justes, conditionnel d’information, citation et accords parfaits.',
        ),
      ),
      doc(
        LEAD_EXAM_CHRONOMETRE,
        b('Which C1 opening continues LEAD_EXAM_CHRONOMETRE (Besançon observatory cellar, 1898 brass chronograph still running) without a dangling participle?', 'Quelle ouverture C1 prolonge LEAD_EXAM_CHRONOMETRE (cave de Besançon, chronomètre de 1898 actif) sans aucune anacoluthe ?'),
        [
          b('Interloqué par la régularité du mécanisme centenaire, le technicien a aussitôt suspendu l’inventaire pour alerter le conservateur du patrimoine.', 'Interloqué par la régularité du mécanisme centenaire, le technicien a aussitôt suspendu l’inventaire pour alerter le conservateur du patrimoine.'),
          b('En ouvrant la trappe derrière la boiserie, un tic-tac mystérieux résonnait encore dans la cave.', 'En ouvrant la trappe derrière la boiserie, un tic-tac mystérieux résonnait encore dans la cave.'),
          b('Le technicien a mis le vieux chronomètre dans sa poche pour vérifier l’heure dans le bus de Besançon.', 'Le technicien a mis le vieux chronomètre dans sa poche pour vérifier l’heure dans le bus de Besançon.'),
          b('Daté de 1898, le conservateur a regardé le métal brillant de l’instrument centenaire.', 'Daté de 1898, le conservateur a regardé le métal brillant de l’instrument centenaire.'),
        ],
        {
          timer: 35,
          explain: b('Interloqué refers cleanly to le technicien; option 2 dangles En ouvrant (the ticking sound didn’t open the hatch!), and option 4 says the curator is dated 1898!', '« Interloqué » renvoie exactement au technicien ; les choix 2 et 4 commettent des anacoluthes absurdes.'),
        },
      ),
      doc(
        LEAD_EXAM_MANUSCRIT,
        b('Which continuation of LEAD_EXAM_MANUSCRIT (Montreal donated 1920 dictionary, folded unpublished poem) hits authentic C1 register?', 'Quelle suite de LEAD_EXAM_MANUSCRIT (dictionnaire de 1920 à Montréal, poème inédit) offre la meilleure tenue C1 ?'),
        [
          b('Sollicité sans délai, un spécialiste de littérature québécoise aurait décelé des corrections manuscrites typiques de l’auteur, sous réserve d’une analyse de l’encre.', 'Sollicité sans délai, un spécialiste de littérature québécoise aurait décelé des corrections manuscrites typiques de l’auteur, sous réserve d’une analyse de l’encre.'),
          b('La relieuse a gardé le papier chez elle pendant dix ans pour le vendre aux enchères plus tard.', 'La relieuse a gardé le papier chez elle pendant dix ans pour le vendre aux enchères plus tard.'),
          b('En pliant les deux feuilles violettes, le dictionnaire de Montréal a révélé son propre auteur.', 'En pliant les deux feuilles violettes, le dictionnaire de Montréal a révélé son propre auteur.'),
          b('Tout le monde à Montréal sait maintenant que tous les vieux livres cachent des poèmes.', 'Tout le monde à Montréal sait maintenant que tous les vieux livres cachent des poèmes.'),
        ],
        {
          timer: 35,
          explain: b('Passive participial hook (Sollicité sans délai) + conditionnel passé (aurait décelé) + scientific caveat (sous réserve de) delivers pure C1 press prose.', 'Ouverture participiale sobre, conditionnel prudent (« aurait décelé ») et réserve méthodologique exacte.'),
        },
      ),
      mc(
        P.best,
        [
          'En examinant les registres qu’avaient tenus les anciens astronomes, l’équipe a établi que l’appareil aurait été isolé lors des travaux de 1954.',
          'En examinant les registres qu’avaient tenu les anciens astronomes, l’équipe a établi que l’appareil était mis là en 1954.',
          'Les registres ayant examiné les astronomes, le chronomètre s’était isolé tout seul en 1954.',
          'L’équipe a dit que les anciens astronomes ont oublié leur montre hier dans le bureau.',
        ],
        {
          timer: 35,
          fr: 'Quelle phrase combine concordance, accord du participe avec COD antéposé et conditionnel journalistique ?',
          explain: b('Note the inverted subject inside the relative clause: les registres (m. pl.) qu’avaient tenus les anciens astronomes! Plus aurait été isolé.', 'Accord masculin pluriel « qu’avaient tenus » avec « les registres » (malgré le sujet inversé) et conditionnel passé passif « aurait été isolé ».'),
        },
      ),
      mc(
        P.best,
        [
          'Authentifiés sans réserve par les experts, les feuillets rejoindront prochainement la réserve précieuse des archives municipales.',
          'Voilà un très joli poème qui prouve qu’il ne faut jamais jeter les dictionnaires anciens.',
          'Les bibliothécaires ont lu le poème à haute voix et ensuite tout le monde est parti déjeuner.',
          'Le poète québécois est venu remercier lui-même la relieuse pour son magnifique travail.',
        ],
        {
          timer: 35,
          fr: 'Quelle chute C1 conclut la découverte du poème de 1920 avec concision et crédibilité ?',
          explain: b('Plural appositive participle (Authentifiés sans réserve) + crisp future outcome (rejoindront la réserve précieuse); avoids reviving a poet from the 1920s!', 'Participe apposé précis et suite institutionnelle crédible sans anachronisme ni cliché.'),
        },
      ),
      gap(
        P.completeText,
        '___ derrière une boiserie, la niche renfermait une horloge qu’un ancien directeur ___ lors des rénovations ; le mécanisme ___ sans interruption pendant des décennies.',
        [['Dissimulée'], ['avait isolée'], ['aurait fonctionné']],
        {
          choices: [
            ['Dissimulée', 'Dissimulé', 'Dissimulant'],
            ['avait isolée', 'avait isolé', 'avait isolés'],
            ['aurait fonctionné', 'fonctionnera', 'fonctionne'],
          ],
          explain: b('Dissimulée agrees feminine singular with la niche; avait isolée agrees feminine singular with une horloge (COD preceding avoir via qu’); aurait fonctionné gives the conditional hypothesis.', 'Accord féminin « Dissimulée » avec la niche, « avait isolée » avec « une horloge » (COD antéposé) et conditionnel passé « aurait fonctionné ».'),
        },
      ),
      gap(
        P.completeText,
        'La découverte ___ par la relieuse a suscité un vif intérêt ; l’exposition des feuillets s’ouvrira ___ une restauration délicate, menée ___ dans les ateliers municipaux.',
        [['mise au jour'], ['sous réserve d’'], ['sans heurt']],
        {
          choices: [
            ['mise au jour', 'mis au jour', 'mises au jour'],
            ['sous réserve d’', 'à cause d’', 'en dépit d’'],
            ['sans heurt', 'par mégarde', 'à parts égales'],
          ],
          explain: b('Here « découverte » is a feminine noun directly qualified by the participle « mise au jour » (brought to light -> feminine agreement mise!). Plus « sous réserve d’une restauration » and « sans heurt ».', 'Participe épithète accordé avec « découverte » (« mise au jour »), « sous réserve d’une restauration » et « sans heurt ».'),
        },
      ),
      ord(
        P.order,
        'Authentifié sans réserve par les conservateurs, le manuscrit intégrera bientôt les collections publiques.',
        {
          tr: b('Authenticated without reservation by curators, the manuscript will soon join public collections.', 'Authentifié sans réserve par les conservateurs, le manuscrit intégrera bientôt les collections publiques.'),
          extra: ['très'],
          explain: b('Authentifié sans réserve par les conservateurs, + le manuscrit + intégrera bientôt + les collections publiques.', 'Participe passé apposé en tête accordé au masculin singulier avec « le manuscrit ».'),
        },
      ),
      conj(
        'concevoir',
        b('Conditionnel passé (how a craftsman or architect had allegedly designed something)', 'Conditionnel passé (concevoir un mécanisme ou un plan)'),
        [
          ['j’', 'aurais conçu'],
          ['tu', 'aurais conçu'],
          ['il / elle', 'aurait conçu'],
          ['nous', 'aurions conçu'],
          ['vous', 'auriez conçu'],
          ['ils / elles', 'auraient conçu'],
        ],
        {
          given: [0, 3],
          explain: b('Conditionnel of avoir + conçu (remember the cedilla ç before u!).', 'Auxiliaire avoir au conditionnel + conçu (cédille devant u).'),
        },
      ),
      dict(
        'L’horloger chargé de l’expertise a salué une mécanique d’une précision presque intacte.',
        {
          voice: 'm2',
          hint: b('Watch masculine « chargé » (refers to l’horloger) and feminine « intacte » (refers to mécanique).', 'Attention aux accords : « chargé » (horloger) et « intacte » (mécanique).'),
        },
      ),
      write(
        b('Capstone TEF Section A: The 1898 Besançon Chronograph (95-135 words)', 'Épreuve finale section A : le chronomètre de 1898 à Besançon (95-135 mots)'),
        b('Continue LEAD_EXAM_CHRONOMETRE in 20 minutes flat (leaving 40 minutes for Section B): during a cellar inventory at the old municipal observatory in Besançon, a technician uncovers a sealed 1898 brass marine chronograph still ticking steadily behind a wooden panel. Write 95-135 words using participial compression, clean COD agreement, conditionnel journalistique, one vivid quote, and a crisp C1 closing.', 'Poursuivez LEAD_EXAM_CHRONOMETRE en 20 minutes exactes (pour garder 40 minutes à la section B) : dans les caves de l’ancien observatoire de Besançon, un agent découvre un chronomètre de marine de 1898 toujours en marche derrière une boiserie. Rédigez 95 à 135 mots : ouverture participiale, accord du participe, conditionnel d’information, citation courte et chute C1 nette.'),
        95,
        135,
        [
          b('Preserves Besançon observatory cellar, 1898 brass marine chronograph, and steady ticking', 'Fidèle à Besançon, aux caves de l’observatoire, au chronomètre de 1898 en laiton et au balancier actif'),
          b('Uses appositive participle, COD-before-avoir agreement, and conditionnel passé', 'Contient participe apposé, accord COD antéposé et conditionnel passé journalistique'),
          b('95-135 words executed within 20 minutes with one sharp quote and clean closing', '95 à 135 mots bouclés en 20 minutes avec citation brève et chute patrimoniale'),
        ],
        'Interloqué par la régularité du mécanisme centenaire, le technicien a aussitôt suspendu l’inventaire pour alerter le conservateur du patrimoine. En examinant les registres d’entretien qu’avaient tenus les anciens astronomes, l’équipe a établi que l’horloge de précision aurait été isolée dans ce caisson étanche afin de préserver son étalonnage lors des travaux de 1954. Un maître horloger dépêché sur place le lendemain matin a confirmé que le mouvement en laiton n’avait subi qu’un décalage infime malgré près de sept décennies d’oubli complet. « C’est comme si le temps s’était suspendu à l’abri de la poussière », a confié le conservateur, admiratif. Authentifié sans réserve par les experts, le chronomètre rejoindra prochainement les vitrines de la salle principale du musée horloger local.',
        {
          phrases: ['Interloqué par la régularité...', 'qu’avaient tenus les anciens astronomes', 'aurait été isolée', 'Authentifié sans réserve'],
          modelNote: b('116 words: clean participial opening and closing, inverted-subject COD agreement (tenus), conditional hypothesis, vivid horology quote, and museum-display finale.', '116 mots : participes apposés en ouverture et clôture, accord « qu’avaient tenus », conditionnel passif, citation saisissante et chute muséale.'),
        },
      ),
    ],
    [
      b('Stick strictly to the 20-minute ceiling on Section A (3 min plan, 14 min write, 3 min surgical audit) so 40 minutes remain for Section B.', 'Respectez strictement le plafond de 20 minutes en section A (3 + 14 + 3 min) pour protéger vos 40 minutes en section B.'),
      b('Pair appositive participles with exact subject matching to compress causes cleanly without anacoluthes.', 'Maîtrisez les participes apposés sans faute de sujet pour densifier votre ouverture et votre chute.'),
      b('Watch inverted subjects inside relative clauses when checking COD agreements (« les registres qu’avaient tenus les astronomes »).', 'Repérez le COD antéposé même lorsque le sujet est inversé (« qu’avaient tenus les astronomes »).'),
      b('Close C1 press briefs on concrete institutional or archival outcomes rather than moral reflections.', 'Achevez les brèves C1 sur une mesure concrète (classement, vitrine, archivage) et jamais sur une morale.'),
    ],
    [
      ['interloqué(e)', b('startled / taken aback', 'vivement étonné par quelque chose d’inattendu')],
      ['un étalonnage', b('precision calibration', 'réglage exact d’un instrument de mesure')],
      ['dépêché sur place', b('dispatched promptly to the scene', 'envoyé rapidement sur les lieux')],
      ['infime', b('minute / negligible (tiny)', 'extrêmement petit, presque imperceptible')],
      ['un caisson étanche', b('a sealed / airtight casing', 'boîtier fermé hermétiquement contre l’air et la poussière')],
    ],
  ),
];

export default lessons;
