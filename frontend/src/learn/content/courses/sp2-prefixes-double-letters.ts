import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Why do appeler, apporter and accueil double their consonant while apercevoir, apaiser and acompte keep only one? This B1 spelling clinic unpacks French prefix patterns (ap-/app-, ac-/acc-, im-/imm-, ir-/irr-, il-/ill-) and trains the classic double-consonant traps that trip up learners.',
    'Pourquoi appeler, apporter et accueil doublent-ils leur consonne alors qu’apercevoir, apaiser et acompte n’en gardent qu’une ? Cet atelier B1 explique la logique des préfixes (ap-/app-, ac-/acc-, im-/imm-, ir-/irr-, il-/ill-) et entraîne sur les pièges classiques des consonnes doubles.',
  ),
  outcomes: [
    b('Predict when ap- and ac- prefixes double (appeler vs apercevoir, accueil vs acompte)', 'Distinguer ap-/app- et ac-/acc- (appeler vs apercevoir, accueil vs acompte)'),
    b('Apply assimilation prefixes (imm-, irr-, ill-, inn-) accurately on adjectives and nouns', 'Maîtriser les préfixes négatifs ou locatifs imm-, irr-, ill-, inn- sans hésiter'),
    b('Eliminate everyday double-consonant mistakes in adresse, appartement, développer and professionnel', 'Éviter les fautes fréquentes sur adresse, appartement, développer et professionnel'),
    b('Proofread B1 emails and descriptions with zero consonant-doubling slips', 'Relire des messages B1 sans aucune erreur de consonne double'),
  ],
};

const C = 'sp2-prefixes-double-letters';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['prefixes-ap-app-and-ac-acc', 'prefixes-ap-app-et-ac-acc'],
    b('Prefixes ap-/app- & ac-/acc-', 'Les préfixes ap-/app- et ac-/acc-'),
    b('Separate single-consonant exceptions like apercevoir and acompte from the app- and acc- majority.', 'Distinguer les rares exceptions comme apercevoir ou acompte de la règle générale app- et acc-.'),
    [
      b('Know the regular doubling rule for words starting with ap- and ac-', 'Appliquer la règle générale de doublement après a- devant p et c'),
      b('Memorise the five famous single-p exceptions (apercevoir, apaiser, aplanir, aplatir, apitoyer)', 'Retenir les exceptions en ap- (apercevoir, apaiser, aplanir, aplatir, apitoyer)'),
      b('Write accueil, accueillir, accord, accompagner and acompte cleanly', 'Orthographier sans faute accueil, accueillir, accord, accompagner et acompte'),
    ],
    13,
    [
      card(
        b('Most ap- and ac- words double—learn the few rebels!', 'Presque tous doublent : retenez les rares exceptions !'),
        b(
          'Latin prefix *ad-* usually doubles **p** and **c** in French:\n• **app-**: *appeler, apporter, apprendre, appliquer, apprécier, applaudir, appartement, appareil, approuver*.\n• **acc-**: *accueil, accueillir, accord, accompagner, accorder, accomplir, accuser, accès*.\n\n**Learn the tiny exception list**:\n• Only **ap-**: **apercevoir**, **apaiser**, **aplanir**, **aplatir**, **apitoyer** (plus **après**, **apéro**, **apiculteur**).\n• Only **ac-**: **acompte** (down payment), **acoustique**, **académie**, **acajou**, **acquérir / acquitter** (*cqu*, not *cc*!).',
          'Le préfixe *ad-* double presque toujours **p** et **c** :\n• **app-** : *appeler, apporter, apprendre, appliquer, apprécier, applaudir, appartement, appareil, approuver*.\n• **acc-** : *accueil, accueillir, accord, accompagner, accorder, accomplir, accuser, accès*.\n\n**Retenez la courte liste d’exceptions** :\n• Un seul **p** : **apercevoir**, **apaiser**, **aplanir**, **aplatir**, **apitoyer** (ainsi que **après**).\n• Un seul **c** : **acompte**, **acoustique**, **académie**, **acajou**, **acquérir / acquitter** (*cqu*, jamais *ccq* !).',
        ),
        {
          table: {
            head: [b('Double (regular)', 'Double (règle)'), b('Single (exception)', 'Simple (exception)')],
            rows: [
              ['appeler, apporter, apprendre', 'apercevoir, apaiser'],
              ['applaudir, apprécier, approuver', 'aplanir, aplatir, apitoyer'],
              ['accueil, accueillir, accord', 'acompte, acoustique, académie'],
              ['accompagner, accélérer, accès', 'acquérir, acquitter (c + qu)'],
            ],
          },
          ex: [
            ['Nous avons dû verser un acompte pour réserver l’appartement.', 'We had to pay a deposit to reserve the apartment.'],
            ['J’ai aperçu le directeur à l’accueil dès mon arrivée.', 'I spotted the director at reception as soon as I arrived.'],
          ],
        },
      ),
      trap(
        b('Two killer traps: apercevoir & accueil', 'Deux pièges célèbres : apercevoir et accueil'),
        b(
          '1) Write **apercevoir** with ONE **p** (*j’aperçois*, *j’ai aperçu*), NEVER *appercevoir*!\n2) Watch **accueil / accueillir** carefully: **two c’s**, then **u before e** (**-cueil-**!) so the **c** keeps a hard [k] sound—just like *cueillir*. Never write *acceuil*!',
          '1) **Apercevoir** ne prend qu’UN **p** (*j’aperçois*, *j’ai aperçu*), jamais *appercevoir* !\n2) Attention à **accueil / accueillir** : **deux c**, puis **u avant e** (**-cueil-**) pour garder le son [k], comme dans *cueillir*. Jamais *acceuil* !',
        ),
      ),
      flash(
        b('ap-/app- and ac-/acc- essentials', 'Essentiels ap-/app- et ac-/acc-'),
        [
          ['apercevoir', b('to catch sight of (ONE p)', 'un seul p !')],
          ['apaiser', b('to calm, soothe (ONE p)', 'un seul p !')],
          ['apprécier', b('to appreciate (TWO p’s)', 'deux p')],
          ['accueil / accueillir', b('welcome / to welcome (cc + ueil)', 'deux c + ueil')],
          ['un acompte', b('a deposit / down payment (ONE c)', 'un seul c !')],
        ],
      ),
      sort(
        b('Sort by single or double consonant.', 'Classez selon la consonne simple ou double.'),
        [b('Single p or c', 'Un seul p ou c'), b('Double pp or cc', 'Double pp ou cc')],
        [
          ['ap…cevoir (apercevoir)', 0],
          ['ap…orter (apporter)', 1],
          ['ap…aiser (apaiser)', 0],
          ['ac…ueil (accueil)', 1],
          ['ac…ompte (acompte)', 0],
          ['ac…ompagner (accompagner)', 1],
        ],
        { explain: b('Remember the rebels: apercevoir, apaiser, aplanir, aplatir, apitoyer, acompte.', 'Retenez les exceptions : apercevoir, apaiser, aplanir, aplatir, apitoyer, acompte.') },
      ),
      mc(
        P.spelling,
        [
          'Dès l’accueil, j’ai aperçu votre collègue qui apportait le dossier.',
          'Dès l’acceuil, j’ai apperçu votre collègue qui aportait le dossier.',
          'Dès l’accueil, j’ai apperçu votre collègue qui apportait le dossier.',
          'Dès l’acueil, j’ai aperçu votre collègue qui apportait le dossier.',
        ],
        {
          explain: b('Accueil (cc + ueil), aperçu (one p), apportait (two p’s).', 'Accueil (cc + ueil), aperçu (un seul p), apportait (deux p).'),
        },
      ),
      gap(
        P.complete,
        'Pour réserver cet ___, j’ai versé un ___ et j’ai ___ le contrat avec soin.',
        [['appartement'], ['acompte'], ['approuvé']],
        {
          strict: true,
          choices: [
            ['appartement', 'apartement', 'apparrement'],
            ['acompte', 'accompte', 'accopte'],
            ['approuvé', 'aprouvé', 'approuver'],
          ],
          explain: b('Appartement (pp), acompte (one c), approuvé (pp + participle).', 'Appartement (pp), acompte (un seul c), approuvé (pp + participe).'),
        },
      ),
      pairs(
        P.match,
        [
          ['un acompte', b('a partial down payment (one c)', 'somme versée d’avance (un seul c)')],
          ['apercevoir', b('to glimpse from afar (one p)', 'voir brièvement (un seul p)')],
          ['apaiser', b('to soothe, calm down (one p)', 'calmer (un seul p)')],
          ['accueillir', b('to greet, host (cc + ueil)', 'recevoir quelqu’un (cc + ueil)')],
          ['approuver', b('to approve (two p’s)', 'donner son accord (deux p)')],
        ],
      ),
      ord(
        P.order,
        'Nous apprécions votre accueil chaleureux après ce long voyage.',
        {
          tr: b('We appreciate your warm welcome after this long trip.', 'Nous apprécions votre accueil chaleureux après ce long voyage.'),
          extra: ['acceuil'],
          explain: b('Apprécions (pp), accueil (cc + ueil), après (one p).', 'Apprécions (pp), accueil (cc + ueil), après (un seul p).'),
        },
      ),
    ],
    [
      b('Most ap- and ac- verbs/nouns double: appeler, apporter, apprécier, accueil, accompagner.', 'La plupart des mots en ap- et ac- doublent la consonne : appeler, apporter, accueil, accompagner.'),
      b('Key single-p exceptions: apercevoir, apaiser, aplanir, aplatir, apitoyer, après.', 'Exceptions avec un seul p : apercevoir, apaiser, aplanir, aplatir, apitoyer, après.'),
      b('Watch accueil (cc + ueil) and acompte (single c).', 'Attention à accueil (cc + ueil) et acompte (un seul c).'),
    ],
    [
      ['un acompte', b('a down payment / deposit', 'premier versement partiel')],
      ['apercevoir', b('to glimpse / spot', 'distinguer soudain ou de loin')],
      ['apaiser', b('to calm / ease', 'calmer une douleur ou tension')],
      ['accueillir', b('to welcome', 'recevoir avec hospitalité')],
    ],
  ),

  lesson(
    C,
    2,
    ['prefixes-im-imm-in-ir-il', 'prefixes-im-imm-in-ir-il'],
    b('Assimilation prefixes: imm-, irr-, ill-, inn-', 'Préfixes imm-, irr-, ill- et inn-'),
    b('Understand how the prefix in- transforms before m, b, p, r and l.', 'Comprendre comment le préfixe in- se transforme devant m, b, p, r et l.'),
    [
      b('Explain why in- + mobile gives immobile (two m’s) whereas in- + utile gives inutile', 'Savoir pourquoi in- + mobile donne immobile (mm) mais in- + utile donne inutile'),
      b('Spell negative adjectives with irr-, ill- and imm- cleanly', 'Orthographier sans faute les adjectifs en irr-, ill- et imm-'),
      b('Distinguish inn- (innocent, innombrable) from single in- (inutile, inégal)', 'Séparer inn- (innocent, innombrable) de in- simple (inutile, inégal)'),
    ],
    13,
    [
      card(
        b('Prefix + root = easy double consonants!', 'Préfixe + radical = consonne double logique !'),
        b(
          'Think of the prefix **in-** ("not" or "into") meeting the first letter of the base word:\n• **in- + mobile** → `m` attracts `m` → **immobile** (**imm-**): *immédiat, immense, immangeable, immeuble, immanquable*.\n• **in- + responsable** → `r` attracts `r` → **irresponsable** (**irr-**): *irrégulier, irréel, irremplaçable, irrésistible*.\n• **in- + légal** → `l` attracts `l` → **illégal** (**ill-**): *illisible, illimité, illogique, illuminer*.\n• **in- + b / p** → `n` becomes `m` (one `m`!): *imbuvable, imbattable, impossible, impatient*.',
          'Visualisez la rencontre entre le préfixe **in-** (« non » ou « dedans ») et la première lettre du mot de base :\n• **in- + mobile** → le `n` devient `m` → **immobile** (**imm-**) : *immédiat, immense, immangeable, immeuble, immanquable*.\n• **in- + responsable** → **irresponsable** (**irr-**) : *irrégulier, irréel, irremplaçable, irrésistible*.\n• **in- + légal** → **illégal** (**ill-**) : *illisible, illimité, illogique, illuminer*.\n• **in- + b / p** → un seul `m` devant `b/p` : *imbuvable, imbattable, impossible, impatient*.',
        ),
        {
          table: {
            head: [b('Prefix + Base', 'Préfixe + Base'), b('Result', 'Résultat'), b('Why', 'Raison')],
            rows: [
              ['in- + mobile', 'immobile', 'm + m = mm'],
              ['in- + mangeable', 'immangeable', 'm + m = mm'],
              ['in- + responsable', 'irresponsable', 'r + r = rr'],
              ['in- + lisible', 'illisible', 'l + l = ll'],
              ['in- + nombrable', 'innombrable', 'n + n = nn'],
              ['in- + oubliable', 'inoubliable', 'vowel -> single n'],
            ],
          },
        },
      ),
      tip(
        b('How to check inn- vs in- in two seconds', 'Tester inn- vs in- en deux secondes'),
        b(
          'Split off **in-** and look at the base word! **In- + nombrable** (*nombre*) keeps both **n**’s → **innombrable** (and *innover* = *in- + nouveau*, *inné* = *in- + né*). In contrast, **in- + oubliable**, **in- + égal**, **in- + utile** start with a vowel, so they take only **one n**!',
          'Coupez après **in-** et regardez la base ! **In- + nombrable** (*nombre*) garde deux **n** → **innombrable** (comme *innover*, *inné*). À l’inverse, **inoubliable**, **inégal**, **inutile** commencent par une voyelle : un seul **n** !',
        ),
      ),
      flash(
        b('Prefix doubling showcase', 'Mots modèles par préfixe'),
        [
          ['immédiat / immobile', b('immediate / motionless (in- + m)', 'préfixe im- + m = mm')],
          ['irresponsable / irrégulier', b('irresponsible / irregular (in- + r)', 'préfixe ir- + r = rr')],
          ['illisible / illimité', b('illegible / unlimited (in- + l)', 'préfixe il- + l = ll')],
          ['innombrable / innover', b('countless / to innovate (in- + n)', 'préfixe in- + n = nn')],
          ['inoubliable / inutile', b('unforgettable / useless (in- + vowel)', 'un seul n devant voyelle')],
        ],
      ),
      sort(
        b('Match each word to its prefix doubling rule.', 'Classez chaque mot selon la règle du préfixe.'),
        [b('Doubles (mm / rr / ll / nn)', 'Consonne double'), b('Single (in- / im-)', 'Consonne simple')],
        [
          ['ir…éel (irréel)', 0],
          ['in…utile (inutile)', 1],
          ['il…égal (illégal)', 0],
          ['im…possible (impossible)', 1],
          ['im…ense (immense)', 0],
          ['in…oubliable (inoubliable)', 1],
        ],
      ),
      mc(
        P.spelling,
        [
          'Son écriture était presque illisible et sa réaction a paru irresponsable.',
          'Son écriture était presque ilisible et sa réaction a paru iresponsable.',
          'Son écriture était presque illisible et sa réaction a paru iresponsable.',
          'Son écriture était presque ilisible et sa réaction a paru irresponsable.',
        ],
        {
          explain: b('in- + lisible -> illisible (ll); in- + responsable -> irresponsable (rr).', 'in- + lisible -> illisible (ll) ; in- + responsable -> irresponsable (rr).'),
        },
      ),
      gap(
        P.complete,
        'Ce bâtiment ___ est resté ___ malgré des travaux ___ durant l’hiver.',
        [['immense'], ['immobile'], ['irréguliers']],
        {
          strict: true,
          choices: [
            ['immense', 'imense', 'inmense'],
            ['immobile', 'imobile', 'inmobile'],
            ['irréguliers', 'iréguliers', 'inréguliers'],
          ],
          explain: b('immense (mm), immobile (mm), irréguliers (rr).', 'immense (mm), immobile (mm), irréguliers (rr).'),
        },
      ),
      pairs(
        P.match,
        [
          ['immangeable', b('inedible (in- + mangeable)', 'impossible à manger (mm)')],
          ['irremplaçable', b('irreplaceable (in- + remplaçable)', 'qu’on ne peut remplacer (rr)')],
          ['illimité', b('unlimited (in- + limité)', 'sans limite (ll)')],
          ['innombrable', b('countless (in- + nombrable)', 'très nombreux (nn)')],
          ['inoubliable', b('unforgettable (in- + oubliable)', 'qu’on n’oublie jamais (un seul n)')],
        ],
      ),
      ord(
        P.order,
        'Cette décision immédiate reste malheureusement irréversible.',
        {
          tr: b('This immediate decision unfortunately remains irreversible.', 'Cette décision immédiate reste malheureusement irréversible.'),
          extra: ['iréversible'],
          explain: b('Immédiate takes mm; irréversible = in- + réversible -> rr.', 'Immédiate prend mm ; irréversible = in- + réversible -> rr.'),
        },
      ),
    ],
    [
      b('in- + m/r/l/n doubles the consonant: immobile, irresponsable, illégal, innombrable.', 'in- + m/r/l/n double la consonne : immobile, irresponsable, illégal, innombrable.'),
      b('in- + b/p becomes im- with a single m: imbuvable, impossible.', 'in- + b/p devient im- avec un seul m : imbuvable, impossible.'),
      b('in- + vowel stays single n: inoubliable, inutile, inégal.', 'in- + voyelle garde un seul n : inoubliable, inutile, inégal.'),
    ],
    [
      ['illisible', b('illegible', 'impossible à déchiffrer')],
      ['immangeable', b('inedible', 'immangeable, très mauvais')],
      ['irréversible', b('irreversible', 'qu’on ne peut annuler')],
      ['innombrable', b('countless', 'en très grand nombre')],
    ],
  ),

  lesson(
    C,
    3,
    ['tricky-double-consonants-trap-list', 'pieges-classiques-des-consonnes-doubles'],
    b('Classic double-consonant traps (B1)', 'Pièges classiques des consonnes doubles'),
    b('Eliminate English false-friend spellings on adresse, appartement, développer and professionnel.', 'Éliminer les faux amis anglais dans adresse, appartement, développer et professionnel.'),
    [
      b('Avoid English interference on adresse, enveloppe, développer and littérature', 'Éviter l’influence anglaise sur adresse, enveloppe, développer et littérature'),
      b('Contrast pairs like honneur/honorer, courrier/courir and raisonner/résonner', 'Distinguer honneur/honorer, courrier/courir et raisonner/résonner'),
      b('Write a clean B1 workplace or housing email with accurate double consonants', 'Rédiger un courriel B1 sans faute de consonne double'),
    ],
    13,
    [
      card(
        b('English false friends vs French memory tricks', 'Faux amis anglais et astuces françaises'),
        b(
          'English steals double letters or adds them differently! Watch these **top B1 false friends**:\n• **adresse** (ONE **d**, two **s**’s — English *address* has *dd*!)\n• **appartement** (two **p**’s, ONE **t** — English *apartment* has one *p*!)\n• **développer** (ONE **l**, two **p**’s — *enveloppe* too: two **p**’s!)\n• **professionnel** (ONE **f**, two **s**’s, two **n**’s — English *professional* has one *n*!)\n• **littérature** (two **t**’s — English *literature* has one *t*!)\n• **tranquille / tranquillité** (two **l**’s pronounced [l]!).',
          'L’anglais joue souvent des tours aux francophones et apprenants ! Surveillez ces **faux amis B1** :\n• **adresse** (UN **d**, deux **s** — l’anglais *address* met *dd* !)\n• **appartement** (deux **p**, UN **t** — l’anglais *apartment* n’a qu’un *p* !)\n• **développer** (UN **l**, deux **p** — comme **enveloppe** : deux **p** !)\n• **professionnel** (UN **f**, deux **s**, deux **n** !)\n• **littérature** (deux **t** !)\n• **tranquille / tranquillité** (deux **l** prononcés [l] !).',
        ),
        {
          table: {
            head: [b('Watch out (EN)', 'Piège anglais'), b('Correct French', 'Français exact'), b('Tip', 'Astuce')],
            rows: [
              ['address', 'adresse', '1 d, 2 s'],
              ['apartment', 'appartement', '2 p, 1 t'],
              ['develop / envelope', 'développer / enveloppe', '1 l, 2 p'],
              ['professional', 'professionnel', '1 f, 2 s, 2 n'],
              ['literature', 'littérature', '2 t, 1 r'],
            ],
          },
        },
      ),
      trap(
        b('Family pairs that change consonants!', 'Mots de la même famille qui changent de consonne !'),
        b(
          'Careful: related French words do not always match!\n• **honneur** (two **n**’s) vs **honorer** (ONE **n**) and **honorable** (ONE **n**).\n• **courrier** (two **r**’s) vs **courir** (ONE **r**, except *je courrai* in future!).\n• **balade** (a walk = ONE **l**) vs **ballade** (a poem/song = two **l**’s).\n• **raisonner** (to reason = two **n**’s) vs **résonner** (to echo = ONE **n**).',
          'Attention aux faux jumeaux dans une même famille :\n• **honneur** (deux **n**) mais **honorer** et **honorable** (UN **n**).\n• **courrier** (deux **r**) mais **courir** (UN **r**, sauf au futur *je courrai*).\n• **balade** (promenade = UN **l**) vs **ballade** (poème ou chanson = deux **l**).\n• **raisonner** (réfléchir = deux **n**) vs **résonner** (retentir = UN **n**).',
        ),
      ),
      flash(
        b('Must-know B1 spellings', 'Mots B1 à ne plus écorcher'),
        [
          ['une adresse', b('an address (1 d, 2 s)', 'un seul d, deux s')],
          ['un appartement', b('an apartment (2 p, 1 t)', 'deux p, un seul t')],
          ['développer / une enveloppe', b('to develop / an envelope (2 p)', 'un l, deux p')],
          ['professionnel / professionnelle', b('professional (1 f, 2 s, 2 n)', 'un f, deux s, deux n')],
          ['la correspondance', b('correspondence / transfer (2 r)', 'deux r, un n')],
        ],
      ),
      mc(
        P.spelling,
        [
          'Veuillez noter notre nouvelle adresse professionnelle sur l’enveloppe.',
          'Veuillez noter notre nouvelle addresse professionelle sur l’envelope.',
          'Veuillez noter notre nouvelle adresse professionelle sur l’enveloppe.',
          'Veuillez noter notre nouvelle addresse professionnelle sur l’enveloppe.',
        ],
        {
          explain: b('adresse (1 d), professionnelle (1 f, 2 s, 2 n), enveloppe (2 p).', 'adresse (1 d), professionnelle (1 f, 2 s, 2 n), enveloppe (2 p).'),
        },
      ),
      pairs(
        P.match,
        [
          ['une balade', b('a stroll / walk (one l)', 'promenade à pied ou à vélo')],
          ['une ballade', b('a ballad / song (two l’s)', 'poème ou chanson')],
          ['raisonner', b('to reason / think logically (two n’s)', 'réfléchir avec logique')],
          ['résonner', b('to resound / echo (one n)', 'renvoyer un son')],
          ['honorer', b('to honour (one n, unlike honneur)', 'rendre hommage à')],
        ],
      ),
      gap(
        P.complete,
        'J’ai visité un ___ très calme pour garantir ma ___ et pouvoir ___ mon projet ___.',
        [['appartement'], ['tranquillité'], ['développer'], ['professionnel']],
        {
          strict: true,
          choices: [
            ['appartement', 'apartement'],
            ['tranquillité', 'tranquilité'],
            ['développer', 'déveloper'],
            ['professionnel', 'professionel'],
          ],
          explain: b('appartement (pp), tranquillité (ll), développer (pp), professionnel (nn).', 'appartement (pp), tranquillité (ll), développer (pp), professionnel (nn).'),
        },
      ),
      dlg(
        b('Updating an apartment application', 'Mettre à jour un dossier de location'),
        b('You verify spelling details with a rental agency clerk over the desk.', 'Vous vérifiez les informations de votre dossier à l’agence immobilière.'),
        [['Agente', 'f'], ['Vous', 'm']],
        [
          [0, 'Bonjour ! Vous avez bien envoyé votre dossier pour l’appartement rue des Lilas ?', 'Hello! Did you send your file for the apartment on rue des Lilas?'],
          [1, {
            options: [
              'Oui, j’ai glissé l’enveloppe avec ma nouvelle adresse et mon attestation professionnelle.',
              'Oui, j’ai glissé l’envelope avec ma nouvelle addresse et mon attestation professionelle.',
              'Oui, j’ai glissé l’enveloppe avec ma nouvelle addresse.',
            ],
            explain: b('enveloppe (pp), adresse (1 d), professionnelle (nn).', 'enveloppe (pp), adresse (1 d), professionnelle (nn).'),
          }],
          [0, 'Merci ! Si tout est complet, nous vous appellerons après-demain pour verser l’acompte.', 'Thanks! If everything is complete, we will call you the day after tomorrow to pay the deposit.'],
          [1, {
            options: [
              'Parfait ! J’apprécie vraiment votre accueil et votre réactivité.',
              'Parfait ! J’aprécis vraiment votre acceuil.',
              'Parfait ! J’apprécie votre acueil.',
            ],
            explain: b('apprécie (pp), accueil (cc + ueil).', 'apprécie (pp), accueil (cc + ueil).'),
          }],
        ],
      ),
      write(
        b('Short email to an agency or HR team', 'Courriel court à une agence ou aux RH'),
        b('Write 4–6 sentences (45–80 words) confirming your new address, thanking the recipient for their warm welcome, and mentioning your professional project or apartment deposit.', 'Écrivez 4 à 6 phrases (45–80 mots) pour confirmer votre nouvelle adresse, remercier de l’accueil et évoquer votre projet professionnel ou l’acompte d’un appartement.'),
        45,
        80,
        [
          b('Include at least two ap-/ac- words (accueil, apprécier, apercevoir, acompte)', 'Employer au moins deux mots en ap-/ac- (accueil, apprécier, apercevoir, acompte)'),
          b('Include at least two classic double-consonant words (adresse, appartement, développer, professionnel)', 'Employer au moins deux mots pièges (adresse, appartement, développer, professionnel)'),
          b('Check every consonant and accent carefully', 'Relire attentivement consonnes doubles et accents'),
        ],
        'Bonjour Madame, je vous remercie pour votre accueil chaleureux lors de notre rencontre hier. Comme convenu, je vous confirme ma nouvelle adresse sur l’enveloppe ci-jointe ainsi que le versement de l’acompte pour l’appartement. Cet espace calme assurera ma tranquillité pour développer sereinement mon projet professionnel.',
      ),
    ],
    [
      b('Watch English false friends: adresse (1 d), appartement (2 p), développer (2 p), professionnel (2 n), littérature (2 t).', 'Attention aux faux amis : adresse (1 d), appartement (2 p), développer (2 p), professionnel (2 n), littérature (2 t).'),
      b('Check word-family shifts: honneur (nn) vs honorer (n); courrier (rr) vs courir (r).', 'Vérifiez les écarts de famille : honneur/honorer, courrier/courir, balade/ballade.'),
      b('Read each word slowly aloud or visually in syllables during final proofreading.', 'Relisez vos mots syllabe par syllabe pour repérer toute consonne oubliée ou en trop.'),
    ],
    [
      ['une enveloppe', b('an envelope (2 p’s)', 'pochette en papier pour lettre')],
      ['la tranquillité', b('peace and quiet (2 l’s)', 'calme durable')],
      ['développer', b('to develop (1 l, 2 p’s)', 'faire croître ou détailler')],
      ['résonner / raisonner', b('to echo / to reason', 'renvoyer un son / réfléchir')],
    ],
  ),
];

export default lessons;
