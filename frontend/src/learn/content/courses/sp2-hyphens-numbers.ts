import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Hyphens, number endings and compound nouns trigger more hesitation in French than almost any other B2 topic. Master when vingt and cent take -s, where hyphens belong in trente et un vs vingt-deux and imperatives, and how to pluralise compounds like chef-d’œuvre, timbre-poste and passe-partout.',
    'Traits d’union, accords des nombres et pluriel des noms composés soulèvent sans cesse des doutes au niveau B2. Maîtrisez l’accord de vingt et cent, la place du trait d’union (vingt-deux, trente et un, donne-le-moi), et le pluriel exact de chef-d’œuvre, timbre-poste et passe-partout.',
  ),
  outcomes: [
    b('Write French numbers cleanly—knowing when vingt and cent take -s and why mille never changes', 'Écrire sans erreur les nombres avec vingt, cent, mille et million'),
    b('Place hyphens accurately in imperatives, subject inversions and compound expressions', 'Placer les traits d’union à l’impératif, dans l’inversion et dans les expressions figées'),
    b('Form the plural of compound nouns across all grammatical structures (noun+noun, verb+noun, noun+prep+noun)', 'Former le pluriel des noms composés selon leur structure grammaticale'),
    b('Navigate both traditional French spelling and the 1990 reform transparently', 'Comprendre à la fois la règle traditionnelle et la tolérance de 1990'),
  ],
};

const C = 'sp2-hyphens-numbers';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['numbers-vingt-cent-mille-and-hyphens', 'nombres-vingt-cent-mille-et-traits-d-union'],
    b('Numbers: vingt, cent, mille & hyphens', 'Les nombres : vingt, cent, mille et traits d’union'),
    b('Apply the two-condition rule for -s on vingt and cent and place number hyphens cleanly.', 'Appliquer la double condition pour l’accord de vingt et cent et placer les traits d’union.'),
    [
      b('Add -s to vingt and cent ONLY when multiplied and at the very end of the number', 'Mettre un -s à vingt et cent uniquement s’ils sont multipliés et en fin de nombre'),
      b('Keep mille invariable always, while agreeing million and milliard as nouns', 'Laisser mille toujours invariable et accorder million et milliard'),
      b('Use traditional hyphens (under 100 without et) and recognise the 1990 all-hyphen option', 'Maîtriser le trait d’union traditionnel (vingt-deux, trente et un) et la variante de 1990'),
    ],
    13,
    [
      card(
        b('The two-lock rule for vingt and cent', 'La double serrure de vingt et cent'),
        b(
          '**`vingt`** (in *quatre-vingts*) and **`cent`** take **-s** ONLY if **BOTH** conditions hold:\n1) They are **multiplied** (*quatre × 20*, *deux × 100* — NOT *cent* alone!).\n2) They sit **at the very end of the number** (no digit after them!).\n\n• **quatre-vingts** (80 = end) vs **quatre-vingt-deux** (followed by *deux* → no **-s**).\n• **trois cents** (300 = end) vs **trois cent cinquante** (followed by *50* → no **-s**).\n• **`mille` is ALWAYS invariable** (*deux mille*, *trois mille cinq cents*).\n• **`million` and `milliard` are nouns** → take **-s** (*deux millions d’euros*) and keep **-s** on *cents* right before them (*deux cents millions*)!',
          '**`vingt`** (dans *quatre-vingts*) et **`cent`** ne prennent **-s** que si **DEUX** conditions sont réunies :\n1) Ils sont **multipliés** (*quatre-vingts*, *deux cents*, mais jamais *cent* seul !).\n2) Ils **terminent** le nombre (rien ne suit derrière !).\n\n• **quatre-vingts** (80) mais **quatre-vingt-deux** (suivi de *deux* → pas de **-s**).\n• **trois cents** (300) mais **trois cent cinquante** (suivi de *50* → pas de **-s**).\n• **`mille` est TOUJOURS invariable** (*deux mille*, *trois mille cinq cents*).\n• **`million` et `milliard` sont des noms** → prennent **-s** (*deux millions*) et laissent **-s** à *cents* devant eux (*deux cents millions*) !',
        ),
        {
          table: {
            head: [b('Figure', 'Chiffre'), b('Traditional French', 'Graphie traditionnelle'), b('Rule', 'Règle')],
            rows: [
              ['21 / 31', 'vingt et un / trente et un', 'no hyphen around et (trad.)'],
              ['22 / 74', 'vingt-deux / soixante-quatorze', 'hyphen below 100'],
              ['80 / 82', 'quatre-vingts / quatre-vingt-deux', '-s only at the end'],
              ['200 / 205', 'deux cents / deux cent cinq', '-s only at the end'],
              ['2 400', 'deux mille quatre cents', 'mille invariable, cents at end'],
            ],
          },
        },
      ),
      culture(
        b('Traditional hyphens vs 1990 reform—and page numbers!', 'Trait d’union : usage classique, réforme 1990 et numéros !'),
        b(
          'In traditional French, hyphens join parts **under 100** except around **et** (*vingt-deux*, *trente et un*, *deux cent quarante-trois*). The 1990 spelling reform allows hyphens **everywhere** (*trente-et-un*, *deux-cent-quarante-trois*), EXCEPT before **million / milliard**. Also remember: **page quatre-vingt**, **l’an mille neuf cent** or **numéro deux cent** have NO **-s** because they mean *80th / 200th* (ordinal!).',
          'En orthographe traditionnelle, le trait d’union relie les éléments **sous 100** sauf autour de **et** (*vingt-deux*, *trente et un*). La réforme de 1990 permet des traits d’union **partout** (*trente-et-un*, *deux-cent-quarante-trois*), sauf devant **million / milliard**. Enfin, dans les numéros d’ordre (**page quatre-vingt**, **numéro deux cent**), pas de **-s** !',
        ),
      ),
      flash(
        b('Numbers in full letters', 'Nombres écrits en toutes lettres'),
        [
          ['80 / 85', b('quatre-vingts / quatre-vingt-cinq', '80 prend un -s ; 85 perd le -s')],
          ['400 / 412', b('quatre cents / quatre cent douze', '400 prend un -s ; 412 perd le -s')],
          ['3 000 / 3 200', b('trois mille / trois mille deux cents', 'mille toujours invariable')],
          ['31 (trad.)', b('trente et un (or trente-et-un in 1990)', 'pas de trait d’union autour de et en classique')],
          ['5 000 000 €', b('cinq millions d’euros', 'million prend un -s + de')],
        ],
      ),
      sort(
        b('Sort into Takes -s or No -s.', 'Classez : Prend un -s ou Sans -s.'),
        [b('Takes -s', 'Prend un -s'), b('No -s', 'Sans -s')],
        [
          ['80 (quatre-vingt…)', 0],
          ['83 (quatre-vingt…-trois)', 1],
          ['600 (six cent…)', 0],
          ['604 (six cent… quatre)', 1],
          ['2 000 (deux mille…)', 1],
          ['3 000 000 (trois million…)', 0],
        ],
      ),
      mc(
        P.spelling,
        [
          'Le dossier compte deux cent quatre-vingts pages et coûte trois mille deux cents euros.',
          'Le dossier compte deux cents quatre-vingts pages et coûte trois milles deux cents euros.',
          'Le dossier compte deux cent quatre-vingt pages et coûte trois mille deux cent euros.',
          'Le dossier compte deux cents quatre-vingt pages et coûte trois mille deux cents euros.',
        ],
        {
          explain: b('deux cent (followed by 80 -> no s), quatre-vingts (end -> -s), mille (invariable), deux cents (end -> -s).', 'deux cent (suivi de 80), quatre-vingts (en fin de nombre -> s), mille (invariable), deux cents (en fin de nombre -> s).'),
        },
      ),
      gap(
        P.complete,
        'Ouvrez le manuel à la page ___ et lisez les ___ lignes suivantes sur les ___ d’habitants.',
        [['quatre-vingt'], ['deux cents'], ['quatre millions']],
        {
          strict: true,
          choices: [
            ['quatre-vingt', 'quatre-vingts'],
            ['deux cents', 'deux cent'],
            ['quatre millions', 'quatre million'],
          ],
          explain: b('page quatre-vingt (ordinal -> no -s), deux cents (multiplied at end -> -s), quatre millions (noun -> -s).', 'page quatre-vingt (ordinal sans s), deux cents (en fin de nombre -> s), quatre millions (nom au pluriel).'),
        },
      ),
      pairs(
        P.match,
        [
          ['21 (trad.)', b('vingt et un', '21 en orthographe classique')],
          ['78', b('soixante-dix-huit', '78 avec traits d’union')],
          ['90', b('quatre-vingt-dix', '90 : vingt reste sans s')],
          ['500', b('cinq cents', '500 : cent prend un s')],
          ['1 200', b('mille deux cents', 'mille invariable, cents avec s')],
        ],
      ),
      ord(
        P.order,
        'Cette association réunit trois cent quatre-vingts bénévoles et deux mille donateurs.',
        {
          tr: b('This association brings together three hundred and eighty volunteers and two thousand donors.', 'Cette association réunit trois cent quatre-vingts bénévoles et deux mille donateurs.'),
          extra: ['milles'],
          explain: b('trois cent (before 80 -> no s), quatre-vingts (end -> -s), deux mille (invariable).', 'trois cent (suivi), quatre-vingts (en fin), deux mille (toujours invariable).'),
        },
      ),
    ],
    [
      b('vingt and cent take -s ONLY when multiplied AND at the end of the number (quatre-vingts, deux cents).', 'vingt et cent ne prennent -s que s’ils sont multipliés ET en fin de nombre (quatre-vingts, deux cents).'),
      b('mille is ALWAYS invariable; million and milliard take -s in the plural.', 'mille est TOUJOURS invariable ; million et milliard prennent un -s.'),
      b('Ordinal numbers (page quatre-vingt, numéro deux cent) never take -s.', 'Les nombres ordinaux (page quatre-vingt, numéro deux cent) ne prennent jamais de -s.'),
    ],
    [
      ['un nombre ordinal', b('an ordinal number (page 80, year 1900)', 'nombre indiquant un rang')],
      ['un bénévole', b('a volunteer', 'personne agissant gratuitement')],
      ['un donateur', b('a donor', 'personne qui fait un don')],
      ['un manuel', b('a textbook / manual', 'livre d’apprentissage')],
    ],
  ),

  lesson(
    C,
    2,
    ['hyphenated-imperatives-questions-and-compounds', 'traits-d-union-imperatifs-inversion-et-composes'],
    b('Hyphens in imperatives, inversions & compounds', 'Traits d’union : impératifs, inversions et mots composés'),
    b('Place hyphens cleanly in donne-le-moi, a-t-il, va-t’en, peut-être and chef-d’œuvre.', 'Placer le trait d’union dans donne-le-moi, a-t-il, va-t’en, peut-être et chef-d’œuvre.'),
    [
      b('Link verbs and postposed pronouns with hyphens in inversions and imperatives', 'Relier verbes et pronoms postposés par des traits d’union à l’impératif et à l’inversion'),
      b('Use euphonic -t- (parle-t-elle) and apostrophes (va-t’en, donnes-en) accurately', 'Écrire sans faute le -t- euphonique (parle-t-elle) et les élisions (va-t’en, donnes-en)'),
      b('Distinguish hyphenated peut-être (perhaps) from peut être (may be) and fixed compounds', 'Distinguer peut-être (adverbe) de peut être (verbe) et maîtriser les mots composés'),
    ],
    13,
    [
      card(
        b('Where hyphens are mandatory—and where they are forbidden!', 'Là où le trait d’union est obligatoire… ou interdit !'),
        b(
          '1) **Postposed pronouns in questions**: *Viendra-t-il ?*, *Parle-t-elle ?*, *Est-ce vrai ?* (**-t-** appears between vowel and pronoun: never *parle-t’elle*!).\n2) **Affirmative imperatives + pronouns**: *Dis-moi !*, *Donne-le-moi !*, *Allons-y !*, *Penses-y !* (add **-s** before **y / en**: *Vas-y !*, *Manges-en !*).\n3) **Elided `t’` vs euphonic `-t-`**: *Va-t’en !* (= *va-te-en* → apostrophe, NO second hyphen!).\n4) **Fixed hyphens**: *peut-être* (perhaps), *c’est-à-dire*, *au-dessus*, *là-bas*, *celui-ci*, *rendez-vous*, *week-end*, *chef-d’œuvre*, *arc-en-ciel*.',
          '1) **Inversions interrogatives** : *Viendra-t-il ?*, *Parle-t-elle ?*, *Est-ce vrai ?* (le **-t-** euphonique est encadré de deux traits d’union, jamais d’apostrophe !).\n2) **Impératif affirmatif + pronoms** : *Dis-moi !*, *Donne-le-moi !*, *Allons-y !*, *Penses-y !* (ajoutez **-s** devant **y / en** : *Vas-y !*, *Manges-en !*).\n3) **`t’` élidé vs `-t-` euphonique** : *Va-t’en !* (= *va-te-en* → apostrophe, pas de second trait d’union !).\n4) **Locutions figées** : *peut-être*, *c’est-à-dire*, *au-dessus*, *là-bas*, *celui-ci*, *rendez-vous*, *week-end*, *chef-d’œuvre*, *arc-en-ciel*.',
        ),
      ),
      trap(
        b('peut-être vs peut être — and après-midi vs tout de suite!', 'peut-être vs peut être — et les faux amis sans trait d’union !'),
        b(
          '• **peut-être** (with hyphen) = **perhaps**: *Il viendra peut-être demain.*\n• **peut être** (NO hyphen) = **verb pouvoir + être**: *Ce plan peut être amélioré.*\n• Words **WITHOUT hyphens**: *tout de suite*, *tout à coup*, *tout à fait*, *par exemple*, *à peu près* (watch: *à peu près* has NO hyphens, whereas *au-dessus, au-dessous, vis-à-vis, là-haut* DO!).',
          '• **peut-être** (avec trait d’union) = **probablement** : *Il viendra peut-être demain.*\n• **peut être** (sans trait d’union) = **verbe pouvoir + être** : *Ce plan peut être amélioré.*\n• Expressions **SANS trait d’union** : *tout de suite*, *tout à coup*, *tout à fait*, *par exemple*, *à peu près* (alors que *au-dessus, vis-à-vis, là-haut* en prennent !).',
        ),
      ),
      flash(
        b('Essential hyphen rules', 'Règles clés du trait d’union'),
        [
          ['Passe-le-moi !', b('Pass it to me! (two hyphens)', 'deux traits d’union à l’impératif')],
          ['Arrive-t-elle bientôt ?', b('euphonic -t- with two hyphens', '-t- encadré de traits d’union')],
          ['Va-t’en ! / Vas-y !', b('te+en -> t’en; va+y -> vas-y', 't’ élidé vs -s devant y/en')],
          ['peut-être / peut être', b('perhaps / may be', 'adverbe avec tiret vs verbe sans tiret')],
          ['un chef-d’œuvre', b('a masterpiece (hyphen + apostrophe)', 'trait d’union + apostrophe')],
        ],
      ),
      mc(
        P.spelling,
        [
          'A-t-il déjà visité ce chef-d’œuvre ? Peut-être, mais ce bâtiment peut être restauré.',
          'A-t’il déjà visité ce chef d’œuvre ? Peut être, mais ce bâtiment peut-être restauré.',
          'A-t-il déjà visité ce chef-d’œuvre ? Peut être, mais ce bâtiment peut-être restauré.',
          'A t-il déjà visité ce chef-d’œuvre ? Peut-être, mais ce bâtiment peut être restauré.',
        ],
        {
          explain: b('A-t-il (-t- with two hyphens), chef-d’œuvre (hyphen + apostrophe), Peut-être (perhaps), peut être (verb).', 'A-t-il (-t- entre traits d’union), chef-d’œuvre, Peut-être (adverbe), peut être (pouvoir + être).'),
        },
      ),
      sort(
        b('Sort into Needs a hyphen vs No hyphen.', 'Classez : Prend un trait d’union ou Sans trait d’union.'),
        [b('Needs hyphen(s)', 'Avec trait(s) d’union'), b('No hyphen', 'Sans trait d’union')],
        [
          ['c’est à dire (c’est-à-dire)', 0],
          ['tout de suite', 1],
          ['au dessus (au-dessus)', 0],
          ['tout à fait', 1],
          ['vis à vis (vis-à-vis)', 0],
          ['à peu près', 1],
        ],
      ),
      gap(
        P.complete,
        '___ -le-moi ___ ! Ce travail ___ livré dès demain, ___ avant midi.',
        [['Donne'], ['tout de suite'], ['peut être'], ['peut-être']],
        {
          strict: true,
          choices: [
            ['Donne', 'Donnes'],
            ['tout de suite', 'tout-de-suite'],
            ['peut être', 'peut-être'],
            ['peut-être', 'peut être'],
          ],
          explain: b('Donne-le-moi (no s before le), tout de suite (no hyphens), peut être (verb), peut-être (perhaps).', 'Donne-le-moi (sans s devant le), tout de suite (sans trait d’union), peut être (verbe), peut-être (adverbe).'),
        },
      ),
      ord(
        P.order,
        'Vas-y tout de suite et appelle-moi dès que le rendez-vous commence.',
        {
          tr: b('Go right away and call me as soon as the meeting starts.', 'Vas-y tout de suite et appelle-moi dès que le rendez-vous commence.'),
          extra: ['Va-y'],
          explain: b('Vas-y takes -s before y; tout de suite has no hyphens; rendez-vous takes one.', 'Vas-y prend un -s devant y ; tout de suite n’a pas de trait d’union ; rendez-vous en prend un.'),
        },
      ),
      dlg(
        b('Preparing a museum tour script', 'Préparer un texte de visite guidée'),
        b('You check hyphenation on a museum guide draft with your teammate.', 'Vous corrigez les traits d’union d’un texte de visite avec votre collègue.'),
        [['Guide', 'f'], ['Vous', 'm']],
        [
          [0, 'Pour la galerie centrale, j’hésite : « Ce chef d’œuvre peut-être admiré là bas » — combien de fautes ?', 'For the main gallery, I hesitate: "Ce chef d’œuvre peut-être admiré là bas" — how many errors?'],
          [1, {
            options: [
              'Trois ! Il faut « chef-d’œuvre », « peut être » sans trait d’union après peut, et « là-bas » avec trait d’union.',
              'Une seule : il faut juste « chef d’œuvres ».',
              'Deux : il faut « peut-être » avec deux traits d’union et « là bas ».',
            ],
            explain: b('chef-d’œuvre (hyphen), peut être (verb pouvoir + être), là-bas (hyphen).', 'chef-d’œuvre (trait d’union), peut être (verbe pouvoir + être), là-bas (trait d’union).'),
          }],
          [0, 'Merci ! Et dans la question finale : « Aimerait-on savoir ce qu’a peint l’artiste ? Penses-y ! »', 'Thanks! And in the final question: "Aimerait-on savoir… ? Penses-y !"'],
          [1, {
            options: [
              'Parfait ! « Aimerait-on » et « Penses-y » (avec -s devant y) sont impeccables.',
              'Il faut écrire « Pense-y » sans s.',
              'Il faut écrire « Aimerait-t-on » avec deux t.',
            ],
            explain: b('Aimerait already ends in -t (no extra -t- needed!); Penses-y adds -s before y.', 'Aimerait finit déjà par un t (pas de -t- ajouté) ; Penses-y prend un s devant y.'),
          }],
        ],
      ),
    ],
    [
      b('Inversions use -t- between two hyphens when the verb ends in a vowel: A-t-il ? Parle-t-elle ?', 'L’inversion prend -t- encadré de deux traits d’union après voyelle : A-t-il ? Parle-t-elle ?'),
      b('Affirmative imperatives link pronouns with hyphens and add -s before y/en: Vas-y ! Donne-le-moi !', 'À l’impératif, reliez les pronoms par des traits d’union et ajoutez -s devant y/en : Vas-y !'),
      b('Separate peut-être (perhaps) from peut être (may be), and leave tout de suite, tout à fait without hyphens.', 'Distinguez peut-être (adverbe) de peut être (verbe) ; laissez tout de suite et tout à fait sans trait d’union.'),
    ],
    [
      ['un chef-d’œuvre', b('a masterpiece', 'réalisation artistique majeure')],
      ['c’est-à-dire', b('that is to say / i.e.', 'autrement dit')],
      ['vis-à-vis', b('opposite / regarding', 'en face de / à l’égard de')],
      ['euphonique', b('added for pronunciation flow', 'ajouté pour faciliter la prononciation')],
    ],
  ),

  lesson(
    C,
    3,
    ['plural-of-compound-nouns', 'pluriel-des-noms-composes'],
    b('Plural of compound nouns', 'Le pluriel des noms composés'),
    b('Master how noun+noun, adj+noun, verb+noun and noun+prep+noun compounds take -s.', 'Maîtriser le pluriel des noms composés selon leur nature grammaticale.'),
    [
      b('Pluralise both parts in noun+noun and adjective+noun compounds (choux-fleurs, coffres-forts)', 'Accorder les deux éléments dans nom+nom et adjectif+nom (choux-fleurs, coffres-forts)'),
      b('Pluralise only the first noun in noun+preposition+noun compounds (chefs-d’œuvre, arcs-en-ciel)', 'N’accorder que le premier nom dans nom+préposition+nom (chefs-d’œuvre, arcs-en-ciel)'),
      b('Handle verb+noun and invariable compounds cleanly (tire-bouchons, passe-partout, après-midi)', 'Maîtriser verbe+nom et mots invariables (tire-bouchons, passe-partout, après-midi)'),
    ],
    13,
    [
      card(
        b('Break the compound into parts of speech!', 'Décomposez le mot selon la nature de ses éléments !'),
        b(
          'In French compound nouns, **nouns and adjectives agree**, while **verbs, adverbs and prepositions stay invariable**:\n• **Noun + Noun**: *des **choux-fleurs***, *des **oiseaux-mouches*** (both agree — EXCEPT when the 2nd noun acts as a qualifier: *des **timbres-poste*** = "stamps *of the post*", *des **années-lumière***!).\n• **Adjective + Noun**: *des **coffres-forts***, *des **grands-mères***, *des **plateaux-repas***.\n• **Noun + Prep + Noun**: ONLY the **1st noun** agrees → *des **chefs-d’œuvre***, *des **arcs-en-ciel***, *des **pommes de terre***.\n• **Verb + Noun**: verb stays invariable; noun agrees if countable (especially under the 1990 rule: *des **tire-bouchons***, *des **gratte-ciels / gratte-ciel***), but abstract/mass nouns stay singular (*des **porte-monnaie***, *des **passe-partout*** = "things that pass everywhere").',
          'Dans un nom composé, **seuls les noms et adjectifs peuvent s’accorder** ; **verbes, adverbes et prépositions restent invariables** :\n• **Nom + Nom** : *des **choux-fleurs***, *des **oiseaux-mouches*** (SAUF si le 2e nom équivaut à un complément : *des **timbres-poste*** = pour la poste, *des **années-lumière***).\n• **Adjectif + Nom** : *des **coffres-forts***, *des **grands-mères***.\n• **Nom + Prép. + Nom** : SEUL le **1er nom** prend le pluriel → *des **chefs-d’œuvre***, *des **arcs-en-ciel***, *des **pommes de terre***.\n• **Verbe + Nom** : verbe invariable ; le nom s’accorde s’il désigne des unités comptables (*des **tire-bouchons***, *des **lave-vaisselle*** invariable car une seule vaisselle ; *des **porte-monnaie*** ; *des **passe-partout***).',
        ),
        {
          table: {
            head: [b('Structure', 'Structure'), b('Plural', 'Pluriel'), b('Why', 'Logique')],
            rows: [
              ['Noun + Noun', 'des choux-fleurs', 'both are cabbages/flowers'],
              ['Noun + (of) Noun', 'des timbres-poste', 'stamps for the post'],
              ['Adj + Noun', 'des coffres-forts', 'both adj and noun agree'],
              ['Noun + Prep + Noun', 'des chefs-d’œuvre', 'only 1st noun agrees'],
              ['Verb + Adverb / Mass', 'des passe-partout / des porte-monnaie', 'both invariable'],
            ],
          },
        },
      ),
      tip(
        b('The 1990 reform makes verb+noun super logical!', 'La logique claire de la réforme de 1990 sur verbe+nom'),
        b(
          'Traditionally, people debated *des tire-bouchon* vs *des tire-bouchons*. The 1990 rule simplifies **verb + noun** and **preposition + noun**: singular uses **no -s** (*un tire-bouchon*, *un après-midi*), plural puts **-s on the noun** (*des tire-bouchons*, *des gratte-ciels*, *des après-midis*)—EXCEPT when the noun has a capital or an uncountable article (*des trompe-l’œil*, *des porte-monnaie*).',
          'Pour les composés **verbe + nom** ou **préposition + nom**, la réforme de 1990 unifie le pluriel : pas de **-s** au singulier (*un tire-bouchon*, *un après-midi*), et un **-s** au second mot au pluriel (*des tire-bouchons*, *des gratte-ciels*, *des après-midis*), sauf si le nom comporte un article ou un sens indénombrable (*des trompe-l’œil*, *des porte-monnaie*).',
        ),
      ),
      flash(
        b('Classic plural compounds', 'Plurielles classiques des noms composés'),
        [
          ['des chefs-d’œuvre', b('masterpieces (only chefs takes -s)', 'seul chef prend un -s')],
          ['des arcs-en-ciel', b('rainbows (only arcs takes -s)', 'seul arc prend un -s')],
          ['des coffres-forts', b('safes (both agree)', 'adjectif et nom s’accordent')],
          ['des timbres-poste', b('postage stamps (poste = of the post)', 'poste reste invariable')],
          ['des passe-partout / des porte-monnaie', b('master keys / wallets (invariable)', 'composés invariables au pluriel')],
        ],
      ),
      sort(
        b('Sort by which element takes -s in the plural.', 'Classez selon la marque du pluriel.'),
        [b('Both parts agree', 'Les deux s’accordent'), b('Only 1st part agrees', 'Seul le 1er s’accorde'), b('Invariable / only 2nd', 'Invariable / seul le 2e')],
        [
          ['des coffre…-fort… (coffres-forts)', 0],
          ['des chef…-d’œuvre (chefs-d’œuvre)', 1],
          ['des passe-partout', 2],
          ['des chou…-fleur… (choux-fleurs)', 0],
          ['des timbre…-poste (timbres-poste)', 1],
          ['des laissez-passer', 2],
        ],
      ),
      mc(
        P.spelling,
        [
          'Le musée expose des chefs-d’œuvre anciens et vend des timbres-poste ainsi que des porte-monnaie.',
          'Le musée expose des chef-d’œuvres anciens et vend des timbres-postes ainsi que des porte-monnaies.',
          'Le musée expose des chefs-d’œuvres anciens et vend des timbres-poste ainsi que des portes-monnaie.',
          'Le musée expose des chefs-d’œuvre anciens et vend des timbre-postes ainsi que des porte-monnaie.',
        ],
        {
          explain: b('chefs-d’œuvre (only 1st noun), timbres-poste (poste = of the post), porte-monnaie (invariable).', 'chefs-d’œuvre (seul le 1er nom), timbres-poste (complément invariable), porte-monnaie (invariable).'),
        },
      ),
      gap(
        P.complete,
        'J’ai acheté deux ___ pour les légumes, rangé les bijoux dans trois ___ et admiré deux ___ après l’orage.',
        [['essuie-mains'], ['coffres-forts'], ['arcs-en-ciel']],
        {
          strict: true,
          choices: [
            ['essuie-mains', 'essuies-mains'],
            ['coffres-forts', 'coffres-fort'],
            ['arcs-en-ciel', 'arcs-en-ciels'],
          ],
          explain: b('essuie-mains (verb essuie invariable), coffres-forts (both agree), arcs-en-ciel (only 1st noun).', 'essuie-mains (verbe invariable), coffres-forts (deux éléments), arcs-en-ciel (seul le 1er nom).'),
        },
      ),
      pairs(
        P.match,
        [
          ['des choux-fleurs', b('cauliflowers (noun+noun -> both plural)', 'deux noms : choux + fleurs')],
          ['des laissez-passer', b('passes / permits (verb+verb -> invariable)', 'verbe + verbe : invariable')],
          ['des gratte-ciel(s)', b('skyscrapers (verb+noun)', 'gratte invariable + ciel(s)')],
          ['des belles-mères', b('mothers-in-law (adj+noun -> both plural)', 'adjectif + nom : les deux s’accordent')],
          ['des haut-parleurs', b('loudspeakers (adv haut + noun)', 'adverbe haut invariable + parleurs')],
        ],
      ),
      write(
        b('B2 inventory or travel description', 'Inventaire ou récit de visite B2'),
        b('Write 4–6 sentences (55–90 words) describing a trip or museum/office inventory using at least two spelled-out numbers (one with vingt or cent), two hyphenated constructions (like peut-être or c’est-à-dire), and three plural compound nouns.', 'Écrivez 4 à 6 phrases (55–90 mots) pour décrire un inventaire ou une visite culturelle en intégrant au moins deux nombres en toutes lettres (dont vingt ou cent), deux locutions à trait d’union (peut-être, c’est-à-dire…) et trois noms composés au pluriel.'),
        55,
        90,
        [
          b('Accurate spelling of numbers (vingt, cent, mille)', 'Orthographe exacte des nombres (vingt, cent, mille)'),
          b('Proper hyphenation in fixed phrases or inversions', 'Traits d’union justes dans les locutions'),
          b('Three correctly pluralised compound nouns', 'Trois noms composés correctement accordés au pluriel'),
        ],
        'Lors de notre visite au château, nous avons admiré deux cent quatre-vingts tableaux, c’est-à-dire de véritables chefs-d’œuvre du XVIIIe siècle. Dans l’aile ouest, le conservateur protège les documents rares dans quatre coffres-forts et utilise des passe-partout anciens. À la boutique, les visiteurs achètent des timbres-poste commémoratifs par dizaines ; peut-être y retournerons-nous dès samedi !',
      ),
    ],
    [
      b('Noun+Noun & Adj+Noun agree on both elements (choux-fleurs, coffres-forts), unless the 2nd noun is a qualifier (timbres-poste).', 'Nom+Nom et Adj+Nom s’accordent aux deux mots (choux-fleurs, coffres-forts), sauf complément (timbres-poste).'),
      b('Noun+Prep+Noun agrees ONLY on the first noun (chefs-d’œuvre, arcs-en-ciel).', 'Nom+Prép+Nom ne s’accorde qu’au premier nom (chefs-d’œuvre, arcs-en-ciel).'),
      b('Verbs, prepositions and adverbs inside compounds stay invariable (haut-parleurs, passe-partout, laissez-passer).', 'Verbes, prépositions et adverbes restent invariables (haut-parleurs, passe-partout, laissez-passer).'),
    ],
    [
      ['un coffre-fort', b('a safe (strongbox)', 'armoire blindée pour objets précieux')],
      ['un passe-partout', b('a master key (invariable)', 'clé ouvrant toutes les serrures')],
      ['un laissez-passer', b('an entry pass (invariable)', 'autorisation écrite de passer')],
      ['un haut-parleur', b('a loudspeaker (haut invariable)', 'appareil amplifiant le son')],
    ],
  ),
];

export default lessons;
