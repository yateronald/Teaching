import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Start your French day smoothly from the first alarm to walking out the door. Master essential reflexive verbs, the parts of the day, and natural breakfast and departure phrases.',
    'Commencez votre journée en français, du réveil jusqu’au départ de la maison. Maîtrisez les verbes pronominaux clés, les moments de la journée et les phrases du petit déjeuner.',
  ),
  outcomes: [
    b('Describe waking up, showering, and getting dressed using reflexive verbs', 'Décrire le réveil, la douche et l’habillage avec les verbes pronominaux'),
    b('Refer naturally to morning, noon, afternoon, evening, and night', 'Situer ses activités le matin, à midi, l’après-midi, le soir et la nuit'),
    b('Distinguish daily habits (le matin) from today specifically (ce matin)', 'Distinguer une habitude quotidienne (le matin) de ce jour précis (ce matin)'),
    b('Talk about breakfast, packing up, and leaving on time or running late', 'Parler du petit déjeuner, de ses affaires et du départ à l’heure ou en retard'),
  ],
};

const C = 'bg-morning-routine';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['wake-up-and-get-ready', 'reveil-et-preparation-matin'],
    b('Waking up & getting ready', 'Se réveiller et se préparer'),
    b('Use everyday reflexive verbs like se réveiller, se lever, se laver, and s’habiller to describe your morning.', 'Employer les verbes pronominaux du quotidien comme se réveiller, se lever, se laver et s’habiller pour raconter son matin.'),
    [
      b('Conjugate key morning reflexive verbs in the present tense', 'Conjuguer les principaux verbes pronominaux du matin au présent'),
      b('Tell apart waking up (se réveiller) and getting out of bed (se lever)', 'Distinguer ouvrir les yeux (se réveiller) et sortir du lit (se lever)'),
      b('Say you wash your face or brush your teeth without possessive traps', 'Dire se laver le visage ou se brosser les dents sans erreur de possessif'),
    ],
    13,
    [
      card(
        b('Your morning actions with me, te, se', 'Les gestes du matin avec me, te, se'),
        b(
          'Actions you do to yourself use a **reflexive verb**: **je me réveille** (I wake up), **je me lève** (I get up), **je me lave** (I wash), **je m’habille** (I get dressed). Before a vowel or silent *h*, **me / te / se** become **m’ / t’ / s’**.',
          'Les gestes que l’on fait sur soi-même utilisent un **verbe pronominal** : **je me réveille**, **je me lève**, **je me lave**, **je m’habille**. Devant une voyelle ou un *h* muet, **me / te / se** deviennent **m’ / t’ / s’**.',
        ),
        {
          table: {
            head: [b('Infinitive', 'Infinitif'), b('With je', 'Avec je'), b('Meaning', 'Sens')],
            rows: [
              ['se réveiller', 'je me réveille', b('to wake up', 'sortir du sommeil')],
              ['se lever', 'je me lève', b('to get up', 'sortir du lit')],
              ['se doucher / prendre une douche', 'je me douche', b('to shower', 'prendre une douche')],
              ['se brosser les dents', 'je me brosse les dents', b('to brush one’s teeth', 'nettoyer ses dents')],
              ['s’habiller', 'je m’habille', b('to get dressed', 'mettre ses vêtements')],
            ],
          },
          ex: [
            ['Je me réveille à six heures trente, mais je me lève à sept heures.', 'I wake up at 6:30, but I get up at 7:00.'],
            ['Tu t’habilles vite avant de partir ?', 'Do you get dressed quickly before leaving?'],
          ],
        },
      ),
      trap(
        b('No mon/mes with body parts!', 'Pas de mon / mes pour le corps !'),
        b(
          'Because **me / te / se** already show whose body it is, French uses **le, la, les** — never *mon, ma, mes*: say **Je me brosse les dents** and **Elle se lave le visage**, never *Je me brosse mes dents*.',
          'Comme **me / te / se** indiquent déjà la personne, on emploie **le, la, les**, jamais *mon, ma, mes* : dites **Je me brosse les dents** et **Elle se lave le visage**, jamais *Je me brosse mes dents*.',
        ),
      ),
      flash(
        b('Morning routine verbs', 'Les verbes du réveil'),
        [
          ['se réveiller', b('to wake up', 'ouvrir les yeux le matin')],
          ['se lever', b('to get up', 'sortir du lit')],
          ['se doucher', b('to take a shower', 'se laver sous la douche')],
          ['se brosser les dents', b('to brush one’s teeth', 'se nettoyer les dents')],
          ['s’habiller', b('to get dressed', 'mettre ses vêtements')],
        ],
      ),
      conj(
        'se lever',
        b('present', 'présent'),
        [
          ['je', 'me lève'],
          ['tu', 'te lèves'],
          ['il / elle', 'se lève'],
          ['nous', 'nous levons'],
          ['vous', 'vous levez'],
          ['ils / elles', 'se lèvent'],
        ],
        {
          given: [0],
          explain: b('Notice the accent grave è in je/tu/il/ils (me lève), while nous/vous keep e (nous levons).', 'Notez l’accent grave è pour je/tu/il/ils (me lève), tandis que nous/vous gardent e (nous levons).'),
        },
      ),
      mc(
        P.best,
        [
          'me réveille',
          'me lève',
          'm’habille',
          'me brosse',
        ],
        {
          fr: 'Mon réveil sonne à 6 h 45 : je ___, mais je reste dix minutes au lit.',
          explain: b('Opening your eyes while staying in bed is se réveiller.', 'Ouvrir les yeux en restant encore au lit correspond à se réveiller.'),
        },
      ),
      mc(
        b('Which sentence is natural French?', 'Quelle phrase est correcte en français naturel ?'),
        [
          'Il se brosse les dents après le café.',
          'Il brosse ses dents après le café.',
          'Il se brosse ses dents après le café.',
          'Il brosse les dents à lui.',
        ],
        {
          explain: b('Use reflexive se brosser + definite article les dents.', 'On emploie le verbe pronominal se brosser + l’article défini les dents.'),
        },
      ),
      gap(
        P.complete,
        'Chaque matin, tu ___ réveilles à sept heures et tu ___ habilles en cinq minutes.',
        [['te'], ['t’']],
        {
          choices: [
            ['te', 'me', 'se'],
            ['t’', 'te', 's’'],
          ],
          tr: 'Every morning, you wake up at seven and get dressed in five minutes.',
          explain: b('With tu, use te before a consonant (te réveilles) and t’ before a silent h (t’habilles).', 'Avec tu, on emploie te devant une consonne (te réveilles) et t’ devant un h muet (t’habilles).'),
        },
      ),
      ord(
        P.order,
        'Je me lève à sept heures et je prends une douche.',
        {
          tr: 'I get up at seven o’clock and take a shower.',
          extra: ['suis'],
          explain: b('Put je + me lève + à sept heures, then je prends une douche.', 'Placez je + me lève + à sept heures, puis je prends une douche.'),
        },
      ),
    ],
    [
      b('Morning verbs use reflexive pronouns me, te, se, nous, vous, se (or m’, t’, s’ before a vowel/h).', 'Les verbes du matin utilisent me, te, se, nous, vous, se (ou m’, t’, s’ devant voyelle/h).'),
      b('se réveiller = wake up; se lever = actually get out of bed.', 'se réveiller = sortir du sommeil ; se lever = sortir du lit.'),
      b('Use le, la, les with body parts after reflexive verbs: se laver les mains, se brosser les dents.', 'On met le, la, les devant les parties du corps : se laver les mains, se brosser les dents.'),
    ],
    [
      ['se réveiller', b('to wake up', 'sortir du sommeil')],
      ['se lever', b('to get up', 'quitter le lit')],
      ['se doucher', b('to shower', 'prendre une douche')],
      ['se brosser les dents', b('to brush one’s teeth', 'nettoyer ses dents')],
      ['s’habiller', b('to get dressed', 'mettre ses vêtements')],
    ],
  ),

  lesson(
    C,
    2,
    ['parts-of-the-day', 'les-moments-de-la-journee'],
    b('Morning, noon, evening & night', 'Matin, midi, soir et nuit'),
    b('Name every part of the day and talk clearly about daily habits versus what happens today.', 'Nommer chaque moment de la journée et distinguer habitudes quotidiennes et journée d’aujourd’hui.'),
    [
      b('Use le matin, l’après-midi, le soir, à midi, and la nuit accurately', 'Employer correctement le matin, l’après-midi, le soir, à midi et la nuit'),
      b('Express routine (le matin) versus a specific day (ce matin)', 'Distinguer une habitude (le matin) d’un moment précis (ce matin)'),
      b('Place tôt, tard, souvent, and d’habitude in everyday sentences', 'Utiliser tôt, tard, souvent et d’habitude dans des phrases simples'),
    ],
    13,
    [
      card(
        b('The rhythm of a French day', 'Les moments de la journée'),
        b(
          'To describe your day, learn the five key moments: **le matin** (morning), **midi** (noon), **l’après-midi** (afternoon), **le soir** (evening), and **la nuit** (night). Notice **à midi** (at noon) and **à minuit** (at midnight) take **à**, while habits use **le matin / le soir** with **no preposition**.',
          'Pour situer votre journée, retenez cinq repères : **le matin**, **midi**, **l’après-midi**, **le soir** et **la nuit**. On dit **à midi** et **à minuit**, mais pour une habitude on emploie **le matin / le soir** **sans préposition**.',
        ),
        {
          table: {
            head: [b('Moment', 'Moment'), b('Habit', 'Habitude'), b('Today', 'Aujourd’hui')],
            rows: [
              ['le matin', 'Le matin, je cours.', 'Ce matin, il pleut.'],
              ['midi', 'À midi, je déjeune.', 'Ce midi, je mange ici.'],
              ['l’après-midi', 'L’après-midi, je travaille.', 'Cet après-midi, je sors.'],
              ['le soir', 'Le soir, je lis un livre.', 'Ce soir, je cuisine.'],
              ['la nuit', 'La nuit, la rue est calme.', 'Cette nuit, il fait froid.'],
            ],
          },
          ex: [
            ['D’habitude, je me couche tôt le soir.', 'Usually, I go to bed early in the evening.'],
            ['À midi, nous mangeons à la cantine.', 'At noon, we eat at the cafeteria.'],
          ],
        },
      ),
      tip(
        b('Never say « dans le matin »!', 'Ne dites jamais « dans le matin » !'),
        b(
          'English says *in the morning*, but French drops the preposition: say **le matin**, **l’après-midi**, **le soir**. For a specific one today, switch **le** to **ce** (or **cet** before *après-midi*, **cette** before *nuit*).',
          'Contrairement à l’anglais *in the morning*, le français n’ajoute pas de préposition : dites **le matin**, **l’après-midi**, **le soir**. Pour aujourd’hui précisément, remplacez **le** par **ce** (ou **cet** avant *après-midi*, **cette** avant *nuit*).',
        ),
      ),
      flash(
        b('Parts of the day & time words', 'Moments et repères de temps'),
        [
          ['le matin', b('in the morning (habit)', 'chaque matin')],
          ['à midi', b('at noon / midday', 'à douze heures')],
          ['l’après-midi', b('in the afternoon', 'entre midi et le soir')],
          ['le soir', b('in the evening', 'en fin de journée')],
          ['tôt / tard', b('early / late', 'de bonne heure / à une heure avancée')],
        ],
      ),
      sort(
        b('Sort into Earlier in the day or Later in the day.', 'Classez : plutôt en début de journée ou plutôt en fin de journée.'),
        [b('Morning & noon', 'Matin et midi'), b('Evening & night', 'Soir et nuit')],
        [
          ['se réveiller tôt', 0],
          ['prendre le petit déjeuner', 0],
          ['déjeuner à midi', 0],
          ['se coucher tard', 1],
          ['dîner le soir', 1],
          ['dormir la nuit', 1],
        ],
      ),
      mc(
        P.best,
        [
          'Le matin',
          'Dans le matin',
          'Sur le matin',
          'À le matin',
        ],
        {
          fr: '___, j’écoute la radio en préparant mon thé.',
          explain: b('French uses le matin with no preposition for morning habits.', 'On dit simplement le matin, sans préposition, pour une habitude.'),
        },
      ),
      pairs(
        P.match,
        [
          ['ce matin', b('this morning', 'le matin d’aujourd’hui')],
          ['à midi', b('at noon', 'à douze heures')],
          ['cet après-midi', b('this afternoon', 'l’après-midi d’aujourd’hui')],
          ['ce soir', b('tonight / this evening', 'le soir d’aujourd’hui')],
          ['d’habitude', b('usually', 'en général')],
        ],
      ),
      gap(
        P.complete,
        '___, je me réveille très ___ à six heures, et je rentre chez moi ___ midi.',
        [['D’habitude'], ['tôt'], ['à']],
        {
          choices: [
            ['D’habitude', 'Demain', 'La nuit'],
            ['tôt', 'tard', 'nuit'],
            ['à', 'dans', 'en'],
          ],
          tr: 'Usually, I wake up very early at six o’clock, and I come home at noon.',
          explain: b('Six a.m. is early (tôt), and noon always takes à (à midi).', 'Six heures du matin est tôt, et midi se construit toujours avec à (à midi).'),
        },
      ),
      ord(
        P.order,
        'Le matin, je pars tôt mais je rentre tard le soir.',
        {
          tr: 'In the morning, I leave early but I come home late in the evening.',
          extra: ['nuit'],
          explain: b('Contrast le matin + tôt with tard + le soir.', 'Opposez le matin + tôt avec tard + le soir.'),
        },
      ),
    ],
    [
      b('Drop “in”: say le matin, l’après-midi, le soir, la nuit for routines.', 'Pas de préposition « dans » : dites le matin, l’après-midi, le soir, la nuit.'),
      b('Use à with clock anchors: à midi (at noon), à minuit (at midnight).', 'Employez à devant midi et minuit : à midi, à minuit.'),
      b('Use ce matin, cet après-midi, ce soir, cette nuit for today specifically.', 'Pour aujourd’hui précisément, dites ce matin, cet après-midi, ce soir, cette nuit.'),
    ],
    [
      ['le matin', b('in the morning', 'le début de la journée')],
      ['à midi', b('at noon', 'à douze heures')],
      ['cet après-midi', b('this afternoon', 'aujourd’hui après midi')],
      ['ce soir', b('tonight / this evening', 'aujourd’hui en fin de journée')],
      ['tôt / tard', b('early / late', 'de bonne heure / tardivement')],
    ],
  ),

  lesson(
    C,
    3,
    ['breakfast-and-leaving-home', 'petit-dejeuner-et-depart'],
    b('Breakfast & heading out', 'Petit déjeuner et départ'),
    b('Talk about what you eat and drink in the morning, pack your bag, and leave on time.', 'Parler de ce qu’on mange et boit le matin, préparer ses affaires et partir à l’heure.'),
    [
      b('Name common French breakfast items with du, de la, un, une', 'Nommer les éléments du petit déjeuner avec du, de la, un, une'),
      b('Use préparer, prendre, boire, and partir to describe leaving home', 'Employer préparer, prendre, boire et partir pour raconter le départ'),
      b('Say you are early, on time, or running late (en avance, à l’heure, en retard)', 'Dire si on est en avance, à l’heure ou en retard'),
    ],
    13,
    [
      card(
        b('Coffee, toast & out the door', 'Café, tartines et départ'),
        b(
          'In the morning, you **prends le petit déjeuner** (have breakfast), **bois un café** or **du thé**, and eat **une tartine** (buttered/jam toast) or **des céréales**. Before leaving (**partir**), grab your **clés** (keys) and check if you are **à l’heure** (on time) or **en retard** (late).',
          'Le matin, on **prend le petit déjeuner**, on **boit un café** ou **du thé**, et on mange **une tartine** ou **des céréales**. Avant de **partir**, on vérifie ses **clés** pour arriver **à l’heure** et pas **en retard**.',
        ),
        {
          ex: [
            ['Je prends un bol de thé et une tartine de confiture.', 'I have a bowl of tea and a slice of toast with jam.'],
            ['Vite, je prends mes clés : je suis déjà en retard !', 'Quick, I’m grabbing my keys: I am already late!'],
          ],
        },
      ),
      culture(
        b('A classic French breakfast', 'Le petit déjeuner à la française'),
        b(
          'Everyday French breakfasts are light and mostly sweet: a **café** or **chocolat chaud** (often served in a **bol** at home) with **une tartine** of bread, butter, and jam. Croissants are usually a weekend treat rather than every weekday!',
          'En semaine, le petit déjeuner français est simple et plutôt sucré : un **café** ou un **chocolat chaud** (souvent dans un **bol**) avec **une tartine** de beurre et confiture. Les croissants sont surtout pour le week-end !',
        ),
      ),
      mc(
        P.best,
        [
          'en retard',
          'à l’heure',
          'en avance',
          'tôt',
        ],
        {
          fr: 'Il est 8 h 25 et mon train part à 8 h 20 : je suis ___ !',
          explain: b('Being behind schedule is être en retard.', 'Quand le train est déjà parti, on est en retard.'),
        },
      ),
      pairs(
        P.match,
        [
          ['le petit déjeuner', b('breakfast', 'le repas du matin')],
          ['une tartine', b('a slice of bread with butter/jam', 'du pain avec beurre ou confiture')],
          ['mes affaires', b('my things / my bag and gear', 'sac, téléphone, clés…')],
          ['être à l’heure', b('to be on time', 'arriver au moment prévu')],
          ['être en avance', b('to be early', 'arriver avant l’heure')],
        ],
      ),
      dlg(
        b('Morning rush at the flat', 'Le départ du matin en colocation'),
        b('Lina and Sam are both getting ready in the kitchen before leaving.', 'Lina et Sam terminent de se préparer dans la cuisine avant de sortir.'),
        [['Lina', 'f'], ['Sam', 'm']],
        [
          [0, 'Bonjour Sam ! Tu as déjà pris ton petit déjeuner ?', 'Good morning Sam! Have you already had breakfast?'],
          [1, {
            options: [
              'Pas encore, je bois juste un café et je prends une tartine.',
              'Oui, je me réveille mes dents dans la douche.',
              'Non, je suis à minuit ce matin.',
            ],
            explain: b('In the morning, je bois un café et je prends une tartine fits naturally.', 'Le matin, je bois un café et je prends une tartine est la réponse naturelle.'),
          }],
          [0, 'Dépêche-toi un peu, il est presque huit heures !', 'Hurry up a little, it’s almost eight o’clock!'],
          [1, {
            options: [
              'Oui, je prends mes clés et mon sac, je pars dans deux minutes.',
              'Oui, je me couche très tard ce matin.',
              'Non, je reste dans le matin.',
            ],
            explain: b('Say je prends mes clés et mon sac and je pars to announce you are leaving.', 'Dites je prends mes clés et mon sac et je pars pour annoncer votre départ.'),
          }],
          [0, 'Parfait ! Comme ça, nous allons arriver à l’heure au bureau.', 'Perfect! That way, we will arrive on time at the office.'],
        ],
      ),
      gap(
        P.complete,
        'Je prépare mes ___ dans mon sac, je ___ un verre de jus d’orange et je ___ à huit heures.',
        [['affaires'], ['bois'], ['pars']],
        {
          choices: [
            ['affaires', 'tartines', 'heures'],
            ['bois', 'lève', 'dors'],
            ['pars', 'couche', 'réveille'],
          ],
          tr: 'I pack my things in my bag, I drink a glass of orange juice, and I leave at eight o’clock.',
          explain: b('affaires = belongings, bois = drink (from boire), pars = leave (from partir).', 'affaires = objets personnels, bois = boire, pars = partir.'),
        },
      ),
      ord(
        P.order,
        'Je prends mon petit déjeuner puis je pars au travail.',
        {
          tr: 'I have my breakfast then I leave for work.',
          extra: ['suis'],
          explain: b('je prends mon petit déjeuner + puis + je pars au travail.', 'je prends mon petit déjeuner + puis + je pars au travail.'),
        },
      ),
      write(
        b('Describe your morning routine', 'Racontez votre routine du matin'),
        b('Write 3 short sentences (20–45 words) about your morning: say when you wake up or get up, one thing you eat or drink, and when you leave.', 'Écrivez 3 courtes phrases (20–45 mots) sur votre matin : dites à quelle heure vous vous réveillez ou levez, ce que vous mangez ou buvez, et quand vous partez.'),
        20,
        45,
        [
          b('Use at least two reflexive verbs (se réveiller, se lever, se doucher, s’habiller)', 'Utiliser au moins deux verbes pronominaux (se réveiller, se lever, se doucher, s’habiller)'),
          b('Mention breakfast or a drink', 'Mentionner le petit déjeuner ou une boisson'),
          b('Include a time or part of the day (le matin, à huit heures…)', 'Indiquer une heure ou un moment de la journée'),
        ],
        'Le matin, je me réveille à sept heures. Je me lève tout de suite, je prends une douche et je m’habille. Ensuite, je bois un café avec une tartine et je pars travailler à huit heures.',
        { phrases: ['Le matin,', 'je me réveille à', 'je prends une douche', 'je bois un café', 'je pars à'] },
      ),
    ],
    [
      b('Use prendre le petit déjeuner and boire un café / du thé for morning meals.', 'On dit prendre le petit déjeuner et boire un café / du thé.'),
      b('Time status: être en avance (early), être à l’heure (on time), être en retard (late).', 'Ponctualité : être en avance, être à l’heure, être en retard.'),
      b('Useful departure verbs: préparer ses affaires (pack), partir (leave), arriver (arrive).', 'Verbes du départ : préparer ses affaires, partir, arriver.'),
    ],
    [
      ['le petit déjeuner', b('breakfast', 'le premier repas du jour')],
      ['une tartine', b('toast with butter or jam', 'tranche de pain tartinée')],
      ['partir', b('to leave', 'quitter la maison')],
      ['être à l’heure', b('to be on time', 'arriver sans retard')],
      ['être en retard', b('to be late', 'arriver après l’heure')],
    ],
  ),
];

export default lessons;
