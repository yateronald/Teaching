import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dlg, flash, gap, lesson, mc, ord, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Accents on e and the tiny hook under ç change both sound and meaning in French. Build rock-solid A1 spelling reflexes: separate é from è by syllable sound, drop accents automatically before double consonants, and add ç only where c needs softening before a, o, or u.',
    'Les accents sur le e et la cédille sous le ç transforment à la fois le son et le sens. Acquérez dès le niveau A1 des réflexes infaillibles : distinguer é et è par la syllabe, supprimer l’accent devant consonne double et placer ç uniquement devant a, o ou u.',
  ),
  outcomes: [
    b('Choose accurately between closed é (café, école), open è (frère, très), and ê (fête, fenêtre)', 'Choisir justement entre é fermé (café, école), è ouvert (frère, très) et ê (fête, fenêtre)'),
    b('Drop accents automatically before double consonants (elle, terre, adresse) and x (exercice)', 'Supprimer automatiquement l’accent devant consonne double (elle, terre, adresse) et x (exercice)'),
    b('Know when c already sounds [s] (ici, merci) and when it requires ç (ça, garçon, français)', 'Savoir quand c sonne déjà [s] (ici, merci) et quand il exige ç (ça, garçon, français)'),
    b('Conjugate -cer verbs like commencer cleanly with nous commençons', 'Conjuguer sans faute les verbes en -cer comme commencer avec nous commençons'),
  ],
};

const C = 'sp2-accents-cedilla';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['acute-vs-grave-e-reflexes', 'reflexes-accent-aigu-et-grave'],
    b('Acute é, grave è & circumflex ê reflexes', 'Réflexes é aigu, è grave et ê circonflexe'),
    b('Hear the difference between closed [e] (é) and open [ɛ] (è) and learn the syllable clue that tells you which accent to write.', 'Distinguer le son fermé [e] (é) du son ouvert [ɛ] (è) et utiliser l’indice de la syllabe suivante.'),
    [
      b('Recognise the closed sound [e] of é in A1 basics (café, école, vélo, télé, été)', 'Reconnaître le son fermé [e] de é dans les mots A1 courants (café, école, vélo, été)'),
      b('Use è before a silent final syllable (père, mère, frère, crème) and final -s (très, après)', 'Écrire è devant une syllabe finale muette (père, mère, frère) et devant -s final (très, après)'),
      b('Spot core A1 ê words (être, fête, tête, fenêtre, forêt)', 'Mémoriser les mots A1 essentiels avec ê (être, fête, tête, fenêtre, forêt)'),
    ],
    13,
    [
      card(
        b('é points up [e]; è opens wide [ɛ]', 'é ferme le son [e] ; è ouvre le son [ɛ]'),
        b(
          'In French, an accent on **e** is never decoration—it tells your mouth how to open! **1) Accent aigu (é)** points up to the right and gives a bright, **closed [e]** sound: *caf**é**, **é**cole, v**é**lo, t**é**l**é**, **é**t**é**, cin**é**ma*. **2) Accent grave (è)** opens the mouth wide for **[ɛ]**, almost always before a **silent -e syllable** (*fr**è**re, m**è**re, p**è**re, cr**è**me, pi**è**ce, **é**l**è**ve*) or before a **final -s** (*tr**è**s, apr**è**s, pr**è**s*). **3) Accent circonflexe (ê)** wears a little hat in A1 staples like ***ê**tre, f**ê**te, t**ê**te, fen**ê**tre, for**ê**t*.',
          'En français, l’accent sur le **e** guide votre prononciation ! **1) L’accent aigu (é)** monte vers la droite et donne un son **fermé [e]** : *caf**é**, **é**cole, v**é**lo, t**é**l**é**, **é**t**é**, cin**é**ma*. **2) L’accent grave (è)** ouvre le son **[ɛ]**, presque toujours devant une **syllabe à e muet** (*fr**è**re, m**è**re, p**è**re, cr**è**me, pi**è**ce, **é**l**è**ve*) ou devant un **-s final** (*tr**è**s, apr**è**s, pr**è**s*). **3) L’accent circonflexe (ê)** coiffe des mots clés : ***ê**tre, f**ê**te, t**ê**te, fen**ê**tre, for**ê**t*.',
        ),
        {
          table: {
            head: [b('Accent', 'Accent'), b('Sound & rule', 'Son et repère'), b('A1 examples', 'Exemples A1')],
            rows: [
              ['é (aigu)', 'Closed [e], next syllable is sounded', 'café, école, vélo, répéter'],
              ['è (grave)', 'Open [ɛ], before silent -e or final -s', 'mère, frère, crème, très, après'],
              ['ê (circonflexe)', 'Often marks an old lost s', 'être, fête, tête, fenêtre, forêt'],
            ],
          },
          ex: [
            ['Mon frère préfère le café et la crème.', b('My brother prefers coffee and cream.', 'frère, crème et préfère prennent è devant la finale muette ; café prend é.')],
            ['Après l’école, nous ouvrons la fenêtre.', b('After school, we open the window.', 'après (-s) = è ; école = é ; fenêtre = ê.')],
          ],
        },
      ),
      tip(
        b('Look at « élève »: both accents in one word!', 'Regardez « élève » : les deux accents dans un seul mot !'),
        b(
          'The word **élève** proves the whole rule in 5 letters: the first **é** is followed by a **sounded** syllable (*-lè-*), so it takes **é**! The second **è** is followed by a **silent** ending (*-ve*), so it opens into **è**! Same magic in **répète** and **préfère**.',
          'Le mot **élève** résume toute la règle : le premier **é** précède une syllabe **sonore** (*-lè-*), il prend **é**. Le second **è** précède une finale **muette** (*-ve*), il s’ouvre en **è** ! Même logique dans **répète** et **préfère**.',
        ),
      ),
      flash(
        b('Everyday é, è, and ê words', 'Mots quotidiens avec é, è et ê'),
        [
          ['le café / l’école', b('Closed [e] — acute accent é', 'Son fermé [e] : accent aigu é')],
          ['mon frère / ma mère', b('Open [ɛ] before silent -e — grave accent è', 'Son ouvert [ɛ] devant e muet : è')],
          ['très / après', b('Open [ɛ] before final -s — grave accent è', 'Son ouvert [ɛ] devant -s final : è')],
          ['un élève', b('First é (sounded next syllable), second è (silent -ve)', 'Premier é (syllabe sonore), second è (finale muette)')],
          ['la fête / la fenêtre', b('Circumflex ê (remember festival / fenestration)', 'Accent circonflexe ê (ancien s)')],
        ],
      ),
      mc(
        P.spelling,
        [
          'Après l’école, mon frère achète un café.',
          'Aprés l’ècole, mon frére achète un cafè.',
          'Après l’école, mon frére achéte un café.',
          'Aprés l’école, mon frère achète un café.',
        ],
        {
          explain: b('après (-s) and frère / achète (silent ending) take è; école and café take closed é.', 'après (-s), frère et achète prennent è ; école et café prennent é.'),
        },
      ),
      mc(
        b('Why does the verb « préférer » have é in « nous préférons », yet è in « je préfère »?', 'Pourquoi écrit-on « nous préférons » avec é mais « je préfère » avec è ?'),
        [
          'Because -ons is sounded (keeping é), while silent -e forces the vowel before it to open into è',
          'Because plural verbs never use the grave accent è',
          'Because je always takes a grave accent on every vowel',
          'Because -r- turns into a double consonant with je',
        ],
        {
          explain: b('Sounded endings (-ons, -ez, -er) keep é; silent endings (-e, -es, -ent) switch it to è.', 'Une terminaison sonore (-ons, -ez, -er) garde é ; une terminaison muette (-e, -es, -ent) appelle è.'),
        },
      ),
      sort(
        b('Sort each word by the missing accent: é, è, or ê.', 'Classez chaque mot selon l’accent qui manque : é, è ou ê.'),
        [b('Needs é (acute)', 'Prend é (aigu)'), b('Needs è (grave)', 'Prend è (grave)'), b('Needs ê (circumflex)', 'Prend ê (circonflexe)')],
        [
          ['v…lo (vélo)', 0],
          ['cin…ma (cinéma)', 0],
          ['…t… (été)', 0],
          ['m…re (mère)', 1],
          ['apr…s (après)', 1],
          ['tr…s (très)', 1],
          ['f…te (fête)', 2],
          ['fen…tre (fenêtre)', 2],
        ],
      ),
      gap(
        P.complete,
        'L’___l___ve boit un caf___ avec sa m___re pr___s de la fen___tre.',
        [['é'], ['è'], ['é'], ['è'], ['è'], ['ê']],
        {
          choices: [
            ['é', 'è', 'ê'],
            ['è', 'é', 'e'],
            ['é', 'è', 'e'],
            ['è', 'é', 'ê'],
            ['è', 'é', 'e'],
            ['ê', 'é', 'è'],
          ],
          strict: true,
          explain: b('élève (é + è), café (é), mère (è), près (è), fenêtre (ê).', 'élève (é puis è), café (é), mère (è), près (è), fenêtre (ê).'),
        },
      ),
      ord(
        P.order,
        'Mon frère préfère regarder la télé après la fête.',
        {
          tr: b('My brother prefers watching TV after the party.', 'Mon frère préfère regarder la télé après la fête.'),
          extra: ['frére'],
          explain: b('Notice all four accented words: frère (è), préfère (é/è), télé (é), après (è), fête (ê).', 'Vérifiez chaque accent : frère, préfère, télé, après, fête.'),
        },
      ),
    ],
    [
      b('é gives a closed [e] sound before a sounded syllable (café, école, vélo, répéter).', 'é donne un son fermé [e] devant une syllabe prononcée (café, école, vélo).'),
      b('è gives an open [ɛ] sound before a silent -e syllable (mère, frère, crème) or final -s (très, après).', 'è donne un son ouvert [ɛ] devant une finale muette (mère, frère, crème) ou -s final (très, après).'),
      b('Learn core A1 ê words early: être, fête, tête, fenêtre, forêt.', 'Retenez tôt les mots fréquents avec ê : être, fête, tête, fenêtre, forêt.'),
    ],
    [
      ['un élève', b('pupil / student (é then è)', 'élève (é puis è)')],
      ['après / très', b('after / very (grave è before -s)', 'après / très (accent grave devant -s)')],
      ['une fête', b('party / celebration (ê)', 'fête (accent circonflexe)')],
      ['une fenêtre', b('window (ê)', 'fenêtre (accent circonflexe)')],
    ],
  ),

  lesson(
    C,
    2,
    ['dropping-accents-double-consonants', 'pas-d-accent-avant-consonne-double'],
    b('No accent before double consonants or x', 'Pas d’accent devant consonne double ou x'),
    b('Avoid the #1 beginner accent mistake: never put é or è on an e followed by ll, tt, rr, ss, ff, or x.', 'Éviter l’erreur la plus fréquente au niveau A1 : ne jamais mettre d’accent sur e devant ll, tt, rr, ss, ff ou x.'),
    [
      b('Drop accents automatically before double consonants (elle, belle, terre, lettre, adresse, dessert)', 'Supprimer automatiquement l’accent devant consonne double (elle, belle, terre, lettre, adresse)'),
      b('Keep e plain before x (exercice, exemple, examen) and in closed final syllables (mer, sel, avec)', 'Laisser le e sans accent devant x (exercice, exemple, examen) et en syllabe fermée (mer, sel, avec)'),
      b('Contrast single consonant (élève, mère) with double consonant (elle, terre) cleanly', 'Opposer nettement consonne simple (élève, mère) et consonne double (elle, terre)'),
    ],
    13,
    [
      card(
        b('Two consonants already do the accent’s job!', 'Deux consonnes font déjà le travail de l’accent !'),
        b(
          'Why do **belle**, **terre**, **lettre**, and **adresse** sound exactly like **[ɛ]** (**mère**, **très**) yet carry **no accent at all**? Because in French spelling, **two identical consonants** (**ll, rr, tt, ss, ff, nn**) or the letter **x** automatically open the **e** before them! That means you **never** write an accent in: **elle, belle, terre, verre, lettre, adresse, dessert, message, effort, erreur, exercice, exemple, examen**. Plain **e** already sounds open!',
          'Pourquoi **belle**, **terre**, **lettre** et **adresse** se prononcent-ils exactement comme **[ɛ]** (**mère**, **très**) sans porter **aucun accent** ? Parce qu’en français, **deux consonnes doubles** (**ll, rr, tt, ss, ff, nn**) ou la lettre **x** ouvrent automatiquement le **e** qui les précède ! N’ajoutez donc **jamais** d’accent dans : **elle, belle, terre, verre, lettre, adresse, dessert, message, effort, erreur, exercice, exemple, examen**.',
        ),
        {
          table: {
            head: [b('1 consonant → Accent', '1 consonne → Accent'), b('2 consonants / x → Plain e', '2 consonnes / x → e sans accent')],
            rows: [
              ['mère, frère (single r)', 'terre, verre, erreur (rr)'],
              ['élève, lève (single l/v)', 'elle, belle, appelle (ll)'],
              ['achète, complète (single t)', 'lettre, lunettes, chaussettes (tt)'],
              ['très, après (final -s)', 'adresse, dessert, message (ss)'],
              ['école, écrire (single c)', 'effort, exercice, exemple, examen'],
            ],
          },
          ex: [
            ['Elle écrit une belle lettre sans erreur à son adresse.', b('She writes a nice letter without mistakes to her address.', 'elle, belle, lettre, erreur, adresse : zéro accent !')],
            ['Cet exercice et cet exemple sont faciles.', b('This exercise and this example are easy.', 'Devant x, jamais d’accent : exercice, exemple, examen.')],
          ],
        },
      ),
      trap(
        b('Check closed final syllables: mer, sel, avec, chef!', 'Vérifiez aussi la syllabe finale fermée : mer, sel, avec, chef !'),
        b(
          'Not only double consonants and **x** remove the accent: when **e** is trapped inside a **closed final syllable** before a sounded consonant (**la mer, l’hiver, le sel, le chef, avec, un hôtel, un billet**), it ALSO takes **zero accent**! Compare **café** (ends on vowel sound → **é**) with **avec** or **la mer** (closed by c/r → plain **e**).',
          'Devant une consonne finale prononcée aussi (**la mer, l’hiver, le sel, le chef, avec, un hôtel**), la syllabe est fermée : le **e** reste **sans accent** ! Comparez **café** (syllabe ouverte → **é**) et **avec / mer** (syllabe fermée → **e** nu).',
        ),
      ),
      flash(
        b('Zero-accent double-consonant words', 'Mots sans accent devant consonne double'),
        [
          ['elle / belle / nouvelle', b('ll → plain e (no accent)', 'll → e sans accent')],
          ['terre / verre / erreur', b('rr → plain e (no accent)', 'rr → e sans accent')],
          ['lettre / lunettes', b('tt → plain e (no accent)', 'tt → e sans accent')],
          ['adresse / dessert / message', b('ss → plain e (no accent)', 'ss → e sans accent')],
          ['exercice / exemple / examen', b('x → plain e (no accent)', 'x → e sans accent')],
          ['mer / sel / avec / chef', b('Closed final syllable → plain e', 'Syllabe finale fermée → e sans accent')],
        ],
      ),
      mc(
        P.spelling,
        [
          'Elle commande un dessert après cet exercice.',
          'Èlle commande un déssèrt après cet éxercice.',
          'Elle commande un déssert après cet exercice.',
          'Elle commande un déssèrt après cet éxercice.',
        ],
        {
          explain: b('elle (ll), dessert (ss), and exercice (x) all take plain e with no accent.', 'elle (ll), dessert (ss) et exercice (x) refusent tout accent ; seul après prend è.'),
        },
      ),
      mc(
        b('Compare « j’achète » with « je m’appelle ». Why does one take è while the other has no accent?', 'Comparez « j’achète » et « je m’appelle ». Pourquoi l’un prend-il è et l’autre aucun accent ?'),
        [
          'achète has a single t (requiring è), whereas appelle doubles the l (opening the e with no accent)',
          'achète is a masculine noun, whereas appelle is plural',
          'appeler is an irregular verb ending in -ir',
          'French never puts accents on reflexive verbs',
        ],
        {
          explain: b('Single consonant before silent -e → è (j’achète); double consonant before silent -e → plain e (je m’appelle).', 'Consonne simple devant e muet → è (j’achète) ; consonne double → e nu (je m’appelle).'),
        },
      ),
      sort(
        b('Sort each word into Plain e (no accent) or Accented (é or è).', 'Classez chaque mot : e sans accent ou e avec accent (é / è).'),
        [b('Plain e (no accent)', 'e sans accent'), b('Accented (é or è)', 'Avec accent (é ou è)')],
        [
          ['…lle (elle)', 0],
          ['t…rre (terre)', 0],
          ['adr…sse (adresse)', 0],
          ['…xemple (exemple)', 0],
          ['d…ssert (dessert)', 0],
          ['m…re (mère)', 1],
          ['…cole (école)', 1],
          ['r…p…ter (répéter)', 1],
        ],
      ),
      gap(
        P.complete,
        'Ch___re amie, j’ai reçu ta l___ttre et ton m___ssage pour mon ___xamen : j’___sp___re te voir bient___t.',
        [['è'], ['e'], ['e'], ['e'], ['e'], ['è'], ['ô']],
        {
          choices: [
            ['è', 'é', 'e'],
            ['e', 'è', 'é'],
            ['e', 'é', 'è'],
            ['e', 'é', 'è'],
            ['e', 'é', 'è'],
            ['è', 'é', 'e'],
            ['ô', 'o', 'ö'],
          ],
          strict: true,
          explain: b('chère (single r → è); lettre, message, examen, espère (before s + p or double consonants/x → plain e!); espère (è); bientôt (ô).', 'chère (è) ; lettre, message, examen, espère (pas d’accent sur le premier e devant sp) ; espère (è) ; bientôt (ô).'),
        },
      ),
      ord(
        P.order,
        'Elle boit un verre d’eau à la mer avec son frère.',
        {
          tr: b('She drinks a glass of water at the sea with her brother.', 'Elle boit un verre d’eau à la mer avec son frère.'),
          extra: ['vèrre'],
          explain: b('elle, verre, mer, avec all take plain e; only frère has single r + silent e so it takes è.', 'elle, verre, mer, avec restent sans accent ; seul frère prend è.'),
        },
      ),
    ],
    [
      b('Never write an accent on e before double consonants (elle, belle, terre, lettre, adresse, dessert, erreur).', 'Jamais d’accent sur e devant consonne double (elle, belle, terre, lettre, adresse, dessert, erreur).'),
      b('Never write an accent on e before x (exercice, exemple, examen) or in closed final syllables (mer, sel, avec).', 'Jamais d’accent devant x (exercice, exemple, examen) ni en syllabe finale fermée (mer, sel, avec).'),
      b('Double consonants replace the grave accent: compare j’achète (1 t → è) with je m’appelle (2 l → plain e).', 'La consonne double remplace l’accent grave : j’achète (1 t → è) face à je m’appelle (2 l → e nu).'),
    ],
    [
      ['une adresse', b('address (double s, no accent)', 'adresse (double s, sans accent)')],
      ['une erreur', b('mistake (double r, no accent)', 'erreur (double r, sans accent)')],
      ['un dessert', b('dessert (double s, no accent)', 'dessert (double s, sans accent)')],
      ['un exercice', b('exercise (before x, no accent)', 'exercice (devant x, sans accent)')],
      ['une lettre', b('letter (double t, no accent)', 'lettre (double t, sans accent)')],
    ],
  ),

  lesson(
    C,
    3,
    ['when-c-needs-cedilla', 'quand-ecrire-c-ou-cedille'],
    b('When c needs a cedilla (ç)', 'Quand écrire c ou cédille (ç)'),
    b('Learn the two-second vowel check that tells you immediately whether French requires plain c or ç.', 'Maîtriser la règle des voyelles qui indique en deux secondes s’il faut écrire c ou ç.'),
    [
      b('Keep plain c before e, i, and y where c already sounds [s] (ici, merci, cinéma, facile)', 'Garder c simple devant e, i et y où il sonne déjà [s] (ici, merci, cinéma, facile)'),
      b('Add the cedilla ç strictly before a, o, and u to get the [s] sound (ça, français, garçon, reçu)', 'Ajouter ç uniquement devant a, o et u pour obtenir le son [s] (ça, français, garçon, reçu)'),
      b('Conjugate -cer verbs like commencer properly with nous commençons', 'Conjuguer sans erreur les verbes en -cer comme commencer avec nous commençons'),
    ],
    13,
    [
      card(
        b('The vowel check: e/i/y vs a/o/u', 'Le test de la voyelle : e/i/y contre a/o/u'),
        b(
          'In French, **c** changes sound according to the vowel right after it: **1) Before e, i, or y**, plain **c** ALREADY sounds **[s]**: *mer**ci**, i**ci**, **ci**néma, fa**ci**le, **ce**la, bi**cy**clette*. So you **NEVER** write *ç* before *e, i, y* (*merçi* ✗)! **2) Before a, o, or u**, plain **c** sounds hard **[k]** (*café, école, cube*). To keep the soft **[s]** sound before **a, o, u**, put a tiny hook under it—the cedilla **ç**: ***ça**, **fran**ç**ais**, gar**ç**on, le**ç**on, gla**ç**on, re**ç**u*.',
          'En français, la lettre **c** change de son selon la voyelle qui suit : **1) Devant e, i ou y**, le **c** nu sonne **déjà [s]** : *mer**ci**, i**ci**, **ci**néma, fa**ci**le, **ce**la, bi**cy**clette*. On ne met donc **JAMAIS** de cédille devant *e, i, y* (*merçi* ✗) ! **2) Devant a, o ou u**, le **c** sonne dur **[k]** (*café, école, cube*). Pour garder le son doux **[s]** devant **a, o, u**, ajoutez la cédille **ç** : ***ça**, **fran**ç**ais**, gar**ç**on, le**ç**on, gla**ç**on, re**ç**u*.',
        ),
        {
          table: {
            head: [b('Following vowel', 'Voyelle suivante'), b('Plain c sound', 'Son du c nu'), b('How to write [s]', 'Pour écrire [s]')],
            rows: [
              ['e, i, y', 'Already [s]!', 'Always plain c: merci, ici, facile, ce'],
              ['a', 'Hard [k] (café, carte)', 'Use ç: ça, français, ça va'],
              ['o', 'Hard [k] (école, chocolat)', 'Use ç: garçon, leçon, commençons'],
              ['u', 'Hard [k] (cuisine, cube)', 'Use ç: reçu, déçu, aperçu'],
            ],
          },
          ex: [
            ['Merci ! Cette leçon de français est très facile.', b('Thank you! This French lesson is very easy.', 'merci / facile (c + i → c) ; leçon / français (ç + o/a).')],
            ['Le garçon a reçu un café avec deux glaçons.', b('The boy received a coffee with two ice cubes.', 'garçon (ç+o), reçu (ç+u), café (c+a = [k]), glaçons (ç+o).')],
          ],
        },
      ),
      trap(
        b('Never write « merçi » or « garcon »!', 'N’écrivez jamais « merçi » ni « garcon » !'),
        b(
          'Two A1 slips happen every day: 1) Putting a cedilla before **i** or **e** (*merçi* ✗, *façile* ✗)—completely forbidden because *i* and *e* already soften **c**! 2) Forgetting **ç** before **a, o, u** (*garcon* reads *garkon*, *ca va* reads *ka va*!). Same rule inside **-cer** verbs like **commencer**: *je commence* (c+e → plain **c**), yet *nous commen**ç**ons* (c+o → **ç**!).',
          'Deux erreurs A1 reviennent sans cesse : 1) Ajouter une cédille devant **i** ou **e** (*merçi* ✗, *façile* ✗) — inutile et interdit ! 2) Oublier **ç** devant **a, o, u** (*garcon* se lirait *garkon*, *ca va* se lirait *ka va* !). Dans les verbes en **-cer** comme **commencer**, c’est pareil : *je commence* (c+e), mais *nous commen**ç**ons* (c+o → **ç**) !',
        ),
      ),
      conj(
        'commencer',
        b('present tense', 'présent'),
        [
          ['je', 'commence'],
          ['tu', 'commences'],
          ['il/elle', 'commence'],
          ['nous', 'commençons'],
          ['vous', 'commencez'],
          ['ils/elles', 'commencent'],
        ],
        {
          given: [0, 4],
          explain: b('Keep plain c before -e/-ez, and switch to ç strictly before -ons (nous commençons).', 'Gardez c devant -e/-ez, et ajoutez ç uniquement devant -ons (nous commençons).'),
        },
      ),
      mc(
        P.spelling,
        [
          'Merci, cette leçon de français est facile !',
          'Merçi, cette lecon de francais est façile !',
          'Merci, cette lecon de français est facile !',
          'Merçi, cette leçon de francais est facile !',
        ],
        {
          explain: b('merci and facile have i after c (no ç); leçon (o) and français (a) need ç.', 'merci et facile ont i après c (pas de ç) ; leçon (o) et français (a) exigent ç.'),
        },
      ),
      sort(
        b('Sort each word into Plain c ([s] before e/i) or Needs cedilla ç ([s] before a/o/u).', 'Classez chaque mot : c simple (devant e/i) ou cédille ç (devant a/o/u).'),
        [b('Plain c (never ç!)', 'c simple (jamais ç !)'), b('Needs cedilla ç', 'Prend la cédille ç')],
        [
          ['mer…i (merci)', 0],
          ['i…i (ici)', 0],
          ['fa…ile (facile)', 0],
          ['…inéma (cinéma)', 0],
          ['fran…ais (français)', 1],
          ['gar…on (garçon)', 1],
          ['le…on (leçon)', 1],
          ['re…u (reçu)', 1],
        ],
      ),
      gap(
        P.complete,
        'Ça ___ bien ? Mer___i pour le gla___on : nous commen___ons la le___on de fran___ais i___i.',
        [['va'], ['c'], ['ç'], ['ç'], ['ç'], ['ç'], ['c']],
        {
          choices: [
            ['va', 'vas', 'est'],
            ['c', 'ç'],
            ['ç', 'c'],
            ['ç', 'c'],
            ['ç', 'c'],
            ['ç', 'c'],
            ['c', 'ç'],
          ],
          strict: true,
          explain: b('Plain c before i (merci, ici); ç before o and a (glaçon, commençons, leçon, français).', 'c simple devant i (merci, ici) ; ç devant o et a (glaçon, commençons, leçon, français).'),
        },
      ),
      dlg(
        b('Checking a café text message', 'Relire un message au café'),
        b('Yasmine checks Matteo’s first French text before he sends it.', 'Yasmine aide Matteo à corriger les accents et cédilles de son message.'),
        [['Yasmine', 'f'], ['Matteo', 'm']],
        [
          [0, 'Montre ton message : « Salut ! Merçi pour la lecon de francais, j’ai bu un cafe avec elle ! » Il y a quatre petits soucis.', b('Show me your text: “Hi! Merçi for the lecon de francais, I had a cafe with elle!” Four small slips.', 'Montre ton message : il y a quatre petites fautes d’accents ou de cédille.')],
          [1, {
            options: [
              'D’accord ! J’enlève la cédille à merci, je mets ç à leçon et français, et un accent aigu à café.',
              'D’accord ! Je mets èlle avec un accent grave et merçi garde sa cédille.',
              'D’accord ! Je mets ç partout : merçi, leçon, français et çafé.',
            ],
            explain: b('merci (c+i), leçon/français (ç+o/a), café (é), and elle stays plain e before ll!', 'merci (c+i), leçon/français (ç+o/a), café (é), et elle reste sans accent devant ll !'),
          }],
          [0, 'Et si tu dis « nous commençons à 14 h », tu n’oublies rien ?', b('And if you say “we start at 2 p.m.”, do you remember the verb spelling?', 'Et dans « nous commençons », tu n’oublies rien ?')],
          [1, {
            options: [
              'Non, devant -ons il faut ç : nous commençons !',
              'Non, devant -ons il faut c simple : nous commencions !',
              'Non, devant -ons il faut doubler le c : nous commenccons !',
            ],
            explain: b('-cer verbs take ç before a or o: nous commençons.', 'Les verbes en -cer prennent ç devant a ou o : nous commençons.'),
          }],
          [0, 'Impeccable, tu peux envoyer ton message !', b('Spot on, you can send your message!', 'Impeccable, tu peux envoyer ton message !')],
        ],
      ),
      write(
        b('Write a short A1 message testing accents and cedillas', 'Écrire un court message A1 avec accents et cédilles'),
        b('Write a 20–40 word note to a French friend about starting a French lesson at a café. Use at least two é words (e.g. café, télé, école), one è word (e.g. frère, très, après), one double-consonant plain-e word (e.g. elle, belle, lettre, dessert), and two ç words (e.g. ça, leçon, français, garçon, commençons).', 'Écrivez un message de 20 à 40 mots à un ami sur votre cours de français au café. Utilisez au moins deux mots avec é, un mot avec è, un mot sans accent devant consonne double (elle, belle, dessert…) et deux mots avec ç (ça, leçon, français, commençons…).'),
        20,
        40,
        [
          b('Place é and è accurately (no accent before double consonants)', 'Placer correctement é et è (sans accent devant consonne double)'),
          b('Use ç only before a, o, or u (never before e or i)', 'Employer ç uniquement devant a, o ou u (jamais devant e ni i)'),
          b('Write clean, natural A1 French sentences', 'Rédiger des phrases A1 simples et justes'),
        ],
        'Salut ! Ça va ? Après l’école, je bois un café avec mon frère et elle mange un bon dessert. Puis nous commençons notre belle leçon de français. Merci pour ton message !',
      ),
    ],
    [
      b('Plain c already sounds [s] before e, i, and y (merci, ici, facile, ce) — never put ç there!', 'Le c nu sonne déjà [s] devant e, i et y (merci, ici, facile) : n’y mettez jamais de cédille !'),
      b('Add ç strictly before a, o, and u to get [s] (ça, français, garçon, leçon, reçu).', 'Mettez ç uniquement devant a, o et u pour obtenir le son [s] (ça, français, garçon, leçon, reçu).'),
      b('Verbs in -cer switch c → ç before -ons / -ais / -a: je commence, nous commençons.', 'Les verbes en -cer changent c → ç devant a et o : je commence, nous commençons.'),
    ],
    [
      ['ça va', b('how are you / it’s fine (ç + a)', 'ça va (cédille devant a)')],
      ['une leçon', b('a lesson (ç + o)', 'une leçon (cédille devant o)')],
      ['le français', b('French (ç + a)', 'le français (cédille devant a)')],
      ['reçu', b('received (ç + u)', 'reçu (cédille devant u)')],
      ['merci / ici', b('thanks / here (plain c + i)', 'merci / ici (c simple devant i)')],
    ],
  ),
];

export default lessons;
