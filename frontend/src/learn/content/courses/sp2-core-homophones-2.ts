import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Every day in emails and chats, French writers mix up ce and se, ces and ses, c’est and s’est, or on and ont. Master two-second pronoun, determiner, and verb substitution tricks so every message you send looks clean and natural.',
    'Dans les messages et courriels du quotidien, on confond vite ce et se, ces et ses, c’est et s’est, ou encore on et ont. Adoptez des tests simples sur les pronoms, déterminants et verbes pour écrire sans faute avant chaque envoi.',
  ),
  outcomes: [
    b('Distinguish demonstrative ce (this/that) from reflexive verb pronoun se effortlessly', 'Distinguer sans hésiter le démonstratif ce du pronom réfléchi se devant un verbe'),
    b('Choose accurately between plural demonstrative ces (these/those) and possessive ses (his/her)', 'Choisir justement entre le démonstratif pluriel ces et le possessif ses'),
    b('Separate c’est (test: c’était) from pronominal s’est (test: je me suis / il s’était)', 'Séparer c’est (test : c’était) de la forme pronominale s’est (test : je me suis / il s’était)'),
    b('Never confuse subject pronoun on (test: il) with plural verb ont (test: avaient) — or forget on n’', 'Ne jamais confondre le pronom on (test : il) avec le verbe ont (test : avaient) ni oublier on n’'),
  ],
};

const C = 'sp2-core-homophones-2';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['ce-vs-se-and-ces-vs-ses', 'homophones-ce-se-et-ces-ses'],
    b('Quick tests for ce/se and ces/ses', 'Les réflexes ce/se et ces/ses'),
    b('Tell demonstratives (pointing at something) apart from reflexives and possessives in two seconds.', 'Distinguer les mots qui montrent (démonstratifs) des pronoms réfléchis et des possessifs en deux secondes.'),
    [
      b('Separate demonstrative ce (before noun, qui/que, or être) from reflexive pronoun se (before a verb)', 'Séparer le démonstratif ce (devant nom, qui/que ou être) du pronom se (devant un verbe)'),
      b('Test se by changing the subject to je → me (il se lève → je me lève)', 'Tester se en passant à je → me (il se lève → je me lève)'),
      b('Test ces (ce/cette …-là) vs ses (son/sa, les siens) cleanly in plural noun phrases', 'Tester ces (ce/cette …-là) face à ses (son/sa, les siens) au pluriel'),
    ],
    13,
    [
      card(
        b('Pointing (c-) vs Self/Possession (s-)', 'Montrer (c-) contre Soi / Sien (s-)'),
        b(
          'Notice the visual memory trick built right into the first letter! **c** = pointing (**ce, ces** = *this, these* — think of pointing with a finger!); **s** = **s**elf or **s**on/sa (**se, ses** = *himself/herself, his/her*!). **1) ce vs se**: **ce** stands before a masculine noun (**ce** livre), *qui/que* (**ce** qui arrive), or *être* (**ce** sont). **se** ALWAYS stands right before a **verb** and turns into **me** if you switch to *je*: *Elle **se** repose → Je **me** repose* ✓! **2) ces vs ses**: **ces** points to things ("these/those" → test singular *ce/cette …-là*): ***ces** chaussures-là*. **ses** shows ownership ("his/her" → test singular *son/sa* or *à lui/à elle*): ***ses** clés (à elle)*!',
          'Retenez l’astuce de la première lettre : **c** = montrer du doigt (**ce, ces**) ; **s** = **s**oi ou le **s**ien (**se, ses**) ! **1) ce ou se** : **ce** précède un nom (**ce** livre), *qui/que* (**ce** qui arrive) ou *être* (**ce** sont). **se** précède **toujours un verbe** et devient **me** avec *je* : *Elle **se** repose → Je **me** repose* ✓ ! **2) ces ou ses** : **ces** désigne quelque chose (*ce/cette …-là*) : ***ces** fleurs-là*. **ses** indique l’appartenance (*son/sa* ou *les siens*) : ***ses** clés (à elle)* !',
        ),
        {
          table: {
            head: [b('Word', 'Mot'), b('Role', 'Nature'), b('2-second swap', 'Test rapide')],
            rows: [
              ['ce', 'Demonstrative (noun / qui / sont)', 'Replace with ce …-là or cela ✓'],
              ['se', 'Reflexive pronoun (before a verb)', 'Switch to je → me ✓ (il se lève → je me lève)'],
              ['ces', 'Plural demonstrative ("these/those")', 'Singular ce/cette …-là ✓'],
              ['ses', 'Plural possessive ("his/her")', 'Singular son/sa + à lui/à elle ✓'],
            ],
          },
          ex: [
            ['Paul range ses affaires et se prépare pour ce rendez-vous.', b('Paul packs his things and gets ready for this appointment.', 'ses affaires à lui (ses) ; je me prépare (se) ; ce rendez-vous-là (ce).')],
            ['Regarde ces gâteaux dans la vitrine : ce sont mes préférés !', b('Look at those cakes in the window: those are my favourites!', 'ces gâteaux-là (ces) ; cela / ce sont (ce).')],
          ],
        },
      ),
      trap(
        b('What about « ce matin » vs « se matin » (impossible!) and « ce que je veux »?', 'Attention à « ce matin » et « ce que » !'),
        b(
          'Only **ce** can stand before a **noun** (*ce matin, ce projet*) or before **qui / que** (*ce qui plaît, ce que tu dis* → test **cela**). Look closely when a verb starts with a consonant vs vowel: *il **se** demande* (je **me** demande ✓), whereas *je ne sais pas **ce** qu’il demande* (**cela** qu’il demande ✓)!',
          'Devant un **nom** (*ce matin, ce projet*) ou devant **qui / que** (*ce qui plaît, ce que tu dis*), on écrit toujours **ce** ! Comparez : *il **se** demande* (je **me** demande ✓) contre *je sais **ce** qu’il demande* (**la chose** qu’il demande → **ce**).',
        ),
      ),
      flash(
        b('Pointing c- vs Self/Owner s-', 'Montrer (c-) ou Soi/Sien (s-)'),
        [
          ['ce projet / ce matin', b('Demonstrative before noun ("this")', 'Démonstratif devant un nom')],
          ['ce que tu veux', b('Demonstrative before qui/que ("what")', 'Démonstratif devant qui/que')],
          ['il se lève / elle se repose', b('Reflexive before verb (test: je me…)', 'Pronom réfléchi devant verbe (test : je me…)')],
          ['ces photos-là', b('Plural demonstrative ("these/those")', 'Démonstratif pluriel (ce/cette …-là)')],
          ['ses lunettes (à Paul)', b('Plural possessive ("his/her")', 'Possessif pluriel (les siennes)')],
        ],
      ),
      mc(
        P.spelling,
        [
          'Léa se brosse les dents et prend ses clés pour sortir ce matin.',
          'Léa ce brosse les dents et prend ces clés pour sortir se matin.',
          'Léa se brosse les dents et prend ces clés pour sortir ce matin.',
          'Léa ce brosse les dents et prend ses clés pour sortir ce matin.',
        ],
        {
          explain: b('je me brosse (se), her own keys à elle (ses), this morning (ce matin).', 'je me brosse (se), ses clés à elle (ses), ce matin-là (ce).'),
        },
      ),
      mc(
        b('Choose the sentence where « ces » (and not « ses ») is clearly required.', 'Dans quelle phrase « ces » (et non « ses ») est-il clairement obligatoire ?'),
        [
          'Regarde ces nuages gris là-bas : il va bientôt pleuvoir !',
          'Julie cherche ses lunettes partout dans son sac.',
          'Marc a invité ses collègues pour fêter son départ.',
          'Mon voisin promène ses deux chiens chaque soir.',
        ],
        {
          explain: b('Clouds in the sky belong to nobody—you point at them (“those grey clouds over there” → ces).', 'Les nuages là-bas n’appartiennent à personne : on les montre du doigt (« ces nuages-là »).'),
        },
      ),
      sort(
        b('Sort each sentence by the missing word.', 'Classez chaque phrase selon le mot qui manque.'),
        [b('ce (noun / qui / que)', 'ce'), b('se (→ me)', 'se'), b('ces (…-là)', 'ces'), b('ses (à lui/elle)', 'ses')],
        [
          ['Tu as lu ___ livre ?', 0],
          ['Dis-moi ___ que tu préfères.', 0],
          ['Mon frère ___ douche vite.', 1],
          ['Les enfants ___ couchent tôt.', 1],
          ['J’aime ___ bottes dans la vitrine.', 2],
          ['Prends ___ dossiers sur mon bureau.', 2],
          ['Elle range ___ livres à elle.', 3],
          ['Paul appelle ___ parents.', 3],
        ],
      ),
      gap(
        P.complete,
        '___ matin, Karim ___ réveille tôt, prend ___ affaires de sport et admire ___ beaux arbres dans le parc.',
        [['Ce'], ['se'], ['ses'], ['ces']],
        {
          choices: [
            ['Ce', 'Se'],
            ['se', 'ce'],
            ['ses', 'ces'],
            ['ces', 'ses'],
          ],
          strict: true,
          explain: b('ce matin (noun), je me réveille (se), his sports gear (ses), those lovely trees in the park (ces).', 'ce matin (nom), je me réveille (se), ses affaires à lui (ses), ces arbres-là dans le parc (ces).'),
        },
      ),
      ord(
        P.order,
        'Elle se souvient de ce voyage avec ses amis et ces photos.',
        {
          tr: b('She remembers that trip with her friends and those photos.', 'Elle se souvient de ce voyage avec ses amis et ces photos.'),
          extra: ['c’est'],
          explain: b('je me souviens (se), ce voyage (noun), ses amis à elle (ses), ces photos-là (ces).', 'je me souviens (se), ce voyage (nom), ses amis (ses), ces photos-là (ces).'),
        },
      ),
    ],
    [
      b('c- points (ce, ces); s- connects to self or owner (se, ses).', 'La lettre c- montre (ce, ces) ; la lettre s- renvoie à soi ou au sien (se, ses).'),
      b('Test se before a verb by swapping je → me (il se lève → je me lève); use ce before nouns, qui/que, and sont.', 'Testez se devant un verbe avec je → me ; gardez ce devant un nom, qui/que et sont.'),
      b('Test ces with singular ce/cette …-là, and ses with singular son/sa (à lui/elle).', 'Testez ces avec ce/cette …-là, et ses avec son/sa (à lui/à elle).'),
    ],
    [
      ['ce (démonstratif)', b('this / that (before noun or qui/que)', 'démonstratif devant nom ou qui/que')],
      ['se (pronom)', b('himself / herself (test: je me…)', 'pronom réfléchi (test : je me…)')],
      ['ces (démonstratif pluriel)', b('these / those (ce/cette …-là)', 'démonstratif pluriel (…-là)')],
      ['ses (possessif pluriel)', b('his / her (à lui / à elle)', 'possessif pluriel (les siens)')],
    ],
  ),

  lesson(
    C,
    2,
    ['cest-vs-sest-and-on-vs-ont', 'homophones-c-est-s-est-et-on-ont'],
    b('Quick tests for c’est/s’est and on/ont', 'Les réflexes c’est/s’est et on/ont'),
    b('Lock in the difference between c’est and s’est in compound past verbs, and between subject on and verb ont.', 'Distinguer sûrement c’est de s’est au passé composé, ainsi que le pronom sujet on du verbe ont.'),
    [
      b('Test c’est (→ c’était / cela est) vs s’est (→ je me suis / il s’était + past participle)', 'Tester c’est (c’était) face à s’est (je me suis / il s’était + participe passé)'),
      b('Conjugate pronominal verbs cleanly in the passé composé (il s’est levé, nous nous sommes levés)', 'Conjuguer correctement les verbes pronominaux au passé composé'),
      b('Test on (subject pronoun → il) vs ont (avoir 3pl → avaient), including negative on n’', 'Tester on (il) face à ont (avaient), y compris devant voyelle avec on n’'),
    ],
    13,
    [
      card(
        b('Two more 2-second tests: c’était / je me suis & il / avaient', 'Deux nouveaux tests express : c’était / je me suis et il / avaient'),
        b(
          '**1) c’est vs s’est**: **c’est** stands for *cela est* ("it is / that is")—swap it with **c’était** (*C’**est** super → C’**était** super* ✓). **s’est** ONLY appears inside a **pronominal verb in the passé composé** (followed by a past participle like *levé, trompé, souvenu*)—swap it with **je me suis** (*Elle **s’est** levée → Je **me suis** levé* ✓)! **2) on vs ont**: **on** is a subject pronoun ("we / one / people")—swap it with **il** or **elle** (***On** arrive → **Il** arrive* ✓). **ont** is the plural verb *avoir* (*ils/elles ont*)—swap it with **avaient** (*Ils **ont** faim → Ils **avaient** faim* ✓)!',
          '**1) c’est ou s’est** : **c’est** veut dire *cela est* — remplacez par **c’était** (*C’**est** génial → C’**était** génial* ✓). **s’est** appartient uniquement à un **verbe pronominal au passé composé** (suivi d’un participe passé comme *levé, trompé, arrêté*) — passez à **je me suis** (*Elle **s’est** levée → Je **me suis** levé* ✓) ! **2) on ou ont** : **on** est un pronom sujet — remplacez par **il** (***On** arrive → **Il** arrive* ✓). **ont** est le verbe *avoir* (*ils/elles ont*) — remplacez par **avaient** (*Ils **ont** faim → Ils **avaient** faim* ✓) !',
        ),
        {
          table: {
            head: [b('Form', 'Forme'), b('Test', 'Test rapide'), b('Example', 'Exemple')],
            rows: [
              ['c’est', 'Swap: c’était (cela est)', 'C’est une bonne idée !'],
              ['s’est', 'Swap: je me suis (before past participle)', 'Il s’est trompé de rue.'],
              ['on', 'Swap: il / elle (subject)', 'On part à huit heures.'],
              ['ont', 'Swap: avaient (plural avoir)', 'Mes amis ont réservé.'],
            ],
          },
          ex: [
            ['On a vu le film : c’est magnifique, mais Paul s’est endormi !', b('We saw the film: it’s wonderful, yet Paul fell asleep!', 'Il a vu (on) ; c’était magnifique (c’est) ; je me suis endormi (s’est).')],
            ['Les étudiants ont fini et on rentre ensemble.', b('The students have finished and we’re heading home together.', 'avaient fini (ont) ; il rentre (on).')],
          ],
        },
      ),
      trap(
        b('Don’t drop « n’ » in « on n’a pas »!', 'N’oubliez pas le « n’ » dans « on n’a pas » !'),
        b(
          'When spoken fast, *on a* and *on n’a pas* sound identical (`[ɔ̃na]`). In writing, check for **pas / jamais / plus / rien**! If the sentence is negative, you **must** write **n’**: **On a** raison (positive) vs **On n’a pas** le temps (negative!).',
          'À l’oral, *on a* et *on n’a pas* se prononcent pareil (`[ɔ̃na]`). À l’écrit, repérez **pas, jamais, plus, rien** : si la phrase est négative, ajoutez toujours **n’** : **On a** le temps (positif) contre **On n’a pas** le temps (négatif) !',
        ),
      ),
      conj(
        'se lever',
        b('passé composé (masculine)', 'passé composé (masculin)'),
        [
          ['je', 'me suis levé'],
          ['tu', 't’es levé'],
          ['il/on', 's’est levé'],
          ['nous', 'nous sommes levés'],
          ['vous', 'vous êtes levés'],
          ['ils', 'se sont levés'],
        ],
        {
          given: [0, 3],
          explain: b('Notice il/on s’est levé (je me suis levé) vs ils se sont levés.', 'Notez il/on s’est levé (je me suis levé) et ils se sont levés.'),
        },
      ),
      mc(
        P.spelling,
        [
          'Il s’est arrêté devant la vitrine parce que c’est superbe !',
          'Il c’est arrêté devant la vitrine parce que s’est superbe !',
          'Il s’est arrêté devant la vitrine parce que s’est superbe !',
          'Il c’est arrêté devant la vitrine parce que c’est superbe !',
        ],
        {
          explain: b('je me suis arrêté → s’est arrêté; c’était superbe → c’est superbe.', 'je me suis arrêté → s’est arrêté ; c’était superbe → c’est superbe.'),
        },
      ),
      mc(
        P.spelling,
        [
          'Mes amis ont faim, alors on n’a pas le choix : on s’arrête ici !',
          'Mes amis on faim, alors on a pas le choix : ont s’arrête ici !',
          'Mes amis ont faim, alors on a pas le choix : on s’arrête ici !',
          'Mes amis on faim, alors on n’a pas le choix : on s’arrête ici !',
        ],
        {
          explain: b('avaient faim (ont), negative with pas before vowel (on n’a pas), il s’arrête (on).', 'avaient faim (ont), négation devant voyelle (on n’a pas), il s’arrête (on).'),
        },
      ),
      sort(
        b('Sort each sentence into the missing form.', 'Classez chaque phrase selon la forme manquante.'),
        [b('c’est (→ c’était)', 'c’est'), b('s’est (→ je me suis)', 's’est'), b('on (→ il)', 'on'), b('ont (→ avaient)', 'ont')],
        [
          ['___ une excellente nouvelle !', 0],
          ['___ trop tard pour partir.', 0],
          ['Nadia ___ trompée de bus.', 1],
          ['Le chat ___ caché sous le lit.', 1],
          ['___ part demain matin.', 2],
          ['En été, ___ mange souvent dehors.', 2],
          ['Les voisins ___ un grand jardin.', 3],
          ['Mes cousins ___ déjà réservé.', 3],
        ],
      ),
      gap(
        P.complete,
        'Hier, ___ a invité nos amis : ils ___ adoré le quartier, même si Marc ___ perdu dix minutes — mais ___ pas grave !',
        [['on'], ['ont'], ['s’est'], ['ce n’est']],
        {
          choices: [
            ['on', 'ont'],
            ['ont', 'on'],
            ['s’est', 'c’est'],
            ['ce n’est', 'c’est', 's’est'],
          ],
          strict: true,
          explain: b('il a invité (on), avaient adoré (ont), je me suis perdu (s’est), ce n’était pas grave (ce n’est pas).', 'il a invité (on), avaient adoré (ont), je me suis perdu (s’est), ce n’était pas grave (ce n’est pas).'),
        },
      ),
      ord(
        P.order,
        'On n’a pas oublié que c’est ici qu’elle s’est reposée.',
        {
          tr: b('We didn’t forget that it is here that she rested.', 'On n’a pas oublié que c’est ici qu’elle s’est reposée.'),
          extra: ['ont'],
          explain: b('on n’a pas (negative), c’est (c’était), s’est reposée (je me suis reposé).', 'on n’a pas (négation), c’est (c’était), s’est reposée (je me suis reposée).'),
        },
      ),
    ],
    [
      b('c’est = cela est (test: c’était); s’est = pronominal verb + past participle (test: je me suis).', 'c’est = cela est (test : c’était) ; s’est = verbe pronominal + participe passé (test : je me suis).'),
      b('on = subject pronoun (test: il); ont = verb avoir 3pl (test: avaient).', 'on = pronom sujet (test : il) ; ont = verbe avoir au pluriel (test : avaient).'),
      b('Always restore n’ between on and a vowel verb in negative clauses: on n’a pas, on n’est jamais.', 'Rétablissez toujours n’ devant voyelle dans une phrase négative : on n’a pas, on n’est jamais.'),
    ],
    [
      ['c’est (→ c’était)', b('it is / that is', 'cela est (test : c’était)')],
      ['s’est (→ me suis)', b('reflexive past auxiliary', 'auxiliaire pronominal (test : me suis)')],
      ['on (→ il)', b('we / one (subject pronoun)', 'pronom sujet (test : il)')],
      ['ont (→ avaient)', b('they have (plural avoir)', 'verbe avoir pluriel (test : avaient)')],
    ],
  ),

  lesson(
    C,
    3,
    ['eight-way-send-ready-proofread', 'relecture-express-avant-envoi'],
    b('Two-second proofread across all four pairs', 'Relecture express des quatre paires avant envoi'),
    b('Spot and fix ce/se, ces/ses, c’est/s’est, and on/ont effortlessly in real chats, emails, and short narratives.', 'Repérer et corriger ce/se, ces/ses, c’est/s’est et on/ont sans effort dans les vrais courriels, SMS et récits.'),
    [
      b('Apply all four tests simultaneously across multi-clause A2 sentences', 'Appliquer simultanément les quatre tests dans des phrases A2 complètes'),
      b('Distinguish ce/se and ces/ses alongside c’est/s’est and on/ont in rapid proofreading', 'Vérifier ensemble ce/se, ces/ses, c’est/s’est et on/ont en relecture rapide'),
      b('Draft a send-ready A2 message using all eight target forms cleanly', 'Rédiger un message A2 prêt à envoyer en maîtrisant les huit formes'),
    ],
    13,
    [
      card(
        b('Your complete 8-word pre-send scanner', 'Votre scanner de relecture en huit mots'),
        b(
          'Look at how cleanly all four pairs fit together in a single message: *« **On** dirait que mes parents **ont** adoré **ce** village : **c’est** calme, et **ses** habitants **se** parlent devant **ces** petites maisons où notre ami **s’est** installé ! »* Before clicking Send, run your eye over every **ce / se / ces / ses / c’est / s’est / on / ont**: **pointing / cela → c-**, **action on oneself / owner → s-**, **subject → il (on)**, **possession verb → avaient (ont)**.',
          'Regardez comment les quatre paires cohabitent dans un même message : *« **On** dirait que mes parents **ont** adoré **ce** village : **c’est** calme, et **ses** habitants **se** parlent devant **ces** petites maisons où notre ami **s’est** installé ! »* Avant d’envoyer, passez au crible chaque **ce / se / ces / ses / c’est / s’est / on / ont** avec votre test réflexe !',
        ),
        {
          table: {
            head: [b('Pair', 'Paire'), b('c- / subject test', 'Test 1'), b('s- / verb test', 'Test 2')],
            rows: [
              ['ce / se', 'ce = cela / ce …-là (before noun/qui)', 'se = me (before verb)'],
              ['ces / ses', 'ces = ce/cette …-là', 'ses = son/sa (ownership)'],
              ['c’est / s’est', 'c’est = c’était', 's’est = je me suis + p.p.'],
              ['on / ont', 'on = il (watch on n’!)', 'ont = avaient'],
            ],
          },
          ex: [
            ['Ces photos ? Ce sont ses souvenirs de l’été où il s’est marié.', b('These photos? Those are his memories from the summer he got married.', 'ces photos-là / ce sont / ses souvenirs à lui / je me suis marié.')],
          ],
        },
      ),
      tip(
        b('Bonus trap: « ce » + plural « sont » → « ce sont »!', 'Piège bonus : devant « sont », c’est toujours « ce sont » !'),
        b(
          'Even when describing several things, **c’est** becomes **ce sont**—never *se sont* unless a past participle follows! Compare: ***Ce** sont mes amis* (*Ce était / C’étaient mes amis* ✓) vs *Ils **se** sont promenés* (*Nous nous sommes promenés* ✓)!',
          'Au pluriel, **c’est** devient **ce sont** — jamais *se sont* sans participe passé ! Comparez : ***Ce** sont mes amis* (présentatif) face à *Ils **se** sont promenés* (verbe pronominal *se promener*).',
        ),
      ),
      mc(
        P.spelling,
        [
          'On sait que tes cousins ont choisi ce restaurant où l’on s’est bien amusés.',
          'Ont sait que tes cousins on choisi se restaurant où l’on c’est bien amusés.',
          'On sait que tes cousins ont choisi se restaurant où l’on c’est bien amusés.',
          'On sait que tes cousins on choisi ce restaurant où l’on s’est bien amusés.',
        ],
        {
          explain: b('il sait (on), avaient choisi (ont), ce restaurant (noun), nous nous sommes amusés (s’est).', 'il sait (on), avaient choisi (ont), ce restaurant (nom), nous nous sommes amusés (s’est).'),
        },
      ),
      mc(
        b('Which sentence uses « ce sont » vs « se sont » correctly?', 'Dans quelle phrase « ce sont » et « se sont » sont-ils correctement employés ?'),
        [
          'Ce sont mes collègues qui se sont occupés du dossier ce matin.',
          'Se sont mes collègues qui ce sont occupés du dossier se matin.',
          'Ce sont mes collègues qui ce sont occupés du dossier ce matin.',
          'Se sont mes collègues qui se sont occupés du dossier ce matin.',
        ],
        {
          explain: b('Ce sont introduces the colleagues; se sont occupés is the pronominal verb s’occuper; ce matin precedes a noun.', 'Ce sont présente les collègues ; se sont occupés est le verbe pronominal ; ce matin précède un nom.'),
        },
      ),
      pairs(
        P.match,
        [
          ['___ sont mes voisins. (présentatif)', 'Ce'],
          ['Ils ___ sont perdus. (verbe pronominal)', 'se'],
          ['___ une bonne idée. (c’était)', 'C’est'],
          ['Elle ___ réveillée tôt. (je me suis)', 's’est'],
          ['Ils ___ fini. (avaient)', 'ont'],
        ],
        true,
      ),
      gap(
        P.complete,
        'Regarde ___ fleurs : ___ un cadeau que Julie ___ offert pour remercier ___ voisins qui ___ gardé ___ chat pendant ___ voyage.',
        [['ces'], ['c’est'], ['s’est'], ['ses'], ['ont'], ['son'], ['ce']],
        {
          choices: [
            ['ces', 'ses'],
            ['c’est', 's’est'],
            ['s’est', 'c’est'],
            ['ses', 'ces'],
            ['ont', 'on'],
            ['son', 'sont'],
            ['ce', 'se'],
          ],
          strict: true,
          explain: b('ces fleurs-là (ces), c’était un cadeau (c’est), je me suis offert (s’est), ses voisins à elle (ses), avaient gardé (ont), mon chat (son), ce voyage (ce).', 'ces fleurs-là (ces), c’était (c’est), je me suis offert (s’est), ses voisins à elle (ses), avaient gardé (ont), mon chat (son), ce voyage (ce).'),
        },
      ),
      dlg(
        b('Last-second email check before sending to a client', 'Vérifier un courriel juste avant l’envoi'),
        b('Chloé and Thomas inspect a short team update together.', 'Chloé et Thomas relisent un message d’équipe avant de l’envoyer.'),
        [['Chloé', 'f'], ['Thomas', 'm']],
        [
          [0, 'Attends avant de cliquer sur Envoyer ! Lis ta deuxième phrase : « Ont c’est trompé sur ces chiffres à elle. »', b('Wait before clicking Send! Read your second sentence: “Ont c’est trompé on ces chiffres à elle.”', 'Attends ! Relis ta phrase : « Ont c’est trompé sur ces chiffres à elle. »')],
          [1, {
            options: [
              'Oups, merci ! Il faut écrire : « On s’est trompé sur ses chiffres » (il / je me suis / les siens) !',
              'Oups ! Je garde Ont avec -t et je mets c’est comme cela.',
              'Il faut écrire « On ce sont trompé sur ces chiffres ».',
            ],
            explain: b('il (on) + je me suis trompé (s’est) + her numbers (ses).', 'il (on) + je me suis trompé (s’est) + ses chiffres à elle (ses).'),
          }],
          [0, 'Et juste après : « Mais ___ pas grave, nos clients ___ confirmé que ___ prêt ! » Tu complètes ?', b('And right after: “But ___ not a problem, our clients ___ confirmed that ___ ready!” How do you fill it?', 'Et juste après : « Mais ce n’est pas grave, nos clients ont confirmé que c’est prêt ! »')],
          [1, {
            options: [
              'ce n’est pas grave, nos clients ont (avaient) confirmé que c’est (c’était) prêt !',
              's’est pas grave, nos clients on confirmé que s’est prêt !',
              'c’est pas grave, nos clients ont confirmé que s’est prêt !',
            ],
            explain: b('Negative ce n’est pas grave, clients avaient confirmé (ont), c’était prêt (c’est).', 'Négation ce n’est pas grave, avaient confirmé (ont), c’était prêt (c’est).'),
          }],
          [0, 'Parfait ! Là, tu peux envoyer sans hésiter.', b('Perfect! Now you can send without a second thought.', 'Parfait ! Là, tu peux envoyer sans hésiter.')],
        ],
      ),
      write(
        b('Write a clean A2 story message combining all 8 homophones', 'Écrire un récit ou message A2 réunissant les 8 homophones'),
        b('Write a 35–55 word short message telling a friend how your morning went (getting ready, spotting something on the street, and meeting friends). Use all eight forms accurately at least once: ce, se, ces, ses, c’est, s’est, on, ont.', 'Rédigez un message de 35 à 55 mots racontant votre matinée à un ami (préparation, rencontre, détail vu dans la rue). Employez correctement au moins une fois les huit formes : ce, se, ces, ses, c’est, s’est, on, ont.'),
        35,
        55,
        [
          b('Use ce / se and ces / ses accurately according to pointing vs self/ownership', 'Distinguer sans faute ce / se et ces / ses'),
          b('Use c’est / s’est and on / ont accurately using c’était, me suis, il, avaient', 'Distinguer sans faute c’est / s’est et on / ont'),
          b('Remember ce sont (presentative) and on n’ before negative vowels if used', 'Vérifier ce sont et on n’ devant voyelle négative si besoin'),
        ],
        'Salut ! Ce matin, Paul s’est réveillé tard, mais il se dépêche toujours : il a pris ses affaires et on est sortis vite. Regarde ces nuages gris ! Nos amis ont réservé une table au café : c’est vraiment sympa !',
      ),
    ],
    [
      b('c- points (ce, ces, c’est, ce sont); s- marks self or ownership (se, ses, s’est, se sont).', 'c- désigne (ce, ces, c’est, ce sont) ; s- marque soi ou l’appartenance (se, ses, s’est, se sont).'),
      b('Test on with il, ont with avaient, and check for n’ in negative vowel phrases (on n’a pas).', 'Testez on avec il, ont avec avaient, et vérifiez n’ devant voyelle négative (on n’a pas).'),
      b('Never confuse ce sont (plural presentative: Ce sont mes amis) with se sont (pronominal passé composé: Ils se sont parlé).', 'Ne confondez pas ce sont (Ce sont mes amis) et se sont (Ils se sont parlé).'),
    ],
    [
      ['ce sont', b('these/those are (plural presentative)', 'présentatif pluriel')],
      ['se sont (+ p.p.)', b('reflexive 3pl in passé composé', 'verbe pronominal au passé composé')],
      ['on n’a pas', b('we don’t have (keep negative n’)', 'négation complète avec n’ devant voyelle')],
      ['se dépêcher', b('to hurry (pronominal verb)', 'se presser (verbe pronominal)')],
    ],
  ),
];

export default lessons;
