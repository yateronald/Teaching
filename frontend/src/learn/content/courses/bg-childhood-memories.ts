import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'What games did you play after school? What cartoons did you watch on Wednesday mornings? Talking about childhood is one of the warmest ways to connect in French, and it naturally puts the imparfait into action. This A2 course guides you through memories, school days, and life back then.',
    'À quoi jouiez-vous après l’école ? Quels dessins animés regardiez-vous le mercredi matin ? Parler de son enfance crée tout de suite du lien en français, tout en pratiquant l’imparfait de façon naturelle. Ce cours A2 vous accompagne entre souvenirs, école et vie d’autrefois.',
  ),
  outcomes: [
    b('Talk about childhood games, snacks, and habits using the imparfait', 'Raconter ses jeux, goûters et habitudes d’enfant avec l’imparfait'),
    b('Describe primary school, favourite teachers, and close friends', 'Décrire l’école primaire, ses professeurs et ses camarades de classe'),
    b('Contrast how life used to be with today using avant… mais maintenant…', 'Comparer autrefois et aujourd’hui avec avant… mais maintenant…'),
    b('Choose accurately between imparfait (habits/scenes) and passé composé (one-time events)', 'Distinguer l’imparfait (habitudes/décor) et le passé composé (actions ponctuelles)'),
  ],
};

const C = 'bg-childhood-memories';
const IMP = b('imparfait', 'imparfait');

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['what-you-used-to-love', 'ce-que-j-aimais-enfant'],
    b('What I used to love as a child', 'Ce que j’aimais quand j’étais petit'),
    b('Share favourite childhood games, cartoons, and weekend routines with the imparfait.', 'Raconter ses jeux préférés, ses dessins animés et ses habitudes du week-end à l’imparfait.'),
    [
      b('Use Quand j’étais petit(e)… with imparfait verb endings', 'Employer Quand j’étais petit(e)… avec les terminaisons de l’imparfait'),
      b('Conjugate jouer in the imparfait cleanly', 'Conjuguer jouer à l’imparfait sans erreur'),
      b('Name childhood games, toys, and simple joys', 'Nommer les jeux, jouets et petits plaisirs de l’enfance'),
    ],
    13,
    [
      card(
        b('Opening a childhood memory', 'Raconter ses habitudes d’enfant'),
        b(
          'To say what you *used to do* or *loved doing* as a child, French uses **l’imparfait**: **-ais, -ais, -ait, -ions, -iez, -aient**. Start naturally with **Quand j’étais petit(e)…**, **Tous les samedis…**, or **J’adorais…** + infinitive or noun.',
          'Pour dire ce que vous *faisiez souvent* ou *aimiez* enfant, le français emploie **l’imparfait** : **-ais, -ais, -ait, -ions, -iez, -aient**. Commencez simplement par **Quand j’étais petit(e)…**, **Tous les samedis…** ou **J’adorais…**',
        ),
        {
          ex: [
            ['Quand j’étais petite, je jouais souvent dans le jardin avec mon frère.', 'When I was little, I often played in the garden with my brother.'],
            ['Tous les dimanches matin, nous regardions des dessins animés.', 'Every Sunday morning, we used to watch cartoons.'],
          ],
        },
      ),
      tip(
        b('How to spot the imparfait cue', 'Les indices de l’imparfait'),
        b(
          'Words of repetition and time periods almost always call for the imparfait: **souvent** (often), **toujours** (always), **tous les étés** (every summer), **autrefois** (in the old days), and **à cet âge-là** (at that age).',
          'Les mots qui indiquent la répétition ou une période appellent presque toujours l’imparfait : **souvent**, **toujours**, **tous les étés**, **autrefois** et **à cet âge-là**.',
        ),
      ),
      flash(
        b('Childhood joys', 'Plaisirs d’enfance'),
        [
          ['un dessin animé', b('a cartoon', 'film d’animation pour enfants')],
          ['une bande dessinée (BD)', b('a comic book', 'histoire racontée en images')],
          ['jouer à cache-cache', b('to play hide-and-seek', 'un jeu où l’on se cache')],
          ['faire du vélo', b('to ride a bike', 'se déplacer à bicyclette')],
          ['avoir peur du noir', b('to be afraid of the dark', 'craindre l’obscurité la nuit')],
        ],
      ),
      conj(
        'jouer',
        IMP,
        [
          ['je', 'jouais'],
          ['tu', 'jouais'],
          ['il / elle', 'jouait'],
          ['nous', 'jouions'],
          ['vous', 'jouiez'],
          ['ils / elles', 'jouaient'],
        ],
        {
          given: [0, 3],
          explain: b('From nous jouons → stem jou- + imparfait endings (-ais, -ais, -ait, -ions, -iez, -aient). Notice nous jouions!', 'À partir de nous jouons → radical jou- + terminaisons (-ais, -ais, -ait, -ions, -iez, -aient). Notez nous jouions !'),
        },
      ),
      mc(
        P.form,
        [
          'adorais',
          'ai adoré',
          'adore',
          'adorerai',
        ],
        {
          fr: 'Quand j’avais huit ans, j’___ lire des bandes dessinées sous la couette.',
          explain: b('A repeated habit at age eight takes the imparfait: j’adorais.', 'Une habitude ou un goût durable à huit ans demande l’imparfait : j’adorais.'),
        },
      ),
      gap(
        P.complete,
        'Quand nous ___ enfants, nous ___ à cache-cache dans le parc tous les soirs.',
        [['étions'], ['jouions']],
        {
          choices: [
            ['étions', 'sommes', 'étiez'],
            ['jouions', 'jouons', 'jouaient'],
          ],
          explain: b('nous takes -ions in the imparfait: nous étions, nous jouions.', 'Avec nous, l’imparfait prend -ions : nous étions, nous jouions.'),
        },
      ),
      pairs(
        P.match,
        [
          ['un dessin animé', b('a cartoon', 'programme animé à la télévision')],
          ['jouer à cache-cache', b('to play hide-and-seek', 'jeu où un enfant cherche les autres')],
          ['une bande dessinée', b('a comic strip / book', 'album d’histoires illustrées')],
          ['tous les mercredis', b('every Wednesday', 'chaque mercredi régulièrement')],
        ],
      ),
      ord(
        P.order,
        'Enfant, je faisais du vélo tous les week-ends.',
        {
          tr: b('As a child, I used to ride my bike every weekend.', 'Enfant, je faisais du vélo tous les week-ends.'),
          extra: ['ai'],
          explain: b('Enfant, + je faisais + du vélo + tous les week-ends.', 'Enfant, + je faisais + du vélo + tous les week-ends.'),
        },
      ),
      dlg(
        b('Sharing childhood favourites', 'Parler de ses jeux d’enfant'),
        b('Two friends compare what they loved doing at age nine.', 'Deux amis comparent ce qu’ils aimaient faire vers neuf ans.'),
        [['Léo', 'm'], ['Emma', 'f']],
        [
          [0, 'Dis, Emma, qu’est-ce que tu aimais faire quand tu étais petite ?', b('Hey Emma, what did you like doing when you were little?', 'Dis, Emma, qu’est-ce que tu aimais faire quand tu étais petite ?')],
          [1, {
            options: [
              'J’adorais faire du vélo avec mes cousins et lire des BD !',
              'J’ai acheté un vélo hier pour mes cousins.',
              'Je vais jouer à cache-cache quand j’étais petite.',
            ],
            explain: b('Past tastes and habits take the imparfait: J’adorais…', 'Les goûts passés s’expriment à l’imparfait : J’adorais…'),
          }],
          [0, 'Pareil ! Nous, on jouait au football dans la rue jusqu’à la nuit.', b('Same here! We used to play soccer in the street until dark.', 'Pareil ! Nous, on jouait au foot dans la rue jusqu’à la nuit.')],
          [1, {
            options: [
              'C’était génial, on n’avait pas de téléphone et on rentrait pour le dîner.',
              'C’est génial, nous étions demain chez nos cousins.',
              'Oui, je jouais hier à six heures une seule fois.',
            ],
            explain: b('C’était + on n’avait pas + on rentrait describes a classic childhood routine in the imparfait.', 'C’était + on n’avait pas + on rentrait décrit parfaitement une habitude d’enfance.'),
          }],
        ],
      ),
    ],
    [
      b('Use the imparfait (-ais, -ais, -ait, -ions, -iez, -aient) for childhood habits and tastes.', 'Employez l’imparfait pour les habitudes et goûts de l’enfance.'),
      b('Note irregular être → j’étais, nous étions.', 'Retenez l’irrégulier être → j’étais, nous étions.'),
      b('Time cues like souvent, tous les samedis, quand j’étais petit(e) signal the imparfait.', 'Les mots souvent, tous les samedis, quand j’étais petit(e) appellent l’imparfait.'),
    ],
    [
      ['un dessin animé', b('a cartoon', 'film ou série animée')],
      ['une bande dessinée', b('a comic book', 'livre d’images et bulles')],
      ['jouer à cache-cache', b('to play hide-and-seek', 'jeu d’enfants très courant')],
      ['faire du vélo', b('to ride a bicycle', 'rouler à bicyclette')],
      ['adorer', b('to love / adore', 'aimer énormément')],
    ],
  ),

  lesson(
    C,
    2,
    ['school-memories-and-friends', 'souvenirs-d-ecole-et-copains'],
    b('School memories & old friends', 'Souvenirs d’école et vieux copains'),
    b('Describe your primary school, favourite subjects, recess, and friends in the past.', 'Décrire son école primaire, ses matières préférées, la récréation et ses camarades au passé.'),
    [
      b('Talk about school routines: la récré, la cantine, les devoirs', 'Parler de la vie scolaire : la récré, la cantine, les devoirs'),
      b('Conjugate faire in the imparfait accurately', 'Conjuguer faire à l’imparfait correctement'),
      b('Sort ongoing descriptions/habits from single completed events', 'Distinguer les habitudes (imparfait) des événements ponctuels (passé composé)'),
    ],
    13,
    [
      card(
        b('Back to primary school', 'Retour à l’école primaire'),
        b(
          'To describe school days, combine setting and routine: **Mon école était grande**, **J’avais un très bon instituteur**, **À la récréation, nous jouions aux billes**, **Je mangeais à la cantine**, and **Je faisais mes devoirs le soir**.',
          'Pour raconter vos années d’école, mêlez décor et habitudes : **Mon école était grande**, **J’avais un très bon instituteur**, **À la récréation, nous jouions aux billes**, **Je mangeais à la cantine**, et **Je faisais mes devoirs le soir**.',
        ),
        {
          ex: [
            ['En primaire, ma matière préférée était le dessin.', 'In primary school, my favourite subject was art.'],
            ['Mon meilleur ami s’appelait Thomas et il habitait en face de chez moi.', 'My best friend was named Thomas and he lived across the street from me.'],
          ],
        },
      ),
      culture(
        b('Le goûter & la récré in France', 'Le goûter et la récréation en France'),
        b(
          'French children love two daily rituals: **la récré** (short for *la récréation*, the playground break morning and afternoon) and **le goûter** around 4:30 p.m. after school—often bread with chocolate (**du pain au chocolat** or **une tartine**) or fruit.',
          'Les écoliers français ont deux grands rituels : **la récré** (abréviation de *la récréation*, la pause dans la cour) et **le goûter** vers 16 h 30 après la classe — souvent du pain avec du chocolat ou un fruit.',
        ),
      ),
      flash(
        b('School vocabulary', 'La vie à l’école'),
        [
          ['l’école primaire', b('primary / elementary school', 'école de 6 à 11 ans')],
          ['la récréation (la récré)', b('recess / break time', 'pause dans la cour de l’école')],
          ['la cantine', b('school cafeteria', 'endroit où les élèves déjeunent')],
          ['les devoirs', b('homework', 'exercices à faire à la maison')],
          ['un(e) camarade de classe', b('a classmate', 'élève de la même classe')],
        ],
      ),
      conj(
        'faire',
        IMP,
        [
          ['je', 'faisais'],
          ['tu', 'faisais'],
          ['il / elle', 'faisait'],
          ['nous', 'faisions'],
          ['vous', 'faisiez'],
          ['ils / elles', 'faisaient'],
        ],
        {
          given: [0, 3],
          explain: b('Remember the stem comes from nous faisons → fais-, pronounced like « fe- » (je faisais).', 'Le radical vient de nous faisons → fais-, qui se prononce comme « fe- » (je faisais).'),
        },
      ),
      mc(
        P.form,
        [
          'mangeais',
          'mangais',
          'mangeai',
          'ai mangé',
        ],
        {
          fr: 'À l’école primaire, je ___ souvent à la cantine avec mes copains.',
          explain: b('Manger keeps an e before -ais to stay a soft g sound: je mangeais.', 'Manger garde un e devant -ais pour garder le son doux : je mangeais.'),
        },
      ),
      sort(
        b('Sort into Habit/Description (imparfait) or One-time event (passé composé).', 'Classez : habitude ou décor (imparfait) ou événement ponctuel (passé composé).'),
        [b('Habit / description (imparfait)', 'Habitude / décor (imparfait)'), b('One-time event (passé composé)', 'Événement ponctuel (passé composé)')],
        [
          ['J’aimais beaucoup les mathématiques.', 0],
          ['La cour de récréation était immense.', 0],
          ['Tous les jours, je prenais le bus.', 0],
          ['Un jour, j’ai oublié mon cartable.', 1],
          ['En juin, notre classe a visité un musée.', 1],
          ['L’année dernière, j’ai retrouvé mon ami.', 1],
        ],
      ),
      gap(
        P.complete,
        'Ma maîtresse ___ très patiente. Après l’école, je ___ mes devoirs avant de prendre le goûter.',
        [['était'], ['faisais']],
        {
          choices: [
            ['était', 'avait', 'a été'],
            ['faisais', 'fais', 'fait'],
          ],
          explain: b('Description in the past = était; habit = je faisais.', 'Description au passé = était ; habitude = je faisais.'),
        },
      ),
      dlg(
        b('Remembering primary school', 'Se souvenir de l’école primaire'),
        b('Two classmates look at an old school photo.', 'Deux amis regardent une vieille photo de classe.'),
        [['Clara', 'f'], ['Samir', 'm']],
        [
          [0, 'Regarde cette photo ! C’était notre classe de CM2 ! Tu te souviens de monsieur Bernard ?', b('Look at this photo! That was our 5th-grade class! Do you remember Mr. Bernard?', 'Regarde cette photo ! C’était notre classe de CM2 ! Tu te souviens de M. Bernard ?')],
          [1, {
            options: [
              'Oui ! Il était drôle, et il nous racontait toujours des histoires avant la récré.',
              'Oui ! Il a été demain dans la cour de cantine.',
              'Non, je faisais un goûter en classe chaque une fois.',
            ],
            explain: b('Il était + il racontait toujours naturally describe a teacher’s personality and habit.', 'Il était + il racontait toujours décrivent très bien la personnalité et l’habitude.'),
          }],
          [0, 'Et toi, quelle était ta matière préférée à cet âge-là ?', b('And what was your favourite subject at that age?', 'Et toi, quelle était ta matière préférée à cet âge-là ?')],
          [1, {
            options: [
              'J’adorais la géographie, mais je n’aimais pas beaucoup les dictées !',
              'J’adorais la cantine parce que j’ai perdu mon cahier hier.',
              'Je faisais le professeur chaque mercredi.',
            ],
            explain: b('Contrasting two subjects with J’adorais… mais je n’aimais pas… is classic A2 French.', 'Opposer deux goûts avec J’adorais… mais je n’aimais pas… est très naturel.'),
          }],
        ],
      ),
      ord(
        P.order,
        'À la récréation, nous jouions dans la cour.',
        {
          tr: b('At recess, we used to play in the courtyard.', 'À la récréation, nous jouions dans la cour.'),
          extra: ['sommes'],
          explain: b('À la récréation, + nous jouions + dans la cour.', 'À la récréation, + nous jouions + dans la cour.'),
        },
      ),
    ],
    [
      b('Describe school settings and routines with était, avait, jouions, faisais.', 'Décrivez l’école et vos habitudes avec était, avait, jouions, faisais.'),
      b('Watch spelling in -ger verbs: je mangeais (keep the e before a).', 'Attention aux verbes en -ger : je mangeais (on garde le e devant a).'),
      b('Contrast ongoing habits (imparfait) with one-time events (un jour, j’ai oublié…).', 'Distinguez habitudes (imparfait) et faits ponctuels (un jour, j’ai oublié…).'),
    ],
    [
      ['la récréation', b('recess / break time', 'pause dans la cour')],
      ['la cantine', b('school cafeteria', 'lieu du déjeuner à l’école')],
      ['les devoirs', b('homework', 'travail scolaire du soir')],
      ['le goûter', b('afternoon snack', 'collation de l’après-midi')],
      ['un(e) camarade', b('a classmate / school friend', 'ami(e) d’école')],
    ],
  ),

  lesson(
    C,
    3,
    ['life-back-then-and-now', 'la-vie-d-autrefois-et-aujourd-hui'],
    b('Life back then & today', 'La vie d’autrefois et aujourd’hui'),
    b('Contrast childhood habits with life today and combine background descriptions with sudden moments.', 'Comparer les habitudes d’autrefois avec aujourd’hui et mêler décor du passé et événements précis.'),
    [
      b('Contrast past and present cleanly using Avant… mais maintenant…', 'Opposer passé et présent avec Avant… mais maintenant…'),
      b('Combine imparfait (background) and passé composé (sudden event)', 'Associer l’imparfait (décor) et le passé composé (fait précis)'),
      b('Write a vivid short story about a childhood memory', 'Écrire un court récit vivant d’un souvenir d’enfance'),
    ],
    13,
    [
      card(
        b('Comparing then & now', 'Comparer autrefois et aujourd’hui'),
        b(
          'Use **Avant** or **Autrefois** + imparfait, followed by **mais aujourd’hui / maintenant** + present tense: **« Avant, j’habitais à la campagne et je n’avais pas d’ordinateur, mais aujourd’hui je travaille en ville. »** When telling a specific memory, set the scene in the imparfait (**il faisait beau**) and introduce the event with the passé composé (**un jour, j’ai adopté un chien**).',
          'Utilisez **Avant** ou **Autrefois** + imparfait, puis **mais aujourd’hui / maintenant** + présent : **« Avant, j’habitais à la campagne et je n’avais pas d’ordinateur, mais aujourd’hui je travaille en ville. »** Pour un souvenir précis, plantez le décor à l’imparfait (**il faisait beau**) puis racontez l’action au passé composé (**un jour, j’ai adopté un chien**).',
        ),
        {
          ex: [
            ['Autrefois, nous écrivions des lettres ; maintenant, on envoie des messages.', 'In the old days, we wrote letters; now, we send texts.'],
            ['Je jouais chez ma grand-mère quand un orage a éclaté.', 'I was playing at my grandmother’s house when a storm broke out.'],
          ],
        },
      ),
      trap(
        b('Do not put everything in one tense!', 'Ne mettez pas tout au même temps !'),
        b(
          'Saying *« Avant j’ai habité chez mes parents tous les ans »* sounds abrupt, while *« Un jour je tombais de vélo et je me cassais le bras »* sounds odd because falling happened once! Keep **habit/scene = imparfait**, **one-time change = passé composé**, **today = présent**.',
          'Dire *« Avant j’ai habité chez mes parents tous les ans »* sonne maladroit, et *« Un jour je tombais de vélo »* ne convient pas pour un accident unique ! Retenez : **habitude/décor = imparfait**, **événement unique = passé composé**, **aujourd’hui = présent**.',
        ),
      ),
      flash(
        b('Time contrasts', 'Hier et aujourd’hui'),
        [
          ['autrefois / avant', b('in the past / back then', 'à une époque passée')],
          ['aujourd’hui / maintenant', b('nowadays / today', 'à l’époque actuelle')],
          ['un jour', b('one day (single event cue)', 'à un moment précis')],
          ['passer les vacances chez…', b('to spend holidays at…’s place', 'séjourner chez des proches')],
          ['se souvenir de', b('to remember', 'garder en mémoire')],
        ],
      ),
      mc(
        P.best,
        [
          'Avant, nous n’avions pas de smartphone, mais aujourd’hui tout le monde en a un.',
          'Avant, nous n’avons pas eu de smartphone aujourd’hui.',
          'Autrefois, tout le monde en a un mais maintenant nous n’avions pas.',
          'Un jour, nous avions toujours un téléphone maintenant.',
        ],
        {
          fr: 'Vous comparez les habitudes de votre enfance avec la vie actuelle :',
          explain: b('Imparfait (nous n’avions pas) for past reality, present (a) after mais aujourd’hui.', 'Imparfait (nous n’avions pas) pour le passé, et présent (a) pour aujourd’hui.'),
        },
      ),
      gap(
        P.complete,
        'Quand j’___ dix ans, il ___ très chaud l’été chez mes grands-parents. Un jour, nous ___ trouvé une vieille carte au trésor dans le grenier !',
        [['avais'], ['faisait'], ['avons']],
        {
          choices: [
            ['avais', 'ai eu', 'ai'],
            ['faisait', 'a fait', 'fait'],
            ['avons', 'avions', 'étions'],
          ],
          explain: b('Age and weather take imparfait (avais, faisait); the sudden discovery takes passé composé (avons trouvé).', 'L’âge et la météo demandent l’imparfait (avais, faisait) ; la découverte ponctuelle prend le passé composé (avons trouvé).'),
        },
      ),
      pairs(
        P.match,
        [
          ['Autrefois, je lisais beaucoup.', b('Past habit', 'habitude passée')],
          ['Un jour, j’ai gagné un concours.', b('One-time event', 'événement unique')],
          ['Maintenant, j’écoute des podcasts.', b('Present habit', 'habitude actuelle')],
          ['Il neigeait ce matin-là.', b('Scene description', 'décor de la scène')],
        ],
      ),
      dlg(
        b('Comparing childhood with your grandparents', 'Comparer avec ses grands-parents'),
        b('Your grandmother tells you what life was like when she was young.', 'Votre grand-mère vous raconte comment était la vie dans sa jeunesse.'),
        [['Grand-mère', 'f2'], ['Vous', 'm']],
        [
          [0, 'Tu sais, quand j’avais ton âge, il n’y avait pas internet et on écoutait la radio le soir.', b('You know, when I was your age, there was no internet and we listened to the radio in the evening.', 'Tu sais, quand j’avais ton âge, il n’y avait pas internet et on écoutait la radio le soir.')],
          [1, {
            options: [
              'C’était calme ! Et qu’est-ce que vous faisiez le dimanche après-midi ?',
              'C’est calme ! Et qu’est-ce que vous faites il y a quarante ans ?',
              'Oui, moi aussi je regardais mon smartphone autrefois.',
            ],
            explain: b('C’était + qu’est-ce que vous faisiez keeps the conversation smoothly in the past.', 'C’était + qu’est-ce que vous faisiez prolonge naturellement l’échange au passé.'),
          }],
          [0, 'On allait voir nos voisins à pied, ou on préparait un grand gâteau aux pommes.', b('We used to walk over to visit neighbours, or we made a big apple cake.', 'On allait voir nos voisins à pied, ou on préparait un grand gâteau aux pommes.')],
          [1, {
            options: [
              'Ça donne envie ! Aujourd’hui on va souvent trop vite, on devrait refaire ça.',
              'Un jour, j’allais toujours vite maintenant.',
              'Oui, autrefois nous avons trop vite.',
            ],
            explain: b('Contrasting past calm with aujourd’hui in the present tense sounds thoughtful and natural.', 'Opposer le calme d’autrefois à aujourd’hui au présent est naturel et nuancé.'),
          }],
        ],
      ),
      ord(
        P.order,
        'Avant, je dormais tard, mais maintenant je me lève tôt.',
        {
          tr: b('Before, I used to sleep late, but now I get up early.', 'Avant, je dormais tard, mais maintenant je me lève tôt.'),
          extra: ['dors'],
          explain: b('Avant, je dormais tard (imparfait) + mais maintenant je me lève tôt (présent).', 'Avant, je dormais tard (imparfait) + mais maintenant je me lève tôt (présent).'),
        },
      ),
      write(
        b('Share a childhood memory', 'Raconter un souvenir d’enfance'),
        b('Write 3–4 sentences (35–65 words) about your childhood. Say where you lived or went on holiday, mention two habits you used to love with the imparfait, and finish with one contrast to your life today.', 'Écrivez 3 à 4 phrases (35–65 mots) sur votre enfance. Indiquez où vous habitiez ou passiez vos vacances, citez deux habitudes à l’imparfait, et terminez par une comparaison avec aujourd’hui.'),
        35,
        65,
        [
          b('Location or childhood setting described in the imparfait', 'Lieu ou décor d’enfance décrit à l’imparfait'),
          b('Two past habits or hobbies using imparfait forms', 'Deux habitudes d’autrefois conjuguées à l’imparfait'),
          b('Contrast with present life (mais aujourd’hui…)', 'Comparaison avec la vie actuelle (mais aujourd’hui…)'),
        ],
        'Quand j’étais petit, j’habitais dans un petit village près de la mer. Tous les étés, je faisais du vélo avec mes amis et nous mangions des glaces sur la plage. C’était une époque très libre ! Aujourd’hui, je travaille dans une grande ville, mais j’adore toujours retourner là-bas.',
        { phrases: ['Quand j’étais petit', 'je faisais', 'Aujourd’hui'] },
      ),
    ],
    [
      b('Contrast past and present: Avant / Autrefois (+ imparfait), mais maintenant (+ présent).', 'Comparez passé et présent : Avant / Autrefois (+ imparfait), mais maintenant (+ présent).'),
      b('Combine imparfait (scene/habit) with passé composé (one-time event: un jour, il a neigé).', 'Mêlez imparfait (décor/habitude) et passé composé (fait précis).'),
      b('Keep time markers consistent with your verb tenses.', 'Accordez toujours vos marqueurs de temps avec le bon temps verbal.'),
    ],
    [
      ['autrefois', b('in the old days / formerly', 'dans le passé lointain')],
      ['maintenant', b('now / nowadays', 'à l’heure actuelle')],
      ['le village', b('the village', 'petite commune à la campagne')],
      ['se souvenir de', b('to remember', 'avoir un souvenir de')],
      ['une époque', b('an era / time period', 'période de la vie ou de l’histoire')],
    ],
  ),
];

export default lessons;
