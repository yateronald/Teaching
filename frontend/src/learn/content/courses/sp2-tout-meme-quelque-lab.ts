import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Four short words—leur, tout, même and quelque—cause half the B2 grammar-spelling deductions in exams and professional writing. Learn exact two-second substitution tests to separate invariable leur from leurs, adverbial tout from toute, variable même, and quelque vs quel que.',
    'Quatre petits mots — leur, tout, même et quelque — concentrent une grande part des fautes d’orthographe au niveau B2. Maîtrisez des tests rapides pour séparer leur pronom de leurs déterminant, tout adverbe de toute accordé, même variable ou invariable, et quelque de quel que.',
  ),
  outcomes: [
    b('Never add -s to the indirect object pronoun leur before a verb', 'Ne jamais ajouter de -s au pronom leur devant un verbe'),
    b('Handle tout / toute / tous / toutes accurately—including the feminine consonant exception', 'Accorder tout / toute / tous / toutes sans oublier l’exception féminine devant consonne'),
    b('Distinguish invariable adverb même from variable adjective/pronoun mêmes', 'Distinguer même adverbe (invariable) et mêmes adjectif ou pronom (variable)'),
    b('Choose cleanly between quelque, quelques and two-word quel(le)(s) que + subjunctive', 'Choisir sans erreur entre quelque, quelques et quel(le)(s) que + subjonctif'),
  ],
};

const C = 'sp2-tout-meme-quelque-lab';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['leur-pronoun-vs-leurs-determiner', 'leur-pronom-invariable-vs-leurs-determinant'],
    b('leur (pronoun) vs leur / leurs (determiner)', 'leur (pronom) vs leur / leurs (déterminant)'),
    b('Use the lui vs mon/mes test to know instantly when leur takes -s.', 'Utiliser le test lui vs mon/mes pour savoir aussitôt quand leur prend un -s.'),
    [
      b('Keep indirect pronoun leur invariable before verbs (Je leur ai dit)', 'Laisser le pronom leur toujours invariable devant un verbe'),
      b('Match possessive determiner leur / leurs to the noun owned, not the owners', 'Accorder le déterminant leur / leurs avec le nom possédé'),
      b('Choose natural singular vs plural nouns after plural owners (leur manteau / leurs manteaux)', 'Choisir singulier ou pluriel logique après leur / leurs'),
    ],
    13,
    [
      card(
        b('The two-second test: replace with lui or mon / mes', 'Le test en deux secondes : lui ou mon / mes'),
        b(
          '1) **Before a verb → Pronoun (= à eux / à elles)**: replace **leur** with **lui**! If *lui* works, **leur NEVER takes -s**: *Je **leur** parle* (= *Je lui parle*), *On **leur** a donné* (= *On lui a donné*).\n2) **Before a noun → Possessive determiner**: replace **leur(s)** with **mon / ma** or **mes**! Match the **noun owned**, NOT the number of owners:\n• One thing shared (or one each): *Les élèves rangent **leur** cahier* (= *mon cahier*).\n• Several things owned: *Les élèves rangent **leurs** cahiers* (= *mes cahiers*).',
          '1) **Devant un verbe → Pronom (= à eux / à elles)** : remplacez **leur** par **lui** ! Si *lui* fonctionne, **leur ne prend JAMAIS de -s** : *Je **leur** parle* (= *Je lui parle*), *On **leur** a donné* (= *On lui a donné*).\n2) **Devant un nom → Déterminant possessif** : remplacez **leur(s)** par **mon / ma** ou **mes** ! L’accord dépend de **l’objet possédé**, pas du nombre de possesseurs :\n• Un seul objet (commun ou par personne) : *Les élèves rangent **leur** cahier* (= *mon cahier*).\n• Plusieurs objets : *Les élèves rangent **leurs** cahiers* (= *mes cahiers*).',
        ),
        {
          table: {
            head: [b('Position', 'Place'), b('Test', 'Test'), b('Form', 'Forme')],
            rows: [
              ['Je ___ écris souvent.', 'Je lui écris', 'leur (NEVER -s)'],
              ['___ projet est ambitieux.', 'Mon projet est…', 'Leur projet'],
              ['___ résultats sont excellents.', 'Mes résultats sont…', 'Leurs résultats'],
              ['Je ___ ai rendu ___ clés.', 'lui / mes clés', 'leur … leurs clés'],
            ],
          },
          ex: [
            ['Ces candidats ont bien préparé leurs dossiers ; le jury leur répondra vendredi.', 'These candidates prepared their files well; the jury will reply to them on Friday.'],
            ['Les voisins ont prêté leur voiture et leurs outils pour le déménagement.', 'The neighbours lent their car and their tools for the move.'],
          ],
        },
      ),
      trap(
        b('Watch « le leur / les leurs » and verb-object clusters', 'Attention à « le leur / les leurs » et aux suites de pronoms'),
        b(
          'The possessive **pronoun** *le leur, la leur, les leurs* DOES agree with what it replaces (*Nos idées sont bonnes, mais **les leurs** sont meilleures*). Conversely, if a pronoun sits between **les** and a verb (**Je les leur envoie** = *Je les lui envoie*), **leur** is still an indirect pronoun → **no -s**!',
          'Le **pronom possessif** *le leur, la leur, les leurs* s’accorde avec ce qu’il remplace (*Nos idées sont bonnes, mais **les leurs** sont meilleures*). En revanche, dans **Je les leur envoie** (= *Je les lui envoie*), **leur** reste pronom personnel COI → **jamais de -s** !',
        ),
      ),
      flash(
        b('leur vs leurs at a glance', 'leur ou leurs en un coup d’œil'),
        [
          ['Je leur ai envoyé le lien.', b('lui works -> leur (no -s)', 'pronom COI : jamais de -s')],
          ['Ils ont oublié leur mot de passe.', b('one password -> leur (no -s)', 'un seul nom possédé : leur')],
          ['Ils ont changé leurs habitudes.', b('plural habits -> leurs', 'nom possédé pluriel : leurs')],
          ['Je les leur ai montrés.', b('Je les lui ai montrés -> leur', 'deux pronoms devant verbe : leur')],
          ['Ces valises sont les leurs.', b('possessive pronoun (plural) -> les leurs', 'pronom possessif pluriel : les leurs')],
        ],
      ),
      sort(
        b('Sort into leur (invariable pronoun or singular determiner) vs leurs (plural).', 'Classez : leur (sans s) ou leurs (avec s).'),
        [b('leur (no -s)', 'leur (sans s)'), b('leurs (with -s)', 'leurs (avec s)')],
        [
          ['Je ___ ai posé une question.', 0],
          ['Ils protègent ___ données.', 1],
          ['Elles ont gardé ___ calme.', 0],
          ['Ces clés sont les ___.', 1],
          ['Nous ___ transmettons la note.', 0],
          ['___ arguments m’ont convaincu.', 1],
        ],
      ),
      mc(
        P.spelling,
        [
          'Les stagiaires ont présenté leurs conclusions et le jury leur a posé des questions.',
          'Les stagiaires ont présenté leur conclusions et le jury leurs a posé des questions.',
          'Les stagiaires ont présenté leurs conclusions et le jury leurs a posé des questions.',
          'Les stagiaires ont présenté leur conclusions et le jury leur a posé des questions.',
        ],
        {
          explain: b('leurs conclusions (mes conclusions -> plural); jury leur a posé (lui a posé -> invariable pronoun).', 'leurs conclusions (mes conclusions) ; leur a posé (lui a posé -> pronom invariable).'),
        },
      ),
      gap(
        P.complete,
        'Les locataires ont signalé ___ problèmes au propriétaire, mais celui-ci ne ___ a pas répondu malgré ___ appels.',
        [['leurs'], ['leur'], ['leurs']],
        {
          strict: true,
          choices: [
            ['leurs', 'leur'],
            ['leur', 'leurs'],
            ['leurs', 'leur'],
          ],
          explain: b('leurs problèmes (mes problèmes), ne leur a pas répondu (ne lui a pas répondu), leurs appels (mes appels).', 'leurs problèmes (déterminant pluriel), leur a répondu (pronom COI), leurs appels (déterminant pluriel).'),
        },
      ),
      ord(
        P.order,
        'Nous leur avons rendu leurs passeports avant leur départ.',
        {
          tr: b('We gave them back their passports before their departure.', 'Nous leur avons rendu leurs passeports avant leur départ.'),
          extra: ['leures'],
          explain: b('leur (pronoun = lui), leurs passeports (plural owned), leur départ (singular owned).', 'leur (pronom = lui), leurs passeports (pluriel), leur départ (singulier).'),
        },
      ),
      mc(
        P.spelling,
        [
          'Vos propositions sont claires, mais les leurs restent mieux financées et je les leur recommande.',
          'Vos propositions sont claires, mais les leur restent mieux financées et je les leurs recommande.',
          'Vos propositions sont claires, mais les leurs restent mieux financées et je les leurs recommande.',
          'Vos propositions sont claires, mais les leur restent mieux financées et je les leur recommande.',
        ],
        {
          explain: b('les leurs (possessive pronoun replacing propositions); je les leur recommande (= je les lui recommande -> invariable).', 'les leurs (pronom possessif pluriel) ; je les leur recommande (= je les lui recommande -> invariable).'),
        },
      ),
    ],
    [
      b('Before a verb (test: lui): leur is a pronoun and NEVER takes -s.', 'Devant un verbe (test : lui), leur est pronom et ne prend JAMAIS de -s.'),
      b('Before a noun (test: mon / mes): leur / leurs agrees with the noun owned, not the owners.', 'Devant un nom (test : mon / mes), leur / leurs s’accorde avec le mot possédé.'),
      b('Possessive pronoun le leur / la leur / les leurs agrees with its antecedent.', 'Le pronom possessif le leur / la leur / les leurs s’accorde avec son antécédent.'),
    ],
    [
      ['un possesseur', b('an owner / possessor', 'personne qui possède')],
      ['un pronom possessif', b('a possessive pronoun (les leurs)', 'pronom marquant la possession')],
      ['transmettre', b('to forward / pass on', 'faire parvenir')],
      ['un argument', b('an argument / point', 'preuve ou raison avancée')],
    ],
  ),

  lesson(
    C,
    2,
    ['tout-variable-vs-invariable-and-meme', 'tout-variable-ou-invariable-et-meme'],
    b('tout (variable vs adverb) & même', 'tout (variable ou adverbe) et même'),
    b('Master the feminine consonant trap for adverbial tout and know when même takes -s.', 'Maîtriser l’accord euphonique de tout adverbe au féminin et savoir quand même prend un -s.'),
    [
      b('Identify whether tout means « every / all » (variable) or « completely » (adverb)', 'Distinguer tout déterminant/pronom de tout adverbe (« tout à fait »)'),
      b('Apply the feminine consonant/aspirated-h exception: elle est toute surprise vs tout heureuse', 'Appliquer l’exception féminine devant consonne ou h aspiré : toute surprise vs tout heureuse'),
      b('Separate variable même (les mêmes, eux-mêmes) from invariable même ("even")', 'Distinguer même variable (les mêmes, eux-mêmes) de même adverbe (« même eux »)'),
    ],
    13,
    [
      card(
        b('tout = variable determiner/pronoun OR adverb (« completely »)', 'tout : déterminant/pronom OU adverbe (« tout à fait »)'),
        b(
          '1) **Determiner or pronoun (`all / every`)** → agrees freely: **tout** le monde, **toute** la journée, **tous** les projets, **toutes** les idées, **tous** sont venus.\n2) **Adverb (`completely / very`) before an adjective** → normally **invariable**: *ils sont **tout** étonnés*, *elle est **tout** heureuse*, *des salles **tout** ouvertes*.\n**Euphony exception**: before a **feminine adjective starting with a consonant or aspirated h**, adverb **tout** agrees for sound: *elle est **toute** surprise*, *elles étaient **toutes** honteuses*!',
          '1) **Déterminant ou pronom (« chaque / l’ensemble »)** → variable : **tout** le jour, **toute** la ville, **tous** les mois, **toutes** les pages.\n2) **Adverbe (« tout à fait ») devant adjectif** → normalement **invariable** : *ils sont **tout** étonnés*, *elle est **tout** heureuse*, *des fenêtres **tout** ouvertes*.\n**Exception d’euphonie** : devant un **adjectif féminin commençant par une consonne ou un h aspiré**, **tout** s’accorde : *elle est **toute** surprise*, *elles étaient **toutes** honteuses* !',
        ),
        {
          table: {
            head: [b('Meaning', 'Sens'), b('Before…', 'Devant…'), b('Form', 'Forme')],
            rows: [
              ['all / every', 'les rues / les gens', 'toutes / tous'],
              ['completely (masc.)', 'étonnés / petits', 'tout (invariable)'],
              ['completely (fem. + vowel/h muet)', 'étonnée / heureuses', 'tout (invariable)'],
              ['completely (fem. + consonant/h aspiré)', 'surprise / contentes', 'toute / toutes'],
            ],
          },
        },
      ),
      trap(
        b('When does même take an -s?', 'Quand même prend-il un -s ?'),
        b(
          '• **Variable (`mêmes`)** when it means *identical* before a noun (**les mêmes raisons**) or reinforces a plural noun/pronoun right before it (**eux-mêmes**, **les experts eux-mêmes**, **ces règles mêmes**).\n• **Invariable (`même`)** when it means **"even"** (usually movable before a verb or whole group): ***Même** les spécialistes hésitent*, *Ils ont travaillé tard, **même** le dimanche*.',
          '• **Variable (`mêmes`)** quand il signifie *identique* devant un nom (**les mêmes raisons**) ou quand il suit un nom/pronom pluriel pour insister (**eux-mêmes**, **ces règles mêmes**).\n• **Invariable (`même`)** quand il signifie **« aussi / jusqu’à »** (adverbe) : ***Même** les spécialistes hésitent*, *Ils ont travaillé, **même** la nuit*.',
        ),
      ),
      flash(
        b('Classic B2 tout & même contrasts', 'Contrastes B2 avec tout et même'),
        [
          ['Elles sont tout émues.', b('fem. + vowel -> adverb tout invariable', 'féminin + voyelle : tout invariable')],
          ['Elles sont toutes surprises.', b('fem. + consonant -> toutes agrees!', 'féminin + consonne : toutes s’accorde !')],
          ['Ils sont tout surpris.', b('masc. plural -> adverb tout invariable!', 'masculin pluriel : tout reste invariable !')],
          ['Même les directeurs doutent.', b('"even" -> adverb même invariable', 'sens « jusqu’à » : même invariable')],
          ['Les directeurs eux-mêmes doutent.', b('after plural pronoun -> mêmes', 'après pronom pluriel : eux-mêmes')],
        ],
      ),
      sort(
        b('Sort into tout (invariable) or toute / toutes (agreed).', 'Classez : tout (invariable) ou toute / toutes (accordé).'),
        [b('tout (invariable)', 'tout (invariable)'), b('toute / toutes (agreed)', 'toute / toutes (accordé)')],
        [
          ['Ils étaient ___ contents.', 0],
          ['Elle était ___ contente.', 1],
          ['Elles étaient ___ heureuses.', 0],
          ['Elles étaient ___ honteuses.', 1],
          ['Des portes ___ ouvertes', 0],
          ['Des fleurs ___ fraîches', 1],
        ],
        { explain: b('Adverbial tout agrees ONLY before a feminine adjective starting with a consonant or aspirated h.', 'Tout adverbe ne s’accorde que devant un adjectif féminin commençant par une consonne ou un h aspiré.') },
      ),
      mc(
        P.form,
        [
          'Les candidates étaient tout émues au début, puis toutes fières de leur présentation.',
          'Les candidates étaient toutes émues au début, puis tout fières de leur présentation.',
          'Les candidates étaient toutes émues au début, puis toutes fières de leur présentation.',
          'Les candidates étaient tous émus au début, puis tout fières de leur présentation.',
        ],
        {
          explain: b('émues starts with a vowel (tout émues); fières starts with consonant f (toutes fières).', 'émues commence par une voyelle (tout émues) ; fières commence par une consonne (toutes fières).'),
        },
      ),
      gap(
        P.complete,
        '___ les erreurs sont pardonnées : ___ les clients exigeants ont retrouvé les ___ conditions qu’eux-___.',
        [['Toutes'], ['même'], ['mêmes'], ['mêmes']],
        {
          strict: true,
          choices: [
            ['Toutes', 'Tout', 'Tous'],
            ['même', 'mêmes'],
            ['mêmes', 'même'],
            ['mêmes', 'même'],
          ],
          explain: b('Toutes les erreurs (determiner), même (= even -> invariable), les mêmes conditions (same -> plural), eux-mêmes (plural pronoun).', 'Toutes les erreurs (déterminant), même (« jusqu’à » -> invariable), les mêmes (identiques -> pluriel), eux-mêmes (pluriel).'),
        },
      ),
      pairs(
        P.match,
        [
          ['tout étonnés', b('masc. pl. + vowel -> tout', 'masculin pluriel : tout invariable')],
          ['tout à fait', b('completely -> always tout', 'locution invariable')],
          ['toutes petites', b('fem. pl. + consonant -> toutes', 'féminin pluriel + consonne : toutes')],
          ['les mêmes faits', b('identical facts -> mêmes', 'adjectif pluriel : mêmes')],
          ['même nos voisins', b('"even our neighbours" -> même', 'adverbe invariable : même')],
        ],
      ),
      ord(
        P.order,
        'Même les journalistes étaient tout surpris par ces mêmes chiffres.',
        {
          tr: b('Even the journalists were completely surprised by these same figures.', 'Même les journalistes étaient tout surpris par ces mêmes chiffres.'),
          extra: ['touts'],
          explain: b('Même (= even) is invariable; tout surpris is masculine plural adverb (never « touts »!); ces mêmes chiffres agrees.', 'Même (adverbe), tout surpris (masculin pluriel invariable, jamais « touts » !), ces mêmes chiffres (pluriel).'),
        },
      ),
    ],
    [
      b('Adverbial tout ("completely") is invariable EXCEPT before a feminine adjective starting with a consonant or aspirated h.', 'Tout adverbe reste invariable SAUF devant un adjectif féminin à consonne ou h aspiré (toute surprise).'),
      b('Never write « touts »! Masculine plural of tout is tous (never adverbial).', 'N’écrivez jamais « touts » : le masculin pluriel est tous.'),
      b('même = invariable when it means "even"; variables mêmes = "same" or after a plural noun/pronoun.', 'même (= jusqu’à) est invariable ; mêmes s’accorde au sens d’identique ou après un pronom pluriel.'),
    ],
    [
      ['une exception d’euphonie', b('a sound-based spelling exception', 'accord dicté par la prononciation')],
      ['h aspiré', b('aspirated h (blocks liaison/elision: honteuse)', 'h qui bloque élision et liaison')],
      ['tout à fait', b('completely / altogether', 'entièrement')],
      ['eux-mêmes', b('themselves', 'pronom d’insistance pluriel')],
    ],
  ),

  lesson(
    C,
    3,
    ['quelque-quelques-and-quel-que', 'quelque-quelques-ou-quel-que'],
    b('quelque, quelques & quel(le)(s) que', 'quelque, quelques et quel(le)(s) que'),
    b('Separate determiner quelque(s), adverbial quelque and two-word quel(le)(s) que + subjunctive.', 'Distinguer quelque(s) déterminant, quelque adverbe invariable et quel(le)(s) que + subjonctif.'),
    [
      b('Recognise plural quelques ("a few") vs singular quelque ("some")', 'Employer quelque (singulier) et quelques (pluriel = « plusieurs »)'),
      b('Keep adverb quelque invariable before numbers ("about") and adjectives ("however")', 'Laisser quelque adverbe invariable devant un nombre (« environ ») ou un adjectif (« si »)'),
      b('Write two-word quel / quelle / quels / quelles que before être or pouvoir + subjunctive', 'Accorder quel(le)(s) que en deux mots avec le sujet du verbe au subjonctif'),
    ],
    13,
    [
      card(
        b('One word (quelque / quelques) vs two words (quel que)', 'En un mot (quelque / quelques) ou en deux mots (quel que)'),
        b(
          'Test what immediately follows:\n1) **Two words + verb in the subjunctive (`être`, `pouvoir être`)** → **quel / quelle / quels / quelles que**, agreeing with the **subject of the verb**:\n• ***Quelles que** soient vos **raisons*** (subject = *vos raisons*, fem. pl.)\n• ***Quel qu’**en soit le **prix*** (subject = *le prix*, masc. sg.)\n2) **One word `quelques` + plural noun** ("a few"): ***quelques** amis, **quelques** minutes*.\n3) **One word `quelque` (ALWAYS invariable)** when it means **"about"** before a number (*quelque deux cents personnes*) OR **"however"** before an adjective (*quelque brillants qu’ils soient*).',
          'Regardez toujours ce qui suit directement :\n1) **En deux mots devant un verbe au subjonctif (`être`, `pouvoir être`)** → **quel / quelle / quels / quelles que**, accordé avec le **sujet du verbe** :\n• ***Quelles que** soient vos **raisons*** (sujet = *vos raisons*, f. pl.)\n• ***Quel qu’**en soit le **prix*** (sujet = *le prix*, m. sg.)\n2) **En un mot `quelques` + nom pluriel** (« plusieurs ») : ***quelques** amis, **quelques** minutes*.\n3) **En un mot `quelque` (TOUJOURS invariable)** au sens d’**« environ »** devant un nombre (*quelque deux cents personnes*) ou de **« si … que »** devant un adjectif (*quelque brillants qu’ils soient*).',
        ),
        {
          table: {
            head: [b('Context', 'Contexte'), b('Test', 'Équivalent'), b('Spelling', 'Orthographe')],
            rows: [
              ['___ soient nos difficultés', 'subjunctive verb', 'Quelles que'],
              ['___ soit votre avis', 'subjunctive verb', 'Quel que'],
              ['___ pages à relire', 'plusieurs pages', 'quelques'],
              ['___ trente candidats', 'environ trente', 'quelque'],
              ['___ habiles qu’elles paraissent', 'si habiles qu’elles…', 'quelque'],
            ],
          },
        },
      ),
      tip(
        b('Watch « quelque + adjective + noun »!', 'Piège : « quelque + adjectif + nom » !'),
        b(
          'If **quelque** sits before **adjective + plural noun + que**, ask what it modifies:\n• *quelques bonnes idées* = "a few good ideas" (**plural**).\n• *quelque habiles que soient ces mesures* = "however clever these measures are" (modifies adjective *habiles* → **invariable** *quelque*!).',
          'Ne confondez pas *quelques bonnes idées* (= plusieurs idées : **quelques**) avec *quelque habiles que soient ces idées* (= si habiles soient-elles : **quelque** adverbe modifiant l’adjectif, donc invariable !).',
        ),
      ),
      flash(
        b('Key B2 patterns', 'Modèles B2 à mémoriser'),
        [
          ['Quels que soient vos doutes', b('masc. pl. subject vos doutes -> Quels que', 'sujet masculin pluriel : Quels que')],
          ['Quelle que soit sa décision', b('fem. sg. subject sa décision -> Quelle que', 'sujet féminin singulier : Quelle que')],
          ['quelque trois cents invités', b('around 300 guests -> invariable quelque', 'devant un nombre (= environ) : invariable')],
          ['quelques conseils utiles', b('a few useful tips -> quelques', 'déterminant pluriel (« plusieurs »)')],
          ['quelque complexes qu’ils paraissent', b('however complex -> invariable quelque', 'devant adjectif + que : invariable')],
        ],
      ),
      sort(
        b('Sort into One word (quelque/quelques) vs Two words (quel(le)(s) que).', 'Classez : En un mot ou En deux mots.'),
        [b('One word: quelque(s)', 'En un mot : quelque(s)'), b('Two words: quel(le)(s) que', 'En deux mots : quel(le)(s) que')],
        [
          ['___ soient les résultats', 1],
          ['___ cinquante dossiers', 0],
          ['___ puisse être l’issue', 1],
          ['___ remarques pertinentes', 0],
          ['___ habiles qu’ils soient', 0],
          ['___ fussent leurs excuses', 1],
        ],
      ),
      mc(
        P.form,
        [
          'Quelles que soient les contraintes, nous achèverons cette mission en quelques jours.',
          'Quelque soient les contraintes, nous achèverons cette mission en quelque jours.',
          'Quelque soient les contraintes, nous achèverons cette mission en quelques jours.',
          'Quelles que soient les contraintes, nous achèverons cette mission en quelque jours.',
        ],
        {
          explain: b('Quelles que agrees with les contraintes before soient; quelques jours = several days.', 'Quelles que s’accorde avec les contraintes devant soient ; quelques jours = plusieurs jours.'),
        },
      ),
      gap(
        P.complete,
        '___ soit le coût de cette réforme et ___ délicats que soient les débats, ___ deux cents experts l’ont déjà soutenue.',
        [['Quel que'], ['quelque'], ['quelque']],
        {
          strict: true,
          choices: [
            ['Quel que', 'Quelque', 'Quelle que'],
            ['quelque', 'quelques', 'quels que'],
            ['quelque', 'quelques', 'quels que'],
          ],
          explain: b('Quel que soit le coût (m. sg. verb); quelque délicats que (adverb before adj.); quelque deux cents (= around -> invariable).', 'Quel que soit le coût (verbe) ; quelque délicats (adverbe) ; quelque deux cents (environ -> invariable).'),
        },
      ),
      dlg(
        b('Final review of an executive memo', 'Relecture d’une note de direction'),
        b('You help a colleague fix three tricky lines before circulation.', 'Vous aidez un collègue à corriger trois phrases avant diffusion.'),
        [['Collègue', 'm'], ['Vous', 'f']],
        [
          [0, 'Regarde cette phrase : « Quelque soient vos priorités, merci de répondre avant midi. » C’est bon ?', 'Look at this sentence: "Quelque soient vos priorités…" Is it right?'],
          [1, {
            options: [
              'Non, devant le verbe soient, il faut deux mots accordés : « Quelles que soient vos priorités ».',
              'Non, il suffit d’ajouter un s : « Quelques soient vos priorités ».',
              'Oui, quelque est toujours en un seul mot.',
            ],
            explain: b('Before subjunctive soient, use two words agreeing with féminine plural vos priorités -> Quelles que.', 'Devant soient, il faut deux mots accordés avec vos priorités : Quelles que.'),
          }],
          [0, 'D’accord ! Et plus bas : « Il reste quelque cinquante dossiers à traiter, tous presque finis. »', 'Got it! And below: "Il reste quelque cinquante dossiers à traiter…"'],
          [1, {
            options: [
              'Là, c’est parfait ! « Quelque » devant un nombre signifie « environ » et reste invariable.',
              'Il faut écrire « quelques cinquante dossiers » avec un s.',
              'Il faut écrire « quels que cinquante dossiers ».',
            ],
            explain: b('Quelque + number = approximately -> invariable.', 'Quelque + nombre = environ -> toujours invariable.'),
          }],
        ],
      ),
      write(
        b('B2 editorial paragraph', 'Paragraphe d’éditorial B2'),
        b('Write 4–6 sentences (55–90 words) on a community or workplace challenge using: one invariable pronoun leur, one possessive leurs, one adverbial tout/toute, one même/mêmes, and one quel(le)(s) que + subjunctive.', 'Écrivez 4 à 6 phrases (55–90 mots) sur un défi professionnel ou citoyen en employant : un pronom leur, un déterminant leurs, tout/toute adverbe, même ou mêmes, et quel(le)(s) que + subjonctif.'),
        55,
        90,
        [
          b('Correct leur (pronoun) vs leurs (determiner)', 'Emploi juste de leur (pronom) et leurs (déterminant)'),
          b('Accurate tout/toute and même/mêmes', 'Orthographe exacte de tout/toute et même/mêmes'),
          b('Proper quel(le)(s) que + subjunctive agreement', 'Accord correct de quel(le)(s) que + subjonctif'),
        ],
        'Quelles que soient les difficultés rencontrées, les bénévoles ont défendu leurs projets avec une énergie admirable. Même les élus locaux étaient tout étonnés de voir à quel point la mairie leur avait accordé peu de délais. Pourtant, les habitants eux-mêmes se sont mobilisés : quelque deux cents personnes ont répondu présent, toutes décidées à réussir.',
      ),
    ],
    [
      b('Before a subjunctive verb (soit, soient): two words quel / quelle / quels / quelles que agreeing with the subject.', 'Devant le subjonctif (soit, soient) : deux mots quel(le)(s) que accordés avec le sujet.'),
      b('quelques + plural noun = a few; quelque + number/adjective = invariable ("around / however").', 'quelques + nom pluriel = plusieurs ; quelque + nombre ou adjectif = invariable (« environ / si »).'),
      b('Double-check the four tests in one pass: leur=lui, tout=tout à fait, même=jusqu’à, quel que=devant verbe.', 'En relecture, testez : leur=lui, tout=tout à fait, même=jusqu’à, quel que=devant verbe.'),
    ],
    [
      ['une contrainte', b('a constraint / limitation', 'obligation ou limite')],
      ['un consensus', b('a consensus', 'accord général')],
      ['se mobiliser', b('to rally / mobilise', 'se rassembler pour agir')],
      ['pertinent', b('relevant / apt', 'juste et adapté au sujet')],
    ],
  ),
];

export default lessons;
