import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At C2 level, reading literary criticism demands razor-sharp sensitivity to form: how an extended metaphor structures a chapter, how free indirect discourse blurs narrator and character, and how a sudden register shift turns solemn prose into biting irony. Train on dense French critical excerpts.',
    'Au niveau C2, lire la critique littéraire exige une attention aiguë à la forme : comment une métaphore filée organise un chapitre, comment le discours indirect libre trouble la frontière entre narrateur et personnage, ou comment une rupture de registre renverse le ton en ironie mordante.',
  ),
  outcomes: [
    b('Distinguish métaphore filée, isotopie, métonymie, synecdoque, and oxymore with precision', 'Distinguer avec rigueur métaphore filée, isotopie, métonymie, synecdoque et oxymore'),
    b('Identify focalisation shifts and free indirect discourse markers in prose analysis', 'Repérer les glissements de focalisation et les indices du discours indirect libre'),
    b('Analyse antiphrasis, litotes, parodic pastiche, and tonal register ruptures', 'Analyser antiphrase, litote, pastiche et ruptures de registre'),
    b('Draft a C2 micro-commentary linking stylistic devices directly to semantic effect', 'Rédiger un micro-commentaire C2 articulant procédé formel et effet de sens'),
  ],
};

const CRIT_METAPHOR: Doc = {
  look: 'page',
  title: b('Critical study – Maritime isotopy of grief', 'Étude critique – L’isotopie maritime du deuil'),
  source: b('Literary criticism excerpt (C2)', 'Extrait de critique littéraire (C2)'),
  text: 'Sous la plume de l’auteur, le deuil ne s’énonce jamais à nu : une isotopie maritime, discrète d’abord puis envahissante, convertit la demeure familiale en vaisseau échoué. Les volets claquent comme des voiles déchirées ; l’escalier grince telle une coque fatiguée par la houle.\n\nPar cette métaphore filée, le roman évite tout épanchement larmoyant : l’affect se dit obliquement dans la matière même du décor, jusqu’à cet oxymore final d’une « immobile dérive » qui condense la stupeur des survivants.',
};

const CRIT_FOCAL: Doc = {
  look: 'page',
  title: b('Critical study – Shifting point of view', 'Étude critique – Jeux de focalisation'),
  source: b('Narratology review (C2)', 'Revue de narratologie (C2)'),
  text: 'Tout le chapitre joue d’un glissement imperceptible de la focalisation interne au discours indirect libre. Lorsque le texte note : « Demain, sans faute, il quitterait cette ville ingrate et l’on verrait bien qui avait raison », aucun verbe introducteur ne vient signaler la pensée du protagoniste.\n\nLe narrateur semble un instant épouser cette grandiloquence naïve, avant qu’un brutal retour à la focalisation externe — réduisant soudain le héros à sa silhouette voûtée sous la pluie — ne rétablisse une distance glacée.',
};

const CRIT_IRONY: Doc = {
  look: 'article',
  title: b('Critical study – Anatomy of a satirical pamphlet', 'Étude critique – Anatomie d’une satire'),
  source: b('Style & rhetoric essay (C2)', 'Essai de stylistique (C2)'),
  text: 'Tout l’art du pamphlet repose sur une feinte déférence : l’auteur pare d’abord la commission administrative d’épithètes pompeuses, louant « l’infatigable sagacité de ses synthèses trimestrielles », avant qu’une chute sèche, empruntée au registre le plus trivial, ne dégonfle d’un seul coup l’enflure rhétorique.\n\nLà réside l’efficace de la rupture de registre : en faisant succéder au style soutenu une formule de comptoir, le texte transforme l’éloge hyperbolique en antiphrase implacable.',
};

const C = 'rd-literary-criticism-c2';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['literary-criticism-c2-metaphor-isotopy', 'critique-litteraire-c2-metaphore-isotopie'],
    b('Metaphor, isotopy & figurative design', 'Métaphore, isotopie et architecture figurée'),
    b('Dissect extended metaphors, semantic isotopies, synecdoche, and oxymoron in C2 critical prose.', 'Analyser métaphore filée, isotopie sémantique, synecdoque et oxymore dans un essai critique C2.'),
    [
      b('Tell apart métaphore filée, isotopie, métonymie, and synecdoque accurately', 'Distinguer avec précision métaphore filée, isotopie, métonymie et synecdoque'),
      b('Explain how figurative networks convey emotion indirectly (obliquement)', 'Expliquer comment un réseau figuré traduit l’émotion de manière oblique'),
      b('Interpret condensed paradoxes such as oxymore within a narrative arc', 'Interpréter la condensation sémantique d’un oxymore en clôture'),
    ],
    13,
    [
      card(
        b('Beyond “an image”: C2 figurative precision', 'Dépasser le flou : précision rhétorique C2'),
        b(
          'At C2, calling a figure *« une image »* is insufficient. Distinguish **une isotopie** (a recurring lexical network across a text, e.g., waves, hull, sails), **une métaphore filée** (an extended metaphor developed across several sentences), **une métonymie** (contiguity: *lire Balzac*, *boire un verre*), **une synecdoque** (part for whole: *une voile à l’horizon* for a ship), and **un oxymore** (two contradictory terms fused syntactically: *une immobile dérive*).',
          'Au niveau C2, parler vaguement d’« image » ne suffit plus. Distinguez **l’isotopie** (réseau lexical récurrent dans un texte), **la métaphore filée** (métaphore prolongée sur plusieurs phrases), **la métonymie** (lien de contiguïté : *boire un verre*), **la synecdoque** (la partie pour le tout : *une voile* pour un navire) et **l’oxymore** (alliance directe de deux contraires : *une immobile dérive*).',
        ),
        {
          ex: [
            ['La demeure devient navire : la métaphore filée transforme le décor en drame intérieur.', 'The house becomes a ship: the extended metaphor turns the setting into inner drama.'],
            ['L’oxymore « immobile dérive » fige la douleur dans un paradoxe saisissant.', 'The oxymoron “motionless drift” freezes grief inside a striking paradox.'],
          ],
        },
      ),
      flash(
        b('C2 figurative terminology', 'Terminologie des figures C2'),
        [
          ['une métaphore filée', b('an extended, sustained metaphor', 'métaphore développée sur tout un passage')],
          ['une isotopie', b('recurring semantic field across a text', 'réseau cohérent de termes d’un même domaine')],
          ['une synecdoque', b('part-for-whole / whole-for-part trope', 'désignation du tout par la partie (ou inversement)')],
          ['une métonymie', b('substitution by contiguity or cause', 'glissement par voisinage logique ou matériel')],
          ['un oxymore', b('syntactic fusion of two opposites', 'alliance immédiate de deux termes contradictoires')],
        ],
      ),
      doc(
        CRIT_METAPHOR,
        b('Why does the critic praise the maritime extended metaphor in this novel?', 'Pourquoi le critique salue-t-il le recours à la métaphore filée maritime ?'),
        [
          b('It expresses grief obliquely through the house’s decay, avoiding tearful melodrama.', 'Elle dit le deuil obliquement à travers le décor, en évitant tout pathos larmoyant.'),
          b('It provides accurate nautical vocabulary for an adventure at sea.', 'Elle documente avec réalisme une traversée maritime périlleuse.'),
          b('It simplifies the plot so readers need not interpret any symbols.', 'Elle simplifie l’intrigue en supprimant toute épaisseur symbolique.'),
          b('It proves the narrator has never visited an inland city.', 'Elle démontre que le narrateur ignore tout du monde urbain.'),
        ],
        {
          explain: b('The text highlights that « le roman évite tout épanchement larmoyant : l’affect se dit obliquement dans la matière même du décor ».', 'La figure évite l’épanchement direct en projetant l’affect sur la maison-navire.'),
        },
      ),
      doc(
        CRIT_METAPHOR,
        b('What stylistic function does the closing oxymoron « immobile dérive » perform?', 'Quel rôle joue l’oxymore final « immobile dérive » ?'),
        [
          b('It condenses the survivors’ paralysed disorientation into a single paradox.', 'Il condense dans un paradoxe la stupeur paralysée des survivants.'),
          b('It announces a sudden voyage across the Atlantic Ocean.', 'Il annonce un départ soudain vers le grand large.'),
          b('It corrects an earlier grammatical error in the narrator’s description.', 'Il rectifie une incohérence temporelle dans la description.'),
          b('It softens the novel’s ending into lighthearted comic relief.', 'Il allège le dénouement par une touche comique inattendue.'),
        ],
        {
          explain: b('« immobile » (paralysis/stupor) + « dérive » (loss of bearings) fuses into « la stupeur des survivants ».', 'L’oxymore unit immobilité et perte de repères pour cristalliser la stupeur.'),
        },
      ),
      sort(
        b('Sort each example: Metaphor / Oxymoron or Metonymy / Synecdoche?', 'Classez : métaphore / oxymore ou métonymie / synecdoque ?'),
        [b('Metaphor / Oxymoron', 'Métaphore / Oxymore'), b('Metonymy / Synecdoche', 'Métonymie / Synecdoque')],
        [
          ['Une obscure clarté (Corneille)', 0],
          ['Une voile paraît à l’horizon (navire)', 1],
          ['Ce lion s’élance au combat (héros)', 0],
          ['Respecter les cheveux blancs (la vieillesse)', 1],
          ['Le soleil noir de la mélancolie', 0],
          ['Lire un Flaubert dans le train', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['le comparant', b('figurative vehicle / image source', 'terme imagé qui sert à comparer')],
          ['le comparé', b('literal subject / tenor', 'réalité évoquée par la figure')],
          ['un épanchement', b('effusive outpouring of emotion', 'expression abondante et peu retenue d’un sentiment')],
          ['obliquement', b('indirectly / at an angle', 'par un détour suggestif')],
          ['à nu', b('baldly / stripped of disguise', 'directement, sans voile ni détour')],
        ],
      ),
      gap(
        P.complete,
        'La force de cette ___ filée tient à ce qu’elle conjure tout pathos : la douleur se donne à lire ___ dans la dégradation du décor.',
        [['métaphore'], ['obliquement']],
        {
          choices: [
            ['métaphore', 'ponctuation', 'syntaxe'],
            ['obliquement', 'bruyamment', 'lourdement'],
          ],
          explain: b('métaphore filée = extended metaphor; obliquement = indirectly through visual cues.', 'Une métaphore filée dit le sentiment obliquement plutôt que frontalement.'),
        },
      ),
      ord(
        P.order,
        'Cette alliance de termes contradictoires confère à la phrase une tension tragique.',
        {
          tr: 'This pairing of contradictory terms lends the sentence a tragic tension.',
          extra: ['anodin'],
          explain: b('confère à [quelque chose] [une qualité] = bestows a quality upon something.', 'Le verbe « conférer à » relie le sujet (« Cette alliance… ») à son effet (« une tension tragique »).'),
        },
      ),
      trap(
        b('Precision check: Synecdoque vs Métonymie', 'Précision C2 : synecdoque ou métonymie ?'),
        b(
          'Many readers confuse the two. In **synecdoque**, the relationship is strictly quantitative inclusion—part for whole (*un toit* = a house, *une lame* = a sword) or material (*le fer* = the weapon). In **métonymie**, the link is external contiguity: cause/effect, author/work (*relire Montesquieu*), or container/content (*boire toute la coupe*).',
          'En **synecdoque**, le rapport est d’inclusion (la partie pour le tout : *un toit* pour une maison, ou la matière : *le fer* pour l’épée). En **métonymie**, le rapport est de contiguïté logique ou matérielle (l’auteur pour l’œuvre, le contenant pour le contenu).',
        ),
      ),
    ],
    [
      b('An isotopie is a recurring lexical web; a métaphore filée sustains one figurative equation across sentences.', 'L’isotopie tisse un réseau lexical ; la métaphore filée prolonge une même analogie.'),
      b('Synecdoche swaps part and whole (inclusion); metonymy swaps contiguous terms (cause, container, author).', 'La synecdoque joue sur l’inclusion (partie/tout) ; la métonymie sur le voisinage logique.'),
      b('Oblique figuration lets setting carry emotion without falling into larmoyant melodrama.', 'L’expression oblique transfère l’affect dans le décor et évite le pathos.'),
    ],
    [
      ['une isotopie', b('recurring semantic network', 'réseau lexical cohérent dans un texte')],
      ['une métaphore filée', b('extended metaphor', 'métaphore développée en réseau')],
      ['une synecdoque', b('part-for-whole trope', 'figure d’inclusion (partie pour le tout)')],
      ['un oxymore', b('oxymoron', 'alliance directe de deux contraires')],
      ['un épanchement', b('sentimental outpouring', 'manifestation excessive de sensibilité')],
    ],
  ),

  lesson(
    C,
    2,
    ['literary-criticism-c2-focalisation-polyphony', 'critique-litteraire-c2-focalisation-polyphonie'],
    b('Focalisation, polyphony & free indirect speech', 'Focalisation, polyphonie et distance narrative'),
    b('Spot point-of-view shifts, free indirect discourse markers, and ironic detachment in narratological criticism.', 'Repérer les jeux de focalisation, les indices du discours indirect libre et la distance ironique.'),
    [
      b('Distinguish focalisation zéro, interne, and externe without confusing narrator and author', 'Distinguer focalisation zéro, interne et externe sans confondre auteur et narrateur'),
      b('Diagnose free indirect discourse via deictics, modal adverbs, and imperfect/conditional tenses', 'Identifier le discours indirect libre par ses déictiques et temps verbaux'),
      b('Analyse how sudden external focalisation restores cold critical distance', 'Analyser le retour brutal à la focalisation externe comme effet de mise à distance'),
    ],
    13,
    [
      card(
        b('Genette’s focalisations & free indirect discourse', 'Focalisations et discours indirect libre'),
        b(
          'Keep **qui parle ?** (the narrator) separate from **qui voit ?** (the focaliser): in **focalisation zéro**, the narrator knows more than any character; in **focalisation interne**, perception narrows to one consciousness; in **focalisation externe**, the narrator acts like an impassive camera recording only gestures. Watch how **le discours indirect libre** merges third-person grammar (*il quitterait*) with a character’s inner exclamation and subjective time markers (*Demain, sans faute…*).',
          'Distinguez toujours **qui parle ?** (le narrateur) de **qui voit ?** (le foyer de perception). En **focalisation zéro**, le narrateur domine le savoir ; en **focalisation interne**, il épouse une conscience ; en **focalisation externe**, il enregistre les seuls gestes du dehors. Le **discours indirect libre** mêle syntaxe du récit (*il quitterait*) et subjectivité du personnage (*Demain, sans faute…*).',
        ),
        {
          ex: [
            ['Demain, sans faute, il partirait : aucun verbe de parole, mais sa voix résonne déjà.', 'Tomorrow, without fail, he would leave: no speech tag, yet his voice already echoes.'],
            ['Le retour à la focalisation externe réduit le personnage à sa simple silhouette.', 'Returning to external focalisation shrinks the character down to a mere silhouette.'],
          ],
        },
      ),
      flash(
        b('Narratology & voice lexicon', 'Lexique de la narratologie'),
        [
          ['le discours indirect libre', b('free indirect speech / thought', 'restitution d’une pensée sans subordination ni guillemets')],
          ['la focalisation interne', b('internal focalisation (character’s lens)', 'point de vue filtré par une conscience')],
          ['la focalisation externe', b('external camera-eye view', 'observation extérieure sans accès aux pensées')],
          ['la polyphonie', b('coexistence of competing voices/perspectives', 'entrelacement de plusieurs voix dans le récit')],
          ['la grandiloquence', b('pompous or inflated rhetoric', 'emphase excessive et naïve')],
        ],
      ),
      doc(
        CRIT_FOCAL,
        b('How does the critic describe the transition into free indirect discourse?', 'Comment le critique analyse-t-il le glissement vers le discours indirect libre ?'),
        [
          b('It merges the protagonist’s bombastic inner resolve into the third-person narration without a reporting verb.', 'Il fond la pensée emphatique du personnage dans le récit sans verbe introducteur.'),
          b('It introduces direct quotation marks so the protagonist speaks to the reader.', 'Il insère des guillemets de dialogue théâtral pour interrompre le récit.'),
          b('It turns the narrator into an omniscient historian judging every citizen.', 'Il transforme le narrateur en historien omniscient décrivant toute la ville.'),
          b('It removes all time markers from the chapter to create timelessness.', 'Il supprime tout repère temporel pour suspendre la chronologie.'),
        ],
        {
          explain: b('The critic points out that « aucun verbe introducteur ne vient signaler la pensée » and the narrator « semble un instant épouser cette grandiloquence ».', 'Sans verbe introducteur, l’énoncé mêle troisième personne et lexique subjectif du héros.'),
        },
      ),
      doc(
        CRIT_FOCAL,
        b('What effect is achieved by the sudden shift back to external focalisation?', 'Quel effet produit le brutal retour final à la focalisation externe ?'),
        [
          b('It punctures the character’s illusions and restores icy narrative detachment.', 'Il dégonfle l’illusion du personnage en rétablissant une distance glacée.'),
          b('It reveals the character’s hidden childhood memories in full detail.', 'Il dévoile en détail les souvenirs d’enfance du protagoniste.'),
          b('It invites the reader to share the hero’s triumphant optimism.', 'Il invite le lecteur à partager l’enthousiasme triomphant du héros.'),
          b('It signals that another character has taken over as first-person narrator.', 'Il marque le passage à un récit rédigé à la première personne.'),
        ],
        {
          explain: b('Reducing the hero to « sa silhouette voûtée sous la pluie » strips away his grand speech and creates « une distance glacée ».', 'La vue extérieure sur la silhouette voûtée contraste brutalement avec sa grandiloquence mentale.'),
        },
      ),
      mc(
        P.best,
        [
          'Jamais plus elle ne franchirait ce seuil ; qu’importaient après tout leurs reproches mesquins !',
          'Elle pensa tout bas : « Je ne franchirai jamais plus ce seuil. »',
          'Elle déclara à sa voisine qu’elle ne franchirait plus ce seuil.',
          'Elle franchit la porte à huit heures précises sans prononcer un mot.',
        ],
        {
          fr: 'Laquelle de ces phrases illustre le discours indirect libre ?',
          explain: b('3rd person (elle), imperfect/conditional (franchirait, importaient), exclamation, and no reporting verb = classic free indirect discourse.', 'Troisième personne, imparfait/conditionnel, modalité exclamative et absence de verbe introducteur signent le discours indirect libre.'),
        },
      ),
      sort(
        b('Sort each cue: Internal / Free Indirect Speech or External / Zero Focalisation?', 'Classez : focalisation interne / DIL ou focalisation externe / zéro ?'),
        [b('Internal / Free Indirect', 'Interne / Discours indirect libre'), b('External / Zero', 'Externe / Zéro')],
        [
          ['Demain, oui, il oserait enfin parler !', 0],
          ['L’homme posa sa valise grise sur le quai.', 1],
          ['Que lui voulait-on à cette heure indue ?', 0],
          ['Nul dans le salon ne devinait le désastre à venir.', 1],
          ['À ses yeux, la pièce semblait rétrécir.', 0],
          ['Deux passants traversèrent le pont en silence.', 1],
        ],
      ),
      gap(
        P.complete,
        'En effaçant le verbe introducteur, le discours indirect ___ brouille la frontière entre la ___ du narrateur et celle du personnage.',
        [['libre'], ['voix']],
        {
          choices: [
            ['libre', 'direct', 'figé'],
            ['voix', 'règle', 'date'],
          ],
          explain: b('discours indirect libre blends narrator voice and character subjectivity.', 'Le discours indirect libre superpose la voix narrative et la conscience du personnage.'),
        },
      ),
      pairs(
        P.match,
        [
          ['épouser un point de vue', b('to adopt / slip into a perspective', 'adopter temporairement le regard d’un autre')],
          ['la dissonance ironique', b('ironic clash between voices', 'écart critique entre ce qui est dit et suggéré')],
          ['l’instance narrative', b('the narrating agency/voice', 'voix organisatrice du récit')],
          ['un verbe introducteur', b('a reporting / speech verb', 'verbe déclarant une parole ou pensée')],
          ['voûté', b('hunched / stooped', 'courbé sous le poids ou la lassitude')],
        ],
      ),
      tip(
        b('Diagnostic test for Free Indirect Discourse', 'Test rapide du discours indirect libre'),
        b(
          'To prove *discours indirect libre* in a C2 commentary, cite three converging indices: 1) **third-person pronouns + imperfect/conditional** (*il partirait*), 2) **subjective time/place deictics** (*demain, ici*) rather than narrative *le lendemain*, and 3) **expressive punctuation or oral intensifiers** (*sans faute, après tout, hélas*).',
          'Pour démontrer la présence du discours indirect libre, croisez trois indices : 1) **3e personne + imparfait/conditionnel**, 2) **déictiques subjectifs** (*demain, ici*) au lieu de *le lendemain*, 3) **ponctuation affective ou modalisateurs oraux** (*après tout, hélas*).',
        ),
      ),
    ],
    [
      b('Separate voice (qui parle) from focalisation (qui voit / qui sait).', 'Distinguez toujours l’instance qui parle de celle qui perçoit.'),
      b('Free indirect discourse fuses narrator syntax (3rd person, past) with character subjectivity (demain, exclamations).', 'Le discours indirect libre marie syntaxe du récit et subjectivité du personnage.'),
      b('Snapping back to external focalisation after internal inflation creates sharp ironic distance.', 'Le retour soudain à la vue externe dégonfle l’emphase intérieure par contraste.'),
    ],
    [
      ['la focalisation interne', b('internal point of view', 'perception filtrée par un personnage')],
      ['la focalisation externe', b('external camera-like view', 'observation extérieure sans accès aux pensées')],
      ['le discours indirect libre', b('free indirect speech', 'pensée fondue dans le récit sans subordination')],
      ['la grandiloquence', b('pompous rhetoric', 'emphase excessive du propos')],
      ['la polyphonie', b('multi-voiced texture', 'coexistence de voix distinctes dans le texte')],
    ],
  ),

  lesson(
    C,
    3,
    ['literary-criticism-c2-irony-register', 'critique-litteraire-c2-ironie-registres'],
    b('Irony, antiphrasis & register ruptures', 'Ironie, antiphrase et ruptures de registre'),
    b('Dissect satirical praise, litotes, pastiche, and sharp shifts of stylistic register in C2 essays.', 'Décoder l’éloge feint, la litote, le pastiche et les ruptures de registre dans les textes C2.'),
    [
      b('Detect antiphrasis and hyperbolic mock-praise beneath formal academic diction', 'Repérer l’antiphrase et l’éloge hyperbolique feint sous un style soutenu'),
      b('Explain how a sudden drop to colloquial diction deflates rhetorical pomp', 'Analyser l’effet satirique d’une chute dans un registre familier'),
      b('Write a rigorous C2 micro-commentary connecting formal figures to critical thesis', 'Rédiger un micro-commentaire C2 liant procédés stylistiques et portée critique'),
    ],
    13,
    [
      card(
        b('How French irony relies on dissonance', 'Les ressorts de l’ironie française'),
        b(
          'Irony rarely announces itself with a wink. In C2 essays and pamphlets, look for **l’antiphrase** (saying the opposite of what is meant), **l’éloge hyperbolique** (exaggerating bureaucratic virtue until it cracks), **la litote** (understating to imply far more: *d’une utilité modeste* = utterly useless), and **la rupture de registre**—building up solemn **registre soutenu** periods only to collapse into a blunt everyday phrase at the **chute**.',
          'L’ironie littéraire se garde d’appuyer le trait. Repérez **l’antiphrase** (dire le contraire de ce qu’on pense), **l’éloge hyperbolique** (gonfler les qualités jusqu’à l’absurde), **la litote** (dire moins pour faire entendre plus) et **la rupture de registre**, qui fait choir une période soutenue sur une formule familière.',
        ),
        {
          ex: [
            ['La chute familière dégonfle aussitôt la solennité factice du préambule.', 'The colloquial punchline immediately deflates the artificial solemnity of the preamble.'],
            ['Par cette litote glacée, l’auteur signifie que le rapport est sans intérêt.', 'Through this icy understatement, the author signals the report is worthless.'],
          ],
        },
      ),
      flash(
        b('Irony & register vocabulary', 'Vocabulaire de l’ironie et des registres'),
        [
          ['une antiphrase', b('stating the opposite for ironic effect', 'expression du contraire de sa pensée réelle')],
          ['une litote', b('understatement implying far more', 'atténuation visant à suggérer davantage')],
          ['une rupture de registre', b('deliberate clash of high and low diction', 'passage brutal d’un niveau de langue à un autre')],
          ['l’enflure rhétorique', b('bloated, pompous phrasing', 'emphase creuse et boursouflée')],
          ['la chute', b('closing punchline / decisive final turn', 'trait final qui renverse ou conclut le passage')],
        ],
      ),
      doc(
        CRIT_IRONY,
        b('By what stylistic mechanism does the pamphlet unmask the administrative committee?', 'Par quel mécanisme stylistique le pamphlet démasque-t-il la commission ?'),
        [
          b('It inflates official praise in elevated diction before puncturing it with a blunt colloquial ending.', 'Il gonfle l’éloge en style soutenu avant de le crever par une chute familière.'),
          b('It lists budget deficits neutrally without using any adjectives.', 'Il énumère froidement des chiffres budgétaires sans aucun adjectif.'),
          b('It praises the committee sincerely throughout without tonal variation.', 'Il adresse un éloge sincère et constant à l’efficacité administrative.'),
          b('It adopts poetic alexandrines to celebrate public servants.', 'Il recourt à l’alexandrin classique pour célébrer la fonction publique.'),
        ],
        {
          explain: b('The critic explains how « épithètes pompeuses » followed by a « chute sèche, empruntée au registre le plus trivial » turn praise into « antiphrase implacable ».', 'Le contraste entre pompe lexicale et trivialité finale produit l’effet satirique.'),
        },
      ),
      doc(
        CRIT_IRONY,
        b('What does « feinte déférence » refer to in the first sentence?', 'Que désigne l’expression « feinte déférence » dès la première phrase ?'),
        [
          b('Simulated respect used as a trap to expose institutional self-importance', 'Un respect simulé qui sert de piège pour révéler la vanité de l’institution'),
          b('Genuine admiration felt by the essayist toward quarterly reports', 'Une admiration authentique pour la rigueur des synthèses trimestrielles'),
          b('Legal politeness mandated by French publishing houses', 'Une formule de politesse juridique exigée par l’éditeur'),
          b('Timid hesitation before disagreeing with a famous novelist', 'Une hésitation timide face à un grand écrivain'),
        ],
        {
          explain: b('« feinte » = simulated/pretended; « déférence » = respectful submission—a classic Voltairean posture.', 'Feindre le respect permet d’exposer l’absurdité du discours officiel de l’intérieur.'),
        },
      ),
      mc(
        P.best,
        [
          'Une litote ironique suggérant que l’ouvrage ne présente strictement aucun intérêt.',
          'Un compliment mesuré saluant la clarté exceptionnelle du livre.',
          'Une hyperbole lyrique destinée à émouvoir le lecteur.',
          'Une métonymie désignant l’imprimeur par le titre de l’œuvre.',
        ],
        {
          fr: 'Dans une critique acerbe, comment lire : « Ce volume ne restera pas précisément indispensable » ?',
          explain: b('Saying “not precisely indispensable” in a harsh review is classic biting litotes (= utterly dispensable).', 'Dire moins (« pas précisément indispensable ») pour faire entendre le pire relève de la litote mordante.'),
        },
      ),
      pairs(
        P.match,
        [
          ['feindre d’adhérer', b('to pretend to agree/endorse', 'simuler l’approbation pour mieux piéger')],
          ['dégonfler l’emphase', b('to puncture bloated rhetoric', 'faire retomber la solennité creuse')],
          ['le registre soutenu', b('elevated / formal literary diction', 'niveau de langue recherché et châtié')],
          ['à dessein', b('deliberately / by design', 'volontairement, avec une intention précise')],
          ['implacable', b('relentless / devastating', 'sans échappatoire ni pitié')],
        ],
      ),
      dlg(
        b('C2 Literature Seminar – Debating tone', 'Séminaire C2 – Débattre du ton d’un essai'),
        b('Éléonore and Bastien examine whether a passage is earnest or satirical.', 'Éléonore et Bastien débattent de l’intention ironique d’un texte au programme.'),
        [['Éléonore', 'f2'], ['Bastien', 'm']],
        [
          [0, 'Franchement, le premier paragraphe est si élogieux sur ce comité qu’on pourrait le prendre au premier degré !', 'Honestly, the first paragraph praises that committee so warmly you could take it at face value!'],
          [1, {
            options: [
              'Justement, cette emphase excessive sert à installer une antiphrase : regarde la chute familière à la dernière ligne.',
              'Tu as raison, le registre soutenu prouve toujours une admiration sincère.',
              'Il n’y a aucune figure de style ici, c’est un simple procès-verbal.',
            ],
            explain: b('Excessive elevation + abrupt register drop at the punchline confirms deliberate irony.', 'L’outrance de l’éloge préparant la chute triviale signe l’antiphrase.'),
          }],
          [0, 'C’est vrai, l’enchaînement entre « sagacité infatigable » et le mot de comptoir crée un décrochage saisissant.', 'True, pairing “tireless sagacity” with a barroom phrase creates a striking drop.'],
          [1, {
            options: [
              'Et c’est tout le nerf de la satire : laisser l’emphase se saborder d’elle-même par contraste.',
              'Oui, l’auteur aurait dû conserver un ton neutre jusqu’au bout.',
              'C’est une faute de grammaire involontaire de la part de l’éditeur.',
            ],
            explain: b('Register clash makes official bombast self-destruct through contrast.', 'La collision de registres rend l’enflure rhétorique ridicule par simple juxtaposition.'),
          }],
        ],
      ),
      write(
        b('Write a C2 stylistic micro-commentary', 'Rédigez un micro-commentaire stylistique C2'),
        b('In 80–120 words, write a C2 analytical commentary explaining how either metaphor/isotopy, focalisation/free indirect discourse, or register rupture produces meaning in prose. Name at least three precise rhetorical concepts and connect every device to its literary effect.', 'En 80 à 120 mots, rédigez une analyse stylistique C2 montrant comment soit la métaphore filée, soit le discours indirect libre, soit la rupture de registre produit un effet de sens précis. Mobilisez au moins trois notions techniques exactes reliées à leur portée critique.'),
        80,
        120,
        [
          b('Identify at least three precise stylistic devices without vague wording', 'Nommer au moins trois procédés stylistiques exacts sans terme vague'),
          b('Explain the exact semantic or ironic effect of each device', 'Relier chaque procédé identifié à son effet de sens ou d’ironie'),
          b('Maintain sustained C2 critical prose and cohesive syntax', 'Tenir une prose critique C2 soutenue et rigoureusement articulée'),
        ],
        'Loin d’un simple ornement, l’articulation entre discours indirect libre et rupture de registre fonde ici l’ironie narrative. Sans verbe introducteur, le récit adopte d’abord la grandiloquence du personnage au travers de déictiques subjectifs, feignant d’épouser ses illusions. Or cette fausse adhésion est aussitôt sabotée par une chute sèche relevant de la focalisation externe : réduit à sa seule silhouette, le protagoniste se trouve mis à distance. C’est donc dans ce contraste entre emphase intérieure et sécheresse du regard extérieur que se loge la critique implicite du texte.',
      ),
      exam(
        b('C2 Exam Golden Rule: Form must justify meaning', 'Règle d’or C2 : relier forme et effet'),
        b(
          'In DALF C2 and academic criticism, naming a figure (*« c’est une antiphrase »*, *« c’est une métaphore filée »*) earns zero credit unless followed immediately by its function: does it **spare pathos**, **install ironic dissonance**, **expose hypocrisy**, or **enact psychological paralysis**? Always pair label + mechanism + effect.',
          'Au niveau C2, relever une figure isolée ne vaut rien sans l’analyse de sa fonction : évite-t-elle le pathos, installe-t-elle une dissonance ironique, démasque-t-elle une posture ? Associez systématiquement **procédé + mécanisme + effet de sens**.',
        ),
      ),
    ],
    [
      b('Antiphrasis means the reverse; litotes understates to imply far more.', 'L’antiphrase dit le contraire ; la litote dit moins pour suggérer plus.'),
      b('A rupture de registre drops abruptly from elevated syntax to blunt colloquial wording to deflate pomp.', 'La rupture de registre brise l’emphase soutenue par une chute sèche et triviale.'),
      b('Every C2 stylistic label must connect directly to the semantic or ironic effect it generates.', 'Tout relevé stylistique C2 doit s’achever sur l’effet de sens produit.'),
    ],
    [
      ['une antiphrase', b('ironic opposite statement', 'figure consistant à dire l’inverse de sa pensée')],
      ['une litote', b('pointed understatement', 'atténuation qui renforce le propos')],
      ['une rupture de registre', b('abrupt register clash', 'changement brutal de niveau de langue')],
      ['l’enflure rhétorique', b('pompous verbal inflation', 'emphase artificielle et creuse')],
      ['la chute', b('decisive closing punchline', 'trait final qui éclaire ou renverse')],
    ],
  ),
];

export default lessons;
