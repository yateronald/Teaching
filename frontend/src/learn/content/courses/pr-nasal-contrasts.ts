import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Mixing up on [ɔ̃], an [ɑ̃], and in [ɛ̃] turns a good friend (bon) into a park bench (banc) or a bath (bain), and turns one hundred (cent) into sound (son) or saint (saint). This A2 clinic locks in distinct lip and jaw shapes for all three nasal vowels and trains the nasal-to-oral feminine flip (bon/bonne, un/une, vient/viennent).',
    'Confondre on [ɔ̃], an [ɑ̃] et in [ɛ̃] transforme un bon mot en banc public ou en bain chaud, et cent en son ou saint ! Ce cours A2 fixe trois formes de bouche nettes pour les voyelles nasales et entraîne l’alternance masculin nasal / féminin oral (bon/bonne, un/une, vient/viennent).',
  ),
  outcomes: [
    b('Anchor on [ɔ̃], an [ɑ̃], and in [ɛ̃] using three unmistakable lip-and-jaw positions', 'Fixer on [ɔ̃], an [ɑ̃] et in [ɛ̃] grâce à trois positions nettes des lèvres et de la mâchoire'),
    b('Keep minimal trios distinct: bon/banc/bain, son/sans/saint, pont/paon/pain, vont/vent/vin', 'Séparer sans hésiter les trios bon/banc/bain, son/sans/saint, pont/paon/pain, vont/vent/vin'),
    b('Link nasal spellings cleanly (an/en, in/ain/ein, om/am/im before b and p)', 'Relier sons nasaux et graphies (an/en, in/ain/ein, m devant b et p)'),
    b('Switch smoothly from nasal masculine to oral + [n] feminine (un/une, bon/bonne, vient/viennent)', 'Passer nettement du masculin nasal au féminin oral + [n] (un/une, bon/bonne, vient/viennent)'),
  ],
};

const C = 'pr-nasal-contrasts';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['lip-and-jaw-on-an-in', 'position-bouche-on-an-in'],
    b('Three mouth anchors: on, an & in', 'Trois positions clés : on, an et in'),
    b('Separate on [ɔ̃], an [ɑ̃], and in [ɛ̃] with tight lips, dropped jaw, or wide smile.', 'Distinguer on [ɔ̃], an [ɑ̃] et in [ɛ̃] grâce aux lèvres rondes, à la mâchoire ouverte ou au sourire.'),
    [
      b('Form small tight-circle on [ɔ̃], tall open-jaw an [ɑ̃], and wide smiling in [ɛ̃]', 'Former un petit rond pour on [ɔ̃], une bouche ouverte pour an [ɑ̃] et un sourire pour in [ɛ̃]'),
      b('Drop the English consonant “n” or “ng” at the end of nasal vowels', 'Ne jamais ajouter de consonne « n » ou « ng » à la fin d’une voyelle nasale'),
      b('Master classic minimal trios: bon/banc/bain, son/sans/saint, pont/paon/pain', 'Maîtriser les trios bon/banc/bain, son/sans/saint, pont/paon/pain'),
    ],
    13,
    [
      card(
        b('One sound, zero “n”, three opposite lip shapes', 'Un son pur, aucun « n », trois formes opposées'),
        b(
          'In French nasal vowels, air flows softly through both your nose and mouth **while your tongue tip stays resting behind your lower teeth**—it NEVER touches the roof of your mouth! What truly separates **on [ɔ̃]**, **an [ɑ̃]**, and **in [ɛ̃]** is visible in a mirror: 1) **on [ɔ̃]** (*bon, son, pont*) = **tight small kiss circle**, lips pushed forward. 2) **an/en [ɑ̃]** (*banc, sans, temps*) = **jaw dropped open vertically** like yawning softly. 3) **in/ain/ein [ɛ̃]** (*bain, saint, pain*) = **wide flat smile**, mouth relaxed open.',
          'Pour une voyelle nasale, l’air passe par le nez et la bouche **sans que la langue ne touche jamais le palais** : pas de « n » ni de « ng » ! Ce qui sépare **on [ɔ̃]**, **an [ɑ̃]** et **in [ɛ̃]** se voit dans un miroir : 1) **on [ɔ̃]** (*bon, son, pont*) = **petit cercle serré** projeté. 2) **an/en [ɑ̃]** (*banc, sans, temps*) = **mâchoire bien abaissée** en ovale vertical. 3) **in/ain/ein [ɛ̃]** (*bain, saint, pain*) = **large sourire étiré**.',
        ),
        {
          table: {
            head: [b('Nasal', 'Nasale'), b('Mirror cue', 'Miroir'), b('Spellings', 'Graphies'), b('Trio example', 'Exemple en trio')],
            rows: [
              ['on [ɔ̃]', b('Small tight round O', 'Petit cercle serré'), 'on, om', 'bon, son, pont, mon'],
              ['an [ɑ̃]', b('Tall dropped jaw, relaxed lips', 'Mâchoire ouverte, lèvres détendues'), 'an, am, en, em', 'banc, sans, paon, ment'],
              ['in [ɛ̃]', b('Wide flat smile, tongue forward', 'Large sourire plat, langue devant'), 'in, im, ain, ein, yn', 'bain, saint, pain, main'],
            ],
          },
          ex: [
            ['Un bon pain chaud sur un banc blanc !', 'Good warm bread on a white bench!'],
            ['Mon frère prend son manteau demain matin.', 'My brother takes his coat tomorrow morning.'],
          ],
        },
      ),
      tip(
        b('Hold a finger near your upper lip to check tongue discipline', 'Vérifiez avec le bout de la langue contre les dents du bas'),
        b(
          'If you hear a sharp *n* or *ng* closing off *bon* or *pain*, your tongue rose up too soon! Say **baaa** first with your tongue flat on the floor of your mouth, keep the tip tucked behind your bottom teeth, and simply let air hum lightly through the nose for **banc [bɑ̃]**.',
          'Si un « n » ou un « ng » ferme *bon* ou *pain*, la langue est remontée trop tôt ! Appuyez la pointe derrière les dents du bas du début à la fin du son et coupez l’air sans bouger la langue.',
        ),
      ),
      flash(
        b('Essential on / an / in trios', 'Trios essentiels on / an / in'),
        [
          ['bon / banc / bain', b('good [bɔ̃] / bench [bɑ̃] / bath [bɛ̃]', 'bon [bɔ̃] / banc [bɑ̃] / bain [bɛ̃]')],
          ['son / sans / saint', b('sound [sɔ̃] / without [sɑ̃] / saint [sɛ̃]', 'son [sɔ̃] / sans [sɑ̃] / saint [sɛ̃]')],
          ['pont / paon / pain', b('bridge [pɔ̃] / peacock [pɑ̃] / bread [pɛ̃]', 'pont [pɔ̃] / paon [pɑ̃] / pain [pɛ̃]')],
          ['ton / temps / teint', b('tone [tɔ̃] / time/weather [tɑ̃] / complexion [tɛ̃]', 'ton [tɔ̃] / temps [tɑ̃] / teint [tɛ̃]')],
          ['mon / ment / main', b('my [mɔ̃] / lies [mɑ̃] / hand [mɛ̃]', 'mon [mɔ̃] / ment [mɑ̃] / main [mɛ̃]')],
        ],
      ),
      mc(
        b('Which mouth position produces French « in » [ɛ̃] as in « pain » and « matin »?', 'Quelle position de bouche produit le son « in » [ɛ̃] de « pain » et « matin » ?'),
        [
          b('Wide flat smiling lips with relaxed open jaw and tongue tip down', 'Lèvres étirées en sourire plat, mâchoire ouverte et pointe de langue en bas'),
          b('Tight small rounded kiss lips pushed far forward', 'Lèvres très arrondies en petit rond projeté vers l’avant'),
          b('Tongue tip pressed firmly against the roof ridge for a clear “n”', 'Pointe de langue collée au palais pour fermer par un « n »'),
          b('Vertical yawning mouth with lips completely relaxed', 'Bouche très ouverte verticalement comme pour un bâillement'),
        ],
        {
          explain: b('in/ain/ein [ɛ̃] uses a smiling horizontal mouth shape; rounded lips give [ɔ̃], vertical open jaw gives [ɑ̃].', 'in/ain/ein [ɛ̃] étire les lèvres en sourire ; le rond donne [ɔ̃], l’ouverture verticale donne [ɑ̃].'),
        },
      ),
      sort(
        b('Sort each word into its exact nasal bucket: on [ɔ̃], an [ɑ̃], or in [ɛ̃].', 'Classez chaque mot selon sa voyelle nasale : on [ɔ̃], an [ɑ̃] ou in [ɛ̃].'),
        [b('on [ɔ̃] (round lips)', 'on [ɔ̃] (lèvres rondes)'), b('an / en [ɑ̃] (open jaw)', 'an / en [ɑ̃] (mâchoire ouverte)'), b('in / ain [ɛ̃] (smile)', 'in / ain [ɛ̃] (sourire)')],
        [
          ['le pont', 0],
          ['le vent', 1],
          ['le pain', 2],
          ['long', 0],
          ['blanc', 1],
          ['le vin', 2],
        ],
        {
          explain: b('pont, long = [ɔ̃]; vent, blanc = [ɑ̃]; pain, vin = [ɛ̃].', 'pont, long = [ɔ̃] ; vent, blanc = [ɑ̃] ; pain, vin = [ɛ̃].'),
        },
      ),
      pairs(
        b('Match each word in a nasal trio with its English/French meaning.', 'Associez chaque mot des trios à son sens exact.'),
        [
          ['le banc [bɑ̃]', b('the park bench', 'siège public dans un parc')],
          ['le bain [bɛ̃]', b('the bath', 'moment dans la baignoire')],
          ['le pont [pɔ̃]', b('the bridge', 'ouvrage au-dessus d’un fleuve')],
          ['le pain [pɛ̃]', b('the bread', 'aliment de boulangerie')],
          ['sans [sɑ̃]', b('without', 'préposition d’absence')],
        ],
      ),
      gap(
        P.complete,
        'J’achète un ___ croissant et du ___ frais, puis je m’assois sur un ___ près du ___.',
        [['bon'], ['pain'], ['banc'], ['pont']],
        {
          choices: [
            ['bon', 'banc', 'bain'],
            ['pain', 'pont', 'paon'],
            ['banc', 'bon', 'bain'],
            ['pont', 'pain', 'paon'],
          ],
          tr: b('I buy a good croissant and fresh bread, then I sit on a bench near the bridge.', 'J’achète un bon croissant et du pain frais, puis je m’assois sur un banc près du pont.'),
          explain: b('Four contrasting nasals in one clear walk: bon [ɔ̃], pain [ɛ̃], banc [ɑ̃], pont [ɔ̃].', 'Quatre nasales contrastées : bon [ɔ̃], pain [ɛ̃], banc [ɑ̃], pont [ɔ̃].'),
        },
      ),
      ord(
        P.order,
        'Mon voisin prend son bain ce matin.',
        {
          tr: b('My neighbour is taking his bath this morning.', 'Mon voisin prend son bain ce matin.'),
          extra: ['banc'],
          explain: b('Chain [ɔ̃] (mon, son), [ɑ̃] (prend), and [ɛ̃] (voisin, bain, matin) cleanly.', 'Enchaînez [ɔ̃] (mon, son), [ɑ̃] (prend) et [ɛ̃] (voisin, bain, matin).'),
        },
      ),
    ],
    [
      b('Never close a nasal vowel with an English tongue-tip “n” or back “ng”.', 'Ne fermez jamais une nasale par un « n » ou un « ng » prononcé.'),
      b('on [ɔ̃] = tight small circle; an/en [ɑ̃] = dropped jaw; in/ain/ein [ɛ̃] = wide smile.', 'on [ɔ̃] = petit rond ; an/en [ɑ̃] = mâchoire basse ; in/ain/ein [ɛ̃] = sourire plat.'),
      b('Drill minimal trios aloud in front of a mirror: bon/banc/bain, son/sans/saint, pont/paon/pain.', 'Répétez les trios devant un miroir : bon/banc/bain, son/sans/saint, pont/paon/pain.'),
    ],
    [
      ['bon / banc / bain', b('good [ɔ̃] / bench [ɑ̃] / bath [ɛ̃]', 'bon [ɔ̃] / banc [ɑ̃] / bain [ɛ̃]')],
      ['son / sans / saint', b('sound [ɔ̃] / without [ɑ̃] / saint [ɛ̃]', 'son [ɔ̃] / sans [ɑ̃] / saint [ɛ̃]')],
      ['pont / pain', b('bridge [ɔ̃] / bread [ɛ̃]', 'pont [ɔ̃] / pain [ɛ̃]')],
      ['mon / ment / main', b('my [ɔ̃] / lies [ɑ̃] / hand [ɛ̃]', 'mon [ɔ̃] / ment [ɑ̃] / main [ɛ̃]')],
    ],
  ),

  lesson(
    C,
    2,
    ['minimal-pairs-trios-in-sentences', 'paires-minimales-on-an-in-en-contexte'],
    b('Nasal contrasts & spelling traps in real sentences', 'Paires nasales et pièges d’écriture en contexte'),
    b('Catch meaning-changing nasal pairs in sentences and decode spellings like en, ien, and m before b/p.', 'Éviter les contresens en phrase et maîtriser les graphies en, ien et m devant b et p.'),
    [
      b('Separate sentence-changing pairs: vont/vent/vin, long/lent/lin, fond/fend/fin, cent/son/sain', 'Distinguer en contexte vont/vent/vin, long/lent/lin, fond/fend/fin, cent/son/sain'),
      b('Predict the right sound from tricky spellings: -ien [jɛ̃] vs -ent [ɑ̃] vs om/am/im', 'Lire juste les graphies pièges : -ien [jɛ̃] contre -ent [ɑ̃] et om/am/im'),
      b('Keep pure nasal contrast inside multi-syllable words like enfant, enfin, impossible, printemps', 'Garder des nasales nettes dans enfant, enfin, impossible, printemps'),
    ],
    13,
    [
      card(
        b('Spelling clues that fool A2 readers', 'Les graphies qui trompent à l’A2'),
        b(
          'Even once your mouth shapes are steady, French spelling plays two classic tricks: 1) **e + n** is normally **[ɑ̃]** (*vent, lent, cent, enfant*), EXCEPT inside **-ien** (*bien, chien, vient, rien*) where it flips to smiling **[jɛ̃]**, and in **examen / agenda / européen**! 2) Before **b** or **p**, the letter **n** turns into **m**, without changing the nasal vowel sound at all: **jambon** = [ɑ̃]-[ɔ̃], **impossible** = [ɛ̃], **longtemps** = [ɔ̃]-[ɑ̃], **printemps** = [ɛ̃]-[ɑ̃].',
          'Même avec une bonne position de bouche, deux pièges écrits guettent : 1) **e + n** sonne **[ɑ̃]** (*vent, lent, cent, enfant*), SAUF dans **-ien** (*bien, chien, vient, rien*) où il bascule en **[jɛ̃]** souriant ! 2) Devant **b** ou **p**, **n** s’écrit **m**, mais la voyelle reste purement nasale (aucun « m » fermé) : **jambon** [ʒɑ̃bɔ̃], **impossible** [ɛ̃pɔsibl], **printemps** [pʁɛ̃tɑ̃].',
        ),
        {
          table: {
            head: [b('Tricky spelling', 'Graphie piège'), b('Sound', 'Son'), b('Watch out!', 'Attention !')],
            rows: [
              ['vent / lent / cent', '[ɑ̃] (open jaw)', b('Same sound as banc / sans', 'Même son que banc / sans')],
              ['vient / bien / chien', '[jɛ̃] (glide + smile)', b('Sounds like [ɛ̃], NOT [ɑ̃]!', 'Sonne [ɛ̃], jamais [ɑ̃] !')],
              ['printemps / temps', '[pʁɛ̃tɑ̃] / [tɑ̃]', b('im before p = [ɛ̃]; em before p = [ɑ̃]', 'im devant p = [ɛ̃] ; em devant p = [ɑ̃]')],
              ['jambon / tomber', '[ɑ̃] + [ɔ̃] / [ɔ̃]', b('Do NOT press lips shut for m inside am/om', 'Ne fermez pas les lèvres sur le m avant b/p')],
            ],
          },
        },
      ),
      trap(
        b('Don’t confuse « ils sont » [ɔ̃] with « ils ont »—or « vent » with « vont »', 'Ne confondez pas vent [ɑ̃], vont [ɔ̃] et vin [ɛ̃] !'),
        b(
          'A single lip movement flips **« Ils vont au parc »** (They’re going to the park — round [ɔ̃]) into **« Il y a du vent au parc »** (It’s windy — open jaw [ɑ̃]) or **« Du bon vin »** (Good wine — smiling [ɛ̃]). Notice also **ils viennent** vs **il vient**: we’ll tackle that feminine/plural flip in Lesson 3!',
          'Un simple relâchement des lèvres change **« Ils vont »** (rond [ɔ̃]) en **« du vent »** (ouvert [ɑ̃]) ou **« du vin »** (sourire [ɛ̃]). Et attention : devant **b** ou **p**, comme dans *jambon* ou *impossible*, **on ne ferme les lèvres qu’au moment du b ou du p**, jamais avant !',
        ),
      ),
      flash(
        b('High-stakes A2 nasal pairs', 'Paires nasales décisives en phrase'),
        [
          ['vont / vent / vin', b('they go [ɔ̃] / wind [ɑ̃] / wine [ɛ̃]', 'vont [ɔ̃] / vent [ɑ̃] / vin [ɛ̃]')],
          ['long / lent / lin', b('long [ɔ̃] / slow [ɑ̃] / linen [ɛ̃]', 'long [ɔ̃] / lent [ɑ̃] / lin [ɛ̃]')],
          ['cent / son / sain', b('hundred [ɑ̃] / sound [ɔ̃] / healthy [ɛ̃]', 'cent [ɑ̃] / son [ɔ̃] / sain [ɛ̃]')],
          ['enfant [ɑ̃fɑ̃] / enfin [ɑ̃fɛ̃]', b('child (open + open) / finally (open + smile)', 'enfant ([ɑ̃]-[ɑ̃]) / enfin ([ɑ̃]-[ɛ̃])')],
          ['jambon [ʒɑ̃bɔ̃]', b('ham — open [ɑ̃] then tight round [ɔ̃]', 'jambon — [ɑ̃] ouvert puis [ɔ̃] rond')],
        ],
      ),
      mc(
        b('Which pair of words shares the EXACT same nasal vowel at the end?', 'Quelle paire de mots partage EXACTEMENT la même voyelle nasale finale ?'),
        [
          b('le train / il vient', 'le train / il vient'),
          b('le vent / il vient', 'le vent / il vient'),
          b('le jambon / longtemps', 'le jambon / longtemps'),
          b('un enfant / enfin', 'un enfant / enfin'),
        ],
        {
          explain: b('« train » [tʁɛ̃] and « vient » [vjɛ̃] both end in [ɛ̃]; vent/longtemps/enfant end in [ɑ̃], while jambon ends in [ɔ̃].', '« train » et « vient » finissent en [ɛ̃] ; vent, longtemps et enfant finissent en [ɑ̃], jambon en [ɔ̃].'),
        },
      ),
      mc(
        b('Read the sentence: « Enfin, cet enfant aime le jambon et le pain blanc. » How many [ɑ̃] nasal sounds appear?', 'Dans la phrase « Enfin, cet enfant aime le jambon et le pain blanc », combien de sons [ɑ̃] entendez-vous ?'),
        [
          b('Five: En-fin, en-fant, jam-bon, blanc', 'Cinq : En-fin, en-fant, jam-bon, blanc'),
          b('Two: seulement blanc et pain', 'Deux : seulement blanc et pain'),
          b('Six: including -bon and pain', 'Six : en comptant -bon et pain'),
          b('Three: fin, bon, pain', 'Trois : fin, bon, pain'),
        ],
        {
          explain: b('En- (1), en- (2), -fant (3), jam- (4), blanc (5) all sound [ɑ̃]. « -fin » and « pain » are [ɛ̃], and « -bon » is [ɔ̃].', 'En-, en-, -fant, jam- et blanc sonnent [ɑ̃] ; -fin et pain sont en [ɛ̃], -bon est en [ɔ̃].'),
        },
      ),
      sort(
        b('Sort each tricky word by the nasal sound of its LAST syllable.', 'Classez chaque mot selon la voyelle nasale de sa DERNIÈRE syllabe.'),
        [b('Ends in [ɔ̃]', 'Finit en [ɔ̃]'), b('Ends in [ɑ̃]', 'Finit en [ɑ̃]'), b('Ends in [ɛ̃]', 'Finit en [ɛ̃]')],
        [
          ['le jambon', 0],
          ['longtemps', 1],
          ['il vient', 2],
          ['le citron', 0],
          ['un éléphant', 1],
          ['le chien', 2],
        ],
      ),
      gap(
        P.complete,
        'En ___ ce ___ soir de printemps, mes amis ___ acheter du bon ___ blanc et un sandwich au ___.',
        [['fin'], ['long'], ['vont'], ['vin'], ['jambon']],
        {
          choices: [
            ['fin', 'fond', 'vent'],
            ['long', 'lent', 'lin'],
            ['vont', 'vent', 'vin'],
            ['vin', 'vent', 'vont'],
            ['jambon', 'printemps', 'pain'],
          ],
          tr: b('At the end of this long spring evening, my friends are going to buy good white wine and a ham sandwich.', 'En fin de cette longue soirée de printemps, mes amis vont acheter du bon vin blanc et un sandwich au jambon.'),
          explain: b('Notice every contrast: fin [ɛ̃], long [ɔ̃], vont [ɔ̃], vin [ɛ̃], jambon [ɑ̃-ɔ̃].', 'Notez chaque contraste : fin [ɛ̃], long [ɔ̃], vont [ɔ̃], vin [ɛ̃], jambon [ɑ̃-ɔ̃].'),
        },
      ),
      ord(
        P.order,
        'En hiver, le vent froid rend le train lent.',
        {
          tr: b('In winter, the cold wind makes the train slow.', 'En hiver, le vent froid rend le train lent.'),
          extra: ['vin'],
          explain: b('Separate open [ɑ̃] (en, vent, rend, lent) from smiling [ɛ̃] (train) cleanly.', 'Séparez bien [ɑ̃] (en, vent, rend, lent) de [ɛ̃] (train).'),
        },
      ),
      dlg(
        b('Picnic at the river bridge', 'Pique-nique près du pont'),
        b('Samir and Julie divide the picnic shopping list without mixing up nasals.', 'Samir et Julie préparent leur pique-nique en articulant chaque nasale.'),
        [['Samir', 'm2'], ['Julie', 'f']],
        [
          [0, 'Julie, j’apporte du pain frais, du jambon et une bouteille de bon vin blanc. Ça te va ?', 'Julie, I’m bringing fresh bread, ham, and a bottle of good white wine. Works for you?'],
          [1, {
            options: [
              'Parfait ! Moi je prends des oranges et on se retrouve sur le grand banc près du pont.',
              'Oui, assis sur un bon bain avec le vent de jambon.',
              'Non, il vient impossible de long lent lin.',
            ],
            explain: b('« oranges [ɑ̃], grand [ɑ̃], banc [ɑ̃], pont [ɔ̃] » contrasts naturally in a real picnic plan.', '« oranges, grand, banc, pont » place naturellement [ɑ̃] et [ɔ̃].'),
          }],
          [0, 'Super ! Il y a un peu de vent ce matin, prends ton manteau !', 'Great! There’s a bit of wind this morning, grab your coat!'],
          [1, 'Déjà prêt ! J’arrive dans vingt minutes, enfin je pense !', 'Already ready! I’ll be there in twenty minutes—well, I think!'],
        ],
      ),
    ],
    [
      b('e + n sounds [ɑ̃] (vent, lent, enfant), EXCEPT -ien which shifts to [jɛ̃] (bien, vient, chien).', 'e + n sonne [ɑ̃] (vent, lent, enfant), SAUF -ien qui bascule vers [jɛ̃] (bien, vient, chien).'),
      b('Before b or p, n becomes m in spelling (jambon, impossible, printemps) without closing the nasal vowel early.', 'Devant b ou p, n s’écrit m (jambon, impossible, printemps) sans prononcer de « m » avant la consonne.'),
      b('Watch meaning-changing sentences: vont/vent/vin, long/lent/lin, enfant/enfin.', 'Surveillez vont/vent/vin, long/lent/lin, enfant/enfin en contexte.'),
    ],
    [
      ['vont / vent / vin', b('go [ɔ̃] / wind [ɑ̃] / wine [ɛ̃]', 'vont [ɔ̃] / vent [ɑ̃] / vin [ɛ̃]')],
      ['long / lent / lin', b('long [ɔ̃] / slow [ɑ̃] / linen [ɛ̃]', 'long [ɔ̃] / lent [ɑ̃] / lin [ɛ̃]')],
      ['il vient [vjɛ̃]', b('he comes (-ien = [jɛ̃])', 'il vient (-ien = [jɛ̃])')],
      ['le jambon [ʒɑ̃bɔ̃]', b('ham (am = [ɑ̃], on = [ɔ̃])', 'jambon (am = [ɑ̃], on = [ɔ̃])')],
      ['le printemps [pʁɛ̃tɑ̃]', b('springtime (im = [ɛ̃], em = [ɑ̃])', 'printemps (im = [ɛ̃], em = [ɑ̃])')],
    ],
  ),

  lesson(
    C,
    3,
    ['nasal-vs-denasalized-feminine', 'masculin-nasal-contre-feminin-oral'],
    b('Masculine nasal vs. feminine oral + [n]', 'Masculin nasal contre féminin oral + [n]'),
    b('Stop nasalising when you add -e: master un/une, bon/bonne, plein/pleine, and vient/viennent.', 'Couper la nasalité dès qu’on ajoute -e : maîtriser un/une, bon/bonne, plein/pleine et vient/viennent.'),
    [
      b('Drop nasality completely and pronounce a crisp oral vowel + [n] in feminine forms', 'Supprimer toute nasalité et prononcer voyelle orale + [n] au féminin'),
      b('Master core masculine/feminine pairs: un/une, bon/bonne, plein/pleine, italien/italienne, paysan/paysanne', 'Maîtriser un/une, bon/bonne, plein/pleine, italien/italienne, paysan/paysanne'),
      b('Apply the same oral + [n] flip to verb plurals like il vient [vjɛ̃] vs. ils viennent [vjɛn]', 'Appliquer cette règle aux verbes : il vient [vjɛ̃] contre ils viennent [vjɛn]'),
    ],
    13,
    [
      card(
        b('Add -e → unlock the [n] and cancel the nasal!', 'Ajouter -e → libère le [n] et annule la nasale !'),
        b(
          'Here is the golden rule of French gender you can **hear**: in the masculine (**un, bon, plein, italien, paysan**), the final **-n** stays locked inside a **nasal vowel** ([ɛ̃/œ̃], [ɔ̃], [ɑ̃]). The moment you add **-e** (or **-ne**) for the feminine (**une, bonne, pleine, italienne, paysanne**), two things flip together: 1) **the vowel turns 100 % oral (non-nasal)**, and 2) **the [n] sounds loud and clear at the end**! Even **-ain / -ein** (*certain / pleine*) loses nasality and turns into open **[ɛn]** (*certaine, pleine*)!',
          'Voici la règle d’or audible du genre en français : au masculin (**un, bon, plein, italien, paysan**), le **-n** final reste fondu dans la **voyelle nasale**. Dès qu’on ajoute **-e** (ou **-ne**) au féminin (**une, bonne, pleine, italienne, paysanne**), double bascule : 1) **la voyelle redevient purement orale (zéro son nasal)**, et 2) **le [n] final sonne nettement** ! Même **un [œ̃/ɛ̃] → une [yn]** et **plein [plɛ̃] → pleine [plɛn]** perdent toute nasalité !',
        ),
        {
          table: {
            head: [b('Masculine (nasal)', 'Masculin (nasal)'), b('Feminine (oral + [n])', 'Féminin (oral + [n])'), b('What changes', 'Transformation')],
            rows: [
              ['un [ɛ̃ / œ̃]', 'une [yn]', 'nasal → pure oral u [y] + [n]'],
              ['bon [bɔ̃]', 'bonne [bɔn]', '[ɔ̃] → open oral [ɔ] + [n]'],
              ['plein [plɛ̃] / certain', 'pleine [plɛn] / certaine', '[ɛ̃] → open oral [ɛ] + [n]'],
              ['italien [italjɛ̃] / ancien', 'italienne [italjɛn] / ancienne', '[jɛ̃] → [jɛ] + [n]'],
              ['paysan [peizɑ̃] / brun', 'paysanne [peizan] / brune', '[ɑ̃] → [a] + [n] · [œ̃/ɛ̃] → [yn]'],
            ],
          },
          ex: [
            ['Un bon ami, une bonne amie !', 'A good male friend, a good female friend!'],
            ['Mon ancien voisin habite dans une ancienne ferme.', 'My former male neighbour lives in an old farmhouse.'],
          ],
        },
      ),
      tip(
        b('The pinch-your-nose test for feminine endings', 'Le test du nez pincé pour le féminin'),
        b(
          'Pinch your nose gently when saying **bon** [bɔ̃]: you feel strong nasal vibration! Now pinch your nose when saying **bonne** [bɔn] or **une** [yn]: there should be **zero vibration on the vowel**—only on the crisp final **n**!',
          'Pincez doucement le nez sur **bon** [bɔ̃] : ça vibre ! Sur **bonne** [bɔn] ou **une** [yn], la voyelle ne doit provoquer **aucune vibration nasale** — seul le **n** final résonne légèrement.',
        ),
      ),
      flash(
        b('Masculine nasal vs. feminine oral pairs', 'Masculin nasal contre féminin oral'),
        [
          ['un [ɛ̃/œ̃] / une [yn]', b('a (m.) / a (f.) — nasal vs pure u + n', 'un [ɛ̃/œ̃] / une [yn] — nasale contre u pur + n')],
          ['bon [bɔ̃] / bonne [bɔn]', b('good (m.) / good (f.) — nasal [ɔ̃] vs oral [ɔn]', 'bon [bɔ̃] / bonne [bɔn] — nasale contre orale')],
          ['plein [plɛ̃] / pleine [plɛn]', b('full (m.) / full (f.) — [ɛ̃] vs [ɛn]', 'plein [plɛ̃] / pleine [plɛn] — [ɛ̃] contre [ɛn]')],
          ['ancien [ɑ̃sjɛ̃] / ancienne [ɑ̃sjɛn]', b('old, former (m./f.) — [jɛ̃] vs [jɛn]', 'ancien [ɑ̃sjɛ̃] / ancienne [ɑ̃sjɛn]')],
          ['il vient [vjɛ̃] / ils viennent [vjɛn]', b('he comes (nasal) / they come (oral + n)', 'il vient (nasal) / ils viennent (oral + n)')],
        ],
      ),
      mc(
        b('What happens to the vowel when « bon » [bɔ̃] becomes feminine « bonne »?', 'Que devient la voyelle quand « bon » [bɔ̃] passe au féminin « bonne » ?'),
        [
          b('It stops being nasal and becomes an open oral [ɔ] followed by a clear [n]: [bɔn]', 'Elle perd toute nasalité et devient un [ɔ] oral suivi d’un [n] net : [bɔn]'),
          b('It stays nasal and simply adds a silent extra -ne at the end', 'Elle reste nasale et ajoute seulement un -ne muet à la fin'),
          b('It shifts to a tight [u] sound like “boune”', 'Elle se ferme en [u] comme dans « boune »'),
          b('Only the b changes while the vowel stays identical', 'Seul le b change tandis que la voyelle reste identique'),
        ],
        {
          explain: b('Adding -ne triggers denasalisation: bon [bɔ̃] → bonne [bɔn] with crisp final [n].', 'Ajouter -ne dénasalise la voyelle : bon [bɔ̃] → bonne [bɔn] avec un [n] net.'),
        },
      ),
      conj(
        'venir',
        b('Present tense (nasal singular vs. oral + [n] in ils)', 'Présent (singulier nasal contre oral + [n] à ils)'),
        [
          ['je', 'viens'],
          ['tu', 'viens'],
          ['il', 'vient'],
          ['nous', 'venons'],
          ['vous', 'venez'],
          ['ils', 'viennent'],
        ],
        {
          given: [1, 3, 4],
          prompt: b('Conjugate venir: notice how singular je/tu/il are nasal [vjɛ̃] while ils switches to oral [vjɛn]!', 'Conjuguez venir : notez le singulier nasal [vjɛ̃] face au pluriel oral [vjɛn] !'),
          explain: b('je/tu/il vient = nasal [vjɛ̃]; ils viennent = oral [ɛ] + pronounced [n] [vjɛn] (silent -ent!).', 'je/tu/il vient = [vjɛ̃] ; ils viennent = [vjɛn] avec un [n] net et -ent muet.'),
        },
      ),
      pairs(
        b('Match each masculine nasal form with its denasalised feminine partner.', 'Associez chaque masculin nasal à son féminin oral + [n].'),
        [
          ['un', 'une'],
          ['bon', 'bonne'],
          ['plein', 'pleine'],
          ['italien', 'italienne'],
          ['paysan', 'paysanne'],
        ],
        true,
      ),
      gap(
        P.complete,
        'J’achète ___ glace ___ dans une ___ rue du quartier ___ où mes amis ___ souvent.',
        [['une'], ['italienne'], ['bonne'], ['ancien'], ['viennent']],
        {
          choices: [
            ['une', 'un', 'bon'],
            ['italienne', 'italien', 'plein'],
            ['bonne', 'bon', 'un'],
            ['ancien', 'ancienne', 'pleine'],
            ['viennent', 'vient', 'viens'],
          ],
          tr: b('I buy an Italian ice cream on a nice street in the old neighbourhood where my friends often come.', 'J’achète une glace italienne dans une bonne rue du quartier ancien où mes amis viennent souvent.'),
          explain: b('Check gender and number: une glace italienne, une bonne rue (oral + [n]); du quartier ancien (nasal); mes amis viennent (oral [vjɛn]).', 'Accordez son et orthographe : une glace italienne, une bonne rue (oral + [n]) ; quartier ancien (nasal) ; viennent (oral).'),
        },
      ),
      write(
        b('Write an A2 pronunciation practice postcard', 'Écrivez une carte postale d’entraînement nasal (A2)'),
        b(
          'Write 30–55 words describing a quick café or market visit. Contrast at least two masculine/feminine pairs (e.g. un/une, bon/bonne, italien/italienne) and include at least two of the three nasal sounds (on, an, in).',
          'En 30 à 55 mots, décrivez une visite au marché ou au café en opposant au moins deux paires masculin/féminin (un/une, bon/bonne, italien/italienne) et en plaçant au moins deux sons nasaux (on, an, in).',
        ),
        30,
        55,
        [
          b('Contrast a nasal masculine and an oral feminine pair (un/une, bon/bonne…)', 'Opposer une forme masculine nasale à sa forme féminine orale'),
          b('Use words with on, an, and/or in cleanly', 'Intégrer des mots avec on, an et/ou in'),
          b('Check verb/adjective agreements accurately', 'Vérifier les accords en genre et en nombre'),
        ],
        'Ce matin, je prends un bon café dans une bonne boulangerie italienne près du grand pont. Mon voisin prend du pain blanc et une tarte pleine de fraises, puis nos amis viennent nous retrouver sur le banc devant le jardin !',
        {
          phrases: ['un bon', 'une bonne', 'italienne', 'pain blanc', 'pleine', 'viennent'],
        },
      ),
    ],
    [
      b('Adding -e or -ne to a nasal masculine unlocks [n] and erases nasality completely.', 'Ajouter -e ou -ne à un masculin nasal libère [n] et supprime la nasalité.'),
      b('Drill un/une, bon/bonne, plein/pleine, italien/italienne, paysan/paysanne side by side.', 'Pratiquez un/une, bon/bonne, plein/pleine, italien/italienne, paysan/paysanne côte à côte.'),
      b('The exact same flip distinguishes il vient [vjɛ̃] from ils viennent [vjɛn] in spoken French.', 'La même bascule sépare il vient [vjɛ̃] de ils viennent [vjɛn] à l’oral.'),
    ],
    [
      ['un / une', b('a m. [ɛ̃/œ̃] / a f. [yn]', 'un [ɛ̃/œ̃] / une [yn]')],
      ['bon / bonne', b('good m. [bɔ̃] / f. [bɔn]', 'bon [bɔ̃] / bonne [bɔn]')],
      ['plein / pleine', b('full m. [plɛ̃] / f. [plɛn]', 'plein [plɛ̃] / pleine [plɛn]')],
      ['italien / italienne', b('Italian m. [jɛ̃] / f. [jɛn]', 'italien [jɛ̃] / italienne [jɛn]')],
      ['il vient / ils viennent', b('comes [vjɛ̃] / come [vjɛn]', 'il vient [vjɛ̃] / ils viennent [vjɛn]')],
    ],
  ),
];

export default lessons;
