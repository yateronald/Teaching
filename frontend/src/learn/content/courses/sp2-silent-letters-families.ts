import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'French loves silent letters at the ends of words—petit, grand, chant, dent—but those letters are not random! By checking the feminine form, a related verb, or a word in the same family (petite, grande, chanter, dentiste), you unlock silent endings every time.',
    'Le français adore les lettres muettes en fin de mot — petit, grand, chant, dent — mais elles ne doivent rien au hasard ! En cherchant le féminin, le verbe ou un mot de la même famille (petite, grande, chanter, dentiste), vous retrouvez la bonne lettre à coup sûr.',
  ),
  outcomes: [
    b('Reveal silent -t, -d, -s, -x endings on common adjectives using feminine forms (petit/petite)', 'Retrouver -t, -d, -s, -x muets des adjectifs grâce au féminin (petit/petite, grand/grande)'),
    b('Find silent endings in everyday nouns by thinking of the related verb (chant/chanter, galop/galoper)', 'Trouver la lettre finale des noms grâce au verbe de la famille (chant/chanter, galop/galoper)'),
    b('Unlock silent letters in core A1 nouns through derived family words (dent/dentiste, lait/laitier)', 'Identifier la lettre muette grâce aux mots dérivés (dent/dentiste, lait/laitier, tapis/tapisser)'),
    b('Avoid guessing silent letters blindly in beginner messages and short notes', 'Ne plus deviner les finales muettes au hasard dans les premiers textes en français'),
  ],
};

const C = 'sp2-silent-letters-families';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['feminine-clues-petit-grand', 'indice-du-feminin-petit-grand'],
    b('Feminine clues: petit/petite, grand/grande', 'L’indice du féminin : petit/petite, grand/grande'),
    b('Use the sounded feminine consonant to spell masculine adjectives and nouns ending in silent -t, -d, or -s.', 'S’appuyer sur la consonne sonore du féminin pour écrire les mots masculins terminés par -t, -d ou -s muets.'),
    [
      b('Hear -t, -d, and -s in feminine forms like petite, grande, verte, grise, froide', 'Entendre -t, -d et -s au féminin dans petite, grande, verte, grise, froide'),
      b('Spell the matching masculine forms accurately without mixing up -d and -t', 'Écrire correctement les formes masculines correspondantes sans confondre -d et -t'),
      b('Spot common feminine clues for nouns too (chat/chatte, client/cliente)', 'Utiliser aussi l’indice du féminin pour certains noms (chat/chatte, client/cliente)'),
    ],
    13,
    [
      card(
        b('Listen to the feminine to find the silent letter', 'Écoutez le féminin pour entendre la lettre muette'),
        b(
          'At the end of **petit**, **grand**, **froid**, and **gris**, the last letter is completely silent. How can you know whether to write **-t**, **-d**, or **-s**? Say the **feminine** form out loud! Because French adds **-e** at the end, the silent consonant wakes up right in your ear: **peti-t** → **petite** (**-t**), **gran-d** → **grande** (**-d**), **froi-d** → **froide** (**-d**), **gri-s** → **grise** (**-s**).',
          'À la fin de **petit**, **grand**, **froid** ou **gris**, la dernière lettre est muette. Comment savoir s’il faut écrire **-t**, **-d** ou **-s** ? Dites le **féminin** à voix haute ! En ajoutant **-e**, la consonne muette se met à sonner : **peti-t** → **petite** (**-t**), **gran-d** → **grande** (**-d**), **froi-d** → **froide** (**-d**), **gri-s** → **grise** (**-s**).',
        ),
        {
          table: {
            head: [b('Masculine (silent)', 'Masculin (muet)'), b('Feminine clue', 'Indice féminin'), b('Silent letter', 'Lettre trouvée')],
            rows: [
              ['petit', 'petite', '-t'],
              ['grand', 'grande', '-d'],
              ['froid / chaud', 'froide / chaude', '-d'],
              ['vert / content', 'verte / contente', '-t'],
              ['gris / français', 'grise / française', '-s'],
            ],
          },
          ex: [
            ['Un petit café chaud, s’il vous plaît.', b('A small hot coffee, please.', 'petit (→ petite = -t) et chaud (→ chaude = -d).')],
            ['Le chat gris dort sur le grand tapis vert.', b('The grey cat sleeps on the big green rug.', 'chat (chatte), gris (grise), grand (grande), vert (verte).')],
          ],
        },
      ),
      tip(
        b('Watch -s → -se vs -x → -se!', 'Attention à -s → -se et -x → -se !'),
        b(
          'Most words ending in **-se** at the feminine end in **-s** at the masculine (**gris → grise**, **français → française**, **mauvais → mauvaise**). A few adjectives ending in **-eux** (like **heureux → heureuse**, **sérieux → sérieuse**) also sound like [z] in the feminine, yet keep **-x** at the masculine!',
          'La plupart des mots en **-se** au féminin prennent **-s** au masculin (**gris → grise**, **français → française**). Mais les adjectifs en **-eux** (**heureux → heureuse**, **sérieux → sérieuse**) prennent un **-x** au masculin !',
        ),
      ),
      flash(
        b('Masculine & feminine pairs', 'Paires masculin / féminin'),
        [
          ['petit / petite', b('small (-t revealed by petite)', 'petit : le -t s’entend dans petite')],
          ['grand / grande', b('tall / big (-d revealed by grande)', 'grand : le -d s’entend dans grande')],
          ['chaud / chaude', b('hot / warm (-d revealed by chaude)', 'chaud : le -d s’entend dans chaude')],
          ['vert / verte', b('green (-t revealed by verte)', 'vert : le -t s’entend dans verte')],
          ['gris / grise', b('grey (-s revealed by grise)', 'gris : le -s s’entend dans grise')],
          ['lourd / lourde', b('heavy (-d revealed by lourde)', 'lourd : le -d s’entend dans lourde')],
        ],
      ),
      mc(
        b('Which feminine word proves that « froid » ends in -d and not -t?', 'Quel mot féminin prouve que « froid » se termine par -d et non -t ?'),
        [
          'froide',
          'froite',
          'froise',
          'froiche',
        ],
        {
          explain: b('We say une boisson froide [fʁwad], so masculine ends in -d: froid.', 'On dit une boisson froide, donc le masculin prend un -d : froid.'),
        },
      ),
      mc(
        P.spelling,
        [
          'Un grand garçon content porte un pull vert.',
          'Un grant garçon condent porte un pull verd.',
          'Un grand garçon condent porte un pull vert.',
          'Un grant garçon content porte un pull verd.',
        ],
        {
          explain: b('grand (grande → -d), content (contente → -t), vert (verte → -t).', 'grand (grande → -d), content (contente → -t), vert (verte → -t).'),
        },
      ),
      sort(
        b('Sort each word by its silent final letter (test the feminine!).', 'Classez chaque mot selon sa lettre finale muette (cherchez le féminin !).'),
        [b('Ends in -d', 'Finit par -d'), b('Ends in -t', 'Finit par -t'), b('Ends in -s', 'Finit par -s')],
        [
          ['gran… (grande)', 0],
          ['chau… (chaude)', 0],
          ['lour… (lourde)', 0],
          ['peti… (petite)', 1],
          ['ver… (verte)', 1],
          ['hau… (haute)', 1],
          ['gri… (grise)', 2],
          ['françai… (française)', 2],
        ],
      ),
      gap(
        P.complete,
        'Ce matin il fait froi___, alors je bois un peti___ thé chau___ dans un gran___ bol ver___.',
        [['d'], ['t'], ['d'], ['d'], ['t']],
        {
          choices: [
            ['d', 't', 's'],
            ['t', 'd', 's'],
            ['d', 't', 's'],
            ['d', 't', 's'],
            ['t', 'd', 's'],
          ],
          strict: true,
          explain: b('froide → froid; petite → petit; chaude → chaud; grande → grand; verte → vert.', 'froide → froid ; petite → petit ; chaude → chaud ; grande → grand ; verte → vert.'),
        },
      ),
      ord(
        P.order,
        'Le petit chat gris dort sur le grand fauteuil vert.',
        {
          tr: b('The little grey cat sleeps on the big green armchair.', 'Le petit chat gris dort sur le grand fauteuil vert.'),
          extra: ['grise'],
          explain: b('All four masculine words keep their silent endings revealed by petite, chatte, grise, grande, verte.', 'Les mots masculins gardent leur lettre muette dévoilée par petite, chatte, grise, grande, verte.'),
        },
      ),
    ],
    [
      b('Say the feminine form aloud to hear silent masculine endings: petit/petite (-t), grand/grande (-d), gris/grise (-s).', 'Dites le féminin à voix haute pour entendre la lettre muette : petit/petite (-t), grand/grande (-d), gris/grise (-s).'),
      b('Keep -x on adjectives whose feminine ends in -euse (heureux → heureuse).', 'Gardez -x sur les adjectifs en -eux au masculin (heureux → heureuse).'),
      b('Do not confuse -d (chaud, froid, lourd, grand) with -t (vert, haut, petit, content).', 'Ne confondez pas -d (chaud, froid, lourd, grand) et -t (vert, haut, petit, content).'),
    ],
    [
      ['petit / petite', b('small (-t clue)', 'petit (indice -t)')],
      ['grand / grande', b('big / tall (-d clue)', 'grand (indice -d)')],
      ['froid / froide', b('cold (-d clue)', 'froid (indice -d)')],
      ['vert / verte', b('green (-t clue)', 'vert (indice -t)')],
      ['gris / grise', b('grey (-s clue)', 'gris (indice -s)')],
    ],
  ),

  lesson(
    C,
    2,
    ['verb-family-clues-chant-galop', 'indice-du-verbe-chant-galop'],
    b('Verb-family clues: chant/chanter, galop/galoper', 'L’indice du verbe : chant/chanter, galop/galoper'),
    b('Discover silent final -t, -d, -p, and -s in nouns that have no feminine form by finding the matching verb.', 'Trouver -t, -d, -p ou -s à la fin des noms sans féminin grâce au verbe de la même famille.'),
    [
      b('Link nouns without a feminine form to their matching -er verb (chant → chanter, saut → sauter)', 'Relier un nom sans féminin à son verbe en -er (chant → chanter, saut → sauter)'),
      b('Catch rarer silent endings like -p (galop/galoper, camp/camper) and -d (retard/retarder, bord/border)', 'Repérer les lettres muettes plus rares comme -p (galop/galoper) et -d (retard/retarder)'),
      b('Apply the verb test when writing short notes about hobbies and travel', 'Appliquer ce réflexe dans de courts messages sur les loisirs et trajets'),
    ],
    13,
    [
      card(
        b('No feminine form? Look for the verb!', 'Pas de féminin ? Cherchez le verbe !'),
        b(
          'Nouns like **le chant**, **le saut**, **le retard**, and **le galop** do not have a feminine form. How can you spell their silent final letter? Turn the noun into its **family verb**! The infinitive wakes up the hidden consonant immediately: **le chant** → *chan**t**er* (**-t**), **le saut** → *sau**t**er* (**-t**), **le retard** → *retar**d**er* (**-d**), **le bord** → *bor**d**er* (**-d**), **le galop** → *galo**p**er* (**-p**), **le camp** → *cam**p**er* (**-p**), **le repos** → *repo**s**er* (**-s**).',
          'Des noms comme **le chant**, **le saut**, **le retard** ou **le galop** n’ont pas de féminin. Comment connaître leur lettre muette finale ? Cherchez le **verbe de la même famille** ! À l’infinitif, la consonne cachée s’entend aussitôt : **le chant** → *chan**t**er* (**-t**), **le saut** → *sau**t**er* (**-t**), **le retard** → *retar**d**er* (**-d**), **le bord** → *bor**d**er* (**-d**), **le galop** → *galo**p**er* (**-p**), **le camp** → *cam**p**er* (**-p**), **le repos** → *repo**s**er* (**-s**).',
        ),
        {
          table: {
            head: [b('Noun (silent ending)', 'Nom (fin muette)'), b('Family verb', 'Verbe de la famille'), b('Revealed letter', 'Lettre dévoilée')],
            rows: [
              ['le chant / le saut', 'chanter / sauter', '-t'],
              ['le début / le goût', 'débuter / goûter', '-t'],
              ['le retard / le bord', 'retarder / border', '-d'],
              ['le galop / le camp', 'galoper / camper', '-p'],
              ['le repos / le tapis', 'se reposer / tapisser', '-s'],
            ],
          },
          ex: [
            ['Le train a du retard : quel mauvais début !', b('The train is delayed: what a bad start!', 'retarder → retard (-d) ; débuter → début (-t).')],
            ['Le cheval part au galop au bord de la plage.', b('The horse takes off at a gallop along the edge of the beach.', 'galoper → galop (-p) ; border → bord (-d).')],
          ],
        },
      ),
      trap(
        b('Look closely at « respect » and « temps »!', 'Attention à « respect » et « temps » !'),
        b(
          'Most nouns reveal just **one** silent letter through their verb (**chanter → chant**). One useful word reveals **two** letters: **le respect** → **respecter** (**-ct**)! Remember both the **c** and the **t** stay silent in **respect**, though both are pronounced in *respecter*.',
          'La plupart des noms cachent **une** seule consonne révélée par le verbe (**chanter → chant**). Un mot courant en cache **deux** : **le respect** → **respecter** (**-ct**) ! Le **c** et le **t** sont muets dans **respect**, mais sonnent tous les deux dans *respecter*.',
        ),
      ),
      flash(
        b('Nouns & their verb clues', 'Noms et verbes indices'),
        [
          ['le chant → chanter', b('singing / song (-t)', 'le chant (indice -t)')],
          ['le saut → sauter', b('jump (-t)', 'le saut (indice -t)')],
          ['le retard → retarder', b('delay (-d)', 'le retard (indice -d)')],
          ['le bord → border', b('edge / shore (-d)', 'le bord (indice -d)')],
          ['le galop → galoper', b('gallop (-p)', 'le galop (indice -p)')],
          ['le repos → se reposer', b('rest (-s)', 'le repos (indice -s)')],
        ],
      ),
      mc(
        b('Which verb proves that « le galop » ends with a silent -p?', 'Quel verbe prouve que « le galop » se termine par un -p muet ?'),
        [
          'galoper',
          'galoter',
          'galoder',
          'galoser',
        ],
        {
          explain: b('galoper clearly sounds the p, unlocking the silent -p of le galop.', 'Le verbe galoper fait entendre le p, ce qui révèle le -p muet de le galop.'),
        },
      ),
      pairs(
        P.match,
        [
          ['le chant', 'chanter'],
          ['le retard', 'retarder'],
          ['le camp', 'camper'],
          ['le repos', 'se reposer'],
          ['le début', 'débuter'],
        ],
        true,
      ),
      sort(
        b('Sort each noun by the silent letter its verb reveals.', 'Classez chaque nom selon la lettre muette dévoilée par son verbe.'),
        [b('Silent -t (chanter, débuter…)', 'Fin en -t'), b('Silent -d (retarder, border…)', 'Fin en -d'), b('Silent -p or -s (camper, reposer…)', 'Fin en -p ou -s')],
        [
          ['le chan… (chanter)', 0],
          ['le sau… (sauter)', 0],
          ['le débu… (débuter)', 0],
          ['le retar… (retarder)', 1],
          ['le bor… (border)', 1],
          ['le regar… (regarder)', 1],
          ['le cam… (camper)', 2],
          ['le repo… (reposer)', 2],
        ],
      ),
      gap(
        P.complete,
        'J’ai du retar___ ce matin : je cherche le cam___ au bor___ de la rivière pour prendre du repo___.',
        [['d'], ['p'], ['d'], ['s']],
        {
          choices: [
            ['d', 't', 'p'],
            ['p', 't', 's'],
            ['d', 't', 's'],
            ['s', 't', 'd'],
          ],
          strict: true,
          explain: b('retarder → retard; camper → camp; border → bord; reposer → repos.', 'retarder → retard ; camper → camp ; border → bord ; reposer → repos.'),
        },
      ),
      ord(
        P.order,
        'Le cheval court au galop le long du bord vert.',
        {
          tr: b('The horse runs at a gallop along the green edge.', 'Le cheval court au galop le long du bord vert.'),
          extra: ['galope'],
          explain: b('Notice three silent endings revealed by galoper, border, and verte.', 'Trois finales muettes révélées par galoper, border et verte.'),
        },
      ),
    ],
    [
      b('When a noun has no feminine form, find its family verb: chant/chanter (-t), retard/retarder (-d), camp/camper (-p), repos/reposer (-s).', 'Sans féminin possible, cherchez le verbe : chant/chanter (-t), retard/retarder (-d), camp/camper (-p), repos/reposer (-s).'),
      b('Rely on verbs like regarder (regard), sauter (saut), débuter (début), and galoper (galop).', 'Appuyez-vous sur regarder (regard), sauter (saut), débuter (début) et galoper (galop).'),
      b('Remember respect → respecter keeps two silent final letters: -ct.', 'Retenez que respect → respecter garde deux lettres finales muettes : -ct.'),
    ],
    [
      ['le chant', b('song / singing (→ chanter)', 'chant (verbe chanter)')],
      ['le retard', b('delay / lateness (→ retarder)', 'retard (verbe retarder)')],
      ['le galop', b('gallop (→ galoper)', 'galop (verbe galoper)')],
      ['le camp', b('camp (→ camper)', 'camp (verbe camper)')],
      ['le repos', b('rest (→ reposer)', 'repos (verbe reposer)')],
    ],
  ),

  lesson(
    C,
    3,
    ['derived-word-clues-dent-lait', 'indice-des-derives-dent-lait'],
    b('Derived-word clues: dent/dentiste, lait/laitier', 'Les mots dérivés : dent/dentiste, lait/laitier'),
    b('Use professions, shops, and everyday word-family relatives to lock in the silent endings of core A1 nouns.', 'Retrouver la lettre muette de noms quotidiens grâce aux métiers, boutiques et mots dérivés de la famille.'),
    [
      b('Unlock silent endings in A1 nouns via derived words (dent → dentiste, lait → laiterie, sport → sportif)', 'Retrouver la lettre muette de noms A1 grâce aux dérivés (dent/dentiste, lait/laitier, sport/sportif)'),
      b('Spot less obvious letters like -b in plomb (plombier) and -g in rang (ranger) or long (longueur)', 'Repérer les lettres moins courantes comme -b (plomb/plombier) et -g (rang/ranger, long/longueur)'),
      b('Write a short everyday French message checking silent final letters systematically', 'Rédiger un court message en vérifiant chaque lettre finale muette par sa famille'),
    ],
    13,
    [
      card(
        b('Every word has relatives in the dictionary!', 'Chaque mot a des cousins dans la langue !'),
        b(
          'Even when a noun has neither a feminine form nor an obvious verb, another word in the **same family** (a profession, a shop, a small animal, or an adjective) holds the key! Look at these daily A1 nouns: **une dent** → *un **dentiste*** (**-t**); **le lait** → *une **laiterie*** (**-t**); **la nuit** → *une **nuitée*** (**-t**); **le sport** → ***sportif*** (**-t**); **un chat** → *un **chaton*** (**-t**); **un tapis** → ***tapisser*** (**-s**); **un rang** → ***ranger*** (**-g**); **le plomb** → *un **plombier*** (**-b**).',
          'Même sans féminin ni verbe évident, un autre mot de la **même famille** (un métier, un lieu, un adjectif) donne la clé ! Regardez ces mots courants : **une dent** → *un **dentiste*** (**-t**) ; **le lait** → *une **laiterie*** (**-t**) ; **la nuit** → *une **nuitée*** (**-t**) ; **le sport** → ***sportif*** (**-t**) ; **un chat** → *un **chaton*** (**-t**) ; **un tapis** → ***tapisser*** (**-s**) ; **un rang** → ***ranger*** (**-g**) ; **le plomb** → *un **plombier*** (**-b**).',
        ),
        {
          table: {
            head: [b('Everyday noun', 'Nom courant'), b('Family clue', 'Cousin de famille'), b('Silent letter', 'Lettre muette')],
            rows: [
              ['la dent / le lait', 'le dentiste / la laiterie', '-t'],
              ['le sport / la nuit', 'sportif / la nuitée', '-t'],
              ['le tapis / le bras', 'tapisser / un brassard', '-s'],
              ['le rang / le sang', 'ranger / sanguin', '-g'],
              ['le plomb', 'le plombier', '-b'],
            ],
          },
          ex: [
            ['J’ai mal à une dent, je vais chez le dentiste.', b('I have a toothache; I’m going to the dentist.', 'dentiste garde exactement le -t muet de dent.')],
            ['Le plombier répare le tuyau sous le tapis gris.', b('The plumber repairs the pipe under the grey rug.', 'plomb → plombier (-b) ; tapis → tapisser (-s).')],
          ],
        },
      ),
      culture(
        b('Shared clues between English and French', 'Des indices parfois visibles aussi en anglais !'),
        b(
          'Good news for learners: many French word-family clues match international words you already know! *Dent → **dentist***, *sport → **sportif***, *camp → **camp***, *respect → **respect***, *client → **client***. Whenever you hesitate on a final silent letter in French, pause two seconds and ask: "Do I know a longer cousin of this word?"',
          'Bonne nouvelle : beaucoup de cousins français se reconnaissent au premier coup d’œil : *dent → **dentiste***, *sport → **sportif***, *camp → **camper***, *client → **cliente***. Dès que vous hésitez sur une fin de mot, cherchez un mot plus long de la même famille !',
        ),
      ),
      mc(
        b('Why does « une dent » end with a silent -t rather than -d?', 'Pourquoi « une dent » s’écrit-il avec un -t muet plutôt qu’un -d ?'),
        [
          'Because related words like dentiste and dentaire use -t-',
          'Because feminine nouns always end in -t',
          'Because dent is a verb in the past tense',
          'Because French never ends a word in -d',
        ],
        {
          explain: b('dentiste and dentaire both carry the -t- from the root dent.', 'dentiste et dentaire montrent clairement le -t de la racine dent.'),
        },
      ),
      pairs(
        P.match,
        [
          ['une dent', 'un dentiste'],
          ['le lait', 'une laiterie'],
          ['le plomb', 'un plombier'],
          ['le tapis', 'tapisser'],
          ['un rang', 'ranger'],
        ],
        true,
      ),
      gap(
        P.complete,
        'Ce matin, le plom___ier répare l’évier pendant que le cha___ boit du lai___ chaud et que j’appelle le den___iste.',
        [['b'], ['t'], ['t'], ['t']],
        {
          choices: [
            ['b', 'p', 'd'],
            ['t', 'd', 's'],
            ['t', 'd', 's'],
            ['t', 'd', 'p'],
          ],
          strict: true,
          explain: b('plomb → plombier; chat → chaton; lait → laiterie; dent → dentiste.', 'plomb → plombier ; chat → chaton ; lait → laiterie ; dent → dentiste.'),
        },
      ),
      ord(
        P.order,
        'La petite fille boit du lait chaud avant d’aller chez le dentiste.',
        {
          tr: b('The little girl drinks hot milk before going to the dentist.', 'La petite fille boit du lait chaud avant d’aller chez le dentiste.'),
          extra: ['laitier'],
          explain: b('Check each silent letter: lait (laitier), chaud (chaude), dentiste (dent).', 'Vérifiez chaque finale : lait (laitier), chaud (chaude), dentiste (dent).'),
        },
      ),
      dlg(
        b('Helping a classmate spell a postcard', 'Aider un ami à orthographier une carte postale'),
        b('Inès and Lucas check silent endings before sending a postcard from the seaside.', 'Inès et Lucas relisent leur carte postale de vacances pour vérifier les lettres muettes.'),
        [['Inès', 'f'], ['Lucas', 'm']],
        [
          [0, 'Lucas, j’écris « le gran… port » : est-ce que grand finit par -t ou -d ?', b('Lucas, I’m writing “le gran… port”: does grand end in -t or -d?', 'Lucas, « grand » finit-il par -t ou -d ?')],
          [1, {
            options: [
              'Par -d, comme grande ! Et port finit par -t, comme le verbe porter.',
              'Par -t, comme grande ! Et port finit par -d, comme border.',
              'Les deux mots n’ont aucune lettre muette à la fin.',
            ],
            explain: b('grande → grand (-d); porter → port (-t).', 'grande → grand (-d) ; porter → port (-t).'),
          }],
          [0, 'Super ! Et pour « on achète du lai… frais à la ferme », je vérifie avec quel mot ?', b('Great! And for “we buy fresh milk at the farm”, which word helps me check lait?', 'Et pour « lait », quel mot de la famille m’aide ?')],
          [1, {
            options: [
              'Pense à laiterie ou laitier : donc lait prend un -t !',
              'Pense à laise : donc lait prend un -s !',
              'Pense à laide : donc lait prend un -d !',
            ],
            explain: b('laitier / laiterie sound the -t, confirming le lait.', 'laitier et laiterie font entendre le -t de le lait.'),
          }],
          [0, 'Merci, avec les familles de mots c’est tellement logique !', b('Thanks, with word families it makes so much sense!', 'Merci, avec les familles de mots tout devient clair !')],
        ],
      ),
      write(
        b('Write a short A1 note packed with word-family silent endings', 'Écrire un petit mot A1 en vérifiant les lettres muettes'),
        b('Write a 20–40 word simple note about your morning (a small cat, hot milk, a big park, or going to the dentist) using at least four words with silent endings unlocked in this course (e.g. petit, grand, chaud, froid, lait, dent, chant, retard).', 'Écrivez un petit mot de 20 à 40 mots sur votre matinée (chat, lait chaud, grand parc, dentiste…) en employant au moins quatre mots à lettre finale muette vus dans ce cours (petit, grand, chaud, froid, lait, dent, chant, retard).'),
        20,
        40,
        [
          b('Include at least 4 words with silent endings (such as petit, grand, chaud, lait, dent, retard)', 'Inclure au moins 4 mots à finale muette (petit, grand, chaud, lait, dent, retard…)'),
          b('Spell every silent ending accurately using feminine, verb, or family clues', 'Orthographier chaque finale muette sans erreur grâce aux indices de famille'),
          b('Keep sentences simple, clear, and natural at A1 level', 'Rédiger des phrases simples et naturelles de niveau A1'),
        ],
        'Bonjour ! Ce matin il fait froid, alors je bois du lait chaud avec mon petit chat gris. Ensuite je vais au grand parc pour écouter le chant des oiseaux avant mon rendez-vous chez le dentiste.',
      ),
    ],
    [
      b('Use word families (professions, shops, longer nouns) when neither feminine nor verb fits: dent/dentiste, lait/laitier, plomb/plombier.', 'Utilisez les dérivés (métiers, lieux, adjectifs) : dent/dentiste, lait/laitier, plomb/plombier, tapis/tapisser.'),
      b('Silent endings follow three clear paths: feminine (petit/petite), verb (chant/chanter), or derived cousin (sport/sportif).', 'Trois pistes sûres : le féminin (petit/petite), le verbe (chant/chanter) et le mot dérivé (sport/sportif).'),
      b('Always take two seconds to test a longer family word before guessing a silent final consonant.', 'Prenez toujours deux secondes pour chercher un cousin plus long avant d’écrire une finale muette.'),
    ],
    [
      ['une dent', b('tooth (→ dentiste = -t)', 'dent (dérivé dentiste)')],
      ['le lait', b('milk (→ laiterie = -t)', 'lait (dérivé laiterie)')],
      ['le tapis', b('rug / carpet (→ tapisser = -s)', 'tapis (dérivé tapisser)')],
      ['le plomb', b('lead (→ plombier = -b)', 'plomb (dérivé plombier)')],
      ['le rang', b('row / rank (→ ranger = -g)', 'rang (dérivé ranger)')],
    ],
  ),
];

export default lessons;
