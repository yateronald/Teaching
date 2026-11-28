import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Most learners struggle with French R because they try to gargle at the back of their throat—or curl their tongue backward like an English R. This A2 clinic teaches the gentle uvular friction behind Paris and Montréal French and drills smooth consonant clusters (pr, tr, cr, gr, vr) and final Rs (partir, merci) without strain.',
    'On bloque souvent sur le R français parce qu’on veut racler la gorge ou rouler la langue en arrière comme en anglais. Ce cours A2 vous montre la friction douce du R uvulaire, puis entraîne les groupes de consonnes (pr, tr, cr, gr, vr) et les R finaux (partir, merci) sans effort ni tension.',
  ),
  outcomes: [
    b('Anchor the tongue tip behind your bottom teeth to produce a soft, effortless French R [ʁ]', 'Caler la pointe de la langue derrière les dents du bas pour un R [ʁ] doux et sans tension'),
    b('Pronounce initial clusters (prendre, travail, grand, vrai) smoothly without inserting extra “uh”', 'Articuler les groupes initiaux (prendre, travail, grand, vrai) sans ajouter de voyelle parasite'),
    b('Spot the automatic breathy shift after p, t, c, f vs. voiced R after b, d, g, v', 'Sentir le R soufflé après p, t, c, f contre le R voisé après b, d, g, v'),
    b('Handle coda and final Rs (partir, merci, toujours) vs. silent -er infinitives (parler)', 'Maîtriser le R en fin de syllabe (partir, merci, toujours) face à -er muet (parler)'),
  ],
};

const C = 'pr-french-r-clusters';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['uvular-r-without-throat-strain', 'produire-le-r-sans-forcer-la-gorge'],
    b('Soft uvular R without throat strain', 'Un R uvulaire doux sans forcer la gorge'),
    b('Anchor your tongue tip down and let gentle air glide past the soft palate.', 'Laisser la pointe de la langue en bas et faire passer un souffle léger au fond de la bouche.'),
    [
      b('Keep the tongue tip touching your lower front teeth—never curled up for English [ɹ]', 'Garder la pointe de langue contre les dents du bas sans la recourber'),
      b('Replace harsh throat gargling with light friction on a sigh (rue, rire, Paris, bureau)', 'Remplacer le raclement de gorge par une friction douce sur un soupir (rue, rire, Paris)'),
      b('Place pure vowels cleanly around single R between vowels (bureau, orange, garage)', 'Enchaîner voyelles pures et R intervocalique doux (bureau, orange, garage)'),
    ],
    13,
    [
      card(
        b('Stop gargling! Where French R actually lives', 'Arrêtez de racler ! Où naît vraiment le R français'),
        b(
          'An English *r* curls the tip of the tongue upward toward the centre of the mouth. A French **R [ʁ]** does the **exact opposite**: 1) **Glue the tip of your tongue lightly behind your bottom front teeth** and keep it parked there! 2) Raise only the **back** of your tongue gently toward the soft palate (like starting a very soft *k* or breathing onto glasses to fog them). 3) Let air flow smoothly—**zero scraping, zero tension**. Between two vowels (*Paris, bureau, garage, orange*), it sounds almost like a velvet hum!',
          'Pour le R anglais, la pointe de la langue se relève vers le milieu du palais. Le **R français [ʁ]** fait tout l’inverse : 1) **Collez doucement la pointe de la langue derrière les dents du bas** et ne la décollez pas ! 2) Montez légèrement l’**arrière** de la langue vers le voile du palais (comme un soupir pour embuer des lunettes). 3) Laissez passer l’air **sans racler ni serrer la gorge**. Entre deux voyelles (*Paris, bureau, garage, orange*), c’est une caresse sonore très douce !',
        ),
        {
          table: {
            head: [b('Position', 'Position'), b('Feel', 'Sensation'), b('Practice words', 'Mots clés')],
            rows: [
              [b('Initial R-', 'R initial'), b('Light voiced hum, tip down', 'Souffle voisé léger, pointe en bas'), 'rue, rouge, rire, radio, riz'],
              [b('Between vowels (-r-)', 'R entre voyelles'), b('Softest glide—nearly disappears into vowel', 'Très doux, presque fondu dans la voyelle'), 'Paris, bureau, garage, orange, mari'],
            ],
          },
          ex: [
            ['La rue est rouge à Paris.', 'The street is red in Paris.'],
            ['Mon mari arrive au bureau avec des oranges.', 'My husband arrives at the office with oranges.'],
          ],
        },
      ),
      tip(
        b('The “gg-ah” & cold-mirror warm-up', 'L’échauffement du soupir doux'),
        b(
          'Say **“ah-ga-ah-ra”** softly while keeping your tongue tip resting against your lower teeth. Notice how close the tongue back for soft **g** is to **R**! Now keep the same spot, open the passage just a millimetre so air slips through smoothly, and glide into **ra, ri, ro, rou, rue**.',
          'Prononcez doucement **« a-ga-a-ra »** pointe de langue collée aux dents du bas : la zone de contact du **g** doux est toute proche du **R** ! Laissez juste un millimètre d’air glisser et enchaînez **ra, ri, ro, rou, rue** sans aucune raideur.',
        ),
      ),
      flash(
        b('Gentle single-R practice words', 'Mots doux avec un R simple'),
        [
          ['la rue [ʁy]', b('the street — tip down, round forward [y]', 'la rue — pointe en bas, [y] projeté')],
          ['rire [ʁiʁ]', b('to laugh — gentle start and soft breathy release', 'rire — attaque douce et souffle léger final')],
          ['Paris [paʁi]', b('Paris — soft intervocalic R between a and i', 'Paris — R très doux entre a et i')],
          ['le bureau [byʁo]', b('the office / desk — smooth R before pure [o]', 'le bureau — R fluide devant [o] pur')],
          ['une orange [ɔʁɑ̃ʒ]', b('an orange — keep R light before nasal [ɑ̃]', 'une orange — R léger devant la nasale [ɑ̃]')],
        ],
      ),
      mc(
        b('Where should the TIP of your tongue rest when making a standard French R [ʁ]?', 'Où doit rester la POINTE de votre langue pour un R français standard [ʁ] ?'),
        [
          b('Resting gently behind your lower front teeth', 'Posée doucement derrière les incisives du bas'),
          b('Curled upward toward the middle of the roof of your mouth', 'Recourbée vers le haut au milieu du palais'),
          b('Tapping rapidly against the upper gum ridge', 'En train de battre rapidement contre la gencive du haut'),
          b('Pressed outward between your upper and lower teeth', 'Serrée entre les dents du haut et du bas'),
        ],
        {
          explain: b('Parking the tongue tip behind the bottom teeth prevents any English retroflex curl and relaxes the throat.', 'Caler la pointe derrière les dents du bas empêche le R anglais et détend la gorge.'),
        },
      ),
      sort(
        b('Sort each word by where the gentle single R appears.', 'Classez chaque mot selon la place du R simple.'),
        [b('Word-initial R', 'R en début de mot'), b('R between two vowels', 'R entre deux voyelles')],
        [
          ['la radio', 0],
          ['le bureau', 1],
          ['rouge', 0],
          ['le garage', 1],
          ['la rue', 0],
          ['Paris', 1],
        ],
      ),
      pairs(
        b('Match each single-R word with its key pronunciation tip.', 'Associez chaque mot à son repère d’articulation.'),
        [
          ['Paris', b('ultra-light R between bright [a] and [i]', 'R très léger entre [a] et [i]')],
          ['bureau', b('soft R flowing into glide-free [o]', 'R doux vers un [o] sans glissement')],
          ['rue', b('gentle R with tip down into round [y]', 'R pointe en bas vers [y] arrondi')],
          ['orange', b('smooth middle R before open nasal [ɑ̃]', 'R fluide devant la nasale [ɑ̃]')],
          ['rire', b('light start and airy soft finish', 'attaque douce et fin aérienne')],
        ],
      ),
      gap(
        P.complete,
        'Ce matin à ___, je bois un jus d’___ au ___ avant de marcher dans la ___ calme.',
        [['Paris'], ['orange'], ['bureau'], ['rue']],
        {
          choices: [
            ['Paris', 'garage', 'radio'],
            ['orange', 'rouge', 'rire'],
            ['bureau', 'rue', 'Paris'],
            ['rue', 'orange', 'radio'],
          ],
          tr: b('This morning in Paris, I drink an orange juice at the office before walking down the quiet street.', 'Ce matin à Paris, je bois un jus d’orange au bureau avant de marcher dans la rue calme.'),
          explain: b('Notice how smooth every single R stays when your tongue tip rests quietly down.', 'Notez la fluidité de chaque R quand la pointe de la langue reste en bas.'),
        },
      ),
      ord(
        P.order,
        'La voiture rouge arrive au garage à Paris.',
        {
          tr: b('The red car arrives at the garage in Paris.', 'La voiture rouge arrive au garage à Paris.'),
          extra: ['bureau'],
          explain: b('Every R in « voiture, rouge, arrive, garage, Paris » uses the same relaxed back-of-tongue glide.', 'Tous les R de la phrase gardent la même friction douce sans serrer la gorge.'),
        },
      ),
    ],
    [
      b('Park the tongue tip behind your bottom teeth—never curl it upward.', 'Gardez la pointe de la langue derrière les dents du bas : ne la recourbez jamais.'),
      b('French R is gentle airflow at the soft palate, never harsh throat scraping.', 'Le R est un souffle doux près du voile du palais, jamais un raclement brutal.'),
      b('Between two vowels (Paris, bureau, garage), keep R light and silky.', 'Entre deux voyelles (Paris, bureau, garage), allégez le R au maximum.'),
    ],
    [
      ['la rue [ʁy]', b('street (tip down, soft R)', 'rue (pointe en bas, R doux)')],
      ['Paris [paʁi]', b('Paris (intervocalic velvet R)', 'Paris (R intervocalique très doux)')],
      ['le bureau [byʁo]', b('office / desk', 'bureau')],
      ['le garage [gaʁaʒ]', b('garage (middle R + [ʒ])', 'garage')],
    ],
  ),

  lesson(
    C,
    2,
    ['initial-clusters-pr-tr-cr-gr-vr', 'groupes-initiaux-pr-tr-cr-gr-vr'],
    b('Initial clusters: pr, tr, cr, gr, vr', 'Groupes initiaux : pr, tr, cr, gr, vr'),
    b('Tackle prendre, travail, croire, grand, and vrai smoothly with zero extra vowel in between.', 'Articuler prendre, travail, croire, grand et vrai d’un bloc sans voyelle parasite.'),
    [
      b('Use the voiceless whisper secret after p, t, c, f (prendre, très, croire, froid)', 'Exploiter le souffle sourd automatique après p, t, c, f (prendre, très, croire, froid)'),
      b('Keep voiced vibration smooth after b, d, g, v (bras, droit, grand, vrai)', 'Maintenir un R doucement voisé après b, d, g, v (bras, droit, grand, vrai)'),
      b('Eliminate the phantom “uh” between consonant and R (prendre ≠ “puh-rendre”)', 'Supprimer le « euh » parasite entre la consonne et le R (prendre ≠ « peu-rendre »)'),
    ],
    13,
    [
      card(
        b('The two-family secret behind French R clusters', 'Le secret des deux familles de groupes avec R'),
        b(
          'Why does **très** feel easier once you stop trying to vibrate your throat? Because French R automatically matches the consonant in front of it! 1) After **voiceless consonants p, t, c, f** (*prendre, très, croire, froid*), your vocal cords stay OFF during the R, turning it into a **soft whispery puff [χ]**—like clearing fog gently right off the consonant! 2) After **voiced consonants b, d, g, v** (*bras, droit, grand, vrai*), your vocal cords hum smoothly through both letters **[ʁ]**. Crucially: **prepare the R tongue position BEFORE you release the p/t/g/v** so no “uh” sneaks between them!',
          'Pourquoi **très** devient-il facile dès qu’on cesse de forcer la voix ? Parce que le R s’accorde avec la consonne qui le précède ! 1) Après **p, t, c, f** (*prendre, très, croire, froid*), les cordes vocales ne vibrent pas : le R devient un **souffle doux [χ]** qui prolonge la consonne ! 2) Après **b, d, g, v** (*bras, droit, grand, vrai*), les cordes vibrent ensemble dans un **[ʁ]** fluide. Règle d’or : **placez l’arrière de la langue pour le R AVANT de relâcher le p, t, g ou v**, pour ne jamais insérer de « euh » !',
        ),
        {
          table: {
            head: [b('Family', 'Famille'), b('Throat setting', 'Cordes vocales'), b('Cluster examples', 'Groupes et exemples')],
            rows: [
              ['p, t, c, f + R', b('Voiceless whisper [χ] (easy air release!)', 'Souffle sourd [χ] sans vibration'), 'prendre, prix, travail, très, croire, froid'],
              ['b, d, g, v + R', b('Smooth voiced glide [ʁ]', 'Glissement voisé doux [ʁ]'), 'bras, bruit, droit, drôle, grand, gris, vrai'],
            ],
          },
          ex: [
            ['Je vais prendre un grand café très froid.', 'I’m going to have a big, very cold coffee.'],
            ['C’est vrai : ce travail est vraiment pratique !', 'It’s true: this job is really practical!'],
          ],
        },
      ),
      trap(
        b('Never insert a phantom “uh” inside pr- or gr-!', 'Zéro voyelle parasite entre la consonne et le R !'),
        b(
          'Saying *“puh-rendre”* or *“guh-rand”* adds an unwanted extra syllable. Prepare the back of your tongue for R *while* your lips are still shut for **p** (*prendre*) or **v** (*vrai*). Release both into the vowel in one crisp burst: **prendre** = 1 syllable, **grand** = 1 syllable, **vrai** = 1 syllable!',
          'Dire *« peu-rendre »* ou *« gueu-rand »* ajoute une syllabe qui n’existe pas ! Préparez l’arrière de la langue *pendant* que les lèvres sont encore fermées sur **p** (*prendre*) ou **v** (*vrai*), puis libérez le tout en une seule syllabe : **prendre**, **grand**, **vrai**.',
        ),
      ),
      flash(
        b('Core initial R clusters', 'Groupes initiaux essentiels avec R'),
        [
          ['prendre [pχɑ̃dʁ]', b('to take — whispery voiceless R right off p', 'prendre — souffle sourd juste après p')],
          ['le travail [tχavaj]', b('work — crisp t + airy [χ], zero “uh”', 'travail — t + souffle [χ] sans « euh »')],
          ['croire [kχwaʁ]', b('to believe — soft back release k + χ + wa', 'croire — enchaînement k + χ + wa')],
          ['grand [gʁɑ̃]', b('big, tall — pre-positioned g + voiced R, 1 syllable', 'grand — g + R voisé d’un seul bloc')],
          ['vrai [vʁɛ]', b('true — bottom lip touches upper teeth while R readies', 'vrai — v + R en une seule syllabe')],
        ],
      ),
      mc(
        b('Why does the R in « très » and « prix » sound lighter and breathier than the R in « grand » and « vrai »?', 'Pourquoi le R de « très » et « prix » sonne-t-il plus soufflé que celui de « grand » et « vrai » ?'),
        [
          b('p, t, c, f are voiceless, so R naturally devoices into a gentle whisper [χ]', 'p, t, c, f sont sourdes, donc le R devient naturellement un souffle doux [χ]'),
          b('Because the R in très and prix is completely silent', 'Parce que le R est totalement muet après t et p'),
          b('Because French adds an extra silent vowel inside grand and vrai', 'Parce qu’on ajoute une voyelle entre g et r dans grand'),
          b('Because R after t must be rolled with the tip of the tongue', 'Parce qu’il faut rouler le R avec la pointe après t'),
        ],
        {
          explain: b('Progressive assimilation: voiceless stops (p, t, c, f) turn R into soft voiceless [χ], making clusters much easier!', 'Assimilation naturelle : après p, t, c, f (sourdes), le R se prononce en souffle doux [χ].'),
        },
      ),
      conj(
        'prendre',
        b('Present tense (keep smooth pr- on every form)', 'Présent (garder pr- fluide partout)'),
        [
          ['je', 'prends'],
          ['tu', 'prends'],
          ['il', 'prend'],
          ['nous', 'prenons'],
          ['vous', 'prenez'],
          ['ils', 'prennent'],
        ],
        {
          given: [0, 3],
          prompt: b('Conjugate prendre in the present tense—keep a smooth initial pr- cluster across all six forms!', 'Conjuguez prendre au présent en gardant un groupe pr- fluide sans voyelle parasite !'),
          explain: b('je/tu prends [pχɑ̃], nous prenons [pχənɔ̃], ils prennent [pχɛn]—every form begins with one crisp pr- burst!', 'je/tu prends [pχɑ̃], nous prenons, ils prennent : attaquez toujours pr- d’un seul élan !'),
        },
      ),
      sort(
        b('Sort each cluster word by whether R turns breathy/voiceless [χ] or stays voiced [ʁ].', 'Classez chaque mot : R soufflé après sourde [χ] ou R voisé après sonore [ʁ].'),
        [b('Voiceless breathy [χ] (p, t, c, f)', 'R soufflé [χ] (p, t, c, f)'), b('Voiced [ʁ] (b, d, g, v)', 'R voisé [ʁ] (b, d, g, v)')],
        [
          ['prendre', 0],
          ['grand', 1],
          ['le travail', 0],
          ['vrai', 1],
          ['froid', 0],
          ['le bras', 1],
        ],
      ),
      pairs(
        b('Match each R-cluster word with a close word that lacks R so you hear the contrast.', 'Associez chaque mot à groupe avec R à un voisin sans R.'),
        [
          ['prix', 'pis'],
          ['très', 'tes'],
          ['froid', 'foi'],
          ['grand', 'gant'],
          ['vrai', 'vais'],
        ],
        true,
      ),
      gap(
        P.complete,
        'C’est ___ : je vais ___ le ___ de huit heures pour arriver au ___ sans ___.',
        [['vrai'], ['prendre'], ['train'], ['travail'], ['stress']],
        {
          choices: [
            ['vrai', 'grand', 'froid'],
            ['prendre', 'croire', 'briller'],
            ['train', 'bras', 'prix'],
            ['travail', 'droit', 'gris'],
            ['stress', 'frère', 'bruit'],
          ],
          tr: b('It’s true: I am going to take the eight o’clock train to get to work without stress.', 'C’est vrai : je vais prendre le train de huit heures pour arriver au travail sans stress.'),
          explain: b('Drill five smooth clusters in one sentence: vrai [vʁ], prendre [pχ], train [tχ], travail [tχ], stress [stʁ].', 'Enchaînez cinq groupes fluides : vrai, prendre, train, travail, stress.'),
        },
      ),
      dlg(
        b('Early morning commute', 'Départ matinal pour le travail'),
        b('Claire and Bruno practise pr-, tr-, gr-, and vr- clusters naturally.', 'Claire et Bruno enchaînent pr-, tr-, gr- et vr- sans effort dans un échange matinal.'),
        [['Claire', 'f2'], ['Bruno', 'm']],
        [
          [0, 'Bruno, il fait vraiment froid ce matin ! Tu prends le grand parapluie gris ?', 'Bruno, it’s really cold this morning! Are you taking the big grey umbrella?'],
          [1, {
            options: [
              'Oui, c’est plus pratique ! Et je dois prendre le train très tôt pour finir un gros travail.',
              'Non, je dis « peu-rendre » le « gueu-rand » café de « te-rès » loin.',
              'Oui, mon bras croit que merci part sans prix.',
            ],
            explain: b('« pratique, prendre, train, très, gros, travail » chains voiceless and voiced clusters cleanly.', '« pratique, prendre, train, très, gros, travail » enchaîne les deux familles de groupes.'),
          }],
          [0, 'Bon courage ! Crois-tu que le projet sera prêt vendredi ?', 'Good luck! Do you think the project will be ready Friday?'],
          [1, 'Franchement, oui—à vendredi pour fêter ça !', 'Honestly, yes—see you Friday to celebrate!'],
        ],
      ),
    ],
    [
      b('After voiceless p, t, c, f, French R naturally whispers as soft [χ]—never force throat vibration.', 'Après p, t, c, f, le R s’assourdit naturellement en souffle doux [χ] sans forcer.'),
      b('After voiced b, d, g, v, let voice flow smoothly through [ʁ].', 'Après b, d, g, v, gardez un glissement voisé et fluide [ʁ].'),
      b('Pre-position R before releasing the first consonant so no “uh” sneaks inside pr, tr, gr, or vr.', 'Préparez le R avant de lâcher la première consonne pour éviter toute voyelle parasite.'),
    ],
    [
      ['prendre [pχɑ̃dʁ]', b('to take (voiceless pr-, soft final -dr)', 'prendre (pr- soufflé, -dr doux)')],
      ['le travail [tχavaj]', b('work (1-beat tr-, never “tuh-ravail”)', 'travail (tr- d’un bloc)')],
      ['grand [gʁɑ̃]', b('big / tall (voiced gr- + open [ɑ̃])', 'grand (gr- voisé + [ɑ̃])')],
      ['vrai [vʁɛ]', b('true (voiced vr- + open [ɛ])', 'vrai (vr- voisé + [ɛ])')],
      ['froid [fχwa]', b('cold (voiceless fr- + [wa])', 'froid (fr- soufflé + [wa])')],
    ],
  ),

  lesson(
    C,
    3,
    ['final-and-coda-r-partir-merci', 'r-en-fin-de-syllabe-partir-merci'],
    b('Final & syllable-ending R: partir, merci, toujours', 'Le R en fin de syllabe : partir, merci, toujours'),
    b('Say mid-word and final Rs gently without swallowing vowels or misreading -er verbs.', 'Prononcer avec douceur le R final ou interne sans confondre -ir et infinitifs en -er.'),
    [
      b('Articulate coda Rs smoothly without clamping your throat in partir, merci, porte, sortir', 'Articuler avec souplesse le R interne et final dans partir, merci, porte, sortir'),
      b('Know when final -r is silent (-er verbs: parler, manger) vs. pronounced (-ir/-oir/-er nouns: partir, mer, hiver)', 'Distinguer -er muet des verbes (parler) du R prononcé (partir, mer, hiver)'),
      b('Glide final R smoothly into a following vowel via enchaînement (pour elle, sur un banc, partir ensemble)', 'Lier le R final à la voyelle suivante par enchaînement fluide (pour elle, partir ensemble)'),
    ],
    13,
    [
      card(
        b('Syllable-ending R: keep the vowel pure, add a soft breathy tail', 'Le R en fin de syllabe : voyelle pure puis souffle doux'),
        b(
          'In English, an *r* at the end of a syllable (*car, park, door*) curls the tongue early and warps the vowel before it. In French (**partir, merci, porte, jour, toujours**), say the **full pure vowel FIRST**, keep your tongue tip down, and only add a **gentle whispery brush of R** right at the release! Watch one golden spelling rule too: **-er infinitives and words like boulanger / dernier drop the final -r completely** (*parler* = [paʁle]), whereas **-ir, -oir, -eur, -our**, and short nouns like **mer, hiver, fier, cher** ALWAYS pronounce the R (*partir* = [paʁtiʁ], *mer* = [mɛʁ])!',
          'En anglais, un *r* en fin de syllabe tord la voyelle qui précède. En français (**partir, merci, porte, jour, toujours**), émettez d’abord la **voyelle bien pure**, pointe de langue en bas, puis effleurez un **léger souffle de R** pour clore la syllabe ! Côté graphie : **les infinitifs en -er** (*parler, manger*) et les mots en *-ier* (*boulanger, dernier*) ont un **-r muet** (= [e]), alors que **-ir, -oir, -eur, -our** et **mer, hiver, fier, cher** prononcent toujours le R !',
        ),
        {
          table: {
            head: [b('Pattern', 'Modèle'), b('Final R?', 'R final ?'), b('Examples', 'Exemples')],
            rows: [
              ['-r + consonant (coda)', b('Soft brush before consonant', 'Souffle léger avant la consonne'), 'partir, merci, porte, mardi, mercredi'],
              ['-ir / -oir / -our / -eur', b('Pronounced gentle R', 'R doux bien prononcé'), 'sortir, voir, jour, toujours, bonheur'],
              ['mer, hiver, cher, fier', b('Pronounced R + open [ɛ]', 'R prononcé + [ɛ] ouvert'), 'la mer, l’hiver, très cher, fier'],
              ['-er verbs / -ier nouns', b('SILENT R → pure [e]', 'R MUET → [e] pur'), 'parler, manger, dernier, premier, boulanger'],
            ],
          },
          ex: [
            ['Merci ! Je vais partir à la mer pour voir mes amis.', 'Thanks! I’m going to leave for the sea to see my friends.'],
            ['Pour elle, partir ensemble mardi matin est toujours un bonheur.', 'For her, leaving together Tuesday morning is always a joy.'],
          ],
        },
      ),
      trap(
        b('Don’t confuse « parler » [e] with « partir » [iʁ]—and glide R into vowels!', 'Ne prononcez pas le r de « parler », mais enchaînez celui de « pour elle » !'),
        b(
          'Two quick checkpoints: 1) Never pronounce an R at the end of **parler, aller, manger, travailler** (all end cleanly in pure **[e]**). 2) When a pronounced final R meets a word starting with a vowel (**pour elle, sur un banc, partir à midi**), link them smoothly in one continuous syllable: **pou-relle**, **su-run**, **par-ti-rà** (*enchaînement*)!',
          'Deux réflexes clés : 1) Le **-r** final des infinitifs en **-er** (*parler, aller, travailler*) est toujours muet ([e] pur). 2) Quand un R prononcé rencontre une voyelle suivante (**pour elle, sur un banc, partir à midi**), enchaînez sans pause : **pou-relle**, **su-run**, **par-ti-rà** !',
        ),
      ),
      flash(
        b('Coda & final R essentials', 'R interne et final : mots clés'),
        [
          ['partir [paʁtiʁ]', b('to leave — pure [a], soft R, pure [i], breathy final R', 'partir — [a] pur, R doux, [i] pur, R final léger')],
          ['merci [mɛʁsi]', b('thank you — open [ɛ] + soft R before [s]', 'merci — [ɛ] ouvert + R léger devant [s]')],
          ['toujours [tuʒuʁ]', b('always — pure [u] + soft breathy R release', 'toujours — [u] pur + R final léger')],
          ['parler [paʁle]', b('to speak — middle R spoken, final -r SILENT!', 'parler — R interne prononcé, -r final MUET !')],
          ['la mer / l’hiver [mɛʁ / ivɛʁ]', b('the sea / winter — short nouns keep final R + [ɛ]', 'la mer / l’hiver — R final bien prononcé')],
        ],
      ),
      mc(
        b('In which word is the written letter « r » at the VERY END completely SILENT?', 'Dans quel mot la lettre « r » tout à la FIN est-elle complètement MUETTE ?'),
        [
          b('travailler', 'travailler'),
          b('partir', 'partir'),
          b('l’hiver', 'l’hiver'),
          b('toujours', 'toujours'),
        ],
        {
          explain: b('Regular -er infinitives like « travailler » drop final -r and end in pure [e], whereas partir, hiver, and toujours pronounce their final R.', 'Les infinitifs en -er comme « travailler » ont un -r final muet [e], contrairement à partir, hiver et toujours.'),
        },
      ),
      sort(
        b('Sort each word by whether its FINAL written -r is Pronounced or Silent.', 'Classez chaque mot selon que son -r FINAL est prononcé ou muet.'),
        [b('Final -r PRONOUNCED', '-r final PRONONCÉ'), b('Final -r SILENT [e]', '-r final MUET [e]')],
        [
          ['partir', 0],
          ['parler', 1],
          ['la mer', 0],
          ['manger', 1],
          ['bonjour', 0],
          ['le boulanger', 1],
        ],
        {
          explain: b('partir, mer, bonjour sound final R; parler, manger (-er verbs), boulanger (-er job noun) end in silent -r = [e].', 'partir, mer, bonjour prononcent le R ; parler, manger et boulanger finissent en [e] sans R.'),
        },
      ),
      pairs(
        b('Match each phrase containing a final R with its smooth enchaînement rhythm.', 'Associez chaque groupe avec son découpage fluide par enchaînement.'),
        [
          ['pour elle', b('flows smoothly as « pou-relle »', 'enchaîne en « pou-relle »')],
          ['sur un banc', b('flows smoothly as « su-run banc »', 'enchaîne en « su-run banc »')],
          ['partir ensemble', b('flows smoothly as « par-ti-rensemble »', 'enchaîne en « par-ti-rensemble »')],
          ['un cher ami', b('flows smoothly as « chè-rami »', 'enchaîne en « chè-rami »')],
        ],
      ),
      gap(
        P.complete,
        '___ beaucoup ! Demain, je dois ___ tôt pour ___ voir la ___ avant l’___.',
        [['Merci'], ['partir'], ['aller'], ['mer'], ['hiver']],
        {
          choices: [
            ['Merci', 'Parler', 'Boulanger'],
            ['partir', 'manger', 'travailler'],
            ['aller', 'voir', 'courir'],
            ['mer', 'porter', 'parler'],
            ['hiver', 'dernier', 'premier'],
          ],
          tr: b('Thank you very much! Tomorrow I have to leave early to go see the sea before winter.', 'Merci beaucoup ! Demain, je dois partir tôt pour aller voir la mer avant l’hiver.'),
          explain: b('Merci and partir keep coda/final R; aller drops its final -r ([e]); mer and hiver keep final R!', 'Merci, partir, mer et hiver prononcent le R ; aller finit en [e] sans R.'),
        },
      ),
      ord(
        P.order,
        'Elle aime toujours partir tôt pour arriver à l’heure.',
        {
          tr: b('She always likes leaving early to arrive on time.', 'Elle aime toujours partir tôt pour arriver à l’heure.'),
          extra: ['parler'],
          explain: b('Notice enchaînement on « pou-rarrivée » and pronounced Rs in « toujours, partir, pour, heure » vs silent -r in « arriver ».', 'Enchaînez « pour arriver » et gardez le -r de « arriver » muet.'),
        },
      ),
      dlg(
        b('Morning goodbye at the door', 'Au revoir devant la porte'),
        b('Éric and Maya practise final R, silent -er, and enchaînement naturally.', 'Éric et Maya enchaînent R finaux, infinitifs en -er et liaisons fluides.'),
        [['Maya', 'f'], ['Éric', 'm2']],
        [
          [0, 'Éric, tu vas partir avant huit heures pour aller voir ton frère à la gare ?', 'Éric, are you going to leave before eight to go see your brother at the station?'],
          [1, {
            options: [
              'Oui, merci ! Je vais sortir par la porte du jardin et marcher vite pour arriver à l’heure.',
              'Non, je vais par-ti-rer à la m-euh-r pour manger-r.',
              'Oui, le boulanger-r ferme la porte de parler-r.',
            ],
            explain: b('« merci, sortir, porte, jardin, marcher, arriver, heure » puts every pronounced and silent R in the right spot.', '« merci, sortir, porte, marcher, arriver, heure » place exactement R prononcés et -r muets.'),
          }],
          [0, 'Parfait, bonjour à lui ! On se retrouve mardi soir ?', 'Perfect, say hello to him! Shall we meet up Tuesday evening?'],
          [1, 'Toujours d’accord ! Passe une très belle journée !', 'Always down for that! Have a really great day!'],
        ],
      ),
    ],
    [
      b('For syllable-ending R (partir, merci, porte, toujours), keep the vowel pure first, then add a gentle breathy R.', 'Pour le R final ou interne (partir, merci, porte, toujours), prononcez d’abord la voyelle pure puis un R doux.'),
      b('Final -r is SILENT in -er infinitives (parler, aller) and -ier nouns (boulanger), PRONOUNCED in -ir, -oir, -our, mer, hiver.', 'Le -r final est MUET dans les infinitifs en -er (parler) et noms en -ier, PRONONCÉ dans -ir, -oir, -our, mer, hiver.'),
      b('Link final R smoothly to any following vowel: pour elle → pou-relle, partir ensemble → par-ti-rensemble.', 'Enchaînez le R final à toute voyelle suivante : pour elle → pou-relle.'),
    ],
    [
      ['partir [paʁtiʁ]', b('to leave (two soft Rs)', 'partir (deux R doux)')],
      ['merci [mɛʁsi]', b('thank you (coda R after [ɛ])', 'merci (R léger après [ɛ])')],
      ['toujours [tuʒuʁ]', b('always (final R after [u])', 'toujours (R final après [u])')],
      ['parler [paʁle]', b('to speak (final -r is silent!)', 'parler (-r final muet !)')],
      ['la mer [mɛʁ]', b('the sea (pronounced final R)', 'mer (R final prononcé)')],
    ],
  ),
];

export default lessons;
