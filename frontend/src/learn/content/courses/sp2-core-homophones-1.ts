import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Four tiny pairs—a/à, et/est, son/sont, ou/où—cause more French spelling errors than long vocabulary words because they sound identical! Lock in four instant two-second replacement tests so you always know which word is a verb, a preposition, a possessive, or a place word.',
    'Quatre petites paires — a/à, et/est, son/sont, ou/où — provoquent plus de fautes que les longs mots parce qu’elles se prononcent à l’identique ! Adoptez quatre tests de remplacement en deux secondes pour distinguer verbe, préposition, possessif et lieu sans hésiter.',
  ),
  outcomes: [
    b('Separate verb a (test: avait) from preposition à cleanly in any sentence', 'Distinguer sans faute le verbe a (test : avait) de la préposition à'),
    b('Separate conjunction et (test: et puis) from verb est (test: était)', 'Distinguer la conjonction et (test : et puis) du verbe est (test : était)'),
    b('Separate possessive son (test: mon / ses) from plural verb sont (test: étaient)', 'Distinguer le possessif son (test : mon / ses) du verbe sont (test : étaient)'),
    b('Separate choice ou (test: ou bien) from place/time relative où', 'Distinguer le choix ou (test : ou bien) du mot de lieu ou de temps où'),
  ],
};

const C = 'sp2-core-homophones-1';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['a-vs-a-and-et-vs-est', 'homophones-a-ou-a-et-est'],
    b('Quick tests for a/à and et/est', 'Les réflexes a/à et et/est'),
    b('Replace a with avait and est with était in your head so verb vs non-verb becomes obvious immediately.', 'Remplacer a par avait et est par était dans sa tête pour séparer immédiatement le verbe du reste.'),
    [
      b('Test a (avoir → avait) vs à (preposition) accurately', 'Tester a (avoir → avait) face à la préposition à'),
      b('Test est (être → était) vs et (conjunction → et puis) accurately', 'Tester est (être → était) face à la conjonction et (et puis)'),
      b('Review avoir and être present forms so tu as / tu es stay accurate too', 'Revoir les formes de avoir et être au présent pour éviter aussi les erreurs sur tu as / tu es'),
    ],
    13,
    [
      card(
        b('Two two-second verb swaps: avait & était', 'Deux tests en deux secondes : avait et était'),
        b(
          'Your ear cannot hear the difference between **a** and **à**, or between **et** and **est** (*[a]* and *[e]*). So test the **grammar** in two seconds! **1) a vs à**: try replacing the sound with **avait** (imperfect of *avoir*). If it makes sense (*Il **a** faim → Il **avait** faim* ✓), write **a** (no accent!). If it makes nonsense (*Il va **avait** Lyon* ✗), write **à**! **2) est vs et**: try replacing with **était** (*être*). If it fits (*Elle **est** prête → Elle **était** prête* ✓), write **est**! If you can say **et puis** ("and then"), write **et**!',
          'À l’oreille, **a** et **à**, **et** et **est** se ressemblent. Le secret ? Testez avec l’imparfait en deux secondes ! **1) a ou à** : remplacez par **avait**. Si la phrase garde un sens (*Il **a** faim → Il **avait** faim* ✓), écrivez **a** (sans accent). Sinon (*Il va **avait** Lyon* ✗), écrivez **à** ! **2) est ou et** : remplacez par **était**. Si cela marche (*Elle **est** prête → Elle **était** prête* ✓), écrivez **est**. Si vous pouvez dire **et puis**, écrivez **et** !',
        ),
        {
          table: {
            head: [b('Word', 'Mot'), b('Grammatical role', 'Nature'), b('2-second swap', 'Test rapide')],
            rows: [
              ['a', 'Verb avoir (il/elle/on)', 'Replace with avait ✓'],
              ['à', 'Preposition (place, time, goal)', 'avait fails ✗ → write à'],
              ['est', 'Verb être (il/elle/on)', 'Replace with était ✓'],
              ['et', 'Conjunction (linking words/clauses)', 'Replace with et puis ✓'],
            ],
          },
          ex: [
            ['Léa a rendez-vous à midi et elle est déjà prête.', b('Léa has an appointment at noon and she is already ready.', 'avait rendez-vous (a) / avait midi ✗ (à) / et puis (et) / était déjà prête (est).')],
          ],
        },
      ),
      trap(
        b('Watch out for « tu as » and « tu es » too!', 'Attention aussi à « tu as » et « tu es » !'),
        b(
          'With **tu**, French always adds an invisible **-s**: **tu as** (swap: *tu avais*) and **tu es** (swap: *tu étais*). Never write *tu a* or *tu est*, and never drop the accent on **à** before an infinitive (*j’ai quelque chose **à** faire*, *une machine **à** laver*).',
          'Avec **tu**, n’oubliez jamais le **-s** : **tu as** (*tu avais*) et **tu es** (*tu étais*). Et gardez toujours l’accent grave sur **à** devant un infinitif : *quelque chose **à** faire*, *une tasse **à** café*.',
        ),
      ),
      conj(
        'avoir',
        b('present tense', 'présent'),
        [
          ['j’', 'ai'],
          ['tu', 'as'],
          ['il/elle', 'a'],
          ['nous', 'avons'],
          ['vous', 'avez'],
          ['ils/elles', 'ont'],
        ],
        {
          given: [0, 3, 4],
          explain: b('Remember: tu as (-s), il/elle a (no accent), ils/elles ont (-nt).', 'Retenez : tu as (-s), il/elle a (sans accent), ils/elles ont (-nt).'),
        },
      ),
      mc(
        P.spelling,
        [
          'Paul a pris son sac à dos et il est parti à huit heures.',
          'Paul à pris son sac a dos est il et parti a huit heures.',
          'Paul a pris son sac a dos et il est parti à huit heures.',
          'Paul à pris son sac à dos et il et parti à huit heures.',
        ],
        {
          explain: b('Paul avait pris (a), sac à dos / à huit heures (prepositions à), et puis (et), il était parti (est).', 'Paul avait pris (a), sac à dos / à huit heures (à), et puis (et), il était parti (est).'),
        },
      ),
      sort(
        b('Sort each sentence blank by which test succeeds.', 'Classez chaque phrase selon le test qui fonctionne.'),
        [b('avait fits → a', 'avait marche → a'), b('avait fails → à', 'avait échoue → à'), b('était fits → est', 'était marche → est'), b('et puis fits → et', 'et puis marche → et')],
        [
          ['Elle ___ un beau vélo.', 0],
          ['Il ___ mal à la tête.', 0],
          ['Je vais ___ la poste.', 1],
          ['Ce film commence ___ neuf heures.', 1],
          ['Ce train ___ très rapide.', 2],
          ['Mon frère ___ content.', 2],
          ['Du pain ___ du fromage.', 3],
          ['Il entre ___ il salue.', 3],
        ],
      ),
      gap(
        P.complete,
        'Mon voisin ___ un chien noir ___ blanc qui ___ très gentil : il aime jouer ___ courir ___ côté du parc.',
        [['a'], ['et'], ['est'], ['et'], ['à']],
        {
          choices: [
            ['a', 'à', 'as'],
            ['et', 'est', 'es'],
            ['est', 'et', 'es'],
            ['et', 'est', 'à'],
            ['à', 'a', 'as'],
          ],
          strict: true,
          explain: b('avait un chien (a), noir et puis blanc (et), était très gentil (est), jouer et puis courir (et), à côté (à).', 'avait (a), noir et puis blanc (et), était (est), jouer et puis courir (et), à côté (à).'),
        },
      ),
      ord(
        P.order,
        'Elle a invité ses amis à dîner et le repas est délicieux.',
        {
          tr: b('She invited her friends to dinner and the meal is delicious.', 'Elle a invité ses amis à dîner et le repas est délicieux.'),
          extra: ['ont'],
          explain: b('Check each test: avait invité (a), à dîner (à), et puis (et), était délicieux (est).', 'Vérifiez chaque test : avait invité (a), à dîner (à), et puis (et), était délicieux (est).'),
        },
      ),
      flash(
        b('Memory flash: a/à & et/est', 'Mémo express : a/à et et/est'),
        [
          ['a (avoir)', b('Swap: avait ("Il a faim" → "Il avait faim")', 'Test : avait (« Il avait faim »)')],
          ['à (préposition)', b('Swap fails ("à Paris", "à dix heures", "à boire")', 'avait ne marche pas (« à Paris », « à boire »)')],
          ['est (être)', b('Swap: était ("C’est vrai" → "C’était vrai")', 'Test : était (« C’était vrai »)')],
          ['et (conjonction)', b('Swap: et puis ("un frère et une sœur")', 'Test : et puis (« un frère et puis une sœur »)')],
        ],
      ),
    ],
    [
      b('Always test a with avait; if avait fails, write the preposition à.', 'Remplacez a par avait ; si la phrase n’a pas de sens, écrivez à.'),
      b('Always test est with était; use et when you mean et puis ("and").', 'Remplacez est par était ; écrivez et si vous pouvez dire et puis.'),
      b('With tu, never drop the final -s: tu as (tu avais), tu es (tu étais).', 'Avec tu, gardez toujours le -s : tu as (tu avais), tu es (tu étais).'),
    ],
    [
      ['il a (→ avait)', b('he has (verb avoir)', 'verbe avoir (test : avait)')],
      ['à (+ lieu / heure)', b('at / to (preposition)', 'préposition (jamais avait)')],
      ['il est (→ était)', b('he is (verb être)', 'verbe être (test : était)')],
      ['et (→ et puis)', b('and (conjunction)', 'conjonction (test : et puis)')],
    ],
  ),

  lesson(
    C,
    2,
    ['son-vs-sont-and-ou-vs-ou', 'homophones-son-sont-et-ou-ou'],
    b('Quick tests for son/sont and ou/où', 'Les réflexes son/sont et ou/où'),
    b('Separate possessive son from plural verb sont and distinguish choice ou from place/time où in two seconds.', 'Séparer le possessif son du verbe sont et distinguer le choix ou du lieu/temps où en deux secondes.'),
    [
      b('Swap son with mon (or ses) and sont with étaient consistently', 'Remplacer son par mon (ou ses) et sont par étaient sans erreur'),
      b('Swap ou with ou bien and save où strictly for place or time', 'Remplacer ou par ou bien et réserver où au lieu ou au moment'),
      b('Recognise common expressions with où (où habites-tu, le jour où, d’où vient-il)', 'Reconnaître les emplois fréquents de où (où habites-tu, le jour où, d’où)'),
    ],
    13,
    [
      card(
        b('Two more foolproof swaps: mon / étaient & ou bien', 'Deux autres tests infaillibles : mon / étaient et ou bien'),
        b(
          'Let’s lock in pairs 3 and 4! **3) son vs sont**: **son** is a possessive determiner (*his / her / its*) before a masculine singular noun (or vowel feminine noun like *son amie*). Swap it with **mon** or **ton** (*Il prend **son** manteau → Il prend **mon** manteau* ✓). **sont** is plural *être* (*ils/elles sont*). Swap it with **étaient** (*Ils **sont** prêts → Ils **étaient** prêts* ✓)! **4) ou vs où**: **ou** offers a choice ("or"). Swap it with **ou bien** (*Thé **ou** café ? → Thé **ou bien** café ?* ✓). **où** marks a **place or time** (*where / when*) and **never** accepts *ou bien* (**Où** vas-tu ? Le jour **où** tu arrives…).',
          'Verrouillons les paires 3 et 4 ! **3) son ou sont** : **son** est un déterminant possessif placé devant un nom. Remplacez-le par **mon** (*Il prend **son** manteau → Il prend **mon** manteau* ✓). **sont** est le verbe *être* au pluriel (*ils/elles sont*). Remplacez-le par **étaient** (*Ils **sont** prêts → Ils **étaient** prêts* ✓) ! **4) ou ou où** : **ou** marque un choix. Remplacez-le par **ou bien** (*Thé **ou** café ? → Thé **ou bien** café ?* ✓). **où** indique un **lieu ou un moment** (*Où* vas-tu ? *Le jour où*…).',
        ),
        {
          table: {
            head: [b('Word', 'Mot'), b('Role', 'Nature'), b('2-second swap', 'Test rapide')],
            rows: [
              ['son', 'Possessive determiner (noun follows)', 'Replace with mon / ton ✓'],
              ['sont', 'Verb être (3rd person plural)', 'Replace with étaient ✓'],
              ['ou', 'Conjunction of choice ("or")', 'Replace with ou bien ✓'],
              ['où', 'Place / time ("where / when")', 'ou bien fails ✗ → write où'],
            ],
          },
          ex: [
            ['Ses amis sont déjà arrivés au café où il travaille.', b('His friends have already arrived at the café where he works.', 'étaient déjà arrivés (sont) ; le café ou bien il travaille ✗ (où).')],
            ['Tu préfères son appartement ou sa maison ?', b('Do you prefer his flat or his house?', 'mon appartement (son) ; ou bien sa maison (ou).')],
          ],
        },
      ),
      trap(
        b('Careful with « le jour où… » and « son » before feminine vowels!', 'Attention à « le jour où… » et à « son » devant voyelle !'),
        b(
          'Two A2 surprises: 1) **où** does not mean only *where*—it also translates *when* after time words like **le jour où**, **l’année où**, **au moment où**! Never write *le jour ou*! 2) Remember that **son** also goes before feminine nouns starting with a vowel or silent *h*: **son école**, **son amie**, **son histoire** (test: *mon école* ✓). Bonus noun: **un son** ("a sound") uses the same spelling, tested with *un bruit*!',
          'Deux pièges A2 à connaître : 1) **où** ne sert pas que pour le lieu — il exprime aussi le temps après **le jour où**, **l’année où**, **au moment où** ! 2) **son** s’emploie aussi devant un nom féminin commençant par voyelle ou h muet : **son école**, **son amie**, **son histoire** (test : *mon école* ✓).',
        ),
      ),
      flash(
        b('Quick swap check: son/sont & ou/où', 'Test éclair : son/sont et ou/où'),
        [
          ['son train / son amie', b('Swap: mon train / mon amie (possessive)', 'Test : mon train / mon amie')],
          ['ils sont partis', b('Swap: ils étaient partis (plural verb)', 'Test : ils étaient partis')],
          ['bleu ou rouge', b('Swap: bleu ou bien rouge (choice)', 'Test : bleu ou bien rouge')],
          ['Où est la gare ?', b('Place question → always où', 'Question de lieu → toujours où')],
          ['l’été où nous sommes allés…', b('Time expression → always où', 'Moment / temps → toujours où')],
        ],
      ),
      mc(
        P.spelling,
        [
          'Les clés sont dans son sac, ou bien sur la table où tu dînes.',
          'Les clés son dans sont sac, où bien sur la table ou tu dînes.',
          'Les clés sont dans son sac, où bien sur la table ou tu dînes.',
          'Les clés son dans son sac, ou bien sur la table où tu dînes.',
        ],
        {
          explain: b('étaient (sont), mon sac (son), ou bien (ou), place where you dine (où).', 'étaient (sont), mon sac (son), ou bien (ou), lieu où tu dînes (où).'),
        },
      ),
      mc(
        b('Which sentence uses « où » correctly for a moment in time?', 'Quelle phrase emploie correctement « où » pour indiquer un moment ?'),
        [
          'Je me souviens très bien du jour où nous avons visité Lyon.',
          'Je me souviens très bien du jour ou nous avons visité Lyon.',
          'Je pars samedi où dimanche pour visiter Lyon.',
          'Tu préfères Lyon où Marseille pour tes vacances ?',
        ],
        {
          explain: b('le jour où refers to time (never a choice), while samedi ou dimanche and Lyon ou Marseille express choice (ou bien).', 'le jour où exprime le temps (toujours où), alors que samedi ou dimanche et Lyon ou Marseille expriment un choix (ou bien).'),
        },
      ),
      sort(
        b('Sort each sentence into the matching word.', 'Classez chaque phrase selon le mot qui convient.'),
        [b('son (→ mon)', 'son (→ mon)'), b('sont (→ étaient)', 'sont (→ étaient)'), b('ou (→ ou bien)', 'ou (→ ou bien)'), b('où (lieu / temps)', 'où (lieu / temps)')],
        [
          ['Il cherche ___ passeport.', 0],
          ['Elle aime ___ nouveau travail.', 0],
          ['Mes parents ___ à la maison.', 1],
          ['Ces exercices ___ faciles.', 1],
          ['Tu prends le bus ___ le train ?', 2],
          ['Tu viens aujourd’hui ___ demain ?', 2],
          ['Voici la rue ___ j’habite.', 3],
          ['C’est l’année ___ il a déménagé.', 3],
        ],
      ),
      gap(
        P.complete,
        'Mes cousins ___ partis dans le village ___ habite ___ oncle, en train ___ en voiture.',
        [['sont'], ['où'], ['son'], ['ou']],
        {
          choices: [
            ['sont', 'son'],
            ['où', 'ou'],
            ['son', 'sont'],
            ['ou', 'où'],
          ],
          strict: true,
          explain: b('étaient partis (sont), village where (où), mon oncle (son), train ou bien voiture (ou).', 'étaient partis (sont), village où (lieu), mon oncle (son), train ou bien voiture (ou).'),
        },
      ),
      ord(
        P.order,
        'Où sont son billet de train et son passeport rouge ?',
        {
          tr: b('Where are his train ticket and his red passport?', 'Où sont son billet de train et son passeport rouge ?'),
          extra: ['ou', 'est'],
          explain: b('Place question (où) + plural verb (étaient → sont) + two possessives (mon → son).', 'Lieu (où) + verbe pluriel (étaient → sont) + deux possessifs (mon → son).'),
        },
      ),
    ],
    [
      b('Swap son with mon (possessive), and sont with étaient (verb être plural).', 'Remplacez son par mon (possessif) et sont par étaient (verbe être pluriel).'),
      b('Swap ou with ou bien for choices; write où for places and time expressions (le jour où).', 'Remplacez ou par ou bien pour un choix ; écrivez où pour le lieu ou le temps (le jour où).'),
      b('Remember son also precedes feminine nouns beginning with a vowel (son amie, son école).', 'N’oubliez pas que son s’emploie aussi devant un nom féminin à voyelle (son amie, son école).'),
    ],
    [
      ['son (→ mon)', b('his / her / its', 'déterminant possessif (test : mon)')],
      ['sont (→ étaient)', b('they are (plural être)', 'verbe être pluriel (test : étaient)')],
      ['ou (→ ou bien)', b('or (choice)', 'choix (test : ou bien)')],
      ['où (lieu / temps)', b('where / when', 'lieu ou moment (le jour où)')],
    ],
  ),

  lesson(
    C,
    3,
    ['four-homophone-pairs-drill', 'revision-des-quatre-paires-homophones'],
    b('Mastering all four pairs before you hit send', 'Maîtriser les quatre paires avant d’envoyer'),
    b('Combine a/à, et/est, son/sont, and ou/où naturally in everyday emails, messages, and short stories.', 'Combiner a/à, et/est, son/sont et ou/où sans aucune hésitation dans vos courriels, messages et récits.'),
    [
      b('Proofread mixed sentences rapidly using the four swap tests (avait, était/et puis, mon/étaient, ou bien)', 'Relire rapidement des phrases mixtes grâce aux quatre tests de remplacement'),
      b('Catch subtle multi-homophone traps in a single clause (e.g. son frère est à Lyon et a…)', 'Éviter les confusions quand plusieurs homophones se suivent dans une même phrase'),
      b('Write a clean, error-free A2 message putting all four pairs to work', 'Rédiger un message A2 sans faute mobilisant les quatre paires d’homophones'),
    ],
    13,
    [
      card(
        b('Your 4-test cheat sheet for daily messages', 'Votre fiche réflexe en quatre tests avant envoi'),
        b(
          'Real French sentences pack several homophones side by side: *« **Son** train **est** **à** quai **et** ses amis **sont** déjà là, **à** l’heure **où** il **a** appelé ! »* Read each tiny word with its partner test: **1) a / à** → *avait ?* **2) est / et** → *était / et puis ?* **3) sont / son** → *étaient / mon ?* **4) ou / où** → *ou bien ?* Five seconds of checking eliminates 80 % of everyday French typos.',
          'Dans la vie courante, plusieurs homophones se suivent souvent dans la même phrase : *« **Son** train **est** **à** quai **et** ses amis **sont** déjà là, **à** l’heure **où** il **a** appelé ! »* Appliquez les quatre tests d’un coup d’œil : **1) a / à** → *avait ?* **2) est / et** → *était / et puis ?* **3) sont / son** → *étaient / mon ?* **4) ou / où** → *ou bien ?* Cinq secondes suffisent !',
        ),
        {
          table: {
            head: [b('Pair', 'Paire'), b('Verb / Choice / Possessive', 'Test positif'), b('Other twin', 'Autre mot')],
            rows: [
              ['a / à', 'a = avait', 'à (preposition)'],
              ['est / et', 'est = était', 'et = et puis'],
              ['sont / son', 'sont = étaient', 'son = mon'],
              ['ou / où', 'ou = ou bien', 'où = lieu / temps'],
            ],
          },
          ex: [
            ['Julie a laissé son parapluie à la maison et elle est trempée.', b('Julie left her umbrella at home and she is soaked.', 'avait laissé (a) / mon parapluie (son) / à la maison (à) / et puis (et) / était trempée (est).')],
            ['Où sont passés Marc et son frère ? Au cinéma ou au parc ?', b('Where did Marc and his brother go? To the cinema or the park?', 'lieu (où) / étaient (sont) / et puis (et) / mon frère (son) / ou bien (ou).')],
          ],
        },
      ),
      tip(
        b('Read slowly word by word—never skim!', 'Relisez mot par mot, sans sauter les petits mots !'),
        b(
          'Your brain reads for **meaning**, so when skimming fast you easily skip right over *à* written as *a* or *sont* written as *son*. When proofreading an important email, touch each 1-to-4-letter word mentally with its swap: *avait / était / étaient / mon / ou bien / et puis*.',
          'En lecture rapide, le cerveau devine le sens et saute les fautes sur les petits mots ! Lors de la relecture d’un courriel, pointez mentalement chaque mot de 1 à 4 lettres avec son test : *avait / était / étaient / mon / ou bien / et puis*.',
        ),
      ),
      mc(
        P.spelling,
        [
          'Nadia est à la gare et son frère a oublié où sont les billets.',
          'Nadia et a la gare est sont frère à oublié ou son les billets.',
          'Nadia est a la gare et sont frère a oublié où sont les billets.',
          'Nadia est à la gare et son frère à oublié ou sont les billets.',
        ],
        {
          explain: b('était à la gare (est, à) + et puis (et) + mon frère (son) + avait oublié (a) + place where (où) + étaient (sont).', 'était (est), à la gare (à), et puis (et), mon frère (son), avait oublié (a), lieu (où), étaient (sont).'),
        },
      ),
      mc(
        b('Which sentence contains ONE homophone mistake?', 'Quelle phrase contient UNE erreur d’homophone ?'),
        [
          'Tu préfères venir mardi où mercredi à la réunion ?',
          'Le bureau où nous travaillons est calme et clair.',
          'Mon père a posé son manteau sur la chaise.',
          'Les valises sont prêtes et le taxi est déjà en bas.',
        ],
        {
          explain: b('mardi ou mercredi offers a choice (ou bien), so it must be ou without an accent!', 'mardi ou mercredi exprime un choix (ou bien), donc ou s’écrit sans accent !'),
        },
      ),
      pairs(
        P.match,
        [
          ['Il ___ très heureux. (était)', 'est'],
          ['Il ___ deux chats. (avait)', 'a'],
          ['Ils ___ en retard. (étaient)', 'sont'],
          ['C’est ___ livre. (mon)', 'son'],
          ['Thé ___ café ? (ou bien)', 'ou'],
        ],
        true,
      ),
      gap(
        P.complete,
        'Samedi, Marc ___ allé ___ la plage avec ___ cousin : ils ___ nagé ___ pris le soleil ___ la mer est chaude.',
        [['est'], ['à'], ['son'], ['ont'], ['et'], ['où']],
        {
          choices: [
            ['est', 'et', 'a'],
            ['à', 'a', 'as'],
            ['son', 'sont', 'on'],
            ['ont', 'on', 'sont'],
            ['et', 'est', 'es'],
            ['où', 'ou', 'a'],
          ],
          strict: true,
          explain: b('était allé (est), à la plage (à), mon cousin (son), ils avaient nagé (ont), et puis pris (et), place where the sea is warm (où).', 'était allé (est), à la plage (à), mon cousin (son), avaient nagé (ont), et puis (et), lieu (où).'),
        },
      ),
      dlg(
        b('Proofreading a weekend invitation before sending', 'Relire une invitation de week-end avant de l’envoyer'),
        b('Samir and Claire review a short message inviting friends to a picnic.', 'Samir et Claire corrigent une invitation avant de la poster dans le groupe.'),
        [['Samir', 'm'], ['Claire', 'f']],
        [
          [0, 'Claire, relis ma phrase s’il te plaît : « On se retrouve au parc ou Léo à laissé sont vélo ? »', b('Claire, check my line please: “Shall we meet at the park ou Léo à left sont bike?”', 'Claire, peux-tu vérifier : « au parc ou Léo à laissé sont vélo » ?')],
          [1, {
            options: [
              'Trois petites corrections : le parc où (lieu), Léo a laissé (avait laissé), et son vélo (mon vélo) !',
              'Deux corrections : le parc ou reste sans accent, et sont vélo reste avec t.',
              'Une seule correction : il faut écrire « à laissé » avec un accent.',
            ],
            explain: b('place → où; avait laissé → a; mon vélo → son.', 'lieu → où ; avait laissé → a ; mon vélo → son.'),
          }],
          [0, 'Ah oui ! Et la suite : « Il est grand et calme : apportez du jus ou de l’eau, les tables sont prêtes ! »', b('Oh yes! And the next line: “It is big and quiet: bring juice or water, the tables are ready!”', 'Et la suite : « Il est grand et calme : apportez du jus ou de l’eau, les tables sont prêtes ! »')],
          [1, {
            options: [
              'Là tout est parfait : était (est), et puis (et), ou bien (ou) et étaient (sont) !',
              'Il faut écrire « où » devant « de l’eau » et « son » pour « les tables ».',
              'Il faut remplacer « est » par « a » et « et » par « à ».',
            ],
            explain: b('Every single test passes in the second sentence!', 'Tous les tests fonctionnent parfaitement dans la seconde phrase !'),
          }],
          [0, 'Super, j’envoie tout de suite !', b('Great, sending it right away!', 'Super, j’envoie tout de suite !')],
        ],
      ),
      write(
        b('Write a polished A2 invitation or weekend recap using all 8 homophones', 'Rédiger une invitation ou un récit A2 avec les 8 homophones'),
        b('Write a 30–50 word message to friends about a trip or picnic. Use at least one example of every target word correctly: a, à, et, est, son, sont, ou, où.', 'Rédigez un message de 30 à 50 mots à des amis sur une sortie ou un pique-nique. Employez correctement au moins une fois chacun des huit mots : a, à, et, est, son, sont, ou, où.'),
        30,
        50,
        [
          b('Use a / à and et / est accurately (checked with avait, était, et puis)', 'Utiliser sans faute a / à et et / est (tests avait, était, et puis)'),
          b('Use son / sont and ou / où accurately (checked with mon, étaient, ou bien)', 'Utiliser sans faute son / sont et ou / où (tests mon, étaient, ou bien)'),
          b('Keep the message natural, friendly, and clear at A2 level', 'Garder un ton naturel, clair et adapté au niveau A2'),
        ],
        'Salut ! Samedi, Paul a trouvé un petit café tranquille où ses amis sont déjà venus. Le jardin est calme et lumineux ! Tu viens à vélo ou en bus ? Paul apporte son jeu de cartes et de la limonade.',
      ),
    ],
    [
      b('Four pairs, four 2-second tests: a (avait) vs à; est (était) vs et (et puis).', 'Quatre tests express : a (avait) / à ; est (était) / et (et puis).'),
      b('son (mon) vs sont (étaient); ou (ou bien) vs où (place or time).', 'son (mon) / sont (étaient) ; ou (ou bien) / où (lieu ou temps).'),
      b('Always pause 5 seconds to check every 1–4 letter homophone before hitting send.', 'Prenez cinq secondes pour vérifier chaque petit homophone avant d’envoyer votre message.'),
    ],
    [
      ['avoir → a', b('test with avait', 'test avec avait')],
      ['être → est / sont', b('test with était / étaient', 'tests avec était / étaient')],
      ['où (lieu / temps)', b('place or time (never ou bien)', 'lieu ou temps (jamais ou bien)')],
      ['et / ou', b('conjunctions: et puis / ou bien', 'conjonctions : et puis / ou bien')],
    ],
  ),
];

export default lessons;
