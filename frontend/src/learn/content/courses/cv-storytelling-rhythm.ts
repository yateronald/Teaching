import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At C1 level, telling a story goes far beyond listing events in order. Learn how great French speakers orchestrate tense shifts between imparfait, plus-que-parfait and narrative present, bring characters alive with direct speech, sculpt dramatic pauses and leave a room spellbound with crisp imagery.',
    'Au niveau C1, raconter ne consiste plus à aligner des faits. Apprenez à orchestrer les glissements de temps entre imparfait, plus-que-parfait et présent de narration, incarner les voix par le discours direct, sculpter les silences et captiver votre auditoire par la cadence et l’image juste.',
  ),
  outcomes: [
    b('Orchestrate tense shifts for cinematic zoom and suspense', 'Orchestrer les temps pour créer effet de zoom et suspense'),
    b('Weave direct quotes and telling pauses for oral presence', 'Intégrer citations directes et silences expressifs à l’oral'),
    b('Conjugate se taire cleanly to stage charged quiet moments', 'Maîtriser se taire au présent pour mettre en scène le silence'),
    b('Craft vivid imagery and rhythmic punchlines that linger', 'Construire images justes et chutes rythmées qui marquent'),
  ],
};

const C = 'cv-storytelling-rhythm';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['cv-rhythm-tenses', 'cv-recit-temps-vivants'],
    b('Orchestrating tense shifts & focus', 'Orchestrer les temps et les gros plans'),
    b('Use imparfait, plus-que-parfait, passé composé and narrative present like a camera lens.', 'Manier imparfait, plus-que-parfait, passé composé et présent de narration comme une caméra.'),
    [
      b('Layer backstory smoothly with the plus-que-parfait', 'Insérer l’arrière-plan avec le plus-que-parfait'),
      b('Zoom straight into a crisis using the narrative present', 'Créer un gros plan par le présent de narration'),
      b('Step out to reflect with clean temporal distance', 'Reprendre de la hauteur en fin de séquence'),
    ],
    13,
    [
      card(
        b('Tenses as camera angles', 'Les temps du récit comme mise en scène'),
        b(
          'Great oral storytelling shifts perspective smoothly: set the atmosphere with **imparfait** (*il bruinait sur le quai*), drop crucial backstory with **plus-que-parfait** (*j’avais oublié qu’on changeait d’heure*), land the rupture in **passé composé** or zoom right in with the **présent de narration** (*et là, le train s’ébranle sans moi*).',
          'Un récit captivant varie les focales : posez l’atmosphère à l’**imparfait** (*il bruinait sur le quai*), glissez l’élément antérieur au **plus-que-parfait** (*j’avais oublié le changement d’heure*), puis zoomez brutalement au **présent de narration** (*et là, les portes claquent sous mon nez*).',
        ),
        {
          table: {
            head: [b('Tense', 'Temps'), b('Camera effect', 'Effet de mise en scène'), b('Example', 'Exemple')],
            rows: [
              ['imparfait', b('Wide ambient shot', 'Plan large, atmosphère'), 'La salle bourdonnait encore.', ],
              ['plus-que-parfait', b('Flashback / prior clue', 'Retour arrière décisif'), 'Personne n’avait remarqué l’enveloppe.', ],
              ['passé composé', b('Clean turning action', 'Action nette qui fait basculer'), 'Le directeur a posé ses lunettes.', ],
              ['présent de narration', b('Extreme close-up', 'Gros plan immédiat'), 'Il me fixe et murmure un seul mot.', ],
            ],
          },
          ex: [
            ['Nous attendions depuis vingt minutes, ignorant que la lettre était arrivée la veille.', 'We had been waiting twenty minutes, unaware the letter had arrived the day before.'],
            ['Tout d’un coup, le silence retombe et chacun retient son souffle.', 'Suddenly silence falls back down and everyone holds their breath.'],
          ],
        },
      ),
      tip(
        b('The power of the sudden present tense', 'Le coup de projecteur du présent de narration'),
        b(
          'Don’t stay in the present tense for the whole story—it loses its punch. Keep most of the setup in the past, then snap into the **present** only at the turning point so listeners feel the jolt.',
          'Ne racontez pas toute l’histoire au présent : l’effet s’userait vite. Gardez le cadre au passé, puis basculez d’un coup au **présent** uniquement au moment charnière pour provoquer un sursaut d’attention.',
        ),
      ),
      flash(
        b('Narrative-lens markers', 'Outils de focalisation narrative'),
        [
          ['s’ébranler', b('to lurch into motion (train, crowd)', 'commencer à avancer lourdement')],
          ['bruiner', b('to drizzle', 'pleuvoir très finement')],
          ['en amont', b('beforehand / upstream', 'plus tôt dans la chronologie')],
          ['d’un seul coup', b('all at once', 'rupture nette de rythme')],
          ['retenir son souffle', b('to hold one’s breath', 'attente tendue et silencieuse')],
        ],
      ),
      mc(
        P.best,
        [
          'Il bruinait sur le port ; nous ignorions encore que le dernier bac avait levé l’ancre. Et là, sous nos yeux, le quai se vide en dix secondes.',
          'Il a bruiné et puis on a raté le bateau parce qu’il était déjà parti plus tôt.',
          'Le dernier bac partira sûrement avant que nous arrivions hier soir.',
          'Il bruine tout le temps et le bateau est parti ensuite.',
        ],
        {
          fr: 'Pour créer une montée en tension cinématographique sur un départ manqué :',
          explain: b('Layering imparfait (ambient), plus-que-parfait (prior departure) and narrative present (quai se vide) achieves real C1 pacing.', 'Superposer imparfait, plus-que-parfait et présent de narration crée un rythme saisissant.'),
        },
      ),
      sort(
        b('Sort each sentence by its narrative lens.', 'Classez chaque phrase selon son effet narratif.'),
        [b('Setup / flashback (past)', 'Décor ou retour arrière'), b('Close-up climax (present)', 'Gros plan au présent')],
        [
          ['La place semblait déserte à cette heure.', 0],
          ['À cet instant précis, la porte cède.', 1],
          ['Elle avait soigneusement effacé toute trace.', 0],
          ['Tout le monde pivote vers le fond du couloir.', 1],
          ['Un vieux projecteur grésillait dans l’angle.', 0],
          ['Et là, sans prévenir, il déchire l’enveloppe.', 1],
        ],
      ),
      gap(
        P.completeText,
        'La salle ___ encore de murmures ; personne n’___ encore lu la note posée sur le pupitre. Tout à coup, l’orateur s’approche et ___ sa veste.',
        [['bourdonnait'], ['avait'], ['retire']],
        {
          choices: [
            ['bourdonnait', 'bourdonne', 'bourdonnera'],
            ['avait', 'a', 'aurait'],
            ['retire', 'retirait', 'retira'],
          ],
          explain: b('Imparfait (bourdonnait), plus-que-parfait (n’avait lu), narrative present (retire) at the pivot.', 'Imparfait d’atmosphère, plus-que-parfait antérieur, puis présent de narration au pivot.'),
        },
      ),
      ord(
        P.order,
        'Personne n’avait encore remarqué que la lettre manquait.',
        {
          tr: 'No one had yet noticed that the letter was missing.',
          extra: ['remarque'],
          explain: b('Plus-que-parfait n’avait remarqué anchors a hidden prior clue behind the scene.', 'Le plus-que-parfait ancre un indice antérieur invisible sur le moment.'),
        },
      ),
      pairs(
        P.match,
        [
          ['en sourdine', b('muted / in a low key', 'discrètement, à bas bruit')],
          ['basculer', b('to tip over / shift suddenly', 'changer brusquement de sens')],
          ['en suspens', b('in suspense / hanging', 'laissé en attente')],
          ['le dénouement', b('the unravelling / resolution', 'résolution finale')],
          ['à rebours', b('in reverse / backward', 'à contre-courant du temps')],
        ],
      ),
    ],
    [
      b('Combine imparfait (atmosphere), plus-que-parfait (prior clue) and narrative present (close-up).', 'Combiner imparfait (cadre), plus-que-parfait (indice antérieur) et présent (gros plan).'),
      b('Save the narrative present for the turning point so the jolt lands.', 'Réserver le présent de narration au tournant pour préserver l’impact.'),
      b('Trim filler verbs in favour of sensory verbs (bruiner, grésiller, bourdonner).', 'Privilégier des verbes sensoriels précis plutôt que des généralités.'),
    ],
    [
      ['bruiner', b('to drizzle', 'pleuvoir en gouttes très fines')],
      ['s’ébranler', b('to start moving heavily', 'se mettre en marche')],
      ['en suspens', b('hanging in mid-air', 'en attente tendue')],
      ['retenir son souffle', b('to hold one’s breath', 'suspendre sa respiration')],
    ],
  ),

  lesson(
    C,
    2,
    ['cv-rhythm-quotes', 'cv-recit-voix-silences'],
    b('Direct speech, contrast & deliberate pauses', 'Voix incarnées, contrastes et silences'),
    b('Make characters breathe through vivid dialogue snippets, rhythm changes and strategic stillness.', 'Donner chair aux personnages par de courtes répliques directes, ruptures de débit et silences choisis.'),
    [
      b('Replace flat reported speech with crisp direct quotes', 'Remplacer le discours indirect mou par de courtes répliques directes'),
      b('Conjugate se taire accurately to stage charged silence', 'Conjuguer se taire sans faute pour sculpter un silence'),
      b('Vary sentence length to speed up or slow down tension', 'Varier la longueur des phrases pour accélérer ou suspendre'),
    ],
    13,
    [
      card(
        b('Letting voices and silence do the work', 'Faire parler les voix et les silences'),
        b(
          'Indirect speech (*« Il m’a dit qu’il ne voulait pas »*) distances the listener. Drop straight into a short, telling line: **Il pose sa tasse, me regarde droit dans les yeux et lâche : « Vous êtes sûr de vouloir ouvrir cette boîte ? »** Pair short, staccato clauses (*Un bruit. Deux pas. Plus rien.*) with deliberate stillness—**Tout le monde se tait.**',
          'Le discours indirect (*« Il m’a dit qu’il ne voulait pas »*) met à distance. Faites entendre la voix nue : **Il pose sa tasse, me fixe et lâche : « Vous êtes sûr de vouloir ouvrir cette boîte ? »** Alternez phrases sèches (*Un bruit. Deux pas. Plus rien.*) et silence pesant : **Tout le monde se tait.**',
        ),
        {
          ex: [
            ['La salle entière se tait ; on entend seulement l’horloge du mur.', 'The whole room falls silent; all you hear is the wall clock.'],
            ['Trois mots secs, pas un de plus : « On annule tout. »', 'Three clipped words, not one more: “We’re cancelling everything.”'],
          ],
        },
      ),
      trap(
        b('Cut « et puis il m’a dit que… »', 'Allégez les verbes introducteurs'),
        b(
          'Repeating *« il a dit… et là elle a dit… »* slows your cadence. At C1 level, drop the reporting verb completely once two speakers are clear, or choose vivid verbs: **glisser, lâcher, trancher, murmurer**.',
          'Répéter *« il a dit… et là elle a dit… »* alourdit le rythme. Une fois les voix identifiées, supprimez même parfois l’introducteur ou choisissez des verbes précis : **glisser, lâcher, trancher, murmurer**.',
        ),
      ),
      flash(
        b('Vocal contrast & pacing verbs', 'Verbes de parole et de rythme'),
        [
          ['lâcher (une phrase)', b('to drop / blurt out', 'dire brusquement')],
          ['trancher', b('to cut through / pronounce briskly', 'mettre fin net par une phrase')],
          ['glisser à mi-voix', b('to slip in softly', 'dire discrètement')],
          ['se taire', b('to fall silent', 'cesser de parler')],
          ['un silence de plomb', b('a heavy, leaden silence', 'silence tendu et pesant')],
        ],
      ),
      conj(
        'se taire',
        b('présent', 'présent'),
        [
          ['je', 'me tais'],
          ['tu', 'te tais'],
          ['il / elle', 'se tait'],
          ['nous', 'nous taisons'],
          ['vous', 'vous taisez'],
          ['ils / elles', 'se taisent'],
        ],
        {
          given: [0, 3],
          explain: b('Note there is no circumflex on il se tait in the present tense (unlike il plaît!).', 'Attention : pas d’accent circonflexe à il se tait au présent (à la différence de il plaît !).'),
        },
      ),
      mc(
        P.best,
        [
          'Elle referme le dossier sans un mot. Trois secondes passent. Puis elle lâche doucement : « Reprenons à zéro. »',
          'Elle a refermé le dossier et après elle m’a dit qu’il fallait qu’on reprenne tout depuis le début.',
          'Elle a parlé très doucement pour dire qu’on devait recommencer.',
          'Elle s’est tue et puis elle a dit quelque chose d’autre.',
        ],
        {
          fr: 'Vous voulez faire sentir le poids d’une décision dans une réunion tendue :',
          explain: b('Pausing with a short beat (« Trois secondes passent ») plus direct speech makes the moment visceral.', 'Un temps d’arrêt suivi d’une réplique directe crée un vrai relief dramatique.'),
        },
      ),
      gap(
        P.completeText,
        'À cette annonce, toute la table se ___. Un silence de ___ s’installe. C’est alors que ma grand-mère ___ à mi-voix : « On n’a jamais vu ça ! »',
        [['tait'], ['plomb'], ['glisse']],
        {
          choices: [
            ['tait', 'taît', 'taira'],
            ['plomb', 'fer', 'pierre'],
            ['glisse', 'parle', 'crie'],
          ],
          explain: b('se tait (no accent), un silence de plomb, glisser à mi-voix.', 'il/elle se tait (sans circonflexe), un silence de plomb, glisser à mi-voix.'),
        },
      ),
      ord(
        P.order,
        'Un silence de plomb tombe alors sur toute l’assemblée.',
        {
          tr: 'A leaden silence then falls over the entire gathering.',
          extra: ['tombaient'],
          explain: b('Singular subject un silence de plomb takes singular tombe.', 'Le sujet singulier un silence de plomb commande tombe au singulier.'),
        },
      ),
      dlg(
        b('Coaching a dramatic delivery', 'Travailler le souffle d’un récit'),
        b('Manon helps Lucas tighten a flat story for an evening reading.', 'Manon aide Lucas à donner du relief à son récit avant une soirée lecture.'),
        [['Lucas', 'm'], ['Manon', 'f']],
        [
          [0, 'Écoute mon passage : « Et là, le facteur m’a expliqué qu’il ne pouvait pas me donner le colis parce que je n’avais pas ma pièce d’identité. » C’est un peu mou, non ?', 'Listen to my line: “And then the postman explained he couldn’t give me the parcel because I didn’t have my ID.” A bit flat, isn’t it?'],
          [1, {
            options: [
              'Complètement ! Coupe le discours indirect et fais-le parler : « Sans pièce, je garde le colis. » Et marque une vraie pause juste avant !',
              'Non, garde-le tel quel, le discours indirect est toujours plus élégant.',
              'Ajoute encore deux explications juridiques pour rallonger.',
            ],
            explain: b('Replacing indirect narration with direct speech plus a pause immediately sharpens oral rhythm.', 'Passer au discours direct après une courte pause réveille aussitôt le récit.'),
          }],
          [0, 'Voyons voir : « Il soupèse le carton, me regarde par-dessus ses lunettes… et tranche : “Sans papier, rien ne sort.” »', 'Let’s try: “He weighs the box in his hands, looks over his glasses… and snaps: ‘No ID, nothing leaves.’”'],
          [1, {
            options: [
              'Là, on est dans la scène ! Le verbe « trancher » et le silence juste avant changent tout.',
              'C’est beaucoup trop court, personne ne va comprendre.',
              'Tu devrais répéter « et il m’a dit que » pour plus de clarté.',
            ],
            explain: b('Precise action detail + « trancher » + direct quote creates instant immersion.', 'Un geste précis + « trancher » + réplique directe plongent l’auditeur dans l’action.'),
          }],
        ],
      ),
    ],
    [
      b('Swap heavy indirect speech for short, punchy direct lines.', 'Préférer de brèves répliques directes au discours indirect lourd.'),
      b('Stage tension with short rhythmic beats and deliberate silences (un silence de plomb).', 'Sculpter la tension par des phrases brèves et un silence de plomb.'),
      b('Remember se tait has no circumflex in the present tense.', 'Écrire il se tait sans accent circonflexe au présent.'),
    ],
    [
      ['un silence de plomb', b('a heavy/deafening silence', 'silence très pesant')],
      ['trancher', b('to cut in decisively', 'répliquer net sans appel')],
      ['glisser à mi-voix', b('to drop quietly', 'dire doucement en aparté')],
      ['lâcher', b('to let fly / blurt out', 'prononcer brusquement')],
    ],
  ),

  lesson(
    C,
    3,
    ['cv-rhythm-imagery', 'cv-recit-images-chute'],
    b('Vivid imagery, cadence & memorable closes', 'Images justes, cadence et chute mémorable'),
    b('Replace tired adjectives with sensory detail, shape ternary rhythms and craft endings that resonate.', 'Remplacer les adjectifs usés par l’image concrète, jouer sur le rythme ternaire et ciseler la fin.'),
    [
      b('Show atmosphere through concrete sensory cues', 'Évoquer par le détail sensoriel plutôt que l’adjectif plat'),
      b('Build musical cadence with ternary groups and contrast', 'Créer du souffle par le rythme ternaire et l’antithèse'),
      b('Compose a C1 sculpted oral narrative', 'Rédiger un récit oral ciselé de niveau C1'),
    ],
    13,
    [
      card(
        b('Imagery & cadence that stay in memory', 'L’image juste et la musique de la phrase'),
        b(
          'Instead of *« Il faisait très froid et c’était triste »*, paint one precise detail: **La gare sentait la pluie froide et le café brûlé.** Use a **ternary cadence** (three rising beats) to carry momentum—*Un regard, un soupir, et le train disparaît*—then land on an echo or reversal: **Nous étions partis chercher un décor ; nous avons trouvé une leçon.**',
          'Plutôt que *« Il faisait froid et triste »*, peignez un détail sensoriel net : **Le hall sentait le cuir mouillé et le café trop chaud.** Appuyez le souffle sur un **rythme ternaire** — *Un regard, un soupir, et déjà le train s’efface* — puis bouclez sur un écho ou un contraste : **Nous cherchions un raccourci ; nous avons trouvé un détour inoubliable.**',
        ),
        {
          ex: [
            ['Le vent claquait les volets, l’horloge battait au ralenti, la nuit refusait de finir.', 'The wind slammed the shutters, the clock ticked in slow motion, the night refused to end.'],
            ['Ce soir-là, rien n’a changé dehors — et pourtant plus rien n’était pareil dedans.', 'That night nothing changed outside—and yet nothing inside stayed the same.'],
          ],
        },
      ),
      culture(
        b('Le goût français du rythme ternaire', 'Le pouvoir du rythme ternaire à l’oral'),
        b(
          'From classical rhetoric to everyday café storytelling, French ears respond naturally to **triads** (three words, three clauses, three beats). Two feel unfinished; four feel like a list; three land like music (**« rapide, net, sans appel »**).',
          'De l’art oratoire classique aux récits entre amis, l’oreille française adore les **groupes de trois** (trois mots, trois membres de phrase). Deux semblent inachevés, quatre tournent à l’inventaire ; trois sonnent juste (**« bref, clair, sans appel »**).',
        ),
      ),
      mc(
        P.best,
        [
          'Le quai sentait le fer mouillé et le tabac froid : un coup de sifflet, une main levée, et le dernier wagon s’est fondu dans la brume.',
          'Il faisait mauvais temps sur le quai et le train est parti très vite avec beaucoup de bruit.',
          'J’étais très triste quand le train s’est mis à rouler dans le brouillard.',
          'Le train a démarré, puis il a fait nuit, puis je suis rentré à pied.',
        ],
        {
          fr: 'Vous voulez évoquer le départ d’un train par une image sensible et un rythme ternaire :',
          explain: b('Sensory detail (fer mouillé, tabac froid) plus three clean beats (coup de sifflet, main levée, wagon fond) delivers C1 craft.', 'Le détail sensoriel et le rythme ternaire créent une vraie présence poétique et orale.'),
        },
      ),
      pairs(
        P.match,
        [
          ['un rythme ternaire', b('a three-beat cadence', 'progression en trois temps')],
          ['ciseler une chute', b('to hone a closing line', 'polir la phrase finale')],
          ['se fondre dans', b('to melt / fade into', 'disparaître progressivement dans')],
          ['un détail évocateur', b('a telling sensory detail', 'indice concret qui dit tout')],
          ['laisser en suspens', b('to leave suspended / open', 'maintenir un écho final')],
        ],
      ),
      sort(
        b('Sort into Vivid sensory showing or Flat abstract telling.', 'Classez : évocation sensorielle vivante ou résumé plat.'),
        [b('Sensory showing', 'Évocation vivante'), b('Flat telling', 'Résumé plat')],
        [
          ['La nappe gardait la trace d’une tasse renversée.', 0],
          ['La pièce était très en désordre.', 1],
          ['Ses doigts pianotaient en silence sur le bois verni.', 0],
          ['Il avait l’air assez nerveux pendant l’attente.', 1],
          ['Un filet d’air glacé s’engouffrait sous la porte.', 0],
          ['Il faisait vraiment froid dans l’appartement.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Plutôt que d’empiler les adjectifs, choisissez un détail ___ : l’odeur du bois humide, une vitre qui vibre. Construisez ensuite un rythme ___ avant de ___ votre chute.',
        [['évocateur'], ['ternaire'], ['ciseler']],
        {
          choices: [
            ['évocateur', 'banal', 'abstrait'],
            ['ternaire', 'plat', 'identique'],
            ['ciseler', 'casser', 'oublier'],
          ],
          explain: b('un détail évocateur, un rythme ternaire, ciseler sa chute.', 'Lexique C1 du récit : détail évocateur, rythme ternaire, ciseler.'),
        },
      ),
      dlg(
        b('Polishing the final image', 'Polir l’image finale'),
        b('Sonia and Rémi fine-tune the closing lines of a live storytelling piece.', 'Sonia et Rémi peaufinent la chute d’un récit destiné à une scène ouverte.'),
        [['Rémi', 'm'], ['Sonia', 'f']],
        [
          [0, 'À la fin, j’hésite entre résumer la morale ou revenir à la vieille valise posée sur le palier.', 'At the end, I’m torn between spelling out the moral or returning to the old suitcase sitting on the landing.'],
          [1, {
            options: [
              'Reviens à la valise ! Une image concrète résonne bien plus longtemps qu’une morale expliquée.',
              'Explique la morale en trois paragraphes pour être certain qu’on te comprenne.',
              'Coupe toute la fin, les gens n’écoutent plus après trois minutes.',
            ],
            explain: b('Trusting a resonant image rather than over-explaining leaves the audience thinking.', 'Faire confiance à une image finale forte plutôt qu’à une explication lourde marque les esprits.'),
          }],
          [0, 'Et si je garde ce contraste court : « On croyait fermer une porte ; on venait d’ouvrir une route. » ?', 'And what if I keep that short contrast: “We thought we were closing a door; we had just opened a road.”?'],
          [1, {
            options: [
              'Parfait ! Ralentis juste d’un demi-temps avant le deuxième membre, et laisse la salle respirer.',
              'Ajoute « et donc voilà la fin de mon histoire » juste derrière.',
              'Dis-le très vite pour ne pas perdre de temps.',
            ],
            explain: b('Pacing the antithesis with a half-beat pause maximises emotional and rhythmic weight.', 'Marquer un léger silence au milieu de l’antithèse décuple son effet.'),
          }],
        ],
      ),
      write(
        b('Craft a rhythmic C1 oral story', 'Rédiger un récit oral rythmé de niveau C1'),
        b('Write a vivid oral-style story (100–145 words) built around an unexpected encounter or missed connection: ground the opening with imparfait sensory detail and a plus-que-parfait clue, zoom into the turning point using the narrative present and one brief line of direct speech, include a three-beat rhythm (rythme ternaire), and close on a chiselled contrast.', 'Rédigez un bref récit oral de niveau C1 (100–145 mots) autour d’une rencontre inattendue ou d’un rendez-vous manqué : posez le cadre par un détail sensoriel à l’imparfait et un indice au plus-que-parfait, zoomez sur le tournant au présent de narration avec une courte réplique directe, placez un rythme ternaire et concluez sur une antithèse ciselée.'),
        100,
        145,
        [
          b('Layer imparfait sensory setting with a plus-que-parfait clue', 'Associer décor sensoriel à l’imparfait et indice au plus-que-parfait'),
          b('Zoom into the climax with narrative present and crisp direct speech', 'Basculer au présent de narration avec une brève réplique directe'),
          b('Use a three-beat cadence and end on a chiselled image or contrast', 'Placer un rythme ternaire et conclure sur une formule ciselée'),
        ],
        'Le hall de la gare sentait la pluie froide et le journal humide. J’attendais sous l’horloge depuis vingt minutes, ignorant que mon train avait déjà changé de quai dix minutes plus tôt. Autour de moi, tout s’agite soudain : un coup de sifflet, des pas pressés, une porte qui claque. Je cours, la valise cogne contre mes jambes, j’atteins la barrière — trop tard. À côté de moi, un inconnu essoufflé baisse son manteau, me regarde et lâche simplement : « Même erreur ? » Un silence de plomb, puis un fou rire partagé au milieu du vacarme. Nous venions de rater le dernier express ; nous venions surtout d’inventer une amitié.',
        { phrases: ['ignorant que… avait…', 'un coup de sifflet, des pas pressés, une porte…', 'lâche simplement :', 'Nous venions de…'] },
      ),
    ],
    [
      b('Show through telling sensory details rather than abstract adjectives.', 'Montrer par le détail sensoriel précis plutôt que par l’adjectif abstrait.'),
      b('Use three-beat rhythms (rythme ternaire) to give spoken prose musicality.', 'S’appuyer sur le rythme ternaire pour donner du souffle à la phrase.'),
      b('Pause slightly before a chiselled closing contrast.', 'Marquer une légère pause avant une chute construite en contraste.'),
    ],
    [
      ['un rythme ternaire', b('a three-beat cadence', 'structure en trois temps')],
      ['ciseler', b('to polish / hone finely', 'travailler avec précision')],
      ['se fondre dans', b('to blend / fade into', 'disparaître peu à peu')],
      ['évocateur', b('evocative / telling', 'qui fait surgir une image')],
    ],
  ),
];

export default lessons;
