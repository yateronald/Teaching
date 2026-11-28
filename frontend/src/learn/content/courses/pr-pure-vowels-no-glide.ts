import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'One single sound habit transforms an English-accented French sentence overnight: holding vowels completely pure and motionless without trailing “y” or “w” off-glides. In this A1 clinic, lock your tongue and lips cleanly on i, é, o, ou, and a so words like café, moto, bijou, and chocolat sound crisp from start to finish.',
    'Un seul réflexe transforme immédiatement votre prononciation du français : tenir des voyelles pures et immobiles, sans petit glissement final en « y » ou en « w » comme en anglais. Dès le niveau A1, fixez langue et lèvres sur i, é, o, ou et a pour prononcer café, moto, bijou et chocolat avec netteté.',
  ),
  outcomes: [
    b('Pronounce i [i] and é [e] steadily without turning café into “caf-ayy”', 'Prononcer i [i] et é [e] de façon stable sans diphtonguer la fin du mot'),
    b('Keep o [o] and ou [u] purely rounded without English [ow] or [uw] glides', 'Garder o [o] et ou [u] bien arrondis et fixes sans glissement final en [w]'),
    b('Articulate crisp, unreduced a [a] and keep unstressed syllables clear instead of “uh”', 'Articuler un a [a] net et garder toutes les voyelles claires sans les écraser'),
    b('Separate close minimal pairs like lit/les, mot/mou, and dos/doux with ease', 'Distinguer sans effort les paires comme lit/les, mot/mou et dos/doux'),
  ],
};

const C = 'pr-pure-vowels-no-glide';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['steady-i-and-e-without-glides', 'garder-i-et-e-purs-sans-glissement'],
    b('Steady i [i] & é [e] without glides', 'Tenir i [i] et é [e] sans glissement'),
    b('Hold your tongue and lips still so French i and é stay pure from start to cut-off.', 'Immobiliser langue et lèvres pour garder i et é purs jusqu’à la fin de la syllabe.'),
    [
      b('Drop the English [j] glide at the end of é [e] (thé ≠ “tay-ee”)', 'Supprimer le glissement final [j] sur é [e] (thé ≠ « tay-i »)'),
      b('Separate high, tight i [i] from tense, smiling é [e] in pairs like lit/les and si/ces', 'Séparer i [i] très fermé de é [e] souriant dans lit/les et si/ces'),
      b('Spot all common spellings of [i] (i, î, y) and [e] (é, er, ez, et)', 'Reconnaître les graphies de [i] (i, î, y) et [e] (é, er, ez, et)'),
    ],
    13,
    [
      card(
        b('Why English speakers glide—and how to freeze the vowel', 'Pourquoi l’anglais glisse—et comment figer la voyelle'),
        b(
          'In English words like *say* [seɪ] or *tea* [tij], your tongue slides upward while you speak—that is a **diphthong**. French **i [i]** and **é [e]** are **100 % pure**: set your mouth *before* the sound starts, make a clean tone, and **cut the air off while your lips and tongue are still frozen**. Smile firmly for **i** (*midi, merci, stylo*) and drop the jaw just 2 millimetres for tense **é** (*café, thé, parler, chez*).',
          'En anglais (*say*, *tea*), la langue glisse pendant le son : c’est une **diphtongue**. En français, **i [i]** et **é [e]** sont **totalement purs** : placez la bouche *avant* d’émettre la voix, tenez la note, puis **coupez le son sans bouger les lèvres**. Étirez bien les lèvres pour **i** (*midi, merci, stylo*) et ouvrez à peine plus pour **é** (*café, thé, parler, chez*).',
        ),
        {
          table: {
            head: [b('Sound', 'Son'), b('Mouth cue', 'Position'), b('Spellings', 'Graphies'), b('Examples', 'Exemples')],
            rows: [
              ['[i]', b('Wide smile, tongue high & still', 'Sourire franc, langue haute et fixe'), 'i, î, y', 'si, lit, midi, île, stylo'],
              ['[e]', b('Tense half-smile, jaw barely lower, NO -y glide', 'Demi-sourire tendu, aucun glissement final'), 'é, -er, -ez, et', 'café, thé, parler, allez, et'],
            ],
          },
          ex: [
            ['Un petit thé glacé à midi !', 'A small iced tea at noon!'],
            ['Merci, je vais parler français ici.', 'Thank you, I am going to speak French here.'],
          ],
        },
      ),
      tip(
        b('The mirror test for pure é [e]', 'Le test du miroir pour un é [e] pur'),
        b(
          'Watch your chin and lips in a mirror as you say **café** and **été**. If your jaw rises or your lips squeeze tighter at the end of **-fé**, an English *[eɪ]* glide snuck in! Stop the sound with your lips still smiling.',
          'Observez votre menton et vos lèvres dans un miroir en disant **café** et **été**. Si la mâchoire remonte à la fin de **-fé**, un glissement anglais s’est glissé : coupez le son lèvres immobiles.',
        ),
      ),
      flash(
        b('Pure [i] and [e] pairs', 'Paires pures en [i] et [e]'),
        [
          ['si [si] / ces [se]', b('if / these — keep both vowels flat and glide-free', 'si / ces — deux voyelles nettes sans glissement')],
          ['lit [li] / les [le]', b('bed / the (pl.) — high [i] vs tense [e]', 'lit / les — [i] très fermé contre [e] tendu')],
          ['dit [di] / des [de]', b('says / some — sharp pure contrast', 'dit / des — contraste net sans diphtongue')],
          ['riz [ʁi] / ré [ʁe]', b('rice / D note — freeze lips at cut-off', 'riz / ré — couper le son sans bouger')],
          ['midi [midi] / météo [meteo]', b('noon / weather — pure steady vowels on every syllable', 'midi / météo — voyelles tenues sur chaque syllabe')],
        ],
      ),
      mc(
        b('Which rule gives authentic French pronunciation for « café » and « thé »?', 'Quelle règle donne une prononciation française authentique à « café » et « thé » ?'),
        [
          b('Hold one steady [e] position and stop cleanly with zero upward glide', 'Tenir une position [e] fixe et couper net sans glissement vers [i]'),
          b('Slide smoothly from [e] into a clear “ee” at the end, like English “say”', 'Glisser de [e] vers un petit « i » final comme dans l’anglais « say »'),
          b('Drop the lips into a loose “uh” sound before finishing the word', 'Relâcher les lèvres vers un « euh » neutre en fin de mot'),
          b('Pronounce the accent like an open “eh” in “bed”', 'Ouvrir largement la mâchoire comme dans « mère »'),
        ],
        {
          explain: b('French é [e] is a monophthong: zero movement from start to cut-off.', 'Le é [e] français est une voyelle pure : aucun mouvement du début à la fin.'),
        },
      ),
      sort(
        b('Sort each word by its stressed vowel sound: pure [i] or pure [e].', 'Classez chaque mot selon sa voyelle accentuée : [i] pur ou [e] pur.'),
        [b('Pure [i]', '[i] pur'), b('Pure [e]', '[e] pur')],
        [
          ['le stylo', 0],
          ['manger', 1],
          ['merci', 0],
          ['chez vous', 1],
          ['un ami', 0],
          ['le nez', 1],
        ],
        {
          explain: b('i, y sound [i] (stylo, merci, ami); é, -er, -ez sound [e] (manger, chez, nez).', 'i, y donnent [i] (stylo, merci, ami) ; é, -er, -ez donnent [e] (manger, chez, nez).'),
        },
      ),
      pairs(
        b('Match each pure [i] word with its minimal-pair partner in pure [e].', 'Associez chaque mot en [i] pur à son voisin en [e] pur.'),
        [
          ['lit', 'les'],
          ['si', 'ces'],
          ['dit', 'des'],
          ['nid', 'nez'],
          ['vie', 'vélo'],
        ],
        true,
      ),
      gap(
        P.complete,
        'À ___, je bois un ___ et je parle ___ mes amis.',
        [['midi'], ['café'], ['chez']],
        {
          choices: [
            ['midi', 'nez', 'chez'],
            ['café', 'riz', 'lit'],
            ['chez', 'merci', 'stylo'],
          ],
          tr: b('At noon, I drink a coffee and I talk at my friends’ place.', 'À midi, je bois un café et je parle chez mes amis.'),
          explain: b('Notice the crisp alternation: midi [i-i], café [a-e], chez [e].', 'Alternez nettement midi [i-i], café [a-e] et chez [e].'),
        },
      ),
      ord(
        P.order,
        'Merci, je prends un thé glacé ici.',
        {
          tr: b('Thank you, I’ll have an iced tea here.', 'Merci, je prends un thé glacé ici.'),
          extra: ['chez'],
          explain: b('Keep every vowel pure: mer-ci [i], thé [e], gla-cé [e], i-ci [i-i].', 'Gardez chaque voyelle stable : mer-ci [i], thé [e], gla-cé [e], i-ci [i-i].'),
        },
      ),
      dlg(
        b('At a sunny terrace café', 'À la terrasse d’un café'),
        b('Léa and Paul practise crisp [i] and [e] orders without English glides.', 'Léa et Paul commandent en gardant leurs voyelles [i] et [e] parfaitement pures.'),
        [['Serveur', 'm'], ['Léa', 'f']],
        [
          [0, 'Bonjour ! Vous désirez un café, un thé, ou un jus de kiwi ?', 'Hello! Would you like a coffee, a tea, or a kiwi juice?'],
          [1, {
            options: [
              'Merci ! Pour moi, un thé glacé et un petit riz au lait, s’il vous plaît.',
              'Chez lit merci, un stylo et midi de vous.',
              'Oui, je veux un say-ee café-ee à chez.',
            ],
            explain: b('Every vowel in « merci, thé glacé, petit, riz » stays crisp and pure without sliding.', 'Chaque voyelle de « merci, thé glacé, petit, riz » reste pure sans diphtongue.'),
          }],
          [0, 'Très bien ! Et votre ami, il arrive à midi ?', 'Very well! And your friend, is he arriving at noon?'],
          [1, 'Oui, il arrive ici à midi pile !', 'Yes, he gets here right at noon!'],
        ],
      ),
    ],
    [
      b('French vowels never slide: freeze your lips and tongue before cutting off the air.', 'Les voyelles françaises ne glissent pas : figez lèvres et langue avant de couper le souffle.'),
      b('[i] (i, î, y) = tight smile; [e] (é, -er, -ez, et) = tense half-smile with zero [j] tail.', '[i] (i, î, y) = sourire net ; [e] (é, -er, -ez, et) = demi-sourire tendu sans queue en [j].'),
      b('Practise minimal pairs (lit/les, si/ces, nid/nez) in a mirror to catch jaw movement.', 'Entraînez lit/les, si/ces, nid/nez devant un miroir pour repérer tout mouvement de mâchoire.'),
    ],
    [
      ['un café [kafe]', b('a coffee (pure [e], no “ay-ee”)', 'un café ([e] pur sans glissement)')],
      ['midi [midi]', b('noon (two crisp [i] vowels)', 'midi (deux [i] nets)')],
      ['merci [mɛʁsi]', b('thank you (final tight [i])', 'merci ([i] final bien tenu)')],
      ['chez [ʃe]', b('at the home/place of (pure [e])', 'chez ([e] pur)')],
    ],
  ),

  lesson(
    C,
    2,
    ['pure-o-and-ou-without-w-glide', 'garder-o-et-ou-stables-sans-w'],
    b('Pure o [o] & ou [u] without [w] glides', 'Tenir o [o] et ou [u] sans glissement [w]'),
    b('Round your lips into a steady circle for moto, beau, tout, and bijou without closing into [w].', 'Arrondir les lèvres de façon fixe pour moto, beau, tout et bijou sans fermer en [w].'),
    [
      b('Eliminate the English [w] tail after o [o] (beau ≠ “bow-oo”, mot ≠ “mow”)', 'Supprimer le [w] final après o [o] (beau ≠ « bow », mot ≠ « mow »)'),
      b('Keep lips tightly pursed in a small circle for ou [u] (tout, loup, jour, nous)', 'Maintenir les lèvres bien rondes et projetées pour ou [u] (tout, loup, jour, nous)'),
      b('Separate minimal pairs cleanly: mot/mou, dos/doux, beau/bout, faux/fou', 'Distinguer avec précision mot/mou, dos/doux, beau/bout, faux/fou'),
    ],
    13,
    [
      card(
        b('Freeze the circle: pure o [o] vs. pure ou [u]', 'Figer le cercle : o [o] pur contre ou [u] pur'),
        b(
          'In English *go* [gow] or *two* [tuw], your lips start relaxed and pinch shut into a **[w]** at the end. In French, form the **circle before you make a sound** and hold it completely still! For **closed o [o]** (*mot, dos, beau, eau, moto, photo*), make a small round “O” like blowing gently across a bottle. For **ou [u]** (*tout, loup, bijou, nous, jour*), push your lips forward even tighter—like a tiny straw—and do NOT drop your jaw.',
          'En anglais (*go*, *two*), les lèvres partent détendues puis se resserrent en **[w]** à la fin. En français, formez le **cercle avant de parler** et ne bougez plus ! Pour **o fermé [o]** (*mot, dos, beau, eau, moto*), faites un petit « O » bien rond. Pour **ou [u]** (*tout, loup, bijou, nous, jour*), avancez encore plus les lèvres, comme autour d’une petite paille, sans jamais relâcher.',
        ),
        {
          table: {
            head: [b('Sound', 'Son'), b('Lip shape', 'Forme des lèvres'), b('Spellings', 'Graphies'), b('Examples', 'Exemples')],
            rows: [
              ['[o]', b('Round coin-sized circle, frozen', 'Cercle moyen bien rond et fixe'), 'o (end), ô, au, eau', 'mot, dos, tôt, chaud, beau, eau'],
              ['[u]', b('Tight forward straw circle, frozen', 'Petit cercle projeté vers l’avant'), 'ou, où, oû', 'mou, doux, tout, bijou, où, goût'],
            ],
          },
          ex: [
            ['La moto roule beaucoup trop vite aujourd’hui.', 'The motorcycle is going way too fast today.'],
            ['Il fait chaud, mais l’eau est très douce !', 'It is warm, yet the water is very mild!'],
          ],
        },
      ),
      trap(
        b('Don’t confuse French « ou » [u] with French « u » [y]', 'Ne confondez pas « ou » [u] et « u » [y]'),
        b(
          'Hold the back of your tongue slightly low and pulled back for **ou [u]** (*tout, sous, beaucoup*), whereas **u [y]** (*tu, su, rue*) pushes the tongue tip forward behind your lower teeth. Keeping **ou** pure and deep also stops **mot / mou** and **beau / bout** from blurring together!',
          'Pour **ou [u]** (*tout, sous, beaucoup*), la langue reste à l’arrière ; pour **u [y]** (*tu, su, rue*), la pointe avance contre les dents du bas. Garder un **ou** profond et immobile empêche aussi de confondre **mot / mou** et **beau / bout** !',
        ),
      ),
      flash(
        b('Minimal pairs: pure [o] vs. pure [u]', 'Paires minimales : [o] pur contre [u] pur'),
        [
          ['mot [mo] / mou [mu]', b('word / soft — medium circle [o] vs tiny forward [u]', 'mot / mou — cercle moyen [o] contre paille [u]')],
          ['dos [do] / doux [du]', b('back / sweet, mild — keep both endings glide-free', 'dos / doux — deux fins nettes sans [w]')],
          ['beau [bo] / bout [bu]', b('handsome / tip, end — eau and ou must not merge', 'beau / bout — eau et ou restent bien distincts')],
          ['faux [fo] / fou [fu]', b('false / crazy — pure round [o] vs high tight [u]', 'faux / fou — [o] rond contre [u] très fermé')],
          ['tôt [to] / tout [tu]', b('early / all — same [t], crisp contrast in lip tension', 'tôt / tout — même [t], contraste net des lèvres')],
        ],
      ),
      mc(
        b('How should your lips move while pronouncing « photo » and « moto »?', 'Comment vos lèvres doivent-elles bouger en prononçant « photo » et « moto » ?'),
        [
          b('Hold one steady round shape on each “o” with zero final [w] squeeze', 'Tenir une forme ronde et fixe sur chaque « o », sans resserrement final en [w]'),
          b('Start with wide flat lips and close into a tight “w” at the end', 'Partir lèvres plates puis fermer vers un « w » à la fin'),
          b('Relax the second syllable into a faint English “uh” (“foh-tuh”)', 'Relâcher la deuxième syllabe en « euh » faible'),
          b('Push the lips back against the teeth like an English “oh-oo”', 'Tirer les lèvres en arrière pendant la voyelle'),
        ],
        {
          explain: b('Both o vowels in photo [foto] and moto [moto] are pure, steady, and equal in clarity.', 'Les deux o de photo [foto] et moto [moto] sont purs, stables et d’égale clarté.'),
        },
      ),
      mc(
        b('Which word contains the SAME vowel sound as « eau » [o]?', 'Quel mot contient exactement le MÊME son vocalique que « eau » [o] ?'),
        [
          b('chaud', 'chaud'),
          b('chou', 'chou'),
          b('tout', 'tout'),
          b('loup', 'loup'),
        ],
        {
          explain: b('« chaud » [ʃo] uses au = [o], matching « eau » [o]. Chou, tout, and loup all have [u].', '« chaud » [ʃo] (au = [o]) a le même son que « eau » [o], à la différence de chou, tout, loup [u].'),
        },
      ),
      sort(
        b('Sort each word by its vowel sound: [o] (o, ô, au, eau) or [u] (ou, où).', 'Classez chaque mot selon son son : [o] (o, ô, au, eau) ou [u] (ou, où).'),
        [b('Pure [o]', '[o] pur'), b('Pure [u]', '[u] pur')],
        [
          ['le gâteau', 0],
          ['le bijou', 1],
          ['bientôt', 0],
          ['bonjour', 1],
          ['la radio', 0],
          ['beaucoup', 1],
        ],
        {
          explain: b('gâteau, bientôt, radio carry [o]; bijou, bonjour, beaucoup carry [u].', 'gâteau, bientôt, radio portent [o] ; bijou, bonjour, beaucoup portent [u].'),
        },
      ),
      pairs(
        b('Match each pure [o] word with its minimal-pair twin in pure [u].', 'Associez chaque mot en [o] à son voisin en [u].'),
        [
          ['mot', 'mou'],
          ['dos', 'doux'],
          ['beau', 'bout'],
          ['faux', 'fou'],
          ['tôt', 'tout'],
        ],
        true,
      ),
      gap(
        P.complete,
        'Il fait ___ aujourd’hui : prends ta ___ et viens goûter ce ___ au chocolat !',
        [['chaud'], ['moto'], ['gâteau']],
        {
          choices: [
            ['chaud', 'doux', 'fou'],
            ['moto', 'bijou', 'bout'],
            ['gâteau', 'loup', 'tôt'],
          ],
          tr: b('It is hot today: grab your motorbike and come taste this chocolate cake!', 'Il fait chaud aujourd’hui : prends ta moto et viens goûter ce gâteau au chocolat !'),
          explain: b('Keep au ([o] in chaud), o ([o] in moto), and eau ([o] in gâteau) rounded and glide-free.', 'Gardez au (chaud), o (moto) et eau (gâteau) bien ronds sans glissement.'),
        },
      ),
      ord(
        P.order,
        'Bonjour, j’aime beaucoup ce beau gâteau.',
        {
          tr: b('Hello, I really like this lovely cake.', 'Bonjour, j’aime beaucoup ce beau gâteau.'),
          extra: ['doux'],
          explain: b('Contrast pure [u] in « bonjour, beaucoup » with pure [o] in « beau, gâteau ».', 'Opposez le [u] de « bonjour, beaucoup » au [o] de « beau, gâteau ».'),
        },
      ),
    ],
    [
      b('Set the circle before speaking: no [w] pinch at the end of o [o] or ou [u].', 'Formez le cercle avant de parler : aucun [w] à la fin de o [o] ou ou [u].'),
      b('o, ô, au, eau = [o] (medium circle); ou, où, oû = [u] (tight forward circle).', 'o, ô, au, eau = [o] (cercle moyen) ; ou, où, oû = [u] (petite paille avancée).'),
      b('Separate minimal pairs clearly: mot/mou, dos/doux, beau/bout, faux/fou, tôt/tout.', 'Séparez nettement mot/mou, dos/doux, beau/bout, faux/fou, tôt/tout.'),
    ],
    [
      ['le mot / mou', b('word [mo] / soft [mu]', 'mot [mo] / mou [mu]')],
      ['le dos / doux', b('back [do] / mild [du]', 'dos [do] / doux [du]')],
      ['beau / le bout', b('handsome [bo] / tip [bu]', 'beau [bo] / bout [bu]')],
      ['tôt / tout', b('early [to] / all [tu]', 'tôt [to] / tout [tu]')],
      ['beaucoup [boku]', b('a lot ([o] then [u], zero glide)', 'beaucoup ([o] puis [u] nets)')],
    ],
  ),

  lesson(
    C,
    3,
    ['clean-open-a-and-vowel-discipline', 'voyelle-a-nette-et-equilibre-vocalique'],
    b('Crisp a [a] & full multi-vowel clarity', 'Voyelle a [a] nette et tenue de chaque syllabe'),
    b('Keep French a [a] bright and stop swallowing unstressed vowels into English “uh”.', 'Garder un a [a] franc et éviter d’écraser les syllabes non accentuées en « uh ».'),
    [
      b('Produce bright front a [a] in papa, salade, matin without nasal drawl or “uh” reduction', 'Produire un a [a] net dans papa, salade, matin sans relâchement'),
      b('Give unstressed syllables their true vowel in chocolat, cinéma, banane, photo', 'Garder la vraie voyelle dans chocolat, cinéma, banane, photo sans avaler les syllabes'),
      b('Combine pure i, é, o, ou, and a smoothly in everyday café and travel exchanges', 'Enchaîner i, é, o, ou et a avec netteté dans un dialogue du quotidien'),
    ],
    13,
    [
      card(
        b('Stop turning French syllables into English “uh”!', 'Cessez de transformer les syllabes en « uh » !'),
        b(
          'English reduces unstressed vowels to a lazy schwa (“ba-nuh-nuh”, “chaw-kuh-lit”, “si-nuh-muh”). **French never reduces clear written vowels like a, i, é, o, ou!** Every syllable gets its full, crisp colour at equal energy, with the last syllable slightly longer: **ba-na-ne** [ba-nan], **cho-co-lat** [ʃɔ-kɔ-la], **ci-né-ma** [si-ne-ma], **pa-pa** [pa-pa]. Open your jaw cleanly on **a [a]** (*salade, table, date*) so it stays bright and forward.',
          'L’anglais affaiblit les syllabes non accentuées en « euh » mou (*« ba-nuh-nuh »*, *« cho-cuh-lit »*). **Le français garde la couleur exacte de chaque voyelle écrite (a, i, é, o, ou) !** Chaque syllabe reçoit une articulation franche, avec un léger allongement sur la dernière : **ba-na-ne** [ba-nan], **cho-co-lat** [ʃɔ-kɔ-la], **ci-né-ma** [si-ne-ma], **pa-pa** [pa-pa]. Ouvrez franchement la mâchoire sur **a [a]** (*salade, table, date*).',
        ),
        {
          ex: [
            ['À la radio, ils parlent du cinéma et du chocolat.', 'On the radio, they are talking about cinema and chocolate.'],
            ['La salade de tomates et la banane sont sur la table.', 'The tomato salad and the banana are on the table.'],
          ],
        },
      ),
      tip(
        b('Syllable-by-syllable metronome trick', 'L’astuce du métronome syllabique'),
        b(
          'Tap the table lightly once per syllable as you say **to-ma-te**, **ci-né-ma**, **cho-co-lat**, **ca-fé au lait**. Give every tap the same crisp vowel clarity—no rushed swallow in the middle—and only stretch the final tap slightly.',
          'Tapez doucement la table à chaque syllabe : **to-ma-te**, **ci-né-ma**, **cho-co-lat**. Donnez la même netteté à chaque frappe, sans avaler la syllabe du milieu, et allongez seulement la dernière.',
        ),
      ),
      flash(
        b('Multi-syllable pure-vowel checklist', 'Mots pièges à voyelles toutes nettes'),
        [
          ['banane [banan]', b('two bright [a] vowels—never “buh-na-nuh”', 'deux [a] bien ouverts, sans écraser le premier')],
          ['cinéma [sinema]', b('clear [i], pure [e], open [a]—never “si-nuh-ma”', '[i] net, [e] pur, [a] franc, sans « uh » au milieu')],
          ['chocolat [ʃɔkɔla]', b('three full syllables—keep the middle [ɔ] clear', 'trois syllabes égales, gardez le [ɔ] du milieu')],
          ['salade [salad]', b('two identical bright [a] sounds', 'deux [a] francs et identiques')],
          ['animal [animal]', b('bright [a], crisp [i], bright [a]—never “a-nuh-mul”', '[a], [i] et [a] tous bien prononcés')],
        ],
      ),
      mc(
        b('Why does « cinéma » often sound foreign when spoken by English beginners?', 'Pourquoi « cinéma » sonne-t-il souvent étranger chez un débutant anglophone ?'),
        [
          b('They reduce the middle é to a weak “uh” and glide the final syllable', 'On affaiblit le é du milieu en « euh » faible et on glisse sur la fin'),
          b('Because the letter c in cinéma is pronounced like a hard k', 'Parce que le c de cinéma se prononce comme un k'),
          b('Because French stresses the very first syllable strongly', 'Parce que le français accentue fortement la première syllabe'),
          b('Because the final -a is silent in French', 'Parce que le -a final est muet en français'),
        ],
        {
          explain: b('In French, every written vowel keeps its full sound: [si-ne-ma], with gentle lengthening only on -ma.', 'Chaque voyelle garde son timbre plein : [si-ne-ma], avec un léger allongement sur -ma.'),
        },
      ),
      sort(
        b('Sort each word by the vowel sound heard on its FINAL pronounced syllable.', 'Classez chaque mot selon la voyelle de sa DERNIÈRE syllabe prononcée.'),
        [b('Ends in [a]', 'Finit en [a]'), b('Ends in [e]', 'Finit en [e]'), b('Ends in [o] or [u]', 'Finit en [o] ou [u]')],
        [
          ['le cinéma', 0],
          ['le café', 1],
          ['le gâteau', 2],
          ['le chocolat', 0],
          ['la clé', 1],
          ['le bijou', 2],
        ],
        {
          explain: b('cinéma, chocolat end in [a]; café, clé end in [e]; gâteau [o] and bijou [u] end in rounded back vowels.', 'cinéma, chocolat finissent en [a] ; café, clé en [e] ; gâteau [o] et bijou [u].'),
        },
      ),
      pairs(
        b('Match each pure-vowel word with its phonetic check.', 'Associez chaque mot à son point de contrôle vocalique.'),
        [
          ['banane', b('two open [a] sounds, no “buh-”', 'deux [a] francs, sans « euh » initial')],
          ['vélo', b('pure [e] + pure [o], zero glides', '[e] pur + [o] pur, aucun glissement')],
          ['bijou', b('tight [i] + projected [u]', '[i] net + [u] projeté vers l’avant')],
          ['chocolat', b('clear middle [ɔ], open final [a]', '[ɔ] central bien clair, [a] final ouvert')],
          ['salade', b('equal bright [a] on both syllables', 'deux [a] clairs et égaux')],
        ],
      ),
      gap(
        P.complete,
        'Ce soir, nous allons au ___ après une bonne ___ et un gâteau au ___.',
        [['cinéma'], ['salade'], ['chocolat']],
        {
          choices: [
            ['cinéma', 'café', 'bijou'],
            ['salade', 'moto', 'banane'],
            ['chocolat', 'midi', 'vélo'],
          ],
          tr: b('Tonight we are going to the cinema after a nice salad and a chocolate cake.', 'Ce soir, nous allons au cinéma après une bonne salade et un gâteau au chocolat.'),
          explain: b('Practise every syllable without swallowing: ci-né-ma, sa-la-de, cho-co-lat.', 'Articulez chaque syllabe : ci-né-ma, sa-la-de, cho-co-lat.'),
        },
      ),
      dlg(
        b('Weekend market plans', 'Projets de marché et de cinéma'),
        b('Nina and Hugo read their shopping list slowly, keeping every French vowel steady.', 'Nina et Hugo passent en revue leur liste en gardant des voyelles pures.'),
        [['Nina', 'f2'], ['Hugo', 'm2']],
        [
          [0, 'Pour le pique-nique à midi, j’ai pris une salade, des tomates et quatre bananes !', 'For the noon picnic, I got a salad, tomatoes, and four bananas!'],
          [1, {
            options: [
              'Super ! Moi j’apporte du chocolat, du thé glacé et un beau gâteau.',
              'Oui, à cinéma cho-cuh-lit sans deux salades.',
              'Merci, j’achète un bijou mou pour la radio.',
            ],
            explain: b('Notice how « chocolat, thé glacé, beau, gâteau » chain [a], [e], and [o] with clean syllable rhythm.', '« chocolat, thé glacé, beau, gâteau » enchaînent [a], [e] et [o] avec netteté.'),
          }],
          [0, 'Et après le pique-nique, on va au cinéma à vélo ?', 'And after the picnic, shall we ride our bikes to the cinema?'],
          [1, 'Oui, à tout à l’heure devant la boulangerie !', 'Yes, see you shortly in front of the bakery!'],
        ],
      ),
    ],
    [
      b('French never reduces written vowels to “uh” (schwa): keep banana = [ba-nan], chocolate = [ʃɔ-kɔ-la].', 'Le français n’écrase pas les voyelles écrites en « uh » : gardez chaque syllabe claire.'),
      b('Open cleanly on [a] (salade, papa, cinéma) with relaxed, forward tongue.', 'Ouvrez franchement sur [a] (salade, papa, cinéma).'),
      b('Even rhythm + frozen lips = instant A1 accent clarity on i, é, o, ou, a.', 'Rythme régulier + lèvres stables = netteté immédiate sur i, é, o, ou, a.'),
    ],
    [
      ['la banane [banan]', b('banana (bright [a] on both syllables)', 'banane (deux [a] bien clairs)')],
      ['le cinéma [sinema]', b('cinema (no middle “uh”)', 'cinéma (aucune voyelle avalée)')],
      ['le chocolat [ʃɔkɔla]', b('chocolate (three crisp vowels)', 'chocolat (trois syllabes nettes)')],
      ['la salade [salad]', b('salad (open forward [a])', 'salade ([a] net et ouvert)')],
    ],
  ),
];

export default lessons;
