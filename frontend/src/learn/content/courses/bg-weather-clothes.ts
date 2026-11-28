import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Talk smoothly about French weather and dress for every forecast. Master il fait, il y a, il pleut, and il neige, pair seasons with the right prepositions, and pack coats, scarves, or umbrellas without hesitation.',
    'Parlez naturellement de la météo et choisissez la bonne tenue selon les prévisions. Maîtrisez il fait, il y a, il pleut et il neige, situez les saisons et préparez votre sac sans hésiter.',
  ),
  outcomes: [
    b('Describe sun, rain, wind, heat, and cold with il fait, il y a, and weather verbs', 'Décrire soleil, pluie, vent, chaleur et froid avec il fait, il y a et les verbes météo'),
    b('Avoid confusing il fait chaud (weather) with j’ai chaud (personal sensation)', 'Ne plus confondre il fait chaud (météo) et j’ai chaud (sensation)'),
    b('Use au printemps, en été, en automne, en hiver and conjugate mettre', 'Employer au printemps, en été, en automne, en hiver et conjuguer mettre'),
    b('Choose coats, sweaters, umbrellas, and sunglasses based on a forecast', 'Choisir manteau, pull, parapluie et lunettes selon un bulletin météo'),
  ],
};

const C = 'bg-weather-clothes';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['talking-about-weather', 'parler-de-la-meteo'],
    b('Talking about the weather', 'Parler de la météo'),
    b('Use il fait, il y a, and weather verbs to describe sunshine, rain, snow, wind, and temperature.', 'Utiliser il fait, il y a et les verbes météo pour décrire soleil, pluie, neige, vent et température.'),
    [
      b('Choose accurately between il fait + adjective and il y a + noun', 'Choisir avec précision entre il fait + adjectif et il y a + nom'),
      b('Use il pleut (it’s raining) and il neige (it’s snowing)', 'Employer il pleut et il neige correctement'),
      b('Separate weather (il fait froid) from personal feelings (j’ai froid)', 'Distinguer la météo (il fait froid) de sa sensation personnelle (j’ai froid)'),
    ],
    13,
    [
      card(
        b('Three weather structures', 'Les trois structures de la météo'),
        b(
          'French uses three impersonal **il** patterns for the weather: 1) **il fait** + adjective (**il fait beau**, **il fait chaud**, **il fait froid**, **il fait frais**); 2) **il y a** + noun (**il y a du soleil**, **il y a du vent**, **il y a des nuages**); 3) single verbs **il pleut** (it’s raining) and **il neige** (it’s snowing).',
          'En français, la météo suit trois structures impersonnelles avec **il** : 1) **il fait** + adjectif (**il fait beau**, **il fait chaud**, **il fait froid**, **il fait frais**) ; 2) **il y a** + nom (**il y a du soleil**, **il y a du vent**, **il y a des nuages**) ; 3) les verbes **il pleut** et **il neige**.',
        ),
        {
          table: {
            head: [b('Pattern', 'Structure'), b('Examples', 'Exemples'), b('Meaning', 'Sens')],
            rows: [
              ['il fait + adj.', 'il fait beau / mauvais / frais', b('nice / bad / cool weather', 'beau / mauvais / frais')],
              ['il fait + temp.', 'il fait chaud / froid / 20 degrés', b('hot / cold / 20 °C', 'chaud / froid / 20 °C')],
              ['il y a + du/des', 'il y a du soleil / du vent / des nuages', b('sunny / windy / cloudy', 'ensoleillé / venteux / nuageux')],
              ['verb alone', 'il pleut / il neige', b('it rains / it snows', 'la pluie tombe / la neige tombe')],
            ],
          },
          ex: [
            ['Aujourd’hui, il fait frais le matin, mais il y a du soleil l’après-midi.', 'Today it is cool in the morning, but sunny in the afternoon.'],
            ['Prends ta veste : il y a beaucoup de vent dehors !', 'Grab your jacket: it’s very windy outside!'],
          ],
        },
      ),
      trap(
        b('Il fait froid vs. j’ai froid', 'Il fait froid ou j’ai froid ?'),
        b(
          'Never say *Je suis froid* or *Il est pluie*! Use **il fait** for the weather outside (**Il fait froid dehors**) and **avoir** for how your body feels (**J’ai froid** = I am cold). Also, never say *il fait pleut*—just **il pleut**!',
          'Ne dites jamais *Je suis froid* ni *Il fait pleut* ! Employez **il fait** pour le temps dehors (**Il fait froid dehors**) et **avoir** pour votre corps (**J’ai froid**). Pour la pluie, dites simplement **il pleut** !',
        ),
      ),
      flash(
        b('Weather essentials', 'Les expressions météo'),
        [
          ['il fait beau', b('the weather is nice', 'il y a du soleil, temps agréable')],
          ['il fait frais', b('it is cool / chilly', 'température un peu fraîche')],
          ['il pleut', b('it is raining', 'la pluie tombe')],
          ['il neige', b('it is snowing', 'la neige tombe')],
          ['il y a du vent', b('it is windy', 'le vent souffle')],
        ],
      ),
      sort(
        b('Sort by weather structure: il fait or il y a?', 'Classez : avec il fait ou avec il y a ?'),
        [b('il fait…', 'il fait…'), b('il y a…', 'il y a…')],
        [
          ['beau', 0],
          ['du soleil', 1],
          ['froid', 0],
          ['du vent', 1],
          ['chaud', 0],
          ['des nuages', 1],
        ],
      ),
      mc(
        P.best,
        [
          'Il pleut beaucoup',
          'Il fait pleut',
          'Il y a pleut',
          'Il est pluie',
        ],
        {
          fr: 'Regarde par la fenêtre ! ___ : n’oublie pas ton parapluie.',
          explain: b('Rain uses the verb il pleut alone (no fait or y a).', 'La pluie s’exprime avec le verbe il pleut tout seul.'),
        },
      ),
      pairs(
        P.match,
        [
          ['il fait mauvais', b('the weather is bad', 'temps gris ou pluvieux')],
          ['il y a du soleil', b('it is sunny', 'le soleil brille')],
          ['il y a des nuages', b('it is cloudy', 'le ciel est couvert')],
          ['il y a du brouillard', b('it is foggy', 'visibilité réduite par la brume')],
          ['il fait vingt degrés', b('it is 20 degrees', 'température douce de 20 °C')],
        ],
      ),
      gap(
        P.complete,
        'Ce matin, il ___ froid, il ___ a du vent et il ___ un peu, alors j’ai très ___.',
        [['fait'], ['y'], ['pleut'], ['froid']],
        {
          choices: [
            ['fait', 'a', 'est'],
            ['y', 'en', 'fait'],
            ['pleut', 'pluie', 'vent'],
            ['froid', 'chaud', 'vent'],
          ],
          tr: 'This morning it is cold, it is windy and it is raining a little, so I feel very cold.',
          explain: b('Weather uses il fait froid, il y a du vent, il pleut; personal feeling uses j’ai très froid.', 'Météo : il fait froid, il y a du vent, il pleut ; sensation : j’ai très froid.'),
        },
      ),
      ord(
        P.order,
        'Aujourd’hui, il pleut et il y a beaucoup de vent.',
        {
          tr: 'Today, it is raining and it is very windy.',
          extra: ['neige'],
          explain: b('Aujourd’hui + il pleut + et + il y a beaucoup de vent.', 'Aujourd’hui + il pleut + et + il y a beaucoup de vent.'),
        },
      ),
    ],
    [
      b('Three patterns: il fait + adjective (beau, chaud, froid), il y a + du/des (du vent, des nuages), and il pleut / il neige.', 'Trois modèles : il fait + adjectif, il y a + du/des, et il pleut / il neige.'),
      b('Outside temperature: il fait froid; personal feeling: j’ai froid.', 'Temps dehors : il fait froid ; sensation du corps : j’ai froid.'),
      b('After beaucoup, use bare de: il y a beaucoup de vent / de nuages.', 'Après beaucoup, gardez de seul : il y a beaucoup de vent / de nuages.'),
    ],
    [
      ['il fait beau', b('it’s nice out', 'temps agréable et clair')],
      ['il fait frais', b('it’s cool / chilly', 'température légèrement fraîche')],
      ['il pleut', b('it’s raining', 'il tombe de la pluie')],
      ['il y a du vent', b('it’s windy', 'le vent souffle')],
      ['il y a des nuages', b('it’s cloudy', 'ciel couvert de nuages')],
    ],
  ),

  lesson(
    C,
    2,
    ['seasons-and-what-to-wear', 'saisons-et-tenues'],
    b('Seasons & dressing right', 'Saisons et tenues adaptées'),
    b('Pair the four seasons with en or au and use mettre and porter for coats, jumpers, and shoes.', 'Associer les quatre saisons à en ou au et utiliser mettre et porter pour s’habiller.'),
    [
      b('Use au printemps, en été, en automne, and en hiver accurately', 'Employer au printemps, en été, en automne et en hiver sans erreur'),
      b('Conjugate mettre (to put on) in the present tense', 'Conjuguer mettre au présent de l’indicatif'),
      b('Name key seasonal clothing: manteau, pull, écharpe, imperméable, bottes', 'Nommer les tenues de saison : manteau, pull, écharpe, imperméable, bottes'),
    ],
    13,
    [
      card(
        b('Four seasons & seasonal clothes', 'Les quatre saisons et les vêtements'),
        b(
          'Say **en été** (in summer), **en automne** (in autumn), **en hiver** (in winter)—all start with a vowel or silent *h*—and **au printemps** (in spring)! To say what you put on or wear, use **mettre** (to put on) or **porter** (to wear): **En hiver, je mets un manteau chaud et une écharpe.**',
          'On dit **en été**, **en automne**, **en hiver** (tous commencent par voyelle ou *h* muet), mais **au printemps** ! Pour vos tenues, utilisez **mettre** ou **porter** : **En hiver, je mets un manteau chaud et une écharpe.**',
        ),
        {
          ex: [
            ['Au printemps, je porte souvent une veste légère.', 'In spring, I often wear a light jacket.'],
            ['En automne, il met son imperméable et ses bottes quand il pleut.', 'In autumn, he puts on his raincoat and boots when it rains.'],
          ],
        },
      ),
      tip(
        b('Au printemps vs. en été / automne / hiver', 'Au printemps ou en été ?'),
        b(
          'Remember the quick shortcut: **three seasons take en** (**en été, en automne, en hiver**) because they start with a vowel or silent *h*. Only **printemps** starts with a consonant, so it takes **au**: **au printemps**.',
          'Astuce simple : **trois saisons prennent en** (**en été, en automne, en hiver**) car elles commencent par une voyelle ou un *h* muet. Seul **printemps** commence par une consonne : **au printemps**.',
        ),
      ),
      conj(
        'mettre',
        b('present', 'présent'),
        [
          ['je', 'mets'],
          ['tu', 'mets'],
          ['il / elle', 'met'],
          ['nous', 'mettons'],
          ['vous', 'mettez'],
          ['ils / elles', 'mettent'],
        ],
        {
          given: [0],
          explain: b('Singular drops one t (je mets, il met); plural doubles the t (nous mettons, ils mettent).', 'Un seul t au singulier (je mets, il met), deux t au pluriel (nous mettons, ils mettent).'),
        },
      ),
      mc(
        P.best,
        [
          'au printemps',
          'en printemps',
          'à printemps',
          'du printemps',
        ],
        {
          fr: 'Les fleurs arrivent ___ et les journées deviennent plus longues.',
          explain: b('Spring is always au printemps (never en printemps).', 'On dit toujours au printemps (jamais en printemps).'),
        },
      ),
      pairs(
        P.match,
        [
          ['un manteau', b('a coat', 'vêtement chaud d’hiver')],
          ['un pull', b('a sweater / jumper', 'vêtement chaud en laine')],
          ['une écharpe', b('a scarf', 'autour du cou contre le froid')],
          ['un imperméable', b('a raincoat', 'veste contre la pluie')],
          ['des bottes', b('boots', 'chaussures montantes')],
        ],
      ),
      mc(
        P.form,
        [
          'mettent',
          'mets',
          'mettons',
          'metent',
        ],
        {
          fr: 'En hiver, les enfants ___ leurs gants et leur bonnet avant de sortir.',
          explain: b('les enfants = ils/elles, so use mettent (double t).', 'les enfants = ils/elles → mettent (avec deux t).'),
        },
      ),
      gap(
        P.complete,
        '___ été, je porte un tee-shirt léger, mais ___ automne, je ___ un pull chaud.',
        [['En'], ['en'], ['mets']],
        {
          choices: [
            ['En', 'Au', 'À'],
            ['en', 'au', 'dans'],
            ['mets', 'met', 'mettons'],
          ],
          tr: 'In summer, I wear a light T-shirt, but in autumn, I put on a warm sweater.',
          explain: b('Both été and automne take en; je + mettre = je mets.', 'été et automne prennent en ; avec je, mettre donne je mets.'),
        },
      ),
      ord(
        P.order,
        'En hiver, je mets un manteau chaud et une écharpe.',
        {
          tr: 'In winter, I put on a warm coat and a scarf.',
          extra: ['été'],
          explain: b('En hiver + je mets + un manteau chaud et une écharpe.', 'En hiver + je mets + un manteau chaud et une écharpe.'),
        },
      ),
    ],
    [
      b('Seasons: au printemps, en été, en automne, en hiver.', 'Saisons : au printemps, en été, en automne, en hiver.'),
      b('mettre (to put on): je mets, tu mets, il met, nous mettons, vous mettez, ils mettent.', 'mettre : je mets, tu mets, il met, nous mettons, vous mettez, ils mettent.'),
      b('Cold/rain clothes: le manteau, le pull, l’écharpe (f.), l’imperméable (m.), les gants, les bottes (f.).', 'Tenues : manteau, pull, écharpe, imperméable, gants, bottes.'),
    ],
    [
      ['au printemps', b('in spring', 'la saison des fleurs')],
      ['en hiver', b('in winter', 'la saison la plus froide')],
      ['un manteau', b('a coat', 'vêtement chaud d’extérieur')],
      ['une écharpe', b('a scarf', 'tissu chaud autour du cou')],
      ['un imperméable', b('a raincoat', 'vêtement qui protège de la pluie')],
    ],
  ),

  lesson(
    C,
    3,
    ['packing-for-forecast', 'preparer-sa-valise-meteo'],
    b('Forecasts & packing your bag', 'Météo et valise adaptée'),
    b('Read a simple weather forecast in Celsius and pack the right coat, umbrella, or sunglasses.', 'Lire un bulletin météo en degrés Celsius et préparer parapluie, veste ou lunettes de soleil.'),
    [
      b('Understand Celsius temperature cues in French forecasts', 'Interpréter les températures en degrés Celsius d’un bulletin météo'),
      b('Use si + present tense (s’il pleut, s’il fait chaud) for weather plans', 'Utiliser si + présent (s’il pleut, s’il fait chaud) pour adapter sa tenue'),
      b('Write a short message about today’s weather and what you are wearing or packing', 'Écrire un court message sur la météo du jour et sa tenue ou valise'),
    ],
    13,
    [
      card(
        b('Packing for the forecast', 'Préparer son sac selon la météo'),
        b(
          'Use **si** (if) with the present tense to decide what to pack: **S’il pleut, prends ton parapluie !** (Remember **si + il** contracts to **s’il**, never *si il*!). **S’il fait soleil**, pack **des lunettes de soleil**, **une casquette**, and **de la crème solaire**.',
          'Utilisez **si** + présent pour adapter votre sac : **S’il pleut, prends ton parapluie !** (Attention : **si + il** devient **s’il**, jamais *si il* !). **S’il fait beau**, prenez **des lunettes de soleil**, **une casquette** et **de la crème solaire**.',
        ),
        {
          ex: [
            ['S’il fait frais ce soir, j’emporte une veste dans mon sac.', 'If it is cool tonight, I’m bringing a jacket in my bag.'],
            ['Ils annoncent vingt-huit degrés demain : mets des vêtements légers !', 'They are forecasting 28 degrees tomorrow: wear light clothes!'],
          ],
        },
      ),
      culture(
        b('Celsius benchmarks in French', 'Les repères en degrés Celsius'),
        b(
          'In France and Québec, temperatures are always in **degrés Celsius**: **0 °C** (*zéro degré*) is freezing; **10–15 °C** feels cool (*il fait frais*, wear a jacket); **20–24 °C** is mild and pleasant; **30 °C+** is hot, and an intense summer heatwave is **une canicule**!',
          'En France comme au Québec, la météo parle en **degrés Celsius** : **0 °C** = il gèle ; **10–15 °C** = il fait frais (une veste suffit) ; **20–24 °C** = doux ; **30 °C+** = il fait très chaud, et plusieurs jours très chauds forment **une canicule** !',
        ),
      ),
      flash(
        b('Forecast & packing accessories', 'Météo et accessoires du sac'),
        [
          ['un parapluie', b('an umbrella', 'accessoire contre la pluie')],
          ['des lunettes de soleil', b('sunglasses', 'lunettes contre le soleil')],
          ['une veste', b('a jacket / light coat', 'vêtement léger de mi-saison')],
          ['la crème solaire', b('sunscreen', 'crème de protection solaire')],
          ['faire sa valise', b('to pack one’s suitcase', 'préparer ses affaires de voyage')],
        ],
      ),
      mc(
        P.best,
        [
          'S’il pleut',
          'Si il pleut',
          'S’elle pleut',
          'Si pleut',
        ],
        {
          fr: '___ demain matin, nous resterons au musée toute la matinée.',
          explain: b('si + il always contracts to s’il: S’il pleut.', 'si + il se contracte obligatoirement en s’il : S’il pleut.'),
        },
      ),
      dlg(
        b('Packing for a weekend trip', 'Préparer sa valise pour le week-end'),
        b('Léa and Hugo check the weather forecast before packing for Lyon.', 'Léa et Hugo regardent la météo avant de faire leur valise pour Lyon.'),
        [['Léa', 'f'], ['Hugo', 'm']],
        [
          [0, 'Hugo, tu as regardé la météo pour Lyon ce week-end ?', 'Hugo, did you check the weather for Lyon this weekend?'],
          [1, 'Oui ! Samedi, il fait vingt-deux degrés avec du soleil, mais dimanche il pleut.', 'Yes! Saturday it’s 22 degrees and sunny, but Sunday it rains.'],
          [0, {
            options: [
              'D’accord, alors je prends des lunettes de soleil et un parapluie.',
              'D’accord, alors j’ai vingt-deux degrés dans mon manteau.',
              'Non, il est printemps samedi.',
            ],
            explain: b('Sun + rain calls for sunglasses (lunettes de soleil) and an umbrella (parapluie).', 'Soleil samedi et pluie dimanche : lunettes de soleil et parapluie.'),
          }],
          [1, 'Bonne idée ! Mets aussi un pull léger pour le soir : il fait un peu frais.', 'Good idea! Also pack a light sweater for the evening: it gets a bit cool.'],
          [0, {
            options: [
              'C’est noté, je finis de faire ma valise tout de suite.',
              'Oui, je mets le vent dans ma valise.',
              'Non, il neige trente degrés.',
            ],
            explain: b('Wrap up naturally with je finis de faire ma valise.', 'Répondez naturellement avec je finis de faire ma valise.'),
          }],
        ],
      ),
      gap(
        P.complete,
        '___ fait très chaud aujourd’hui ! Je prends mes ___ de soleil et ma ___ solaire avant de partir.',
        [['Il'], ['lunettes'], ['crème']],
        {
          choices: [
            ['Il', 'J’ai', 'C’est'],
            ['lunettes', 'bottes', 'écharpes'],
            ['crème', 'valise', 'pluie'],
          ],
          tr: 'It is very hot today! I’m grabbing my sunglasses and my sunscreen before leaving.',
          explain: b('Weather uses Il fait chaud; sun gear is lunettes de soleil and crème solaire.', 'Météo : Il fait chaud ; soleil : lunettes de soleil et crème solaire.'),
        },
      ),
      ord(
        P.order,
        'Prends ton parapluie s’il pleut cet après-midi.',
        {
          tr: 'Take your umbrella if it rains this afternoon.',
          extra: ['soleil'],
          explain: b('Prends ton parapluie + s’il pleut + cet après-midi.', 'Prends ton parapluie + s’il pleut + cet après-midi.'),
        },
      ),
      write(
        b('Describe today’s weather & outfit', 'Décrivez la météo du jour et votre tenue'),
        b('Write 3 sentences (20–45 words) describing the weather outside today, what clothes you are wearing, and one accessory in your bag.', 'Écrivez 3 phrases (20–45 mots) sur la météo d’aujourd’hui, les vêtements que vous mettez et un accessoire que vous prenez dans votre sac.'),
        20,
        45,
        [
          b('Describe the weather with il fait, il y a, il pleut, or il neige', 'Décrire la météo avec il fait, il y a, il pleut ou il neige'),
          b('Say what you wear or put on (je mets / je porte)', 'Dire ce que vous portez ou mettez (je mets / je porte)'),
          b('Include a useful item like un parapluie or des lunettes de soleil', 'Ajouter un accessoire utile (parapluie, lunettes de soleil, écharpe…)'),
        ],
        'Aujourd’hui, il fait froid et il pleut beaucoup. Je mets mon manteau chaud, mon écharpe et mes bottes. Dans mon sac, je prends aussi un parapluie pour rester au sec toute la journée.',
        { phrases: ['Aujourd’hui, il', 'Je mets', 'un manteau', 'Dans mon sac, je prends', 'parapluie'] },
      ),
    ],
    [
      b('Contract si + il → s’il (S’il pleut, S’il fait froid) to talk about weather conditions.', 'Contractez toujours si + il en s’il (S’il pleut, S’il fait froid).'),
      b('Key weather accessories: un parapluie (umbrella), des lunettes de soleil, de la crème solaire, une veste.', 'Accessoires météo : un parapluie, des lunettes de soleil, de la crème solaire, une veste.'),
      b('French forecasts use Celsius: ~10 °C is cool (frais), ~22 °C is mild (doux), 30 °C+ is hot.', 'Températures en Celsius : 10 °C = frais, 22 °C = doux, 30 °C+ = très chaud.'),
    ],
    [
      ['un parapluie', b('umbrella', 'protection contre la pluie')],
      ['des lunettes de soleil', b('sunglasses', 'lunettes contre la lumière vive')],
      ['une veste', b('jacket', 'vêtement léger de mi-saison')],
      ['faire sa valise', b('to pack one’s suitcase', 'préparer ses bagages')],
      ['s’il pleut', b('if it rains', 'en cas de pluie')],
    ],
  ),
];

export default lessons;
