import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Speaking into a studio microphone, recording a francophone podcast (balado), or delivering a C1 keynote requires far more than textbook grammar. Master crisp consonant endings without unnatural English vowels, command the room with intentional silence, and harness French rhetorical triads.',
    'Parler devant un micro de studio, enregistrer un balado ou animer une conférence au niveau C1 exige bien plus que de la grammaire. Maîtrisez la netteté des finales consonantiques, la force des silences stratégiques et le rythme ternaire de la rhétorique française.',
  ),
  outcomes: [
    b('Articulate crisp final consonants and -le/-re clusters on mic without adding parasitic vowels', 'Articuler nettement consonnes finales et groupes -le/-re au micro sans voyelle parasite'),
    b('Tame plosives and balance oral vs nasal vowels cleanly for broadcast clarity', 'Contrôler les plosives et la clarté des voyelles nasales pour une prise de son impeccable'),
    b('Replace nervous fillers (euh, du coup) with strategic micro- and macro-pauses', 'Remplacer les tics de langage (euh, du coup) par des pauses brèves et longues maîtrisées'),
    b('Structure persuasive C1 talks using parenthetical pitch shifts and French triads (rythme ternaire)', 'Structurer un propos convaincant grâce aux incises vocales et au rythme ternaire'),
  ],
};

const C = 'pr-stage-mic-delivery';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['mic-articulation-and-consonant-precision', 'articulation-au-micro-et-consonnes'],
    b('Mic articulation & clean consonant release', 'Articulation au micro et finales nettes'),
    b('Keep every concept crisp on a microphone or keynote stage without over-pronouncing silent letters or slipping into English breathing.', 'Rester limpide au micro ou sur scène sans ajouter de voyelles parasites ni prononcer les lettres muettes.'),
    [
      b('Release final sounded consonants cleanly (exact, objectif, monde, table) with zero English schwa', 'Détacher proprement les consonnes finales sonores sans ajouter de « euh » anglais'),
      b('Keep final -re and -le clusters audible in fast delivery (possible, centre, filtre)', 'Maintenir les groupes -re et -le audibles dans le débit courant (possible, centre, filtre)'),
      b('Manage plosives (p, t, k) and nasal vowel clarity near a studio microphone', 'Gérer les plosives (p, t, k) et la netteté des voyelles nasales près du micro'),
    ],
    13,
    [
      card(
        b('Broadcast clarity: crisp, never stiff', 'Clarté de studio : nette, jamais scolaire'),
        b(
          'Under a microphone or in a large hall, listeners first lose **word endings**. In English, speakers often drop final consonants into a lazy glottal stop or attach a heavy *-uh* (*objet-uh*). In polished French delivery: **1) Release pronounced final consonants cleanly** (*objectif, exact, public, rapide*)—keep the lip/tongue release brief and air-light without adding an extra vowel. **2) Protect -re / -le endings** (*membre, cadre, possible, responsable*): do not swallow the *l* or *r* as *possi’* or *ca’*, yet keep the release faint rather than *possibl-EUH*. **3) Guard against mic pops** on **p, t, b** by speaking slightly off-axis rather than softening consonants into mush.',
          'Devant un micro ou une salle, ce sont les **fins de mots** qui s’effacent d’abord. Pour rester limpide en français professionnel : **1) Détachez sèchement les consonnes finales prononcées** (*objectif, exact, public, rapide*), sans ajouter un *« euh »* parasite derrière. **2) Préservez les finales en -re / -le** (*membre, cadre, possible, responsable*) : ne les avalez pas (*possi’*), sans pour autant marteler *possibl-EUH*. **3) Maîtrisez les plosives** (**p, t, b**) en parlant légèrement de biais face à la capsule.',
        ),
        {
          table: {
            head: [b('Sound hazard', 'Zone fragile'), b('Common pitfall', 'Piège fréquent'), b('Pro mic target', 'Cible professionnelle')],
            rows: [
              ['Final -ct / -pt / -f', 'Dropping t or adding *-uh*', 'Crisp, whisper-light release: exa[kt], objecti[f]'],
              ['Final -ble / -tre', 'Swallowing [l]/[ʁ] → possi’', 'Clear voiceless/light release: possib[l], cent[ʁ]'],
              ['Nasals an / on / in', 'Blurring [ɑ̃] and [ɔ̃]', 'Rounded lips for [ɔ̃], open jaw for [ɑ̃], spread for [ɛ̃]'],
              ['Key concept attack', 'Hard English glottal catch', 'Smooth air onset + firm consonant precision'],
            ],
          },
          ex: [
            ['Notre objectif prioritaire reste un cadre responsable et durable.', b('Our top priority remains a responsible and sustainable framework.', 'Articulez nettement objecti[f], cad[ʁ] et responsab[l] sans pause lourde.')],
            ['Ce bilan concret montre l’impact direct sur le marché public.', b('This concrete report shows the direct impact on the public market.', 'Relâchez [kt] de direct et impact de façon brève et sèche.')],
          ],
        },
      ),
      trap(
        b('Hyper-correction trap: never sound silent letters!', 'Piège d’hypercorrection : respectez les lettres muettes !'),
        b(
          'Trying to sound "extra clear" on stage leads some learners to pronounce letters that are **always silent** in standard French! Keep **respect**, **aspect**, **suspect**, **temps**, **corps**, and **compte** ending cleanly without sounding the final *t/p/s*: say **[ʁɛspɛ]**, **[aspɛ]**, **[syspɛ]**, **[tɑ̃]**, **[kɔʁ]**, **[kɔ̃t]**. Clarity comes from **precision**, never from spelling-pronunciation!',
          'Vouloir « trop bien articuler » pousse parfois à prononcer des lettres **toujours muettes** ! Gardez la fin silencieuse dans **respect [ʁɛspɛ]**, **aspect [aspɛ]**, **suspect [syspɛ]**, **temps [tɑ̃]**, **corps [kɔʁ]** et **compte [kɔ̃t]**. La clarté vient de la justesse, jamais de la lecture lettre à lettre !',
        ),
      ),
      flash(
        b('Studio articulation checklist', 'Liste de contrôle micro'),
        [
          ['exact / direct / impact', b('Sound final [kt] crisply, zero extra vowel', 'Faire entendre [kt] sèchement sans « euh »')],
          ['respect / aspect', b('Silent -ct! End cleanly on open [ɛ]', 'Final -ct muet ! Finir net sur [ɛ]')],
          ['cadre / possible / titre', b('Lightly release [ʁ]/[l] without swallowing them', 'Libérer [ʁ]/[l] avec légèreté sans les avaler')],
          ['p / t / k (plosives)', b('Speak 15° off-axis to prevent mic pops', 'Parler légèrement de côté pour éviter les plocs')],
          ['en / on / in', b('Distinct jaw and lip shapes keep nasals separate', 'Lèvres et mâchoire nettes pour séparer les nasales')],
        ],
      ),
      mc(
        b('Which pair keeps a sounded final [kt] in polished broadcast French, whereas the other keeps -ct silent?', 'Dans quelle paire prononce-t-on le [kt] final au micro, alors qu’il reste muet dans l’autre ?'),
        [
          'exact / direct [kt] vs respect / aspect [silent]',
          'respect / aspect [kt] vs exact / direct [silent]',
          'Both pairs always sound [kt] in formal speech',
          'Both pairs always silence [kt] in broadcast French',
        ],
        {
          explain: b('exact, direct, impact, and contact sound [kt]; respect, aspect, and suspect end silently on [ɛ].', 'exact, direct, impact et contact font sonner [kt] ; respect, aspect et suspect finissent sur [ɛ].'),
        },
      ),
      mc(
        b('How should a podcast host handle « un projet durable et responsable » to keep clarity without sounding unnatural?', 'Comment un animateur de balado doit-il articuler « un projet durable et responsable » pour rester clair et naturel ?'),
        [
          'Lightly release the [l] in both words without inserting a heavy schwa vowel (-bleuh)',
          'Drop both -le endings completely (dura’ et responsa’) for speed',
          'Add a stressed final syllable -euh on every adjective',
          'Insert a 1-second glottal stop before et',
        ],
        {
          explain: b('Brief, light release of -ble preserves lexical clarity without distracting extra syllables.', 'Un relâchement léger de -ble préserve l’intelligibilité sans alourdir d’une syllabe ajoutée.'),
        },
      ),
      sort(
        b('Sort each word by whether its final consonant cluster is sounded or silent in keynote speech.', 'Classez chaque mot selon que sa consonne finale sonne ou reste muette en conférence.'),
        [b('Final consonant(s) sounded', 'Consonne(s) finale(s) prononcée(s)'), b('Final consonant(s) silent', 'Consonne(s) finale(s) muette(s)')],
        [
          ['objectif', 0],
          ['impact', 0],
          ['contact', 0],
          ['exact', 0],
          ['respect', 1],
          ['aspect', 1],
          ['printemps', 1],
          ['discours', 1],
        ],
      ),
      gap(
        P.complete,
        'En prise de son, on prononce le [kt] final de « ___ », mais la fin reste totalement ___ dans « ___ », tout en gardant les trois voyelles ___ bien distinctes.',
        [['direct'], ['muette'], ['respect'], ['nasales']],
        {
          choices: [
            ['direct', 'aspect', 'respect'],
            ['muette', 'sonore', 'nasale'],
            ['respect', 'contact', 'impact'],
            ['nasales', 'doubles', 'muettes'],
          ],
          explain: b('direct sounds [kt], respect is silent after [ɛ], and distinct lip/jaw positions keep French nasal vowels separate.', 'direct fait entendre [kt], respect reste muet après [ɛ], et l’articulation sépare nettement les voyelles nasales.'),
        },
      ),
      ord(
        P.order,
        'Articuler avec netteté au micro ne consiste jamais à prononcer les lettres muettes.',
        {
          tr: b('Articulating clearly on mic never consists of pronouncing silent letters.', 'Articuler avec netteté au micro ne consiste jamais à prononcer les lettres muettes.'),
          extra: ['toujours'],
          explain: b('Precision respects standard orthoepy rather than inventing false spelling sounds.', 'La précision respecte la norme orale sans inventer de sons orthographiques.'),
        },
      ),
    ],
    [
      b('Release pronounced final consonants crisply (direct, objectif) with no parasitic English vowel.', 'Détachez nettement les consonnes finales sonores (direct, objectif) sans ajouter de voyelle parasite.'),
      b('Keep -ble/-tre endings crisp yet light, and never sound truly silent endings like respect/aspect.', 'Gardez les finales -ble/-tre légères et nettes, sans jamais prononcer les finales muettes comme respect/aspect.'),
      b('Shape distinct lips and jaw for an/on/in so nasal vowels remain crystal clear on microphone.', 'Distinguez an/on/in par les lèvres et la mâchoire pour garder des voyelles nasales limpides au micro.'),
    ],
    [
      ['une plosive', b('a stop consonant (p, t, b, d, k, g)', 'consonne occlusive pouvant créer un souffle sur le micro')],
      ['un balado (QC) / podcast', b('a podcast', 'émission audio à la demande')],
      ['la prise de son', b('audio recording / mic capture', 'enregistrement vocal au micro')],
      ['l’hypercorrection', b('over-pronouncing silent spellings', 'faute consistant à prononcer des lettres muettes')],
    ],
  ),

  lesson(
    C,
    2,
    ['strategic-pauses-and-signposting', 'pauses-strategiques-et-transitions'],
    b('Strategic silence & verbal signposting', 'Pauses stratégiques et transitions orales'),
    b('Command listener attention with micro-pauses after French connectors and anchor silences before or after key claims.', 'Capter l’attention par des micro-pauses après les connecteurs et des silences porteurs avant ou après l’idée forte.'),
    [
      b('Use 0.3s micro-pauses after French discourse markers (Or, En revanche, Précisément)', 'Placer des micro-pauses (0,3 s) après les connecteurs clés (Or, En revanche, Précisément)'),
      b('Deploy 0.8–1s macro-pauses before or after a core thesis to project authority', 'Utiliser des pauses longues (0,8 à 1 s) avant ou après la thèse centrale pour asseoir l’autorité'),
      b('Replace anxious fillers (euh, du coup, en fait) with poised silence', 'Remplacer les tics de remplissage (euh, du coup) par un silence maîtrisé'),
    ],
    13,
    [
      card(
        b('Silence is punctuation for the ear', 'Le silence est la ponctuation de l’oreille'),
        b(
          'In live keynotes and podcasts, hurried speakers fear silence and flood transitions with *euh*, *voilà*, or *du coup*. Top Francophone speakers do the opposite: they treat silence as **structural punctuation**. Use a **micro-pause (0.3 s)** right after an introductory connector (*« **Or**, | les chiffres montrent l’inverse. »*, *« **Autrement dit**, | il faut agir maintenant. »*) so the listener’s ear locks onto the logical pivot. Save a **macro-pause (0.8–1 s)** right **after** a bold claim—letting it land—or right **before** the punchline.',
          'Dans un balado ou une conférence, la peur du vide pousse à multiplier *euh*, *voilà* ou *du coup*. Les grands orateurs francophones font l’inverse : ils utilisent le silence comme une **ponctuation active**. Placez une **micro-pause (0,3 s)** après le connecteur logique (*« **Or**, | les données montrent l’inverse. »*, *« **Autrement dit**, | il faut décider maintenant. »*) pour guider l’écoute. Réservez une **macro-pause (0,8 à 1 s)** juste **avant** la formule forte ou juste **après** pour la laisser résonner.',
        ),
        {
          table: {
            head: [b('Pause type', 'Type de pause'), b('Duration', 'Durée'), b('Placement & effect', 'Emplacement et effet')],
            rows: [
              ['Micro-pause de pivot', '~0.3 s', 'After Or / En revanche / Certes → flags logical turn'],
              ['Pause de suspension', '~0.6 s', 'Right before the key figure or reveal → creates suspense'],
              ['Pause d’impact', '0.8–1 s', 'Immediately after a thesis sentence → projects poise'],
            ],
          },
          ex: [
            ['Certes, le coût initial est élevé. [0,3 s] En revanche, [0,3 s] le retour est durable. [1 s]', b('Admittedly the upfront cost is high. On the other hand, the return is lasting.', 'Les deux pauses encadrent la concession et la réfutation.')],
            ['Nous avons analysé trois mille entretiens. [0,6 s] Un seul mot revenait sans cesse.', b('We analysed 3,000 interviews. One single word kept coming back.', 'Le silence avant Un seul mot crée une attente immédiate.')],
          ],
        },
      ),
      culture(
        b('Banish “du coup” and “voilà” from C1 talks', 'Bannir « du coup » et « voilà » de l’estrade C1'),
        b(
          'In a casual café, *du coup* and *voilà* oil the conversation. On stage or on a professional podcast, repeating *« Du coup… euh… voilà quoi »* drains credibility and blurs structure. Replace *du coup* with **par conséquent**, **dès lors**, or **c’est pourquoi**, and replace *voilà* at the end of a slide with a firm **falling tone followed by one full second of silence**.',
          'Au café, *du coup* et *voilà* huilent l’échange. Sur scène ou dans un balado sérieux, répéter *« Du coup… euh… voilà »* dilue l’argument. Remplacez *du coup* par **dès lors** ou **c’est pourquoi**, et remplacez le *voilà* final par une **descente nette suivie d’une seconde de silence**.',
        ),
      ),
      flash(
        b('High-impact oral signposts', 'Connecteurs et silences d’autorité'),
        [
          ['Or, [pause brève]', b('Now / Yet (pivots to a decisive fact)', 'Or, [pivot décisif]')],
          ['Dès lors, [pause brève]', b('From that point on / Consequently', 'Par conséquent (registre C1)')],
          ['Autrement dit, [pause brève]', b('In other words (clarifying reformulation)', 'Reformulation limpide')],
          ['Trois constats s’imposent :', b('Signals a clear numbered structure ahead', 'Annonce un plan net en trois points')],
          ['Silence de 1 seconde après la thèse', b('Lets a strong sentence sink in without voilà', 'Remplace « voilà » et affirme le propos')],
        ],
      ),
      mc(
        b('Where does a brief 0.3s pause add the sharpest logical clarity in « En revanche cette méthode réduit les erreurs de moitié »?', 'Où une micro-pause de 0,3 s clarifie-t-elle le mieux « En revanche cette méthode réduit les erreurs de moitié » ?'),
        [
          'Right after En revanche (and optionally after méthode as subject NP)',
          'Right after les so the percentage feels surprising',
          'Between réduit and les to highlight the verb',
          'Nowhere: run the entire sentence on a single hurried breath',
        ],
        {
          explain: b('Pausing briefly right after En revanche highlights the contrast pivot for the listener.', 'La micro-pause juste après En revanche met en relief le basculement argumentatif.'),
        },
      ),
      mc(
        b('A keynote speaker finishes a striking conclusion and then instinctively fills the gap with « …euh… voilà ». What happens to their impact?', 'Un conférencier achève une conclusion forte puis comble le silence par « …euh… voilà ». Quel est l’effet sur son autorité ?'),
        [
          'The filler undercuts the punchline instead of letting the final drop resonate',
          'The audience perceives voilà as an elevated classical marker',
          'Adding voilà extends the rhythmic lengthening gracefully',
          'It turns a falling statement into a persuasive triad',
        ],
        {
          explain: b('Replacing trailing fillers with calm silence preserves the weight of a well-crafted closing line.', 'Remplacer le tic de fin par un silence posé préserve toute la force de la conclusion.'),
        },
      ),
      sort(
        b('Sort each speaking habit into Polished Keynote / Podcast or Nervous Filler Habit.', 'Classez chaque réflexe : Orateur maîtrisé ou Tic de remplissage.'),
        [b('Polished keynote / podcast', 'Orateur maîtrisé'), b('Nervous filler habit', 'Tic de remplissage')],
        [
          ['Micro-pause après « En revanche »', 0],
          ['Chute nette suivie de 1 s de silence', 0],
          ['Annonce claire : « Deux enjeux dominent… »', 0],
          ['Transition par « Dès lors »', 0],
          ['Enchaîner « du coup… euh… voilà »', 1],
          ['Combler chaque respiration par « genre »', 1],
          ['Avaler la fin de phrase sans pause', 1],
          ['Répéter « en fait, en fait » entre deux idées', 1],
        ],
      ),
      gap(
        P.complete,
        'Pour annoncer un renversement logique, dites « ___ », faites une courte ___, puis remplacez les « du coup » par « ___ » afin de garder un registre ___.',
        [['En revanche'], ['pause'], ['dès lors'], ['soutenu']],
        {
          choices: [
            ['En revanche', 'Du coup', 'Voilà'],
            ['pause', 'plainte', 'faute'],
            ['dès lors', 'genre', 'ben'],
            ['soutenu', 'familier', 'relâché'],
          ],
          explain: b('En revanche + brief pause + dès lors builds crisp C1 logical signposting.', 'En revanche + courte pause + dès lors structurent nettement le discours C1.'),
        },
      ),
      ord(
        P.order,
        'Une seconde de silence après une thèse forte vaut mieux que trois hésitations.',
        {
          tr: b('One second of silence after a strong thesis is worth more than three hesitations.', 'Une seconde de silence après une thèse forte vaut mieux que trois hésitations.'),
          extra: ['jamais'],
          explain: b('Intentional silence reinforces credibility far better than anxious fillers.', 'Le silence assumé renforce la crédibilité bien mieux que les mots de remplissage.'),
        },
      ),
    ],
    [
      b('Treat silence as acoustic punctuation: 0.3s after pivots (Or, En revanche) and 0.8–1s around core claims.', 'Faites du silence une ponctuation sonore : 0,3 s après les pivots (Or, En revanche) et 0,8–1 s autour des thèses.'),
      b('Replace casual fillers (euh, du coup, voilà) with crisp C1 connectors (dès lors, autrement dit, par conséquent).', 'Remplacez les tics (euh, du coup, voilà) par des connecteurs C1 nets (dès lors, autrement dit, par conséquent).'),
      b('End powerful statements on a firm downward pitch contour and hold the silence.', 'Achevez les phrases fortes sur une descente nette et tenez le silence sans combler le vide.'),
    ],
    [
      ['une micro-pause', b('brief 0.3s logical pause', 'courte respiration après un connecteur')],
      ['dès lors', b('from then on / consequently', 'par conséquent (soutenu)')],
      ['un tic de langage', b('verbal filler habit (euh, voilà)', 'mot parasite répété inconsciemment')],
      ['asseoir son propos', b('give authority to one’s point', 'renforcer la portée de son argument')],
    ],
  ),

  lesson(
    C,
    3,
    ['persuasive-pacing-and-triads', 'rythme-oratoire-et-rythme-ternaire'],
    b('Persuasive pacing, asides & rhetorical triads', 'Débit persuasif, incises et rythme ternaire'),
    b('Modulate your speaking speed across a C1 talk, separate parenthetical asides cleanly by pitch, and master the three-part French cadence.', 'Moduler le tempo d’une prise de parole C1, détacher les incises par la hauteur de voix et maîtriser le rythme ternaire.'),
    [
      b('Vary pace intentionally between exposition (~150 wpm), key claims, and parenthetical asides', 'Varier le débit entre exposé, formule forte et incise parenthétique'),
      b('Drop pitch slightly for parenthetical asides and return cleanly to the main line', 'Abaisser la hauteur de voix sur une incise avant de reprendre la courbe principale'),
      b('Deliver French rhetorical triads (rythme ternaire) with balanced rising-rising-falling cadence', 'Interpréter le rythme ternaire sur une cadence montante-montante-descendante'),
    ],
    13,
    [
      card(
        b('Pacing, vocal asides, and the French rule of three', 'Moduler le débit, les incises et le rythme ternaire'),
        b(
          'A flat 150-words-per-minute stream puts any audience to sleep—even in fluent French. **1) Slow down by 15 %** on core definitions or surprising figures. **2) Shift down in pitch and slightly speed up** for brief **asides (*incises*)**: *« Ce projet — **et je pèse mes mots** — redéfinit notre secteur. »* Notice how lowering your voice on *et je pèse mes mots* lets the main clause resume seamlessly! **3) Harness the *rythme ternaire***: French rhetoric loves groups of **three** elements of growing weight, spoken **↗ / ↗ / ↘**: *« Observer sans préjugé ↗, analyser avec rigueur ↗, et décider avec courage ↘. »*',
          'Un débit uniforme endort l’auditoire, même dans un français parfait. **1) Ralentissez d’environ 15 %** sur une définition clé ou un chiffre marquant. **2) Baissez d’un cran la hauteur de voix** et accélérez légèrement dans une **incise** : *« Ce projet — **et je pèse mes mots** — redéfinit notre secteur. »* En revenant à la hauteur de départ, le fil reprend sans effort ! **3) Maîtrisez le rythme ternaire** : la rhétorique française affectionne les séries de **trois** segments équilibrés ou croissants, dits **↗ / ↗ / ↘** : *« Observer sans préjugé ↗, analyser avec rigueur ↗, et décider avec courage ↘. »*',
        ),
        {
          table: {
            head: [b('Device', 'Procédé'), b('Pitch & speed shift', 'Voix et tempo'), b('Rhetorical effect', 'Effet oratoire')],
            rows: [
              ['Incise (vocal aside)', 'Slightly lower pitch, brisker pace', 'Adds nuance without losing main thread'],
              ['Rythme ternaire', 'Term 1 ↗ | Term 2 ↗ | Term 3 ↘', 'Creates elegance, balance, and closure'],
              ['Ralentissement ciblé', '−15 % pace + crisp consonants', 'Marks an essential takeaway'],
            ],
          },
          ex: [
            ['La transition — chacun ici le constate — exige à la fois du temps ↗, de l’écoute ↗ et de la méthode ↘.', b('The transition—as everyone here sees—requires time, listening, and method.', 'Incise plus grave au centre, puis triade finale montante-montante-descendante.')],
          ],
        },
      ),
      culture(
        b('Podcasts & keynotes across the Francophonie', 'Balados et prises de parole dans la francophonie'),
        b(
          'In Québec and Canadian French broadcasts, **un balado** (short for *baladodiffusion*) is the standard term for a podcast, and **la relance** refers to the host’s crisp follow-up question. Whether hosting in Montréal, Brussels, or Paris, the same prosodic rule holds: listeners remember **contrast**—between brisk storytelling and slower thesis statements, and between high-energy triads and calm pauses.',
          'Au Québec, on parle couramment de **balado** (de *baladodiffusion*) et de **relance** pour désigner la question de suivi d’un animateur. À Montréal comme à Bruxelles ou Paris, le même principe règne : l’auditeur retient le **contraste** entre narration alerte, thèses posées et cadences ternaires.',
        ),
      ),
      mc(
        b('How should you voice the parenthetical aside in « Cette réforme — soyons lucides — prendra du temps »?', 'Comment interpréter l’incise dans « Cette réforme — soyons lucides — prendra du temps » ?'),
        [
          'Drop pitch slightly and quicken pace modestly on soyons lucides, then return to the main pitch on prendra',
          'Raise pitch sharply to a shout on soyons lucides',
          'Keep the exact same pitch, speed, and pause on every syllable',
          'End soyons lucides with a full 1.5-second closing period drop as if finished',
        ],
        {
          explain: b('Lowering pitch slightly marks an aside cleanly as a side-channel comment while keeping the main sentence suspended.', 'Un léger décrochage vers le bas détache l’incise tout en maintenant l’attente de la suite.'),
        },
      ),
      mc(
        b('What intonation pattern completes a French rhetorical triad (*rythme ternaire*) cleanly?', 'Quelle courbe mélodique achève avec élégance un rythme ternaire ?'),
        [
          'Rising ↗ on term 1, higher rise ↗ on term 2, clear falling closure ↘ on term 3',
          'Falling ↘ on all three terms equally',
          'Rising ↗ on all three terms so the third ends like a question',
          'Flat monotone on terms 1 and 2, rising sharply on term 3',
        ],
        {
          explain: b('Two continuation rises build momentum into a decisive falling cadence on the third element.', 'Deux montées successives construisent l’élan vers la chute conclusive du troisième terme.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Incise parenthétique', b('Lower pitch + slightly quicker delivery', 'Hauteur abaissée + débit un peu plus vif')],
          ['Rythme ternaire', b('Three balanced segments (↗ / ↗ / ↘)', 'Trois segments cadencés (↗ / ↗ / ↘)')],
          ['Ralentissement ciblé', b('−15 % speed on key thesis or figure', 'Ralentissement volontaire sur le chiffre clé')],
          ['Relance de balado', b('Targeted follow-up question after an answer', 'Question rebond de l’animateur après une réponse')],
        ],
      ),
      gap(
        P.complete,
        'Dans un rythme ___, les deux premiers termes s’achèvent sur une ___ pour maintenir l’attention, tandis que le troisième porte la ___ conclusive.',
        [['ternaire'], ['montée'], ['chute']],
        {
          choices: [
            ['ternaire', 'binaire', 'monotone'],
            ['montée', 'pause longue', 'plosive'],
            ['chute', 'montée', 'hésitation'],
          ],
          explain: b('A triad uses two rises (↗ / ↗) leading into a decisive final drop (↘).', 'Le rythme ternaire enchaîne deux montées avant la chute finale.'),
        },
      ),
      dlg(
        b('Podcast host coaching a guest before recording', 'Préparer un invité avant l’enregistrement d’un balado'),
        b('Élodie records a French podcast in Montréal with an author, Marc.', 'Élodie prépare l’enregistrement d’un balado avec son invité, Marc.'),
        [['Élodie', 'f'], ['Marc', 'm']],
        [
          [0, 'Bienvenue dans le balado, Marc ! Petit conseil avant le générique : ton dernier exemple contenait quatre idées de suite très vite. Comment voudrais-tu le poser ?', b('Welcome to the podcast, Marc! Quick tip before the intro: your last example packed four fast ideas in a row. How would you like to land it?', 'Petit conseil avant le générique : comment poser ta phrase clé ?')],
          [1, {
            options: [
              'Je vais le resserrer en trois points équilibrés : montée sur les deux premiers, chute calme sur le troisième, puis une vraie pause.',
              'Je vais ajouter « euh » et « du coup » entre chaque idée pour paraître spontané.',
              'Je vais lire la phrase d’une seule traite très vite sans aucune variation de hauteur.',
            ],
            explain: b('Distilling into a triad (↗ / ↗ / ↘) followed by silence maximizes broadcast impact.', 'Resserer en rythme ternaire suivi d’un silence maximise l’impact au micro.'),
          }],
          [0, 'Parfait ! Et quand tu ajoutes « entre nous soit dit » au milieu de ta réponse, pense à détacher l’incise.', b('Perfect! And when you add “between you and me” mid-answer, remember to separate the aside.', 'Et quand tu ajoutes une incise au milieu, pense à la détacher.')],
          [1, {
            options: [
              'Oui : je baisse légèrement la voix sur l’incise, puis je reprends exactement le fil de ma phrase.',
              'Oui : je prononce toutes les lettres muettes comme le -ct de respect pour faire sérieux.',
              'Oui : je coupe juste après « dans » pour reprendre mon souffle.',
            ],
            explain: b('Lowering pitch slightly separates the parenthetical aside cleanly without losing the syntactic thread.', 'Baisser légèrement la voix sur l’incise la distingue sans rompre la phrase principale.'),
          }],
          [0, 'On enregistre dans cinq secondes… c’est parti !', b('Recording in five seconds… here we go!', 'On enregistre dans cinq secondes… c’est parti !')],
        ],
      ),
      write(
        b('Script a 45–70 word C1 keynote or podcast opening with prosodic stage notes', 'Rédiger une ouverture de conférence ou balado C1 annotée (45–70 mots)'),
        b('Write a 45–70 word opening for a French talk or podcast on a topic of your choice (AI, urban life, climate, or culture). Include: one strategic connector + [pause], one parenthetical aside set off by dashes, and one rhetorical triad marked with ↗ / ↗ / ↘.', 'Rédigez une ouverture de 45 à 70 mots pour une conférence ou un balado. Intégrez : un connecteur logique suivi de [pause], une incise entre tirets et un rythme ternaire noté avec ↗ / ↗ / ↘.'),
        45,
        70,
        [
          b('Open with a crisp hook and a logical pivot followed by [pause]', 'Ouvrir par une accroche et un pivot logique suivi de [pause]'),
          b('Insert a parenthetical aside (— … —) meant to be pitched slightly lower', 'Insérer une incise entre tirets (— … —) prévue sur un ton plus bas'),
          b('Close with a three-part cadence marked ↗ / ↗ / ↘', 'Conclure par une cadence ternaire notée ↗ / ↗ / ↘'),
        ],
        'Nos grandes villes changent aujourd’hui plus vite que nos habitudes quotidiennes. Or [pause], l’architecture urbaine actuelle — chacun le constate chaque matin en traversant son quartier — répond encore trop souvent aux besoins d’hier. Repenser l’espace public exige trois choix courageux : ralentir la circulation ↗, multiplier les îlots de fraîcheur ↗, et rendre les rues aux habitants ↘. [1 s]',
      ),
    ],
    [
      b('Modulate pace deliberately: slow ~15 % on key takeaways, drop pitch lightly on parenthetical asides.', 'Variez le débit à dessein : ralentissez d’environ 15 % sur l’essentiel, baissez d’un cran sur les incises.'),
      b('Master the French rythme ternaire: three balanced segments pitched ↗ / ↗ / ↘.', 'Maîtrisez le rythme ternaire : trois segments équilibrés portés sur la courbe ↗ / ↗ / ↘.'),
      b('Contrast brisk narrative sections with poised, filler-free pauses to command any room or mic.', 'Alternez récit alerte et pauses posées sans tics pour captiver salle ou auditeurs.'),
    ],
    [
      ['le rythme ternaire', b('three-part rhetorical cadence', 'construction oratoire en trois temps')],
      ['une incise', b('a parenthetical vocal aside', 'remarque insérée au milieu d’une phrase')],
      ['la relance', b('host’s follow-up prompt', 'question d’approfondissement de l’animateur')],
      ['pincer / peser ses mots', b('to choose one’s words carefully', 'parler avec mesure et précision')],
    ],
  ),
];

export default lessons;
